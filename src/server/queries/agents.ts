import { agentStore } from "@/server/agents/store";
import type { AgentWorkspace, AgentRun } from "@/types/agents";

export async function getAgentWorkspaces(): Promise<AgentWorkspace[]> {
  return agentStore.getAgents();
}

export async function getAgentWorkspace(
  id: string
): Promise<AgentWorkspace | undefined> {
  return agentStore.getAgentById(id);
}

export async function getAgentRuns(agentId?: string): Promise<AgentRun[]> {
  return agentStore.getRuns(agentId);
}

export async function getAgentRun(runId: string): Promise<AgentRun | undefined> {
  return agentStore.getRunById(runId);
}
