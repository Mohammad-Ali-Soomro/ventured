import type { IpMatterItem, IpUrgency } from "@/types/ipMatters";

// Fixed reference epoch for deterministic rendering
const REFERENCE_TIME = new Date("2026-10-08T12:00:00Z").getTime();

export function calculateDaysUntil(dateStr: string): number {
  const target = new Date(dateStr).getTime();
  const diffMs = target - REFERENCE_TIME;
  return Math.ceil(diffMs / (1000 * 60 * 60 * 24));
}

export function computeUrgency(days: number): IpUrgency {
  if (days <= 0) return "dormant";
  if (days <= 30) return "urgent";
  if (days <= 90) return "approaching";
  return "routine";
}

export const SEED_IP_MATTERS: IpMatterItem[] = [
  {
    id: "ip-001",
    brandId: "10000000-0000-0000-0000-000000000001",
    brandName: "Ralph & Russo",
    kind: "Trademark Word Mark",
    jurisdiction: "United States",
    jurisdictionCode: "US",
    referenceNumber: "USPTO Serial #88445566",
    classes: ["Class 25 (Luxury Apparel)", "Class 18 (Leather Goods)"],
    status: "renewal_pending",
    renewalDate: "2026-11-04T00:00:00Z",
    daysUntilRenewal: 27,
    urgency: "urgent",
    sourceUrl: "https://tsdr.uspto.gov/#caseNumber=88445566",
    ownerEstate: "Ralph & Russo Ltd (in liquidation), Assigned to Ventured IP",
    notes: "Section 8 & 9 Combined Declaration due. Counsel drafted declaration.",
    sampleData: true,
  },
  {
    id: "ip-002",
    brandId: "10000000-0000-0000-0000-000000000001",
    brandName: "Ralph & Russo",
    kind: "Stylized Logo Mark",
    jurisdiction: "European Union",
    jurisdictionCode: "EU",
    referenceNumber: "EUIPO #01823901",
    classes: ["Class 03 (Fragrance & Beauty)", "Class 14 (Fine Jewelry)"],
    status: "registered",
    renewalDate: "2026-12-15T00:00:00Z",
    daysUntilRenewal: 68,
    urgency: "approaching",
    sourceUrl: "https://euipo.europa.eu/eSearch/#details/trademarks/01823901",
    ownerEstate: "Ventured IP Holdings Ltd",
    notes: "10-Year statutory renewal period open. Renewal fee schedule confirmed.",
    sampleData: true,
  },
  {
    id: "ip-003",
    brandId: "10000000-0000-0000-0000-000000000002",
    brandName: "Totokaelo",
    kind: "Trademark Word Mark",
    jurisdiction: "United States",
    jurisdictionCode: "US",
    referenceNumber: "USPTO Serial #88445567",
    classes: ["Class 35 (Retail Store Services)", "Class 25 (Apparel)"],
    status: "registered",
    renewalDate: "2027-04-12T00:00:00Z",
    daysUntilRenewal: 186,
    urgency: "routine",
    sourceUrl: "https://tsdr.uspto.gov/#caseNumber=88445567",
    ownerEstate: "Totokaelo Inc (Debtor Estate), Assigned to Ventured IP",
    notes: "Bill of sale chain verified through Delaware bankruptcy trustee.",
    sampleData: true,
  },
  {
    id: "ip-004",
    brandId: "10000000-0000-0000-0000-000000000002",
    brandName: "Totokaelo",
    kind: "Master Class Registration",
    jurisdiction: "Japan",
    jurisdictionCode: "JP",
    referenceNumber: "J-PlatPat #6248911",
    classes: ["Class 25 (Footwear & Apparel)"],
    status: "in_opposition",
    renewalDate: "2026-11-20T00:00:00Z",
    daysUntilRenewal: 43,
    urgency: "approaching",
    sourceUrl: "https://j-platpat.inpit.go.jp/t0100",
    ownerEstate: "Local Distributor Covenant in Tokyo",
    notes: "Regional distributor covenant restricts direct import. Diligence active.",
    sampleData: true,
  },
  {
    id: "ip-005",
    brandId: "10000000-0000-0000-0000-000000000003",
    brandName: "Paco Jeans",
    kind: "Trademark Word Mark",
    jurisdiction: "United States",
    jurisdictionCode: "US",
    referenceNumber: "USPTO Serial #74112233",
    classes: ["Class 25 (Denim & Streetwear)"],
    status: "registered",
    renewalDate: "2027-09-01T00:00:00Z",
    daysUntilRenewal: 328,
    urgency: "routine",
    sourceUrl: "https://tsdr.uspto.gov/#caseNumber=74112233",
    ownerEstate: "Ventured IP Holdings Ltd",
    notes: "Licensed to Centric Brands for master North American wholesale.",
    sampleData: true,
  },
  {
    id: "ip-006",
    brandId: "10000000-0000-0000-0000-000000000005",
    brandName: "Destination Earth",
    kind: "Trademark Word Mark",
    jurisdiction: "United States",
    jurisdictionCode: "US",
    referenceNumber: "USPTO Serial #90112233",
    classes: ["Class 25 (Outerwear)", "Class 18 (Expedition Packs)"],
    status: "registered",
    renewalDate: "2026-11-18T00:00:00Z",
    daysUntilRenewal: 41,
    urgency: "approaching",
    sourceUrl: "https://tsdr.uspto.gov/#caseNumber=90112233",
    ownerEstate: "Ventured IP Holdings Ltd",
    notes: "Class 25 title verified; Samsonite Master License in effect for Class 18.",
    sampleData: true,
  },
  {
    id: "ip-007",
    brandId: "10000000-0000-0000-0000-000000000005",
    brandName: "Destination Earth",
    kind: "Master Class Registration",
    jurisdiction: "European Union",
    jurisdictionCode: "EU",
    referenceNumber: "EUIPO #01994821",
    classes: ["Class 20 (Camping Furniture)", "Class 22 (Tents)"],
    status: "renewal_pending",
    renewalDate: "2026-10-25T00:00:00Z",
    daysUntilRenewal: 17,
    urgency: "urgent",
    sourceUrl: "https://euipo.europa.eu",
    ownerEstate: "European Trustee Asset Schedule",
    notes: "Urgent renewal window. Prior art conflict being resolved by EU counsel.",
    sampleData: true,
  },
];

export async function getIpMatters(): Promise<IpMatterItem[]> {
  return [...SEED_IP_MATTERS];
}

export async function getRenewalsInside90Days(): Promise<IpMatterItem[]> {
  return SEED_IP_MATTERS.filter(
    (m) => m.daysUntilRenewal > 0 && m.daysUntilRenewal <= 90
  );
}
