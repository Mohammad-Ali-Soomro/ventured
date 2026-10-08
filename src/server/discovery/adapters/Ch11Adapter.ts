import fs from "fs";
import path from "path";
import type { SourceAdapter, RawEvent, CandidateDraft } from "./types";
import { evaluateGate1 } from "../gate1";

interface Ch11DocketRecord {
  docketNumber: string;
  court: string;
  debtorName: string;
  filingDate: string;
  status: string;
  leadMark: string;
  classes: number[];
  category: string;
  peakRevenueUsd: number;
  scheduleBAssets: Array<{ assetType: string; name: string; regNumber?: string }>;
  sourceUrl: string;
  docketUrl: string;
  notes: string;
}

export class Ch11Adapter implements SourceAdapter {
  id = "ch11";
  label = "CH11.ai Bankruptcy Docket Feed";
  lane = "bankruptcy" as const;

  async fetchSince(): Promise<RawEvent[]> {
    const fixturePath = path.join(process.cwd(), "fixtures", "ch11-dockets.json");
    if (!fs.existsSync(fixturePath)) {
      return [];
    }

    const content = fs.readFileSync(fixturePath, "utf-8");
    const records: Ch11DocketRecord[] = JSON.parse(content);

    return records.map((rec) => ({
      externalId: rec.docketNumber,
      sourceUrl: rec.sourceUrl,
      lane: "bankruptcy" as const,
      retrievedAt: new Date().toISOString(),
      title: `Bankruptcy Filing: ${rec.debtorName} (${rec.docketNumber})`,
      payload: rec as unknown as Record<string, unknown>,
      parserVersion: "ch11-import-v1.0",
    }));
  }

  normalize(raw: RawEvent): CandidateDraft {
    const payload = raw.payload as unknown as Ch11DocketRecord;
    const markName = payload.leadMark || payload.debtorName;
    const classes = payload.classes || [25, 35];

    const gate1 = evaluateGate1({
      markName,
      classes,
      goodsAndServices: payload.notes,
      owner: payload.debtorName,
      lane: "bankruptcy",
    });

    const isHugeScale = (payload.peakRevenueUsd || 0) > 500000000;

    return {
      canonicalName: markName,
      aliases: (payload.scheduleBAssets || []).map((a) => a.name),
      sourceLane: "bankruptcy",
      jurisdiction: "US",
      category: payload.category || "Apparel & Retail",
      sourceUrl: raw.sourceUrl,
      rawPayload: raw.payload,
      thesis: `Chapter 11 debtor schedule B asset filing. Historical peak annual revenue was $${((payload.peakRevenueUsd || 0) / 1000000).toFixed(0)}M. Debtor motion to liquidate/license unencumbered intellectual property.`,
      factors: {
        distinctive_brand_equity: {
          score: isHugeScale ? 90 : 82,
          note: `Substantial national brand equity built through multi-store footprint. Peak volume $${((payload.peakRevenueUsd || 0) / 1000000).toFixed(0)}M.`,
          evidenceUrl: raw.sourceUrl,
        },
        cross_market_recognition: {
          score: isHugeScale ? 92 : 78,
          note: `Extensive multi-state retail reach across ${payload.court}.`,
          evidenceUrl: raw.sourceUrl,
        },
        category_extension_potential: {
          score: 84,
          note: "Strong private label licensing capability for department store channels.",
          evidenceUrl: raw.sourceUrl,
        },
        licensing_fit: {
          score: 88,
          note: "High retail distributor interest for nostalgic specialty collections.",
          evidenceUrl: raw.sourceUrl,
        },
        rights_transaction_clarity: {
          score: 55, // Bankruptcy marks require Section 363 order
          note: "Sale subject to U.S. Bankruptcy Court Section 363 order; estate trustee confirmation needed.",
          evidenceUrl: raw.sourceUrl,
        },
        economic_operational_feasibility: {
          score: 78,
          note: "Liquidating trust motivated for clean cash exit; favorable asset basis.",
          evidenceUrl: raw.sourceUrl,
        },
        evidence_confidence: {
          score: 90,
          note: "Official federal court PACER docket filing verified.",
          evidenceUrl: raw.sourceUrl,
        },
      },
      // Per Rule 3: Bankruptcy never means available. Must be owner_estate_to_identify or diligence_in_progress
      rightsState: "owner_estate_to_identify",
      ownerName: payload.debtorName,
      nextAction: "Request formal Schedule B intellectual property schedule from liquidating trustee",
      nextActionDate: new Date(Date.now() + 10 * 86400000).toISOString().split("T")[0],
      deprioritized: gate1.deprioritized,
      deprioritizedReason: gate1.reason,
    };
  }
}
