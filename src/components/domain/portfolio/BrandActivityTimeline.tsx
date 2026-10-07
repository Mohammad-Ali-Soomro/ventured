"use client";

import * as React from "react";
import { ShieldCheck, ArrowRight } from "lucide-react";
import { GlassPanel } from "@/components/ui/GlassPanel";

export interface BrandActivityTimelineProps {
  timeline: {
    id: string;
    actorName: string;
    action: string;
    beforeSummary: string | null;
    afterSummary: string | null;
    timestamp: string;
  }[];
}

export function BrandActivityTimeline({ timeline }: { timeline: BrandActivityTimelineProps["timeline"] }) {
  return (
    <GlassPanel
      variant="strong"
      eyebrow="AUDIT TRAIL // IMMUTABLE LEDGER"
      title={
        <>
          Brand governance & activity <span className="italic">timeline</span>
        </>
      }
    >
      <div className="relative pl-6 space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-black/[0.08]">
        {timeline.map((event) => (
          <div key={event.id} className="relative group">
            {/* Timeline dot */}
            <div className="absolute -left-[27px] top-1.5 h-3 w-3 rounded-full border-2 border-white bg-champagne shadow-xs" />

            <div className="rounded-xl border border-black/[0.05] bg-white/60 p-3.5 space-y-1.5 backdrop-blur-sm">
              <div className="flex items-center justify-between text-[11px]">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-ink">{event.actorName}</span>
                  <span className="font-mono text-[10px] text-ink-3 uppercase tracking-wider rounded bg-sand/60 px-1.5 py-0.5">
                    {event.action.replace(/_/g, " ")}
                  </span>
                </div>
                <span className="font-mono text-[10px] text-ink-3">{event.timestamp}</span>
              </div>

              {(event.beforeSummary || event.afterSummary) && (
                <div className="text-[12px] text-ink-2 flex flex-wrap items-center gap-1.5 font-mono pt-1">
                  {event.beforeSummary && (
                    <span className="text-ink-3 line-through">{event.beforeSummary}</span>
                  )}
                  {event.beforeSummary && event.afterSummary && (
                    <ArrowRight className="h-3 w-3 text-ink-3" />
                  )}
                  {event.afterSummary && (
                    <span className="text-emerald-800 font-medium">{event.afterSummary}</span>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-black/[0.06] pt-3 text-[11px] text-ink-3 flex items-center gap-1.5">
        <ShieldCheck className="h-3.5 w-3.5 text-champagne" />
        <span>Every brand mutation writes an append-only row to audit_events (Rule 7).</span>
      </div>
    </GlassPanel>
  );
}
