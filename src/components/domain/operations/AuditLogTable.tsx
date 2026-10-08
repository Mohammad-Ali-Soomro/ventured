"use client";

import * as React from "react";
import { Search, User, ChevronRight } from "lucide-react";
import type { AuditLogEntry } from "@/types/operations";
import { AuditDiffDrawer } from "./AuditDiffDrawer";
import { EmptyState } from "@/components/ui/EmptyState";

interface AuditLogTableProps {
  entries: AuditLogEntry[];
}

export function AuditLogTable({ entries }: AuditLogTableProps) {
  const [selectedEntry, setSelectedEntry] = React.useState<AuditLogEntry | null>(null);
  const [search, setSearch] = React.useState("");
  const [actorFilter, setActorFilter] = React.useState("all");
  const [entityFilter, setEntityFilter] = React.useState("all");

  const actors = React.useMemo(() => {
    const set = new Set<string>();
    entries.forEach((e) => set.add(e.actorName));
    return Array.from(set);
  }, [entries]);

  const entityTypes = React.useMemo(() => {
    const set = new Set<string>();
    entries.forEach((e) => set.add(e.entityType));
    return Array.from(set);
  }, [entries]);

  const filteredEntries = entries.filter((entry) => {
    const matchesSearch =
      entry.action.toLowerCase().includes(search.toLowerCase()) ||
      entry.entityLabel.toLowerCase().includes(search.toLowerCase()) ||
      entry.actorName.toLowerCase().includes(search.toLowerCase());
    const matchesActor =
      actorFilter === "all" || entry.actorName === actorFilter;
    const matchesEntity =
      entityFilter === "all" || entry.entityType === entityFilter;
    return matchesSearch && matchesActor && matchesEntity;
  });

  return (
    <>
      <div className="space-y-4">
        {/* Filters and Search Bar */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search actions, entities, or actors..."
              className="h-9 w-full rounded-full border border-black/10 bg-white/70 pl-9 pr-4 text-[13px] text-ink placeholder:text-ink-3/60 outline-none focus:border-champagne focus:bg-white focus:ring-1 focus:ring-champagne/40"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Actor Filter Dropdown */}
            <select
              value={actorFilter}
              onChange={(e) => setActorFilter(e.target.value)}
              className="h-9 rounded-full border border-black/10 bg-white/80 px-3.5 text-[12px] font-medium text-ink outline-none focus:border-champagne"
            >
              <option value="all">All Responsible Actors</option>
              {actors.map((actor) => (
                <option key={actor} value={actor}>
                  {actor}
                </option>
              ))}
            </select>

            {/* Entity Type Filter */}
            <select
              value={entityFilter}
              onChange={(e) => setEntityFilter(e.target.value)}
              className="h-9 rounded-full border border-black/10 bg-white/80 px-3.5 text-[12px] font-medium text-ink outline-none focus:border-champagne"
            >
              <option value="all">All Entity Types</option>
              {entityTypes.map((type) => (
                <option key={type} value={type}>
                  {type.toUpperCase()}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Audit Table */}
        {filteredEntries.length === 0 ? (
          <EmptyState
            title="No Audit Records Found"
            description="No audit events matched your search and filter criteria."
          />
        ) : (
          <div className="overflow-hidden rounded-[20px] border border-black/[0.08] bg-white/[0.90] shadow-sm backdrop-blur-md">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-[13px]">
                <thead>
                  <tr className="border-b border-black/[0.06] bg-sand/30 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-ink-3">
                    <th className="py-3 pl-5 pr-3">Timestamp</th>
                    <th className="px-3 py-3">Actor & Role</th>
                    <th className="px-3 py-3">Recorded Action</th>
                    <th className="px-3 py-3">Target Entity</th>
                    <th className="px-3 py-3">Payload Summary</th>
                    <th className="py-3 pl-3 pr-5 text-right">State Diff</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/[0.04]">
                  {filteredEntries.map((entry) => {
                    return (
                      <tr
                        key={entry.id}
                        onClick={() => setSelectedEntry(entry)}
                        className="group cursor-pointer transition-colors hover:bg-black/[0.02]"
                      >
                        {/* Timestamp */}
                        <td className="py-3.5 pl-5 pr-3 whitespace-nowrap">
                          <span className="font-mono text-[12px] text-ink">
                            {new Date(entry.timestamp).toLocaleTimeString([], {
                              hour: "2-digit",
                              minute: "2-digit",
                              second: "2-digit",
                            })}
                          </span>
                          <div className="text-[10.5px] text-ink-3">
                            {new Date(entry.timestamp).toLocaleDateString([], {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            })}
                          </div>
                        </td>

                        {/* Actor & Role */}
                        <td className="px-3 py-3.5 whitespace-nowrap">
                          <div className="flex items-center gap-1.5 font-medium text-ink text-[12.5px]">
                            <User className="h-3 w-3 text-ink-3" />
                            <span>{entry.actorName}</span>
                          </div>
                          <span className="font-mono text-[10px] uppercase text-ink-3">
                            {entry.actorRole}
                          </span>
                        </td>

                        {/* Action */}
                        <td className="px-3 py-3.5 whitespace-nowrap">
                          <span className="inline-flex rounded-full bg-sand/60 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-ink">
                            {entry.action}
                          </span>
                        </td>

                        {/* Target Entity */}
                        <td className="px-3 py-3.5">
                          <div className="font-medium text-ink truncate max-w-[160px]">
                            {entry.entityLabel}
                          </div>
                          <div className="font-mono text-[10.5px] text-ink-3">
                            {entry.entityType}
                          </div>
                        </td>

                        {/* Payload Summary */}
                        <td className="px-3 py-3.5">
                          <span className="line-clamp-1 font-mono text-[11px] text-ink-3 max-w-xs">
                            {entry.after
                              ? JSON.stringify(entry.after).slice(0, 60) + "..."
                              : "Initial event"}
                          </span>
                        </td>

                        {/* Action Diff Link */}
                        <td className="py-3.5 pl-3 pr-5 text-right whitespace-nowrap">
                          <span className="inline-flex items-center gap-1 text-[12px] font-medium text-champagne group-hover:underline">
                            <span>Inspect Diff</span>
                            <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      <AuditDiffDrawer entry={selectedEntry} onClose={() => setSelectedEntry(null)} />
    </>
  );
}
