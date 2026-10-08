import {
  getOpportunitiesStore,
  getOpportunityByIdStore,
  getPartnersStore,
  getPartnerByIdStore,
} from "@/server/deals/store";
import type { OpportunityItem, PartnerDetailItem } from "@/types/deals";

export async function getOpportunities(): Promise<OpportunityItem[]> {
  return getOpportunitiesStore();
}

export async function getOpportunityById(id: string): Promise<OpportunityItem | null> {
  const all = await getOpportunities();
  const matched = all.find((o) => o.id === id);
  if (matched) return matched;
  return getOpportunityByIdStore(id);
}

export async function getPartners(): Promise<PartnerDetailItem[]> {
  return getPartnersStore();
}

export async function getPartnerById(id: string): Promise<PartnerDetailItem | null> {
  const partners = await getPartners();
  const matched = partners.find((p) => p.id === id);
  if (matched) return matched;
  return getPartnerByIdStore(id);
}
