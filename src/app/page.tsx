import * as React from "react";
import { PageBanner } from "@/components/ui/PageBanner";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { PillButton } from "@/components/ui/PillButton";
import { Stat } from "@/components/ui/Stat";
import { EmptyState } from "@/components/ui/EmptyState";
import { ArrowUpRight, ShieldCheck, CheckCircle2 } from "lucide-react";

export default function CommandPage() {
  return (
    <div className="space-y-6">
      {/* Tall Page Banner with Ken Burns & Navy Fade */}
      <PageBanner
        imageSrc="/images/command.webp"
        heightVariant="tall"
        eyebrow="COMMAND CENTER // OPERATING SYSTEM"
        titleNodes={
          <>
            Executive overview and active decisions <span className="italic">awaiting</span> review.
          </>
        }
        subtitle="Three brand rights acquisitions ready for human approval. Nolan monitoring 1,420 USPTO registry signals."
        actions={
          <>
            <PillButton
              variant="onPhoto"
              size="lg"
              rightIcon={<ArrowUpRight className="h-4 w-4" />}
            >
              Review Decisions (3)
            </PillButton>
            <PillButton variant="glass" size="lg">
              Export Briefing
            </PillButton>
          </>
        }
      />

      {/* Content Section Overlapping Banner Bottom by 48px (-mt-12) */}
      <div className="-mt-12 relative z-10 space-y-6 px-2 sm:px-4">
        {/* KPI Metric Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Stat
            label="Monitored Marks"
            value={1420}
            delta={{ value: "+12%", isPositive: true }}
            sourceLine="USPTO Bulk Register // Synced"
            lastRefreshed="14:02 UTC"
            isSample
          />
          <Stat
            label="Rights Cleared"
            value={24}
            delta={{ value: "+3 marks", isPositive: true }}
            sourceLine="100% Counsel Verified"
            lastRefreshed="12:30 UTC"
            isSample
          />
          <Stat
            label="Pipeline Value"
            value={4250000}
            prefix="$"
            delta={{ value: "+$450K", isPositive: true }}
            sourceLine="Contracted & Draft Terms"
            lastRefreshed="11:45 UTC"
            statusTag="pipeline"
            isSample
          />
          <Stat
            label="Active Licensees"
            value={18}
            delta={{ value: "Stable", neutral: true }}
            sourceLine="North America Retailers"
            lastRefreshed="09:15 UTC"
            statusTag="contracted"
            isSample
          />
        </div>

        {/* Priority Panel & EmptyState */}
        <GlassPanel
          variant="strong"
          eyebrow="ATTENTION REQUIRED // MOSES EXECUTIVE APPROVAL"
          title={
            <>
              High-priority trademarks <span className="italic">cleared</span> for outreach
            </>
          }
          headerAction={
            <PillButton variant="solid" size="md">
              View All 3
            </PillButton>
          }
        >
          <EmptyState
            title="All Queued Actions Resolved"
            description="Every brand candidate currently has an assigned next action. Nolan has queued no blocking legal anomalies."
            icon={<ShieldCheck className="h-6 w-6 stroke-[1.5]" />}
            action={
              <PillButton variant="glass" size="md" leftIcon={<CheckCircle2 className="h-4 w-4 text-emerald-600" />}>
                Run Registry Sync
              </PillButton>
            }
          />
        </GlassPanel>
      </div>
    </div>
  );
}
