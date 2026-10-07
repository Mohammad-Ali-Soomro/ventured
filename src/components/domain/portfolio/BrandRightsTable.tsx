"use client";

import * as React from "react";
import { ExternalLink, Edit3 } from "lucide-react";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { BrandRightsChip } from "@/components/ui/StatusChip";
import { PortfolioRightsDrawer } from "./PortfolioRightsDrawer";
import type { MatrixCellItem } from "@/types/portfolio";

export interface BrandRightsTableProps {
  brandId: string;
  brandName: string;
  brandSlug: string;
  rights: {
    id: string;
    category: string;
    territory: string;
    channel: string;
    state: "available_confirmed" | "restricted" | "committed" | "rights_need_confirmation";
    sourceUrl: string | null;
    effectiveDate: string | null;
  }[];
  userRole?: "owner" | "executive" | "operator";
}

export function BrandRightsTable({
  brandId,
  brandName,
  brandSlug,
  rights,
  userRole = "owner",
}: BrandRightsTableProps) {
  const [selectedCell, setSelectedCell] = React.useState<MatrixCellItem | null>(null);

  const handleEditClick = (r: BrandRightsTableProps["rights"][0]) => {
    setSelectedCell({
      id: r.id,
      brandId,
      brandName,
      category: r.category,
      territory: r.territory,
      channel: r.channel,
      state: r.state,
      sourceUrl: r.sourceUrl,
      effectiveDate: r.effectiveDate,
      notes: "Direct brand record rights dossier view.",
    });
  };

  return (
    <>
      <GlassPanel
        variant="strong"
        eyebrow="RIGHTS ARCHITECTURE // CATEGORY BREAKDOWN"
        title={
          <>
            Category & territory rights <span className="italic">clearance</span>
          </>
        }
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-black/[0.08] text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-3">
                <th className="pb-3 pr-4">Category & Scope</th>
                <th className="pb-3 px-3">Territory / Channel</th>
                <th className="pb-3 px-3">Clearance State</th>
                <th className="pb-3 px-3">Effective Date</th>
                <th className="pb-3 pl-3 text-right">Verification Docket</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-black/[0.06] text-[13px]">
              {rights.map((r) => (
                <tr key={r.id} className="group hover:bg-black/[0.015] transition-colors">
                  <td className="py-3.5 pr-4">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-ink">{r.category}</span>
                      <button
                        onClick={() => handleEditClick(r)}
                        className="opacity-0 group-hover:opacity-100 rounded-md p-1 text-ink-3 hover:text-ink hover:bg-black/5 transition-all cursor-pointer"
                        title="Mutate rights clearance state"
                      >
                        <Edit3 className="h-3 w-3" />
                      </button>
                    </div>
                  </td>

                  <td className="py-3.5 px-3">
                    <div className="space-y-0.5">
                      <span className="font-medium text-ink block">{r.territory}</span>
                      <span className="text-[11px] text-ink-3 block">{r.channel}</span>
                    </div>
                  </td>

                  <td className="py-3.5 px-3">
                    <BrandRightsChip state={r.state} />
                  </td>

                  <td className="py-3.5 px-3 font-mono text-[11px]">
                    {r.effectiveDate ? (
                      <span className="text-ink">{r.effectiveDate}</span>
                    ) : (
                      <span className="italic text-ink-3">Not recorded</span>
                    )}
                  </td>

                  <td className="py-3.5 pl-3 text-right">
                    {r.sourceUrl ? (
                      <a
                        href={r.sourceUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[11px] text-champagne hover:underline"
                        title={r.sourceUrl}
                      >
                        <span>Registry TSDR</span>
                        <ExternalLink className="h-3 w-3 shrink-0" />
                      </a>
                    ) : (
                      <span className="font-sans text-[11px] italic text-[#C2410C]">
                        Not recorded
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="border-t border-black/[0.06] pt-3 text-[11px] text-ink-3 flex items-center justify-between">
          <span>Click any category or edit icon to mutate clearance state (reason required).</span>
          <span className="font-mono text-[10px]">Strict Evidence Discipline</span>
        </div>
      </GlassPanel>

      <PortfolioRightsDrawer
        cell={selectedCell}
        brandSlug={brandSlug}
        userRole={userRole}
        onClose={() => setSelectedCell(null)}
      />
    </>
  );
}
