"use client";

import * as React from "react";
import {
  Kanban,
  Table as TableIcon,
  Search,
  Lock,
  CheckCircle2,
  X,
} from "lucide-react";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { DealsPipelineBoard } from "./DealsPipelineBoard";
import { DealsTableView } from "./DealsTableView";
import { OpportunityDrawer } from "./OpportunityDrawer";
import { updateOpportunityStageAction } from "@/server/actions/deals";
import type { OpportunityItem, OpportunityStage } from "@/types/deals";
import { cn } from "@/lib/utils";

interface DealsClientViewProps {
  initialOpportunities: OpportunityItem[];
}

export function DealsClientView({ initialOpportunities }: DealsClientViewProps) {
  const [opportunities, setOpportunities] = React.useState<OpportunityItem[]>(initialOpportunities);
  const [viewMode, setViewMode] = React.useState<"pipeline" | "table">("pipeline");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedOpp, setSelectedOpp] = React.useState<OpportunityItem | null>(null);
  const [updatingOppId, setUpdatingOppId] = React.useState<string | null>(null);

  // Toast State
  const [toast, setToast] = React.useState<{
    type: "success" | "error";
    title: string;
    message: string;
  } | null>(null);

  const showToast = (type: "success" | "error", title: string, message: string) => {
    setToast({ type, title, message });
    setTimeout(() => {
      setToast((current) => (current?.title === title ? null : current));
    }, 5000);
  };

  const handleMoveStage = async (oppId: string, targetStage: OpportunityStage) => {
    setUpdatingOppId(oppId);
    const res = await updateOpportunityStageAction({ opportunityId: oppId, targetStage });
    setUpdatingOppId(null);

    if (res.success) {
      setOpportunities((prev) =>
        prev.map((o) => (o.id === oppId ? { ...o, stage: targetStage } : o))
      );
      if (selectedOpp?.id === oppId) {
        setSelectedOpp((prev) => (prev ? { ...prev, stage: targetStage } : null));
      }
      showToast("success", "Stage Updated", res.message || `Moved deal to ${targetStage}.`);
    } else {
      showToast(
        "error",
        "Rights Gate Violation",
        res.error || "Rights need confirmation before this deal can progress."
      );
    }
  };

  const filteredOpportunities = React.useMemo(() => {
    if (!searchQuery.trim()) return opportunities;
    const q = searchQuery.toLowerCase().trim();
    return opportunities.filter(
      (o) =>
        o.brandName.toLowerCase().includes(q) ||
        o.partnerName.toLowerCase().includes(q) ||
        o.category.toLowerCase().includes(q) ||
        o.type.toLowerCase().includes(q) ||
        (o.nextAction && o.nextAction.toLowerCase().includes(q))
    );
  }, [opportunities, searchQuery]);

  // Counts
  const totalCount = opportunities.length;
  const gatedCount = opportunities.filter(
    (o) =>
      o.rightsState !== "cleared_for_authorized_outreach" &&
      o.rightsState !== "acquired_licensed"
  ).length;

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      {toast && (
        <div
          className={cn(
            "fixed bottom-6 right-6 z-50 flex max-w-md items-start gap-3 rounded-2xl border p-4 shadow-[0_16px_40px_-12px_rgba(11,18,32,0.35)] backdrop-blur-xl animate-in slide-in-from-bottom-5",
            toast.type === "success"
              ? "border-emerald-600/30 bg-white/95 text-ink"
              : "border-amber-600/40 bg-white/95 text-amber-950"
          )}
        >
          {toast.type === "success" ? (
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
          ) : (
            <Lock className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
          )}
          <div className="flex-1 space-y-1">
            <h4 className="font-sans text-[13px] font-semibold tracking-tight leading-none">
              {toast.title}
            </h4>
            <p className="text-[12px] leading-relaxed text-ink-3">
              {toast.message}
            </p>
          </div>
          <button
            onClick={() => setToast(null)}
            className="text-ink-3 hover:text-ink transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Control Bar: View Switcher, Search, Summary */}
      <GlassPanel variant="strong" className="py-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          {/* Pill Segmented View Switcher */}
          <div className="flex items-center gap-2">
            <div className="flex rounded-full border border-black/[0.06] bg-sand/60 p-1">
              <button
                onClick={() => setViewMode("pipeline")}
                className={cn(
                  "flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer select-none",
                  viewMode === "pipeline"
                    ? "bg-ink text-white shadow-sm"
                    : "text-ink-3 hover:text-ink"
                )}
              >
                <Kanban className="h-3.5 w-3.5" />
                <span>Pipeline ({totalCount})</span>
              </button>
              <button
                onClick={() => setViewMode("table")}
                className={cn(
                  "flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer select-none",
                  viewMode === "table"
                    ? "bg-ink text-white shadow-sm"
                    : "text-ink-3 hover:text-ink"
                )}
              >
                <TableIcon className="h-3.5 w-3.5" />
                <span>Table</span>
              </button>
            </div>

            {/* Gated Count Pill */}
            {gatedCount > 0 && (
              <div
                title="Deals where rights need confirmation before progressing"
                className="hidden items-center gap-1.5 rounded-full border border-amber-600/30 bg-amber-600/10 px-3 py-1 font-mono text-[11px] font-medium text-amber-800 md:flex"
              >
                <Lock className="h-3 w-3" />
                <span>{gatedCount} Title Gated</span>
              </div>
            )}
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-3" />
            <input
              type="text"
              placeholder="Search partner, brand, next action..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-9 w-full rounded-[14px] border border-black/10 bg-white/70 pl-8 pr-3 text-[12px] text-ink placeholder:text-ink-3 outline-none focus:border-champagne transition-colors"
            />
          </div>
        </div>
      </GlassPanel>

      {/* Main Content Area */}
      {viewMode === "pipeline" ? (
        <DealsPipelineBoard
          opportunities={filteredOpportunities}
          onSelectOpportunity={setSelectedOpp}
          onMoveStage={handleMoveStage}
          updatingOppId={updatingOppId}
        />
      ) : (
        <DealsTableView
          opportunities={filteredOpportunities}
          onSelectOpportunity={setSelectedOpp}
        />
      )}

      {/* Opportunity Drawer */}
      <OpportunityDrawer
        opportunity={selectedOpp}
        onClose={() => setSelectedOpp(null)}
        onMoveStage={handleMoveStage}
        onNextActionUpdated={(oppId, nextAction, nextActionDate) => {
          setOpportunities((prev) =>
            prev.map((o) =>
              o.id === oppId ? { ...o, nextAction, nextActionDate, isOverdue: false } : o
            )
          );
        }}
      />
    </div>
  );
}
