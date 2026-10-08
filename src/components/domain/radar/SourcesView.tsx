"use client";

import * as React from "react";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { PillButton } from "@/components/ui/PillButton";
import { Play, UploadCloud, CheckCircle2, AlertCircle } from "lucide-react";
import type { ConnectorItem } from "@/types/discovery";
import { runIngestionAction } from "@/server/actions/discovery";
import { cn } from "@/lib/utils";

interface SourcesViewProps {
  connectors: ConnectorItem[];
  onOpenImport: () => void;
}

export function SourcesView({ connectors, onOpenImport }: SourcesViewProps) {
  const [runningId, setRunningId] = React.useState<string | null>(null);
  const [feedback, setFeedback] = React.useState<{ text: string; isError?: boolean } | null>(null);

  const handleRunNow = async (adapterId: string) => {
    setRunningId(adapterId);
    setFeedback(null);
    try {
      const res = await runIngestionAction(adapterId);
      if (res.success) {
        setFeedback({ text: res.message });
      } else {
        setFeedback({ text: res.message, isError: true });
      }
    } catch {
      setFeedback({ text: "Ingestion failed.", isError: true });
    } finally {
      setRunningId(null);
    }
  };

  return (
    <div className="space-y-6">
      <GlassPanel
        variant="strong"
        eyebrow="PIPELINE INTEGRITY // REGISTRY CONNECTORS"
        title={
          <>
            Autonomous registry adapters and <span className="italic">ingestion feeds</span>
          </>
        }
        headerAction={
          <PillButton
            variant="solid"
            size="md"
            onClick={onOpenImport}
            leftIcon={<UploadCloud className="h-4 w-4" />}
          >
            Import Verified Feed
          </PillButton>
        }
      >
        <div className="space-y-4">
          {feedback && (
            <div
              className={cn(
                "rounded-xl p-3 text-[12.5px] flex items-center gap-2",
                feedback.isError
                  ? "bg-red-500/10 text-red-800 border border-red-500/20"
                  : "bg-emerald-500/10 text-emerald-800 border border-emerald-500/20"
              )}
            >
              {feedback.isError ? (
                <AlertCircle className="h-4 w-4 shrink-0" />
              ) : (
                <CheckCircle2 className="h-4 w-4 shrink-0" />
              )}
              <span>{feedback.text}</span>
            </div>
          )}

          {/* Connectors Table */}
          <div className="overflow-x-auto rounded-[20px] border border-black/[0.06] bg-white/60">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-black/[0.06] bg-sand/30">
                  <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-ink-3">
                    Connector Name & Protocol
                  </th>
                  <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-ink-3">
                    Status
                  </th>
                  <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-ink-3">
                    Last Successful Run
                  </th>
                  <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-ink-3">
                    Processed
                  </th>
                  <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-ink-3">
                    Latency
                  </th>
                  <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-ink-3">
                    Owning Human
                  </th>
                  <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-ink-3 text-right">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.04]">
                {connectors.map((conn) => {
                  const isRunning = runningId === conn.adapterId;
                  return (
                    <tr key={conn.id} className="hover:bg-white/80 transition-colors">
                      {/* Name */}
                      <td className="px-4 py-3.5">
                        <div className="space-y-0.5">
                          <p className="font-medium text-ink text-[13.5px]">
                            {conn.name}
                          </p>
                          <p className="font-mono text-[11px] text-ink-3 uppercase">
                            Lane: {conn.lane}
                          </p>
                        </div>
                      </td>

                      {/* Status */}
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-2">
                          <span
                            className={cn(
                              "h-2 w-2 rounded-full",
                              conn.status === "active"
                                ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]"
                                : conn.status === "degraded"
                                ? "bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.6)]"
                                : "bg-red-500"
                            )}
                          />
                          <span className="font-mono text-[12px] text-ink-2 capitalize">
                            {conn.status}
                          </span>
                        </div>
                      </td>

                      {/* Last Success */}
                      <td className="px-4 py-3.5">
                        <span className="font-mono text-[11.5px] text-ink-3">
                          {conn.lastSuccessAt
                            ? new Date(conn.lastSuccessAt).toLocaleString([], {
                                month: "short",
                                day: "numeric",
                                hour: "2-digit",
                                minute: "2-digit",
                              })
                            : "Never"}
                        </span>
                      </td>

                      {/* Processed */}
                      <td className="px-4 py-3.5">
                        <span className="font-mono text-[12px] font-medium text-ink">
                          {conn.itemsProcessed.toLocaleString()} marks
                        </span>
                      </td>

                      {/* Latency */}
                      <td className="px-4 py-3.5">
                        <span className="font-mono text-[11.5px] text-ink-3">
                          {conn.latencyMs ? `${conn.latencyMs}ms` : "—"}
                        </span>
                      </td>

                      {/* Owner */}
                      <td className="px-4 py-3.5">
                        <span className="text-[12px] text-ink-2 font-medium">
                          {conn.owner}
                        </span>
                      </td>

                      {/* Action */}
                      <td className="px-4 py-3.5 text-right">
                        {conn.isImportOnly ? (
                          <div className="inline-flex items-center gap-1.5">
                            <span className="rounded-full border border-black/[0.08] bg-sand/60 px-3 py-1 font-mono text-[11px] font-medium text-ink-3">
                              Import only
                            </span>
                          </div>
                        ) : (
                          <PillButton
                            variant="solid"
                            size="md"
                            disabled={isRunning}
                            onClick={() => handleRunNow(conn.adapterId)}
                            leftIcon={
                              <Play
                                className={cn(
                                  "h-3 w-3",
                                  isRunning && "animate-spin"
                                )}
                              />
                            }
                          >
                            {isRunning ? "Running..." : "Run now"}
                          </PillButton>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between text-[11.5px] font-mono text-ink-3 px-1">
            <span>
              Connectors adhere to Rule 8 (official APIs and verified imports only)
            </span>
            <span>
              Ingestion triggers write immutable rows to <code className="text-ink">audit_events</code>
            </span>
          </div>
        </div>
      </GlassPanel>
    </div>
  );
}
