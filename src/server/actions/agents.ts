"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { agentStore } from "@/server/agents/store";
import { logAudit } from "@/server/audit";

const toggleKillSwitchSchema = z.object({
  agentId: z.string().min(1, "Agent ID is required"),
  killSwitch: z.boolean(),
  reason: z.string().min(3, "Substantive reason required (minimum 3 characters)"),
});

export type ToggleKillSwitchResult = {
  success?: boolean;
  error?: string;
  agent?: {
    id: string;
    name: string;
    killSwitch: boolean;
    status: string;
  };
};

export async function toggleAgentKillSwitchAction(
  input: z.infer<typeof toggleKillSwitchSchema>
): Promise<ToggleKillSwitchResult> {
  const validated = toggleKillSwitchSchema.safeParse(input);
  if (!validated.success) {
    return {
      error: validated.error.issues[0]?.message || "Invalid kill switch payload",
    };
  }

  const { agentId, killSwitch, reason } = validated.data;
  const currentAgent = agentStore.getAgentById(agentId);
  if (!currentAgent) {
    return { error: `Agent '${agentId}' not found.` };
  }

  const previousKillSwitch = currentAgent.killSwitch;
  const updatedAgent = agentStore.setKillSwitch(agentId, killSwitch);

  if (!updatedAgent) {
    return { error: `Failed to update agent '${agentId}' kill switch.` };
  }

  // Write immutable row to audit log
  await logAudit({
    actorName: "Moses (CEO)",
    actorRole: "owner",
    action: killSwitch ? "agent_kill_switch_engaged" : "agent_kill_switch_disengaged",
    entityType: "agent",
    entityId: agentId,
    entityLabel: currentAgent.name,
    before: { killSwitch: previousKillSwitch, status: currentAgent.status },
    after: { killSwitch: updatedAgent.killSwitch, status: updatedAgent.status, reason },
  });

  revalidatePath("/agents");
  revalidatePath(`/agents/${agentId}`);
  revalidatePath("/command-center");

  return {
    success: true,
    agent: {
      id: updatedAgent.id,
      name: updatedAgent.name,
      killSwitch: updatedAgent.killSwitch,
      status: updatedAgent.status,
    },
  };
}
