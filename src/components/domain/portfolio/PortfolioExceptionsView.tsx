"use client";

import * as React from "react";
import Link from "next/link";
import { AlertTriangle, ExternalLink, ArrowUpRight, CheckCircle2, Plus } from "lucide-react";
import { PillButton } from "@/components/ui/PillButton";
import { BrandRightsChip } from "@/components/ui/StatusChip";
import { EmptyState } from "@/components/ui/EmptyState";
import { assignRightsExceptionAction } from "@/server/actions/portfolio";
import type { RightsExceptionItem } from "@/types/portfolio";

export interface PortfolioExceptionsViewProps {
  exceptions: RightsExceptionItem[];
}

export function PortfolioExceptionsView({ exceptions }: { exceptions: RightsExceptionItem[] }) {
  const [activeItem, setActiveItem] = React.useState<RightsExceptionItem | null>(null);
  const [actionText, setActionText] = React.useState("");
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [feedback, setFeedback] = React.useState<{ id: string; message: string } | null>(null);

  const handleAssignAction = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeItem || !actionText.trim()) return;

    setIsSubmitting(true);
    const formData = new FormData();
    formData.append("rightsId", activeItem.id);
    formData.append("brandName", activeItem.brandName);
    formData.append("category", activeItem.category);
    formData.append("actionText", actionText);

    try {
      const res = await assignRightsExceptionAction(formData);
      if (res.success) {
        setFeedback({ id: activeItem.id, message: res.message });
        setTimeout(() => {
          setActiveItem(null);
          setActionText("");
        }, 1200);
      } else {
        alert(res.message);
      }
    } catch {
      alert("Failed to assign action");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (exceptions.length === 0) {
    return (
      <div className="rounded-[24px] border border-white/70 bg-white/[0.80] p-8 backdrop-blur-xl">
        <EmptyState
          title="All Brand Rights Cleared"
          description="Every category and territory record has counsel-verified evidence and active TSDR registration links."
          icon={<CheckCircle2 className="h-6 w-6 text-emerald-600" />}
        />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-[12px] text-ink-3 px-1">
        <span>
          Showing <strong>{exceptions.length}</strong> categories encumbered by conflicting dockets or missing verification links.
        </span>
        <span className="font-mono text-[11px] text-[#C2410C]">Rights Gating Enforced</span>
      </div>

      <div className="divide-y divide-black/[0.06] rounded-[24px] border border-white/70 bg-white/[0.84] shadow-[inset_0_0_0_1px_rgba(11,18,32,0.06),0_24px_60px_-24px_rgba(11,18,32,0.25)] backdrop-blur-[28px] overflow-hidden">
        {exceptions.map((item) => {
          const isSelected = activeItem?.id === item.id;
          const isResolved = feedback?.id === item.id;

          return (
            <div
              key={item.id}
              className="p-5 transition-colors hover:bg-black/[0.015] space-y-3"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                {/* Brand & Category Info */}
                <div className="flex items-start gap-3">
                  <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#C2410C]/10 text-[#C2410C]">
                    <AlertTriangle className="h-4 w-4 stroke-[1.75]" />
                  </div>
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <Link
                        href={`/portfolio/${item.brandSlug}`}
                        className="font-display text-[19px] font-normal text-ink hover:text-champagne transition-colors inline-flex items-center gap-1"
                      >
                        <span>{item.brandName}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 opacity-50" />
                      </Link>
                      <span className="font-mono text-xs text-ink-3">•</span>
                      <span className="text-[13px] font-medium text-ink-2">
                        {item.category}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-[11px] text-ink-3">
                      <span>Territory: <strong className="text-ink">{item.territory}</strong></span>
                      <span>•</span>
                      <span>Channel: {item.channel}</span>
                      <span>•</span>
                      <span>Owner: <strong className="text-ink">{item.ownerName}</strong> ({item.ownerRole})</span>
                    </div>
                  </div>
                </div>

                {/* Right: State Chip & Action Button */}
                <div className="flex items-center gap-3 self-end sm:self-auto shrink-0">
                  <BrandRightsChip state={item.state} />

                  {!isSelected && !isResolved && (
                    <PillButton
                      variant="solid"
                      size="md"
                      onClick={() => {
                        setActiveItem(item);
                        setActionText(
                          `Review statutory assignment record and contact counsel for ${item.brandName} ${item.category}`
                        );
                      }}
                      leftIcon={<Plus className="h-3.5 w-3.5" />}
                    >
                      Assign next action
                    </PillButton>
                  )}

                  {isResolved && (
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-700 font-medium">
                      <CheckCircle2 className="h-4 w-4" /> Action Queued
                    </span>
                  )}
                </div>
              </div>

              {/* Source Link & Verification Status */}
              <div className="flex items-center justify-between border-t border-black/[0.04] pt-2.5 text-[11px]">
                <div className="flex items-center gap-2 text-ink-3">
                  <span>Source Evidence:</span>
                  {item.sourceUrl ? (
                    <a
                      href={item.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-champagne hover:underline truncate max-w-sm"
                    >
                      <span>{item.sourceUrl}</span>
                      <ExternalLink className="h-3 w-3 shrink-0" />
                    </a>
                  ) : (
                    <span className="italic text-[#C2410C]">
                      Not recorded — Missing statutory verification link
                    </span>
                  )}
                </div>

                <div className="font-mono text-[10px] text-ink-3">
                  Effective: {item.effectiveDate || "Not recorded"}
                </div>
              </div>

              {/* Assign Action Inline Form */}
              {isSelected && !isResolved && (
                <form
                  onSubmit={handleAssignAction}
                  className="mt-3 rounded-2xl border border-black/10 bg-sand/40 p-4 space-y-3 animate-in fade-in-0 duration-150"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-3">
                      Queue Remediation Task for {item.ownerName}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveItem(null)}
                      className="text-xs text-ink-3 hover:text-ink"
                    >
                      Cancel
                    </button>
                  </div>

                  <input
                    type="text"
                    value={actionText}
                    onChange={(e) => setActionText(e.target.value)}
                    placeholder="Specify the next legal diligence or counsel action..."
                    className="w-full rounded-[14px] border border-black/15 bg-white px-3 py-2 text-[12.5px] text-ink outline-none focus:ring-2 focus:ring-champagne"
                    required
                  />

                  <div className="flex justify-end gap-2 pt-1">
                    <PillButton
                      variant="glass"
                      size="md"
                      type="button"
                      onClick={() => setActiveItem(null)}
                    >
                      Dismiss
                    </PillButton>
                    <PillButton
                      variant="solid"
                      size="md"
                      type="submit"
                      isLoading={isSubmitting}
                      leftIcon={<CheckCircle2 className="h-3.5 w-3.5" />}
                    >
                      Assign Task
                    </PillButton>
                  </div>
                </form>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
