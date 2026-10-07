"use client";

import * as React from "react";
import Link from "next/link";
import { UserCheck, Calendar, ArrowUpRight, CheckCircle2, ShieldAlert } from "lucide-react";
import { PillButton } from "@/components/ui/PillButton";
import { RightsStateChip } from "@/components/ui/StatusChip";
import { requestRightsConfirmationAction } from "@/server/actions/portfolio";
import type { BrandDetailItem } from "@/types/portfolio";

export interface BrandSidebarPanelProps {
  brand: BrandDetailItem;
}

export function BrandSidebarPanel({ brand }: { brand: BrandDetailItem }) {
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [requested, setRequested] = React.useState(false);
  const [feedback, setFeedback] = React.useState<string | null>(null);

  const filledDots =
    brand.dataConfidence === "high" ? 3 : brand.dataConfidence === "medium" ? 2 : 1;

  const handleRequestConfirmation = async () => {
    setIsSubmitting(true);
    setFeedback(null);

    const formData = new FormData();
    formData.append("brandId", brand.id);
    formData.append("brandName", brand.name);
    formData.append("notes", `Requested rights confirmation from brand profile page for ${brand.name}`);

    try {
      const res = await requestRightsConfirmationAction(formData);
      if (res.success) {
        setRequested(true);
        setFeedback(res.message);
      } else {
        alert(res.message);
      }
    } catch {
      alert("Failed to submit confirmation request.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <aside className="sticky top-6 space-y-6">
      {/* Executive Oversight Glass Panel */}
      <div className="rounded-[24px] border border-white/70 bg-white/[0.85] p-6 shadow-[inset_0_0_0_1px_rgba(11,18,32,0.06),0_24px_60px_-24px_rgba(11,18,32,0.25)] backdrop-blur-[28px] space-y-5">
        <div>
          <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-3">
            PORTFOLIO GOVERNANCE
          </span>
          <h4 className="font-display text-xl font-normal text-ink mt-0.5">
            Executive Sovereignty
          </h4>
        </div>

        {/* Responsible Executive */}
        <div className="rounded-2xl border border-black/[0.06] bg-sand/30 p-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-white font-serif text-sm">
              {brand.responsibleProfile.fullName.charAt(0)}
            </div>
            <div>
              <p className="text-[13px] font-semibold text-ink leading-tight">
                {brand.responsibleProfile.fullName}
              </p>
              <span className="text-[11px] text-ink-3 uppercase font-mono tracking-wider">
                {brand.responsibleProfile.role} {"//"} Lead
              </span>
            </div>
          </div>
          <UserCheck className="h-4 w-4 text-emerald-700" />
        </div>

        {/* Data Confidence Indicator */}
        <div className="flex items-center justify-between border-t border-black/[0.06] pt-3 text-[12px]">
          <span className="text-ink-3">Data Confidence</span>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              {[1, 2, 3].map((dot) => (
                <span
                  key={dot}
                  className={`h-2 w-2 rounded-full ${
                    dot <= filledDots ? "bg-champagne shadow-[0_0_6px_#B08D57]" : "bg-black/15"
                  }`}
                />
              ))}
            </div>
            <span className="font-mono text-[11px] font-semibold uppercase text-ink">
              {brand.dataConfidence}
            </span>
          </div>
        </div>

        {/* Review Dates */}
        <div className="space-y-2 border-t border-black/[0.06] pt-3 text-[12px]">
          <div className="flex items-center justify-between">
            <span className="text-ink-3 flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-ink-3" /> Last Review
            </span>
            <span className="font-mono text-[11px] text-ink">
              {brand.lastReviewedAt ? (
                new Date(brand.lastReviewedAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })
              ) : (
                <span className="italic text-ink-3">Not recorded</span>
              )}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-ink-3 flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-champagne" /> Next Review
            </span>
            <span className="font-mono text-[11px] text-ink font-semibold">
              {brand.nextReviewAt ? (
                new Date(brand.nextReviewAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })
              ) : (
                <span className="italic text-ink-3">Not recorded</span>
              )}
            </span>
          </div>
        </div>

        {/* Action Button: Request Rights Confirmation */}
        <div className="border-t border-black/[0.06] pt-4">
          {requested ? (
            <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-3 text-center space-y-1">
              <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-emerald-800">
                <CheckCircle2 className="h-4 w-4" />
                <span>Confirmation Requested</span>
              </div>
              <p className="text-[11px] text-emerald-700 font-mono">
                Work item created for Moses
              </p>
            </div>
          ) : (
            <PillButton
              variant="solid"
              size="lg"
              className="w-full justify-center"
              isLoading={isSubmitting}
              onClick={handleRequestConfirmation}
              leftIcon={<ShieldAlert className="h-4 w-4 text-champagne" />}
            >
              Request rights confirmation
            </PillButton>
          )}

          {feedback && !requested && (
            <p className="text-[11px] text-[#C2410C] mt-2 text-center">{feedback}</p>
          )}
        </div>
      </div>

      {/* Open Commercial Opportunities Panel */}
      <div className="rounded-[24px] border border-white/70 bg-white/[0.85] p-6 shadow-[inset_0_0_0_1px_rgba(11,18,32,0.06),0_24px_60px_-24px_rgba(11,18,32,0.25)] backdrop-blur-[28px] space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-3">
              PIPELINE ACTIVITY
            </span>
            <h4 className="font-display text-xl font-normal text-ink mt-0.5">
              Open Opportunities
            </h4>
          </div>
          <span className="font-mono text-xs text-ink-3">
            {brand.opportunities.length} Active
          </span>
        </div>

        {brand.opportunities.length === 0 ? (
          <p className="text-xs italic text-ink-3 py-4 text-center">
            No active licensing discussions currently open.
          </p>
        ) : (
          <div className="divide-y divide-black/[0.06]">
            {brand.opportunities.map((opp) => (
              <Link
                key={opp.id}
                href={`/deals?id=${opp.id}`}
                className="group flex flex-col gap-2 py-3.5 transition-colors hover:bg-black/[0.02] rounded-xl px-2 select-none"
              >
                <div className="flex items-start justify-between">
                  <span className="font-medium text-[13.5px] text-ink group-hover:text-champagne transition-colors">
                    {opp.partnerName}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-ink-3 group-hover:text-ink transition-colors" />
                </div>

                <div className="flex items-center justify-between text-[11px] text-ink-3">
                  <span>{opp.type}</span>
                  <span className="font-mono uppercase text-[10px] bg-sand/60 px-1.5 py-0.5 rounded text-ink-2">
                    {opp.stage}
                  </span>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <RightsStateChip state={opp.rightsState} />
                  {opp.probabilityBand && (
                    <span className="font-mono text-[11px] text-ink font-semibold">
                      Prob: {opp.probabilityBand}
                    </span>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}

        <div className="border-t border-black/[0.06] pt-3 text-center">
          <Link
            href="/deals"
            className="inline-flex items-center gap-1 font-mono text-[11px] text-ink-3 hover:text-ink transition-colors"
          >
            <span>View all active opportunities</span>
            <ArrowUpRight className="h-3 w-3" />
          </Link>
        </div>
      </div>
    </aside>
  );
}
