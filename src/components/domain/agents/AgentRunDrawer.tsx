"use client";

import * as React from "react";
import Link from "next/link";
import { X, Clock, ShieldAlert, CheckCircle2, ArrowRight, ExternalLink } from "lucide-react";
import type { AgentRun } from "@/types/agents";
import { SampleDataChip } from "@/components/ui/SampleDataChip";

interface AgentRunDrawerProps {
  run: AgentRun | null;
  onClose: () => void;
}

export function AgentRunDrawer({ run, onClose }: AgentRunDrawerProps) {
  if (!run) return null;

  const isFailed = run.status === "failed";
  const isAwaitingApproval = run.status === "awaiting_approval";

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-navy/40 backdrop-blur-sm animate-in fade-in-50">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="fixed inset-y-0 right-0 flex max-w-full pl-10">
        <div className="w-screen max-w-xl border-l border-white/60 bg-white/[0.96] shadow-2xl backdrop-blur-2xl transition-transform animate-in slide-in-from-right duration-200">
          <div className="flex h-full flex-col overflow-y-auto p-6 sm:p-8">
            {/* Drawer Header */}
            <div className="flex items-start justify-between border-b border-black/[0.08] pb-5">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-3">
                    AGENT EXECUTION DOSSIER
                  </span>
                  {run.sampleData && <SampleDataChip />}
                </div>
                <h2 className="mt-1 font-display text-[26px] font-normal tracking-tight text-ink">
                  {run.agentName} Run Record
                </h2>
                <div className="mt-1 flex items-center gap-2 text-[12px] text-ink-3">
                  <Clock className="h-3.5 w-3.5" />
                  <span>{new Date(run.timestamp).toUTCString()}</span>
                  <span>•</span>
                  <span className="font-mono">{run.durationMs}ms</span>
                </div>
              </div>

              <button
                onClick={onClose}
                className="rounded-full p-2 text-ink-3 transition-colors hover:bg-black/5 hover:text-ink"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Run Status Banner */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-semibold uppercase tracking-[0.08em] ${
                  isFailed
                    ? "bg-red-100 text-red-700 border border-red-200"
                    : isAwaitingApproval
                    ? "bg-amber-100 text-amber-800 border border-amber-200"
                    : "bg-emerald-100 text-emerald-800 border border-emerald-200"
                }`}
              >
                {isFailed && <ShieldAlert className="h-3.5 w-3.5" />}
                {isAwaitingApproval && <Clock className="h-3.5 w-3.5" />}
                {!isFailed && !isAwaitingApproval && <CheckCircle2 className="h-3.5 w-3.5" />}
                <span>{run.status.replace("_", " ")}</span>
              </span>

              {run.approvalRequired && (
                <span className="inline-flex items-center gap-1 rounded-full bg-champagne/15 px-3 py-1 text-[12px] font-medium text-champagne border border-champagne/30">
                  <span>Human Approval Required</span>
                </span>
              )}
            </div>

            {/* Error Message Box (if failed) */}
            {run.errorMessage && (
              <div className="mt-4 rounded-2xl border border-red-200 bg-red-50/80 p-4 text-[13px] text-red-800">
                <div className="flex items-center gap-2 font-semibold">
                  <ShieldAlert className="h-4 w-4" />
                  <span>Execution Failure Log</span>
                </div>
                <p className="mt-1.5 font-mono text-[12px] leading-relaxed">
                  {run.errorMessage}
                </p>
              </div>
            )}

            {/* Model & Economics Grid */}
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl border border-black/[0.06] bg-sand/20 p-3">
                <span className="text-[10px] uppercase tracking-[0.14em] text-ink-3">
                  LLM Model
                </span>
                <p className="mt-1 font-mono text-[12px] font-semibold text-ink truncate">
                  {run.model}
                </p>
              </div>

              <div className="rounded-xl border border-black/[0.06] bg-sand/20 p-3">
                <span className="text-[10px] uppercase tracking-[0.14em] text-ink-3">
                  Prompt Version
                </span>
                <p className="mt-1 font-mono text-[12px] font-semibold text-ink truncate">
                  {run.promptVersion}
                </p>
              </div>

              <div className="rounded-xl border border-black/[0.06] bg-sand/20 p-3">
                <span className="text-[10px] uppercase tracking-[0.14em] text-ink-3">
                  Tokens (In / Out)
                </span>
                <p className="mt-1 font-mono text-[12px] font-semibold text-ink">
                  {run.tokensPrompt.toLocaleString()} / {run.tokensCompletion.toLocaleString()}
                </p>
              </div>

              <div className="rounded-xl border border-black/[0.06] bg-sand/20 p-3">
                <span className="text-[10px] uppercase tracking-[0.14em] text-ink-3">
                  Estimated Cost
                </span>
                <p className="mt-1 font-mono text-[12px] font-semibold text-ink">
                  ${run.costUsd.toFixed(4)}
                </p>
              </div>
            </div>

            {/* Output Summary */}
            <div className="mt-6">
              <h4 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-3">
                Synthesized Output Summary
              </h4>
              <div className="mt-2 rounded-2xl border border-black/[0.08] bg-white p-4 text-[13.5px] leading-relaxed text-ink shadow-sm">
                {run.outputSummary}
              </div>
            </div>

            {/* Input Sources */}
            <div className="mt-6">
              <h4 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-3">
                Retrieved Input Sources
              </h4>
              <div className="mt-2 flex flex-wrap gap-2">
                {run.inputSources.map((source, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.08] bg-sand/30 px-3 py-1 text-[12px] font-medium text-ink-2"
                  >
                    <span>{source}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Affected Records */}
            {run.affectedRecords && run.affectedRecords.length > 0 && (
              <div className="mt-6">
                <h4 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-3">
                  Modified or Generated Records
                </h4>
                <div className="mt-2 space-y-2">
                  {run.affectedRecords.map((rec, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between rounded-xl border border-black/[0.06] bg-white p-3 text-[13px] shadow-sm"
                    >
                      <div className="flex items-center gap-2">
                        <span className="rounded bg-black/[0.06] px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-ink-3">
                          {rec.type}
                        </span>
                        <span className="font-medium text-ink">{rec.label}</span>
                      </div>

                      {rec.href && (
                        <Link
                          href={rec.href}
                          className="inline-flex items-center gap-1 text-[12px] font-medium text-champagne hover:underline"
                        >
                          <span>Open View</span>
                          <ExternalLink className="h-3 w-3" />
                        </Link>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Work & Approvals Deep Link Banner */}
            {run.approvalRequired && (
              <div className="mt-8 rounded-2xl border border-champagne/30 bg-champagne/[0.08] p-4 text-[13px] leading-relaxed text-ink flex items-center justify-between">
                <div>
                  <span className="font-semibold text-ink">Action Required:</span>
                  <p className="text-ink-2 text-[12.5px] mt-0.5">
                    This agent draft cannot move forward without human executive approval.
                  </p>
                </div>
                <Link
                  href="/work"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-[12.5px] font-medium text-white shadow hover:bg-ink-2"
                >
                  <span>Review in /work</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
