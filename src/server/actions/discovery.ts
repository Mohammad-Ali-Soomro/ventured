"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import { getAdapter } from "@/server/discovery/registry";
import { getStore } from "@/server/discovery/store";
import { resolveEntity } from "@/server/discovery/entityResolution";
import { computeGlobalBrandPotential } from "@/server/discovery/scoring";
import type { MarketCandidateItem, SourceLane } from "@/types/discovery";

// Schemas
const IngestionSchema = z.object({
  adapterId: z.enum(["uspto", "ch11", "google_patents", "oak_point"]),
});

const DiligenceProjectSchema = z.object({
  candidateId: z.string().min(1, "Candidate ID is required"),
  candidateName: z.string().min(1, "Candidate name is required"),
  scope: z.string().min(5, "Substantive diligence scope note is required"),
  assignee: z.string().optional(),
});

const ArchiveCandidateSchema = z.object({
  candidateId: z.string().min(1, "Candidate ID is required"),
  reason: z.string().min(5, "Substantive archive reason is required (minimum 5 characters)"),
});

const CreateWatchlistSchema = z.object({
  name: z.string().min(3, "Watchlist name must be at least 3 characters"),
  source: z.string().min(3, "Source feed description is required"),
  criteria: z.string().min(3, "Search and filter criteria is required"),
});

const ImportCsvSchema = z.object({
  lane: z.enum(["bankruptcy", "trademark_event", "patent_event", "asset_lead"]),
  csvContent: z.string().min(10, "CSV content is required"),
});

// Helper for session resolution
async function getActor(): Promise<{ id: string; name: string; role: string }> {
  const cookieStore = await cookies();
  const demoCookie = cookieStore.get("ventured_demo_session")?.value;

  if (demoCookie === "moses@example.com") {
    return { id: "00000000-0000-0000-0000-000000000001", name: "Moses (CEO)", role: "owner" };
  }

  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (user) {
      const { data: profile } = await supabase
        .from("profiles")
        .select("id, full_name, role")
        .eq("id", user.id)
        .single();
      if (profile) {
        return { id: profile.id, name: profile.full_name, role: profile.role };
      }
    }
  } catch {
    // demo fallback
  }

  return { id: "00000000-0000-0000-0000-000000000001", name: "Moses (CEO)", role: "owner" };
}

export async function runIngestionAction(adapterId: string) {
  const parse = IngestionSchema.safeParse({ adapterId });
  if (!parse.success) {
    return { success: false, message: "Invalid adapter selected." };
  }

  const actor = await getActor();
  if (actor.role !== "owner") {
    return {
      success: false,
      message: "Forbidden: Only owner (Moses) can trigger ingestion sweeps per Rule 2.",
    };
  }

  const adapter = getAdapter(parse.data.adapterId);
  if (!adapter) {
    return { success: false, message: `Adapter '${parse.data.adapterId}' not found.` };
  }

  const startTime = performance.now();
  const rawEvents = await adapter.fetchSince();
  const store = getStore();

  let newCount = 0;
  let mergedCount = 0;

  for (const raw of rawEvents) {
    const existing = store.candidates.find(
      (c) =>
        c.sourceUrl === raw.sourceUrl ||
        c.evidenceSources.some((s) => s.sourceUrl === raw.sourceUrl)
    );
    if (existing) continue;

    const draft = adapter.normalize(raw);
    const existingDrafts = store.candidates.map((c) => ({
      canonicalName: c.canonicalName,
      aliases: c.aliases,
      sourceLane: c.sourceLane,
      jurisdiction: c.jurisdiction,
      category: c.category,
      sourceUrl: c.sourceUrl,
      rawPayload: {},
      thesis: c.thesis,
      factors: {},
      rightsState: c.rightsState,
    }));

    const res = resolveEntity(draft, existingDrafts);
    if (res.isMatch && res.matchTargetIndex >= 0) {
      mergedCount++;
      const target = store.candidates[res.matchTargetIndex];
      target.aliases = Array.from(new Set([...target.aliases, ...draft.aliases]));
      target.evidenceSources.push({
        id: `ev-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        title: raw.title,
        sourceUrl: raw.sourceUrl,
        retrievedAt: raw.retrievedAt,
        lane: raw.lane,
        verified: false,
      });
    } else {
      newCount++;
      const scoring = computeGlobalBrandPotential(draft.factors);
      const newCand: MarketCandidateItem = {
        id: `90000000-0000-0000-0000-${String(store.candidates.length + 1).padStart(12, "0")}`,
        canonicalName: draft.canonicalName,
        aliases: draft.aliases,
        sourceLane: draft.sourceLane,
        sourceUrl: draft.sourceUrl,
        jurisdiction: draft.jurisdiction,
        category: draft.category,
        rightsState: draft.rightsState,
        status: "discovered",
        owner: draft.ownerName || actor.name,
        nextAction: draft.nextAction || "Initiate trademark assignment and registry chain verification",
        nextActionDate: draft.nextActionDate || new Date(Date.now() + 14 * 86400000).toISOString().split("T")[0],
        globalBrandPotential: scoring.globalBrandPotential,
        scoreConfidence: scoring.scoreConfidence,
        thresholdLabel: scoring.thresholdLabel,
        thesis: draft.thesis,
        blockedReason: draft.deprioritizedReason || null,
        deprioritized: draft.deprioritized ?? false,
        deprioritizedReason: draft.deprioritizedReason || null,
        sampleData: false,
        eventDate: new Date().toISOString().split("T")[0],
        evidenceSources: [
          {
            id: `ev-${Date.now()}`,
            title: raw.title,
            sourceUrl: raw.sourceUrl,
            retrievedAt: raw.retrievedAt,
            lane: raw.lane,
            verified: false,
          },
        ],
        factors: scoring.factors,
        activity: [
          {
            id: `act-${Date.now()}`,
            actor: actor.name,
            action: `Ingested candidate record via ${adapter.label}`,
            timestamp: new Date().toISOString(),
          },
        ],
      };
      store.candidates.unshift(newCand);
    }
  }

  const latencyMs = Math.round(performance.now() - startTime);

  const conn = store.connectors.find((c) => c.adapterId === parse.data.adapterId);
  if (conn) {
    conn.lastSuccessAt = new Date().toISOString();
    conn.itemsProcessed += rawEvents.length;
    conn.lastError = null;
    conn.latencyMs = latencyMs;
    conn.retryState = "healthy";
    conn.status = "active";
  }

  store.auditEvents.push({
    id: `audit-${Date.now()}`,
    actor_id: actor.id,
    action: "ingest_run_completed",
    entity_type: "connector",
    entity_id: conn?.id,
    after: { adapterId: parse.data.adapterId, rawCount: rawEvents.length, newCount, mergedCount, latencyMs },
    created_at: new Date().toISOString(),
  });

  revalidatePath("/market-radar");
  revalidatePath("/market");

  return {
    success: true,
    message: `Ingestion completed successfully: ${rawEvents.length} items processed (${newCount} new candidates created, ${mergedCount} duplicates resolved). Latency: ${latencyMs}ms.`,
    summary: { newCount, mergedCount, latencyMs },
  };
}

export async function createDiligenceProjectAction(formData: FormData) {
  const raw = {
    candidateId: formData.get("candidateId"),
    candidateName: formData.get("candidateName"),
    scope: formData.get("scope"),
    assignee: formData.get("assignee") || "Moses (CEO)",
  };

  const parse = DiligenceProjectSchema.safeParse(raw);
  if (!parse.success) {
    return {
      success: false,
      message: parse.error.issues[0]?.message || "Validation failed",
    };
  }

  const actor = await getActor();
  const store = getStore();
  const candidate = store.candidates.find((c) => c.id === parse.data.candidateId);

  if (!candidate) {
    return { success: false, message: "Candidate not found." };
  }

  const prevRightsState = candidate.rightsState;
  candidate.rightsState = "diligence_in_progress";
  candidate.status = "diligence_active";
  candidate.nextAction = `Execute preliminary legal and title diligence: ${parse.data.scope}`;
  candidate.nextActionDate = new Date(Date.now() + 7 * 86400000).toISOString().split("T")[0];

  candidate.activity.unshift({
    id: `act-${Date.now()}`,
    actor: actor.name,
    action: `Created diligence project and transitioned rights state from '${prevRightsState}' to 'diligence_in_progress'`,
    note: parse.data.scope,
    timestamp: new Date().toISOString(),
  });

  store.auditEvents.push({
    id: `audit-${Date.now()}`,
    actor_id: actor.id,
    action: "create_diligence_project",
    entity_type: "market_candidate",
    entity_id: candidate.id,
    before: { rights_state: prevRightsState },
    after: { rights_state: "diligence_in_progress", scope: parse.data.scope },
    created_at: new Date().toISOString(),
  });

  revalidatePath("/market-radar");
  revalidatePath("/market");

  return {
    success: true,
    message: `Diligence project initialized for ${candidate.canonicalName}. Rights state updated to 'diligence_in_progress'.`,
  };
}

export async function archiveCandidateAction(formData: FormData) {
  const raw = {
    candidateId: formData.get("candidateId"),
    reason: formData.get("reason"),
  };

  const parse = ArchiveCandidateSchema.safeParse(raw);
  if (!parse.success) {
    return {
      success: false,
      message: parse.error.issues[0]?.message || "Validation failed",
    };
  }

  const actor = await getActor();
  const store = getStore();
  const candidate = store.candidates.find((c) => c.id === parse.data.candidateId);

  if (!candidate) {
    return { success: false, message: "Candidate not found." };
  }

  const prevStatus = candidate.status;
  candidate.status = "archived";
  candidate.rightsState = "not_pursuing";
  candidate.blockedReason = parse.data.reason;
  candidate.deprioritized = true;
  candidate.deprioritizedReason = `Archived by ${actor.name}: ${parse.data.reason}`;

  candidate.activity.unshift({
    id: `act-${Date.now()}`,
    actor: actor.name,
    action: `Archived candidate record: ${parse.data.reason}`,
    timestamp: new Date().toISOString(),
  });

  store.auditEvents.push({
    id: `audit-${Date.now()}`,
    actor_id: actor.id,
    action: "archive_candidate",
    entity_type: "market_candidate",
    entity_id: candidate.id,
    before: { status: prevStatus },
    after: { status: "archived", reason: parse.data.reason },
    created_at: new Date().toISOString(),
  });

  revalidatePath("/market-radar");
  revalidatePath("/market");

  return {
    success: true,
    message: `Candidate ${candidate.canonicalName} has been archived.`,
  };
}

export async function toggleEvidenceVerificationAction(candidateId: string, evidenceId: string) {
  const actor = await getActor();
  const store = getStore();
  const candidate = store.candidates.find((c) => c.id === candidateId);
  if (!candidate) return { success: false, message: "Candidate not found." };

  const ev = candidate.evidenceSources.find((e) => e.id === evidenceId);
  if (!ev) return { success: false, message: "Evidence item not found." };

  ev.verified = !ev.verified;

  candidate.activity.unshift({
    id: `act-${Date.now()}`,
    actor: actor.name,
    action: `${ev.verified ? "Verified" : "Unverified"} source evidence: ${ev.title}`,
    timestamp: new Date().toISOString(),
  });

  revalidatePath("/market-radar");
  revalidatePath("/market");

  return { success: true, verified: ev.verified };
}

export async function createWatchlistAction(formData: FormData) {
  const raw = {
    name: formData.get("name"),
    source: formData.get("source"),
    criteria: formData.get("criteria"),
  };

  const parse = CreateWatchlistSchema.safeParse(raw);
  if (!parse.success) {
    return {
      success: false,
      message: parse.error.issues[0]?.message || "Validation failed",
    };
  }

  const actor = await getActor();
  const store = getStore();

  const newWatchlist = {
    id: `70000000-0000-0000-0000-${String(store.watchlists.length + 1).padStart(12, "0")}`,
    name: parse.data.name,
    owner: actor.name,
    criteria: { description: parse.data.criteria },
    source: parse.data.source,
    lastRefreshedAt: new Date().toISOString(),
    nextReviewAt: new Date(Date.now() + 7 * 86400000).toISOString(),
    itemCount: 0,
  };

  store.watchlists.unshift(newWatchlist);

  store.auditEvents.push({
    id: `audit-${Date.now()}`,
    actor_id: actor.id,
    action: "create_watchlist",
    entity_type: "watchlist",
    entity_id: newWatchlist.id,
    after: newWatchlist,
    created_at: new Date().toISOString(),
  });

  revalidatePath("/market-radar");
  revalidatePath("/market");

  return {
    success: true,
    message: `Watchlist '${parse.data.name}' created successfully.`,
  };
}

export async function importCandidatesCsvAction(formData: FormData) {
  const lane = (formData.get("lane") as SourceLane) || "trademark_event";
  const csvContent = String(formData.get("csvContent") || "");

  const parse = ImportCsvSchema.safeParse({ lane, csvContent });
  if (!parse.success) {
    return { success: false, message: "Valid CSV content is required." };
  }

  const actor = await getActor();
  const store = getStore();
  const lines = parse.data.csvContent.split("\n").filter((l) => l.trim().length > 0);

  let imported = 0;
  // Skip header if present
  const dataLines = lines[0]?.toLowerCase().includes("name") ? lines.slice(1) : lines;

  for (const line of dataLines) {
    const parts = line.split(",").map((p) => p.trim().replace(/^["']|["']$/g, ""));
    const name = parts[0];
    if (!name || name.length < 2) continue;

    const category = parts[1] || "Consumer Goods";
    const jurisdiction = parts[2] || "US";
    const sourceUrl = parts[3] || "https://tsdr.uspto.gov";
    const notes = parts[4] || "Imported via CSV batch upload";

    const scoring = computeGlobalBrandPotential({
      distinctive_brand_equity: { score: 75, note: notes, evidenceUrl: sourceUrl },
      cross_market_recognition: { score: 70, note: "Historical market recall", evidenceUrl: sourceUrl },
      category_extension_potential: { score: 75, note: category, evidenceUrl: sourceUrl },
      licensing_fit: { score: 72, note: "Commercial licensing candidate", evidenceUrl: sourceUrl },
      rights_transaction_clarity: { score: 60, note: "Imported record; needs verification", evidenceUrl: sourceUrl },
      economic_operational_feasibility: { score: 70, note: "Turnkey licensing model", evidenceUrl: sourceUrl },
      evidence_confidence: { score: 65, note: "CSV batch record", evidenceUrl: sourceUrl },
    });

    const newCandidate: MarketCandidateItem = {
      id: `90000000-0000-0000-0000-${String(store.candidates.length + 1).padStart(12, "0")}`,
      canonicalName: name,
      aliases: [name.toLowerCase()],
      sourceLane: parse.data.lane,
      sourceUrl,
      jurisdiction,
      category,
      rightsState: "signal_only",
      status: "discovered",
      owner: actor.name,
      nextAction: "Perform chain-of-title verification on imported candidate",
      nextActionDate: new Date(Date.now() + 14 * 86400000).toISOString().split("T")[0],
      globalBrandPotential: scoring.globalBrandPotential,
      scoreConfidence: scoring.scoreConfidence,
      thresholdLabel: scoring.thresholdLabel,
      thesis: notes,
      blockedReason: null,
      deprioritized: false,
      sampleData: false,
      eventDate: new Date().toISOString().split("T")[0],
      evidenceSources: [
        {
          id: `ev-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          title: `CSV Batch Import (${parse.data.lane})`,
          sourceUrl,
          retrievedAt: new Date().toISOString(),
          lane: parse.data.lane,
          verified: false,
        },
      ],
      factors: scoring.factors,
      activity: [
        {
          id: `act-${Date.now()}`,
          actor: actor.name,
          action: "Imported candidate via human-reviewed CSV import",
          timestamp: new Date().toISOString(),
        },
      ],
    };

    store.candidates.unshift(newCandidate);
    imported++;
  }

  revalidatePath("/market-radar");
  revalidatePath("/market");

  return {
    success: true,
    message: `Imported ${imported} candidates successfully from CSV into ${parse.data.lane} pipeline.`,
  };
}
