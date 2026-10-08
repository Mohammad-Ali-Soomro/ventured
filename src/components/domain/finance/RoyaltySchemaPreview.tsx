"use client";

import * as React from "react";
import { UploadCloud, FileSpreadsheet } from "lucide-react";
import { EmptyState } from "@/components/ui/EmptyState";
import { PillButton } from "@/components/ui/PillButton";

export function RoyaltySchemaPreview() {
  const [showImportDialog, setShowImportDialog] = React.useState(false);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-3">
            ROYALTY AUDIT LEDGER
          </span>
          <h3 className="font-display text-[24px] font-normal tracking-tight text-ink">
            Quarterly Licensee Accounting Ledger
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <PillButton
            variant="solid"
            size="md"
            leftIcon={<UploadCloud className="h-3.5 w-3.5" />}
            onClick={() => setShowImportDialog(true)}
          >
            Import Statement CSV
          </PillButton>
        </div>
      </div>

      {/* Schema Structure Header with Empty State Body */}
      <div className="overflow-hidden rounded-[24px] border border-black/[0.08] bg-white/[0.90] shadow-sm backdrop-blur-md">
        {/* Table Header Schema Preview */}
        <div className="overflow-x-auto border-b border-black/[0.06] bg-sand/30">
          <table className="w-full text-left text-[12.5px]">
            <thead>
              <tr className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-ink-3">
                <th className="py-3 pl-6 pr-3">Statement Period</th>
                <th className="px-3 py-3">Licensee Partner</th>
                <th className="px-3 py-3">Brand Portfolio</th>
                <th className="px-3 py-3">Category & Territory</th>
                <th className="px-3 py-3">Contracted MGR</th>
                <th className="px-3 py-3">Reported GMV</th>
                <th className="px-3 py-3">Calculated Royalty</th>
                <th className="py-3 pl-3 pr-6 text-right">Accounting State</th>
              </tr>
            </thead>
          </table>
        </div>

        {/* Empty State Body (Prompt requirement) */}
        <div className="p-8 sm:p-14">
          <EmptyState
            title="Royalty periods appear once agreements and statements are connected."
            description="Ventured enforces strict money status discipline. Royalty accounting periods and statements will populate once executed licensing agreements and quarterly licensee sales reports are ingested."
            action={
              <PillButton
                variant="solid"
                size="md"
                leftIcon={<UploadCloud className="h-4 w-4" />}
                onClick={() => setShowImportDialog(true)}
              >
                Connect Licensee Statement
              </PillButton>
            }
          />
        </div>
      </div>

      {/* Import Modal */}
      {showImportDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy/60 backdrop-blur-sm animate-in fade-in-50">
          <div className="relative w-full max-w-[500px] rounded-[24px] border border-white/80 bg-white/[0.95] p-6 shadow-glass backdrop-blur-[28px] sm:p-7">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-champagne">
                  <FileSpreadsheet className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-3">
                    COMPLIANCE IMPORT
                  </span>
                  <h3 className="font-display text-[22px] font-normal text-ink">
                    Import Licensee Sales Report
                  </h3>
                </div>
              </div>
              <button
                onClick={() => setShowImportDialog(false)}
                className="text-ink-3 hover:text-ink text-[13px] font-medium"
              >
                Close
              </button>
            </div>

            <div className="mt-4 space-y-3 text-[13px] leading-relaxed text-ink-2">
              <p>
                In accordance with <strong>Rule 8 (Compliance)</strong>, royalty reports must be
                ingested via official audited CSV exports or authenticated ERP connectors.
              </p>

              <div className="rounded-xl border border-dashed border-black/20 bg-sand/20 p-8 text-center space-y-2">
                <UploadCloud className="mx-auto h-8 w-8 text-ink-3" />
                <p className="text-[13px] font-medium text-ink">
                  Drag and drop quarterly licensee statement (.csv or .xlsx)
                </p>
                <p className="text-[11px] text-ink-3">
                  Required columns: Period, Licensee, Brand, Category, NetSales, Units
                </p>
              </div>
            </div>

            <div className="mt-5 flex justify-end gap-2">
              <button
                onClick={() => setShowImportDialog(false)}
                className="rounded-full px-5 py-2 text-[13px] font-medium text-ink-2 hover:bg-black/5"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowImportDialog(false)}
                className="rounded-full bg-ink px-6 py-2 text-[13px] font-medium text-white hover:bg-ink-2"
              >
                Process Statement
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
