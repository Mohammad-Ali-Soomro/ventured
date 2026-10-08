"use client";

import * as React from "react";
import Link from "next/link";
import { PageBanner } from "@/components/ui/PageBanner";
import { PillButton } from "@/components/ui/PillButton";
import { ShieldCheck, ArrowRight, DollarSign } from "lucide-react";
import { MoneyStatesLegend } from "./MoneyStatesLegend";
import { RoyaltySchemaPreview } from "./RoyaltySchemaPreview";

export function FinanceClientView() {
  return (
    <div className="space-y-8">
      {/* Slim Page Banner */}
      <PageBanner
        imageSrc="/images/finance.webp"
        heightVariant="slim"
        eyebrow="CAPITAL DISCIPLINE // REVENUE & AUDIT"
        titleNodes={
          <>
            Discipline over projection. Cashflows <span className="italic">verified</span>.
          </>
        }
        subtitle="Rigorous money status discipline: pipeline discussions, forecasts, binding minimum guarantees, and reconciled cash receipts."
        actions={
          <Link href="/deals">
            <PillButton
              variant="onPhoto"
              size="lg"
              leftIcon={<DollarSign className="h-4 w-4" />}
            >
              Inspect Pipeline ($2.4M)
            </PillButton>
          </Link>
        }
      />

      {/* Main Overlapping Container */}
      <div className="-mt-12 relative z-10 space-y-8 px-2 sm:px-4">
        {/* Prominent Rule 5 Callout Banner */}
        <div className="rounded-[24px] border border-champagne/40 bg-white/[0.88] p-5 shadow-glass backdrop-blur-[24px] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-navy text-champagne">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-champagne">
                NON-NEGOTIABLE RULE 5 // MONEY DISCIPLINE
              </span>
              <p className="text-[13.5px] font-medium text-ink">
                Never show a forecast as revenue. Keep pipeline, estimate, contracted, reported,
                calculated, invoiced, paid and unknown as distinct labeled states.
              </p>
            </div>
          </div>

          <Link
            href="/deals"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[13px] font-medium text-white shadow-sm transition-all hover:bg-ink-2"
          >
            <span>View Active Deals</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* The Eight Money States Taxonomy */}
        <MoneyStatesLegend />

        {/* Royalty Accounting Table Schema Preview with Empty State */}
        <RoyaltySchemaPreview />
      </div>
    </div>
  );
}
