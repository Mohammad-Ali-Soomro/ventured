import type { CandidateDraft } from "./adapters/types";

const LEGAL_SUFFIXES = [
  "inc",
  "incorporated",
  "llc",
  "l l c",
  "corp",
  "corporation",
  "ltd",
  "limited",
  "co",
  "company",
  "holdings",
  "holding",
  "group",
  "enterprises",
  "operating company",
  "liquidating trust",
  "debtor estate",
  "trustee",
  "plc",
];

export function normalizeBrandName(name: string): string {
  if (!name) return "";
  let clean = name.toLowerCase().trim();

  // Strip punctuation and special characters
  clean = clean.replace(/[.,/#!$%^&*;:{}=\-_`~()'"?]/g, " ");

  // Collapse spaces
  clean = clean.replace(/\s+/g, " ").trim();

  // Strip legal suffixes
  const words = clean.split(" ");
  const filtered = words.filter((w) => !LEGAL_SUFFIXES.includes(w));
  return (filtered.length > 0 ? filtered.join(" ") : clean).trim();
}

/**
 * Computes character trigram similarity (Dice coefficient) between two strings.
 * Returns a value between 0.0 and 1.0.
 */
export function computeTrigramSimilarity(a: string, b: string): number {
  const normA = normalizeBrandName(a);
  const normB = normalizeBrandName(b);

  if (normA === normB) return 1.0;
  if (!normA || !normB) return 0.0;
  if (normA.includes(normB) || normB.includes(normA)) {
    const minLen = Math.min(normA.length, normB.length);
    const maxLen = Math.max(normA.length, normB.length);
    return Math.max(0.85, minLen / maxLen);
  }

  const getTrigrams = (s: string): Set<string> => {
    const set = new Set<string>();
    const padded = `  ${s}  `;
    for (let i = 0; i < padded.length - 2; i++) {
      set.add(padded.slice(i, i + 3));
    }
    return set;
  };

  const setA = getTrigrams(normA);
  const setB = getTrigrams(normB);

  let intersection = 0;
  for (const tri of setA) {
    if (setB.has(tri)) intersection++;
  }

  const total = setA.size + setB.size;
  return total === 0 ? 0 : (2 * intersection) / total;
}

export interface EntityResolutionResult {
  isMatch: boolean;
  matchTargetIndex: number;
  matchConfidence: number;
  mergedDraft?: CandidateDraft;
}

/**
 * Resolves a new candidate draft against a list of existing candidates.
 * Merges aliases, evidence links, and updates match confidence if similarity >= 0.82.
 */
export function resolveEntity(
  draft: CandidateDraft,
  existingList: CandidateDraft[]
): EntityResolutionResult {
  let highestScore = 0;
  let bestIndex = -1;

  for (let i = 0; i < existingList.length; i++) {
    const existing = existingList[i];
    const scoreCanonical = computeTrigramSimilarity(draft.canonicalName, existing.canonicalName);

    // Also check aliases
    let aliasMax = 0;
    for (const alias of existing.aliases) {
      const s = computeTrigramSimilarity(draft.canonicalName, alias);
      if (s > aliasMax) aliasMax = s;
    }

    const currentScore = Math.max(scoreCanonical, aliasMax);
    if (currentScore > highestScore) {
      highestScore = currentScore;
      bestIndex = i;
    }
  }

  if (highestScore >= 0.82 && bestIndex !== -1) {
    const target = existingList[bestIndex];
    // Merge aliases
    const combinedAliases = Array.from(
      new Set([
        ...target.aliases,
        ...draft.aliases,
        draft.canonicalName,
        target.canonicalName,
      ])
    ).filter((a) => a.toLowerCase() !== target.canonicalName.toLowerCase());

    const mergedDraft: CandidateDraft = {
      ...target,
      aliases: combinedAliases,
      thesis: target.thesis || draft.thesis,
      // Merge factors prioritizing highest score / richest evidence
      factors: {
        ...target.factors,
        ...draft.factors,
      },
    };

    return {
      isMatch: true,
      matchTargetIndex: bestIndex,
      matchConfidence: Number(highestScore.toFixed(3)),
      mergedDraft,
    };
  }

  return {
    isMatch: false,
    matchTargetIndex: -1,
    matchConfidence: 1.0,
  };
}
