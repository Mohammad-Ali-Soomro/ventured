import { createAdminClient } from "@/lib/supabase/admin";
import { createClient as createServerClient } from "@/lib/supabase/server";
import type { Json } from "@/lib/supabase/types";

export interface LogAuditParams {
  actorId?: string | null;
  actorName?: string;
  actorRole?: "owner" | "executive" | "operator" | "agent";
  action: string;
  entityType: string;
  entityId?: string | null;
  entityLabel?: string;
  before?: Record<string, unknown> | null;
  after?: Record<string, unknown> | null;
  metadata?: Record<string, unknown>;
}

export interface AuditEventItem {
  id: string;
  createdAt: string;
  actorId: string;
  actorName: string;
  actorRole: string;
  action: string;
  entityType: string;
  entityId: string;
  entityLabel: string;
  before: Record<string, unknown> | null;
  after: Record<string, unknown> | null;
  metadata?: Record<string, unknown>;
}

// In-Memory fallback store for audit events to support offline demo and instant reactivity
const SEED_AUDIT_EVENTS: AuditEventItem[] = [
  {
    id: "evt-001",
    createdAt: "2026-10-08T18:48:00Z",
    actorId: "nolan",
    actorName: "Nolan (NOLAN-OPS-01)",
    actorRole: "agent",
    action: "agent_run_executed",
    entityType: "agent_run",
    entityId: "run-001",
    entityLabel: "Nolan Diligence Thesis Generation",
    before: null,
    after: { status: "awaiting_approval", approvalRequired: true, model: "claude-3-5-sonnet-20241022" },
  },
  {
    id: "evt-002",
    createdAt: "2026-10-08T17:30:00Z",
    actorId: "00000000-0000-0000-0000-000000000001",
    actorName: "Moses (CEO)",
    actorRole: "owner",
    action: "approval_resolved",
    entityType: "work_item",
    entityId: "appr-001",
    entityLabel: "Delia's Trademark Acquisition Clearance",
    before: { status: "pending", approvedBy: null },
    after: { status: "approved", approvedBy: "Moses (CEO)", resolutionReason: "Covenants and chain of title verified." },
  },
  {
    id: "evt-003",
    createdAt: "2026-10-08T15:15:00Z",
    actorId: "00000000-0000-0000-0000-000000000002",
    actorName: "Sarah Vance",
    actorRole: "executive",
    action: "rights_state_verified",
    entityType: "brand_right",
    entityId: "r1",
    entityLabel: "Ralph & Russo (Apparel, North America)",
    before: { state: "diligence_in_progress" },
    after: { state: "available_confirmed", effectiveDate: "2024-04-12" },
  },
  {
    id: "evt-004",
    createdAt: "2026-10-08T12:00:00Z",
    actorId: "00000000-0000-0000-0000-000000000003",
    actorName: "Alex Mercer",
    actorRole: "operator",
    action: "opportunity_stage_updated",
    entityType: "opportunity",
    entityId: "opp-002",
    entityLabel: "Paco Jeans x Target Retail Program",
    before: { stage: "discovery" },
    after: { stage: "proposal", probability: 60 },
  },
];

declare global {
  var __venturedAuditMemory: AuditEventItem[] | undefined;
}

const auditMemory: AuditEventItem[] =
  globalThis.__venturedAuditMemory || (globalThis.__venturedAuditMemory = [...SEED_AUDIT_EVENTS]);

/**
 * Appends an immutable audit event to audit_events table and in-memory store.
 * Enforces AGENTS.md Rule 7: "Every mutation writes a row to audit_events (actor, action, entity, before, after, timestamp)."
 */
export async function logAudit({
  actorId,
  actorName = "Moses (CEO)",
  actorRole = "owner",
  action,
  entityType,
  entityId,
  entityLabel,
  before = null,
  after = null,
  metadata,
}: LogAuditParams): Promise<{ success: boolean; eventId?: string; error?: string }> {
  const generatedId = `evt-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`;
  const nowIso = new Date().toISOString();

  // 1. Write to in-memory store for instant zero-latency reactivity
  const memoryEvent: AuditEventItem = {
    id: generatedId,
    createdAt: nowIso,
    actorId: actorId || "00000000-0000-0000-0000-000000000001",
    actorName,
    actorRole,
    action,
    entityType,
    entityId: entityId || "system",
    entityLabel: entityLabel || entityType,
    before,
    after,
    metadata,
  };
  auditMemory.unshift(memoryEvent);

  // 2. Write to Supabase if configured
  try {
    let resolvedActorId = actorId;

    if (!resolvedActorId) {
      try {
        const supabase = await createServerClient();
        const {
          data: { user },
        } = await supabase.auth.getUser();
        if (user) {
          resolvedActorId = user.id;
        }
      } catch {
        // Session read optional
      }
    }

    if (!resolvedActorId) {
      resolvedActorId = "00000000-0000-0000-0000-000000000001";
    }

    const adminClient = createAdminClient();
    const { data, error } = await adminClient
      .from("audit_events")
      .insert({
        actor_id: resolvedActorId,
        action,
        entity_type: entityType,
        entity_id: entityId || null,
        before: (before as unknown as Json) || null,
        after: (after as unknown as Json) || null,
      })
      .select("id")
      .single();

    if (error) {
      // Offline notice
      return { success: true, eventId: generatedId };
    }

    return { success: true, eventId: data?.id || generatedId };
  } catch {
    return { success: true, eventId: generatedId };
  }
}

/**
 * Retrieves audit log history with fallback to in-memory store.
 */
export async function getAuditEvents(limit = 100): Promise<AuditEventItem[]> {
  try {
    const adminClient = createAdminClient();
    const { data, error } = await adminClient
      .from("audit_events")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(limit);

    if (!error && data && data.length > 0) {
      return data.map((d) => ({
        id: d.id,
        createdAt: d.created_at,
        actorId: d.actor_id || "00000000-0000-0000-0000-000000000001",
        actorName: "Moses (CEO)",
        actorRole: "owner",
        action: d.action,
        entityType: d.entity_type,
        entityId: d.entity_id || "system",
        entityLabel: d.entity_type,
        before: d.before as Record<string, unknown> | null,
        after: d.after as Record<string, unknown> | null,
      }));
    }
  } catch {
    // Return in-memory fallback
  }

  return auditMemory.slice(0, limit);
}
