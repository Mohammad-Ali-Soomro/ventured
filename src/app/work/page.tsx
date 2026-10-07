import * as React from "react";
import { PageBanner } from "@/components/ui/PageBanner";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { PillButton } from "@/components/ui/PillButton";
import { Stat } from "@/components/ui/Stat";
import { EmptyState } from "@/components/ui/EmptyState";
import { CheckSquare, ShieldCheck, History } from "lucide-react";

export default function WorkPage() {
  return (
    <div className="space-y-6">
      <PageBanner
        imageSrc="/images/work.webp"
        heightVariant="tall"
        eyebrow="HUMAN-IN-THE-LOOP // GOVERNANCE"
        titleNodes={
          <>
            Recorded executive approvals and audit <span className="italic">decisions</span> queue.
          </>
        }
        subtitle="Rule 2: Evidence before automation. Agents never file, spend, send, sign, or mutate rights without human approval."
        actions={
          <>
            <PillButton
              variant="onPhoto"
              size="lg"
              leftIcon={<CheckSquare className="h-4 w-4" />}
            >
              Approve All Pending (3)
            </PillButton>
            <PillButton
              variant="glass"
              size="lg"
              leftIcon={<History className="h-4 w-4" />}
            >
              Audit Log
            </PillButton>
          </>
        }
      />

      <div className="-mt-12 relative z-10 space-y-6 px-2 sm:px-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Stat
            label="Pending Moses Approval"
            value={3}
            delta={{ value: "Requires Decision", isPositive: false }}
            sourceLine="Acquisition Offers & Rights"
            lastRefreshed="10m ago"
            isSample
          />
          <Stat
            label="Signed Approvals (30d)"
            value={29}
            delta={{ value: "100% On-chain / Audit logged", isPositive: true }}
            sourceLine="audit_events Table"
            lastRefreshed="Today, 11:20"
            isSample
          />
          <Stat
            label="Blocked Without Rights"
            value={14}
            delta={{ value: "Enforced by RLS & UI", neutral: true }}
            sourceLine="Rights Gating Constraint"
            lastRefreshed="Today, 08:00"
            isSample
          />
        </div>

        <GlassPanel
          variant="strong"
          eyebrow="EXECUTIVE QUEUE // MOSES ACTION ITEMS"
          title={
            <>
              Recorded human decisions and operational <span className="italic">signatures</span>
            </>
          }
        >
          <EmptyState
            title="Approvals Queue Clear"
            description="No unreviewed agent proposals or rights mutations pending. All historical decisions are logged to the immutable audit trail."
            icon={<ShieldCheck className="h-6 w-6 stroke-[1.5]" />}
            action={
              <PillButton variant="solid" size="md">
                View Audit History
              </PillButton>
            }
          />
        </GlassPanel>
      </div>
    </div>
  );
}
