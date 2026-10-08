"use client";

import * as React from "react";
import Image from "next/image";
import {
  AlertCircle,
  ExternalLink,
  ChevronRight,
  Lock,
  CheckCircle2,
} from "lucide-react";
import { RightsStateChip } from "@/components/ui/StatusChip";
import {
  type OpportunityItem,
  type OpportunityStage,
  OPPORTUNITY_STAGES,
  isStageGatedForRights,
} from "@/types/deals";
import { cn } from "@/lib/utils";

interface OpportunityCardProps {
  opportunity: OpportunityItem;
  onSelect: (opp: OpportunityItem) => void;
  onMoveStage: (oppId: string, targetStage: OpportunityStage) => void;
  isUpdating?: boolean;
}

export function OpportunityCard({
  opportunity,
  onSelect,
  onMoveStage,
  isUpdating = false,
}: OpportunityCardProps) {
  const [showMoveMenu, setShowMoveMenu] = React.useState(false);
  const menuRef = React.useRef<HTMLDivElement>(null);

  // Close move menu on outside click
  React.useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowMoveMenu(false);
      }
    }
    if (showMoveMenu) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showMoveMenu]);

  const hasNextAction = Boolean(opportunity.nextAction && opportunity.nextAction.trim());

  return (
    <div
      onClick={() => onSelect(opportunity)}
      className="group relative cursor-pointer rounded-[20px] border border-white/70 bg-white/[0.82] p-4 shadow-[inset_0_0_0_1px_rgba(11,18,32,0.04),0_8px_24px_-8px_rgba(11,18,32,0.08)] backdrop-blur-md transition-all duration-200 hover:-translate-y-1 hover:bg-white/[0.95] hover:shadow-[0_16px_36px_-12px_rgba(11,18,32,0.18)]"
    >
      {/* Brand & Partner Header */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="relative h-8 w-8 shrink-0 overflow-hidden rounded-xl border border-black/10 bg-sand/60">
            <Image
              src={opportunity.brandHeroImageUrl}
              alt={opportunity.brandName}
              fill
              className="object-cover"
              sizes="32px"
            />
          </div>
          <div className="min-w-0">
            <h4 className="font-display text-[15px] font-normal leading-tight text-ink group-hover:text-champagne transition-colors truncate">
              {opportunity.brandName}
            </h4>
            <p className="text-[12px] font-medium text-ink-2 truncate">
              {opportunity.partnerName}
            </p>
          </div>
        </div>

        {/* Probability Band */}
        <span className="shrink-0 rounded-full bg-sand/60 px-2 py-0.5 font-mono text-[10px] font-semibold text-ink-2">
          {opportunity.probabilityBand}
        </span>
      </div>

      {/* Category & Territory */}
      <div className="mt-3 text-[11.5px] text-ink-3">
        <p className="truncate">
          {opportunity.category} • <span className="font-mono">{opportunity.territory}</span>
        </p>
      </div>

      {/* Rights State Chip */}
      <div className="mt-2.5 flex items-center justify-between">
        <RightsStateChip state={opportunity.rightsState} />
        {opportunity.sourceUrl && (
          <a
            href={opportunity.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            title="View verified evidence link"
            className="flex h-5 w-5 items-center justify-center rounded-md text-ink-3 hover:bg-sand/60 hover:text-ink transition-colors"
          >
            <ExternalLink className="h-3 w-3" />
          </a>
        )}
      </div>

      {/* Divider */}
      <div className="my-3 h-px w-full bg-black/[0.05]" />

      {/* Next Action / Overdue indicator */}
      <div className="space-y-1.5">
        {hasNextAction ? (
          <div>
            <div className="flex items-center justify-between text-[10.5px]">
              <span className="font-mono uppercase tracking-wider text-ink-3">Next Action</span>
              <div className="flex items-center gap-1 font-mono">
                {opportunity.isOverdue && (
                  <span className="h-1.5 w-1.5 rounded-full bg-red-600 animate-pulse" />
                )}
                <span
                  className={cn(
                    "text-[10px]",
                    opportunity.isOverdue ? "text-red-600 font-semibold" : "text-ink-3"
                  )}
                >
                  {opportunity.nextActionDate || "No date"}
                </span>
              </div>
            </div>
            <p className="mt-0.5 text-[11.5px] leading-tight text-ink-2 line-clamp-2" title={opportunity.nextAction || ""}>
              {opportunity.nextAction}
            </p>
          </div>
        ) : (
          <div className="flex items-center gap-1.5 rounded-lg border border-amber-600/20 bg-amber-600/[0.08] px-2 py-1 text-[11px] font-medium text-amber-800">
            <AlertCircle className="h-3 w-3 shrink-0" />
            <span>Needs next action</span>
          </div>
        )}
      </div>

      {/* Footer: Owner Avatar & Quick Move Pill */}
      <div className="mt-3 flex items-center justify-between pt-1">
        <div className="flex items-center gap-1.5">
          <div className="flex h-5 w-5 items-center justify-center rounded-full bg-ink text-[10px] font-semibold text-white">
            {opportunity.ownerName.charAt(0)}
          </div>
          <span className="text-[11px] text-ink-3 truncate max-w-[90px]">
            {opportunity.ownerName.split(" ")[0]}
          </span>
        </div>

        {/* Move Stage Dropdown Trigger */}
        <div className="relative" ref={menuRef} onClick={(e) => e.stopPropagation()}>
          <button
            onClick={() => setShowMoveMenu(!showMoveMenu)}
            disabled={isUpdating}
            className="flex items-center gap-1 rounded-full border border-black/10 bg-sand/40 px-2.5 py-1 text-[11px] font-medium text-ink-2 hover:bg-ink hover:text-white transition-all cursor-pointer select-none"
          >
            <span>Move</span>
            <ChevronRight className={cn("h-3 w-3 transition-transform", showMoveMenu && "rotate-90")} />
          </button>

          {/* Move Stage Menu */}
          {showMoveMenu && (
            <div className="absolute bottom-full right-0 z-50 mb-1 w-56 rounded-2xl border border-white/80 bg-white/[0.96] p-1.5 shadow-[0_12px_36px_-8px_rgba(11,18,32,0.22)] backdrop-blur-xl animate-in fade-in-50 zoom-in-95">
              <div className="px-2.5 py-1.5 border-b border-black/[0.05]">
                <p className="font-mono text-[9.5px] uppercase tracking-wider text-ink-3">
                  Transition Deal Stage
                </p>
              </div>
              <div className="mt-1 space-y-0.5 max-h-56 overflow-y-auto">
                {OPPORTUNITY_STAGES.map((s) => {
                  const isCurrent = opportunity.stage === s.id;
                  const gate = isStageGatedForRights(s.id, opportunity.rightsState);
                  const isGated = gate.isBlocked;

                  return (
                    <button
                      key={s.id}
                      disabled={isCurrent || isGated || isUpdating}
                      onClick={() => {
                        setShowMoveMenu(false);
                        onMoveStage(opportunity.id, s.id);
                      }}
                      title={isGated ? gate.reason : undefined}
                      className={cn(
                        "flex w-full items-center justify-between rounded-xl px-2.5 py-1.5 text-left text-[11.5px] transition-all",
                        isCurrent
                          ? "bg-sand/60 font-semibold text-ink cursor-default"
                          : isGated
                          ? "opacity-45 bg-black/[0.02] cursor-not-allowed text-ink-3"
                          : "hover:bg-sand/80 text-ink-2 hover:text-ink cursor-pointer"
                      )}
                    >
                      <div className="flex items-center gap-1.5 truncate">
                        <span>{s.label}</span>
                        {isCurrent && <CheckCircle2 className="h-3 w-3 text-champagne shrink-0" />}
                      </div>

                      {isGated && (
                        <span className="flex items-center gap-1 text-[9px] font-mono text-amber-700">
                          <Lock className="h-2.5 w-2.5" />
                          <span>Gated</span>
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
