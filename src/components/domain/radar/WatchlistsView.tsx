"use client";

import * as React from "react";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { PillButton } from "@/components/ui/PillButton";
import { Plus, Bell, Calendar, User, X } from "lucide-react";
import type { WatchlistItem } from "@/types/discovery";
import { createWatchlistAction } from "@/server/actions/discovery";

interface WatchlistsViewProps {
  watchlists: WatchlistItem[];
}

export function WatchlistsView({ watchlists }: WatchlistsViewProps) {
  const [isDialogOpen, setIsDialogOpen] = React.useState(false);
  const [name, setName] = React.useState("");
  const [source, setSource] = React.useState("");
  const [criteria, setCriteria] = React.useState("");
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [feedback, setFeedback] = React.useState<{ type: "success" | "error"; text: string } | null>(
    null
  );

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !source.trim() || !criteria.trim()) {
      setFeedback({ type: "error", text: "Please complete all required fields." });
      return;
    }

    setIsSubmitting(true);
    setFeedback(null);
    const formData = new FormData();
    formData.append("name", name);
    formData.append("source", source);
    formData.append("criteria", criteria);

    const res = await createWatchlistAction(formData);
    setIsSubmitting(false);
    if (res.success) {
      setFeedback({ type: "success", text: res.message });
      setName("");
      setSource("");
      setCriteria("");
      setIsDialogOpen(false);
    } else {
      setFeedback({ type: "error", text: res.message });
    }
  };

  return (
    <div className="space-y-6">
      <GlassPanel
        variant="strong"
        eyebrow="TARGETING CRITERIA // AUTONOMOUS MONITORING"
        title={
          <>
            Active brand acquisition watchlists and <span className="italic">alert feeds</span>
          </>
        }
        headerAction={
          <PillButton
            variant="solid"
            size="md"
            onClick={() => setIsDialogOpen(true)}
            leftIcon={<Plus className="h-4 w-4" />}
          >
            Create Watchlist
          </PillButton>
        }
      >
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {watchlists.map((wl) => (
            <div
              key={wl.id}
              className="flex flex-col justify-between rounded-[22px] border border-black/[0.06] bg-white/75 p-5 shadow-sm hover:shadow-md transition-all duration-200"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-champagne/15 text-[#8C6B38]">
                    <Bell className="h-3.5 w-3.5" />
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-ink-3">
                    {wl.itemCount} Matched Marks
                  </span>
                </div>

                <div className="space-y-1">
                  <h4 className="font-display text-[20px] font-normal leading-snug text-ink">
                    {wl.name}
                  </h4>
                  <p className="font-sans text-[12px] text-ink-3">
                    Source: {wl.source}
                  </p>
                </div>

                {/* Criteria Spec Box */}
                <div className="rounded-xl border border-black/[0.04] bg-sand/30 p-3 space-y-1">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-ink-3 block">
                    Alert Criteria
                  </span>
                  <div className="font-mono text-[11px] text-ink-2 break-words">
                    {typeof wl.criteria === "object"
                      ? JSON.stringify(wl.criteria, null, 1).replace(/[{}]/g, "").trim()
                      : String(wl.criteria)}
                  </div>
                </div>
              </div>

              {/* Bottom Meta */}
              <div className="border-t border-black/[0.06] pt-3 mt-4 flex items-center justify-between text-[11px] font-mono text-ink-3">
                <div className="flex items-center gap-1">
                  <User className="h-3 w-3" />
                  <span>{wl.owner}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  <span>Next: {new Date(wl.nextReviewAt).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </GlassPanel>

      {/* Create Watchlist Modal */}
      {isDialogOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-ink/30 backdrop-blur-[2px] animate-in fade-in"
            onClick={() => setIsDialogOpen(false)}
          />

          <div className="relative z-10 w-full max-w-lg rounded-[28px] border border-white/80 bg-white/[0.95] p-6 shadow-2xl backdrop-blur-2xl animate-in zoom-in-95 space-y-5">
            <div className="flex items-start justify-between border-b border-black/[0.06] pb-3">
              <div>
                <p className="text-[11px] uppercase font-semibold tracking-wider text-ink-3">
                  NEW ACQUISITION TARGET
                </p>
                <h3 className="font-display text-2xl font-normal text-ink">
                  Create Automated Watchlist
                </h3>
              </div>
              <button
                onClick={() => setIsDialogOpen(false)}
                className="rounded-full p-1.5 text-ink-3 hover:bg-black/5 hover:text-ink cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCreate} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[12px] font-medium text-ink">Watchlist Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Bankrupt European Luxury Marks"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="h-10 w-full rounded-[14px] border border-black/10 bg-sand/30 px-3 text-[13px] text-ink outline-none focus:border-champagne"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[12px] font-medium text-ink">Source Feed</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. EUIPO Bulletin & UK IPO Gazettes"
                  value={source}
                  onChange={(e) => setSource(e.target.value)}
                  className="h-10 w-full rounded-[14px] border border-black/10 bg-sand/30 px-3 text-[13px] text-ink outline-none focus:border-champagne"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[12px] font-medium text-ink">Matching Criteria (Zod Validated)</label>
                <textarea
                  rows={3}
                  required
                  placeholder="e.g. Status: cancelled; Classes: [18, 25]; Minimum historical sales: $25M"
                  value={criteria}
                  onChange={(e) => setCriteria(e.target.value)}
                  className="w-full rounded-[14px] border border-black/10 bg-sand/30 p-3 text-[13px] text-ink outline-none focus:border-champagne"
                />
              </div>

              {feedback && (
                <p className="text-[12px] text-red-600">{feedback.text}</p>
              )}

              <div className="flex justify-end gap-2 pt-2 border-t border-black/[0.06]">
                <PillButton
                  type="button"
                  variant="glass"
                  size="md"
                  onClick={() => setIsDialogOpen(false)}
                >
                  Cancel
                </PillButton>
                <PillButton
                  type="submit"
                  variant="solid"
                  size="md"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Creating..." : "Save Watchlist"}
                </PillButton>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
