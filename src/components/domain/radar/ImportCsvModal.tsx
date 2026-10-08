"use client";

import * as React from "react";
import { X, CheckCircle2, AlertTriangle } from "lucide-react";
import { PillButton } from "@/components/ui/PillButton";
import { importCandidatesCsvAction } from "@/server/actions/discovery";
import type { SourceLane } from "@/types/discovery";

interface ImportCsvModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SAMPLE_CSV = `Mark Name, Category, Jurisdiction, Source URL, Notes
Pan American World Airways, Luxury Travel & Aviation Heritage, US, https://tsdr.uspto.gov/#caseNumber=71223344, World-renowned blue ball logo; massive nostalgia luggage potential.
Eastern Air Lines Heritage, Hospitality & Aviation Capsule, US, https://tsdr.uspto.gov/#caseNumber=71889911, Regional transport mark unencumbered by operating carrier.
Circuit City Electronics, Consumer Tech & Gaming Direct, US, https://www.pacer.uscourts.gov, Debtors liquidated retail stores; digital brand licensing available.`;

export function ImportCsvModal({ isOpen, onClose }: ImportCsvModalProps) {
  const [lane, setLane] = React.useState<SourceLane>("trademark_event");
  const [csvContent, setCsvContent] = React.useState("");
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [feedback, setFeedback] = React.useState<{ text: string; isError?: boolean } | null>(null);

  if (!isOpen) return null;

  const handleImport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!csvContent.trim()) {
      setFeedback({ text: "Please enter or paste CSV records.", isError: true });
      return;
    }

    setIsSubmitting(true);
    setFeedback(null);
    const formData = new FormData();
    formData.append("lane", lane);
    formData.append("csvContent", csvContent);

    try {
      const res = await importCandidatesCsvAction(formData);
      setIsSubmitting(false);
      if (res.success) {
        setFeedback({ text: res.message });
        setCsvContent("");
        setTimeout(() => {
          onClose();
        }, 1200);
      } else {
        setFeedback({ text: res.message, isError: true });
      }
    } catch {
      setIsSubmitting(false);
      setFeedback({ text: "Failed to process CSV import.", isError: true });
    }
  };

  const handleLoadSample = () => {
    setCsvContent(SAMPLE_CSV);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-ink/30 backdrop-blur-[2px] animate-in fade-in"
        onClick={onClose}
      />

      {/* Glass Modal Box */}
      <div className="relative z-10 w-full max-w-xl rounded-[28px] border border-white/80 bg-white/[0.95] p-6 shadow-2xl backdrop-blur-2xl animate-in zoom-in-95 space-y-5">
        <div className="flex items-start justify-between border-b border-black/[0.06] pb-3">
          <div>
            <p className="text-[11px] uppercase font-semibold tracking-wider text-ink-3">
              HUMAN-REVIEWED INTAKE // RULE 8
            </p>
            <h3 className="font-display text-2xl font-normal text-ink">
              Import Verified Candidate Records
            </h3>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-1.5 text-ink-3 hover:bg-black/5 hover:text-ink cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleImport} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-[12px] font-medium text-ink">Target Pipeline Lane</label>
            <select
              value={lane}
              onChange={(e) => setLane(e.target.value as SourceLane)}
              className="h-10 w-full rounded-[14px] border border-black/10 bg-sand/30 px-3 text-[13px] text-ink outline-none focus:border-champagne"
            >
              <option value="trademark_event">Trademark Event (USPTO / TSDR / Gazette)</option>
              <option value="bankruptcy">Bankruptcy (PACER / Court Docket)</option>
              <option value="patent_event">Patent Event (Expired Technology)</option>
              <option value="asset_lead">Asset or Portfolio Lead (Auction Intake)</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-[12px] font-medium text-ink">CSV Content (Comma-Separated)</label>
              <button
                type="button"
                onClick={handleLoadSample}
                className="text-[11px] font-semibold text-champagne hover:underline cursor-pointer"
              >
                Insert Sample Records
              </button>
            </div>
            <textarea
              rows={6}
              required
              placeholder="Mark Name, Category, Jurisdiction, Source URL, Notes..."
              value={csvContent}
              onChange={(e) => setCsvContent(e.target.value)}
              className="w-full font-mono text-[12px] rounded-[14px] border border-black/10 bg-sand/20 p-3 text-ink outline-none focus:border-champagne"
            />
            <p className="text-[11px] text-ink-3">
              Format: <code>Mark Name, Category, Jurisdiction, Source URL, Notes</code>
            </p>
          </div>

          {feedback && (
            <div
              className={`rounded-xl p-3 text-[12.5px] flex items-center gap-2 ${
                feedback.isError
                  ? "bg-red-500/10 text-red-800 border border-red-500/20"
                  : "bg-emerald-500/10 text-emerald-800 border border-emerald-500/20"
              }`}
            >
              {feedback.isError ? (
                <AlertTriangle className="h-4 w-4 shrink-0" />
              ) : (
                <CheckCircle2 className="h-4 w-4 shrink-0" />
              )}
              <span>{feedback.text}</span>
            </div>
          )}

          <div className="flex justify-end gap-2 pt-2 border-t border-black/[0.06]">
            <PillButton
              type="button"
              variant="glass"
              size="md"
              onClick={onClose}
            >
              Cancel
            </PillButton>
            <PillButton
              type="submit"
              variant="solid"
              size="md"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Importing..." : "Process Batch Import"}
            </PillButton>
          </div>
        </form>
      </div>
    </div>
  );
}
