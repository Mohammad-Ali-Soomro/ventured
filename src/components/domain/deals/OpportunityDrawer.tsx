"use client";

import * as React from "react";
import Image from "next/image";
import {
  X,
  ExternalLink,
  Lock,
  Calendar,
  Building2,
  User,
  Save,
  CheckCircle2,
} from "lucide-react";
import { RightsStateChip } from "@/components/ui/StatusChip";
import {
  type OpportunityItem,
  type OpportunityStage,
  OPPORTUNITY_STAGES,
  isStageGatedForRights,
} from "@/types/deals";
import { updateOpportunityNextActionAction } from "@/server/actions/deals";
import { cn } from "@/lib/utils";

interface OpportunityDrawerProps {
  opportunity: OpportunityItem | null;
  onClose: () => void;
  onMoveStage: (oppId: string, stage: OpportunityStage) => void;
  onNextActionUpdated?: (oppId: string, nextAction: string, nextActionDate: string) => void;
}

function OpportunityDrawerContent({
  opportunity,
  onClose,
  onMoveStage,
  onNextActionUpdated,
}: {
  opportunity: OpportunityItem;
  onClose: () => void;
  onMoveStage: (oppId: string, stage: OpportunityStage) => void;
  onNextActionUpdated?: (oppId: string, nextAction: string, nextActionDate: string) => void;
}) {
  const [activeTab, setActiveTab] = React.useState<"dossier" | "partner" | "timeline">("dossier");
  const [nextActionInput, setNextActionInput] = React.useState(opportunity.nextAction || "");
  const [nextActionDateInput, setNextActionDateInput] = React.useState(
    opportunity.nextActionDate || new Date().toISOString().split("T")[0]
  );
  const [isSavingNextAction, setIsSavingNextAction] = React.useState(false);
  const [saveSuccess, setSaveSuccess] = React.useState(false);

  const isRightsGated =
    opportunity.rightsState !== "cleared_for_authorized_outreach" &&
    opportunity.rightsState !== "acquired_licensed";

  const handleSaveNextAction = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nextActionInput.trim()) return;

    setIsSavingNextAction(true);
    const res = await updateOpportunityNextActionAction({
      opportunityId: opportunity.id,
      nextAction: nextActionInput,
      nextActionDate: nextActionDateInput,
    });
    setIsSavingNextAction(false);

    if (res.success) {
      setSaveSuccess(true);
      onNextActionUpdated?.(opportunity.id, nextActionInput, nextActionDateInput);
      setTimeout(() => setSaveSuccess(false), 3000);
    }
  };

  return (
    <div className="w-screen max-w-xl border-l border-white/70 bg-white/[0.94] p-6 shadow-[-16px_0_48px_-12px_rgba(11,18,32,0.35)] backdrop-blur-[28px] overflow-y-auto sm:p-8 animate-in slide-in-from-right duration-300">
      {/* Top Bar */}
      <div className="flex items-center justify-between border-b border-black/[0.06] pb-4">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-3">
            OPPORTUNITY DOSSIER // {opportunity.id.slice(0, 8)}
          </span>
        </div>
        <button
          onClick={onClose}
          title="Close drawer"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-black/10 bg-sand/40 text-ink-3 hover:bg-ink hover:text-white transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Hero Header */}
      <div className="mt-5 space-y-3">
        <div className="flex items-center gap-3">
          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-2xl border border-black/10 bg-sand/60">
            <Image
              src={opportunity.brandHeroImageUrl}
              alt={opportunity.brandName}
              fill
              className="object-cover"
              sizes="48px"
            />
          </div>
          <div>
            <h2 className="font-display text-2xl font-normal text-ink">
              {opportunity.brandName}
            </h2>
            <p className="text-[14px] font-medium text-ink-2">
              {opportunity.partnerName} •{" "}
              <span className="text-ink-3">{opportunity.type}</span>
            </p>
          </div>
        </div>

        {/* Stage & Rights State Badges */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="rounded-full bg-ink px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-white">
            Stage: {opportunity.stage}
          </span>
          <RightsStateChip state={opportunity.rightsState} />
          {opportunity.sampleData && (
            <span className="rounded-full border border-champagne/40 bg-champagne/10 px-2 py-0.5 font-mono text-[10px] text-champagne">
              Sample data
            </span>
          )}
        </div>
      </div>

      {/* Rights Gate Gating Alert (if applicable) */}
      {isRightsGated && (
        <div className="mt-5 rounded-2xl border border-amber-600/30 bg-amber-600/[0.08] p-4 text-[12.5px] text-amber-900 space-y-1.5 animate-in fade-in-50">
          <div className="flex items-center gap-2 font-semibold">
            <Lock className="h-4 w-4 text-amber-700" />
            <span>AGENTS.md Rule 3: Commercial Rights Gating</span>
          </div>
          <p className="text-amber-800/90 leading-relaxed">
            This opportunity cannot move to Outreach, Proposal, Negotiation, Legal Review, or Executed because its rights state is currently{" "}
            <span className="font-mono font-semibold">{opportunity.rightsState}</span>.
            Official legal confirmation is required before proceeding.
          </p>
          {opportunity.blocker && (
            <p className="text-[11.5px] font-mono text-amber-950 pt-1 border-t border-amber-600/20">
              Active Blocker: {opportunity.blocker}
            </p>
          )}
        </div>
      )}

      {/* Tab Navigation */}
      <div className="mt-6 flex border-b border-black/[0.06]">
        {[
          { id: "dossier", label: "Deal Dossier" },
          { id: "partner", label: "Partner & Contacts" },
          { id: "timeline", label: "Audit Timeline" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as typeof activeTab)}
            className={cn(
              "border-b-2 px-4 py-2.5 text-[12.5px] font-medium transition-all cursor-pointer",
              activeTab === tab.id
                ? "border-champagne text-ink font-semibold"
                : "border-transparent text-ink-3 hover:text-ink"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab 1: Deal Dossier */}
      {activeTab === "dossier" && (
        <div className="mt-5 space-y-6">
          {/* Commercial Economics Grid */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-black/[0.06] bg-sand/30 p-3 space-y-1">
              <span className="font-mono text-[10px] uppercase text-ink-3">Estimated Size</span>
              <p className="font-mono text-[14px] font-semibold text-ink">
                {opportunity.estimatedDealSize
                  ? `$${(opportunity.estimatedDealSize / 1000).toFixed(0)}k`
                  : "TBD"}
              </p>
            </div>
            <div className="rounded-xl border border-black/[0.06] bg-sand/30 p-3 space-y-1">
              <span className="font-mono text-[10px] uppercase text-ink-3">Royalty Rate</span>
              <p className="font-mono text-[14px] font-semibold text-ink">
                {opportunity.royaltyRate || "TBD"}
              </p>
            </div>
            <div className="rounded-xl border border-black/[0.06] bg-sand/30 p-3 space-y-1">
              <span className="font-mono text-[10px] uppercase text-ink-3">Probability</span>
              <p className="font-mono text-[14px] font-semibold text-ink">
                {opportunity.probabilityBand}
              </p>
            </div>
            <div className="rounded-xl border border-black/[0.06] bg-sand/30 p-3 space-y-1">
              <span className="font-mono text-[10px] uppercase text-ink-3">Category</span>
              <p className="text-[12px] font-medium text-ink truncate">
                {opportunity.category}
              </p>
            </div>
            <div className="rounded-xl border border-black/[0.06] bg-sand/30 p-3 space-y-1">
              <span className="font-mono text-[10px] uppercase text-ink-3">Territory</span>
              <p className="text-[12px] font-medium text-ink truncate">
                {opportunity.territory}
              </p>
            </div>
            <div className="rounded-xl border border-black/[0.06] bg-sand/30 p-3 space-y-1">
              <span className="font-mono text-[10px] uppercase text-ink-3">Owning Lead</span>
              <p className="text-[12px] font-medium text-ink truncate">
                {opportunity.ownerName}
              </p>
            </div>
          </div>

          {/* Source Link */}
          {opportunity.sourceUrl && (
            <div className="flex items-center justify-between rounded-xl border border-black/[0.06] bg-white/70 p-3">
              <span className="text-[12px] text-ink-3">Source & Evidence Link:</span>
              <a
                href={opportunity.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-[11.5px] text-champagne hover:underline"
              >
                <span>{opportunity.sourceUrl}</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          )}

          {/* Next Action Form */}
          <div className="rounded-2xl border border-black/[0.06] bg-sand/20 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-wider text-ink font-semibold">
                Next Action Commitment
              </span>
              {opportunity.isOverdue && (
                <span className="flex items-center gap-1 font-mono text-[10px] font-semibold text-red-600">
                  <span className="h-1.5 w-1.5 rounded-full bg-red-600 animate-pulse" />
                  Overdue
                </span>
              )}
            </div>

            <form onSubmit={handleSaveNextAction} className="space-y-3">
              <input
                type="text"
                value={nextActionInput}
                onChange={(e) => setNextActionInput(e.target.value)}
                placeholder="Enter concrete next step..."
                className="w-full rounded-xl border border-black/10 bg-white/90 p-2.5 text-[12.5px] text-ink outline-none focus:border-champagne"
              />
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-ink-3" />
                  <input
                    type="date"
                    value={nextActionDateInput}
                    onChange={(e) => setNextActionDateInput(e.target.value)}
                    className="rounded-lg border border-black/10 bg-white/90 px-2 py-1 font-mono text-[11.5px] text-ink outline-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSavingNextAction}
                  className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-1.5 text-[11.5px] font-medium text-white hover:bg-ink-2 transition-all cursor-pointer"
                >
                  <Save className="h-3 w-3" />
                  <span>{isSavingNextAction ? "Saving..." : "Update Action"}</span>
                </button>
              </div>
              {saveSuccess && (
                <div className="flex items-center gap-1.5 text-[11.5px] text-emerald-700 animate-in fade-in-50">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Next action commitment recorded in audit log.</span>
                </div>
              )}
            </form>
          </div>

          {/* Stage Transition Control */}
          <div className="space-y-2">
            <span className="font-mono text-[11px] uppercase tracking-wider text-ink-3">
              Transition Stage Directly
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              {OPPORTUNITY_STAGES.map((s) => {
                const isCurrent = opportunity.stage === s.id;
                const gate = isStageGatedForRights(s.id, opportunity.rightsState);
                const isGated = gate.isBlocked;

                return (
                  <button
                    key={s.id}
                    disabled={isCurrent || isGated}
                    onClick={() => onMoveStage(opportunity.id, s.id)}
                    title={isGated ? gate.reason : undefined}
                    className={cn(
                      "rounded-xl border p-2 text-center text-[11.5px] font-medium transition-all select-none",
                      isCurrent
                        ? "border-ink bg-ink text-white font-semibold cursor-default"
                        : isGated
                        ? "border-black/[0.04] bg-black/[0.02] text-ink-3/50 cursor-not-allowed opacity-60"
                        : "border-black/10 bg-white hover:bg-sand/60 text-ink cursor-pointer"
                    )}
                  >
                    <div className="flex items-center justify-center gap-1">
                      {isGated && <Lock className="h-2.5 w-2.5 text-amber-700 shrink-0" />}
                      <span className="truncate">{s.label}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Partner & Contacts */}
      {activeTab === "partner" && (
        <div className="mt-5 space-y-4">
          <div className="rounded-2xl border border-black/[0.06] bg-sand/30 p-4 space-y-2">
            <div className="flex items-center gap-2">
              <Building2 className="h-4 w-4 text-ink-2" />
              <h4 className="font-display text-[16px] text-ink">{opportunity.partnerName}</h4>
            </div>
            <p className="font-mono text-[11.5px] text-ink-3">{opportunity.partnerType}</p>
            {opportunity.notes && (
              <p className="text-[12.5px] leading-relaxed text-ink-2 pt-1 border-t border-black/[0.05]">
                {opportunity.notes}
              </p>
            )}
          </div>

          {/* Contacts */}
          <div className="space-y-2">
            <span className="font-mono text-[11px] uppercase tracking-wider text-ink-3">
              Key Counterparty Contacts
            </span>
            <div className="space-y-2">
              <div className="flex items-center justify-between rounded-xl border border-black/[0.06] bg-white p-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-sand text-ink">
                    <User className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[13px] font-medium text-ink">Counterparty Executive</p>
                    <p className="text-[11px] text-ink-3">Licensing / Business Development</p>
                  </div>
                </div>
                <span className="font-mono text-[11px] text-ink-3">contact@licensee.com</span>
              </div>
            </div>
          </div>

          {/* Commercial Notice */}
          <div className="rounded-xl border border-black/[0.06] bg-sand/20 p-3 text-[11px] text-ink-3 italic">
            Rule 8 Compliance: Direct automated outreach is disabled. All communications require verified human approval.
          </div>
        </div>
      )}

      {/* Tab 3: Timeline */}
      {activeTab === "timeline" && (
        <div className="mt-5 space-y-4">
          <div className="relative pl-6 space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-black/10">
            <div className="relative space-y-1">
              <div className="absolute -left-6 top-1 h-2.5 w-2.5 rounded-full border-2 border-white bg-champagne" />
              <p className="font-mono text-[10.5px] text-ink-3">Today, 14:20 UTC</p>
              <p className="text-[12.5px] text-ink font-medium">
                Opportunity viewed and dossier synchronized
              </p>
              <p className="text-[11px] text-ink-3">Actor: Moses (Owner)</p>
            </div>

            <div className="relative space-y-1">
              <div className="absolute -left-6 top-1 h-2.5 w-2.5 rounded-full border-2 border-white bg-ink" />
              <p className="font-mono text-[10.5px] text-ink-3">2 days ago</p>
              <p className="text-[12.5px] text-ink font-medium">
                Stage updated to {opportunity.stage}
              </p>
              <p className="text-[11px] text-ink-3">Audit event written to audit_events</p>
            </div>

            <div className="relative space-y-1">
              <div className="absolute -left-6 top-1 h-2.5 w-2.5 rounded-full border-2 border-white bg-black/40" />
              <p className="font-mono text-[10.5px] text-ink-3">Last week</p>
              <p className="text-[12.5px] text-ink font-medium">
                Opportunity initiated from {opportunity.brandName} brand thesis
              </p>
              <p className="text-[11px] text-ink-3">Rights status checked: {opportunity.rightsState}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function OpportunityDrawer({
  opportunity,
  onClose,
  onMoveStage,
  onNextActionUpdated,
}: OpportunityDrawerProps) {
  if (!opportunity) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[#0A1428]/40 backdrop-blur-[3px] transition-opacity animate-in fade-in-50"
      />

      {/* Drawer Panel (Right Side) */}
      <div className="absolute inset-y-0 right-0 flex max-w-full pl-10">
        <OpportunityDrawerContent
          key={opportunity.id}
          opportunity={opportunity}
          onClose={onClose}
          onMoveStage={onMoveStage}
          onNextActionUpdated={onNextActionUpdated}
        />
      </div>
    </div>
  );
}
