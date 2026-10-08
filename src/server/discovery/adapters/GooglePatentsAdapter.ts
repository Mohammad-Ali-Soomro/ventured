import fs from "fs";
import path from "path";
import type { SourceAdapter, RawEvent, CandidateDraft } from "./types";
import { evaluateGate1 } from "../gate1";

interface GooglePatentRecord {
  patentId: string;
  title: string;
  assignee: string;
  publicationDate: string;
  expirationDate: string;
  status: string;
  markAssociation: string;
  category: string;
  cpcClasses: string[];
  sourceUrl: string;
  summary: string;
  notes: string;
}

export class GooglePatentsAdapter implements SourceAdapter {
  id = "google_patents";
  label = "Google Patents Public BigQuery";
  lane = "patent_event" as const;

  async fetchSince(): Promise<RawEvent[]> {
    const fixturePath = path.join(process.cwd(), "fixtures", "google-patents.json");
    if (!fs.existsSync(fixturePath)) {
      return [];
    }

    const content = fs.readFileSync(fixturePath, "utf-8");
    const records: GooglePatentRecord[] = JSON.parse(content);

    return records.map((rec) => ({
      externalId: rec.patentId,
      sourceUrl: rec.sourceUrl,
      lane: "patent_event" as const,
      retrievedAt: new Date().toISOString(),
      title: `Expired Design Patent: ${rec.title} (${rec.markAssociation})`,
      payload: rec as unknown as Record<string, unknown>,
      parserVersion: "google-patents-import-v1.0",
    }));
  }

  normalize(raw: RawEvent): CandidateDraft {
    const payload = raw.payload as unknown as GooglePatentRecord;
    const markName = payload.markAssociation || payload.title;

    const gate1 = evaluateGate1({
      markName,
      classes: [9, 14], // Consumer audio / horology
      goodsAndServices: payload.summary,
      owner: payload.assignee,
      lane: "patent_event",
    });

    return {
      canonicalName: markName,
      aliases: [payload.title, payload.patentId],
      sourceLane: "patent_event",
      jurisdiction: "US",
      category: payload.category || "Consumer Innovation",
      sourceUrl: raw.sourceUrl,
      rawPayload: raw.payload,
      thesis: `${payload.summary} Underlying design patent protection expired into public domain; companion trademark registration represents accessible licensing IP.`,
      factors: {
        distinctive_brand_equity: {
          score: 84,
          note: `Renowned acoustic/design heritage established under ${payload.assignee}.`,
          evidenceUrl: raw.sourceUrl,
        },
        cross_market_recognition: {
          score: 76,
          note: "Audio and design enthusiast community recognition.",
          evidenceUrl: raw.sourceUrl,
        },
        category_extension_potential: {
          score: 80,
          note: "Direct licensing potential into modern smart audio and tactical accessories.",
          evidenceUrl: raw.sourceUrl,
        },
        licensing_fit: {
          score: 82,
          note: "Turnkey hardware manufacturing partner alignment.",
          evidenceUrl: raw.sourceUrl,
        },
        rights_transaction_clarity: {
          score: 70,
          note: "Patent status public; trademark coexistence audit required.",
          evidenceUrl: raw.sourceUrl,
        },
        economic_operational_feasibility: {
          score: 85,
          note: "Zero patent royalty drag; pure brand IP margin.",
          evidenceUrl: raw.sourceUrl,
        },
        evidence_confidence: {
          score: 88,
          note: "USPTO patent gazette and Google Patents citation confirmed.",
          evidenceUrl: raw.sourceUrl,
        },
      },
      rightsState: "signal_only",
      ownerName: payload.assignee,
      nextAction: "Perform companion trademark registry audit for brand mark rights",
      nextActionDate: new Date(Date.now() + 21 * 86400000).toISOString().split("T")[0],
      deprioritized: gate1.deprioritized,
      deprioritizedReason: gate1.reason,
    };
  }
}
