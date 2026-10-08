"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { logAudit } from "@/server/audit";
import {
  resolveApprovalWorkItem,
  createWorkItemStore,
  getWorkItemById,
} from "@/server/work/store";
import type { ApprovalType, WorkItemKind } from "@/types/work";

const resolveApprovalSchema = z.object({
  workItemId: z.string().min(1, "Work item ID is required"),
  decision: z.enum(["approved", "rejected"]),
  reason: z.string().min(3, "A short substantive reason is required for governance records"),
});

export interface ResolveApprovalResult {
  success: boolean;
  error?: string;
  message?: string;
}

export async function resolveApprovalAction(
  formData: FormData | { workItemId: string; decision: "approved" | "rejected"; reason: string }
): Promise<ResolveApprovalResult> {
  let workItemId: string;
  let decision: "approved" | "rejected";
  let reason: string;

  if (formData instanceof FormData) {
    workItemId = formData.get("workItemId") as string;
    decision = formData.get("decision") as "approved" | "rejected";
    reason = formData.get("reason") as string;
  } else {
    workItemId = formData.workItemId;
    decision = formData.decision;
    reason = formData.reason;
  }

  const parsed = resolveApprovalSchema.safeParse({ workItemId, decision, reason });
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message || "Invalid approval resolution parameters",
    };
  }

  const existingItem = getWorkItemById(workItemId);
  if (!existingItem) {
    return {
      success: false,
      error: "Work item not found",
    };
  }

  const beforeState = {
    status: existingItem.status,
    next_action: existingItem.nextAction,
  };

  // 1. Update in-memory store
  const res = resolveApprovalWorkItem(workItemId, decision, reason, "Moses (CEO)");
  if (!res.success) {
    return {
      success: false,
      error: res.error,
    };
  }

  // 2. Update Supabase if available
  try {
    const supabase = await createClient();
    await supabase
      .from("work_items")
      .update({
        status: decision,
        next_action: `Resolved (${decision}): ${reason}`,
        updated_at: new Date().toISOString(),
      })
      .eq("id", workItemId);

    // If linked to an agent run, update agent run status
    if (existingItem.agentRunId) {
      const runStatus = decision === "approved" ? "success" : "failed";
      await supabase
        .from("agent_runs")
        .update({
          status: runStatus,
          output_summary: `Human approval resolved (${decision}): ${reason}`,
          updated_at: new Date().toISOString(),
        })
        .eq("id", existingItem.agentRunId);
    }
  } catch {
    // Demo fallback
  }

  // 3. Log immutable audit event (AGENTS.md Rule 7)
  await logAudit({
    action: decision === "approved" ? "work_item_approved" : "work_item_rejected",
    entityType: "work_item",
    entityId: workItemId,
    before: beforeState,
    after: {
      status: decision,
      resolution_reason: reason,
      resolved_by: "Moses (CEO)",
      resolved_at: new Date().toISOString(),
    },
  });

  // 4. Revalidate paths immediately to update Command Center & Work numbers
  revalidatePath("/work");
  revalidatePath("/command-center");

  return {
    success: true,
    message: `Decision recorded: item ${decision} with reason "${reason}".`,
  };
}

const createWorkItemSchema = z.object({
  kind: z.enum(["approval", "task", "obligation", "escalation"]),
  title: z.string().min(5, "Title must be at least 5 characters"),
  approvalType: z
    .enum([
      "rights_confirmation",
      "brand_creative_approval",
      "proposal_send_approval",
      "commercial_economics",
      "legal_review",
      "budget",
      "acquisition_diligence",
      "exception_closure",
    ])
    .optional(),
  entityType: z.enum(["brand", "opportunity", "contract", "matter", "agent_run"]),
  entityId: z.string().optional(),
  entityLabel: z.string().min(2, "Entity label is required"),
  entityHref: z.string().optional(),
  nextAction: z.string().min(3, "Next action is required"),
  dueDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Due date must be YYYY-MM-DD"),
  escalationRule: z.string().optional(),
  sourceUrl: z.string().optional(),
  requestedBy: z.string().optional(),
  description: z.string().optional(),
});

export async function createWorkItemAction(
  formData: FormData | z.infer<typeof createWorkItemSchema>
): Promise<{ success: boolean; error?: string; message?: string }> {
  let data: Record<string, unknown>;
  if (formData instanceof FormData) {
    data = {
      kind: formData.get("kind"),
      title: formData.get("title"),
      approvalType: formData.get("approvalType") || undefined,
      entityType: formData.get("entityType"),
      entityId: formData.get("entityId") || undefined,
      entityLabel: formData.get("entityLabel"),
      entityHref: formData.get("entityHref") || undefined,
      nextAction: formData.get("nextAction"),
      dueDate: formData.get("dueDate"),
      escalationRule: formData.get("escalationRule") || undefined,
      sourceUrl: formData.get("sourceUrl") || undefined,
      requestedBy: formData.get("requestedBy") || undefined,
      description: formData.get("description") || undefined,
    };
  } else {
    data = formData;
  }

  const parsed = createWorkItemSchema.safeParse(data);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message || "Invalid work item parameters",
    };
  }

  const valid = parsed.data;

  // Add to store
  const created = createWorkItemStore({
    kind: valid.kind as WorkItemKind,
    approvalType: valid.approvalType as ApprovalType | undefined,
    title: valid.title,
    status: "pending",
    ownerId: "00000000-0000-0000-0000-000000000001",
    ownerName: "Moses (CEO)",
    dueDate: valid.dueDate,
    nextAction: valid.nextAction,
    sourceUrl: valid.sourceUrl || null,
    entityType: valid.entityType,
    entityId: valid.entityId || null,
    entityLabel: valid.entityLabel,
    entityHref: valid.entityHref || "/work",
    escalationRule: valid.escalationRule || null,
    requestedBy: valid.requestedBy || "Moses (CEO)",
    description: valid.description || "",
  });

  // Log audit
  await logAudit({
    action: "work_item_created",
    entityType: "work_item",
    entityId: created.id,
    before: null,
    after: { title: created.title, kind: created.kind, due_date: created.dueDate },
  });

  revalidatePath("/work");
  revalidatePath("/command-center");

  return {
    success: true,
    message: "Work item created successfully.",
  };
}
