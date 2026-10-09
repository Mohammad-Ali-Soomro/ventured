"use client";

import * as React from "react";
import Image from "next/image";
import { PillButton } from "@/components/ui/PillButton";
import { ArrowUpRight, Compass, Activity } from "lucide-react";
import type { BannerData } from "@/server/queries/commandCenter";

export function CommandCenterBanner({ data }: { data: BannerData }) {
  // Extract words for serif italic formatting
  // e.g. "Three decisions *need you*" -> title with upright "Three decisions " and italic "need you"
  const titleParts = data.headlineTitle.split("*");
  const uprightPart = titleParts[0];
  const italicPart = titleParts[1] || "";

  return (
    <div className="relative w-full overflow-hidden rounded-[28px] border border-white/20 select-none min-h-[460px] md:h-[480px]">
      {/* Background Image with slow Ken Burns effect */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="relative h-full w-full animate-ken-burns">
          <Image
            src="/images/command.webp"
            alt="Command Center background"
            fill
            priority
            placeholder="blur"
            blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMEExNDI4Ii8+PC9zdmc+"
            sizes="100vw"
            className="object-cover object-center brightness-[0.92] contrast-[1.05]"
          />
        </div>
      </div>

      {/* 20% Paper veil */}
      <div className="absolute inset-0 bg-[#FBFAF7]/15 mix-blend-overlay pointer-events-none" />

      {/* Deep Navy Gradient Fade towards bottom */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to top, #0A1428 0%, rgba(10, 20, 40, 0.90) 35%, rgba(10, 20, 40, 0.45) 68%, rgba(10, 20, 40, 0.2) 100%)",
        }}
      />

      {/* Main Banner Content */}
      <div className="relative z-10 flex h-full flex-col justify-between p-6 sm:p-10 md:p-12">
        {/* Top Eyebrow */}
        <div>
          <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-white/80">
            COMMAND CENTER
          </span>
        </div>

        {/* Center/Lower: Headline, subtext and Action Pills */}
        <div className="my-auto max-w-4xl space-y-3 pt-6">
          <h1 className="font-display text-[34px] sm:text-[44px] md:text-[52px] font-normal leading-[1.02] tracking-tight text-white drop-shadow-sm">
            {data.greeting}, Moses. {uprightPart}
            {italicPart && <span className="italic">{italicPart}</span>}.
          </h1>
          <p className="font-sans text-[14px] sm:text-[15px] leading-relaxed text-white/80 max-w-2xl">
            <span className="font-mono text-[13px] text-champagne mr-2 font-medium">
              {data.todayDateFormatted} —
            </span>
            {data.sublineSummary}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-4">
            <PillButton
              variant="onPhoto"
              size="lg"
              href="/work?filter=approval"
              rightIcon={<ArrowUpRight className="h-4 w-4" />}
            >
              Review decisions ({data.pendingApprovalsCount})
            </PillButton>
            <PillButton
              variant="glass"
              size="lg"
              href="/market"
              leftIcon={<Compass className="h-4 w-4" />}
            >
              Open New IP Discovery
            </PillButton>
          </div>
        </div>

        {/* Bottom Eyebrow Row: LIVE SOURCES (Styled exactly like matrix.build BUILT-IN row) */}
        <div className="border-t border-white/15 pt-4">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60 font-sans">
              <Activity className="h-3 w-3 stroke-[2] text-champagne" />
              <span>LIVE SOURCES:</span>
            </div>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              {data.connectors.map((conn) => {
                const isDegraded = conn.status === "degraded";
                const isError = conn.status === "error";

                return (
                  <div
                    key={conn.id}
                    className="flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.08] px-3 py-1 text-[12px] font-medium text-white backdrop-blur-md"
                    title={`Last synced: ${conn.lastSuccessAt} (${conn.latencyMs}ms)`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isError
                          ? "bg-red-400"
                          : isDegraded
                          ? "bg-amber-400"
                          : "bg-emerald-400"
                      } shadow-[0_0_6px_currentColor]`}
                    />
                    <span className="tracking-tight text-white/95">{conn.name}</span>
                    <span className="font-mono text-[10px] text-white/50">
                      {conn.latencyMs}ms
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
