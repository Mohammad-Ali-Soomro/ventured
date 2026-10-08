import type { SourceLane } from "@/types/discovery";
import type { RightsState } from "@/components/ui/StatusChip";

export interface RawEvent {
  externalId: string;
  sourceUrl: string;
  lane: SourceLane;
  retrievedAt: string;
  title: string;
  payload: Record<string, unknown>;
  parserVersion?: string;
}

export interface CandidateDraft {
  canonicalName: string;
  aliases: string[];
  sourceLane: SourceLane;
  jurisdiction: string;
  category: string;
  sourceUrl: string;
  rawPayload: Record<string, unknown>;
  thesis: string;
  factors: Record<
    string,
    {
      score: number;
      note: string;
      evidenceUrl?: string;
    }
  >;
  rightsState: RightsState;
  ownerName?: string;
  nextAction?: string;
  nextActionDate?: string;
  deprioritized?: boolean;
  deprioritizedReason?: string;
}

export interface SourceAdapter {
  id: string; // e.g. "uspto", "ch11", "google_patents", "oak_point"
  label: string;
  lane: SourceLane;
  fetchSince(cursor?: string): Promise<RawEvent[]>;
  normalize(raw: RawEvent): CandidateDraft;
}
