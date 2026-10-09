"use client";

import * as React from "react";
import Link from "next/link";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { ExternalLink, ArrowUpRight, Clock } from "lucide-react";
import type { DeadlineItem } from "@/server/queries/commandCenter";

export function DeadlinesPanel({ deadlines }: { deadlines: DeadlineItem[] }) {
  return (
    <GlassPanel
      variant="strong"
      eyebrow="CRITICAL HORIZONS // STATUTORY & CONTRACTUAL"
      title={
        <>
          Actionable deadlines & imminent <span className="italic">renewals</span>
        </>
      }
      headerAction={
        <Link
          href="/rights"
          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink-3 hover:text-ink transition-colors"
        >
          <span>All Filings</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      }
    >
      {deadlines.length === 0 ? (
        <div className="py-8 text-center text-sm text-ink-3">
          No critical statutory or deal deadlines in the next 30 days.
        </div>
      ) : (
        <div className="divide-y divide-black/[0.06]">
          {deadlines.map((item) => {
            const urgencyColor =
              item.urgency === "urgent"
                ? "bg-[#C2410C] shadow-[0_0_8px_rgba(194,65,12,0.6)]"
                : item.urgency === "soon"
                ? "bg-[#B7791F]"
                : "bg-slate-400";

            return (
              <div
                key={item.id}
                className="flex flex-col gap-2 py-3.5 sm:flex-row sm:items-center sm:justify-between transition-colors hover:bg-black/[0.02] rounded-xl px-2"
              >
                <div className="flex items-start gap-3 min-w-0 flex-1">
                  <span
                    className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${urgencyColor}`}
                    title={`Urgency: ${item.urgency}`}
                  />
                  <div className="space-y-0.5 min-w-0 flex-1">
                    <p className="text-[13.5px] font-medium text-ink leading-snug break-words">
                      {item.title}
                    </p>
                    <div className="flex flex-wrap items-center gap-2 text-[11px] text-ink-3">
                      <span>Owner: {item.ownerName}</span>
                      <span>•</span>
                      <span className="uppercase text-[10px] tracking-wider font-mono">
                        {item.entityType.replace("_", " ")}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 self-end sm:self-auto shrink-0 pl-5 sm:pl-0">
                  <div className="flex items-center gap-1 font-mono text-[11px] text-ink-2 font-medium">
                    <Clock className="h-3 w-3 text-ink-3" />
                    <span>{item.dueDate}</span>
                  </div>

                  {item.sourceUrl && (
                    <a
                      href={item.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      title="Open source registry evidence"
                      className="rounded-full p-1 text-ink-3 hover:bg-black/5 hover:text-ink transition-colors"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </GlassPanel>
  );
}
