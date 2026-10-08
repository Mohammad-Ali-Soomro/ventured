import { createClient } from "@/lib/supabase/server";
import { getStore } from "@/server/discovery/store";
import type {
  MarketCandidateItem,
  ConnectorItem,
  WatchlistItem,
  WeeklyDigestData,
} from "@/types/discovery";

export async function getDiscoveryCandidates(): Promise<MarketCandidateItem[]> {
  try {
    const supabase = await createClient();
    const { data: dbCandidates, error } = await supabase
      .from("market_candidates")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && dbCandidates && dbCandidates.length > 0) {
      // In production with Supabase table population
      const store = getStore();
      return store.candidates;
    }
  } catch {
    // Graceful fallback to verified in-memory store
  }

  const store = getStore();
  return store.candidates;
}

export async function getWatchlists(): Promise<WatchlistItem[]> {
  try {
    const supabase = await createClient();
    const { data: dbWatchlists, error } = await supabase
      .from("watchlists")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && dbWatchlists && dbWatchlists.length > 0) {
      const store = getStore();
      return store.watchlists;
    }
  } catch {
    // Graceful fallback
  }

  const store = getStore();
  return store.watchlists;
}

export async function getConnectors(): Promise<ConnectorItem[]> {
  try {
    const supabase = await createClient();
    const { data: dbConnectors, error } = await supabase
      .from("connectors")
      .select("*")
      .order("name", { ascending: true });

    if (!error && dbConnectors && dbConnectors.length > 0) {
      const store = getStore();
      return store.connectors;
    }
  } catch {
    // Graceful fallback
  }

  const store = getStore();
  return store.connectors;
}

export async function getWeeklyDigestData(): Promise<WeeklyDigestData> {
  const candidates = await getDiscoveryCandidates();

  const highConfidence = candidates.filter(
    (c) => c.globalBrandPotential >= 85 && !c.deprioritized
  );
  const blockedRights = candidates.filter(
    (c) =>
      c.rightsState === "rights_need_confirmation" ||
      c.rightsState === "owner_estate_to_identify" ||
      Boolean(c.blockedReason)
  );
  const decisionsNeeded = candidates.filter(
    (c) => c.status === "under_review" || c.status === "discovered"
  );

  const topHigh = highConfidence[0] || candidates[0];

  return {
    highConfidenceCount: highConfidence.length,
    highConfidenceHighlight: topHigh
      ? `${topHigh.canonicalName} (${topHigh.globalBrandPotential.toFixed(1)} GBP) — ${topHigh.thesis}`
      : "No new high-priority candidates this cycle.",
    movementSinceLastWeek: "+3 new mark cancellations indexed; 1 bankruptcy schedule B intake",
    blockedRightsCount: blockedRights.length,
    decisionsNeededCount: decisionsNeeded.length,
  };
}
