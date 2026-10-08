import type { OpportunityItem, PartnerDetailItem, OpportunityStage } from "@/types/deals";
import { isStageGatedForRights } from "@/types/deals";

// Initial Seed Opportunities (mirrors supabase/seed.sql)
const opportunitiesStore: OpportunityItem[] = [
  {
    id: "30000000-0000-0000-0000-000000000001",
    brandId: "10000000-0000-0000-0000-000000000001",
    brandName: "Ralph & Russo",
    brandSlug: "ralph-and-russo",
    brandHeroImageUrl: "/brands/ralph-and-russo.webp",
    partnerId: "20000000-0000-0000-0000-000000000001",
    partnerName: "Kering Eyewear S.p.A.",
    partnerType: "Luxury Eyewear Manufacturer",
    type: "Exclusive License",
    stage: "executed",
    rightsState: "cleared_for_authorized_outreach",
    ownerId: "00000000-0000-0000-0000-000000000001",
    ownerName: "Moses (CEO)",
    category: "Haute Couture & Luxury Eyewear",
    territory: "United States & Europe",
    estimatedDealSize: 1250000,
    royaltyRate: "12.5% net sales",
    probabilityBand: "100%",
    nextAction: "Execute formal trademark assignment escrow closing",
    nextActionDate: "2026-10-15",
    isOverdue: false,
    blocker: null,
    approvalRequired: true,
    sourceUrl: "https://ventured.com/deals/ralph-russo-kering",
    lastInteractionAt: "2 days ago",
    lastUpdatedAt: "2026-10-06T14:20:00Z",
    sampleData: true,
    notes: "Kering board ratified five-year minimum guarantee schedule with 3-year extension clause.",
  },
  {
    id: "30000000-0000-0000-0000-000000000002",
    brandId: "10000000-0000-0000-0000-000000000001",
    brandName: "Ralph & Russo",
    brandSlug: "ralph-and-russo",
    brandHeroImageUrl: "/brands/ralph-and-russo.webp",
    partnerId: "20000000-0000-0000-0000-000000000002",
    partnerName: "Inter Parfums, Inc.",
    partnerType: "Fragrance Prestige Master Licensee",
    type: "Master Fragrance License",
    stage: "negotiation",
    rightsState: "cleared_for_authorized_outreach",
    ownerId: "00000000-0000-0000-0000-000000000001",
    ownerName: "Moses (CEO)",
    category: "Fine Fragrance & Prestige Beauty",
    territory: "Global Travel Retail & North America",
    estimatedDealSize: 850000,
    royaltyRate: "9.0% with $300k advance",
    probabilityBand: "80%",
    nextAction: "Review revised royalty rate terms from Inter Parfums counsel",
    nextActionDate: "2026-10-18",
    isOverdue: false,
    blocker: null,
    approvalRequired: true,
    sourceUrl: "https://ventured.com/deals/ralph-russo-fragrance",
    lastInteractionAt: "1 day ago",
    lastUpdatedAt: "2026-10-07T11:00:00Z",
    sampleData: true,
    notes: "Inter Parfums proposed initial 2-SKU prestige launch targeting department stores and duty-free.",
  },
  {
    id: "30000000-0000-0000-0000-000000000003",
    brandId: "10000000-0000-0000-0000-000000000002",
    brandName: "Totokaelo",
    brandSlug: "totokaelo",
    brandHeroImageUrl: "/brands/totokaelo.webp",
    partnerId: "20000000-0000-0000-0000-000000000005",
    partnerName: "Nordstrom, Inc.",
    partnerType: "Department Store Retail Partner",
    type: "Retail Capsule Exclusive",
    stage: "proposal",
    rightsState: "cleared_for_authorized_outreach",
    ownerId: "00000000-0000-0000-0000-000000000002",
    ownerName: "Sarah Vance",
    category: "Architectural Apparel (Capsules)",
    territory: "United States",
    estimatedDealSize: 420000,
    royaltyRate: "14.0% wholesale margin",
    probabilityBand: "65%",
    nextAction: "Deliver wholesale margin schedule to David Kim",
    nextActionDate: "2026-10-20",
    isOverdue: false,
    blocker: null,
    approvalRequired: false,
    sourceUrl: "https://ventured.com/deals/totokaelo-nordstrom",
    lastInteractionAt: "3 days ago",
    lastUpdatedAt: "2026-10-05T09:30:00Z",
    sampleData: true,
    notes: "Curated 14-piece capsule collection proposed for NYC flagship and Nordstrom.com.",
  },
  {
    id: "30000000-0000-0000-0000-000000000004",
    brandId: "10000000-0000-0000-0000-000000000003",
    brandName: "Paco Jeans",
    brandSlug: "paco-jeans",
    brandHeroImageUrl: "/brands/paco-jeans.webp",
    partnerId: "20000000-0000-0000-0000-000000000003",
    partnerName: "Centric Brands LLC",
    partnerType: "Apparel Brand Conglomerate",
    type: "Master Denim License",
    stage: "outreach",
    rightsState: "cleared_for_authorized_outreach",
    ownerId: "00000000-0000-0000-0000-000000000003",
    ownerName: "Alex Mercer",
    category: "Denim Jeans & Jackets",
    territory: "North America",
    estimatedDealSize: 680000,
    royaltyRate: "8.5% net wholesale",
    probabilityBand: "40%",
    nextAction: "Introductory executive pitch with Mark Steinberg",
    nextActionDate: "2026-10-14",
    isOverdue: false,
    blocker: null,
    approvalRequired: false,
    sourceUrl: "https://ventured.com/deals/paco-centric",
    lastInteractionAt: "4 hours ago",
    lastUpdatedAt: "2026-10-08T10:15:00Z",
    sampleData: true,
    notes: "Positioned as 90s vintage denim revival targeting Gen Z streetwear via off-price and specialty.",
  },
  {
    id: "30000000-0000-0000-0000-000000000005",
    brandId: "10000000-0000-0000-0000-000000000003",
    brandName: "Paco Jeans",
    brandSlug: "paco-jeans",
    brandHeroImageUrl: "/brands/paco-jeans.webp",
    partnerId: "20000000-0000-0000-0000-000000000006",
    partnerName: "Marquee Brands",
    partnerType: "Brand Accelerator / Licensor",
    type: "Latin America Distribution",
    stage: "sourced",
    rightsState: "rights_need_confirmation",
    ownerId: "00000000-0000-0000-0000-000000000003",
    ownerName: "Alex Mercer",
    category: "Sneakers & Skate Shoes",
    territory: "Latin America",
    estimatedDealSize: 250000,
    royaltyRate: "7.0%",
    probabilityBand: "20%",
    nextAction: "Counsel must resolve Brazil INPI trademark cancellation conflict",
    nextActionDate: "2026-10-25",
    isOverdue: false,
    blocker: "Conflicting registry record in Brazil INPI docket 899124",
    approvalRequired: false,
    sourceUrl: "https://marcas.inpi.gov.br/paco-shoes",
    lastInteractionAt: "6 days ago",
    lastUpdatedAt: "2026-10-02T16:00:00Z",
    sampleData: true,
    notes: "Deal cannot move to outreach or proposal until Brazilian trademark is cleared by counsel.",
  },
  {
    id: "30000000-0000-0000-0000-000000000006",
    brandId: "10000000-0000-0000-0000-000000000004",
    brandName: "State Property",
    brandSlug: "state-property",
    brandHeroImageUrl: "/brands/state-property.webp",
    partnerId: "20000000-0000-0000-0000-000000000003",
    partnerName: "Centric Brands LLC",
    partnerType: "Apparel Brand Conglomerate",
    type: "Urban Jewelry & Accessories",
    stage: "qualified",
    rightsState: "rights_need_confirmation",
    ownerId: "00000000-0000-0000-0000-000000000001",
    ownerName: "Moses (CEO)",
    category: "Precious Jewelry & Timepieces",
    territory: "Global",
    estimatedDealSize: 310000,
    royaltyRate: "11.0%",
    probabilityBand: "35%",
    nextAction: "Obtain clean title confirmation from trademark examiner",
    nextActionDate: "2026-10-05", // OVERDUE!
    isOverdue: true,
    blocker: "US Patent & Trademark Office pending abandonment notice inquiry",
    approvalRequired: false,
    sourceUrl: "https://tsdr.uspto.gov/#caseNumber=86554433",
    lastInteractionAt: "4 days ago",
    lastUpdatedAt: "2026-10-04T13:40:00Z",
    sampleData: true,
    notes: "Overdue title review action. Stage progression is locked until rights confirmation.",
  },
  {
    id: "30000000-0000-0000-0000-000000000007",
    brandId: "10000000-0000-0000-0000-000000000005",
    brandName: "Destination Earth",
    brandSlug: "destination-earth",
    brandHeroImageUrl: "/brands/destination-earth.webp",
    partnerId: "20000000-0000-0000-0000-000000000004",
    partnerName: "Samsonite International S.A.",
    partnerType: "Luggage & Travel Equipment Licensor",
    type: "Outdoor Expedition Gear",
    stage: "sourced",
    rightsState: "owner_estate_to_identify",
    ownerId: "00000000-0000-0000-0000-000000000003",
    ownerName: "Alex Mercer",
    category: "Expedition Backpacks & Luggage",
    territory: "North America & Europe",
    estimatedDealSize: 520000,
    royaltyRate: "9.5%",
    probabilityBand: "15%",
    nextAction: "Trace probate records in Delaware bankruptcy court",
    nextActionDate: "2026-11-02",
    isOverdue: false,
    blocker: "Liquidating trust dissolved; successor estate unclear",
    approvalRequired: false,
    sourceUrl: "https://pacer.uscourts.gov/docket/2021-ch11-0941",
    lastInteractionAt: "8 days ago",
    lastUpdatedAt: "2026-09-30T10:00:00Z",
    sampleData: true,
    notes: "Successor entity search underway with external bankruptcy trustee.",
  },
  {
    id: "30000000-0000-0000-0000-000000000008",
    brandId: "10000000-0000-0000-0000-000000000005",
    brandName: "Destination Earth",
    brandSlug: "destination-earth",
    brandHeroImageUrl: "/brands/destination-earth.webp",
    partnerId: "20000000-0000-0000-0000-000000000004",
    partnerName: "Samsonite International S.A.",
    partnerType: "Luggage & Travel Equipment Licensor",
    type: "Global Luggage License",
    stage: "legal_review",
    rightsState: "cleared_for_authorized_outreach",
    ownerId: "00000000-0000-0000-0000-000000000001",
    ownerName: "Moses (CEO)",
    category: "Technical Outerwear & Luggage",
    territory: "Global",
    estimatedDealSize: 950000,
    royaltyRate: "10.0% net sales",
    probabilityBand: "90%",
    nextAction: "Final counsel sign-off on territory warranty carve-outs",
    nextActionDate: "2026-10-12",
    isOverdue: false,
    blocker: null,
    approvalRequired: true,
    sourceUrl: "https://ventured.com/deals/dest-earth-samsonite",
    lastInteractionAt: "12 hours ago",
    lastUpdatedAt: "2026-10-08T07:30:00Z",
    sampleData: true,
    notes: "Contractual license draft under review with Samsonite European legal division.",
  },
  {
    id: "30000000-0000-0000-0000-000000000009",
    brandId: "10000000-0000-0000-0000-000000000002",
    brandName: "Totokaelo",
    brandSlug: "totokaelo",
    brandHeroImageUrl: "/brands/totokaelo.webp",
    partnerId: "20000000-0000-0000-0000-000000000003",
    partnerName: "Centric Brands LLC",
    partnerType: "Apparel Brand Conglomerate",
    type: "North America Footwear Co-Brand",
    stage: "active",
    rightsState: "acquired_licensed",
    ownerId: "00000000-0000-0000-0000-000000000002",
    ownerName: "Sarah Vance",
    category: "Minimalist Footwear",
    territory: "North America",
    estimatedDealSize: 780000,
    royaltyRate: "8.0% with quarterly audit",
    probabilityBand: "100%",
    nextAction: "Collect Q3 POS sales audit report",
    nextActionDate: "2026-10-31",
    isOverdue: false,
    blocker: null,
    approvalRequired: false,
    sourceUrl: "https://ventured.com/deals/totokaelo-footwear",
    lastInteractionAt: "1 day ago",
    lastUpdatedAt: "2026-10-07T15:20:00Z",
    sampleData: true,
    notes: "Live active commercial license. Royalty reporting quarterly.",
  },
  {
    id: "30000000-0000-0000-0000-000000000010",
    brandId: "10000000-0000-0000-0000-000000000004",
    brandName: "State Property",
    brandSlug: "state-property",
    brandHeroImageUrl: "/brands/state-property.webp",
    partnerId: "20000000-0000-0000-0000-000000000006",
    partnerName: "Marquee Brands",
    partnerType: "Brand Accelerator / Licensor",
    type: "Urban Streetwear Capsule",
    stage: "qualified",
    rightsState: "signal_only",
    ownerId: "00000000-0000-0000-0000-000000000003",
    ownerName: "Alex Mercer",
    category: "Streetwear Accessories",
    territory: "United States",
    estimatedDealSize: 180000,
    royaltyRate: "6.5%",
    probabilityBand: "25%",
    nextAction: "Submit title audit request to external counsel",
    nextActionDate: "2026-11-05",
    isOverdue: false,
    blocker: "Signal only detected; no title diligence begun",
    approvalRequired: false,
    sourceUrl: "https://ventured.com/deals/state-property-marquee",
    lastInteractionAt: "5 days ago",
    lastUpdatedAt: "2026-10-03T18:00:00Z",
    sampleData: true,
    notes: "Early stage pipeline; locked from advancing past qualified until full rights diligence.",
  },
];

// Initial Seed Partners
const partnersStore: PartnerDetailItem[] = [
  {
    id: "20000000-0000-0000-0000-000000000001",
    name: "Kering Eyewear S.p.A.",
    type: "Luxury Eyewear Manufacturer",
    notes: "Global eyewear powerhouse with luxury distribution footprint across 100+ countries. Primary focus: high-end archival fashion labels.",
    contacts: [
      {
        id: "c-1",
        name: "Gianluca Moretti",
        email: "g.moretti@keringeyewear.com",
        role: "EVP Business Development",
      },
    ],
    opportunities: [],
    lastInteractionAt: "2 days ago",
    createdAt: "2026-01-15T00:00:00Z",
  },
  {
    id: "20000000-0000-0000-0000-000000000002",
    name: "Inter Parfums, Inc.",
    type: "Fragrance Prestige Master Licensee",
    notes: "Global fragrance developer producing prestige scents under long-term exclusive licenses. Strong travel retail network.",
    contacts: [
      {
        id: "c-2",
        name: "Claire Delacroix",
        email: "cdelacroix@interparfums.fr",
        role: "Global Licensing Director",
      },
    ],
    opportunities: [],
    lastInteractionAt: "1 day ago",
    createdAt: "2026-02-10T00:00:00Z",
  },
  {
    id: "20000000-0000-0000-0000-000000000003",
    name: "Centric Brands LLC",
    type: "Apparel Brand Conglomerate",
    notes: "Premier lifestyle collective designing and manufacturing apparel, accessories, and beauty across premier department and off-price retail.",
    contacts: [
      {
        id: "c-3",
        name: "Mark Steinberg",
        email: "msteinberg@centricbrands.com",
        role: "Senior Vice President Apparel",
      },
    ],
    opportunities: [],
    lastInteractionAt: "4 hours ago",
    createdAt: "2026-03-05T00:00:00Z",
  },
  {
    id: "20000000-0000-0000-0000-000000000004",
    name: "Samsonite International S.A.",
    type: "Luggage & Travel Equipment Licensor",
    notes: "Market leader in global luggage, backpacks, and utilitarian travel gear. Seeking technical expedition heritage brands.",
    contacts: [
      {
        id: "c-4",
        name: "Hanna Lindqvist",
        email: "hlindqvist@samsonite.com",
        role: "Head of Brand Collaborations",
      },
    ],
    opportunities: [],
    lastInteractionAt: "12 hours ago",
    createdAt: "2026-04-12T00:00:00Z",
  },
  {
    id: "20000000-0000-0000-0000-000000000005",
    name: "Nordstrom, Inc.",
    type: "Department Store Retail Partner",
    notes: "Leading fashion retailer operating luxury department stores in North America with dedicated designer capsule floors.",
    contacts: [
      {
        id: "c-5",
        name: "David Kim",
        email: "dkim@nordstrom.com",
        role: "VP Designer Buying",
      },
    ],
    opportunities: [],
    lastInteractionAt: "3 days ago",
    createdAt: "2026-05-20T00:00:00Z",
  },
  {
    id: "20000000-0000-0000-0000-000000000006",
    name: "Marquee Brands",
    type: "Brand Accelerator / Licensor",
    notes: "Active brand holding and management company specializing in lifestyle brand revival and multi-category licensing.",
    contacts: [
      {
        id: "c-6",
        name: "Elena Rostova",
        email: "erostova@marqueebrands.com",
        role: "Managing Director Licensing",
      },
    ],
    opportunities: [],
    lastInteractionAt: "5 days ago",
    createdAt: "2026-06-01T00:00:00Z",
  },
];

export function getOpportunitiesStore(): OpportunityItem[] {
  return opportunitiesStore;
}

export function getOpportunityByIdStore(id: string): OpportunityItem | null {
  return opportunitiesStore.find((o) => o.id === id) || null;
}

export function updateOpportunityStageStore(
  opportunityId: string,
  targetStage: OpportunityStage
): { success: boolean; error?: string; opportunity?: OpportunityItem; previousStage?: OpportunityStage } {
  const opp = opportunitiesStore.find((o) => o.id === opportunityId);
  if (!opp) {
    return { success: false, error: "Opportunity not found" };
  }

  // AGENTS.md Rule 3: Rights gating enforcement
  const gateCheck = isStageGatedForRights(targetStage, opp.rightsState);
  if (gateCheck.isBlocked) {
    return {
      success: false,
      error: `Rights Gate Violation: Opportunity cannot advance to "${targetStage}" stage while rights state is "${opp.rightsState}". Mark must be cleared_for_authorized_outreach or acquired_licensed first.`,
    };
  }

  const previousStage = opp.stage;
  opp.stage = targetStage;
  opp.lastUpdatedAt = new Date().toISOString();

  return { success: true, opportunity: opp, previousStage };
}

export function updateOpportunityNextActionStore(
  opportunityId: string,
  nextAction: string,
  nextActionDate: string
): { success: boolean; error?: string; opportunity?: OpportunityItem } {
  const opp = opportunitiesStore.find((o) => o.id === opportunityId);
  if (!opp) {
    return { success: false, error: "Opportunity not found" };
  }

  opp.nextAction = nextAction;
  opp.nextActionDate = nextActionDate;
  opp.isOverdue = false;
  opp.lastUpdatedAt = new Date().toISOString();

  return { success: true, opportunity: opp };
}

export function getPartnersStore(): PartnerDetailItem[] {
  return partnersStore.map((partner) => {
    const linked = opportunitiesStore.filter((o) => o.partnerId === partner.id);
    return {
      ...partner,
      opportunities: linked,
    };
  });
}

export function getPartnerByIdStore(id: string): PartnerDetailItem | null {
  const partner = partnersStore.find((p) => p.id === id);
  if (!partner) return null;
  const linked = opportunitiesStore.filter((o) => o.partnerId === partner.id);
  return {
    ...partner,
    opportunities: linked,
  };
}
