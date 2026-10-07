"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { RightsStateChip } from "@/components/ui/StatusChip";
import { ArrowUpRight, Calendar, Layers } from "lucide-react";
import type { BrandHealthItem } from "@/server/queries/commandCenter";

export function PortfolioHealthMap({ brands }: { brands: BrandHealthItem[] }) {
  return (
    <GlassPanel
      variant="strong"
      eyebrow="PORTFOLIO ASSETS // TITLE INTEGRITY"
      title={
        <>
          Portfolio health map and rights <span className="italic">completeness</span>
        </>
      }
      headerAction={
        <Link
          href="/portfolio"
          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink-3 hover:text-ink transition-colors"
        >
          <span>All 5 Marks</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      }
    >
      <div className="space-y-3.5">
        {brands.map((brand) => (
          <Link
            key={brand.id}
            href={`/portfolio/${brand.slug}`}
            className="group relative flex flex-col justify-between overflow-hidden rounded-[20px] border border-white/60 p-4 transition-all duration-150 hover:-translate-y-0.5 hover:border-white hover:shadow-md sm:flex-row sm:items-center"
          >
            {/* Background Campaign Image with Dark Legibility Veil */}
            <div className="absolute inset-0 -z-10 overflow-hidden">
              <Image
                src={brand.heroImageUrl}
                alt={brand.name}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-center transition-transform duration-500 group-hover:scale-105 brightness-[0.45] contrast-[1.1]"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/80 to-navy/40" />
            </div>

            {/* Left Column: Brand Name & Thesis */}
            <div className="relative z-10 space-y-1 sm:max-w-xs">
              <h4 className="font-display text-[22px] font-normal leading-tight text-white group-hover:text-champagne transition-colors">
                {brand.name}
              </h4>
              <p className="text-[12px] text-white/75 truncate">{brand.thesis}</p>
            </div>

            {/* Center: Rights Completeness Bar */}
            <div className="relative z-10 my-2.5 sm:my-0 sm:w-44 space-y-1">
              <div className="flex items-center justify-between text-[11px] text-white/80 font-mono">
                <span>Rights Clearance</span>
                <span>{brand.rightsCompletenessPercent}%</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-white/20 overflow-hidden">
                <div
                  className="h-full rounded-full bg-champagne transition-all"
                  style={{ width: `${brand.rightsCompletenessPercent}%` }}
                />
              </div>
            </div>

            {/* Right: Metrics & Weakest State Chip */}
            <div className="relative z-10 flex flex-wrap items-center gap-3 sm:justify-end">
              <div className="flex items-center gap-1.5 text-[11px] text-white/80 font-mono">
                <Layers className="h-3.5 w-3.5 text-champagne" />
                <span>{brand.openOpportunitiesCount} deals</span>
              </div>

              <div className="hidden md:flex items-center gap-1 text-[11px] text-white/70 font-mono">
                <Calendar className="h-3 w-3 text-white/50" />
                <span className="truncate max-w-[120px]">{brand.nextDeadline}</span>
              </div>

              <RightsStateChip state={brand.weakestState} className="bg-white/90 shadow-sm" />
            </div>
          </Link>
        ))}
      </div>
    </GlassPanel>
  );
}
