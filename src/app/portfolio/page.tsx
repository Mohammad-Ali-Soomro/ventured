import * as React from "react";
import { PageBanner } from "@/components/ui/PageBanner";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { PillButton } from "@/components/ui/PillButton";
import { Stat } from "@/components/ui/Stat";
import { EmptyState } from "@/components/ui/EmptyState";
import { Plus, Download, Briefcase } from "lucide-react";

export default function PortfolioPage() {
  return (
    <div className="space-y-6">
      <PageBanner
        imageSrc="/images/portfolio.webp"
        heightVariant="tall"
        eyebrow="PORTFOLIO // BRAND ASSETS"
        titleNodes={
          <>
            Acquired trademark assets and active <span className="italic">licensed</span> marks.
          </>
        }
        subtitle="Historic consumer brands acquired out of restructuring and licensed to premier global manufacturers."
        actions={
          <>
            <PillButton
              variant="onPhoto"
              size="lg"
              leftIcon={<Plus className="h-4 w-4" />}
            >
              Register Brand
            </PillButton>
            <PillButton
              variant="glass"
              size="lg"
              leftIcon={<Download className="h-4 w-4" />}
            >
              Export Portfolio
            </PillButton>
          </>
        }
      />

      <div className="-mt-12 relative z-10 space-y-6 px-2 sm:px-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Stat
            label="Owned Marks"
            value={14}
            delta={{ value: "+2 YTD", isPositive: true }}
            sourceLine="USPTO Principal Register"
            lastRefreshed="Today, 08:30"
            isSample
          />
          <Stat
            label="Exclusive Licenses"
            value={9}
            delta={{ value: "Active", neutral: true }}
            sourceLine="Contract Duration > 5 Yrs"
            lastRefreshed="Yesterday"
            statusTag="contracted"
            isSample
          />
          <Stat
            label="Annualized Royalties"
            value={1840000}
            prefix="$"
            delta={{ value: "+8.4%", isPositive: true }}
            sourceLine="Audited Statements"
            lastRefreshed="Oct 01, 2026"
            statusTag="calculated"
            isSample
          />
        </div>

        <GlassPanel
          variant="strong"
          eyebrow="ASSET INVENTORY // CATEGORY BREAKDOWN"
          title={
            <>
              Brand portfolio inventory and retail <span className="italic">distribution</span> channels
            </>
          }
        >
          <EmptyState
            title="Portfolio Directory Synchronized"
            description="All active brand IP files are linked to verified USPTO registrations and licensee master agreements."
            icon={<Briefcase className="h-6 w-6 stroke-[1.5]" />}
            action={
              <PillButton variant="solid" size="md">
                Add Brand Asset
              </PillButton>
            }
          />
        </GlassPanel>
      </div>
    </div>
  );
}
