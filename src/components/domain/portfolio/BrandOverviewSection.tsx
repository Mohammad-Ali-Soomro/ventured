"use client";

import * as React from "react";
import { ExternalLink, CheckCircle2, ShieldCheck, Tag } from "lucide-react";
import { GlassPanel } from "@/components/ui/GlassPanel";
import type { BrandDetailItem } from "@/types/portfolio";

export function BrandOverviewSection({ brand }: { brand: BrandDetailItem }) {
  return (
    <GlassPanel
      variant="strong"
      eyebrow="BRAND PROVENANCE // HISTORICAL EQUITY"
      title={
        <>
          Brand thesis & heritage <span className="italic">evidence</span>
        </>
      }
    >
      <div className="space-y-6 text-[13.5px]">
        {/* Thesis Narrative */}
        <div className="space-y-2">
          <h4 className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-3">
            Investment Thesis & Commercial Positioning
          </h4>
          <p className="leading-relaxed text-ink-2">
            {brand.thesis}
          </p>
        </div>

        {/* Target Categories */}
        <div className="space-y-2 border-t border-black/[0.06] pt-4">
          <h4 className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-3">
            Target Commercial Categories
          </h4>
          <div className="flex flex-wrap gap-2 pt-1">
            {brand.targetCategories.map((cat) => (
              <span
                key={cat}
                className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white/70 px-3 py-1 font-sans text-xs font-medium text-ink shadow-xs"
              >
                <Tag className="h-3 w-3 text-champagne" />
                <span>{cat}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Heritage & Registry Evidence Links */}
        <div className="space-y-2 border-t border-black/[0.06] pt-4">
          <h4 className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-3">
            Primary Evidence & Statutory Chain
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            {brand.heritageLinks.map((link) => (
              <a
                key={link.title}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col justify-between rounded-xl border border-black/[0.08] bg-sand/30 p-3 transition-all hover:bg-white hover:shadow-xs"
              >
                <div className="flex items-start justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-ink-3">
                    {link.label}
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 text-ink-3 group-hover:text-champagne transition-colors" />
                </div>
                <p className="mt-2 text-xs font-medium text-ink leading-snug">
                  {link.title}
                </p>
                <div className="mt-2 flex items-center gap-1 text-[11px]">
                  {link.verified ? (
                    <span className="inline-flex items-center gap-1 text-emerald-800 font-medium">
                      <CheckCircle2 className="h-3 w-3" /> Verified by Counsel
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-ink-3">
                      <ShieldCheck className="h-3 w-3" /> Historical Reference
                    </span>
                  )}
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </GlassPanel>
  );
}
