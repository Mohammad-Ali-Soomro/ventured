"use client";

import * as React from "react";
import { Scale, Globe, ExternalLink, Calendar } from "lucide-react";
import { GlassPanel } from "@/components/ui/GlassPanel";

export interface BrandIpMattersListProps {
  matters: {
    id: string;
    kind: "trademark" | "copyright" | "domain";
    jurisdiction: string;
    referenceNumber: string;
    status: string;
    renewalDate: string | null;
    sourceUrl: string | null;
  }[];
}

export function BrandIpMattersList({ matters }: { matters: BrandIpMattersListProps["matters"] }) {
  return (
    <GlassPanel
      variant="strong"
      eyebrow="STATUTORY PORTFOLIO // DOCKETS & REGISTRATIONS"
      title={
        <>
          IP matters & active <span className="italic">trademark</span> filings
        </>
      }
    >
      <div className="divide-y divide-black/[0.06]">
        {matters.map((m) => {
          const isDomain = m.kind === "domain";
          const Icon = isDomain ? Globe : Scale;

          return (
            <div
              key={m.id}
              className="flex flex-col gap-2 py-3.5 sm:flex-row sm:items-center sm:justify-between transition-colors hover:bg-black/[0.02] rounded-xl px-2"
            >
              <div className="flex items-start gap-3">
                <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sand/60 text-ink-2">
                  <Icon className="h-4 w-4 stroke-[1.75]" />
                </div>
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm font-semibold text-ink">
                      {m.referenceNumber}
                    </span>
                    <span className="rounded-md border border-black/10 bg-white/70 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink-3">
                      {m.jurisdiction}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-ink-3">
                    <span className="font-medium text-emerald-800">{m.status}</span>
                    <span>•</span>
                    <span className="uppercase text-[10px] font-mono tracking-wider">{m.kind}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 self-end sm:self-auto shrink-0">
                <div className="flex items-center gap-1 font-mono text-[11px] text-ink-2">
                  <Calendar className="h-3 w-3 text-ink-3" />
                  <span>
                    Renewal: {m.renewalDate || <span className="italic text-ink-3">Not recorded</span>}
                  </span>
                </div>

                {m.sourceUrl ? (
                  <a
                    href={m.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full p-1 text-ink-3 hover:bg-black/5 hover:text-ink transition-colors"
                    title="View registry docket"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="text-[11px] italic text-ink-3">Not recorded</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </GlassPanel>
  );
}
