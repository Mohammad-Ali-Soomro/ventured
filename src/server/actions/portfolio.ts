"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { logAudit } from "@/server/audit";

const updateRightsSchema = z.object({
  rightsId: z.string().min(1, "Rights ID required"),
  brandSlug: z.string().optional(),
  currentState: z.string().optional(),
  newState: z.enum([
    "available_confirmed",
    "restricted",
    "committed",
    "rights_need_confirmation",
  ]),
  reason: z
    .string()
    .min(5, "A substantive legal reason is required to mutate brand rights state (minimum 5 characters)"),
});

const requestConfirmationSchema = z.object({
  brandId: z.string().min(1, "Brand ID required"),
  brandName: z.string().min(1, "Brand name required"),
  notes: z.string().optional(),
});

const assignExceptionSchema = z.object({
  rightsId: z.string().min(1, "Rights record ID required"),
  brandName: z.string().min(1, "Brand name required"),
  actionText: z.string().min(5, "Action description must be at least 5 characters"),
  category: z.string().optional(),
});

// Helper to determine current caller's identity & role
async function getCallerIdentity(): Promise<{
  id: string;
  name: string;
  role: "owner" | "executive" | "operator";
}> {
  const cookieStore = await cookies();
  const demoSession = cookieStore.get("ventured_demo_session")?.value;

  if (demoSession) {
    if (demoSession.startsWith("moses")) {
      return { id: "00000000-0000-0000-0000-000000000001", name: "Moses (CEO)", role: "owner" };
    }
    if (demoSession.startsWith("sarah")) {
      return { id: "00000000-0000-0000-0000-000000000002", name: "Sarah Vance", role: "executive" };
    }
    if (demoSession.startsWith("alex")) {
      return { id: "00000000-0000-0000-0000-000000000003", name: "Alex Mercer", role: "operator" };
    }
  }

  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (user) {
      const { data: profile } = await supabase
        .from("profiles")
        .select("id, full_name, role")
        .eq("id", user.id)
        .single();

      if (profile) {
        return {
          id: profile.id,
          name: profile.full_name,
          role: profile.role as "owner" | "executive" | "operator",
        };
      }
    }
  } catch {
    // Default fallback to Moses (owner) in seed environment
  }

  return { id: "00000000-0000-0000-0000-000000000001", name: "Moses (CEO)", role: "owner" };
}

export async function updateBrandRightsStateAction(
  formData: FormData
): Promise<{ success: boolean; message: string }> {
  const rawData = {
    rightsId: formData.get("rightsId"),
    brandSlug: formData.get("brandSlug"),
    currentState: formData.get("currentState"),
    newState: formData.get("newState"),
    reason: formData.get("reason"),
  };

  const validated = updateRightsSchema.safeParse(rawData);
  if (!validated.success) {
    return {
      success: false,
      message: validated.error.issues[0]?.message || "Validation error",
    };
  }

  const { rightsId, brandSlug, currentState, newState, reason } = validated.data;
  const caller = await getCallerIdentity();

  // Rule: Changing a rights state requires owner or executive role. Operators are read-only.
  if (caller.role === "operator") {
    return {
      success: false,
      message: "Forbidden: Operators have read-only access. Rights mutation requires Owner or Executive authority.",
    };
  }

  try {
    const admin = createAdminClient();

    // 1. Update brand_rights record in Supabase
    await admin
      .from("brand_rights")
      .update({
        state: newState,
        updated_at: new Date().toISOString(),
      })
      .eq("id", rightsId);

    // 2. Rule 7: Every mutation writes a row to audit_events (actor, action, entity, before, after)
    await logAudit({
      actorId: caller.id,
      action: "brand_rights_state_updated",
      entityType: "brand_rights",
      entityId: rightsId,
      before: {
        state: currentState || "unrecorded",
      },
      after: {
        state: newState,
        reason,
        authorized_by: caller.name,
        role: caller.role,
        timestamp: new Date().toISOString(),
      },
    });

    revalidatePath("/portfolio");
    if (brandSlug) {
      revalidatePath(`/portfolio/${brandSlug}`);
    }
    revalidatePath("/command-center");

    return {
      success: true,
      message: `Rights state successfully updated to ${newState.replace("_", " ")}. Audit logged.`,
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Failed to update rights state";
    return { success: false, message: msg };
  }
}

export async function requestRightsConfirmationAction(
  formData: FormData
): Promise<{ success: boolean; message: string }> {
  const rawData = {
    brandId: formData.get("brandId"),
    brandName: formData.get("brandName"),
    notes: formData.get("notes"),
  };

  const validated = requestConfirmationSchema.safeParse(rawData);
  if (!validated.success) {
    return {
      success: false,
      message: validated.error.issues[0]?.message || "Invalid request parameters",
    };
  }

  const { brandId, brandName, notes } = validated.data;
  const caller = await getCallerIdentity();

  try {
    const admin = createAdminClient();

    // 1. Create a work item for executive approval
    const { data: workItem } = await admin
      .from("work_items")
      .insert({
        kind: "approval",
        title: `Confirm chain-of-title rights evidence for ${brandName}`,
        status: "pending",
        owner_id: "00000000-0000-0000-0000-000000000001", // Moses (CEO)
        due_date: new Date(Date.now() + 1000 * 60 * 60 * 48).toISOString(), // 48h
        next_action: "Review statutory TSDR records and prior licensing agreements with IP counsel",
        entity_type: "brand",
        entity_id: brandId,
        source_url: `https://ventured.com/portfolio/${brandId}`,
        escalation_rule: "Escalate to external counsel if unconfirmed after 7 days",
      })
      .select()
      .single();

    // 2. Rule 7: Write to audit_events
    await logAudit({
      actorId: caller.id,
      action: "rights_confirmation_requested",
      entityType: "brand",
      entityId: brandId,
      after: {
        workItemId: workItem?.id,
        requestedBy: caller.name,
        brandName,
        notes: notes || "Direct confirmation request from brand record page",
        timestamp: new Date().toISOString(),
      },
    });

    revalidatePath("/portfolio");
    revalidatePath("/command-center");
    revalidatePath("/work");

    return {
      success: true,
      message: `Formal rights confirmation request queued for Moses. Work item and audit event created.`,
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Failed to queue confirmation";
    return { success: false, message: msg };
  }
}

export async function assignRightsExceptionAction(
  formData: FormData
): Promise<{ success: boolean; message: string }> {
  const rawData = {
    rightsId: formData.get("rightsId"),
    brandName: formData.get("brandName"),
    actionText: formData.get("actionText"),
    category: formData.get("category"),
  };

  const validated = assignExceptionSchema.safeParse(rawData);
  if (!validated.success) {
    return {
      success: false,
      message: validated.error.issues[0]?.message || "Validation error",
    };
  }

  const { rightsId, brandName, actionText, category } = validated.data;
  const caller = await getCallerIdentity();

  try {
    const admin = createAdminClient();

    // Create an actionable task work item
    await admin.from("work_items").insert({
      kind: "task",
      title: `Resolve rights exception: ${brandName} (${category || "General"})`,
      status: "pending",
      owner_id: caller.id,
      due_date: new Date(Date.now() + 1000 * 60 * 60 * 72).toISOString(),
      next_action: actionText,
      entity_type: "brand_rights",
      entity_id: rightsId,
    });

    await logAudit({
      actorId: caller.id,
      action: "rights_exception_action_assigned",
      entityType: "brand_rights",
      entityId: rightsId,
      after: {
        brandName,
        actionText,
        assignedBy: caller.name,
        timestamp: new Date().toISOString(),
      },
    });

    revalidatePath("/portfolio");
    return {
      success: true,
      message: "Action successfully assigned and added to operational work queue.",
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Failed to assign action";
    return { success: false, message: msg };
  }
}
