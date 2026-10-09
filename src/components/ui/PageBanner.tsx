"use client";

import * as React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export interface PageBannerProps {
  imageSrc: string;
  eyebrow?: string;
  titleNodes: React.ReactNode;
  subtitle?: string;
  actions?: React.ReactNode;
  heightVariant?: "tall" | "slim";
  className?: string;
}

export function PageBanner({
  imageSrc,
  eyebrow,
  titleNodes,
  subtitle,
  actions,
  heightVariant = "tall",
  className,
}: PageBannerProps) {
  const isTall = heightVariant === "tall";

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden rounded-[28px] border border-white/20 select-none",
        isTall ? "min-h-[380px] sm:min-h-[400px] md:h-[420px]" : "min-h-[220px] md:h-[220px]",
        className
      )}
    >
      {/* Background Image with Ken Burns 30s subtle zoom */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="relative h-full w-full animate-ken-burns">
          <Image
            src={imageSrc}
            alt="Page banner visual"
            fill
            priority
            placeholder="blur"
            blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMEExNDI4Ii8+PC9zdmc+"
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
      </div>

      {/* 20% Paper veil for the signature Daylight Glass atmosphere */}
      <div className="absolute inset-0 bg-[#FBFAF7]/15 mix-blend-overlay pointer-events-none" />

      {/* Navy Gradient Fade to anchor bottom content & ensure high contrast */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to top, #0A1428 0%, rgba(10, 20, 40, 0.88) 40%, rgba(10, 20, 40, 0.45) 70%, rgba(10, 20, 40, 0.15) 100%)",
        }}
      />

      {/* Subtle top vignette */}
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#0A1428]/40 to-transparent pointer-events-none" />

      {/* Banner Text Content */}
      <div
        className={cn(
          "relative z-10 flex h-full flex-col justify-end px-5 sm:px-8 md:px-12",
          isTall ? "pb-16 md:pb-20 pt-12" : "pb-8 md:pb-10 pt-8"
        )}
      >
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl space-y-2">
            {eyebrow && (
              <p className="font-sans text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] text-white/80">
                {eyebrow}
              </p>
            )}
            <h1 className="font-display text-[28px] sm:text-[38px] md:text-[46px] font-normal leading-[1.08] sm:leading-[1.05] tracking-tight text-white drop-shadow-sm">
              {titleNodes}
            </h1>
            {subtitle && (
              <p className="font-sans text-[13px] sm:text-[14px] leading-relaxed text-white/80 max-w-xl">
                {subtitle}
              </p>
            )}
          </div>

          {actions && (
            <div className="flex flex-wrap shrink-0 items-center gap-2.5 pt-2 md:pt-0">
              {actions}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
