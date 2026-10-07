import * as React from "react";
import { PageBanner } from "@/components/ui/PageBanner";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { PillButton } from "@/components/ui/PillButton";
import { Stat } from "@/components/ui/Stat";
import { EmptyState } from "@/components/ui/EmptyState";
import { Handshake, FileText, ArrowRight } from "lucide-react";

export default function DealsPage() {
  return (
    <div className="space-y-6">
      <PageBanner
        imageSrc="/images/deals.webp"
        heightVariant="tall"
        eyebrow="COMMERCIAL PIPELINE // PARTNERSHIPS"
        titleNodes={
          <>
            Manufacturer agreements and licensee <span className="italic">pipeline</span> velocity.
          </>
        }
        subtitle="Active licensing discussions across apparel, consumer electronics, and home goods."
        actions={
          <>
            <PillButton
              variant="onPhoto"
              size="lg"
              leftIcon={<FileText className="h-4 w-4" />}
            >
              Draft Term Sheet
            </PillButton>
            <PillButton variant="glass" size="lg">
              Partner Directory
            </PillButton>
          </>
        }
      />

      <div className="-mt-12 relative z-10 space-y-6 px-2 sm:px-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Stat
            label="In Negotiation"
            value={7}
            delta={{ value: "+2 this month", isPositive: true }}
            sourceLine="Term Sheets Issued"
            lastRefreshed="15:40 UTC"
            statusTag="pipeline"
            isSample
          />
          <Stat
            label="Qualified Licensees"
            value={32}
            delta={{ value: "+5 vetted", isPositive: true }}
            sourceLine="Credit & Capacity Vetted"
            lastRefreshed="11:15 UTC"
            isSample
          />
          <Stat
            label="Projected Minimums"
            value={3400000}
            prefix="$"
            delta={{ value: "+$600K", isPositive: true }}
            sourceLine="Contract Minimum Guarantees"
            lastRefreshed="Yesterday"
            statusTag="estimate"
            isSample
          />
        </div>

        <GlassPanel
          variant="strong"
          eyebrow="DEAL FLOW // HUMAN-GATED PROGRESSION"
          title={
            <>
              Active partner negotiations and legal <span className="italic">clearance</span> checks
            </>
          }
        >
          <EmptyState
            title="All Active Deals Authorized"
            description="No deals are blocked in pre-contract diligence. Every brand in outreach carries an explicit cleared_for_authorized_outreach status."
            icon={<Handshake className="h-6 w-6 stroke-[1.5]" />}
            action={
              <PillButton
                variant="solid"
                size="md"
                rightIcon={<ArrowRight className="h-4 w-4" />}
              >
                Initiate New Deal
              </PillButton>
            }
          />
        </GlassPanel>
      </div>
    </div>
  );
}
