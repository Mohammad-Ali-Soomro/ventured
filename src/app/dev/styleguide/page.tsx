"use client";

import * as React from "react";
import {
  GlassPanel,
  PillButton,
  StatusChip,
  RightsStateChip,
  SampleDataChip,
  PageBanner,
  Stat,
  EmptyState,
  GlassCardSkeleton,
  type RightsState,
} from "@/components/ui";
import { ArrowRight, CheckCircle, RefreshCw } from "lucide-react";

export default function StyleguidePage() {
  const [loading, setLoading] = React.useState(false);

  const rightsStates: RightsState[] = [
    "signal_only",
    "owner_estate_to_identify",
    "rights_need_confirmation",
    "diligence_in_progress",
    "cleared_for_authorized_outreach",
    "not_pursuing",
    "acquired_licensed",
  ];

  return (
    <div className="space-y-8">
      {/* 1. PageBanner Component Preview */}
      <PageBanner
        imageSrc="/images/command.webp"
        heightVariant="tall"
        eyebrow="DESIGN SYSTEM // DAYLIGHT GLASS TOKENS"
        titleNodes={
          <>
            Component library and editorial <span className="italic">tokens</span> guide.
          </>
        }
        subtitle="Live interactive demonstration of all core foundation components designed strictly to AGENTS.md rules."
        actions={
          <>
            <PillButton
              variant="onPhoto"
              size="lg"
              rightIcon={<ArrowRight className="h-4 w-4" />}
              onClick={() => alert("Photo pill triggered")}
            >
              Action on Photo
            </PillButton>
            <PillButton
              variant="glass"
              size="lg"
              onClick={() => alert("Glass pill triggered")}
            >
              Secondary Glass
            </PillButton>
          </>
        }
      />

      <div className="-mt-12 relative z-10 space-y-8 px-2 sm:px-4">
        {/* 2. Slim Banner Variant Preview */}
        <div className="space-y-2">
          <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-white/90">
            PageBanner: Slim Variant (220px)
          </p>
          <PageBanner
            imageSrc="/images/deals.webp"
            heightVariant="slim"
            eyebrow="SLIM BANNER // SUB-MODULE"
            titleNodes={
              <>
                Compact section banner with <span className="italic">restrained</span> presence.
              </>
            }
            subtitle="Used on sub-pages or detailed dossiers."
            actions={
              <PillButton variant="onPhoto" size="md">
                Quick Action
              </PillButton>
            }
          />
        </div>

        {/* 3. Stat KPI Cards */}
        <GlassPanel
          variant="default"
          eyebrow="FOUNDATION // KPI STATS"
          title={
            <>
              Stat metrics with animated <span className="italic">count-up</span> & money discipline
            </>
          }
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Stat
              label="Integer Metric"
              value={1420}
              delta={{ value: "+12.4%", isPositive: true }}
              sourceLine="USPTO Bulk Sync"
              lastRefreshed="14:30 UTC"
              isSample
            />
            <Stat
              label="Monetary Pipeline"
              value={4850000}
              prefix="$"
              delta={{ value: "-2.1%", isPositive: false }}
              sourceLine="Active Discussions"
              lastRefreshed="12:00 UTC"
              statusTag="pipeline"
              isSample
            />
            <Stat
              label="Audited Revenue"
              value={920000}
              prefix="$"
              delta={{ value: "+15.0%", isPositive: true }}
              sourceLine="Bank Verified Deposits"
              lastRefreshed="Today, 09:00"
              statusTag="paid"
            />
            <Stat
              label="Neutral / Ratio"
              value={94.5}
              suffix="%"
              delta={{ value: "Stable", neutral: true }}
              sourceLine="Global Brand Potential"
              lastRefreshed="Oct 07, 2026"
              isSample
            />
          </div>
        </GlassPanel>

        {/* 4. PillButton Component Variants & Sizes */}
        <GlassPanel
          variant="default"
          eyebrow="INPUTS // PILL BUTTONS"
          title={
            <>
              Interactive buttons with <span className="italic">Daylight Glass</span> styling
            </>
          }
        >
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-4">
              <PillButton variant="solid" size="md">
                Solid md (in panels)
              </PillButton>
              <PillButton variant="solid" size="lg">
                Solid lg
              </PillButton>
              <PillButton variant="glass" size="md">
                Glass md (secondary)
              </PillButton>
              <PillButton variant="glass" size="lg">
                Glass lg
              </PillButton>
              <PillButton
                variant="solid"
                size="md"
                isLoading={loading}
                onClick={() => {
                  setLoading(true);
                  setTimeout(() => setLoading(false), 2000);
                }}
                leftIcon={<RefreshCw className="h-4 w-4" />}
              >
                {loading ? "Processing..." : "Click to Test Loading"}
              </PillButton>
              <PillButton variant="solid" size="md" disabled>
                Disabled Solid
              </PillButton>
            </div>

            <div className="rounded-2xl bg-navy/80 p-6 flex flex-wrap items-center gap-4 border border-white/20">
              <span className="text-xs text-white/70 uppercase tracking-widest font-mono">
                Over Dark / Photo:
              </span>
              <PillButton variant="onPhoto" size="md">
                onPhoto md
              </PillButton>
              <PillButton variant="onPhoto" size="lg">
                onPhoto lg
              </PillButton>
              <PillButton variant="glass" size="md">
                glass on photo
              </PillButton>
            </div>
          </div>
        </GlassPanel>

        {/* 5. Chips: StatusChip, RightsStateChip, SampleDataChip */}
        <GlassPanel
          variant="strong"
          eyebrow="STATUS INDICATORS // RIGOROUS CLASSIFICATION"
          title={
            <>
              Rights state chips and sample data <span className="italic">markers</span>
            </>
          }
        >
          <div className="space-y-6">
            <div>
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-3">
                All Seven Standardized Rights States (Text on 12% Tinted Background):
              </p>
              <div className="flex flex-wrap gap-2.5">
                {rightsStates.map((state) => (
                  <RightsStateChip key={state} state={state} />
                ))}
              </div>
            </div>

            <div className="border-t border-black/[0.06] pt-4">
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-3">
                Generic Status Chips & Sample Data Chip:
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <SampleDataChip />
                <StatusChip variant="neutral">Neutral System</StatusChip>
                <StatusChip variant="info">Diligence Active</StatusChip>
                <StatusChip variant="success">Verified Authorized</StatusChip>
                <StatusChip variant="warning">Estate Tracing</StatusChip>
                <StatusChip variant="error">Title Blocked</StatusChip>
                <StatusChip variant="champagne">Executive Highlight</StatusChip>
              </div>
            </div>
          </div>
        </GlassPanel>

        {/* 6. GlassPanel Variants Comparison */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <GlassPanel
            variant="default"
            eyebrow="VARIANT // DEFAULT GLASS"
            title={
              <>
                Standard frosted panel <span className="italic">74%</span> opacity
              </>
            }
          >
            <p className="text-sm text-ink-2 leading-relaxed">
              Default glass panel with 74% opacity, 24px backdrop blur, 1px white hairline border, and 1px inner ink tint. Ideal for standard UI surfaces and dashboard cards.
            </p>
          </GlassPanel>

          <GlassPanel
            variant="strong"
            eyebrow="VARIANT // GLASS-STRONG"
            title={
              <>
                Dense data panel <span className="italic">88%</span> opacity
              </>
            }
          >
            <p className="text-sm text-ink-2 leading-relaxed">
              Strong glass panel with 88% opacity and 28px backdrop blur. Used for dense data tables, forms, and executive approval lists to guarantee WCAG AA contrast compliance over any photography.
            </p>
          </GlassPanel>
        </div>

        {/* 7. EmptyState Component */}
        <GlassPanel
          variant="default"
          eyebrow="EMPTY STATES // HONEST EMPTY DESIGN"
          title={
            <>
              Calm empty states with zero <span className="italic">childish</span> artifacts
            </>
          }
        >
          <EmptyState
            title="No Conflicting Filings Detected"
            description="All monitored marks in this sector have cleared automated conflict screening. No further human action required."
            icon={<CheckCircle className="h-6 w-6 stroke-[1.5] text-emerald-600" />}
            action={
              <PillButton variant="solid" size="md">
                Configure Alert Thresholds
              </PillButton>
            }
          />
        </GlassPanel>

        {/* 8. Glass Skeletons */}
        <GlassPanel
          variant="default"
          eyebrow="LOADING STATES // FROSTED GLASS SKELETONS"
          title={
            <>
              Glass skeleton blocks with calm <span className="italic">pulse</span>
            </>
          }
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <GlassCardSkeleton />
            <GlassCardSkeleton />
            <GlassCardSkeleton />
          </div>
        </GlassPanel>
      </div>
    </div>
  );
}
