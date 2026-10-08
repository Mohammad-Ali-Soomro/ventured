"use client";

import * as React from "react";
import { Clock, ShieldAlert, CheckCircle2, ChevronRight, Search } from "lucide-react";
import type { AgentRun } from "@/types/agents";
import { AgentRunDrawer } from "./AgentRunDrawer";
import { EmptyState } from "@/components/ui/EmptyState";

interface AgentRunsTableProps {
  runs: AgentRun[];
  agentName?: string;
}

export function AgentRunsTable({ runs, agentName }: AgentRunsTableProps) {
  const [selectedRun, setSelectedRun] = React.useState<AgentRun | null>(null);
  const [search, setSearch] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState<string>("all");

  const filteredRuns = runs.filter((run) => {
    const matchesSearch =
      run.outputSummary.toLowerCase().includes(search.toLowerCase()) ||
      run.inputSources.some((s) => s.toLowerCase().includes(search.toLowerCase())) ||
      run.model.toLowerCase().includes(search.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || run.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <>
      <div className="space-y-4">
        {/* Search & Filter Toolbar */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search runs by output or sources..."
              className="h-9 w-full rounded-full border border-black/10 bg-white/70 pl-9 pr-4 text-[13px] text-ink placeholder:text-ink-3/60 outline-none focus:border-champagne focus:bg-white focus:ring-1 focus:ring-champagne/40"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
            {["all", "completed", "awaiting_approval", "failed"].map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] transition-all select-none ${
                  statusFilter === st
                    ? "bg-ink text-white shadow-sm"
                    : "bg-white/60 text-ink-3 hover:bg-white hover:text-ink"
                }`}
              >
                {st.replace("_", " ")}
              </button>
            ))}
          </div>
        </div>

        {/* Table Container */}
        {filteredRuns.length === 0 ? (
          <EmptyState
            title="No Agent Runs Found"
            description={
              search || statusFilter !== "all"
                ? "No runs match your current filter criteria."
                : `No recorded execution history for ${agentName || "this agent"}. Runs will appear here once dispatched.`
            }
          />
        ) : (
          <div className="overflow-hidden rounded-[20px] border border-black/[0.08] bg-white/[0.88] shadow-sm backdrop-blur-md">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-[13px]">
                <thead>
                  <tr className="border-b border-black/[0.06] bg-sand/30 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-ink-3">
                    <th className="py-3 pl-5 pr-3">Timestamp</th>
                    <th className="px-3 py-3">Status</th>
                    <th className="px-3 py-3">Sources</th>
                    <th className="px-3 py-3">Output Summary</th>
                    <th className="px-3 py-3">Model & Version</th>
                    <th className="px-3 py-3">Affected Records</th>
                    <th className="px-3 py-3">Approval Gate</th>
                    <th className="py-3 pl-3 pr-5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/[0.04]">
                  {filteredRuns.map((run) => {
                    const isFailed = run.status === "failed";
                    const isAwaiting = run.status === "awaiting_approval";

                    return (
                      <tr
                        key={run.id}
                        onClick={() => setSelectedRun(run)}
                        className="group cursor-pointer transition-colors hover:bg-black/[0.02]"
                      >
                        {/* Timestamp */}
                        <td className="py-3.5 pl-5 pr-3 whitespace-nowrap">
                          <div className="font-mono text-[12px] text-ink font-medium">
                            {new Date(run.timestamp).toLocaleDateString([], {
                              month: "short",
                              day: "numeric",
                            })}{" "}
                            {new Date(run.timestamp).toLocaleTimeString([], {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </div>
                          <span className="font-mono text-[11px] text-ink-3">
                            {run.durationMs}ms
                          </span>
                        </td>

                        {/* Status Chip */}
                        <td className="px-3 py-3.5 whitespace-nowrap">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.08em] ${
                              isFailed
                                ? "bg-red-100 text-red-700"
                                : isAwaiting
                                ? "bg-amber-100 text-amber-800"
                                : "bg-emerald-100 text-emerald-800"
                            }`}
                          >
                            {isFailed && <ShieldAlert className="h-3 w-3" />}
                            {isAwaiting && <Clock className="h-3 w-3" />}
                            {!isFailed && !isAwaiting && <CheckCircle2 className="h-3 w-3" />}
                            <span>{run.status.replace("_", " ")}</span>
                          </span>
                        </td>

                        {/* Input Sources */}
                        <td className="px-3 py-3.5">
                          <div className="flex flex-wrap gap-1 max-w-[140px]">
                            {run.inputSources.slice(0, 2).map((s, i) => (
                              <span
                                key={i}
                                className="truncate rounded bg-black/[0.04] px-1.5 py-0.5 font-mono text-[10.5px] text-ink-2"
                              >
                                {s}
                              </span>
                            ))}
                            {run.inputSources.length > 2 && (
                              <span className="font-mono text-[10px] text-ink-3">
                                +{run.inputSources.length - 2}
                              </span>
                            )}
                          </div>
                        </td>

                        {/* Output Summary */}
                        <td className="px-3 py-3.5">
                          <p className="line-clamp-2 max-w-xs text-[12.5px] text-ink leading-snug">
                            {run.outputSummary}
                          </p>
                          {run.errorMessage && (
                            <p className="mt-0.5 line-clamp-1 font-mono text-[11px] text-red-600">
                              Error: {run.errorMessage}
                            </p>
                          )}
                        </td>

                        {/* Model & Version */}
                        <td className="px-3 py-3.5 whitespace-nowrap">
                          <div className="font-mono text-[11.5px] text-ink-2 font-medium truncate max-w-[110px]">
                            {run.model.replace("-20241022", "")}
                          </div>
                          <div className="font-mono text-[10.5px] text-ink-3">
                            {run.promptVersion}
                          </div>
                        </td>

                        {/* Affected Records */}
                        <td className="px-3 py-3.5">
                          {run.affectedRecords.length > 0 ? (
                            <div className="flex flex-wrap gap-1 max-w-[130px]">
                              {run.affectedRecords.slice(0, 2).map((rec, i) => (
                                <span
                                  key={i}
                                  className="truncate rounded bg-sand/60 px-1.5 py-0.5 text-[11px] font-medium text-ink"
                                >
                                  {rec.label}
                                </span>
                              ))}
                              {run.affectedRecords.length > 2 && (
                                <span className="text-[10px] text-ink-3">
                                  +{run.affectedRecords.length - 2}
                                </span>
                              )}
                            </div>
                          ) : (
                            <span className="text-[11px] text-ink-3/70 italic">
                              None
                            </span>
                          )}
                        </td>

                        {/* Approval Gate */}
                        <td className="px-3 py-3.5 whitespace-nowrap">
                          {run.approvalRequired ? (
                            <span className="inline-flex items-center rounded-full bg-champagne/15 px-2 py-0.5 text-[10.5px] font-semibold text-champagne border border-champagne/30">
                              Required
                            </span>
                          ) : (
                            <span className="font-mono text-[11px] text-ink-3">
                              Auto
                            </span>
                          )}
                        </td>

                        {/* Row Action */}
                        <td className="py-3.5 pl-3 pr-5 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-1 text-[12px] font-medium text-ink-3 group-hover:text-ink">
                            <span>Details</span>
                            <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      <AgentRunDrawer run={selectedRun} onClose={() => setSelectedRun(null)} />
    </>
  );
}
