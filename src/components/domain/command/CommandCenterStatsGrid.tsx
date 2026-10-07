"use client";

import * as React from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Clock,
  Calendar,
  Layers,
  PieChart as PieIcon,
  Cpu,
  ArrowRight,
} from "lucide-react";
import { SampleDataChip } from "@/components/ui/SampleDataChip";
import type {
  PipelineAtRiskData,
  DecisionQueueData,
  Deadlines30_60_90Data,
  CommercialMovementData,
  PortfolioCoverageData,
  AutomationHealthData,
} from "@/server/queries/commandCenter";

export interface CommandCenterStatsGridProps {
  pipelineAtRisk: PipelineAtRiskData;
  decisionQueue: DecisionQueueData;
  deadlines: Deadlines30_60_90Data;
  commercialMovement: CommercialMovementData;
  portfolioCoverage: PortfolioCoverageData;
  automationHealth: AutomationHealthData;
}

export function CommandCenterStatsGrid({
  pipelineAtRisk,
  decisionQueue,
  deadlines,
  commercialMovement,
  portfolioCoverage,
  automationHealth,
}: CommandCenterStatsGridProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {/* 1. Pipeline at Risk Card */}
      <Link
        href="/deals?filter=at-risk"
        className="group flex flex-col justify-between rounded-[24px] border border-white/70 bg-white/[0.76] p-6 shadow-[inset_0_0_0_1px_rgba(11,18,32,0.06),0_24px_60px_-24px_rgba(11,18,32,0.35)] backdrop-blur-[24px] transition-all duration-150 hover:-translate-y-1 hover:bg-white/[0.85] hover:shadow-[0_28px_68px_-20px_rgba(11,18,32,0.4)]"
      >
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-3">
            <AlertTriangle className="h-3.5 w-3.5 text-[#C2410C]" />
            <span>Pipeline At Risk</span>
          </div>
          <SampleDataChip />
        </div>

        <div className="my-3">
          <div className="flex items-baseline gap-2">
            <span className="font-mono text-3xl md:text-4xl font-normal tracking-tight text-ink">
              {pipelineAtRisk.count}
            </span>
            <span className="font-sans text-xs text-ink-3 font-medium">deals blocked</span>
          </div>
          <div className="mt-1 flex items-center gap-2">
            <span className="font-mono text-sm font-medium text-[#C2410C]">
              ${(pipelineAtRisk.totalVolume / 1000000).toFixed(2)}M volume
            </span>
            <span className="text-[11px] text-ink-3">requires rights review</span>
          </div>
        </div>

        <div className="border-t border-black/[0.06] pt-3 flex items-center justify-between text-[11px] text-ink-3">
          <span className="truncate max-w-[190px]">{pipelineAtRisk.sourceLine}</span>
          <span className="inline-flex items-center gap-1 font-medium text-ink group-hover:text-champagne transition-colors">
            Filter Deals <ArrowRight className="h-3 w-3" />
          </span>
        </div>
      </Link>

      {/* 2. Decision Queue Card */}
      <Link
        href="/work?filter=approval"
        className="group flex flex-col justify-between rounded-[24px] border border-white/70 bg-white/[0.76] p-6 shadow-[inset_0_0_0_1px_rgba(11,18,32,0.06),0_24px_60px_-24px_rgba(11,18,32,0.35)] backdrop-blur-[24px] transition-all duration-150 hover:-translate-y-1 hover:bg-white/[0.85] hover:shadow-[0_28px_68px_-20px_rgba(11,18,32,0.4)]"
      >
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-3">
            <Clock className="h-3.5 w-3.5 text-champagne" />
            <span>Decision Queue</span>
          </div>
          <span className="rounded-md bg-champagne/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-champagne font-medium">
            Owner Sovereignty
          </span>
        </div>

        <div className="my-3">
          <div className="flex items-baseline gap-2">
            <span className="font-mono text-3xl md:text-4xl font-normal tracking-tight text-ink">
              {decisionQueue.pendingCount}
            </span>
            <span className="font-sans text-xs text-ink-3 font-medium">pending Moses signature</span>
          </div>
          <div className="mt-1 flex items-center gap-2">
            <span className="font-mono text-xs font-semibold text-ink-2">
              Oldest: {decisionQueue.oldestAgeDays}d ago
            </span>
            <span className="truncate text-[11px] text-ink-3 max-w-[150px]">
              {decisionQueue.oldestItemTitle}
            </span>
          </div>
        </div>

        <div className="border-t border-black/[0.06] pt-3 flex items-center justify-between text-[11px] text-ink-3">
          <span className="truncate max-w-[190px]">{decisionQueue.sourceLine}</span>
          <span className="inline-flex items-center gap-1 font-medium text-ink group-hover:text-champagne transition-colors">
            Open Approvals <ArrowRight className="h-3 w-3" />
          </span>
        </div>
      </Link>

      {/* 3. Next 30 / 60 / 90 Card with Segmented Bar */}
      <div className="flex flex-col justify-between rounded-[24px] border border-white/70 bg-white/[0.76] p-6 shadow-[inset_0_0_0_1px_rgba(11,18,32,0.06),0_24px_60px_-24px_rgba(11,18,32,0.35)] backdrop-blur-[24px] transition-all duration-150 hover:-translate-y-1 hover:bg-white/[0.85]">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-3">
            <Calendar className="h-3.5 w-3.5 text-ink-2" />
            <span>Next 30 / 60 / 90</span>
          </div>
          <span className="font-mono text-[11px] text-ink-3">{deadlines.total} items</span>
        </div>

        <div className="my-3">
          {/* Segmented Counts */}
          <div className="grid grid-cols-3 gap-2 pb-2 text-center">
            <div className="rounded-xl bg-[#C2410C]/[0.08] p-1.5">
              <span className="font-mono text-xl font-normal text-[#C2410C] block">
                {deadlines.next30}
              </span>
              <span className="font-sans text-[10px] text-ink-3 font-medium uppercase tracking-wider">
                &lt; 30 Days
              </span>
            </div>
            <div className="rounded-xl bg-[#B7791F]/[0.08] p-1.5">
              <span className="font-mono text-xl font-normal text-[#B7791F] block">
                {deadlines.next60}
              </span>
              <span className="font-sans text-[10px] text-ink-3 font-medium uppercase tracking-wider">
                60 Days
              </span>
            </div>
            <div className="rounded-xl bg-ink/5 p-1.5">
              <span className="font-mono text-xl font-normal text-ink-2 block">
                {deadlines.next90}
              </span>
              <span className="font-sans text-[10px] text-ink-3 font-medium uppercase tracking-wider">
                90 Days
              </span>
            </div>
          </div>

          {/* Segmented visual progress bar */}
          <div className="flex h-1.5 w-full overflow-hidden rounded-full bg-black/[0.06] mt-2">
            <div
              className="bg-[#C2410C] transition-all"
              style={{ width: `${(deadlines.next30 / deadlines.total) * 100}%` }}
              title="30-day deadlines"
            />
            <div
              className="bg-[#B7791F] transition-all"
              style={{ width: `${(deadlines.next60 / deadlines.total) * 100}%` }}
              title="60-day deadlines"
            />
            <div
              className="bg-ink-3 transition-all"
              style={{ width: `${(deadlines.next90 / deadlines.total) * 100}%` }}
              title="90-day deadlines"
            />
          </div>
        </div>

        <div className="border-t border-black/[0.06] pt-3 flex items-center justify-between text-[11px] text-ink-3">
          <span className="truncate">{deadlines.sourceLine}</span>
          <span className="font-mono text-[10px]">{deadlines.lastRefreshed}</span>
        </div>
      </div>

      {/* 4. Commercial Movement Card (Money status discipline: pipeline never revenue) */}
      <div className="flex flex-col justify-between rounded-[24px] border border-white/70 bg-white/[0.76] p-6 shadow-[inset_0_0_0_1px_rgba(11,18,32,0.06),0_24px_60px_-24px_rgba(11,18,32,0.35)] backdrop-blur-[24px] transition-all duration-150 hover:-translate-y-1 hover:bg-white/[0.85]">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-3">
            <Layers className="h-3.5 w-3.5 text-ink-2" />
            <span>Commercial Movement</span>
          </div>
          <span className="rounded-md bg-ink/5 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink-2 font-medium">
            Pipeline Only
          </span>
        </div>

        <div className="my-3">
          <div className="flex items-baseline gap-2">
            <span className="font-mono text-3xl md:text-4xl font-normal tracking-tight text-ink">
              ${(commercialMovement.totalWeightedPipeline / 1000000).toFixed(2)}M
            </span>
            <span className="font-sans text-xs text-ink-3 font-medium">pipeline total</span>
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5 text-[11px]">
            {commercialMovement.stageBreakdown.slice(0, 4).map((s) => (
              <span
                key={s.stage}
                className="rounded-md border border-black/[0.06] bg-white/70 px-2 py-0.5 font-mono text-[10px] text-ink-2"
              >
                {s.stage}: <strong className="text-ink">{s.count}</strong>
              </span>
            ))}
          </div>
        </div>

        <div className="border-t border-black/[0.06] pt-3 flex items-center justify-between text-[11px] text-ink-3">
          <span className="truncate">{commercialMovement.sourceLine}</span>
          <span className="font-mono text-[10px]">{commercialMovement.lastRefreshed}</span>
        </div>
      </div>

      {/* 5. Portfolio Coverage Card (Ring Chart in Ink & Champagne) */}
      <div className="flex flex-col justify-between rounded-[24px] border border-white/70 bg-white/[0.76] p-6 shadow-[inset_0_0_0_1px_rgba(11,18,32,0.06),0_24px_60px_-24px_rgba(11,18,32,0.35)] backdrop-blur-[24px] transition-all duration-150 hover:-translate-y-1 hover:bg-white/[0.85]">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-3">
            <PieIcon className="h-3.5 w-3.5 text-champagne" />
            <span>Portfolio Coverage</span>
          </div>
          <SampleDataChip />
        </div>

        <div className="my-2 flex items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-baseline gap-1">
              <span className="font-mono text-3xl md:text-4xl font-normal tracking-tight text-ink">
                {portfolioCoverage.percentage}%
              </span>
            </div>
            <p className="text-[12px] text-ink-3 leading-snug">
              {portfolioCoverage.clearedBrands} of {portfolioCoverage.totalBrands} brands have current title chain clearance.
            </p>
          </div>

          {/* SVG Ring Chart in Monochrome Ink & Champagne */}
          <div className="relative h-16 w-16 shrink-0">
            <svg viewBox="0 0 36 36" className="h-16 w-16 -rotate-90">
              {/* Background ring */}
              <circle
                cx="18"
                cy="18"
                r="15.5"
                fill="none"
                stroke="rgba(11, 18, 32, 0.08)"
                strokeWidth="3"
              />
              {/* Foreground champagne ring */}
              <circle
                cx="18"
                cy="18"
                r="15.5"
                fill="none"
                stroke="#B08D57"
                strokeWidth="3"
                strokeDasharray="97.4"
                strokeDashoffset={97.4 * (1 - portfolioCoverage.percentage / 100)}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center font-mono text-[11px] font-medium text-ink">
              {portfolioCoverage.clearedBrands}/{portfolioCoverage.totalBrands}
            </div>
          </div>
        </div>

        <div className="border-t border-black/[0.06] pt-3 flex items-center justify-between text-[11px] text-ink-3">
          <span className="truncate">{portfolioCoverage.sourceLine}</span>
          <span className="font-mono text-[10px]">{portfolioCoverage.lastRefreshed}</span>
        </div>
      </div>

      {/* 6. Automation Health Card */}
      <div className="flex flex-col justify-between rounded-[24px] border border-white/70 bg-white/[0.76] p-6 shadow-[inset_0_0_0_1px_rgba(11,18,32,0.06),0_24px_60px_-24px_rgba(11,18,32,0.35)] backdrop-blur-[24px] transition-all duration-150 hover:-translate-y-1 hover:bg-white/[0.85]">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-3">
            <Cpu className="h-3.5 w-3.5 text-ink-2" />
            <span>Automation Health</span>
          </div>
          <div className="flex items-center gap-1.5 rounded-full border border-amber-600/30 bg-amber-600/[0.12] px-2.5 py-0.5 text-[11px] font-medium text-amber-800">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse" />
            <span>1 Degraded</span>
          </div>
        </div>

        <div className="my-3">
          <div className="flex items-baseline gap-2">
            <span className="font-mono text-3xl md:text-4xl font-normal tracking-tight text-ink">
              {automationHealth.activeAgentsCount}
            </span>
            <span className="font-sans text-xs text-ink-3 font-medium">agents executing</span>
          </div>
          <div className="mt-1 flex items-center gap-2 text-[12px]">
            <span className="text-[#C2410C] font-mono font-medium">
              {automationHealth.failedRunsCount} failed runs
            </span>
            <span className="text-ink-3">•</span>
            <span className="text-ink-3 font-sans">Oak Point rate limit</span>
          </div>
        </div>

        <div className="border-t border-black/[0.06] pt-3 flex items-center justify-between text-[11px] text-ink-3">
          <span className="truncate">{automationHealth.sourceLine}</span>
          <span className="font-mono text-[10px]">{automationHealth.lastRefreshed}</span>
        </div>
      </div>
    </div>
  );
}
