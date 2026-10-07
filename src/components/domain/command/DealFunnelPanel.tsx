"use client";

import * as React from "react";
import Link from "next/link";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell,
} from "recharts";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { ArrowUpRight } from "lucide-react";
import type { FunnelStageItem } from "@/server/queries/commandCenter";

// Custom Glass Tooltip complying with Daylight Glass tokens
function CustomTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ value: number; payload: FunnelStageItem }>;
  label?: string;
}) {
  if (active && payload && payload.length) {
    const item = payload[0].payload;
    return (
      <div className="rounded-[14px] border border-white/80 bg-white/[0.92] p-3 shadow-[0_12px_28px_rgba(11,18,32,0.18)] backdrop-blur-xl">
        <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-3">
          {label}
        </p>
        <div className="my-1 flex items-baseline gap-2">
          <span className="font-mono text-xl font-normal text-ink">
            {item.count} deals
          </span>
        </div>
        <p className="font-mono text-[11px] text-ink-3">
          Average Stage Age: <strong className="text-ink">{item.avgAgeDays}d</strong>
        </p>
      </div>
    );
  }
  return null;
}

export function DealFunnelPanel({ data }: { data: FunnelStageItem[] }) {
  return (
    <GlassPanel
      variant="strong"
      eyebrow="COMMERCIAL VELOCITY // 9-STAGE PIPELINE"
      title={
        <>
          Deal progression funnel & stage <span className="italic">velocity</span>
        </>
      }
      headerAction={
        <Link
          href="/deals"
          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink-3 hover:text-ink transition-colors"
        >
          <span>Pipeline View</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      }
    >
      <div className="h-64 w-full pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 10, right: 10, left: -20, bottom: 20 }}
          >
            {/* Hairline horizontal gridlines only (AGENTS.md rule) */}
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="rgba(11, 18, 32, 0.08)"
            />
            <XAxis
              dataKey="stage"
              stroke="#5B6679"
              fontSize={10}
              tickLine={false}
              axisLine={{ stroke: "rgba(11, 18, 32, 0.12)" }}
              tick={{ fill: "#5B6679", fontWeight: 500 }}
              interval={0}
              angle={-25}
              textAnchor="end"
            />
            <YAxis
              stroke="#5B6679"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              allowDecimals={false}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar
              dataKey="count"
              radius={[6, 6, 0, 0]}
              maxBarSize={42}
            >
              {data.map((entry, index) => {
                // Gradient between ink (#0B1220) and champagne (#B08D57)
                const isLateStage = index >= 6;
                const isMidStage = index >= 3 && index < 6;
                const fill = isLateStage
                  ? "#B08D57"
                  : isMidStage
                  ? "#2B3547"
                  : "#0B1220";
                return <Cell key={`cell-${entry.stageKey}`} fill={fill} />;
              })}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="flex flex-wrap items-center justify-between border-t border-black/[0.06] pt-3 text-[11px] text-ink-3">
        <span className="font-mono text-[10px]">
          Monochrome Ink & Champagne Progression
        </span>
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#0B1220]" />
            <span>Early Sourced</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#B08D57]" />
            <span>Late / Executed</span>
          </span>
        </div>
      </div>
    </GlassPanel>
  );
}
