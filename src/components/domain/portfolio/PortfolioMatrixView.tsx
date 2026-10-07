"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  type BrandMatrixRow,
  type MatrixCellItem,
  MATRIX_CATEGORIES,
} from "@/types/portfolio";
import { BrandRightsChip } from "@/components/ui/StatusChip";
import { PortfolioRightsDrawer } from "./PortfolioRightsDrawer";

export interface PortfolioMatrixViewProps {
  matrix: BrandMatrixRow[];
  userRole?: "owner" | "executive" | "operator";
}

export function PortfolioMatrixView({ matrix, userRole = "owner" }: PortfolioMatrixViewProps) {
  const [selectedCell, setSelectedCell] = React.useState<MatrixCellItem | null>(null);
  const [selectedBrandSlug, setSelectedBrandSlug] = React.useState<string | undefined>();

  const handleCellClick = (item: MatrixCellItem, slug: string) => {
    setSelectedCell(item);
    setSelectedBrandSlug(slug);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-[12px] text-ink-3 px-1">
        <span>Click any category cell to inspect counsel evidence, verification dockets, or mutate clearance state.</span>
        <span className="hidden sm:inline font-mono text-[11px]">6 Core Categories</span>
      </div>

      {/* Horizontally scrollable container with sticky first column for mobile & desktop */}
      <div className="relative overflow-x-auto rounded-[24px] border border-white/70 bg-white/[0.84] shadow-[inset_0_0_0_1px_rgba(11,18,32,0.06),0_24px_60px_-24px_rgba(11,18,32,0.25)] backdrop-blur-[28px]">
        <table className="w-full min-w-[960px] border-collapse text-left">
          <thead>
            <tr className="border-b border-black/[0.08] bg-sand/30 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-3">
              {/* Sticky first column header */}
              <th className="sticky left-0 z-20 bg-[#F5F2EB] px-5 py-3.5 backdrop-blur-md shadow-[2px_0_6px_rgba(11,18,32,0.04)]">
                Brand Asset
              </th>
              {MATRIX_CATEGORIES.map((cat) => (
                <th key={cat} className="px-4 py-3.5">
                  {cat}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-black/[0.06] text-[13px]">
            {matrix.map((row) => (
              <tr key={row.brandId} className="group hover:bg-black/[0.02] transition-colors">
                {/* Sticky First Column: Brand Name & Link */}
                <td className="sticky left-0 z-20 bg-white/[0.94] px-5 py-4 backdrop-blur-md shadow-[2px_0_6px_rgba(11,18,32,0.04)]">
                  <Link
                    href={`/portfolio/${row.slug}`}
                    className="inline-flex items-center gap-1.5 font-display text-[19px] font-normal text-ink hover:text-champagne transition-colors"
                  >
                    <span>{row.brandName}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60 group-hover:opacity-100" />
                  </Link>
                </td>

                {/* Category Cells */}
                {MATRIX_CATEGORIES.map((cat) => {
                  const items = row.categories[cat] || [];

                  return (
                    <td key={cat} className="px-4 py-3 align-top">
                      {items.length === 0 ? (
                        <div className="py-2 text-[12px] italic text-ink-3/60 select-none">
                          —
                        </div>
                      ) : (
                        <div className="flex flex-col gap-1.5">
                          {items.map((item) => (
                            <button
                              key={item.id}
                              onClick={() => handleCellClick(item, row.slug)}
                              className="group/chip text-left transition-transform hover:scale-[1.02] focus:outline-none cursor-pointer"
                              title={`${item.territory} (${item.channel}) - Click to inspect`}
                            >
                              <div className="flex items-center gap-1">
                                <BrandRightsChip state={item.state} />
                              </div>
                              <span className="block mt-0.5 truncate font-mono text-[10px] text-ink-3">
                                {item.territory}
                              </span>
                            </button>
                          ))}
                        </div>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Rights Drawer */}
      <PortfolioRightsDrawer
        cell={selectedCell}
        brandSlug={selectedBrandSlug}
        userRole={userRole}
        onClose={() => setSelectedCell(null)}
      />
    </div>
  );
}
