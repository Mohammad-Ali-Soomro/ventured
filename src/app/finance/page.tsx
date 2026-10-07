import * as React from "react";
import { PageBanner } from "@/components/ui/PageBanner";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { PillButton } from "@/components/ui/PillButton";
import { Stat } from "@/components/ui/Stat";
import { EmptyState } from "@/components/ui/EmptyState";
import { Receipt, FileCheck, CheckCircle2 } from "lucide-react";

export default function FinancePage() {
  return (
    <div className="space-y-6">
      <PageBanner
        imageSrc="/images/finance.webp"
        heightVariant="tall"
        eyebrow="CAPITAL DISCIPLINE // REVENUE & AUDIT"
        titleNodes={
          <>
            Licensee royalty statements and verified <span className="italic">contracted</span> cashflows.
          </>
        }
        subtitle="Money status discipline. Strict segregation between pipeline, estimate, contracted, reported, invoiced, and paid states."
        actions={
          <>
            <PillButton
              variant="onPhoto"
              size="lg"
              leftIcon={<FileCheck className="h-4 w-4" />}
            >
              Reconcile Statement
            </PillButton>
            <PillButton variant="glass" size="lg">
              Quarterly Audit
            </PillButton>
          </>
        }
      />

      <div className="-mt-12 relative z-10 space-y-6 px-2 sm:px-4">
        {/* Money Discipline KPIs */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Stat
            label="Invoiced (Q3)"
            value={580000}
            prefix="$"
            delta={{ value: "100% Collected", isPositive: true }}
            sourceLine="Accounts Receivable"
            lastRefreshed="Oct 05, 2026"
            statusTag="paid"
            isSample
          />
          <Stat
            label="Reported Royalties"
            value={625000}
            prefix="$"
            delta={{ value: "+4.2% vs min guarantee", isPositive: true }}
            sourceLine="Self-Reported Licensee Sales"
            lastRefreshed="Yesterday"
            statusTag="reported"
            isSample
          />
          <Stat
            label="Contracted Minimums"
            value={2100000}
            prefix="$"
            delta={{ value: "Legally Binding", isPositive: true }}
            sourceLine="Active License Agreements"
            lastRefreshed="Oct 01, 2026"
            statusTag="contracted"
            isSample
          />
          <Stat
            label="Weighted Pipeline"
            value={3850000}
            prefix="$"
            delta={{ value: "Forecast Only", neutral: true }}
            sourceLine="Stage-weighted estimates"
            lastRefreshed="Today, 09:30"
            statusTag="pipeline"
            isSample
          />
        </div>

        <GlassPanel
          variant="strong"
          eyebrow="ROYALTY LEDGER // AUDITED AUDIT LOG"
          title={
            <>
              Reconciled licensee statements and royalty <span className="italic">collections</span>
            </>
          }
        >
          <EmptyState
            title="Royalty Ledger Current"
            description="All licensee quarterly statements have been audited against POS reporting and bank deposits. Zero unallocated receipts."
            icon={<Receipt className="h-6 w-6 stroke-[1.5]" />}
            action={
              <PillButton
                variant="solid"
                size="md"
                leftIcon={<CheckCircle2 className="h-4 w-4" />}
              >
                Upload Licensee Statement
              </PillButton>
            }
          />
        </GlassPanel>
      </div>
    </div>
  );
}
