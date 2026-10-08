"use client";

import * as React from "react";
import Link from "next/link";
import { PageBanner } from "@/components/ui/PageBanner";
import { PillButton } from "@/components/ui/PillButton";
import { Sparkles, ArrowRight, ShieldCheck, Key, Terminal } from "lucide-react";
import type { AgentWorkspace, AgentRun } from "@/types/agents";
import { AgentCard } from "./AgentCard";
import { AgentRunsTable } from "./AgentRunsTable";

interface AgentsLandingViewProps {
  agents: AgentWorkspace[];
  recentRuns: AgentRun[];
}

export function AgentsLandingView({ agents, recentRuns }: AgentsLandingViewProps) {
  const [agentsList, setAgentsList] = React.useState<AgentWorkspace[]>(agents);
  const [showApiTokenModal, setShowApiTokenModal] = React.useState(false);

  const handleKillSwitchChange = (agentId: string, killSwitch: boolean) => {
    setAgentsList((prev) =>
      prev.map((a) => (a.id === agentId ? { ...a, killSwitch } : a))
    );
  };

  return (
    <div className="space-y-8">
      {/* Tall Page Banner */}
      <PageBanner
        imageSrc="/images/agents.webp"
        heightVariant="tall"
        eyebrow="VENTURED SUPER INTELLIGENCE"
        titleNodes={
          <>
            Agents that <span className="italic">ask</span> before they act.
          </>
        }
        subtitle="Autonomous background intelligence for trademark cancellations, bankruptcy dockets, and partner category diligence."
        actions={
          <>
            <Link href="/work">
              <PillButton
                variant="onPhoto"
                size="lg"
                leftIcon={<Sparkles className="h-4 w-4 text-champagne" />}
              >
                Review Decisions in /work
              </PillButton>
            </Link>
            <PillButton
              variant="glass"
              size="lg"
              leftIcon={<Key className="h-4 w-4" />}
              onClick={() => setShowApiTokenModal(true)}
            >
              API Credentials
            </PillButton>
          </>
        }
      />

      {/* Overlapping Content Container */}
      <div className="-mt-12 relative z-10 space-y-8 px-2 sm:px-4">
        {/* Strict Non-Negotiable Human-Approval Callout Banner */}
        <div className="rounded-[24px] border border-champagne/40 bg-white/[0.88] p-5 shadow-glass backdrop-blur-[24px] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-navy text-champagne">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-champagne">
                GOVERNANCE MANDATE // RULE 2
              </span>
              <p className="text-[13.5px] font-medium text-ink">
                Agents can draft and recommend. Sends, filings, payments and rights changes
                require approval.
              </p>
            </div>
          </div>

          <Link
            href="/work"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[13px] font-medium text-white shadow-sm transition-all hover:bg-ink-2"
          >
            <span>Decision Queue</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* 3-Column Agent Workspaces Grid */}
        <div>
          <div className="mb-4">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-3">
              ACTIVE AGENT WORKSPACES
            </span>
            <h2 className="font-display text-[28px] font-normal tracking-tight text-ink">
              Specialized Operations Intelligence
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {agentsList.map((agent) => (
              <AgentCard
                key={agent.id}
                agent={agent}
                onKillSwitchChange={handleKillSwitchChange}
              />
            ))}
          </div>
        </div>

        {/* Cross-Agent Recent Runs Table */}
        <div className="space-y-4 pt-4">
          <div>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-3">
              SYSTEM-WIDE RUN STREAM
            </span>
            <h3 className="font-display text-[26px] font-normal tracking-tight text-ink">
              Recent Intelligence Output
            </h3>
          </div>

          <AgentRunsTable runs={recentRuns} />
        </div>
      </div>

      {/* API Credentials Information Modal */}
      {showApiTokenModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy/60 backdrop-blur-sm animate-in fade-in-50">
          <div className="relative w-full max-w-[560px] rounded-[24px] border border-white/80 bg-white/[0.95] p-6 shadow-glass backdrop-blur-[28px] sm:p-7">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-champagne">
                  <Terminal className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-3">
                    AGENT INTEGRATION API
                  </span>
                  <h3 className="font-display text-[22px] font-normal text-ink">
                    POST /api/agent-runs
                  </h3>
                </div>
              </div>
              <button
                onClick={() => setShowApiTokenModal(false)}
                className="text-ink-3 hover:text-ink text-[13px] font-medium"
              >
                Close
              </button>
            </div>

            <div className="mt-4 space-y-3 text-[13px] leading-relaxed text-ink-2">
              <p>
                Moses’s real agent workflows plug directly into this endpoint. Requests must
                include a bearer token matching the SHA-256 hash stored for that agent.
              </p>

              <div className="rounded-xl border border-black/[0.08] bg-sand/30 p-3 font-mono text-[11.5px] space-y-1.5">
                <div className="text-ink-3 font-semibold"># Seed Agent Tokens:</div>
                <div><span className="text-ink font-semibold">Nolan:</span> vsi_nolan_live_token_77a91c8e</div>
                <div><span className="text-ink font-semibold">TM Watch:</span> vsi_tmwatch_live_token_44b209d1</div>
                <div><span className="text-ink font-semibold">Filings Intake:</span> vsi_filings_live_token_88e33f10</div>
              </div>

              <div className="rounded-xl bg-black/[0.03] p-3 font-mono text-[11px] text-ink">
                curl -X POST /api/agent-runs \<br/>
                &nbsp;&nbsp;-H &quot;Authorization: Bearer vsi_nolan_live_token_77a91c8e&quot; \<br/>
                &nbsp;&nbsp;-H &quot;Content-Type: application/json&quot; \<br/>
                &nbsp;&nbsp;-d &apos;{JSON.stringify({ input_sources: ["USPTO TSDR"], output_summary: "Analyzed trademark docket." })}&apos;
              </div>
            </div>

            <div className="mt-5 flex justify-end">
              <button
                onClick={() => setShowApiTokenModal(false)}
                className="rounded-full bg-ink px-6 py-2 text-[13px] font-medium text-white hover:bg-ink-2"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
