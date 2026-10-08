"use client";

import * as React from "react";
import { Radar, Bookmark, Radio, AlertCircle, CheckCircle2 } from "lucide-react";
import { WeeklyDigestCard } from "./WeeklyDigestCard";
import { DiscoveryCandidateTable } from "./DiscoveryCandidateTable";
import { EvidenceFirstDrawer } from "./EvidenceFirstDrawer";
import { WatchlistsView } from "./WatchlistsView";
import { SourcesView } from "./SourcesView";
import { ImportCsvModal } from "./ImportCsvModal";
import type {
  MarketCandidateItem,
  ConnectorItem,
  WatchlistItem,
  WeeklyDigestData,
} from "@/types/discovery";
import { runIngestionAction } from "@/server/actions/discovery";
import { cn } from "@/lib/utils";

export type RadarTab = "discovery" | "watchlists" | "sources";

interface MarketRadarClientViewProps {
  candidates: MarketCandidateItem[];
  watchlists: WatchlistItem[];
  connectors: ConnectorItem[];
  digest: WeeklyDigestData;
  userRole?: "owner" | "executive" | "operator";
}

export function MarketRadarClientView({
  candidates,
  watchlists,
  connectors,
  digest,
  userRole = "owner",
}: MarketRadarClientViewProps) {
  const [activeTab, setActiveTab] = React.useState<RadarTab>("discovery");
  const [selectedCandidate, setSelectedCandidate] = React.useState<MarketCandidateItem | null>(null);
  const [isImportModalOpen, setIsImportModalOpen] = React.useState(false);
  const [isIngesting, setIsIngesting] = React.useState(false);
  const [bannerFeedback, setBannerFeedback] = React.useState<{ text: string; isError?: boolean } | null>(null);

  // Triggered by PageBanner buttons via custom event or props
  React.useEffect(() => {
    const handleTriggerIngest = async () => {
      setIsIngesting(true);
      setBannerFeedback(null);
      try {
        const res = await runIngestionAction("uspto");
        if (res.success) {
          setBannerFeedback({ text: res.message });
        } else {
          setBannerFeedback({ text: res.message, isError: true });
        }
      } catch {
        setBannerFeedback({ text: "Ingestion pipeline run failed.", isError: true });
      } finally {
        setIsIngesting(false);
      }
    };

    const handleOpenImport = () => {
      setIsImportModalOpen(true);
    };

    window.addEventListener("ventured:run-ingestion", handleTriggerIngest);
    window.addEventListener("ventured:open-import-csv", handleOpenImport);

    return () => {
      window.removeEventListener("ventured:run-ingestion", handleTriggerIngest);
      window.removeEventListener("ventured:open-import-csv", handleOpenImport);
    };
  }, []);

  const tabs: { id: RadarTab; label: string; icon: React.ReactNode; badge?: number }[] = [
    {
      id: "discovery",
      label: "New IP Discovery",
      icon: <Radar className="h-3.5 w-3.5" />,
      badge: candidates.filter((c) => !c.deprioritized).length,
    },
    {
      id: "watchlists",
      label: "Watchlists",
      icon: <Bookmark className="h-3.5 w-3.5" />,
      badge: watchlists.length,
    },
    {
      id: "sources",
      label: "Sources",
      icon: <Radio className="h-3.5 w-3.5" />,
      badge: connectors.length,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Banner Feedback Notice if triggered */}
      {bannerFeedback && (
        <div
          className={cn(
            "rounded-2xl p-4 text-[13px] flex items-center justify-between shadow-sm animate-in fade-in",
            bannerFeedback.isError
              ? "bg-red-500/10 text-red-900 border border-red-500/20"
              : "bg-emerald-500/10 text-emerald-900 border border-emerald-500/20"
          )}
        >
          <div className="flex items-center gap-2.5">
            {bannerFeedback.isError ? (
              <AlertCircle className="h-4 w-4 shrink-0 text-red-700" />
            ) : (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" />
            )}
            <span>{bannerFeedback.text}</span>
          </div>
          <button
            onClick={() => setBannerFeedback(null)}
            className="text-xs font-semibold underline cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Tab Segmented Control */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2 rounded-full border border-white/70 bg-white/[0.76] p-1.5 shadow-[inset_0_0_0_1px_rgba(11,18,32,0.06),0_12px_32px_-12px_rgba(11,18,32,0.2)] backdrop-blur-xl">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium transition-all duration-150 select-none cursor-pointer",
                  active
                    ? "bg-ink text-white shadow-sm"
                    : "text-ink-2 hover:bg-white/60 hover:text-ink"
                )}
              >
                {tab.icon}
                <span>{tab.label}</span>
                {typeof tab.badge === "number" && (
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.2 font-mono text-[10px] font-semibold",
                      active ? "bg-white/20 text-white" : "bg-black/[0.06] text-ink-3"
                    )}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 text-[12px] font-mono text-ink-3 px-1">
          <span>{candidates.length} Scored Targets</span>
          <span>•</span>
          {isIngesting ? (
            <span className="text-champagne font-semibold animate-pulse">Running Ingestion Sweep...</span>
          ) : (
            <span>4 Live Ingestion Feeds</span>
          )}
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === "discovery" && (
        <div className="space-y-6">
          {/* Weekly Digest Preview Card */}
          <WeeklyDigestCard digest={digest} />

          {/* Discovery Candidate Table */}
          <DiscoveryCandidateTable
            candidates={candidates}
            onSelectCandidate={setSelectedCandidate}
          />
        </div>
      )}

      {activeTab === "watchlists" && (
        <WatchlistsView watchlists={watchlists} />
      )}

      {activeTab === "sources" && (
        <SourcesView
          connectors={connectors}
          onOpenImport={() => setIsImportModalOpen(true)}
        />
      )}

      {/* Wide Evidence-First Drawer */}
      <EvidenceFirstDrawer
        candidate={selectedCandidate}
        onClose={() => setSelectedCandidate(null)}
        userRole={userRole}
      />

      {/* CSV Import Modal */}
      <ImportCsvModal
        isOpen={isImportModalOpen}
        onClose={() => setIsImportModalOpen(false)}
      />
    </div>
  );
}
