"use client";

import * as React from "react";
import Link from "next/link";
import { PageBanner } from "@/components/ui/PageBanner";
import { PillButton } from "@/components/ui/PillButton";
import { Scale, Clock, Grid3X3, List } from "lucide-react";
import type { IpMatterItem } from "@/types/ipMatters";
import type { BrandMatrixRow } from "@/types/portfolio";
import { IpDocketTable } from "./IpDocketTable";
import { PortfolioMatrixView } from "@/components/domain/portfolio/PortfolioMatrixView";

interface IpRightsClientViewProps {
  matters: IpMatterItem[];
  matrix: BrandMatrixRow[];
}

export function IpRightsClientView({ matters, matrix }: IpRightsClientViewProps) {
  const [activeView, setActiveView] = React.useState<"docket" | "matrix">("docket");

  const urgent90DaysCount = matters.filter(
    (m) => m.daysUntilRenewal > 0 && m.daysUntilRenewal <= 90
  ).length;

  return (
    <div className="space-y-8">
      {/* Slim Page Banner */}
      <PageBanner
        imageSrc="/images/ip.webp"
        heightVariant="slim"
        eyebrow="LEGAL DOCKET // CHAIN OF TITLE"
        titleNodes={
          <>
            Clear chain of title before commercial <span className="italic">conversation</span>.
          </>
        }
        subtitle="Trademark registrations, statutory declaration filings, priority renewals, and categorical rights clearance."
        actions={
          <Link href="/command-center">
            <PillButton
              variant="onPhoto"
              size="lg"
              leftIcon={<Clock className="h-4 w-4" />}
            >
              Command Center Renewals
            </PillButton>
          </Link>
        }
      />

      {/* Main Overlapping Container */}
      <div className="-mt-12 relative z-10 space-y-6 px-2 sm:px-4">
        {/* Calm Banner: 90-Day Escalation Guarantee */}
        <div className="rounded-[24px] border border-champagne/30 bg-white/[0.88] p-5 shadow-glass backdrop-blur-[24px] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-navy text-champagne">
              <Scale className="h-5 w-5" />
            </div>
            <div>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-champagne">
                PORTFOLIO ESCALATION PROTOCOL
              </span>
              <p className="text-[13.5px] font-medium text-ink">
                All statutory trademark renewals inside 90 days appear automatically in Moses’s
                Command Center decision cards and Work queue.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="font-mono text-[12px] font-semibold text-amber-800 bg-amber-100/80 px-3 py-1 rounded-full border border-amber-200">
              {urgent90DaysCount} Due &lt;90 Days
            </span>
          </div>
        </div>

        {/* View Switcher: Docket vs Matrix */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 rounded-full border border-white/80 bg-white/[0.84] p-1.5 shadow-glass backdrop-blur-xl w-fit">
            <button
              onClick={() => setActiveView("docket")}
              className={`flex items-center gap-2 rounded-full px-5 py-2 text-[13px] font-medium transition-all select-none ${
                activeView === "docket"
                  ? "bg-ink text-white shadow-sm"
                  : "text-ink-2 hover:bg-black/5 hover:text-ink"
              }`}
            >
              <List className="h-4 w-4" />
              <span>Registered Docket</span>
              <span
                className={`rounded-full px-2 py-0.2 font-mono text-[11px] ${
                  activeView === "docket"
                    ? "bg-white/20 text-white"
                    : "bg-black/[0.06] text-ink-3"
                }`}
              >
                {matters.length}
              </span>
            </button>

            <button
              onClick={() => setActiveView("matrix")}
              className={`flex items-center gap-2 rounded-full px-5 py-2 text-[13px] font-medium transition-all select-none ${
                activeView === "matrix"
                  ? "bg-ink text-white shadow-sm"
                  : "text-ink-2 hover:bg-black/5 hover:text-ink"
              }`}
            >
              <Grid3X3 className="h-4 w-4" />
              <span>Right-to-Pitch Matrix</span>
            </button>
          </div>

          <span className="hidden sm:inline font-mono text-[12px] text-ink-3">
            Rule 3 Gating Enforced
          </span>
        </div>

        {/* Tab Content Display */}
        {activeView === "docket" ? (
          <IpDocketTable matters={matters} />
        ) : (
          <div className="space-y-4">
            <div className="rounded-2xl border border-black/[0.06] bg-white/[0.80] p-4 text-[13px] text-ink-2">
              Reused portfolio category × territory matrix. Shows active clearance states
              across Apparel, Accessories, Home, Beauty, Entertainment, and Digital.
            </div>
            <PortfolioMatrixView matrix={matrix} userRole="owner" />
          </div>
        )}
      </div>
    </div>
  );
}
