"use client";

import * as React from "react";
import { OPPORTUNITY_STAGES, type OpportunityItem, type OpportunityStage } from "@/types/deals";
import { OpportunityCard } from "./OpportunityCard";
import { cn } from "@/lib/utils";

interface DealsPipelineBoardProps {
  opportunities: OpportunityItem[];
  onSelectOpportunity: (opp: OpportunityItem) => void;
  onMoveStage: (oppId: string, stage: OpportunityStage) => void;
  updatingOppId?: string | null;
}

export function DealsPipelineBoard({
  opportunities,
  onSelectOpportunity,
  onMoveStage,
  updatingOppId,
}: DealsPipelineBoardProps) {
  return (
    <div className="overflow-x-auto pb-4">
      <div className="flex gap-4 min-w-[1700px] items-start">
        {OPPORTUNITY_STAGES.map((col) => {
          const colItems = opportunities.filter((o) => o.stage === col.id);
          const hasGatedItems = colItems.some(
            (o) =>
              o.rightsState !== "cleared_for_authorized_outreach" &&
              o.rightsState !== "acquired_licensed"
          );

          return (
            <div
              key={col.id}
              className="flex-1 min-w-[280px] max-w-[320px] flex flex-col rounded-[24px] border border-black/[0.06] bg-white/[0.60] backdrop-blur-md p-3 shadow-sm"
            >
              {/* Column Header */}
              <div className="flex items-center justify-between px-2 py-2 mb-2 border-b border-black/[0.05]">
                <div className="flex items-center gap-2">
                  <h3 className="font-display text-[15px] font-normal text-ink">
                    {col.label}
                  </h3>
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold",
                      colItems.length > 0
                        ? "bg-ink text-white"
                        : "bg-black/[0.06] text-ink-3"
                    )}
                  >
                    {colItems.length}
                  </span>
                </div>

                {hasGatedItems && col.id !== "sourced" && col.id !== "qualified" && (
                  <span className="h-2 w-2 rounded-full bg-amber-600" title="Contains items with rights gating" />
                )}
              </div>

              {/* Cards Container */}
              <div className="space-y-3 min-h-[350px]">
                {colItems.length > 0 ? (
                  colItems.map((opp) => (
                    <OpportunityCard
                      key={opp.id}
                      opportunity={opp}
                      onSelect={onSelectOpportunity}
                      onMoveStage={onMoveStage}
                      isUpdating={updatingOppId === opp.id}
                    />
                  ))
                ) : (
                  <div className="flex h-32 flex-col items-center justify-center rounded-[18px] border border-dashed border-black/10 p-4 text-center">
                    <p className="font-mono text-[11px] text-ink-3/70">
                      No deals in {col.label}
                    </p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
