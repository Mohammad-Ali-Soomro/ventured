"use client";

import * as React from "react";
import Image from "next/image";
import { AlertCircle } from "lucide-react";
import { RightsStateChip } from "@/components/ui/StatusChip";
import type { OpportunityItem } from "@/types/deals";
import { cn } from "@/lib/utils";

interface DealsTableViewProps {
  opportunities: OpportunityItem[];
  onSelectOpportunity: (opp: OpportunityItem) => void;
}

export function DealsTableView({
  opportunities,
  onSelectOpportunity,
}: DealsTableViewProps) {
  return (
    <div className="overflow-x-auto rounded-[20px] border border-black/[0.06] bg-white/60 backdrop-blur-md">
      <table className="w-full text-left text-sm border-collapse">
        <thead>
          <tr className="border-b border-black/[0.06] bg-sand/30">
            <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-3">
              Brand & Mark
            </th>
            <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-3">
              Commercial Partner
            </th>
            <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-3">
              Category & Territory
            </th>
            <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-3">
              Stage
            </th>
            <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-3">
              Rights State
            </th>
            <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-3">
              Next Action & Due
            </th>
            <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-3">
              Probability
            </th>
            <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-3">
              Owning Lead
            </th>
            <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-3">
              Action
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-black/[0.04]">
          {opportunities.length > 0 ? (
            opportunities.map((opp) => {
              const hasNextAction = Boolean(opp.nextAction && opp.nextAction.trim());

              return (
                <tr
                  key={opp.id}
                  onClick={() => onSelectOpportunity(opp)}
                  className="group cursor-pointer hover:bg-white/80 transition-colors"
                >
                  {/* Brand */}
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <div className="relative h-7 w-7 shrink-0 overflow-hidden rounded-lg border border-black/10 bg-sand/60">
                        <Image
                          src={opp.brandHeroImageUrl}
                          alt={opp.brandName}
                          fill
                          className="object-cover"
                          sizes="28px"
                        />
                      </div>
                      <span className="font-display text-[15px] text-ink group-hover:text-champagne transition-colors whitespace-nowrap">
                        {opp.brandName}
                      </span>
                    </div>
                  </td>

                  {/* Partner */}
                  <td className="px-4 py-3">
                    <div className="min-w-[160px]">
                      <p className="text-[12.5px] font-medium text-ink truncate">
                        {opp.partnerName}
                      </p>
                      <p className="font-mono text-[10.5px] text-ink-3 truncate">
                        {opp.type}
                      </p>
                    </div>
                  </td>

                  {/* Category & Territory */}
                  <td className="px-4 py-3">
                    <div className="min-w-[140px] text-[12px] text-ink-2">
                      <p className="truncate">{opp.category}</p>
                      <p className="font-mono text-[10.5px] text-ink-3">{opp.territory}</p>
                    </div>
                  </td>

                  {/* Stage */}
                  <td className="px-4 py-3">
                    <span className="rounded-full bg-sand/80 px-2.5 py-1 font-mono text-[11px] font-semibold text-ink uppercase tracking-wider whitespace-nowrap">
                      {opp.stage}
                    </span>
                  </td>

                  {/* Rights State */}
                  <td className="px-4 py-3">
                    <RightsStateChip state={opp.rightsState} />
                  </td>

                  {/* Next Action & Due */}
                  <td className="px-4 py-3">
                    {hasNextAction ? (
                      <div className="min-w-[180px] space-y-0.5">
                        <p className="text-[12px] text-ink-2 truncate max-w-[200px]" title={opp.nextAction || ""}>
                          {opp.nextAction}
                        </p>
                        <div className="flex items-center gap-1 font-mono text-[10.5px]">
                          {opp.isOverdue && (
                            <span className="h-1.5 w-1.5 rounded-full bg-red-600 animate-pulse" />
                          )}
                          <span className={cn(opp.isOverdue ? "text-red-600 font-semibold" : "text-ink-3")}>
                            {opp.nextActionDate}
                          </span>
                        </div>
                      </div>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-md border border-amber-600/30 bg-amber-600/10 px-2 py-0.5 text-[10.5px] text-amber-800">
                        <AlertCircle className="h-3 w-3" />
                        Needs next action
                      </span>
                    )}
                  </td>

                  {/* Probability */}
                  <td className="px-4 py-3 font-mono text-[12px] font-semibold text-ink whitespace-nowrap">
                    {opp.probabilityBand}
                  </td>

                  {/* Owning Lead */}
                  <td className="px-4 py-3 text-[12px] text-ink-2 whitespace-nowrap">
                    {opp.ownerName}
                  </td>

                  {/* Action */}
                  <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                    <button
                      onClick={() => onSelectOpportunity(opp)}
                      className="rounded-full border border-black/10 bg-white px-3 py-1 text-[11.5px] font-medium text-ink hover:bg-ink hover:text-white transition-all cursor-pointer whitespace-nowrap"
                    >
                      Dossier
                    </button>
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan={9} className="h-28 text-center text-ink-3 font-mono text-sm">
                No active opportunities found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
