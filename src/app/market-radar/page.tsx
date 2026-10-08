import * as React from "react";
import {
  getDiscoveryCandidates,
  getWatchlists,
  getConnectors,
  getWeeklyDigestData,
} from "@/server/queries/discovery";
import { MarketRadarBanner } from "@/components/domain/radar/MarketRadarBanner";
import { MarketRadarClientView } from "@/components/domain/radar/MarketRadarClientView";

export default async function MarketRadarPage() {
  const [candidates, watchlists, connectors, digest] = await Promise.all([
    getDiscoveryCandidates(),
    getWatchlists(),
    getConnectors(),
    getWeeklyDigestData(),
  ]);

  return (
    <div className="space-y-6 pb-16">
      {/* 1. Slim Banner */}
      <MarketRadarBanner />

      {/* 2. Content Overlapping Banner Bottom by 48px (-mt-12) */}
      <div className="-mt-12 relative z-10 px-1 sm:px-2 md:px-3">
        <MarketRadarClientView
          candidates={candidates}
          watchlists={watchlists}
          connectors={connectors}
          digest={digest}
          userRole="owner"
        />
      </div>
    </div>
  );
}
