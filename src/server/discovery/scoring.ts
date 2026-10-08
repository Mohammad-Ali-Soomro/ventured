import { FACTOR_DEFINITIONS, type FactorDetail } from "@/types/discovery";

export interface FactorInputItem {
  score?: number | null;
  note?: string | null;
  evidenceUrl?: string | null;
}

export interface ScoringReconciliation {
  globalBrandPotential: number; // 0 to 100 (weighted sum)
  scoreConfidence: number; // 0.0 to 1.0
  thresholdLabel: string;
  missingEvidenceCount: number;
  factors: Record<string, FactorDetail>;
  isExecutivePacket: boolean;
  quietDisclaimer: string;
}

export function computeGlobalBrandPotential(
  rawFactors: Record<string, FactorInputItem>
): ScoringReconciliation {
  let weightedSum = 0;
  let missingCount = 0;
  let evidenceScoreSum = 0;
  const factors: Record<string, FactorDetail> = {};

  for (const def of FACTOR_DEFINITIONS) {
    const raw = rawFactors[def.dimension] || rawFactors[def.dimension.toLowerCase()];
    const hasScore = typeof raw?.score === "number" && !isNaN(raw.score);
    const scoreVal = hasScore ? Math.max(0, Math.min(100, raw.score!)) : 0;
    const hasEvidence = Boolean(raw?.evidenceUrl && raw.evidenceUrl.trim().length > 0);
    const hasNote = Boolean(raw?.note && raw.note.trim().length > 0);

    const isMissing = !hasScore || (!hasEvidence && !hasNote);
    if (isMissing) {
      missingCount++;
    }

    const weightedScore = Number(((scoreVal * def.weight) / 100).toFixed(2));
    weightedSum += weightedScore;

    if (hasEvidence) {
      evidenceScoreSum += 1.0;
    } else if (hasNote) {
      evidenceScoreSum += 0.5;
    }

    factors[def.dimension] = {
      dimension: def.dimension,
      label: def.label,
      weight: def.weight,
      score: scoreVal,
      weightedScore,
      note: raw?.note || (isMissing ? "Missing evidence: no verification record logged." : ""),
      evidenceUrl: raw?.evidenceUrl || undefined,
      isMissingEvidence: isMissing,
    };
  }

  // Round GBP to 1 decimal place (0 to 100)
  const gbp = Math.round(weightedSum * 10) / 10;

  // Compute confidence (0.0 to 1.0)
  // Max possible evidence points is 7
  // Base confidence starts from evidence ratio, penalized by missing dimensions
  const rawConfidence = evidenceScoreSum / FACTOR_DEFINITIONS.length;
  const penalty = missingCount * 0.12;
  const scoreConfidence = Math.max(0.1, Math.min(1.0, Math.round((rawConfidence - penalty) * 100) / 100));

  // Thresholds strictly mapped per Prompt 5:
  // 0 to 49: Archive or monitor
  // 50 to 69: Research watchlist
  // 70 to 84: Human commercial plus preliminary legal diligence
  // 85 to 100: Executive review packet
  let thresholdLabel = "Archive or monitor";
  if (gbp >= 85) {
    thresholdLabel = "Executive review packet";
  } else if (gbp >= 70) {
    thresholdLabel = "Human commercial plus preliminary legal diligence";
  } else if (gbp >= 50) {
    thresholdLabel = "Research watchlist";
  }

  return {
    globalBrandPotential: gbp,
    scoreConfidence,
    thresholdLabel,
    missingEvidenceCount: missingCount,
    factors,
    isExecutivePacket: gbp >= 85,
    quietDisclaimer: "Score does not mean the asset is available.",
  };
}
