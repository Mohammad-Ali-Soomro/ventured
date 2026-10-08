"use client";

import * as React from "react";
import Link from "next/link";
import {
  CheckCircle2,
  XCircle,
  ExternalLink,
  ArrowRight,
  Database,
  Power,
  ChevronLeft,
  Sparkles,
} from "lucide-react";
import type { AgentWorkspace, AgentRun } from "@/types/agents";
import { AgentRunsTable } from "./AgentRunsTable";
import { KillSwitchModal } from "./KillSwitchModal";
import { SampleDataChip } from "@/components/ui/SampleDataChip";
import { GlassPanel } from "@/components/ui/GlassPanel";

interface AgentWorkspaceViewProps {
  agent: AgentWorkspace;
  runs: AgentRun[];
}

export function AgentWorkspaceView({ agent, runs }: AgentWorkspaceViewProps) {
  const [killSwitch, setKillSwitch] = React.useState(agent.killSwitch);
  const [modalOpen, setModalOpen] = React.useState(false);

  const isKilled = killSwitch;

  return (
    <div className="space-y-8">
      {/* Back Link & Quick Header Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/80 bg-white/[0.85] p-3 shadow-glass backdrop-blur-md">
        <Link
          href="/agents"
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-ink-3 transition-colors hover:text-ink pl-2"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>All Autonomous Workspaces</span>
        </Link>

        <div className="flex items-center gap-2.5">
          {/* Deep link to /work approvals */}
          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 rounded-full border border-champagne/40 bg-champagne/[0.08] px-4 py-1.5 text-[12px] font-semibold text-ink shadow-sm transition-colors hover:bg-champagne/20"
          >
            <Sparkles className="h-3.5 w-3.5 text-champagne" />
            <span>Review Pending Approvals in /work</span>
            <ArrowRight className="h-3 w-3" />
          </Link>

          {/* Kill Switch Header Button */}
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[12px] font-semibold uppercase tracking-[0.08em] shadow-sm transition-all ${
              isKilled
                ? "bg-red-600 text-white hover:bg-red-700"
                : "border border-red-200 bg-red-50 text-red-700 hover:bg-red-100"
            }`}
          >
            <Power className="h-3.5 w-3.5" />
            <span>{isKilled ? "Kill Switch Engaged (Halted)" : "Engage Kill Switch"}</span>
          </button>
        </div>
      </div>

      {/* Main Workspace Two-Column Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left Column: Purpose, Scope, Permissions (2 cols) */}
        <div className="space-y-6 lg:col-span-2">
          {/* Agent Identity & Mission Panel */}
          <GlassPanel variant="strong" className="p-6 sm:p-8 space-y-6">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-3">
                  {agent.codename} {"//"} WORKSPACE
                </span>
                {agent.sampleData && <SampleDataChip />}
              </div>
              <h2 className="mt-1 font-display text-[32px] font-normal tracking-tight text-ink">
                {agent.name} Workspace
              </h2>
              <p className="mt-2 text-[14.5px] leading-relaxed text-ink-2">
                {agent.purpose}
              </p>
            </div>

            {/* Scope Specification */}
            <div className="rounded-2xl border border-black/[0.06] bg-sand/25 p-4 space-y-1.5">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-3">
                Operational Scope
              </span>
              <p className="text-[13.5px] leading-relaxed text-ink">
                {agent.scope}
              </p>
            </div>

            {/* Permitted vs Prohibited Rules (Strict AGENTS.md rules) */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 pt-2">
              {/* Permitted Actions */}
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/[0.35] p-5 space-y-3">
                <div className="flex items-center gap-2 text-emerald-800">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em]">
                    Permitted Actions
                  </span>
                </div>
                <ul className="space-y-2 text-[12.5px] text-ink-2">
                  {agent.permittedActions.map((act, i) => (
                    <li key={i} className="flex items-start gap-2 leading-snug">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-600 shrink-0" />
                      <span>{act}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Prohibited Actions */}
              <div className="rounded-2xl border border-red-200 bg-red-50/[0.35] p-5 space-y-3">
                <div className="flex items-center gap-2 text-red-800">
                  <XCircle className="h-4 w-4 shrink-0" />
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em]">
                    Prohibited Actions
                  </span>
                </div>
                <ul className="space-y-2 text-[12.5px] text-ink-2">
                  {agent.prohibitedActions.map((act, i) => (
                    <li key={i} className="flex items-start gap-2 leading-snug">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-red-600 shrink-0" />
                      <span>{act}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Systems It May Access */}
            <div className="pt-2">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-3">
                Systems & Data Feeds It May Access
              </span>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {agent.systemsAccessed.map((sys, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.08] bg-white px-3 py-1 text-[12px] font-medium text-ink shadow-sm"
                  >
                    <Database className="h-3 w-3 text-champagne" />
                    <span>{sys}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Primary Inputs */}
            <div>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-3">
                Monitored Input Streams
              </span>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {agent.inputs.map((inp, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.06] bg-sand/30 px-3 py-1 text-[12px] font-medium text-ink-2"
                  >
                    <span>{inp}</span>
                  </span>
                ))}
              </div>
            </div>
          </GlassPanel>
        </div>

        {/* Right Column: Execution Schedule, Usage, Human Owner (1 col) */}
        <div className="space-y-6">
          <GlassPanel variant="strong" className="p-6 space-y-6">
            <h3 className="font-display text-[20px] font-normal text-ink">
              Execution Profile
            </h3>

            {/* Status & Schedule */}
            <div className="space-y-3">
              <div>
                <span className="text-[10px] uppercase tracking-[0.14em] text-ink-3">
                  Current Status
                </span>
                <div className="mt-1 flex items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.08em] ${
                      isKilled
                        ? "bg-red-100 text-red-700"
                        : "bg-emerald-100 text-emerald-800"
                    }`}
                  >
                    <span className="h-2 w-2 rounded-full bg-current" />
                    <span>{isKilled ? "Halted (Kill Switch)" : agent.status}</span>
                  </span>
                </div>
              </div>

              <div>
                <span className="text-[10px] uppercase tracking-[0.14em] text-ink-3">
                  Run Schedule
                </span>
                <p className="mt-0.5 text-[13px] font-medium text-ink">
                  {agent.runSchedule}
                </p>
              </div>

              <div>
                <span className="text-[10px] uppercase tracking-[0.14em] text-ink-3">
                  Human Responsible Owner
                </span>
                <div className="mt-1 flex items-center gap-2">
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-navy text-white text-[12px] font-semibold">
                    {agent.humanOwner.name[0]}
                  </div>
                  <div>
                    <div className="text-[13px] font-medium text-ink">
                      {agent.humanOwner.name}
                    </div>
                    <div className="font-mono text-[10.5px] uppercase text-ink-3">
                      {agent.humanOwner.role}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Cost and Usage (Labeled with SampleDataChip) */}
            <div className="rounded-2xl border border-black/[0.08] bg-white p-4 space-y-3 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-ink-3">
                  Cost & Usage (7-Day)
                </span>
                <SampleDataChip />
              </div>

              <div className="grid grid-cols-2 gap-2 text-[12px]">
                <div className="rounded-lg bg-sand/30 p-2">
                  <span className="text-ink-3 block text-[10px] uppercase tracking-wider">
                    Tokens Consumed
                  </span>
                  <span className="font-mono font-semibold text-ink text-[13px]">
                    {(agent.costAndUsage.tokensUsed7d / 1000).toFixed(0)}k
                  </span>
                </div>

                <div className="rounded-lg bg-sand/30 p-2">
                  <span className="text-ink-3 block text-[10px] uppercase tracking-wider">
                    Compute Cost
                  </span>
                  <span className="font-mono font-semibold text-ink text-[13px]">
                    ${agent.costAndUsage.cost7dUsd.toFixed(2)}
                  </span>
                </div>

                <div className="rounded-lg bg-sand/30 p-2">
                  <span className="text-ink-3 block text-[10px] uppercase tracking-wider">
                    Runs Completed
                  </span>
                  <span className="font-mono font-semibold text-ink text-[13px]">
                    {agent.costAndUsage.runs7dCount}
                  </span>
                </div>

                <div className="rounded-lg bg-sand/30 p-2">
                  <span className="text-ink-3 block text-[10px] uppercase tracking-wider">
                    Avg Latency
                  </span>
                  <span className="font-mono font-semibold text-ink text-[13px]">
                    {agent.costAndUsage.avgLatencyMs}ms
                  </span>
                </div>
              </div>
            </div>

            {/* Source Evidence Links */}
            <div>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-3">
                Verified Evidence Sources
              </span>
              <div className="mt-2 space-y-2">
                {agent.sourceEvidence.map((ev, i) => (
                  <a
                    key={i}
                    href={ev.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-xl border border-black/[0.06] bg-sand/20 p-2.5 text-[12px] text-ink hover:bg-sand/40 transition-colors"
                  >
                    <span className="truncate pr-2">{ev.title}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 text-ink-3" />
                  </a>
                ))}
              </div>
            </div>
          </GlassPanel>
        </div>
      </div>

      {/* Runs History Table Section */}
      <div className="space-y-4 pt-4">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-3">
              EXECUTION AUDIT LOG
            </span>
            <h3 className="font-display text-[26px] font-normal tracking-tight text-ink">
              Recent Runs for {agent.name}
            </h3>
          </div>

          <span className="text-[12px] text-ink-3">
            Showing last {runs.length} runs with input/output payloads
          </span>
        </div>

        <AgentRunsTable runs={runs} agentName={agent.name} />
      </div>

      <KillSwitchModal
        agentId={agent.id}
        agentName={agent.name}
        currentKillSwitch={killSwitch}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSuccess={(newState) => setKillSwitch(newState)}
      />
    </div>
  );
}
