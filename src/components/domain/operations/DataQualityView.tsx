"use client";

import * as React from "react";
import Link from "next/link";
import { AlertTriangle, ShieldAlert, ArrowUpRight } from "lucide-react";
import type { DataQualityIssue } from "@/types/operations";
import { GlassPanel } from "@/components/ui/GlassPanel";

interface DataQualityViewProps {
  issues: DataQualityIssue[];
}

export function DataQualityView({ issues }: DataQualityViewProps) {
  const highCount = issues
    .filter((i) => i.severity === "high")
    .reduce((sum, i) => sum + i.affectedCount, 0);
  const medCount = issues
    .filter((i) => i.severity === "medium")
    .reduce((sum, i) => sum + i.affectedCount, 0);
  const lowCount = issues
    .filter((i) => i.severity === "low")
    .reduce((sum, i) => sum + i.affectedCount, 0);
  const totalCount = highCount + medCount + lowCount;

  return (
    <div className="space-y-6">
      {/* Metric Scorecards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
        <GlassPanel variant="default" className="p-5">
          <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink-3">
            Active Quality Anomalies
          </span>
          <div className="mt-1 font-display text-[32px] font-normal text-ink">
            {totalCount}
          </div>
          <span className="text-[12px] text-ink-3">
            Across 4 database domains
          </span>
        </GlassPanel>

        <GlassPanel variant="default" className="p-5">
          <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-red-700">
            High Severity
          </span>
          <div className="mt-1 font-display text-[32px] font-normal text-red-700">
            {highCount}
          </div>
          <span className="text-[12px] text-red-600/80">
            Missing URLs & overdue deals
          </span>
        </GlassPanel>

        <GlassPanel variant="default" className="p-5">
          <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-amber-700">
            Medium Severity
          </span>
          <div className="mt-1 font-display text-[32px] font-normal text-amber-700">
            {medCount}
          </div>
          <span className="text-[12px] text-amber-700/80">
            Stale verification & unassigned leads
          </span>
        </GlassPanel>

        <GlassPanel variant="default" className="p-5">
          <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-emerald-700">
            Gating Enforcement
          </span>
          <div className="mt-1 font-display text-[32px] font-normal text-emerald-700">
            {lowCount}
          </div>
          <span className="text-[12px] text-emerald-700/80">
            Safely prevented progressions
          </span>
        </GlassPanel>
      </div>

      {/* Auto-Detected Issues List */}
      <div className="space-y-4">
        <div>
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-3">
            AUTOMATIC SYSTEM AUDIT
          </span>
          <h3 className="font-display text-[24px] font-normal tracking-tight text-ink">
            Detected Data Discrepancies & Stale Records
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {issues.map((issue) => {
            const isHigh = issue.severity === "high";
            const isMed = issue.severity === "medium";

            return (
              <div
                key={issue.id}
                className="rounded-[22px] border border-black/[0.08] bg-white/[0.90] p-6 shadow-sm backdrop-blur-md space-y-4"
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.08em] ${
                          isHigh
                            ? "bg-red-100 text-red-700 border border-red-200"
                            : isMed
                            ? "bg-amber-100 text-amber-800 border border-amber-200"
                            : "bg-emerald-100 text-emerald-800 border border-emerald-200"
                        }`}
                      >
                        {isHigh ? (
                          <ShieldAlert className="h-3 w-3" />
                        ) : (
                          <AlertTriangle className="h-3 w-3" />
                        )}
                        <span>{issue.severity} severity</span>
                      </span>

                      <span className="font-mono text-[11.5px] font-semibold text-ink-3">
                        {issue.affectedCount} affected record{issue.affectedCount > 1 ? "s" : ""}
                      </span>
                    </div>

                    <h4 className="mt-2 font-display text-[20px] font-normal text-ink">
                      {issue.title}
                    </h4>
                    <p className="mt-0.5 text-[13px] text-ink-2">
                      {issue.description}
                    </p>
                  </div>
                </div>

                {/* Affected Records Detail */}
                <div className="space-y-2 pt-1 border-t border-black/[0.04]">
                  {issue.records.map((rec, i) => (
                    <div
                      key={i}
                      className="flex flex-col gap-2 rounded-xl border border-black/[0.05] bg-sand/20 p-3 sm:flex-row sm:items-center sm:justify-between text-[13px]"
                    >
                      <div className="flex items-start gap-2.5">
                        <span className="mt-0.5 rounded bg-black/[0.05] px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-ink-3 shrink-0">
                          {rec.entityType}
                        </span>
                        <div>
                          <span className="font-medium text-ink">{rec.label}</span>
                          <p className="text-[12px] text-ink-3 mt-0.5">{rec.detail}</p>
                        </div>
                      </div>

                      <Link
                        href={rec.href}
                        className="inline-flex shrink-0 items-center gap-1 text-[12px] font-medium text-champagne hover:underline self-end sm:self-center"
                      >
                        <span>Resolve in Record</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
