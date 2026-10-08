"use client";

import * as React from "react";
import {
  X,
  ExternalLink,
  Shield,
  FileText,
  Activity,
  Layers,
  CheckCircle2,
  AlertTriangle,
  Lock,
  Archive,
  Info,
  Check,
} from "lucide-react";
import { RightsStateChip } from "@/components/ui/StatusChip";
import { PillButton } from "@/components/ui/PillButton";
import { FACTOR_DEFINITIONS, type MarketCandidateItem } from "@/types/discovery";
import {
  createDiligenceProjectAction,
  archiveCandidateAction,
  toggleEvidenceVerificationAction,
} from "@/server/actions/discovery";
import { cn } from "@/lib/utils";

interface EvidenceFirstDrawerProps {
  candidate: MarketCandidateItem | null;
  onClose: () => void;
  userRole?: "owner" | "executive" | "operator";
}

type DrawerTab = "evidence" | "score" | "rights" | "activity";

export function EvidenceFirstDrawer({
  candidate,
  onClose,
  userRole = "owner",
}: EvidenceFirstDrawerProps) {
  if (!candidate) return null;

  return (
    <DrawerContent
      key={candidate.id}
      candidate={candidate}
      onClose={onClose}
      userRole={userRole}
    />
  );
}

function DrawerContent({
  candidate,
  onClose,
  userRole,
}: {
  candidate: MarketCandidateItem;
  onClose: () => void;
  userRole: "owner" | "executive" | "operator";
}) {
  const isOperator = userRole === "operator";
  const [activeTab, setActiveTab] = React.useState<DrawerTab>("evidence");
  const [isDiligenceOpen, setIsDiligenceOpen] = React.useState(false);
  const [diligenceScope, setDiligenceScope] = React.useState("");
  const [isArchiveOpen, setIsArchiveOpen] = React.useState(false);
  const [archiveReason, setArchiveReason] = React.useState("");
  const [showOutreachNotice, setShowOutreachNotice] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [feedback, setFeedback] = React.useState<{ type: "success" | "error"; text: string } | null>(
    null
  );

  // Close drawer on Escape
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const handleCreateDiligence = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!diligenceScope.trim()) {
      setFeedback({ type: "error", text: "Please enter the diligence scope and counsel instructions." });
      return;
    }

    setIsSubmitting(true);
    setFeedback(null);
    const formData = new FormData();
    formData.append("candidateId", candidate.id);
    formData.append("candidateName", candidate.canonicalName);
    formData.append("scope", diligenceScope);

    const res = await createDiligenceProjectAction(formData);
    setIsSubmitting(false);
    if (res.success) {
      setFeedback({ type: "success", text: res.message });
      setIsDiligenceOpen(false);
    } else {
      setFeedback({ type: "error", text: res.message });
    }
  };

  const handleArchive = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!archiveReason.trim() || archiveReason.trim().length < 5) {
      setFeedback({ type: "error", text: "Substantive archive reason is required (min 5 chars)." });
      return;
    }

    setIsSubmitting(true);
    setFeedback(null);
    const formData = new FormData();
    formData.append("candidateId", candidate.id);
    formData.append("reason", archiveReason);

    const res = await archiveCandidateAction(formData);
    setIsSubmitting(false);
    if (res.success) {
      setFeedback({ type: "success", text: res.message });
      setIsArchiveOpen(false);
    } else {
      setFeedback({ type: "error", text: res.message });
    }
  };

  const handleToggleEvidence = async (evId: string) => {
    await toggleEvidenceVerificationAction(candidate.id, evId);
  };

  // Ring circumference for 0-100 score
  const radius = 28;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset =
    circumference - (candidate.globalBrandPotential / 100) * circumference;

  const isCancelledMark =
    candidate.sourceLane === "trademark_event" ||
    candidate.sourceUrl.includes("cancelled") ||
    candidate.thesis.toLowerCase().includes("cancelled");

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-ink/30 backdrop-blur-[2px] animate-in fade-in duration-200"
        onClick={onClose}
      />

      {/* Wide Drawer Panel (max-w-2xl) */}
      <div className="relative z-10 flex h-full w-full max-w-2xl flex-col justify-between border-l border-white/70 bg-white/[0.94] p-6 sm:p-8 shadow-[-24px_0_60px_rgba(11,18,32,0.32)] backdrop-blur-[32px] animate-in slide-in-from-right duration-250">
        <div className="space-y-6 overflow-y-auto pr-1">
          {/* Header Bar */}
          <div className="flex items-start justify-between border-b border-black/[0.06] pb-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-3">
                  CANDIDATE DOSSIER // {candidate.category}
                </span>
                {candidate.deprioritized && (
                  <span className="rounded-full bg-[#C2410C]/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#C2410C]">
                    Deprioritized
                  </span>
                )}
              </div>
              <h2 className="font-display text-3xl font-normal text-ink">
                {candidate.canonicalName}
              </h2>
              {candidate.aliases.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                  <span className="text-[11px] text-ink-3">Aliases:</span>
                  {candidate.aliases.map((alias) => (
                    <span
                      key={alias}
                      className="rounded-full border border-black/[0.06] bg-sand/40 px-2 py-0.2 font-mono text-[11px] text-ink-2"
                    >
                      {alias}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={onClose}
              aria-label="Close candidate drawer"
              className="rounded-full p-2 text-ink-3 hover:bg-black/5 hover:text-ink transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Dual Score Header Panel (Side by Side) */}
          <div className="rounded-[20px] border border-black/[0.06] bg-sand/35 p-5 shadow-sm space-y-4">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              {/* Left Score: Global Brand Potential Ring */}
              <div className="flex items-center gap-4">
                <div className="relative flex h-18 w-18 items-center justify-center">
                  <svg className="h-full w-full -rotate-90" viewBox="0 0 68 68">
                    <circle
                      cx="34"
                      cy="34"
                      r={radius}
                      className="stroke-black/[0.08]"
                      strokeWidth="5"
                      fill="none"
                    />
                    <circle
                      cx="34"
                      cy="34"
                      r={radius}
                      className="stroke-champagne transition-all duration-700"
                      strokeWidth="5"
                      fill="none"
                      strokeDasharray={circumference}
                      strokeDashoffset={strokeDashoffset}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute flex flex-col items-center">
                    <span className="font-mono text-[17px] font-bold text-ink leading-none">
                      {candidate.globalBrandPotential.toFixed(1)}
                    </span>
                    <span className="text-[9px] uppercase tracking-wider text-ink-3">GBP</span>
                  </div>
                </div>

                <div className="space-y-0.5">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[11px] uppercase font-semibold tracking-wider text-ink-3">
                      Brand Potential Score
                    </span>
                    <span className="font-mono text-[10px] text-ink-3">
                      ({(candidate.scoreConfidence * 100).toFixed(0)}% conf.)
                    </span>
                  </div>
                  <p className="font-serif text-[15px] text-ink font-medium">
                    {candidate.thresholdLabel}
                  </p>
                  <p className="text-[11px] text-ink-3">
                    Weighted synthesis across 7 factor dimensions
                  </p>
                </div>
              </div>

              {/* Right Score: Rights Availability State */}
              <div className="border-t border-black/[0.06] pt-3 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0 shrink-0 space-y-1">
                <span className="text-[11px] uppercase font-semibold tracking-wider text-ink-3 block">
                  Rights Availability State
                </span>
                <div>
                  <RightsStateChip state={candidate.rightsState} />
                </div>
                <span className="text-[10px] text-ink-3 block max-w-[180px] leading-tight">
                  Distinct legal state; never merged into numeric score.
                </span>
              </div>
            </div>

            {/* Score Disclaimer Line (Rule 4) */}
            <div className="border-t border-black/[0.06] pt-3 flex items-start gap-2 text-[11px] text-ink-3">
              <Info className="h-3.5 w-3.5 text-champagne shrink-0 mt-0.5" />
              <span>
                <strong>Non-negotiable Rule:</strong> Global Brand Potential and Rights Availability are distinct.
                Even at a score of 85 or above, <em>a high score does not mean the asset is available</em>.
              </span>
            </div>

            {/* Quiet Disclaimers on Cancelled-Mark Candidates */}
            {isCancelledMark && (
              <div className="rounded-xl border border-amber-900/15 bg-amber-500/10 p-3 space-y-1 text-[11.5px] text-[#8C6B38]">
                <div className="flex items-center gap-1.5 font-semibold">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  <span>Statutory Registration Disclaimer</span>
                </div>
                <p className="leading-relaxed">
                  A cancelled trademark registration is not proof the brand, common-law rights, foreign registrations, or companion domain names are available.
                </p>
              </div>
            )}
          </div>

          {/* Tab Navigation */}
          <div className="flex border-b border-black/[0.06]">
            {[
              { id: "evidence", label: "Evidence", icon: FileText, count: candidate.evidenceSources.length },
              { id: "score", label: "Score Breakdown", icon: Layers },
              { id: "rights", label: "Rights & Encumbrances", icon: Shield },
              { id: "activity", label: "Activity", icon: Activity, count: candidate.activity.length },
            ].map((tab) => {
              const active = activeTab === tab.id;
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as DrawerTab)}
                  className={cn(
                    "flex items-center gap-2 border-b-2 px-4 py-2.5 text-[13px] font-medium transition-colors cursor-pointer",
                    active
                      ? "border-ink text-ink font-semibold"
                      : "border-transparent text-ink-3 hover:text-ink"
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{tab.label}</span>
                  {typeof tab.count === "number" && (
                    <span className="rounded-full bg-sand px-1.5 py-0.2 font-mono text-[10px] text-ink-3">
                      {tab.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Feedback Banner */}
          {feedback && (
            <div
              className={cn(
                "rounded-xl p-3 text-[12.5px] flex items-center gap-2",
                feedback.type === "success"
                  ? "bg-emerald-500/10 text-emerald-800 border border-emerald-500/20"
                  : "bg-red-500/10 text-red-800 border border-red-500/20"
              )}
            >
              {feedback.type === "success" ? (
                <CheckCircle2 className="h-4 w-4 shrink-0" />
              ) : (
                <AlertTriangle className="h-4 w-4 shrink-0" />
              )}
              <span>{feedback.text}</span>
            </div>
          )}

          {/* TAB 1: Evidence */}
          {activeTab === "evidence" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-semibold uppercase tracking-wider text-ink-3">
                  Verified Source Documents & Filings
                </span>
                <span className="text-[11px] text-ink-3">
                  All automated signals require recorded verification
                </span>
              </div>

              <div className="space-y-3">
                {candidate.evidenceSources.map((ev) => (
                  <div
                    key={ev.id}
                    className="flex flex-col gap-2 rounded-2xl border border-black/[0.06] bg-white/70 p-4 shadow-sm transition-all sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="rounded-full bg-sand/60 px-2 py-0.2 font-mono text-[10px] uppercase font-semibold text-ink-3">
                          {ev.lane}
                        </span>
                        <p className="text-[13px] font-semibold text-ink truncate">
                          {ev.title}
                        </p>
                      </div>
                      <div className="flex items-center gap-3 text-[11px] text-ink-3 font-mono">
                        <span>Retrieved: {new Date(ev.retrievedAt).toLocaleDateString()}</span>
                        <span>•</span>
                        <a
                          href={ev.sourceUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-champagne hover:underline"
                        >
                          <span>Official Registry Record</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    </div>

                    <button
                      onClick={() => handleToggleEvidence(ev.id)}
                      className={cn(
                        "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-medium transition-all shrink-0 cursor-pointer",
                        ev.verified
                          ? "bg-emerald-600 text-white shadow-sm"
                          : "border border-black/[0.08] bg-sand/40 text-ink-2 hover:bg-sand"
                      )}
                    >
                      <Check className="h-3 w-3" />
                      <span>{ev.verified ? "Verified by Counsel" : "Mark Verified"}</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: Score Breakdown (7 Dimensions) */}
          {activeTab === "score" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-semibold uppercase tracking-wider text-ink-3">
                  Seven Weighted Factor Dimensions (Sum: 100%)
                </span>
                <span className="font-mono text-[11px] text-ink-3">
                  Total GBP: {candidate.globalBrandPotential.toFixed(1)} / 100
                </span>
              </div>

              <div className="space-y-3.5">
                {FACTOR_DEFINITIONS.map((def) => {
                  const factor = candidate.factors[def.dimension] || {
                    score: 0,
                    weightedScore: 0,
                    note: "Missing evidence",
                    isMissingEvidence: true,
                  };

                  return (
                    <div
                      key={def.dimension}
                      className={cn(
                        "rounded-2xl border p-4 transition-all",
                        factor.isMissingEvidence
                          ? "border-amber-900/15 bg-amber-500/5"
                          : "border-black/[0.06] bg-white/70 shadow-sm"
                      )}
                    >
                      <div className="flex items-center justify-between text-[13px] mb-1.5">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-ink">{def.label}</span>
                          <span className="rounded-full bg-sand px-2 py-0.2 font-mono text-[10px] text-ink-3">
                            Weight: {def.weight}%
                          </span>
                        </div>
                        <div className="flex items-center gap-2 font-mono text-[13px]">
                          <span className="font-semibold text-ink">{factor.score}</span>
                          <span className="text-ink-3 text-[11px]">
                            (+{factor.weightedScore.toFixed(1)} pts)
                          </span>
                        </div>
                      </div>

                      {/* Bar indicator */}
                      <div className="h-2 w-full rounded-full bg-black/[0.06] overflow-hidden mb-2">
                        {factor.isMissingEvidence ? (
                          <div className="h-full w-full bg-[repeating-linear-gradient(45deg,rgba(194,65,12,0.15),rgba(194,65,12,0.15)_6px,transparent_6px,transparent_12px)]" />
                        ) : (
                          <div
                            className="h-full rounded-full bg-champagne transition-all"
                            style={{ width: `${factor.score}%` }}
                          />
                        )}
                      </div>

                      {/* Note and evidence link */}
                      <div className="flex items-center justify-between text-[11px]">
                        <p className="text-ink-2 truncate max-w-sm">
                          {factor.note || (factor.isMissingEvidence ? "Missing evidence: score counts as 0." : "")}
                        </p>
                        {factor.evidenceUrl && (
                          <a
                            href={factor.evidenceUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 font-mono text-champagne hover:underline shrink-0"
                          >
                            <span>Evidence Link</span>
                            <ExternalLink className="h-2.5 w-2.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 3: Rights and Encumbrances */}
          {activeTab === "rights" && (
            <div className="space-y-4">
              <div className="space-y-2 rounded-2xl border border-black/[0.06] bg-sand/30 p-4">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-3 block">
                  Current Encumbrance Status
                </span>
                <div className="flex items-center gap-2">
                  <RightsStateChip state={candidate.rightsState} />
                  <span className="text-[12px] text-ink-2">
                    {candidate.rightsState === "cleared_for_authorized_outreach"
                      ? "Title verified free-and-clear. Authorized for partner proposals."
                      : "Title blocked from commercial outreach pending investigation."}
                  </span>
                </div>
              </div>

              {candidate.blockedReason && (
                <div className="rounded-2xl border border-[#C2410C]/20 bg-[#C2410C]/5 p-4 space-y-1">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#C2410C] block">
                    Recorded Title Blocker
                  </span>
                  <p className="text-[13px] text-ink leading-relaxed">
                    {candidate.blockedReason}
                  </p>
                </div>
              )}

              <div className="space-y-2 text-[12.5px] text-ink-2 leading-relaxed">
                <p>
                  <strong>Owner / Debtor Entity:</strong> {candidate.owner}
                </p>
                <p>
                  <strong>Jurisdiction:</strong> {candidate.jurisdiction}
                </p>
                <p>
                  <strong>Thesis Summary:</strong> {candidate.thesis}
                </p>
              </div>

              {/* Outreach gate reminder */}
              <div className="rounded-xl border border-black/[0.06] bg-white/70 p-3.5 flex items-start gap-2.5">
                <Lock className="h-4 w-4 text-ink-3 shrink-0 mt-0.5" />
                <div className="text-[12px] text-ink-3 space-y-1">
                  <p className="font-semibold text-ink">Commercial Outreach Gating Enforcement</p>
                  <p>
                    Per Rule 3, no outreach button is provided. A deal cannot move to proposal or outreach
                    until its rights state has been formally cleared by Moses as{" "}
                    <code className="text-[11px] font-mono text-ink">cleared_for_authorized_outreach</code>.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: Activity Log */}
          {activeTab === "activity" && (
            <div className="space-y-3">
              <span className="text-[12px] font-semibold uppercase tracking-wider text-ink-3 block">
                Audit & Pipeline History
              </span>

              <div className="relative pl-6 space-y-4 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-px before:bg-black/[0.08]">
                {candidate.activity.map((act) => (
                  <div key={act.id} className="relative space-y-1">
                    <span className="absolute -left-6 top-1 h-2 w-2 rounded-full bg-champagne" />
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-semibold text-ink">{act.actor}</span>
                      <span className="font-mono text-ink-3">
                        {new Date(act.timestamp).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-[12.5px] text-ink-2">{act.action}</p>
                    {act.note && <p className="text-[11.5px] italic text-ink-3">{act.note}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Outreach Notice Warning Modal/Banner */}
          {showOutreachNotice && (
            <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-4 space-y-2 animate-in fade-in">
              <div className="flex items-center gap-2 text-red-900 font-semibold text-[13px]">
                <Lock className="h-4 w-4 shrink-0 text-red-700" />
                <span>Outreach Locked: Rights Gating In Effect</span>
              </div>
              <p className="text-[12px] text-red-950/80 leading-relaxed">
                Candidate <strong>{candidate.canonicalName}</strong> is currently in state{" "}
                <code className="font-mono">{candidate.rightsState}</code>.
                Per Rule 3, candidates cannot be contacted or targeted for commercial licensing until a human
                approval event records rights state as <code>cleared_for_authorized_outreach</code>.
              </p>
              <button
                onClick={() => setShowOutreachNotice(false)}
                className="text-[11px] font-semibold text-red-900 underline cursor-pointer"
              >
                Dismiss notice
              </button>
            </div>
          )}

          {/* Create Diligence Project Form */}
          {isDiligenceOpen && (
            <form onSubmit={handleCreateDiligence} className="rounded-2xl border border-black/[0.08] bg-sand/40 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-semibold uppercase tracking-wider text-ink">
                  Initialize Title Diligence Investigation
                </span>
                <button
                  type="button"
                  onClick={() => setIsDiligenceOpen(false)}
                  className="text-xs text-ink-3 hover:text-ink"
                >
                  Cancel
                </button>
              </div>
              <p className="text-[11.5px] text-ink-3">
                This will create a formal Work & Approvals task and transition candidate rights state to{" "}
                <strong>diligence_in_progress</strong>.
              </p>
              <textarea
                value={diligenceScope}
                onChange={(e) => setDiligenceScope(e.target.value)}
                rows={3}
                placeholder="Specify diligence scope (e.g. 'Order complete USPTO TSDR title chain, check Delaware bankruptcy trustee docket #412 for residual security interests')..."
                className="w-full rounded-xl border border-black/10 bg-white p-3 text-[12.5px] text-ink outline-none focus:border-champagne"
              />
              <div className="flex justify-end gap-2">
                <PillButton
                  type="submit"
                  variant="solid"
                  size="md"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Creating..." : "Confirm & Launch Diligence"}
                </PillButton>
              </div>
            </form>
          )}

          {/* Archive with Reason Form */}
          {isArchiveOpen && (
            <form onSubmit={handleArchive} className="rounded-2xl border border-black/[0.08] bg-sand/40 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-semibold uppercase tracking-wider text-ink">
                  Archive Candidate With Reason
                </span>
                <button
                  type="button"
                  onClick={() => setIsArchiveOpen(false)}
                  className="text-xs text-ink-3 hover:text-ink"
                >
                  Cancel
                </button>
              </div>
              <textarea
                value={archiveReason}
                onChange={(e) => setArchiveReason(e.target.value)}
                rows={2}
                placeholder="Reason for archiving (e.g. 'Mark acquired by competitor with ongoing commercial use in Class 25')..."
                className="w-full rounded-xl border border-black/10 bg-white p-3 text-[12.5px] text-ink outline-none focus:border-champagne"
              />
              <div className="flex justify-end gap-2">
                <PillButton
                  type="submit"
                  variant="solid"
                  size="md"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Archiving..." : "Confirm Archive"}
                </PillButton>
              </div>
            </form>
          )}
        </div>

        {/* Footer Actions */}
        <div className="border-t border-black/[0.06] pt-4 mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <PillButton
              variant="solid"
              size="md"
              disabled={isOperator}
              title={isOperator ? "Read-only: Operators cannot initiate diligence projects per Rule 2" : undefined}
              onClick={() => {
                setIsDiligenceOpen(true);
                setIsArchiveOpen(false);
              }}
            >
              Create diligence project
            </PillButton>

            <PillButton
              variant="glass"
              size="md"
              onClick={() => {
                setIsArchiveOpen(true);
                setIsDiligenceOpen(false);
              }}
              leftIcon={<Archive className="h-3.5 w-3.5 text-ink-3" />}
            >
              Archive with reason
            </PillButton>
          </div>

          {/* Disabled Outreach Gating Button (Triggers Explanatory Notice) */}
          <button
            onClick={() => setShowOutreachNotice(true)}
            title="Disabled per Rule 3: Mark is not cleared for authorized outreach"
            className="flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[12px] font-medium text-ink-3/70 bg-black/[0.04] border border-black/[0.06] hover:bg-black/[0.08] transition-colors cursor-not-allowed select-none"
          >
            <Lock className="h-3 w-3" />
            <span>Outreach locked</span>
          </button>
        </div>
      </div>
    </div>
  );
}
