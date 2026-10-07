import * as React from "react";
import { PageBanner } from "@/components/ui/PageBanner";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { PillButton } from "@/components/ui/PillButton";
import { Stat } from "@/components/ui/Stat";
import { EmptyState } from "@/components/ui/EmptyState";
import { RightsStateChip, type RightsState } from "@/components/ui/StatusChip";
import { Scale, Upload, ShieldCheck } from "lucide-react";

export default function RightsPage() {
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
    <div className="space-y-6">
      <PageBanner
        imageSrc="/images/ip.webp"
        heightVariant="tall"
        eyebrow="LEGAL REGISTRY // CHAIN OF TITLE"
        titleNodes={
          <>
            Trademark verification and rights <span className="italic">clearance</span> authority.
          </>
        }
        subtitle="Non-negotiable rights gating. A cancelled mark or bankruptcy never implies immediate availability."
        actions={
          <>
            <PillButton
              variant="onPhoto"
              size="lg"
              leftIcon={<Scale className="h-4 w-4" />}
            >
              Initiate Diligence
            </PillButton>
            <PillButton
              variant="glass"
              size="lg"
              leftIcon={<Upload className="h-4 w-4" />}
            >
              USPTO Import
            </PillButton>
          </>
        }
      />

      <div className="-mt-12 relative z-10 space-y-6 px-2 sm:px-4">
        {/* Metric Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Stat
            label="In Diligence"
            value={11}
            delta={{ value: "+3 reviews", isPositive: true }}
            sourceLine="Legal Counsel Docket"
            lastRefreshed="14:10 UTC"
            isSample
          />
          <Stat
            label="Blocked / Needs Estate"
            value={6}
            delta={{ value: "Estate tracing", neutral: true }}
            sourceLine="State Probate Inquiries"
            lastRefreshed="Yesterday"
            isSample
          />
          <Stat
            label="Cleared for Outreach"
            value={24}
            delta={{ value: "100% Authorized", isPositive: true }}
            sourceLine="Full Chain of Title Verified"
            lastRefreshed="Today, 10:00"
            isSample
          />
        </div>

        {/* Rights States Legend Card */}
        <GlassPanel
          variant="strong"
          eyebrow="STANDARDIZED RIGHTS STATES // AGENTS.MD SPECIFICATION"
          title={
            <>
              Chain of title verification <span className="italic">states</span> & gating
            </>
          }
        >
          <div className="flex flex-wrap gap-2.5 pb-6">
            {rightsStates.map((state) => (
              <RightsStateChip key={state} state={state} />
            ))}
          </div>

          <EmptyState
            title="Chain of Title Clean"
            description="All active pipeline brands possess verified assignment histories, certified USPTO registrations, and recorded human approval events."
            icon={<ShieldCheck className="h-6 w-6 stroke-[1.5]" />}
            action={
              <PillButton variant="solid" size="md">
                Add Trademark Dossier
              </PillButton>
            }
          />
        </GlassPanel>
      </div>
    </div>
  );
}
