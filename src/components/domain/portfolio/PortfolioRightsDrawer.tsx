"use client";

import * as React from "react";
import { X, ExternalLink, ShieldCheck, Lock, CheckCircle2 } from "lucide-react";
import { PillButton } from "@/components/ui/PillButton";
import { BrandRightsChip } from "@/components/ui/StatusChip";
import { updateBrandRightsStateAction } from "@/server/actions/portfolio";
import type { MatrixCellItem } from "@/types/portfolio";

export interface PortfolioRightsDrawerProps {
  cell: MatrixCellItem | null;
  brandSlug?: string;
  userRole?: "owner" | "executive" | "operator";
  onClose: () => void;
}

export function PortfolioRightsDrawer(props: PortfolioRightsDrawerProps) {
  if (!props.cell) return null;
  return <PortfolioRightsDrawerContent key={props.cell.id} {...props} cell={props.cell} />;
}

function PortfolioRightsDrawerContent({
  cell,
  brandSlug,
  userRole = "owner",
  onClose,
}: PortfolioRightsDrawerProps & { cell: MatrixCellItem }) {
  const [selectedState, setSelectedState] = React.useState<string>(cell.state);
  const [reason, setReason] = React.useState("");
  const [isLoading, setIsLoading] = React.useState(false);
  const [feedback, setFeedback] = React.useState<{ type: "success" | "error"; text: string } | null>(
    null
  );

  const isOperator = userRole === "operator";

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reason.trim() || reason.trim().length < 5) {
      setFeedback({
        type: "error",
        text: "A substantive legal reason is required (minimum 5 characters).",
      });
      return;
    }

    setIsLoading(true);
    setFeedback(null);

    const formData = new FormData();
    formData.append("rightsId", cell.id);
    if (brandSlug) formData.append("brandSlug", brandSlug);
    formData.append("currentState", cell.state);
    formData.append("newState", selectedState);
    formData.append("reason", reason);

    try {
      const res = await updateBrandRightsStateAction(formData);
      if (res.success) {
        setFeedback({ type: "success", text: res.message });
        setTimeout(() => {
          onClose();
        }, 1200);
      } else {
        setFeedback({ type: "error", text: res.message });
      }
    } catch {
      setFeedback({ type: "error", text: "Execution error occurred." });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Frosted Glass Backdrop */}
      <div
        className="fixed inset-0 bg-[#0A1428]/60 backdrop-blur-md transition-opacity animate-in fade-in-0 duration-200"
        onClick={onClose}
      />

      {/* Right Drawer Glass Panel */}
      <div className="relative z-10 flex h-full w-full max-w-lg flex-col justify-between border-l border-white/70 bg-white/[0.92] p-6 sm:p-8 shadow-[-20px_0_50px_rgba(11,18,32,0.3)] backdrop-blur-[32px] animate-in slide-in-from-right duration-250">
        <div className="space-y-6 overflow-y-auto pr-1">
          {/* Header */}
          <div className="flex items-start justify-between border-b border-black/[0.06] pb-4">
            <div>
              <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-3">
                RIGHTS DOSSIER // {cell.category}
              </p>
              <h3 className="font-display text-2xl font-normal text-ink mt-0.5">
                {cell.brandName}
              </h3>
            </div>
            <button
              onClick={onClose}
              aria-label="Close drawer"
              className="rounded-full p-2 text-ink-3 hover:bg-black/5 hover:text-ink transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Current State & Territory Specs */}
          <div className="space-y-4 rounded-2xl border border-black/[0.06] bg-sand/30 p-4">
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-medium text-ink-3">Current Clearance</span>
              <BrandRightsChip state={cell.state} />
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2 text-[12px]">
              <div>
                <span className="text-ink-3 block text-[10px] uppercase font-semibold tracking-wider">
                  Territory
                </span>
                <span className="font-medium text-ink">{cell.territory}</span>
              </div>
              <div>
                <span className="text-ink-3 block text-[10px] uppercase font-semibold tracking-wider">
                  Channel
                </span>
                <span className="font-medium text-ink">{cell.channel}</span>
              </div>
            </div>

            <div className="border-t border-black/[0.06] pt-2 flex items-center justify-between text-[12px]">
              <span className="text-ink-3">Effective Date:</span>
              <span className="font-mono text-[11px] text-ink font-medium">
                {cell.effectiveDate || <span className="italic text-ink-3">Not recorded</span>}
              </span>
            </div>

            <div className="border-t border-black/[0.06] pt-2">
              <span className="text-ink-3 block text-[11px] mb-1">Source Verification:</span>
              {cell.sourceUrl ? (
                <a
                  href={cell.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] text-champagne hover:underline truncate max-w-full"
                >
                  <span className="truncate">{cell.sourceUrl}</span>
                  <ExternalLink className="h-3 w-3 shrink-0" />
                </a>
              ) : (
                <span className="font-sans text-[11px] italic text-[#C2410C]">
                  Not recorded (Missing verification URL)
                </span>
              )}
            </div>

            {cell.notes && (
              <div className="border-t border-black/[0.06] pt-2">
                <span className="text-ink-3 block text-[10px] uppercase font-semibold tracking-wider mb-1">
                  Counsel Notes
                </span>
                <p className="text-[12px] text-ink-2 leading-relaxed">{cell.notes}</p>
              </div>
            )}
          </div>

          {/* Feedback Banner */}
          {feedback && (
            <div
              className={`rounded-xl p-3 text-[12px] font-medium ${
                feedback.type === "success"
                  ? "bg-emerald-500/15 text-emerald-800 border border-emerald-500/20"
                  : "bg-red-500/15 text-red-800 border border-red-500/20"
              }`}
            >
              {feedback.text}
            </div>
          )}

          {/* Mutation Form: Owner / Executive Only */}
          {isOperator ? (
            <div className="rounded-2xl border border-black/[0.08] bg-white/70 p-4 text-center space-y-2">
              <div className="flex justify-center text-ink-3">
                <Lock className="h-5 w-5" />
              </div>
              <p className="text-[13px] font-medium text-ink">Read-Only Operator Mode</p>
              <p className="text-[11px] text-ink-3">
                Modifying legal title states requires an Owner or Executive sovereign credential.
              </p>
            </div>
          ) : (
            <form onSubmit={handleUpdate} className="space-y-4 pt-2">
              <div className="space-y-1">
                <label className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-3">
                  Authorized State Mutation
                </label>
                <select
                  value={selectedState}
                  onChange={(e) => setSelectedState(e.target.value)}
                  className="w-full rounded-[14px] border border-black/15 bg-white px-3 py-2.5 text-[13px] text-ink shadow-xs outline-none focus:ring-2 focus:ring-champagne"
                >
                  <option value="available_confirmed">Available Confirmed (Cleared for outreach)</option>
                  <option value="restricted">Restricted (Channel or territory covenant)</option>
                  <option value="committed">Committed (Active binding license)</option>
                  <option value="rights_need_confirmation">Rights Need Confirmation (Blocked)</option>
                </select>
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <label className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-3">
                    Substantive Legal Reason <span className="text-[#C2410C]">*</span>
                  </label>
                  <span className="font-mono text-[10px] text-ink-3">Zod Validated</span>
                </div>
                <textarea
                  rows={3}
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="State the evidence, registry TSDR filing, or partner agreement supporting this state mutation..."
                  className="w-full rounded-[14px] border border-black/15 bg-white p-3 text-[12.5px] text-ink shadow-xs outline-none focus:ring-2 focus:ring-champagne resize-none"
                  required
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className="inline-flex items-center gap-1 font-mono text-[10px] text-ink-3">
                  <ShieldCheck className="h-3 w-3 text-champagne" /> Writes to immutable audit log
                </span>
                <PillButton
                  variant="solid"
                  size="md"
                  type="submit"
                  isLoading={isLoading}
                  leftIcon={<CheckCircle2 className="h-3.5 w-3.5" />}
                >
                  Confirm Mutation
                </PillButton>
              </div>
            </form>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-black/[0.06] pt-4 text-center">
          <p className="font-mono text-[10px] text-ink-3">
            Ventured Brand IP OS // Rights Governance
          </p>
        </div>
      </div>
    </div>
  );
}
