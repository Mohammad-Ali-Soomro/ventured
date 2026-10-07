"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createAdminClient } from "@/lib/supabase/admin";
import { logAudit } from "@/server/audit";

const approveRunSchema = z.object({
  runId: z.string().min(1, "Run ID required"),
  notes: z.string().optional(),
});

export async function approveAgentRunAction(
  formData: FormData
): Promise<{ success: boolean; message: string }> {
  const rawRunId = formData.get("runId");
  const rawNotes = formData.get("notes");

  const validated = approveRunSchema.safeParse({
    runId: rawRunId,
    notes: rawNotes,
  });

  if (!validated.success) {
    return {
      success: false,
      message: validated.error.issues[0]?.message || "Invalid input",
    };
  }

  const { runId, notes } = validated.data;

  try {
    const admin = createAdminClient();

    // 1. Update the agent run status
    await admin
      .from("agent_runs")
      .update({
        status: "success",
        approval_required: false,
      })
      .eq("id", runId);

    // 2. Update associated pending work_items if any exist
    await admin
      .from("work_items")
      .update({
        status: "approved",
      })
      .eq("entity_id", runId);

    // 3. Rule 7: Record the human sovereign approval in audit_events
    await logAudit({
      action: "agent_proposal_approved_by_moses",
      entityType: "agent_run",
      entityId: runId,
      after: {
        status: "approved",
        notes: notes || "Approved from Command Center quick queue",
        approved_at: new Date().toISOString(),
      },
    });

    revalidatePath("/command-center");
    revalidatePath("/");
    revalidatePath("/work");

    return { success: true, message: "Agent draft approved and recorded in audit log." };
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Approval execution failed";
    return { success: false, message: msg };
  }
}
