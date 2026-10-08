export interface Gate1Input {
  markName: string;
  classes: number[];
  goodsAndServices?: string;
  owner?: string;
  lane: string;
  knownActiveBrands?: string[];
  similarityConfidence?: number;
}

export interface Gate1Result {
  deprioritized: boolean;
  reason?: string;
  categoryTag?: "generic" | "industrial_only" | "no_consumer_evidence" | "active_owner_conflict" | "unclear_match" | "active_brand_conflict";
}

// Known generic consumer words that cannot function as distinctive brand IP
const GENERIC_TERMS = new Set([
  "DENIM",
  "JEANS",
  "APPAREL",
  "SHOES",
  "CLOTHING",
  "LUXURY LEATHER",
  "COLD COFFEE",
  "STANDARD SHOES",
  "COTTON SHIRTS",
  "GENERAL MERCHANDISE",
  "TOWELS",
  "WATER BOTTLE",
]);

// Non-consumer purely industrial trademark classes
const INDUSTRIAL_ONLY_CLASSES = new Set([1, 2, 4, 6, 7, 11, 12, 17, 19, 40]);

// Consumer trademark classes
const CONSUMER_CLASSES = new Set([3, 9, 14, 18, 20, 21, 24, 25, 28, 30, 32, 33, 35, 43]);

const DEFAULT_ACTIVE_BRANDS = [
  "RALPH & RUSSO",
  "RALPH AND RUSSO",
  "TOTOKAELO",
  "PACO JEANS",
  "STATE PROPERTY",
  "DESTINATION EARTH",
];

export function evaluateGate1(input: Gate1Input): Gate1Result {
  const upperName = input.markName.trim().toUpperCase();
  const cleanName = upperName.replace(/[^A-Z0-9\s]/g, "").trim();

  // 1. Generic term check
  if (GENERIC_TERMS.has(cleanName) || GENERIC_TERMS.has(upperName)) {
    return {
      deprioritized: true,
      reason: `Generic mark: '${input.markName}' is a generic descriptor lacking distinctive trademark source identification.`,
      categoryTag: "generic",
    };
  }

  // 2. Conflict with known active brands
  const activeBrands = input.knownActiveBrands || DEFAULT_ACTIVE_BRANDS;
  for (const active of activeBrands) {
    if (cleanName === active || upperName === active) {
      return {
        deprioritized: true,
        reason: `Active brand conflict: Exact match with existing active brand mark '${active}'.`,
        categoryTag: "active_brand_conflict",
      };
    }
  }

  // 3. Industrial-only classes check
  const hasOnlyIndustrialClasses =
    input.classes.length > 0 &&
    input.classes.every((c) => INDUSTRIAL_ONLY_CLASSES.has(c)) &&
    !input.classes.some((c) => CONSUMER_CLASSES.has(c));

  if (hasOnlyIndustrialClasses) {
    return {
      deprioritized: true,
      reason: `Industrial-only registration: Mark registered exclusively in industrial/B2B classes (${input.classes.join(", ")}) with no consumer retail application.`,
      categoryTag: "industrial_only",
    };
  }

  // 4. No consumer-brand evidence check
  const text = (input.goodsAndServices || "").toLowerCase();
  const isIndustrialText =
    text.includes("valve") ||
    text.includes("pipe coupling") ||
    text.includes("hydraulic") ||
    text.includes("actuator") ||
    text.includes("corrosion shield") ||
    text.includes("raw chemical");

  if (isIndustrialText && !input.classes.some((c) => CONSUMER_CLASSES.has(c))) {
    return {
      deprioritized: true,
      reason: "No consumer-brand evidence: Specification describes industrial components with zero consumer retail affinity.",
      categoryTag: "no_consumer_evidence",
    };
  }

  // 5. Unclear entity matching
  if (typeof input.similarityConfidence === "number" && input.similarityConfidence < 0.6) {
    return {
      deprioritized: true,
      reason: `Unclear entity matching: Match confidence is ${(input.similarityConfidence * 100).toFixed(0)}%, below the 60% resolution threshold.`,
      categoryTag: "unclear_match",
    };
  }

  // 6. Active owner / non-abandoned commercial enterprise
  const ownerUpper = (input.owner || "").toUpperCase();
  if (
    ownerUpper.includes("ACTIVE OPERATING") ||
    ownerUpper.includes("CURRENT SUBSIDIARY") ||
    ownerUpper.includes("BARNES & NOBLE")
  ) {
    return {
      deprioritized: true,
      reason: `Owner still in commercial use: Entity '${input.owner}' retains active ongoing operations.`,
      categoryTag: "active_owner_conflict",
    };
  }

  return {
    deprioritized: false,
  };
}
