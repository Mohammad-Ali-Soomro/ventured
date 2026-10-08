"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight, User, Cpu, Clock, Power } from "lucide-react";
import type { AgentWorkspace } from "@/types/agents";
import { AgentSparkline } from "./AgentSparkline";
import { KillSwitchModal } from "./KillSwitchModal";
import { SampleDataChip } from "@/components/ui/SampleDataChip";

interface AgentCardProps {
  agent: AgentWorkspace;
  onKillSwitchChange?: (agentId: string, killSwitch: boolean) => void;
}

export function AgentCard({ agent, onKillSwitchChange }: AgentCardProps) {
  const [modalOpen, setModalOpen] = React.useState(false);
  const [killSwitch, setKillSwitch] = React.useState(agent.killSwitch);

  const handleSuccess = (newKillSwitch: boolean) => {
    setKillSwitch(newKillSwitch);
    if (onKillSwitchChange) {
      onKillSwitchChange(agent.id, newKillSwitch);
    }
  };

  const isKilled = killSwitch;

  return (
    <>
      <div className="group relative flex flex-col justify-between rounded-[24px] border border-white/70 bg-white/[0.84] p-6 shadow-glass backdrop-blur-[24px] transition-all duration-200 hover:-translate-y-1 hover:border-white hover:bg-white/[0.92]">
        <div>
          {/* Header Row: Codename, Status Dot, Sample Data Chip, Kill Switch Button */}
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-center gap-2.5">
              {/* Live Status Dot */}
              <div className="relative flex h-3 w-3 shrink-0 items-center justify-center">
                {isKilled ? (
                  <span className="h-2.5 w-2.5 rounded-full bg-red-600 shadow-[0_0_8px_rgba(220,38,38,0.8)]" />
                ) : (
                  <>
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-600" />
                  </>
                )}
              </div>

              <div>
                <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-ink-3 whitespace-nowrap block">
                  {agent.codename}
                </span>
                <h3 className="font-display text-[24px] font-normal tracking-tight text-ink">
                  {agent.name}
                </h3>
              </div>
            </div>

            <div className="flex items-center gap-1.5 self-end sm:self-auto shrink-0">
              {agent.sampleData && <SampleDataChip />}
              
              {/* Kill Switch Toggle Button */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  e.preventDefault();
                  setModalOpen(true);
                }}
                title={isKilled ? "Kill switch is active. Click to restore." : "Engage emergency kill switch"}
                className={`flex h-8 items-center gap-1.5 rounded-full px-3 text-[11px] font-semibold uppercase tracking-[0.1em] transition-all select-none ${
                  isKilled
                    ? "bg-red-100 text-red-700 border border-red-300 hover:bg-red-200 shadow-sm"
                    : "bg-black/[0.04] text-ink-3 border border-black/[0.08] hover:bg-red-50 hover:text-red-700 hover:border-red-200"
                }`}
              >
                <Power className="h-3.5 w-3.5" />
                <span>{isKilled ? "Halted" : "Active"}</span>
              </button>
            </div>
          </div>

          {/* Purpose Statement */}
          <p className="mt-3 text-[13.5px] leading-relaxed text-ink-2 line-clamp-2">
            {agent.purpose}
          </p>

          {/* Current Job Box */}
          <div className="mt-4 rounded-xl border border-black/[0.06] bg-sand/25 p-3">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-3">
              <Cpu className="h-3 w-3 text-champagne" />
              <span>Current Activity</span>
            </div>
            <p className="mt-1 text-[12.5px] font-medium text-ink line-clamp-2">
              {isKilled ? (
                <span className="text-red-600 font-semibold">
                  Execution halted by safety kill switch.
                </span>
              ) : (
                agent.currentJob || "Awaiting scheduled cycle"
              )}
            </p>
          </div>
        </div>

        {/* Footer Metrics & Actions */}
        <div className="mt-5 pt-4 border-t border-black/[0.06] space-y-3">
          {/* Sparkline & Last Run */}
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-[0.14em] text-ink-3">
                7-Day Run Activity
              </span>
              <div className="mt-1 flex items-center gap-2">
                <AgentSparkline data={agent.sparkline7d} width={90} height={26} />
                <span className="font-mono text-[11px] text-ink-2 font-medium">
                  {agent.costAndUsage.runs7dCount} runs
                </span>
              </div>
            </div>

            <div className="flex flex-col items-end text-right">
              <span className="text-[10px] uppercase tracking-[0.14em] text-ink-3">
                Last Run
              </span>
              <div className="mt-1 flex items-center gap-1 text-[12px] text-ink-2">
                <Clock className="h-3 w-3 text-ink-3" />
                <span>{new Date(agent.lastRunTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
              </div>
            </div>
          </div>

          {/* Human Owner & Deep Link */}
          <div className="flex items-center justify-between pt-1">
            <div className="flex items-center gap-2 text-[12px] text-ink-3">
              <div className="flex h-5 w-5 items-center justify-center rounded-full bg-sand text-ink">
                <User className="h-3 w-3" />
              </div>
              <span className="font-medium text-ink-2">{agent.humanOwner.name}</span>
            </div>

            <Link
              href={`/agents/${agent.id}`}
              className="inline-flex items-center gap-1 text-[12.5px] font-medium text-ink hover:text-champagne transition-colors"
            >
              <span>Full Workspace</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>

      <KillSwitchModal
        agentId={agent.id}
        agentName={agent.name}
        currentKillSwitch={killSwitch}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSuccess={handleSuccess}
      />
    </>
  );
}
