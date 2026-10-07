"use client";

import * as React from "react";
import { ArrowUpRight, ArrowDownRight, Minus, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";
import { SampleDataChip } from "./SampleDataChip";

export interface StatDelta {
  value: string;
  isPositive?: boolean;
  neutral?: boolean;
}

export interface StatProps extends React.HTMLAttributes<HTMLDivElement> {
  label: string;
  value: number | string;
  delta?: StatDelta;
  sourceLine?: string;
  lastRefreshed?: string;
  prefix?: string;
  suffix?: string;
  isSample?: boolean;
  statusTag?: string;
}

export function Stat({
  label,
  value,
  delta,
  sourceLine,
  lastRefreshed,
  prefix = "",
  suffix = "",
  isSample = false,
  statusTag,
  className,
  ...props
}: StatProps) {
  const numericValue = typeof value === "number" ? value : parseFloat(value.toString().replace(/[^0-9.-]+/g, ""));
  const isNumber = !isNaN(numericValue) && typeof value === "number";

  const [displayValue, setDisplayValue] = React.useState<number>(0);

  React.useEffect(() => {
    if (!isNumber) return;

    let frameId: number;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      frameId = requestAnimationFrame(() => {
        setDisplayValue(numericValue);
      });
      return () => cancelAnimationFrame(frameId);
    }

    const duration = 1000; // 1s calm count-up
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(easeOut * numericValue);

      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      } else {
        setDisplayValue(numericValue);
      }
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [numericValue, isNumber]);

  const formattedValue = React.useMemo(() => {
    if (!isNumber) return value;
    if (Number.isInteger(numericValue)) {
      return Math.round(displayValue).toLocaleString();
    }
    return displayValue.toLocaleString(undefined, {
      minimumFractionDigits: 1,
      maximumFractionDigits: 2,
    });
  }, [isNumber, numericValue, displayValue, value]);

  return (
    <div
      className={cn(
        "group relative flex flex-col justify-between rounded-[24px] border border-white/70 bg-white/[0.74] p-6 shadow-[inset_0_0_0_1px_rgba(11,18,32,0.06),0_24px_60px_-24px_rgba(11,18,32,0.35)] backdrop-blur-[24px] transition-all duration-150 hover:-translate-y-1 hover:bg-white/[0.82] hover:shadow-[inset_0_0_0_1px_rgba(11,18,32,0.08),0_28px_68px_-20px_rgba(11,18,32,0.4)]",
        className
      )}
      {...props}
    >
      {/* Top Header */}
      <div className="flex items-start justify-between gap-2">
        <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-3">
          {label}
        </span>
        <div className="flex items-center gap-1.5">
          {statusTag && (
            <span className="rounded-md bg-ink/5 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink-2">
              {statusTag}
            </span>
          )}
          {isSample && <SampleDataChip />}
        </div>
      </div>

      {/* Main Metric Value */}
      <div className="my-4 flex items-baseline gap-1">
        {prefix && (
          <span className="font-mono text-xl font-normal text-ink-2">{prefix}</span>
        )}
        <span className="font-mono text-3xl md:text-4xl font-normal tracking-tight text-ink tabular-nums">
          {formattedValue}
        </span>
        {suffix && (
          <span className="font-mono text-sm font-normal text-ink-3 ml-0.5">{suffix}</span>
        )}
      </div>

      {/* Delta and Metadata Footer */}
      <div className="space-y-2 border-t border-black/[0.06] pt-3">
        {delta && (
          <div className="flex items-center gap-1.5 text-[12px] font-medium">
            {delta.neutral ? (
              <span className="inline-flex items-center text-ink-3">
                <Minus className="mr-0.5 h-3.5 w-3.5" />
                {delta.value}
              </span>
            ) : delta.isPositive ? (
              <span className="inline-flex items-center text-[#047857]">
                <ArrowUpRight className="mr-0.5 h-3.5 w-3.5 stroke-[2]" />
                {delta.value}
              </span>
            ) : (
              <span className="inline-flex items-center text-[#C2410C]">
                <ArrowDownRight className="mr-0.5 h-3.5 w-3.5 stroke-[2]" />
                {delta.value}
              </span>
            )}
            <span className="text-ink-3 text-[11px]">vs prior cycle</span>
          </div>
        )}

        <div className="flex items-center justify-between text-[11px] text-ink-3">
          {sourceLine && (
            <span className="truncate max-w-[180px] font-sans" title={sourceLine}>
              {sourceLine}
            </span>
          )}
          {lastRefreshed && (
            <span className="ml-auto inline-flex items-center gap-1 font-mono text-[10px] text-ink-3/80">
              <RefreshCw className="h-2.5 w-2.5 opacity-60" />
              {lastRefreshed}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
