"use client";

import * as React from "react";
import { AlertTriangle, RefreshCw, Clock, User, Zap } from "lucide-react";
import type { Connector, ConnectorRetryState } from "@/types/operations";
import { SampleDataChip } from "@/components/ui/SampleDataChip";

interface ConnectorsTableProps {
  connectors: Connector[];
}

export function ConnectorsTable({ connectors }: ConnectorsTableProps) {
  const getRetryBadge = (state: ConnectorRetryState) => {
    switch (state) {
      case "healthy":
        return (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 border border-emerald-200">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span>Healthy</span>
          </span>
        );
      case "retrying":
        return (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700 border border-amber-200">
            <RefreshCw className="h-3 w-3 animate-spin" />
            <span>Retrying</span>
          </span>
        );
      case "backoff":
        return (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-2.5 py-0.5 text-[11px] font-semibold text-orange-700 border border-orange-200">
            <Clock className="h-3 w-3" />
            <span>Backoff Queue</span>
          </span>
        );
      case "degraded":
        return (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-2.5 py-0.5 text-[11px] font-semibold text-red-700 border border-red-200">
            <AlertTriangle className="h-3 w-3" />
            <span>Degraded</span>
          </span>
        );
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-3">
            OBSERVABILITY REGISTRY
          </span>
          <h3 className="font-display text-[24px] font-normal tracking-tight text-ink">
            Active Data Connectors & Ingestion Lanes
          </h3>
        </div>
        <SampleDataChip />
      </div>

      <div className="overflow-hidden rounded-[20px] border border-black/[0.08] bg-white/[0.90] shadow-sm backdrop-blur-md">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[13px]">
            <thead>
              <tr className="border-b border-black/[0.06] bg-sand/30 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-ink-3">
                <th className="py-3 pl-5 pr-3">Connector & Lane</th>
                <th className="px-3 py-3">Last Success</th>
                <th className="px-3 py-3">Processed (24h / Total)</th>
                <th className="px-3 py-3">Errors</th>
                <th className="px-3 py-3">Retry Pipeline</th>
                <th className="px-3 py-3">Latency</th>
                <th className="py-3 pl-3 pr-5">Owning Lead</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/[0.04]">
              {connectors.map((c) => {
                return (
                  <tr
                    key={c.id}
                    className="transition-colors hover:bg-black/[0.015]"
                  >
                    {/* Name & Lane */}
                    <td className="py-3.5 pl-5 pr-3">
                      <div className="font-medium text-ink flex items-center gap-2">
                        <span>{c.name}</span>
                        {c.status === "import_only" && (
                          <span className="rounded bg-black/[0.06] px-1.5 py-0.5 font-mono text-[10px] text-ink-3">
                            Import only
                          </span>
                        )}
                      </div>
                      <div className="font-mono text-[11px] text-ink-3">
                        {c.lane}
                      </div>
                    </td>

                    {/* Last Success */}
                    <td className="px-3 py-3.5 whitespace-nowrap">
                      <span className="font-mono text-[12px] text-ink-2">
                        {new Date(c.lastSuccessfulRun).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </td>

                    {/* Items Processed */}
                    <td className="px-3 py-3.5 whitespace-nowrap">
                      <div className="font-mono text-[12px] font-semibold text-ink">
                        {c.itemsProcessed24h.toLocaleString()}{" "}
                        <span className="font-normal text-ink-3 text-[11px]">
                          / {c.itemsProcessedLifetime.toLocaleString()}
                        </span>
                      </div>
                    </td>

                    {/* Errors */}
                    <td className="px-3 py-3.5 whitespace-nowrap">
                      {c.errorCount24h > 0 ? (
                        <div className="flex flex-col">
                          <span className="font-mono text-[11px] font-semibold text-amber-700">
                            {c.errorCount24h} error
                          </span>
                          {c.lastError && (
                            <span className="max-w-[140px] truncate text-[10.5px] text-ink-3" title={c.lastError}>
                              {c.lastError}
                            </span>
                          )}
                        </div>
                      ) : (
                        <span className="font-mono text-[11px] text-emerald-700">0</span>
                      )}
                    </td>

                    {/* Retry State */}
                    <td className="px-3 py-3.5 whitespace-nowrap">
                      {getRetryBadge(c.retryState)}
                    </td>

                    {/* Latency */}
                    <td className="px-3 py-3.5 whitespace-nowrap">
                      <div className="flex items-center gap-1 font-mono text-[12px]">
                        <Zap className="h-3 w-3 text-champagne" />
                        <span
                          className={
                            c.sourceLatencyMs > 1000
                              ? "text-red-700 font-semibold"
                              : c.sourceLatencyMs > 500
                              ? "text-amber-700"
                              : "text-ink"
                          }
                        >
                          {c.sourceLatencyMs}ms
                        </span>
                      </div>
                    </td>

                    {/* Owning Human */}
                    <td className="py-3.5 pl-3 pr-5 whitespace-nowrap">
                      <div className="flex items-center gap-1.5 text-[12.5px] text-ink-2">
                        <User className="h-3 w-3 text-ink-3" />
                        <span>{c.owningHuman.name}</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
