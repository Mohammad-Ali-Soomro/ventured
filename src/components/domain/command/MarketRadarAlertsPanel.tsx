"use client";

import * as React from "react";
import Link from "next/link";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { RightsStateChip } from "@/components/ui/StatusChip";
import { ArrowUpRight, Radar } from "lucide-react";
import type { MarketAlertItem } from "@/server/queries/commandCenter";

export function MarketRadarAlertsPanel({ alerts }: { alerts: MarketAlertItem[] }) {
  return (
    <GlassPanel
      variant="strong"
      eyebrow="DISCOVERY PIPELINE // BRAND INGESTION ALERTS"
      title={
        <>
          Newest candidates & bankruptcy <span className="italic">intake</span> hits
        </>
      }
      headerAction={
        <Link
          href="/market"
          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink-3 hover:text-ink transition-colors"
        >
          <span>Market Radar</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      }
    >
      <div className="divide-y divide-black/[0.06]">
        {alerts.map((candidate) => (
          <Link
            key={candidate.id}
            href={`/market-radar`}
            className="group flex flex-col gap-2.5 py-3.5 transition-colors hover:bg-black/[0.02] rounded-xl px-2 sm:flex-row sm:items-center sm:justify-between"
          >
            {/* Candidate Name, Lane & Jurisdiction */}
            <div className="flex items-start gap-3 min-w-0 flex-1">
              <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sand/60 text-ink-2 group-hover:bg-champagne/20 transition-colors">
                <Radar className="h-4 w-4 stroke-[1.75]" />
              </div>
              <div className="space-y-0.5 min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-display text-[17px] sm:text-[18px] font-normal text-ink group-hover:text-champagne transition-colors truncate">
                    {candidate.name}
                  </span>
                  <span className="rounded-md border border-black/10 bg-white/70 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink-3 shrink-0">
                    {candidate.sourceLane.replace("_", " ")}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-[11px] text-ink-3 truncate">
                  <span>{candidate.jurisdiction}</span>
                  <span>•</span>
                  <span>Discovered {candidate.discoveredAt}</span>
                </div>
              </div>
            </div>

            {/* Global Brand Potential Score & Rights Chip */}
            <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto shrink-0 pl-11 sm:pl-0">
              {/* GBP Pill Badge */}
              <div
                className="flex items-center gap-1.5 rounded-full border border-champagne/40 bg-champagne/[0.08] px-2.5 py-1 text-[11px] font-mono text-champagne shrink-0"
                title={`Global Brand Potential: ${candidate.gbpScore}/100 (Confidence: ${Math.round(
                  candidate.scoreConfidence * 100
                )}%)`}
              >
                <span>GBP</span>
                <strong className="text-ink font-semibold">{candidate.gbpScore}</strong>
              </div>

              <div className="shrink-0">
                <RightsStateChip state={candidate.rightsState} />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </GlassPanel>
  );
}
