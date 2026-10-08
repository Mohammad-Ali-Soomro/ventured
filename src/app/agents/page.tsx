import * as React from "react";
import { getAgentWorkspaces, getAgentRuns } from "@/server/queries/agents";
import { AgentsLandingView } from "@/components/domain/agents/AgentsLandingView";

export const metadata = {
  title: "Ventured Super Intelligence | Ventured",
  description: "Autonomous background intelligence agents for brand operations.",
};

export default async function AgentsPage() {
  const [agents, recentRuns] = await Promise.all([
    getAgentWorkspaces(),
    getAgentRuns(),
  ]);

  return <AgentsLandingView agents={agents} recentRuns={recentRuns} />;
}
