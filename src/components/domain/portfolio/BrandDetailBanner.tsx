"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { StatusChip } from "@/components/ui/StatusChip";
import { SampleDataChip } from "@/components/ui/SampleDataChip";
import type { BrandDetailItem } from "@/types/portfolio";

export function BrandDetailBanner({ brand }: { brand: BrandDetailItem }) {
  return (
    <div className="relative w-full overflow-hidden rounded-[28px] border border-white/20 select-none min-h-[320px] md:h-[340px]">
      {/* Background Campaign Image with Slow Ken Burns */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="relative h-full w-full animate-ken-burns">
          <Image
            src={brand.heroImageUrl}
            alt={brand.name}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center brightness-[0.60] contrast-[1.1]"
          />
        </div>
      </div>

      {/* 20% Paper veil */}
      <div className="absolute inset-0 bg-[#FBFAF7]/15 mix-blend-overlay pointer-events-none" />

      {/* Deep Navy Gradient Fade */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to top, #0A1428 0%, rgba(10, 20, 40, 0.88) 45%, rgba(10, 20, 40, 0.35) 80%, rgba(10, 20, 40, 0.2) 100%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col justify-between p-6 sm:p-10 md:p-12">
        {/* Top: Back Link & Eyebrow */}
        <div className="flex items-center justify-between">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white/90 backdrop-blur-md hover:bg-white/20 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Portfolio Directory</span>
          </Link>

          <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-white/80">
            BRAND ASSET DOSSIER
          </span>
        </div>

        {/* Lower Banner Info */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <StatusChip
              variant="success"
              className="bg-emerald-500/20 text-emerald-100 border-emerald-400/30"
            >
              {brand.status.toUpperCase()}
            </StatusChip>
            {brand.sampleData && <SampleDataChip />}
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight text-white drop-shadow-sm">
            {brand.name}
          </h1>

          <p className="font-sans text-[14px] sm:text-[15px] leading-relaxed text-white/85 max-w-2xl">
            {brand.thesis}
          </p>
        </div>
      </div>
    </div>
  );
}
