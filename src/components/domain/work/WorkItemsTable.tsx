"use client";

import * as React from "react";
import Link from "next/link";
import {
  ExternalLink,
  ShieldAlert,
} from "lucide-react";
import type { WorkItem, WorkItemKind } from "@/types/work";
import { cn } from "@/lib/utils";

interface WorkItemsTableProps {
  items: WorkItem[];
  kind: WorkItemKind;
  onSelectItem?: (item: WorkItem) => void;
}

export function WorkItemsTable({ items, kind, onSelectItem }: WorkItemsTableProps) {
  const filtered = items.filter((i) => i.kind === kind);

  return (
    <div className="overflow-x-auto rounded-[20px] border border-black/[0.06] bg-white/60 backdrop-blur-md">
      <table className="w-full text-left text-sm border-collapse">
        <thead>
          <tr className="border-b border-black/[0.06] bg-sand/30">
            <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-3">
              Item Title & Summary
            </th>
            <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-3">
              Linked Entity
            </th>
            <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-3">
              Owning Lead
            </th>
            <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-3">
              Due Date
            </th>
            <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-3">
              Status
            </th>
            <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-3">
              Next Action Commitment
            </th>
            <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-3">
              Escalation Rule
            </th>
            <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-3">
              Evidence
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-black/[0.04]">
          {filtered.length > 0 ? (
            filtered.map((item) => (
              <tr
                key={item.id}
                onClick={() => onSelectItem?.(item)}
                className="group cursor-pointer hover:bg-white/80 transition-colors"
              >
                {/* Title & Description */}
                <td className="px-4 py-3">
                  <div className="min-w-[220px] max-w-sm space-y-1">
                    <p className="font-display text-[15px] text-ink group-hover:text-champagne transition-colors leading-snug">
                      {item.title}
                    </p>
                    {item.description && (
                      <p className="text-[12px] text-ink-3 line-clamp-1">{item.description}</p>
                    )}
                  </div>
                </td>

                {/* Linked Entity Chip */}
                <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                  <Link
                    href={item.entityHref || "/work"}
                    className="inline-flex items-center gap-1 rounded-full border border-black/10 bg-sand/60 px-2.5 py-1 font-mono text-[11px] font-medium text-ink hover:bg-ink hover:text-white transition-all whitespace-nowrap"
                  >
                    <span>{item.entityLabel}</span>
                    <ExternalLink className="h-2.5 w-2.5" />
                  </Link>
                </td>

                {/* Owning Lead */}
                <td className="px-4 py-3 text-[12px] text-ink-2 whitespace-nowrap">
                  {item.ownerName}
                </td>

                {/* Due Date */}
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1.5 font-mono text-[11px] whitespace-nowrap">
                    {item.isOverdue && (
                      <span className="h-1.5 w-1.5 rounded-full bg-red-600 animate-pulse" />
                    )}
                    <span className={cn(item.isOverdue ? "text-red-600 font-semibold" : "text-ink-3")}>
                      {item.dueDate}
                    </span>
                  </div>
                </td>

                {/* Status */}
                <td className="px-4 py-3">
                  <span
                    className={cn(
                      "rounded-full px-2.5 py-0.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider whitespace-nowrap",
                      item.status === "approved" || item.status === "completed"
                        ? "bg-emerald-100 text-emerald-800"
                        : item.status === "rejected"
                        ? "bg-red-100 text-red-800"
                        : item.status === "in_progress"
                        ? "bg-blue-100 text-blue-800"
                        : "bg-amber-100 text-amber-800"
                    )}
                  >
                    {item.status.replace("_", " ")}
                  </span>
                </td>

                {/* Next Action */}
                <td className="px-4 py-3">
                  <p className="text-[12px] text-ink-2 min-w-[180px] max-w-xs truncate" title={item.nextAction}>
                    {item.nextAction}
                  </p>
                </td>

                {/* Escalation Rule */}
                <td className="px-4 py-3">
                  {item.escalationRule ? (
                    <span className="inline-flex items-center gap-1 rounded-md border border-amber-600/30 bg-amber-600/[0.08] px-2 py-0.5 font-mono text-[10px] text-amber-900 whitespace-nowrap">
                      <ShieldAlert className="h-2.5 w-2.5 text-amber-700" />
                      <span>{item.escalationRule}</span>
                    </span>
                  ) : (
                    <span className="font-mono text-[11px] text-ink-3/40">—</span>
                  )}
                </td>

                {/* Evidence Link */}
                <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                  {item.sourceUrl ? (
                    <a
                      href={item.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-champagne hover:underline inline-flex items-center gap-1 font-mono text-[11px] whitespace-nowrap"
                    >
                      <span>Filing</span>
                      <ExternalLink className="h-2.5 w-2.5" />
                    </a>
                  ) : (
                    <span className="font-mono text-[11px] text-ink-3/40">—</span>
                  )}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={8} className="h-28 text-center text-ink-3 font-mono text-sm">
                No active records in this {kind} queue.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
