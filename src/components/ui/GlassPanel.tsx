import * as React from "react";
import { cn } from "@/lib/utils";

export interface GlassPanelProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  variant?: "default" | "strong";
  eyebrow?: string;
  title?: React.ReactNode;
  headerAction?: React.ReactNode;
  contentClassName?: string;
}

export function GlassPanel({
  variant = "default",
  eyebrow,
  title,
  headerAction,
  children,
  className,
  contentClassName,
  ...props
}: GlassPanelProps) {
  const isStrong = variant === "strong";

  return (
    <div
      className={cn(
        "relative rounded-[24px] border border-white/70 shadow-[inset_0_0_0_1px_rgba(11,18,32,0.06),0_24px_60px_-24px_rgba(11,18,32,0.35)] transition-all duration-150",
        isStrong
          ? "bg-[rgba(255,255,255,0.88)] backdrop-blur-[28px]"
          : "bg-[rgba(255,255,255,0.74)] backdrop-blur-[24px]",
        className
      )}
      {...props}
    >
      {/* 3% subtle noise texture overlay per AGENTS.md design tokens */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-[0.03] mix-blend-overlay z-0"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.8\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")',
        }}
      />
      {(eyebrow || title || headerAction) && (
        <div className="relative z-[1] flex items-center justify-between border-b border-black/[0.06] px-7 py-5">
          <div className="space-y-1">
            {eyebrow && (
              <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-3">
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="font-display text-[24px] font-normal leading-snug tracking-tight text-ink">
                {title}
              </h2>
            )}
          </div>
          {headerAction && <div className="flex items-center gap-2">{headerAction}</div>}
        </div>
      )}
      <div className={cn("relative z-[1] p-7", contentClassName)}>{children}</div>
    </div>
  );
}
