"use client";

import * as React from "react";
import { AlertTriangle, Power, ShieldAlert, X, Loader2 } from "lucide-react";
import { toggleAgentKillSwitchAction } from "@/server/actions/agents";

interface KillSwitchModalProps {
  agentId: string;
  agentName: string;
  currentKillSwitch: boolean;
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (newKillSwitch: boolean) => void;
}

export function KillSwitchModal({
  agentId,
  agentName,
  currentKillSwitch,
  isOpen,
  onClose,
  onSuccess,
}: KillSwitchModalProps) {
  const [reason, setReason] = React.useState("");
  const [isPending, setIsPending] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  if (!isOpen) return null;

  const targetState = !currentKillSwitch;
  const isEngaging = targetState; // engaging = turning kill switch ON

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reason.trim() || reason.trim().length < 3) {
      setError("Please provide a substantive rationale (minimum 3 characters).");
      return;
    }

    setIsPending(true);
    setError(null);

    try {
      const res = await toggleAgentKillSwitchAction({
        agentId,
        killSwitch: targetState,
        reason: reason.trim(),
      });

      if (res.error) {
        setError(res.error);
        setIsPending(false);
        return;
      }

      onSuccess(targetState);
      onClose();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to toggle kill switch";
      setError(msg);
    } finally {
      setIsPending(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy/60 backdrop-blur-sm animate-in fade-in-50">
      <div className="relative w-full max-w-[500px] rounded-[24px] border border-white/80 bg-white/[0.94] p-6 shadow-glass backdrop-blur-[28px] sm:p-7">
        <button
          onClick={onClose}
          disabled={isPending}
          className="absolute right-4 top-4 rounded-full p-2 text-ink-3 transition-colors hover:bg-black/5 hover:text-ink"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-start gap-4">
          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${
              isEngaging
                ? "bg-red-50 text-red-600 border border-red-200"
                : "bg-emerald-50 text-emerald-600 border border-emerald-200"
            }`}
          >
            {isEngaging ? (
              <ShieldAlert className="h-5 w-5" />
            ) : (
              <Power className="h-5 w-5" />
            )}
          </div>

          <div>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-3">
              EMERGENCY GOVERNANCE // VSI
            </span>
            <h3 className="mt-0.5 font-display text-[22px] font-normal leading-tight text-ink">
              {isEngaging ? (
                <>
                  Engage Kill Switch for <span className="italic">{agentName}</span>
                </>
              ) : (
                <>
                  Disengage Kill Switch for <span className="italic">{agentName}</span>
                </>
              )}
            </h3>
          </div>
        </div>

        <div className="mt-4 rounded-xl border border-black/[0.08] bg-sand/30 p-3.5 text-[13px] leading-relaxed text-ink-2">
          {isEngaging ? (
            <p>
              Engaging the kill switch will immediately halt all autonomous jobs, scheduled
              scrapes, and reject all subsequent requests to{" "}
              <code className="font-mono text-[11px] font-semibold text-red-700 bg-red-100/60 px-1 py-0.5 rounded">
                POST /api/agent-runs
              </code>{" "}
              with HTTP 403 Forbidden.
            </p>
          ) : (
            <p>
              Disengaging the kill switch will restore standard scheduled polling, queue
              processing, and permit valid bearer token authentication for {agentName}.
            </p>
          )}
        </div>

        {error && (
          <div className="mt-3 rounded-lg border border-red-200 bg-red-50 p-2.5 text-[12px] text-red-700 flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label
              htmlFor="reason"
              className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-3 mb-1"
            >
              Audit Rationale / Justification <span className="text-red-500">*</span>
            </label>
            <textarea
              id="reason"
              required
              rows={3}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder={
                isEngaging
                  ? "e.g., Anomaly detected in Class 25 candidate extraction; halting while prompt v2.4 is inspected."
                  : "e.g., Prompt engineering fix applied and verified; resuming operational schedule."
              }
              className="w-full rounded-[14px] border border-black/10 bg-white/80 p-3 text-[13.5px] text-ink placeholder:text-ink-3/50 outline-none focus:border-champagne focus:ring-2 focus:ring-champagne/40"
            />
            <p className="mt-1 text-[11px] text-ink-3">
              This action writes an immutable before/after row to the compliance audit log.
            </p>
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={isPending}
              className="rounded-full px-5 py-2 text-[13px] font-medium text-ink-2 hover:bg-black/5"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isPending}
              className={`inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-[13.5px] font-medium text-white shadow-sm transition-transform active:scale-[0.98] ${
                isEngaging
                  ? "bg-red-600 hover:bg-red-700 focus:ring-red-500"
                  : "bg-ink hover:bg-ink-2 focus:ring-champagne"
              }`}
            >
              {isPending && <Loader2 className="h-4 w-4 animate-spin" />}
              <span>{isEngaging ? "Confirm & Halt Agent" : "Confirm & Resume Agent"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
