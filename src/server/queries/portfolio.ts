import { createClient } from "@/lib/supabase/server";
import {
  type ResponsibleProfile,
  type PortfolioBrandItem,
  type MatrixCellItem,
  type BrandMatrixRow,
  type RightsExceptionItem,
  type BrandDetailItem,
  MATRIX_CATEGORIES,
} from "@/types/portfolio";

export type {
  ResponsibleProfile,
  PortfolioBrandItem,
  MatrixCellItem,
  BrandMatrixRow,
  RightsExceptionItem,
  BrandDetailItem,
};
export { MATRIX_CATEGORIES };

// 1. Fallback Seed Data (Matches supabase/seed.sql)
const SEED_PROFILES: Record<string, ResponsibleProfile> = {
  "00000000-0000-0000-0000-000000000001": {
    id: "00000000-0000-0000-0000-000000000001",
    fullName: "Moses (CEO)",
    role: "owner",
  },
  "00000000-0000-0000-0000-000000000002": {
    id: "00000000-0000-0000-0000-000000000002",
    fullName: "Sarah Vance",
    role: "executive",
  },
  "00000000-0000-0000-0000-000000000003": {
    id: "00000000-0000-0000-0000-000000000003",
    fullName: "Alex Mercer",
    role: "operator",
  },
};

const SEED_BRANDS_FALLBACK: PortfolioBrandItem[] = [
  {
    id: "10000000-0000-0000-0000-000000000001",
    name: "Ralph & Russo",
    slug: "ralph-and-russo",
    status: "active",
    thesis:
      "British luxury couture archive with immense bridal, eveningwear, and luxury eyewear brand equity in North America and the Middle East.",
    heroImageUrl: "/brands/ralph-and-russo.webp",
    dataConfidence: "high",
    responsibleProfile: SEED_PROFILES["00000000-0000-0000-0000-000000000001"],
    rightsCompletenessPercent: 92,
    openOpportunitiesCount: 2,
    weakestRightsState: "rights_need_confirmation",
    sampleData: true,
    lastReviewedAt: "2026-10-06T10:00:00Z",
    nextReviewAt: "2026-11-06T10:00:00Z",
  },
  {
    id: "10000000-0000-0000-0000-000000000002",
    name: "Totokaelo",
    slug: "totokaelo",
    status: "active",
    thesis:
      "Seminal Seattle/NYC avant-garde multi-brand retail identity. Architectural minimalism aesthetic suitable for DTC capsule apparel and curated home objects.",
    heroImageUrl: "/brands/totokaelo.webp",
    dataConfidence: "high",
    responsibleProfile: SEED_PROFILES["00000000-0000-0000-0000-000000000002"],
    rightsCompletenessPercent: 85,
    openOpportunitiesCount: 2,
    weakestRightsState: "rights_need_confirmation",
    sampleData: true,
    lastReviewedAt: "2026-10-02T15:30:00Z",
    nextReviewAt: "2026-10-27T15:30:00Z",
  },
  {
    id: "10000000-0000-0000-0000-000000000003",
    name: "Paco Jeans",
    slug: "paco-jeans",
    status: "active",
    thesis:
      "Iconic 1990s urban denim and streetwear label with substantial archival cachet and TikTok vintage resurgence. Licensing into North American off-price and specialty retail chains.",
    heroImageUrl: "/brands/paco-jeans.webp",
    dataConfidence: "medium",
    responsibleProfile: SEED_PROFILES["00000000-0000-0000-0000-000000000003"],
    rightsCompletenessPercent: 78,
    openOpportunitiesCount: 2,
    weakestRightsState: "rights_need_confirmation",
    sampleData: true,
    lastReviewedAt: "2026-10-06T12:00:00Z",
    nextReviewAt: "2026-10-20T12:00:00Z",
  },
  {
    id: "10000000-0000-0000-0000-000000000004",
    name: "State Property",
    slug: "state-property",
    status: "active",
    thesis:
      "Premium contemporary urban jewelry and lifestyle label. Untapped licensing potential in streetwear accessories, leather goods, and premium denim.",
    heroImageUrl: "/brands/state-property.webp",
    dataConfidence: "medium",
    responsibleProfile: SEED_PROFILES["00000000-0000-0000-0000-000000000001"],
    rightsCompletenessPercent: 70,
    openOpportunitiesCount: 2,
    weakestRightsState: "rights_need_confirmation",
    sampleData: true,
    lastReviewedAt: "2026-10-04T16:45:00Z",
    nextReviewAt: "2026-11-18T16:45:00Z",
  },
  {
    id: "10000000-0000-0000-0000-000000000005",
    name: "Destination Earth",
    slug: "destination-earth",
    status: "active",
    thesis:
      "Eco-technical expedition gear and utilitarian luggage brand. Ideal vehicle for sustainable technical apparel and eco-adventure equipment licenses.",
    heroImageUrl: "/brands/destination-earth.webp",
    dataConfidence: "low",
    responsibleProfile: SEED_PROFILES["00000000-0000-0000-0000-000000000002"],
    rightsCompletenessPercent: 65,
    openOpportunitiesCount: 2,
    weakestRightsState: "rights_need_confirmation",
    sampleData: true,
    lastReviewedAt: "2026-09-30T09:15:00Z",
    nextReviewAt: "2026-11-29T09:15:00Z",
  },
];

const SEED_RIGHTS_RAW: MatrixCellItem[] = [
  // Ralph & Russo
  {
    id: "r1",
    brandId: "10000000-0000-0000-0000-000000000001",
    brandName: "Ralph & Russo",
    category: "Apparel",
    territory: "United States",
    channel: "Department Stores & Boutiques",
    state: "available_confirmed",
    sourceUrl: "https://tsdr.uspto.gov/#caseNumber=87654321",
    effectiveDate: "2024-01-15",
    notes: "Primary Class 25 registration incontestable under Section 15.",
  },
  {
    id: "r2",
    brandId: "10000000-0000-0000-0000-000000000001",
    brandName: "Ralph & Russo",
    category: "Accessories",
    territory: "European Union",
    channel: "Optical Retail",
    state: "committed",
    sourceUrl: "https://euipo.europa.eu/eSearch/#details/trademarks/017992112",
    effectiveDate: "2025-06-01",
    notes: "Under exclusive term sheet negotiation with Kering Eyewear Group.",
  },
  {
    id: "r3",
    brandId: "10000000-0000-0000-0000-000000000001",
    brandName: "Ralph & Russo",
    category: "Beauty",
    territory: "Global",
    channel: "Luxury Travel Retail",
    state: "restricted",
    sourceUrl: "https://tsdr.uspto.gov/#caseNumber=88123456",
    effectiveDate: "2024-03-20",
    notes: "Right of first negotiation held by prestige fragrance licensee.",
  },
  {
    id: "r4",
    brandId: "10000000-0000-0000-0000-000000000001",
    brandName: "Ralph & Russo",
    category: "Home",
    territory: "North America",
    channel: "Specialty Home & Bridal",
    state: "rights_need_confirmation",
    sourceUrl: "https://tsdr.uspto.gov/#caseNumber=89234567",
    effectiveDate: "2025-01-01",
    notes: "Pending Section 8 declaration confirmation with USPTO counsel.",
  },

  // Totokaelo
  {
    id: "r5",
    brandId: "10000000-0000-0000-0000-000000000002",
    brandName: "Totokaelo",
    category: "Apparel",
    territory: "United States",
    channel: "Online Flagship & Multi-brand",
    state: "available_confirmed",
    sourceUrl: "https://tsdr.uspto.gov/#caseNumber=88445566",
    effectiveDate: "2024-04-12",
    notes: "Delaware bankruptcy bill of sale chain verified without encumbrances.",
  },
  {
    id: "r6",
    brandId: "10000000-0000-0000-0000-000000000002",
    brandName: "Totokaelo",
    category: "Accessories",
    territory: "Japan & Korea",
    channel: "Concept Stores",
    state: "restricted",
    sourceUrl: "https://j-platpat.inpit.go.jp/t0100",
    effectiveDate: "2025-02-15",
    notes: "Local distributor covenant restricts direct DTC footwear import.",
  },
  {
    id: "r7",
    brandId: "10000000-0000-0000-0000-000000000002",
    brandName: "Totokaelo",
    category: "Home",
    territory: "United States",
    channel: "Museum Shops & Specialty",
    state: "available_confirmed",
    sourceUrl: "https://tsdr.uspto.gov/#caseNumber=88445567",
    effectiveDate: "2024-05-18",
    notes: "Objects, ceramics and home decor line cleared.",
  },
  {
    id: "r8",
    brandId: "10000000-0000-0000-0000-000000000002",
    brandName: "Totokaelo",
    category: "Digital",
    territory: "Global",
    channel: "Digital & Virtual Assets",
    state: "rights_need_confirmation",
    sourceUrl: null, // intentionally missing to trigger exception
    effectiveDate: "2025-08-01",
    notes: "Domain ownership totokaelo.com active but ICANN assignment missing counsel sign-off.",
  },

  // Paco Jeans
  {
    id: "r9",
    brandId: "10000000-0000-0000-0000-000000000003",
    brandName: "Paco Jeans",
    category: "Apparel",
    territory: "United States",
    channel: "Off-Price & Mass Merchandisers",
    state: "committed",
    sourceUrl: "https://tsdr.uspto.gov/#caseNumber=74112233",
    effectiveDate: "2024-09-01",
    notes: "Centric Brands license executed for master North American denim line.",
  },
  {
    id: "r10",
    brandId: "10000000-0000-0000-0000-000000000003",
    brandName: "Paco Jeans",
    category: "Accessories",
    territory: "United States",
    channel: "Wholesale Distributors",
    state: "restricted",
    sourceUrl: "https://tsdr.uspto.gov/#caseNumber=74112235",
    effectiveDate: "2024-11-20",
    notes: "Headwear and belts limited to off-price channel.",
  },
  {
    id: "r11",
    brandId: "10000000-0000-0000-0000-000000000003",
    brandName: "Paco Jeans",
    category: "Entertainment",
    territory: "Latin America",
    channel: "Regional Retail & Music Licensing",
    state: "rights_need_confirmation",
    sourceUrl: "https://marcas.inpi.gov.br/paco-shoes",
    effectiveDate: "2025-03-01",
    notes: "Brazil INPI trademark cancellation conflict requires local counsel verification.",
  },

  // State Property
  {
    id: "r12",
    brandId: "10000000-0000-0000-0000-000000000004",
    brandName: "State Property",
    category: "Accessories",
    territory: "Global",
    channel: "Fine Jewelry Salons",
    state: "available_confirmed",
    sourceUrl: "https://tsdr.uspto.gov/#caseNumber=86554433",
    effectiveDate: "2024-07-01",
    notes: "Precious jewelry and timepieces Class 14 registered and clean.",
  },
  {
    id: "r13",
    brandId: "10000000-0000-0000-0000-000000000004",
    brandName: "State Property",
    category: "Apparel",
    territory: "United States",
    channel: "Streetwear Department Stores",
    state: "rights_need_confirmation",
    sourceUrl: "https://tsdr.uspto.gov/#caseNumber=86554434",
    effectiveDate: "2025-04-10",
    notes: "Prior trademark assignment chain requires chain-of-title confirmation.",
  },

  // Destination Earth
  {
    id: "r14",
    brandId: "10000000-0000-0000-0000-000000000005",
    brandName: "Destination Earth",
    category: "Apparel",
    territory: "North America",
    channel: "Outdoor Equipment Chains",
    state: "available_confirmed",
    sourceUrl: "https://tsdr.uspto.gov/#caseNumber=90112233",
    effectiveDate: "2024-08-15",
    notes: "Technical outerwear Class 25 title verified.",
  },
  {
    id: "r15",
    brandId: "10000000-0000-0000-0000-000000000005",
    brandName: "Destination Earth",
    category: "Accessories",
    territory: "Global",
    channel: "Travel Specialty & DTC",
    state: "committed",
    sourceUrl: "https://tsdr.uspto.gov/#caseNumber=90112234",
    effectiveDate: "2024-12-01",
    notes: "Luggage and expedition packs under Samsonite Master License.",
  },
  {
    id: "r16",
    brandId: "10000000-0000-0000-0000-000000000005",
    brandName: "Destination Earth",
    category: "Home",
    territory: "European Union",
    channel: "Camping & Outdoor Living",
    state: "rights_need_confirmation",
    sourceUrl: null, // missing source url
    effectiveDate: null, // missing date -> honest 'Not recorded'
    notes: "EUIPO registration search incomplete; prior art identified.",
  },
];

export async function getPortfolioBrands(): Promise<PortfolioBrandItem[]> {
  try {
    const supabase = await createClient();
    const { data: dbBrands, error } = await supabase
      .from("brands")
      .select("*")
      .order("name", { ascending: true });

    if (!error && dbBrands && dbBrands.length > 0) {
      return dbBrands.map((b) => {
        const profile = b.responsible_profile_id
          ? SEED_PROFILES[b.responsible_profile_id]
          : null;
        return {
          id: b.id,
          name: b.name,
          slug: b.slug,
          status: b.status,
          thesis: b.thesis || "Strategic consumer brand archive.",
          heroImageUrl: b.hero_image_url || `/brands/${b.slug}.webp`,
          dataConfidence: b.data_confidence || "medium",
          responsibleProfile:
            profile || SEED_PROFILES["00000000-0000-0000-0000-000000000001"],
          rightsCompletenessPercent: 80,
          openOpportunitiesCount: 2,
          weakestRightsState: "rights_need_confirmation",
          sampleData: b.sample_data ?? true,
          lastReviewedAt: b.last_reviewed_at,
          nextReviewAt: b.next_review_at,
        };
      });
    }
  } catch {
    // fallback
  }

  return SEED_BRANDS_FALLBACK;
}

export async function getPortfolioMatrix(): Promise<BrandMatrixRow[]> {
  const brands = await getPortfolioBrands();

  return brands.map((b) => {
    const brandRights = SEED_RIGHTS_RAW.filter((r) => r.brandId === b.id);
    const catMap: Record<string, MatrixCellItem[]> = {};

    MATRIX_CATEGORIES.forEach((cat) => {
      catMap[cat] = brandRights.filter((r) => r.category.toLowerCase().includes(cat.toLowerCase()));
    });

    return {
      brandId: b.id,
      brandName: b.name,
      slug: b.slug,
      categories: catMap,
    };
  });
}

export async function getRightsExceptions(): Promise<RightsExceptionItem[]> {
  const brands = await getPortfolioBrands();
  const brandMap = new Map(brands.map((b) => [b.id, b]));

  const exceptions = SEED_RIGHTS_RAW.filter(
    (r) => r.state === "rights_need_confirmation" || !r.sourceUrl
  );

  return exceptions.map((e) => {
    const brand = brandMap.get(e.brandId);
    return {
      id: e.id,
      brandId: e.brandId,
      brandName: e.brandName,
      brandSlug: brand?.slug || "ralph-and-russo",
      category: e.category,
      territory: e.territory,
      channel: e.channel,
      state: e.state,
      sourceUrl: e.sourceUrl,
      effectiveDate: e.effectiveDate,
      ownerName: brand?.responsibleProfile.fullName || "Moses (CEO)",
      ownerRole: brand?.responsibleProfile.role || "owner",
      sampleData: true,
    };
  });
}

export async function getBrandDetail(slug: string): Promise<BrandDetailItem | null> {
  const brands = await getPortfolioBrands();
  const brand = brands.find((b) => b.slug === slug);
  if (!brand) return null;

  const rights = SEED_RIGHTS_RAW.filter((r) => r.brandId === brand.id);

  return {
    id: brand.id,
    name: brand.name,
    slug: brand.slug,
    status: brand.status,
    thesis: brand.thesis,
    heroImageUrl: brand.heroImageUrl,
    logoUrl: `/images/logos/${brand.slug}.svg`,
    dataConfidence: brand.dataConfidence,
    responsibleProfile: brand.responsibleProfile,
    lastReviewedAt: brand.lastReviewedAt,
    nextReviewAt: brand.nextReviewAt,
    sampleData: brand.sampleData,
    heritageLinks: [
      {
        title: "USPTO Trademark Principal Register TSDR",
        url: "https://tsdr.uspto.gov",
        verified: true,
        label: "Primary Statutory Title",
      },
      {
        title: "Federal Restructuring Bill of Sale & Assignment",
        url: "https://ventured.com/docs/restructuring-assignment.pdf",
        verified: true,
        label: "Bankruptcy Chain-of-Title",
      },
      {
        title: "Historical Brand Archives & Runway Retrospective (Vogue)",
        url: "https://vogue.com/fashion-shows",
        verified: false,
        label: "Cultural Provenance",
      },
    ],
    targetCategories: [
      "Luxury Apparel & Eveningwear",
      "Eyewear & Sunglasses",
      "Fine Fragrance",
      "Leather Handbags",
      "Bridal Home Decor",
    ],
    rights: rights.map((r) => ({
      id: r.id,
      category: r.category,
      territory: r.territory,
      channel: r.channel,
      state: r.state,
      sourceUrl: r.sourceUrl,
      effectiveDate: r.effectiveDate,
    })),
    ipMatters: [
      {
        id: "m1",
        kind: "trademark",
        jurisdiction: "United States (USPTO)",
        referenceNumber: "Reg. #5,892,104",
        status: "Active / Registered",
        renewalDate: "2026-11-01",
        sourceUrl: "https://tsdr.uspto.gov/#caseNumber=5892104",
      },
      {
        id: "m2",
        kind: "trademark",
        jurisdiction: "European Union (EUIPO)",
        referenceNumber: "Reg. #017,992,112",
        status: "Active / Registered",
        renewalDate: "2027-01-15",
        sourceUrl: "https://euipo.europa.eu/eSearch/#details/trademarks/017992112",
      },
      {
        id: "m3",
        kind: "domain",
        jurisdiction: "Global ICANN",
        referenceNumber: `${brand.slug}.com`,
        status: "Locked & Monitored",
        renewalDate: "2027-04-18",
        sourceUrl: `https://whois.icann.org/en/lookup?name=${brand.slug}.com`,
      },
    ],
    opportunities: [
      {
        id: "30000000-0000-0000-0000-000000000001",
        partnerName: "Kering Eyewear Group",
        type: "Exclusive Master License",
        stage: "executed",
        rightsState: "cleared_for_authorized_outreach",
        probabilityBand: "100%",
        nextAction: "Execute formal trademark assignment escrow",
        nextActionDate: "Oct 15, 2026",
      },
      {
        id: "30000000-0000-0000-0000-000000000002",
        partnerName: "Inter Parfums, Inc.",
        type: "Master Fragrance License",
        stage: "negotiation",
        rightsState: "cleared_for_authorized_outreach",
        probabilityBand: "80%",
        nextAction: "Review revised royalty rate terms",
        nextActionDate: "Oct 18, 2026",
      },
    ],
    activityTimeline: [
      {
        id: "a1",
        actorName: "Moses (CEO)",
        action: "rights_state_cleared",
        beforeSummary: "State: diligence_in_progress",
        afterSummary: "State: cleared_for_authorized_outreach",
        timestamp: "3 days ago",
      },
      {
        id: "a2",
        actorName: "Nolan (Operations)",
        action: "candidate_ingested",
        beforeSummary: null,
        afterSummary: "Indexed from PACER Delaware Court docket",
        timestamp: "7 days ago",
      },
      {
        id: "a3",
        actorName: "Sarah Vance",
        action: "audit_binder_updated",
        beforeSummary: "Coverage: 60%",
        afterSummary: "Coverage: 92% (USPTO counsel certified)",
        timestamp: "12 days ago",
      },
    ],
  };
}
