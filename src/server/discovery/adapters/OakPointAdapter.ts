import fs from "fs";
import path from "path";
import type { SourceAdapter, RawEvent, CandidateDraft } from "./types";
import { evaluateGate1 } from "../gate1";

interface OakPointListingRecord {
  listingId: string;
  portfolioName: string;
  primaryMark: string;
  category: string;
  jurisdiction: string;
  classes: number[];
  auctionDate: string;
  sourceUrl: string;
  catalogUrl: string;
  sellerEntity: string;
  minimumBidUsd: number;
  historicalPeakSales: string;
  notes: string;
}

export class OakPointAdapter implements SourceAdapter {
  id = "oak_point";
  label = "Oak Point Partners Insolvent Mark Intake";
  lane = "asset_lead" as const;

  async fetchSince(): Promise<RawEvent[]> {
    const fixturePath = path.join(process.cwd(), "fixtures", "oakpoint-leads.json");
    if (!fs.existsSync(fixturePath)) {
      return [];
    }

    const content = fs.readFileSync(fixturePath, "utf-8");
    const records: OakPointListingRecord[] = JSON.parse(content);

    return records.map((rec) => ({
      externalId: rec.listingId,
      sourceUrl: rec.sourceUrl,
      lane: "asset_lead" as const,
      retrievedAt: new Date().toISOString(),
      title: `Oak Point Portfolio Lead: ${rec.primaryMark} (${rec.listingId})`,
      payload: rec as unknown as Record<string, unknown>,
      parserVersion: "oakpoint-import-v1.0",
    }));
  }

  normalize(raw: RawEvent): CandidateDraft {
    const payload = raw.payload as unknown as OakPointListingRecord;
    const markName = payload.primaryMark || payload.portfolioName;

    const gate1 = evaluateGate1({
      markName,
      classes: payload.classes || [25],
      goodsAndServices: payload.notes,
      owner: payload.sellerEntity,
      lane: "asset_lead",
    });

    return {
      canonicalName: markName,
      aliases: [payload.portfolioName, payload.listingId],
      sourceLane: "asset_lead",
      jurisdiction: payload.jurisdiction || "US",
      category: payload.category || "Consumer Apparel",
      sourceUrl: raw.sourceUrl,
      rawPayload: raw.payload,
      thesis: `Insolvent portfolio mark offered via Oak Point Partners bankruptcy liquidation. Minimum bid: $${payload.minimumBidUsd.toLocaleString()}. Historical sales: ${payload.historicalPeakSales}. Clear path to free-and-clear trademark assignment.`,
      factors: {
        distinctive_brand_equity: {
          score: 86,
          note: `Extensive historical retail penetration; ${payload.historicalPeakSales}`,
          evidenceUrl: raw.sourceUrl,
        },
        cross_market_recognition: {
          score: 82,
          note: "Documented national mall/retailer recall.",
          evidenceUrl: raw.sourceUrl,
        },
        category_extension_potential: {
          score: 84,
          note: "Readily licensed into mass retail and e-commerce nostalgic capsules.",
          evidenceUrl: raw.sourceUrl,
        },
        licensing_fit: {
          score: 89,
          note: "High fit with existing domestic apparel licensee networks.",
          evidenceUrl: raw.sourceUrl,
        },
        rights_transaction_clarity: {
          score: 78,
          note: "Clean assignment documentation from bankruptcy liquidation trustee.",
          evidenceUrl: raw.sourceUrl,
        },
        economic_operational_feasibility: {
          score: 88,
          note: `Extremely favorable acquisition cost basis (min bid $${payload.minimumBidUsd.toLocaleString()}).`,
          evidenceUrl: raw.sourceUrl,
        },
        evidence_confidence: {
          score: 85,
          note: "Oak Point bankruptcy liquidation portfolio listing confirmed.",
          evidenceUrl: raw.sourceUrl,
        },
      },
      rightsState: "diligence_in_progress",
      ownerName: payload.sellerEntity,
      nextAction: "Request auction prospectus and draft preliminary bidding authorization",
      nextActionDate: new Date(Date.now() + 7 * 86400000).toISOString().split("T")[0],
      deprioritized: gate1.deprioritized,
      deprioritizedReason: gate1.reason,
    };
  }
}
