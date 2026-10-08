"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { logAudit } from "@/server/audit";
import {
  updateOpportunityStageStore,
  updateOpportunityNextActionStore,
  getOpportunityByIdStore,
} from "@/server/deals/store";
import { isStageGatedForRights, type OpportunityStage } from "@/types/deals";

const stageEnum = z.enum([
  "sourced",
  "qualified",
  "outreach",
  "discovery",
  "proposal",
  "negotiation",
  "legal_review",
  "executed",
  "active",
]);

const updateStageSchema = z.object({
  opportunityId: z.string().min(1, "Opportunity ID is required"),
  targetStage: stageEnum,
});

export interface UpdateStageResult {
  success: boolean;
  error?: string;
  message?: string;
}

export async function updateOpportunityStageAction(
  formData: FormData | { opportunityId: string; targetStage: OpportunityStage }
): Promise<UpdateStageResult> {
  let opportunityId: string;
  let targetStage: OpportunityStage;

  if (formData instanceof FormData) {
    opportunityId = formData.get("opportunityId") as string;
    targetStage = formData.get("targetStage") as OpportunityStage;
  } else {
    opportunityId = formData.opportunityId;
    targetStage = formData.targetStage;
  }

  const parsed = updateStageSchema.safeParse({ opportunityId, targetStage });
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message || "Invalid stage update parameters",
    };
  }

  // 1. Fetch current opportunity state
  const currentOpp = getOpportunityByIdStore(opportunityId);
  if (!currentOpp) {
    return {
      success: false,
      error: "Opportunity not found in operational registry",
    };
  }

  // 2. Strict Rights Gating Check (AGENTS.md Rule 3)
  const gateCheck = isStageGatedForRights(targetStage, currentOpp.rightsState);
  if (gateCheck.isBlocked) {
    return {
      success: false,
      error: `Rights Gate Violation: Opportunity cannot advance to "${targetStage}" stage while rights state is "${currentOpp.rightsState}". Mark must be cleared_for_authorized_outreach or acquired_licensed first.`,
    };
  }

  const previousStage = currentOpp.stage;

  // 3. Update Supabase (and catch database trigger if present)
  try {
    const supabase = await createClient();
    const { error } = await supabase
      .from("opportunities")
      .update({ stage: targetStage, updated_at: new Date().toISOString() })
      .eq("id", opportunityId);

    if (error) {
      if (error.message?.includes("Rights Gate Violation")) {
        return {
          success: false,
          error: error.message,
        };
      }
    }
  } catch {
    // Supabase optional in local demo fallback mode
  }

  // 4. Update in-memory store
  const updateResult = updateOpportunityStageStore(opportunityId, targetStage);
  if (!updateResult.success) {
    return {
      success: false,
      error: updateResult.error,
    };
  }

  // 5. Append immutable audit event (Rule 7)
  await logAudit({
    action: "opportunity_stage_advanced",
    entityType: "opportunity",
    entityId: opportunityId,
    before: { stage: previousStage, rights_state: currentOpp.rightsState },
    after: { stage: targetStage, rights_state: currentOpp.rightsState },
  });

  // 6. Revalidate cache
  revalidatePath("/deals");
  revalidatePath("/command-center");

  return {
    success: true,
    message: `Stage successfully moved from ${previousStage} to ${targetStage}.`,
  };
}

const updateNextActionSchema = z.object({
  opportunityId: z.string().min(1, "Opportunity ID is required"),
  nextAction: z.string().min(3, "Next action description must be at least 3 characters"),
  nextActionDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be YYYY-MM-DD"),
});

export async function updateOpportunityNextActionAction(
  formData: FormData | { opportunityId: string; nextAction: string; nextActionDate: string }
): Promise<{ success: boolean; error?: string; message?: string }> {
  let opportunityId: string;
  let nextAction: string;
  let nextActionDate: string;

  if (formData instanceof FormData) {
    opportunityId = formData.get("opportunityId") as string;
    nextAction = formData.get("nextAction") as string;
    nextActionDate = formData.get("nextActionDate") as string;
  } else {
    opportunityId = formData.opportunityId;
    nextAction = formData.nextAction;
    nextActionDate = formData.nextActionDate;
  }

  const parsed = updateNextActionSchema.safeParse({ opportunityId, nextAction, nextActionDate });
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message || "Invalid input parameters",
    };
  }

  const currentOpp = getOpportunityByIdStore(opportunityId);
  const beforeState = currentOpp
    ? { next_action: currentOpp.nextAction, next_action_date: currentOpp.nextActionDate }
    : null;

  try {
    const supabase = await createClient();
    await supabase
      .from("opportunities")
      .update({
        next_action: nextAction,
        next_action_date: nextActionDate,
        updated_at: new Date().toISOString(),
      })
      .eq("id", opportunityId);
  } catch {
    // Demo fallback
  }

  updateOpportunityNextActionStore(opportunityId, nextAction, nextActionDate);

  await logAudit({
    action: "opportunity_next_action_updated",
    entityType: "opportunity",
    entityId: opportunityId,
    before: beforeState,
    after: { next_action: nextAction, next_action_date: nextActionDate },
  });

  revalidatePath("/deals");
  revalidatePath("/command-center");

  return {
    success: true,
    message: "Next action commitment recorded successfully.",
  };
}
