import type { BrandRightsState, RightsState } from "@/components/ui/StatusChip";

export interface ResponsibleProfile {
  id: string;
  fullName: string;
  role: "owner" | "executive" | "operator";
}

export interface PortfolioBrandItem {
  id: string;
  name: string;
  slug: string;
  status: string;
  thesis: string;
  heroImageUrl: string;
  dataConfidence: "low" | "medium" | "high";
  responsibleProfile: ResponsibleProfile;
  rightsCompletenessPercent: number;
  openOpportunitiesCount: number;
  weakestRightsState: BrandRightsState;
  sampleData: boolean;
  lastReviewedAt: string | null;
  nextReviewAt: string | null;
}

export interface MatrixCellItem {
  id: string;
  brandId: string;
  brandName: string;
  category: string;
  territory: string;
  channel: string;
  state: BrandRightsState;
  sourceUrl: string | null;
  effectiveDate: string | null;
  notes?: string;
}

export interface BrandMatrixRow {
  brandId: string;
  brandName: string;
  slug: string;
  categories: Record<string, MatrixCellItem[]>;
}

export interface RightsExceptionItem {
  id: string;
  brandId: string;
  brandName: string;
  brandSlug: string;
  category: string;
  territory: string;
  channel: string;
  state: BrandRightsState;
  sourceUrl: string | null;
  effectiveDate: string | null;
  ownerName: string;
  ownerRole: string;
  sampleData: boolean;
}

export interface BrandDetailItem {
  id: string;
  name: string;
  slug: string;
  status: string;
  thesis: string;
  heroImageUrl: string;
  logoUrl: string | null;
  dataConfidence: "low" | "medium" | "high";
  responsibleProfile: ResponsibleProfile;
  lastReviewedAt: string | null;
  nextReviewAt: string | null;
  sampleData: boolean;
  heritageLinks: { title: string; url: string; verified: boolean; label: string }[];
  targetCategories: string[];
  rights: {
    id: string;
    category: string;
    territory: string;
    channel: string;
    state: BrandRightsState;
    sourceUrl: string | null;
    effectiveDate: string | null;
  }[];
  ipMatters: {
    id: string;
    kind: "trademark" | "copyright" | "domain";
    jurisdiction: string;
    referenceNumber: string;
    status: string;
    renewalDate: string | null;
    sourceUrl: string | null;
  }[];
  opportunities: {
    id: string;
    partnerName: string;
    type: string;
    stage: string;
    rightsState: RightsState;
    probabilityBand: string | null;
    nextAction: string | null;
    nextActionDate: string | null;
  }[];
  activityTimeline: {
    id: string;
    actorName: string;
    action: string;
    beforeSummary: string | null;
    afterSummary: string | null;
    timestamp: string;
  }[];
}

export const MATRIX_CATEGORIES = [
  "Apparel",
  "Accessories",
  "Home",
  "Beauty",
  "Entertainment",
  "Digital",
] as const;
