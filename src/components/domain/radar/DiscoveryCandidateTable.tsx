"use client";

import * as React from "react";
import {
  Search,
  Landmark,
  BadgeAlert,
  Lightbulb,
  Briefcase,
  Calendar,
  Eye,
  EyeOff,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
} from "lucide-react";
import { RightsStateChip } from "@/components/ui/StatusChip";
import { GlassPanel } from "@/components/ui/GlassPanel";
import type { MarketCandidateItem, SourceLane } from "@/types/discovery";
import { cn } from "@/lib/utils";

interface DiscoveryCandidateTableProps {
  candidates: MarketCandidateItem[];
  onSelectCandidate: (candidate: MarketCandidateItem) => void;
}

const LANE_ICONS: Record<SourceLane, React.ReactNode> = {
  bankruptcy: <Landmark className="h-3.5 w-3.5 text-amber-700" />,
  trademark_event: <BadgeAlert className="h-3.5 w-3.5 text-blue-700" />,
  patent_event: <Lightbulb className="h-3.5 w-3.5 text-purple-700" />,
  asset_lead: <Briefcase className="h-3.5 w-3.5 text-emerald-700" />,
};

const LANE_LABELS: Record<SourceLane, string> = {
  bankruptcy: "Bankruptcy",
  trademark_event: "Trademark Event",
  patent_event: "Patent Event",
  asset_lead: "Asset Lead",
};

type SortField =
  | "canonicalName"
  | "sourceLane"
  | "eventDate"
  | "jurisdiction"
  | "category"
  | "globalBrandPotential"
  | "rightsState"
  | "scoreConfidence";

export function DiscoveryCandidateTable({
  candidates,
  onSelectCandidate,
}: DiscoveryCandidateTableProps) {
  const [selectedLane, setSelectedLane] = React.useState<string>("all");
  const [searchQuery, setSearchQuery] = React.useState<string>("");
  const [showFiltered, setShowFiltered] = React.useState<boolean>(false);
  const [sortField, setSortField] = React.useState<SortField>("globalBrandPotential");
  const [sortDirection, setSortDirection] = React.useState<"asc" | "desc">("desc");

  // Compute lane counts
  const totalCount = candidates.length;
  const bankruptcyCount = candidates.filter((c) => c.sourceLane === "bankruptcy").length;
  const trademarkCount = candidates.filter((c) => c.sourceLane === "trademark_event").length;
  const patentCount = candidates.filter((c) => c.sourceLane === "patent_event").length;
  const assetLeadCount = candidates.filter((c) => c.sourceLane === "asset_lead").length;

  const deprioritizedCount = candidates.filter((c) => c.deprioritized).length;

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDirection("desc");
    }
  };

  // Filter & sort candidates
  const processedData = React.useMemo(() => {
    const filtered = candidates.filter((item) => {
      // Gate 1 visibility check
      if (!showFiltered && item.deprioritized) {
        return false;
      }

      // Lane filter
      if (selectedLane !== "all" && item.sourceLane !== selectedLane) {
        return false;
      }

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesName = item.canonicalName.toLowerCase().includes(q);
        const matchesAliases = item.aliases.some((a) => a.toLowerCase().includes(q));
        const matchesCategory = item.category.toLowerCase().includes(q);
        const matchesThesis = item.thesis.toLowerCase().includes(q);
        if (!matchesName && !matchesAliases && !matchesCategory && !matchesThesis) {
          return false;
        }
      }

      return true;
    });

    return [...filtered].sort((a, b) => {
      const aVal = a[sortField];
      const bVal = b[sortField];

      if (typeof aVal === "string" && typeof bVal === "string") {
        const cmp = aVal.localeCompare(bVal);
        return sortDirection === "asc" ? cmp : -cmp;
      }

      if (typeof aVal === "number" && typeof bVal === "number") {
        return sortDirection === "asc" ? aVal - bVal : bVal - aVal;
      }

      return 0;
    });
  }, [candidates, selectedLane, searchQuery, showFiltered, sortField, sortDirection]);

  const renderSortIcon = (field: SortField) => {
    if (sortField !== field) {
      return <ArrowUpDown className="h-3 w-3 opacity-30 group-hover/th:opacity-80" />;
    }
    return sortDirection === "asc" ? (
      <ArrowUp className="h-3 w-3 text-champagne" />
    ) : (
      <ArrowDown className="h-3 w-3 text-champagne" />
    );
  };

  return (
    <GlassPanel
      variant="strong"
      eyebrow="SIGNAL RADAR // DISCOVERY INTAKE PIPELINE"
      title={
        <>
          New IP Discovery candidates and <span className="italic">registry</span> signals
        </>
      }
      headerAction={
        <div className="flex items-center gap-2">
          {deprioritizedCount > 0 && (
            <button
              onClick={() => setShowFiltered(!showFiltered)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer",
                showFiltered
                  ? "bg-[#C2410C]/15 text-[#C2410C] border border-[#C2410C]/30"
                  : "bg-sand/60 text-ink-3 hover:text-ink border border-black/[0.06]"
              )}
            >
              {showFiltered ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
              <span>
                {showFiltered ? "Hide filtered" : `Show filtered (${deprioritizedCount})`}
              </span>
            </button>
          )}
        </div>
      }
    >
      <div className="space-y-4">
        {/* Filter Controls Row */}
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {/* Source lane filter pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: "all", label: "All Sources", count: totalCount },
              { id: "bankruptcy", label: "Bankruptcy", count: bankruptcyCount },
              { id: "trademark_event", label: "Trademark Event", count: trademarkCount },
              { id: "patent_event", label: "Patent Event", count: patentCount },
              { id: "asset_lead", label: "Asset Lead", count: assetLeadCount },
            ].map((lane) => {
              const active = selectedLane === lane.id;
              return (
                <button
                  key={lane.id}
                  onClick={() => setSelectedLane(lane.id)}
                  className={cn(
                    "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-medium transition-all select-none cursor-pointer",
                    active
                      ? "bg-ink text-white shadow-sm"
                      : "border border-black/[0.06] bg-sand/40 text-ink-2 hover:bg-sand/80 hover:text-ink"
                  )}
                >
                  <span>{lane.label}</span>
                  <span
                    className={cn(
                      "rounded-full px-1.5 py-0.2 font-mono text-[10px]",
                      active ? "bg-white/20 text-white" : "bg-black/[0.06] text-ink-3"
                    )}
                  >
                    {lane.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search Field */}
          <div className="flex items-center gap-2">
            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-3" />
              <input
                type="text"
                placeholder="Search candidates, aliases, classes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-9 w-full rounded-[14px] border border-black/10 bg-white/70 pl-8 pr-3 text-[12px] text-ink placeholder:text-ink-3 outline-none focus:border-champagne transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Candidates Table */}
        <div className="overflow-x-auto rounded-[20px] border border-black/[0.06] bg-white/50 backdrop-blur-md">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-black/[0.06] bg-sand/30">
                <th
                  onClick={() => handleSort("canonicalName")}
                  className="group/th cursor-pointer px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-3 whitespace-nowrap select-none hover:text-ink"
                >
                  <div className="flex items-center gap-1.5">
                    <span>Candidate Mark</span>
                    {renderSortIcon("canonicalName")}
                  </div>
                </th>
                <th
                  onClick={() => handleSort("sourceLane")}
                  className="group/th cursor-pointer px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-3 whitespace-nowrap select-none hover:text-ink"
                >
                  <div className="flex items-center gap-1.5">
                    <span>Source Lane</span>
                    {renderSortIcon("sourceLane")}
                  </div>
                </th>
                <th
                  onClick={() => handleSort("eventDate")}
                  className="group/th cursor-pointer px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-3 whitespace-nowrap select-none hover:text-ink"
                >
                  <div className="flex items-center gap-1.5">
                    <span>Date</span>
                    {renderSortIcon("eventDate")}
                  </div>
                </th>
                <th
                  onClick={() => handleSort("jurisdiction")}
                  className="group/th cursor-pointer px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-3 whitespace-nowrap select-none hover:text-ink"
                >
                  <div className="flex items-center gap-1.5">
                    <span>Jurisdiction</span>
                    {renderSortIcon("jurisdiction")}
                  </div>
                </th>
                <th
                  onClick={() => handleSort("category")}
                  className="group/th cursor-pointer px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-3 whitespace-nowrap select-none hover:text-ink"
                >
                  <div className="flex items-center gap-1.5">
                    <span>Target Category</span>
                    {renderSortIcon("category")}
                  </div>
                </th>
                <th
                  onClick={() => handleSort("globalBrandPotential")}
                  className="group/th cursor-pointer px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-3 whitespace-nowrap select-none hover:text-ink"
                >
                  <div className="flex items-center gap-1.5">
                    <span>Brand Potential</span>
                    {renderSortIcon("globalBrandPotential")}
                  </div>
                </th>
                <th
                  onClick={() => handleSort("rightsState")}
                  className="group/th cursor-pointer px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-3 whitespace-nowrap select-none hover:text-ink"
                >
                  <div className="flex items-center gap-1.5">
                    <span>Rights Availability</span>
                    {renderSortIcon("rightsState")}
                  </div>
                </th>
                <th
                  onClick={() => handleSort("scoreConfidence")}
                  className="group/th cursor-pointer px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-3 whitespace-nowrap select-none hover:text-ink"
                >
                  <div className="flex items-center gap-1.5">
                    <span>Confidence</span>
                    {renderSortIcon("scoreConfidence")}
                  </div>
                </th>
                <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-3 whitespace-nowrap">
                  Assigned Lead
                </th>
                <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-3 whitespace-nowrap">
                  Next Action & Due
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/[0.04]">
              {processedData.length > 0 ? (
                processedData.map((item) => (
                  <tr
                    key={item.id}
                    onClick={() => onSelectCandidate(item)}
                    className="group cursor-pointer hover:bg-white/80 transition-colors"
                  >
                    {/* Candidate Mark */}
                    <td className="px-4 py-2.5">
                      <div className="space-y-1 py-1 min-w-[200px]">
                        <div className="flex items-center gap-2">
                          <span className="font-display text-[17px] font-normal text-ink leading-tight group-hover:text-champagne transition-colors">
                            {item.canonicalName}
                          </span>
                          {item.deprioritized && (
                            <span className="rounded-full bg-[#C2410C]/10 px-1.5 py-0.2 font-mono text-[9px] font-semibold text-[#C2410C]">
                              Filtered
                            </span>
                          )}
                        </div>
                        {item.aliases.length > 0 && (
                          <p className="font-mono text-[11px] text-ink-3 truncate max-w-[220px]">
                            aka {item.aliases.slice(0, 2).join(", ")}
                          </p>
                        )}
                      </div>
                    </td>

                    {/* Source Lane */}
                    <td className="px-4 py-2.5">
                      <div className="flex items-center gap-1.5 whitespace-nowrap">
                        <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-sand/60">
                          {LANE_ICONS[item.sourceLane]}
                        </span>
                        <span className="text-[12px] font-medium text-ink-2">
                          {LANE_LABELS[item.sourceLane]}
                        </span>
                      </div>
                    </td>

                    {/* Date */}
                    <td className="px-4 py-2.5">
                      <span className="font-mono text-[12px] text-ink-3 whitespace-nowrap">
                        {item.eventDate}
                      </span>
                    </td>

                    {/* Jurisdiction */}
                    <td className="px-4 py-2.5">
                      <span className="font-mono text-[12px] text-ink-2">
                        {item.jurisdiction}
                      </span>
                    </td>

                    {/* Category */}
                    <td className="px-4 py-2.5">
                      <span className="text-[12.5px] text-ink-2 max-w-[150px] truncate block">
                        {item.category}
                      </span>
                    </td>

                    {/* Global Brand Potential */}
                    <td className="px-4 py-2.5">
                      <div className="w-32 space-y-1">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="font-mono font-semibold text-ink">
                            {item.globalBrandPotential.toFixed(1)}
                          </span>
                          <span className="text-[10px] text-ink-3 uppercase">GBP</span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-black/[0.08] overflow-hidden">
                          <div
                            className="h-full rounded-full bg-champagne transition-all"
                            style={{ width: `${item.globalBrandPotential}%` }}
                          />
                        </div>
                      </div>
                    </td>

                    {/* Rights State */}
                    <td className="px-4 py-2.5">
                      <RightsStateChip state={item.rightsState} />
                    </td>

                    {/* Confidence */}
                    <td className="px-4 py-2.5">
                      <div className="flex items-center gap-1.5 whitespace-nowrap font-mono text-[11.5px] text-ink-2">
                        <div className="flex gap-0.5">
                          {[1, 2, 3].map((dot) => (
                            <span
                              key={dot}
                              className={cn(
                                "h-1.5 w-1.5 rounded-full",
                                item.scoreConfidence >= dot * 0.33
                                  ? "bg-champagne"
                                  : "bg-black/15"
                              )}
                            />
                          ))}
                        </div>
                        <span>{(item.scoreConfidence * 100).toFixed(0)}%</span>
                      </div>
                    </td>

                    {/* Assigned Lead */}
                    <td className="px-4 py-2.5">
                      <span className="text-[12px] text-ink font-medium whitespace-nowrap">
                        {item.owner}
                      </span>
                    </td>

                    {/* Next Action & Due */}
                    <td className="px-4 py-2.5">
                      <div className="space-y-0.5 min-w-[180px]">
                        <p
                          className="text-[12px] text-ink-2 truncate max-w-[200px]"
                          title={item.nextAction}
                        >
                          {item.nextAction}
                        </p>
                        <div className="flex items-center gap-1 font-mono text-[10.5px] text-ink-3">
                          <Calendar className="h-2.5 w-2.5" />
                          <span>{item.nextActionDate}</span>
                        </div>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={10} className="h-32 text-center text-ink-3">
                    No candidates matched the current radar criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Footer Row */}
        <div className="flex items-center justify-between text-[11.5px] font-mono text-ink-3 px-1">
          <span>
            Showing {processedData.length} of {candidates.length} candidates
          </span>
          <span className="italic">
            Click any row to open evidence verification dossier
          </span>
        </div>
      </div>
    </GlassPanel>
  );
}
