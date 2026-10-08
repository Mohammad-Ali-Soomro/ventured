import type { RightsState } from "@/components/ui/StatusChip";

export type SourceLane = "bankruptcy" | "trademark_event" | "patent_event" | "asset_lead";

export interface FactorDetail {
  dimension: string;
  label: string;
  weight: number; // e.g. 20, 15, 10, 5
  score: number; // 0 to 100
  weightedScore: number; // score * (weight / 100)
  note: string;
  evidenceUrl?: string;
  isMissingEvidence: boolean;
}

export interface CandidateEvidenceSource {
  id: string;
  title: string;
  sourceUrl: string;
  retrievedAt: string;
  lane: SourceLane;
  verified: boolean;
}

export interface CandidateActivityLog {
  id: string;
  actor: string;
  action: string;
  timestamp: string;
  note?: string;
}

export interface MarketCandidateItem {
  id: string;
  canonicalName: string;
  aliases: string[];
  sourceLane: SourceLane;
  sourceUrl: string;
  jurisdiction: string;
  category: string;
  rightsState: RightsState;
  status: string;
  owner: string;
  nextAction: string;
  nextActionDate: string;
  globalBrandPotential: number; // 0 to 100
  scoreConfidence: number; // 0 to 1
  thresholdLabel: string;
  thesis: string;
  blockedReason?: string | null;
  deprioritized: boolean;
  deprioritizedReason?: string | null;
  sampleData: boolean;
  eventDate: string;
  evidenceSources: CandidateEvidenceSource[];
  factors: Record<string, FactorDetail>;
  activity: CandidateActivityLog[];
}

export interface WatchlistItem {
  id: string;
  name: string;
  owner: string;
  criteria: Record<string, unknown>;
  source: string;
  lastRefreshedAt: string;
  nextReviewAt: string;
  itemCount: number;
}

export interface ConnectorItem {
  id: string;
  adapterId: string;
  name: string;
  kind: string;
  lane: SourceLane;
  status: "active" | "degraded" | "error";
  lastSuccessAt: string | null;
  itemsProcessed: number;
  lastError: string | null;
  latencyMs: number | null;
  retryState: string | null;
  owner: string;
  isImportOnly: boolean;
}

export interface WeeklyDigestData {
  highConfidenceCount: number;
  highConfidenceHighlight: string;
  movementSinceLastWeek: string;
  blockedRightsCount: number;
  decisionsNeededCount: number;
}

export const FACTOR_DEFINITIONS = [
  { dimension: "distinctive_brand_equity", label: "Distinctive brand equity", weight: 20 },
  { dimension: "cross_market_recognition", label: "Cross-market recognition", weight: 15 },
  { dimension: "category_extension_potential", label: "Category-extension potential", weight: 15 },
  { dimension: "licensing_fit", label: "Licensing fit", weight: 15 },
  { dimension: "rights_transaction_clarity", label: "Rights and transaction clarity", weight: 20 },
  { dimension: "economic_operational_feasibility", label: "Economic and operational feasibility", weight: 10 },
  { dimension: "evidence_confidence", label: "Evidence confidence", weight: 5 },
] as const;

export type FactorDimensionKey = (typeof FACTOR_DEFINITIONS)[number]["dimension"];
