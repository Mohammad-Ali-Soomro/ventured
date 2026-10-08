"use client";

import * as React from "react";
import { ExternalLink, Clock, Search } from "lucide-react";
import type { IpMatterItem, IpUrgency } from "@/types/ipMatters";
import { EmptyState } from "@/components/ui/EmptyState";

interface IpDocketTableProps {
  matters: IpMatterItem[];
}

export function IpDocketTable({ matters }: IpDocketTableProps) {
  const [search, setSearch] = React.useState("");
  const [urgencyFilter, setUrgencyFilter] = React.useState<string>("all");
  const [jurisdictionFilter, setJurisdictionFilter] = React.useState<string>("all");

  const jurisdictions = React.useMemo(() => {
    const set = new Set<string>();
    matters.forEach((m) => set.add(m.jurisdiction));
    return Array.from(set);
  }, [matters]);

  const filteredMatters = matters.filter((m) => {
    const matchesSearch =
      m.brandName.toLowerCase().includes(search.toLowerCase()) ||
      m.referenceNumber.toLowerCase().includes(search.toLowerCase()) ||
      m.kind.toLowerCase().includes(search.toLowerCase()) ||
      m.classes.some((c) => c.toLowerCase().includes(search.toLowerCase()));

    const matchesUrgency =
      urgencyFilter === "all" || m.urgency === urgencyFilter;
    const matchesJurisdiction =
      jurisdictionFilter === "all" || m.jurisdiction === jurisdictionFilter;

    return matchesSearch && matchesUrgency && matchesJurisdiction;
  });

  const getUrgencyBadge = (urgency: IpUrgency, days: number) => {
    switch (urgency) {
      case "urgent":
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-red-100 px-2.5 py-0.5 text-[11px] font-semibold text-red-700 border border-red-200">
            <span className="h-1.5 w-1.5 rounded-full bg-red-600 animate-pulse" />
            <span>Urgent: {days}d left</span>
          </span>
        );
      case "approaching":
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800 border border-amber-200">
            <Clock className="h-3 w-3" />
            <span>Inside 90d ({days}d)</span>
          </span>
        );
      case "routine":
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
            <span>{days}d</span>
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-2.5 py-0.5 text-[11px] font-medium text-gray-600">
            <span>Past / Inactive</span>
          </span>
        );
    }
  };

  return (
    <div className="space-y-4">
      {/* Search and Filters Toolbar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search mark, serial number, or class..."
            className="h-9 w-full rounded-full border border-black/10 bg-white/70 pl-9 pr-4 text-[13px] text-ink placeholder:text-ink-3/60 outline-none focus:border-champagne focus:bg-white focus:ring-1 focus:ring-champagne/40"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Urgency Filter */}
          <select
            value={urgencyFilter}
            onChange={(e) => setUrgencyFilter(e.target.value)}
            className="h-9 rounded-full border border-black/10 bg-white/80 px-3.5 text-[12px] font-medium text-ink outline-none focus:border-champagne"
          >
            <option value="all">All Renewal Timelines</option>
            <option value="urgent">Urgent (&lt;30 Days)</option>
            <option value="approaching">Approaching (&lt;90 Days)</option>
            <option value="routine">Routine (&gt;90 Days)</option>
          </select>

          {/* Jurisdiction Filter */}
          <select
            value={jurisdictionFilter}
            onChange={(e) => setJurisdictionFilter(e.target.value)}
            className="h-9 rounded-full border border-black/10 bg-white/80 px-3.5 text-[12px] font-medium text-ink outline-none focus:border-champagne"
          >
            <option value="all">All Jurisdictions</option>
            {jurisdictions.map((j) => (
              <option key={j} value={j}>
                {j}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Table Container */}
      {filteredMatters.length === 0 ? (
        <EmptyState
          title="No IP Matters Found"
          description="No registered trademark matters match your filter criteria."
        />
      ) : (
        <div className="overflow-hidden rounded-[20px] border border-black/[0.08] bg-white/[0.90] shadow-sm backdrop-blur-md">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[13px]">
              <thead>
                <tr className="border-b border-black/[0.06] bg-sand/30 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-ink-3">
                  <th className="py-3 pl-5 pr-3">Brand & Kind</th>
                  <th className="px-3 py-3">Jurisdiction</th>
                  <th className="px-3 py-3">Registry Reference</th>
                  <th className="px-3 py-3">Nice Classes</th>
                  <th className="px-3 py-3">Status</th>
                  <th className="px-3 py-3">Renewal Deadline</th>
                  <th className="py-3 pl-3 pr-5 text-right">Source Link</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.04]">
                {filteredMatters.map((m) => {
                  return (
                    <tr
                      key={m.id}
                      className="transition-colors hover:bg-black/[0.015]"
                    >
                      {/* Brand & Kind */}
                      <td className="py-3.5 pl-5 pr-3">
                        <div className="font-display text-[16px] font-normal text-ink">
                          {m.brandName}
                        </div>
                        <div className="font-mono text-[11px] text-ink-3">
                          {m.kind}
                        </div>
                      </td>

                      {/* Jurisdiction */}
                      <td className="px-3 py-3.5 whitespace-nowrap">
                        <span className="inline-flex rounded bg-black/[0.05] px-2 py-0.5 font-mono text-[11px] font-medium text-ink-2">
                          {m.jurisdictionCode} • {m.jurisdiction}
                        </span>
                      </td>

                      {/* Registry Reference */}
                      <td className="px-3 py-3.5 whitespace-nowrap">
                        <span className="font-mono text-[12px] font-semibold text-ink">
                          {m.referenceNumber}
                        </span>
                      </td>

                      {/* Nice Classes */}
                      <td className="px-3 py-3.5">
                        <div className="flex flex-wrap gap-1 max-w-[170px]">
                          {m.classes.map((cls, i) => (
                            <span
                              key={i}
                              className="rounded bg-sand/60 px-1.5 py-0.5 font-mono text-[10.5px] text-ink-2"
                            >
                              {cls}
                            </span>
                          ))}
                        </div>
                      </td>

                      {/* Status */}
                      <td className="px-3 py-3.5 whitespace-nowrap">
                        <span className="inline-flex rounded-full bg-sand px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-2">
                          {m.status.replace("_", " ")}
                        </span>
                      </td>

                      {/* Renewal Date with Urgency Chip */}
                      <td className="px-3 py-3.5 whitespace-nowrap">
                        <div className="space-y-1">
                          <div className="font-mono text-[12px] text-ink">
                            {new Date(m.renewalDate).toLocaleDateString([], {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            })}
                          </div>
                          {getUrgencyBadge(m.urgency, m.daysUntilRenewal)}
                        </div>
                      </td>

                      {/* Source Link */}
                      <td className="py-3.5 pl-3 pr-5 text-right whitespace-nowrap">
                        {m.sourceUrl ? (
                          <a
                            href={m.sourceUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-[12px] font-medium text-champagne hover:underline"
                          >
                            <span>Official TSDR</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        ) : (
                          <span className="text-[11px] text-ink-3/70 italic">
                            Unverified
                          </span>
                        )}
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
  );
}
