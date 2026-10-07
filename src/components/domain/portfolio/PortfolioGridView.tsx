"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Layers, ArrowUpRight } from "lucide-react";
import { SampleDataChip } from "@/components/ui/SampleDataChip";
import { StatusChip } from "@/components/ui/StatusChip";
import type { PortfolioBrandItem } from "@/types/portfolio";

export function PortfolioGridView({ brands }: { brands: PortfolioBrandItem[] }) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {brands.map((brand) => {
        // Data confidence 3 dots
        const filledDots =
          brand.dataConfidence === "high" ? 3 : brand.dataConfidence === "medium" ? 2 : 1;

        return (
          <Link
            key={brand.id}
            href={`/portfolio/${brand.slug}`}
            className="group relative flex flex-col justify-between overflow-hidden rounded-[24px] border border-white/70 min-h-[380px] p-6 shadow-[inset_0_0_0_1px_rgba(11,18,32,0.06),0_24px_60px_-24px_rgba(11,18,32,0.35)] backdrop-blur-[24px] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_32px_72px_-20px_rgba(11,18,32,0.45)]"
          >
            {/* Full-bleed Campaign Background Image with Hover Scale 1.03 */}
            <div className="absolute inset-0 -z-10 overflow-hidden">
              <Image
                src={brand.heroImageUrl}
                alt={brand.name}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover object-center brightness-[0.55] contrast-[1.1] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
              {/* Deep Navy Gradient Overlay */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, #0A1428 0%, rgba(10, 20, 40, 0.88) 55%, rgba(10, 20, 40, 0.35) 100%)",
                }}
              />
            </div>

            {/* Top Row: Status Chip, SampleDataChip, Data Confidence Dots */}
            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <StatusChip variant="success" className="bg-emerald-500/20 text-emerald-200 border-emerald-400/30">
                  {brand.status.toUpperCase()}
                </StatusChip>
                {brand.sampleData && <SampleDataChip />}
              </div>

              {/* Data Confidence as 3 Dots */}
              <div
                className="flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-2.5 py-1 backdrop-blur-md"
                title={`Data Confidence: ${brand.dataConfidence.toUpperCase()}`}
              >
                <span className="text-[10px] font-mono uppercase tracking-wider text-white/70">
                  Conf
                </span>
                <div className="flex items-center gap-1">
                  {[1, 2, 3].map((dot) => (
                    <span
                      key={dot}
                      className={`h-1.5 w-1.5 rounded-full transition-colors ${
                        dot <= filledDots ? "bg-champagne shadow-[0_0_6px_#B08D57]" : "bg-white/25"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Content: Brand Name, Thesis, Rights Bar, Metrics */}
            <div className="relative z-10 space-y-4 pt-16">
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-3xl font-normal text-white group-hover:text-champagne transition-colors">
                    {brand.name}
                  </h3>
                  <div className="rounded-full p-1.5 text-white/60 group-hover:bg-white/10 group-hover:text-white transition-colors">
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                </div>
                <p className="mt-1 line-clamp-2 text-[12.5px] leading-relaxed text-white/80">
                  {brand.thesis}
                </p>
              </div>

              {/* Thin Rights Completeness Bar */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between font-mono text-[11px] text-white/75">
                  <span>Rights Completeness</span>
                  <span className="text-white font-medium">{brand.rightsCompletenessPercent}%</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/20">
                  <div
                    className="h-full rounded-full bg-champagne transition-all duration-300"
                    style={{ width: `${brand.rightsCompletenessPercent}%` }}
                  />
                </div>
              </div>

              {/* Bottom Metadata: Open Opportunities & Responsible Executive */}
              <div className="flex items-center justify-between border-t border-white/15 pt-3 text-[11px] text-white/75">
                <div className="flex items-center gap-1.5 font-mono">
                  <Layers className="h-3.5 w-3.5 text-champagne" />
                  <span>{brand.openOpportunitiesCount} open deals</span>
                </div>

                <div className="flex items-center gap-1.5">
                  <span className="text-white/50">Lead:</span>
                  <span className="text-white/90 font-medium">
                    {brand.responsibleProfile.fullName.split(" ")[0]}
                  </span>
                </div>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
