"use client";

import * as React from "react";
import { Sparkles, TrendingUp, ShieldAlert, CheckCircle2 } from "lucide-react";
import type { WeeklyDigestData } from "@/types/discovery";

export function WeeklyDigestCard({ digest }: { digest: WeeklyDigestData }) {
  return (
    <div className="relative overflow-hidden rounded-[24px] border border-white/70 bg-white/[0.82] p-5 shadow-[inset_0_0_0_1px_rgba(11,18,32,0.04),0_16px_40px_-16px_rgba(11,18,32,0.18)] backdrop-blur-[24px]">
      {/* Ambient champagne glow */}
      <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-champagne/10 blur-3xl" />

      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        {/* Left: Headline & AI Brief */}
        <div className="space-y-1.5 max-w-2xl">
          <div className="flex items-center gap-2">
            <span className="flex h-5 items-center gap-1.5 rounded-full bg-champagne/15 px-2.5 py-0.5 font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8C6B38]">
              <Sparkles className="h-3 w-3" />
              <span>Weekly Discovery Digest // Nolan Synthesis</span>
            </span>
            <span className="font-mono text-[11px] text-ink-3">Week 41 Sweep</span>
          </div>

          <h3 className="font-display text-[20px] font-normal leading-tight text-ink sm:text-[22px]">
            {digest.highConfidenceCount} high-potential brand assets identified for{" "}
            <span className="italic">commercial evaluation</span>.
          </h3>

          <p className="font-sans text-[13px] leading-relaxed text-ink-2">
            {digest.highConfidenceHighlight}
          </p>
        </div>

        {/* Right: 3 Key Metrics */}
        <div className="grid grid-cols-3 gap-3 border-t border-black/[0.06] pt-3 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0 shrink-0">
          <div className="space-y-0.5">
            <div className="flex items-center gap-1 text-[11px] font-medium text-ink-3">
              <TrendingUp className="h-3.5 w-3.5 text-champagne shrink-0" />
              <span>Pipeline Flow</span>
            </div>
            <p className="font-mono text-[18px] font-semibold text-ink leading-tight">
              {digest.highConfidenceCount}
            </p>
            <p className="text-[10px] text-ink-3 truncate">Score &ge; 85 GBP</p>
          </div>

          <div className="space-y-0.5">
            <div className="flex items-center gap-1 text-[11px] font-medium text-[#C2410C]">
              <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
              <span>Title Gated</span>
            </div>
            <p className="font-mono text-[18px] font-semibold text-[#C2410C] leading-tight">
              {digest.blockedRightsCount}
            </p>
            <p className="text-[10px] text-ink-3 truncate">Need Confirmation</p>
          </div>

          <div className="space-y-0.5">
            <div className="flex items-center gap-1 text-[11px] font-medium text-ink-2">
              <CheckCircle2 className="h-3.5 w-3.5 text-ink shrink-0" />
              <span>Decisions</span>
            </div>
            <p className="font-mono text-[18px] font-semibold text-ink leading-tight">
              {digest.decisionsNeededCount}
            </p>
            <p className="text-[10px] text-ink-3 truncate">Moses Attention</p>
          </div>
        </div>
      </div>
    </div>
  );
}
