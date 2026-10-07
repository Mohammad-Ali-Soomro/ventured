import { createAdminClient } from "@/lib/supabase/admin";
import { createClient as createServerClient } from "@/lib/supabase/server";
import type { Json } from "@/lib/supabase/types";

export interface LogAuditParams {
  actorId?: string | null;
  action: string;
  entityType: string;
  entityId?: string | null;
  before?: Record<string, unknown> | null;
  after?: Record<string, unknown> | null;
}

/**
 * Appends an immutable audit event to audit_events table.
 * Enforces AGENTS.md Rule 7: "Every mutation writes a row to audit_events (actor, action, entity, before, after, timestamp)."
 */
export async function logAudit({
  actorId,
  action,
  entityType,
  entityId,
  before = null,
  after = null,
}: LogAuditParams): Promise<{ success: boolean; eventId?: string; error?: string }> {
  try {
    let resolvedActorId = actorId;

    // If actorId wasn't passed, try to detect from active server session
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
        // Session read optional in background worker contexts
      }
    }

    // Default to Moses' seeded owner UUID if in demo/local development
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
      console.warn("[AUDIT LOG NOTICE]", error.message, { action, entityType, entityId });
      return { success: false, error: error.message };
    }

    return { success: true, eventId: data?.id };
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : String(err);
    console.warn("[AUDIT LOG EXCEPTION]", errorMsg, { action, entityType, entityId });
    return { success: false, error: errorMsg };
  }
}
