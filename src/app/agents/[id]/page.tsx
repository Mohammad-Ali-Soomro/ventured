import * as React from "react";
import { notFound } from "next/navigation";
import { getAgentWorkspace, getAgentRuns } from "@/server/queries/agents";
import { AgentWorkspaceView } from "@/components/domain/agents/AgentWorkspaceView";
import { PageBanner } from "@/components/ui/PageBanner";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const agent = await getAgentWorkspace(id);
  if (!agent) return { title: "Agent Workspace | Ventured" };
  return {
    title: `${agent.name} (${agent.codename}) | Ventured Super Intelligence`,
  };
}

export default async function AgentDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const agent = await getAgentWorkspace(id);

  if (!agent) {
    notFound();
  }

  const runs = await getAgentRuns(agent.id);

  return (
    <div className="space-y-6">
      {/* Slim contextual banner for individual agent workspace */}
      <PageBanner
        imageSrc="/images/agents.webp"
        heightVariant="slim"
        eyebrow={`AGENT WORKSPACE // ${agent.codename}`}
        titleNodes={
          <>
            {agent.name}: Autonomous <span className="italic">docket</span> intelligence.
          </>
        }
        subtitle={agent.purpose}
      />

      <div className="-mt-8 relative z-10 px-2 sm:px-4">
        <AgentWorkspaceView agent={agent} runs={runs} />
      </div>
    </div>
  );
}
