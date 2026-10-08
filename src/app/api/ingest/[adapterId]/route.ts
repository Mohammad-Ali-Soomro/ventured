import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import { getAdapter } from "@/server/discovery/registry";
import { resolveEntity } from "@/server/discovery/entityResolution";
import { computeGlobalBrandPotential } from "@/server/discovery/scoring";
import { getStore } from "@/server/discovery/store";
import type { MarketCandidateItem } from "@/types/discovery";

interface RouteParams {
  params: Promise<{ adapterId: string }>;
}

export async function POST(req: NextRequest, { params }: RouteParams) {
  const startTime = performance.now();
  const { adapterId } = await params;

  // 1. Role Verification: Owner Only
  const cookieStore = await cookies();
  const demoCookie = cookieStore.get("ventured_demo_session")?.value;

  let isOwner = false;
  let actorId = "00000000-0000-0000-0000-000000000001";
  let actorName = "Moses (CEO)";

  if (demoCookie === "moses@example.com") {
    isOwner = true;
  } else {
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
        if (profile?.role === "owner") {
          isOwner = true;
          actorId = profile.id;
          actorName = profile.full_name;
        }
      }
    } catch {
      // In offline mode, default to owner if demo session present
      if (demoCookie?.includes("moses")) {
        isOwner = true;
      }
    }
  }

  if (!isOwner) {
    return NextResponse.json(
      {
        error: "Forbidden: Ingestion triggers are restricted to owner role (Moses).",
        rule: "Rule 2: Evidence before automation. Registry pipeline executions require sovereign owner authorization.",
      },
      { status: 403 }
    );
  }

  // 2. Resolve Adapter
  const adapter = getAdapter(adapterId);
  if (!adapter) {
    return NextResponse.json(
      { error: `Adapter '${adapterId}' not found in registry.` },
      { status: 404 }
    );
  }

  try {
    // 3. Fetch Raw Events
    const rawEvents = await adapter.fetchSince();
    const store = getStore();

    let newCandidatesCount = 0;
    let mergedCount = 0;

    // 4. Ingestion & Entity Resolution (Idempotent)
    for (const raw of rawEvents) {
      // Check if this source event has already been processed (deduplication by externalId/sourceUrl)
      const existingCandidate = store.candidates.find(
        (c) =>
          c.sourceUrl === raw.sourceUrl ||
          c.evidenceSources.some((s) => s.sourceUrl === raw.sourceUrl)
      );

      if (existingCandidate) {
        // Idempotent: already exists, don't duplicate
        continue;
      }

      // Normalize raw event into candidate draft
      const draft = adapter.normalize(raw);

      // Check entity resolution against existing candidates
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

      const resolution = resolveEntity(draft, existingDrafts);

      if (resolution.isMatch && resolution.matchTargetIndex >= 0) {
        // Merge into existing candidate
        mergedCount++;
        const target = store.candidates[resolution.matchTargetIndex];
        const combinedAliases = Array.from(
          new Set([...target.aliases, ...draft.aliases, draft.canonicalName])
        ).filter((a) => a.toLowerCase() !== target.canonicalName.toLowerCase());

        target.aliases = combinedAliases;
        target.evidenceSources.push({
          id: `ev-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          title: raw.title,
          sourceUrl: raw.sourceUrl,
          retrievedAt: raw.retrievedAt,
          lane: raw.lane,
          verified: false,
        });
        target.activity.push({
          id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          actor: "Nolan (AI)",
          action: `Merged duplicate source event from ${adapter.label} (Confidence: ${(resolution.matchConfidence * 100).toFixed(0)}%)`,
          timestamp: new Date().toISOString(),
        });
      } else {
        // Create new candidate
        newCandidatesCount++;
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
          owner: draft.ownerName || actorName,
          nextAction: draft.nextAction || "Initiate trademark assignment and registry chain verification",
          nextActionDate: draft.nextActionDate || new Date(Date.now() + 14 * 86400000).toISOString().split("T")[0],
          globalBrandPotential: scoring.globalBrandPotential,
          scoreConfidence: scoring.scoreConfidence,
          thresholdLabel: scoring.thresholdLabel,
          thesis: draft.thesis,
          blockedReason: draft.deprioritizedReason || null,
          deprioritized: draft.deprioritized ?? false,
          deprioritizedReason: draft.deprioritizedReason || null,
          sampleData: false, // Live ingested record
          eventDate: new Date().toISOString().split("T")[0],
          evidenceSources: [
            {
              id: `ev-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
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
              actor: actorName,
              action: `Ingested candidate record via ${adapter.label}`,
              timestamp: new Date().toISOString(),
            },
          ],
        };

        store.candidates.unshift(newCand);
      }
    }

    const latencyMs = Math.round(performance.now() - startTime);

    // 5. Update Connectors Status
    const conn = store.connectors.find((c) => c.adapterId === adapterId);
    if (conn) {
      conn.lastSuccessAt = new Date().toISOString();
      conn.itemsProcessed += rawEvents.length;
      conn.lastError = null;
      conn.latencyMs = latencyMs;
      conn.retryState = "healthy";
      conn.status = "active";
    }

    // 6. Write Audit Event
    const auditRecord = {
      id: `audit-${Date.now()}`,
      actor_id: actorId,
      action: "ingest_run_completed",
      entity_type: "connector",
      entity_id: conn?.id || null,
      before: { status: conn?.status, itemsProcessed: conn ? conn.itemsProcessed - rawEvents.length : 0 },
      after: {
        adapterId,
        itemsProcessed: rawEvents.length,
        newCandidatesCount,
        mergedCount,
        latencyMs,
        timestamp: new Date().toISOString(),
      },
      created_at: new Date().toISOString(),
    };
    store.auditEvents.push(auditRecord);

    return NextResponse.json({
      success: true,
      adapterId,
      adapterLabel: adapter.label,
      itemsProcessed: rawEvents.length,
      newCandidatesCreated: newCandidatesCount,
      duplicatesMerged: mergedCount,
      latencyMs,
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    const latencyMs = Math.round(performance.now() - startTime);
    const store = getStore();
    const conn = store.connectors.find((c) => c.adapterId === adapterId);
    if (conn) {
      conn.lastError = err instanceof Error ? err.message : "Ingestion exception";
      conn.retryState = "backoff_exponential";
      conn.status = "degraded";
    }

    return NextResponse.json(
      {
        success: false,
        adapterId,
        error: err instanceof Error ? err.message : "Unknown error",
        latencyMs,
      },
      { status: 500 }
    );
  }
}
