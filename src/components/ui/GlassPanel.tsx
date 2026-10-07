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
        "rounded-[24px] border border-white/70 shadow-[inset_0_0_0_1px_rgba(11,18,32,0.06),0_24px_60px_-24px_rgba(11,18,32,0.35)] transition-all duration-150",
        isStrong
          ? "bg-[rgba(255,255,255,0.88)] backdrop-blur-[28px]"
          : "bg-[rgba(255,255,255,0.74)] backdrop-blur-[24px]",
        className
      )}
      {...props}
    >
      {(eyebrow || title || headerAction) && (
        <div className="flex items-center justify-between border-b border-black/[0.06] px-7 py-5">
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
      <div className={cn("p-7", contentClassName)}>{children}</div>
    </div>
  );
}
