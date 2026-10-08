"use client";

import * as React from "react";
import { X, Loader2, Plus } from "lucide-react";
import { createWorkItemAction } from "@/server/actions/work";
import { APPROVAL_TYPE_OPTIONS, type ApprovalType, type WorkItemKind } from "@/types/work";

interface CreateWorkItemModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreated: () => void;
}

export function CreateWorkItemModal({ isOpen, onClose, onCreated }: CreateWorkItemModalProps) {
  const [kind, setKind] = React.useState<WorkItemKind>("approval");
  const [approvalType, setApprovalType] = React.useState<ApprovalType>("rights_confirmation");
  const [title, setTitle] = React.useState("");
  const [entityType, setEntityType] = React.useState<"brand" | "opportunity" | "contract" | "matter" | "agent_run">("brand");
  const [entityLabel, setEntityLabel] = React.useState("Ralph & Russo");
  const [nextAction, setNextAction] = React.useState("");
  const [dueDate, setDueDate] = React.useState(new Date().toISOString().split("T")[0]);
  const [escalationRule, setEscalationRule] = React.useState("");
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const res = await createWorkItemAction({
      kind,
      title,
      approvalType: kind === "approval" ? approvalType : undefined,
      entityType,
      entityLabel,
      nextAction,
      dueDate,
      escalationRule: escalationRule.trim() || undefined,
    });

    setIsSubmitting(false);

    if (res.success) {
      onCreated();
      onClose();
    } else {
      setError(res.error || "Failed to create work item");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[#0A1428]/45 backdrop-blur-[4px] animate-in fade-in-50"
      />

      <div className="relative z-10 w-full max-w-lg rounded-[24px] border border-white/80 bg-white/[0.96] p-6 shadow-[0_24px_60px_-16px_rgba(11,18,32,0.4)] backdrop-blur-2xl animate-in zoom-in-95">
        <div className="flex items-center justify-between border-b border-black/[0.06] pb-3">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-ink-3">
              GOVERNANCE INTAKE // NEW ITEM
            </span>
            <h3 className="font-display text-xl text-ink">Create Operational Item</h3>
          </div>
          <button
            onClick={onClose}
            className="flex h-7 w-7 items-center justify-center rounded-full text-ink-3 hover:bg-sand/60 hover:text-ink transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          {/* Kind Select */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="font-sans text-[11.5px] font-medium text-ink">Item Kind</label>
              <select
                value={kind}
                onChange={(e) => setKind(e.target.value as WorkItemKind)}
                className="w-full rounded-xl border border-black/10 bg-white p-2 text-[12px] text-ink outline-none"
              >
                <option value="approval">Approval (Human Gate)</option>
                <option value="task">Operational Task</option>
                <option value="obligation">Contractual Obligation</option>
                <option value="escalation">Escalation Exception</option>
              </select>
            </div>

            {/* Approval Type Dropdown (supports all 8 types) */}
            {kind === "approval" && (
              <div className="space-y-1">
                <label className="font-sans text-[11.5px] font-medium text-ink">Approval Type</label>
                <select
                  value={approvalType}
                  onChange={(e) => setApprovalType(e.target.value as ApprovalType)}
                  className="w-full rounded-xl border border-black/10 bg-white p-2 text-[12px] text-ink outline-none"
                >
                  {APPROVAL_TYPE_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {/* Title */}
          <div className="space-y-1">
            <label className="font-sans text-[11.5px] font-medium text-ink">Item Title</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Approve master apparel license term sheet..."
              className="w-full rounded-xl border border-black/10 bg-white p-2.5 text-[12.5px] text-ink outline-none focus:border-champagne"
            />
          </div>

          {/* Linked Entity */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="font-sans text-[11.5px] font-medium text-ink">Entity Type</label>
              <select
                value={entityType}
                onChange={(e) => setEntityType(e.target.value as typeof entityType)}
                className="w-full rounded-xl border border-black/10 bg-white p-2 text-[12px] text-ink outline-none"
              >
                <option value="brand">Brand</option>
                <option value="opportunity">Opportunity</option>
                <option value="contract">Contract</option>
                <option value="matter">IP Matter</option>
                <option value="agent_run">Agent Run</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="font-sans text-[11.5px] font-medium text-ink">Entity Label</label>
              <input
                type="text"
                required
                value={entityLabel}
                onChange={(e) => setEntityLabel(e.target.value)}
                placeholder="e.g. Ralph & Russo"
                className="w-full rounded-xl border border-black/10 bg-white p-2 text-[12px] text-ink outline-none focus:border-champagne"
              />
            </div>
          </div>

          {/* Next Action & Due Date */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="font-sans text-[11.5px] font-medium text-ink">Next Action Commitment</label>
              <input
                type="text"
                required
                value={nextAction}
                onChange={(e) => setNextAction(e.target.value)}
                placeholder="Next step..."
                className="w-full rounded-xl border border-black/10 bg-white p-2 text-[12px] text-ink outline-none focus:border-champagne"
              />
            </div>
            <div className="space-y-1">
              <label className="font-sans text-[11.5px] font-medium text-ink">Due Date</label>
              <input
                type="date"
                required
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full rounded-xl border border-black/10 bg-white p-2 text-[12px] text-ink font-mono outline-none"
              />
            </div>
          </div>

          {/* Escalation Rule */}
          <div className="space-y-1">
            <label className="font-sans text-[11.5px] font-medium text-ink">Escalation Rule (Optional)</label>
            <input
              type="text"
              value={escalationRule}
              onChange={(e) => setEscalationRule(e.target.value)}
              placeholder="e.g. Escalate to Moses after 48h unreviewed"
              className="w-full rounded-xl border border-black/10 bg-white p-2 text-[12px] text-ink outline-none"
            />
          </div>

          {error && <p className="text-[12px] text-red-600">{error}</p>}

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-black/[0.06]">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-black/10 px-4 py-2 text-[12px] font-medium text-ink-2 hover:bg-sand/60 transition-all cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2 text-[12px] font-semibold text-white hover:bg-ink-2 transition-all cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  <span>Creating...</span>
                </>
              ) : (
                <>
                  <Plus className="h-3.5 w-3.5" />
                  <span>Create Item</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
