import * as React from "react";
import { PageBanner } from "@/components/ui/PageBanner";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { PillButton } from "@/components/ui/PillButton";
import { Stat } from "@/components/ui/Stat";
import { EmptyState } from "@/components/ui/EmptyState";
import { Radar, RefreshCw, SlidersHorizontal } from "lucide-react";

export default function MarketRadarPage() {
  return (
    <div className="space-y-6">
      <PageBanner
        imageSrc="/images/market.webp"
        heightVariant="tall"
        eyebrow="DISCOVERY RADAR // BRAND SIGNALS"
        titleNodes={
          <>
            Dormant trademark discovery and bankruptcy <span className="italic">signals</span> tracking.
          </>
        }
        subtitle="Automated registry ingestion separating Global Brand Potential (0-100) from Rights Availability."
        actions={
          <>
            <PillButton
              variant="onPhoto"
              size="lg"
              leftIcon={<Radar className="h-4 w-4" />}
            >
              Run Radar Sweep
            </PillButton>
            <PillButton
              variant="glass"
              size="lg"
              leftIcon={<SlidersHorizontal className="h-4 w-4" />}
            >
              Configure Ingestion
            </PillButton>
          </>
        }
      />

      <div className="-mt-12 relative z-10 space-y-6 px-2 sm:px-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Stat
            label="Monitored Filings"
            value={8420}
            delta={{ value: "+210 today", isPositive: true }}
            sourceLine="USPTO Gazette Feed"
            lastRefreshed="15:00 UTC"
            isSample
          />
          <Stat
            label="High GBP Candidates (>80)"
            value={47}
            delta={{ value: "+4 this week", isPositive: true }}
            sourceLine="Brand Potential Scored"
            lastRefreshed="13:30 UTC"
            isSample
          />
          <Stat
            label="Chapter 11 Docket Signals"
            value={19}
            delta={{ value: "Bankruptcy Tracked", neutral: true }}
            sourceLine="PACER Federal Court Feed"
            lastRefreshed="09:00 UTC"
            isSample
          />
        </div>

        <GlassPanel
          variant="strong"
          eyebrow="SIGNAL RADAR // AUTONOMOUS INGESTION QUEUE"
          title={
            <>
              Recent dormant consumer marks and registry <span className="italic">cancellations</span>
            </>
          }
        >
          <EmptyState
            title="Radar Feeds Fully Processed"
            description="All new cancellation signals from the weekly USPTO Official Gazette have been scored and triaged into the candidates queue."
            icon={<Radar className="h-6 w-6 stroke-[1.5]" />}
            action={
              <PillButton
                variant="solid"
                size="md"
                leftIcon={<RefreshCw className="h-4 w-4" />}
              >
                Trigger Ingestion Pipeline
              </PillButton>
            }
          />
        </GlassPanel>
      </div>
    </div>
  );
}
