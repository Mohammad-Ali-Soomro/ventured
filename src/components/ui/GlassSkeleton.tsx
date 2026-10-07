import * as React from "react";
import { cn } from "@/lib/utils";

export interface GlassSkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "rectangular" | "circular" | "pill" | "card";
}

export function GlassSkeleton({
  variant = "rectangular",
  className,
  ...props
}: GlassSkeletonProps) {
  const variantStyles = {
    rectangular: "rounded-xl",
    circular: "rounded-full",
    pill: "rounded-full",
    card: "rounded-[24px]",
  };

  return (
    <div
      className={cn(
        "animate-pulse bg-white/40 backdrop-blur-md border border-white/40 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.2)]",
        variantStyles[variant],
        className
      )}
      {...props}
    />
  );
}

export function GlassCardSkeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "rounded-[24px] border border-white/70 bg-white/[0.60] p-6 backdrop-blur-[20px] shadow-[inset_0_0_0_1px_rgba(11,18,32,0.04),0_24px_60px_-24px_rgba(11,18,32,0.2)]",
        className
      )}
    >
      <div className="flex items-center justify-between pb-4">
        <GlassSkeleton className="h-3 w-28" />
        <GlassSkeleton className="h-4 w-16" variant="pill" />
      </div>
      <GlassSkeleton className="my-3 h-9 w-36" />
      <div className="border-t border-black/[0.04] pt-3">
        <GlassSkeleton className="h-3 w-44" />
      </div>
    </div>
  );
}
