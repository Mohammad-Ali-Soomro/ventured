"use client";

import * as React from "react";
import Link from "next/link";
import {
  Check,
  X,
  Clock,
  ExternalLink,
  ShieldAlert,
  Loader2,
  CheckCircle2,
  Bot,
} from "lucide-react";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { resolveApprovalAction } from "@/server/actions/work";
import type { WorkItem } from "@/types/work";
import { APPROVAL_TYPE_OPTIONS } from "@/types/work";
import { cn } from "@/lib/utils";

interface OwnerDecisionCardsProps {
  pendingApprovals: WorkItem[];
  onDecisionComplete: () => void;
}

export function OwnerDecisionCards({
  pendingApprovals,
  onDecisionComplete,
}: OwnerDecisionCardsProps) {
  // Modal state for entering short substantive reason
  const [activeModalItem, setActiveModalItem] = React.useState<{
    item: WorkItem;
    decision: "approved" | "rejected";
  } | null>(null);

  const [reason, setReason] = React.useState("");
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [submitError, setSubmitError] = React.useState<string | null>(null);

  const handleOpenPrompt = (item: WorkItem, decision: "approved" | "rejected") => {
    setActiveModalItem({ item, decision });
    setReason(
      decision === "approved"
        ? "Verified against source filing; authorized per operational authority."
        : "Rejected pending additional evidence from counsel."
    );
    setSubmitError(null);
  };

  const handleConfirmDecision = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeModalItem) return;
    if (reason.trim().length < 3) {
      setSubmitError("A substantive justification is required (minimum 3 characters).");
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    const res = await resolveApprovalAction({
      workItemId: activeModalItem.item.id,
      decision: activeModalItem.decision,
      reason: reason.trim(),
    });

    setIsSubmitting(false);

    if (res.success) {
      setActiveModalItem(null);
      onDecisionComplete();
    } else {
      setSubmitError(res.error || "Failed to record approval decision.");
    }
  };

  if (pendingApprovals.length === 0) {
    return (
      <GlassPanel
        variant="strong"
        eyebrow="SOVEREIGN DECISION QUEUE // OWNER CLEARANCE"
        title={<>Pending approvals <span className="italic">queue</span></>}
      >
        <div className="flex h-32 flex-col items-center justify-center rounded-2xl border border-dashed border-black/10 text-center">
          <CheckCircle2 className="h-6 w-6 text-emerald-600 mb-1" />
          <p className="font-display text-lg text-ink">Zero pending owner approvals</p>
          <p className="font-mono text-xs text-ink-3">All human gates and agent proposals are resolved.</p>
        </div>
      </GlassPanel>
    );
  }

  return (
    <>
      <GlassPanel
        variant="strong"
        eyebrow="DECISION FIRST // AGENTS.MD RULE 2"
        title={
          <>
            Oldest pending approvals requiring <span className="italic">Moses</span> authorization
          </>
        }
      >
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {pendingApprovals.slice(0, 3).map((item) => {
            const approvalTypeInfo = APPROVAL_TYPE_OPTIONS.find(
              (o) => o.id === item.approvalType
            );

            return (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-[22px] border border-black/[0.08] bg-white/[0.90] p-5 shadow-[0_12px_32px_-12px_rgba(11,18,32,0.12)] transition-all hover:bg-white hover:shadow-[0_16px_40px_-12px_rgba(11,18,32,0.18)]"
              >
                <div className="space-y-3">
                  {/* Top Metadata */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-sand px-2.5 py-0.5 font-mono text-[10px] font-semibold text-ink-2">
                      {approvalTypeInfo?.label || "Approval"}
                    </span>
                    <div className="flex items-center gap-1 font-mono text-[10.5px] text-ink-3">
                      <Clock className="h-3 w-3" />
                      <span>Due {item.dueDate}</span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="font-display text-[17px] font-normal leading-snug text-ink">
                    {item.title}
                  </h3>

                  {/* Entity link */}
                  <div className="flex items-center gap-1.5 text-[11.5px]">
                    <span className="text-ink-3">Entity:</span>
                    <Link
                      href={item.entityHref || "/work"}
                      className="font-mono font-medium text-champagne hover:underline inline-flex items-center gap-0.5"
                    >
                      <span>{item.entityLabel}</span>
                      <ExternalLink className="h-2.5 w-2.5" />
                    </Link>
                  </div>

                  {/* Description / Evidence */}
                  {item.description && (
                    <p className="text-[12px] leading-relaxed text-ink-2 line-clamp-2">
                      {item.description}
                    </p>
                  )}

                  {/* Agent Run / Requester info */}
                  <div className="flex items-center justify-between pt-1 border-t border-black/[0.04] text-[10.5px] font-mono text-ink-3">
                    <span className="truncate">By: {item.requestedBy || "Operations"}</span>
                    {item.agentRunId && (
                      <span className="flex items-center gap-1 text-emerald-800 bg-emerald-50 px-1.5 py-0.5 rounded">
                        <Bot className="h-2.5 w-2.5" />
                        <span>Agent Draft</span>
                      </span>
                    )}
                  </div>
                </div>

                {/* Approve & Reject Pill Buttons */}
                <div className="mt-5 pt-3 border-t border-black/[0.06] flex items-center gap-2">
                  <button
                    onClick={() => handleOpenPrompt(item, "approved")}
                    className="flex-1 flex items-center justify-center gap-1.5 rounded-full bg-ink px-4 py-2 text-[12px] font-semibold text-white shadow-sm hover:bg-ink-2 transition-all cursor-pointer"
                  >
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Approve</span>
                  </button>

                  <button
                    onClick={() => handleOpenPrompt(item, "rejected")}
                    className="flex-1 flex items-center justify-center gap-1.5 rounded-full border border-black/15 bg-sand/40 px-4 py-2 text-[12px] font-semibold text-ink-2 hover:bg-sand/80 hover:text-ink transition-all cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5 text-red-600" />
                    <span>Reject</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </GlassPanel>

      {/* Decision Prompt Reason Modal */}
      {activeModalItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => !isSubmitting && setActiveModalItem(null)}
            className="absolute inset-0 bg-[#0A1428]/45 backdrop-blur-[4px] animate-in fade-in-50"
          />

          <div className="relative z-10 w-full max-w-lg rounded-[24px] border border-white/80 bg-white/[0.95] p-6 shadow-[0_24px_60px_-16px_rgba(11,18,32,0.4)] backdrop-blur-2xl animate-in zoom-in-95">
            <div className="flex items-start justify-between border-b border-black/[0.06] pb-3">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-ink-3">
                  RECORDED EXECUTIVE DECISION
                </span>
                <h3 className="font-display text-xl text-ink">
                  {activeModalItem.decision === "approved" ? "Approve" : "Reject"} Item
                </h3>
              </div>
              <button
                onClick={() => setActiveModalItem(null)}
                disabled={isSubmitting}
                className="flex h-7 w-7 items-center justify-center rounded-full text-ink-3 hover:bg-sand/60 hover:text-ink transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-3">
              <div className="rounded-xl border border-black/[0.06] bg-sand/40 p-3">
                <p className="font-medium text-[13px] text-ink">
                  {activeModalItem.item.title}
                </p>
                <p className="font-mono text-[11px] text-ink-3 mt-1">
                  Entity: {activeModalItem.item.entityLabel}
                </p>
              </div>

              <form onSubmit={handleConfirmDecision} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="font-sans text-[12px] font-medium text-ink">
                    Reason / Justification Note (written to audit_events):
                  </label>
                  <textarea
                    rows={3}
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    required
                    placeholder="Provide short substantive rationale for this sovereign approval..."
                    className="w-full rounded-xl border border-black/15 bg-white p-3 text-[13px] text-ink outline-none focus:border-champagne"
                  />
                </div>

                {submitError && (
                  <div className="flex items-center gap-2 text-[12px] text-red-600">
                    <ShieldAlert className="h-4 w-4 shrink-0" />
                    <span>{submitError}</span>
                  </div>
                )}

                <div className="flex items-center justify-end gap-2 pt-2 border-t border-black/[0.06]">
                  <button
                    type="button"
                    onClick={() => setActiveModalItem(null)}
                    disabled={isSubmitting}
                    className="rounded-full border border-black/10 px-4 py-2 text-[12px] font-medium text-ink-2 hover:bg-sand/60 transition-all cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={cn(
                      "flex items-center gap-1.5 rounded-full px-5 py-2 text-[12px] font-semibold text-white shadow-sm transition-all cursor-pointer",
                      activeModalItem.decision === "approved"
                        ? "bg-ink hover:bg-ink-2"
                        : "bg-red-700 hover:bg-red-800"
                    )}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        <span>Recording...</span>
                      </>
                    ) : (
                      <span>
                        Confirm {activeModalItem.decision === "approved" ? "Approval" : "Rejection"}
                      </span>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
