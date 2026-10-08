import type { RightsState } from "@/components/ui/StatusChip";

export type OpportunityStage =
  | "sourced"
  | "qualified"
  | "outreach"
  | "discovery"
  | "proposal"
  | "negotiation"
  | "legal_review"
  | "executed"
  | "active";

export const OPPORTUNITY_STAGES: { id: OpportunityStage; label: string; order: number }[] = [
  { id: "sourced", label: "Sourced", order: 1 },
  { id: "qualified", label: "Qualified", order: 2 },
  { id: "outreach", label: "Outreach", order: 3 },
  { id: "discovery", label: "Discovery", order: 4 },
  { id: "proposal", label: "Proposal", order: 5 },
  { id: "negotiation", label: "Negotiation", order: 6 },
  { id: "legal_review", label: "Legal Review", order: 7 },
  { id: "executed", label: "Executed", order: 8 },
  { id: "active", label: "Active", order: 9 },
];

/**
 * AGENTS.md Rule 3: Rights gating.
 * "A deal cannot move to proposal or outreach unless its rights state is
 * cleared_for_authorized_outreach or acquired_licensed. Enforce this in the database AND the UI."
 */
export const GATED_STAGES: OpportunityStage[] = [
  "outreach",
  "proposal",
  "negotiation",
  "legal_review",
  "executed",
  "active",
];

export function isStageGatedForRights(stage: OpportunityStage, rightsState: RightsState): {
  isBlocked: boolean;
  reason?: string;
} {
  const isGatedStage = GATED_STAGES.includes(stage);
  const isCleared =
    rightsState === "cleared_for_authorized_outreach" || rightsState === "acquired_licensed";

  if (isGatedStage && !isCleared) {
    return {
      isBlocked: true,
      reason: "Rights need confirmation before this deal can progress.",
    };
  }

  return { isBlocked: false };
}

export interface OpportunityContact {
  id: string;
  name: string;
  email: string;
  role: string;
}

export interface OpportunityPartner {
  id: string;
  name: string;
  type: string;
  notes?: string;
  contacts: OpportunityContact[];
}

export interface OpportunityItem {
  id: string;
  brandId: string;
  brandName: string;
  brandSlug: string;
  brandHeroImageUrl: string;
  partnerId: string;
  partnerName: string;
  partnerType: string;
  type: string;
  stage: OpportunityStage;
  rightsState: RightsState;
  ownerId: string;
  ownerName: string;
  category: string;
  territory: string;
  estimatedDealSize?: number | null;
  royaltyRate?: string | null;
  probabilityBand: string;
  nextAction?: string | null;
  nextActionDate?: string | null;
  isOverdue?: boolean;
  blocker?: string | null;
  approvalRequired: boolean;
  sourceUrl?: string | null;
  lastInteractionAt: string;
  lastUpdatedAt: string;
  sampleData: boolean;
  notes?: string;
}

export interface PartnerDetailItem {
  id: string;
  name: string;
  type: string;
  notes: string;
  contacts: OpportunityContact[];
  opportunities: OpportunityItem[];
  lastInteractionAt: string;
  createdAt: string;
}
