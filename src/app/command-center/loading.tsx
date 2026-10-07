import * as React from "react";
import { GlassSkeleton, GlassCardSkeleton } from "@/components/ui/GlassSkeleton";

export default function CommandCenterLoading() {
  return (
    <div className="space-y-6 pb-12">
      {/* Banner Skeleton */}
      <div className="relative w-full overflow-hidden rounded-[28px] border border-white/20 min-h-[460px] md:h-[480px] bg-navy/60 p-8 sm:p-12 flex flex-col justify-between">
        <GlassSkeleton className="h-4 w-36" variant="pill" />
        <div className="space-y-4 max-w-2xl">
          <GlassSkeleton className="h-12 w-3/4" />
          <GlassSkeleton className="h-4 w-1/2" />
          <div className="flex gap-3 pt-4">
            <GlassSkeleton className="h-12 w-44" variant="pill" />
            <GlassSkeleton className="h-12 w-48" variant="pill" />
          </div>
        </div>
        <div className="border-t border-white/10 pt-4 flex gap-4">
          <GlassSkeleton className="h-6 w-24" variant="pill" />
          <GlassSkeleton className="h-6 w-32" variant="pill" />
          <GlassSkeleton className="h-6 w-32" variant="pill" />
        </div>
      </div>

      {/* 6-Card Grid Skeleton */}
      <div className="-mt-12 relative z-10 space-y-6 px-1 sm:px-2 md:px-3">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <GlassCardSkeleton key={i} />
          ))}
        </div>

        {/* 2-Column Panels Skeleton */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="rounded-[24px] border border-white/70 bg-white/[0.76] p-6 backdrop-blur-[24px] space-y-4">
              <GlassSkeleton className="h-5 w-48" />
              <div className="space-y-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <GlassSkeleton key={i} className="h-20 w-full" variant="card" />
                ))}
              </div>
            </div>
            <div className="rounded-[24px] border border-white/70 bg-white/[0.76] p-6 backdrop-blur-[24px] space-y-4">
              <GlassSkeleton className="h-5 w-40" />
              <GlassSkeleton className="h-64 w-full" />
            </div>
          </div>

          <div className="space-y-6">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="rounded-[24px] border border-white/70 bg-white/[0.76] p-6 backdrop-blur-[24px] space-y-4"
              >
                <GlassSkeleton className="h-5 w-48" />
                <div className="space-y-3">
                  {Array.from({ length: 4 }).map((_, j) => (
                    <GlassSkeleton key={j} className="h-14 w-full" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
