"use client";

import { X, Clock, User, ArrowRight, FileCode } from "lucide-react";
import type { AuditLogEntry } from "@/types/operations";

interface AuditDiffDrawerProps {
  entry: AuditLogEntry | null;
  onClose: () => void;
}

export function AuditDiffDrawer({ entry, onClose }: AuditDiffDrawerProps) {
  if (!entry) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-navy/40 backdrop-blur-sm animate-in fade-in-50">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="fixed inset-y-0 right-0 flex max-w-full pl-10">
        <div className="w-screen max-w-xl border-l border-white/60 bg-white/[0.96] shadow-2xl backdrop-blur-2xl transition-transform animate-in slide-in-from-right duration-200">
          <div className="flex h-full flex-col overflow-y-auto p-6 sm:p-8">
            {/* Header */}
            <div className="flex items-start justify-between border-b border-black/[0.08] pb-5">
              <div>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-3">
                  COMPLIANCE AUDIT RECORD // RULE 7
                </span>
                <h2 className="mt-1 font-display text-[26px] font-normal tracking-tight text-ink">
                  {entry.action.replace(/_/g, " ")}
                </h2>
                <div className="mt-1 flex items-center gap-2 text-[12px] text-ink-3">
                  <Clock className="h-3.5 w-3.5" />
                  <span>{new Date(entry.timestamp).toUTCString()}</span>
                </div>
              </div>

              <button
                onClick={onClose}
                className="rounded-full p-2 text-ink-3 transition-colors hover:bg-black/5 hover:text-ink"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Actor & Entity Cards */}
            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-black/[0.06] bg-sand/20 p-3">
                <span className="text-[10px] uppercase tracking-[0.14em] text-ink-3 block">
                  Actor Responsible
                </span>
                <div className="mt-1 flex items-center gap-1.5 font-medium text-ink text-[13px]">
                  <User className="h-3.5 w-3.5 text-champagne" />
                  <span>{entry.actorName}</span>
                </div>
                <span className="font-mono text-[10.5px] uppercase text-ink-3">
                  Role: {entry.actorRole}
                </span>
              </div>

              <div className="rounded-xl border border-black/[0.06] bg-sand/20 p-3">
                <span className="text-[10px] uppercase tracking-[0.14em] text-ink-3 block">
                  Target Entity
                </span>
                <div className="mt-1 font-medium text-ink text-[13px] truncate">
                  {entry.entityLabel}
                </div>
                <span className="font-mono text-[10.5px] uppercase text-ink-3">
                  Type: {entry.entityType}
                </span>
              </div>
            </div>

            {/* Before vs After Diff Section */}
            <div className="mt-6 space-y-4">
              <div>
                <h4 className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-3">
                  <FileCode className="h-3.5 w-3.5 text-champagne" />
                  <span>State Transition Payload</span>
                </h4>
              </div>

              {/* Before State */}
              <div className="rounded-2xl border border-red-200/80 bg-red-50/40 p-4">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-red-200/60 text-[11px] font-mono uppercase text-red-800 font-semibold">
                  <span>State Before Mutation</span>
                  <span>PRE-EVENT</span>
                </div>
                {entry.before ? (
                  <pre className="font-mono text-[11.5px] leading-relaxed text-red-950 overflow-x-auto whitespace-pre-wrap">
                    {JSON.stringify(entry.before, null, 2)}
                  </pre>
                ) : (
                  <span className="text-[12px] italic text-red-700/80">
                    No prior state (Initial creation or external event)
                  </span>
                )}
              </div>

              {/* Transition Indicator */}
              <div className="flex justify-center py-1">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-sand border border-black/10 text-ink">
                  <ArrowRight className="h-3.5 w-3.5 rotate-90" />
                </div>
              </div>

              {/* After State */}
              <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/40 p-4">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-emerald-200/60 text-[11px] font-mono uppercase text-emerald-800 font-semibold">
                  <span>State After Mutation</span>
                  <span>RECORDED</span>
                </div>
                {entry.after ? (
                  <pre className="font-mono text-[11.5px] leading-relaxed text-emerald-950 overflow-x-auto whitespace-pre-wrap">
                    {JSON.stringify(entry.after, null, 2)}
                  </pre>
                ) : (
                  <span className="text-[12px] italic text-emerald-700/80">
                    No after state recorded
                  </span>
                )}
              </div>
            </div>

            {/* Compliance Guarantee */}
            <div className="mt-8 rounded-2xl border border-black/[0.08] bg-sand/20 p-4 text-[12.5px] leading-relaxed text-ink-2">
              <span className="font-semibold text-ink">Cryptographic Immutability:</span> Every
              database mutation produces a permanent audit record containing actor ID, entity
              pointer, and exact differential state. Audit rows are append-only.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
