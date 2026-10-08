export type IpMatterKind =
  | "Trademark Word Mark"
  | "Stylized Logo Mark"
  | "Master Class Registration"
  | "Trade Dress Archive"
  | "Design Patent / Utility Archive";

export type IpMatterStatus =
  | "registered"
  | "renewal_pending"
  | "in_opposition"
  | "cancelled_dormant"
  | "assignment_recorded";

export type IpUrgency = "urgent" | "approaching" | "routine" | "dormant";

export type IpMatterItem = {
  id: string;
  brandId: string;
  brandName: string;
  kind: IpMatterKind;
  jurisdiction: string; // e.g. "United States", "European Union", "United Kingdom", "Japan"
  jurisdictionCode: string; // e.g. "US", "EU", "UK", "JP"
  referenceNumber: string; // e.g. "USPTO #88445566", "EUIPO #01823901"
  classes: string[]; // e.g. ["Class 25", "Class 18"]
  status: IpMatterStatus;
  renewalDate: string; // ISO date string
  daysUntilRenewal: number;
  urgency: IpUrgency;
  sourceUrl: string;
  ownerEstate: string;
  notes: string;
  sampleData: boolean;
};
