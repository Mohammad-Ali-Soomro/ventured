import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { agentStore } from "@/server/agents/store";
import { logAudit } from "@/server/audit";

// Strict Zod schema for agent run creation
const createAgentRunSchema = z.object({
  input_sources: z.array(z.string()).min(1, "At least one input source is required"),
  output_summary: z.string().min(3, "Output summary must be at least 3 characters"),
  model: z.string().default("claude-3-5-sonnet-20241022"),
  prompt_version: z.string().default("v1.0"),
  affected_records: z
    .array(
      z.object({
        type: z.string(),
        id: z.string(),
        label: z.string(),
        href: z.string().optional(),
      })
    )
    .default([]),
  approval_required: z.boolean().default(false),
  status: z
    .enum(["completed", "failed", "awaiting_approval", "running"])
    .default("completed"),
  error_message: z.string().nullable().optional(),
  duration_ms: z.number().int().nonnegative().default(0),
  tokens_prompt: z.number().int().nonnegative().default(0),
  tokens_completion: z.number().int().nonnegative().default(0),
  cost_usd: z.number().nonnegative().default(0),
  payload: z.record(z.string(), z.unknown()).optional(),
});

export async function POST(request: NextRequest) {
  // 1. Authenticate with Bearer Token
  const authHeader = request.headers.get("Authorization");
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return NextResponse.json(
      {
        error: "Unauthorized",
        message: "Missing or malformed Authorization header. Expected 'Bearer <token>'.",
      },
      { status: 401 }
    );
  }

  const token = authHeader.replace("Bearer ", "").trim();
  const agent = agentStore.verifyBearerToken(token);

  if (!agent) {
    return NextResponse.json(
      {
        error: "Unauthorized",
        message: "Invalid agent bearer token hash.",
      },
      { status: 401 }
    );
  }

  // 2. Kill Switch Enforcement
  if (agent.killSwitch) {
    return NextResponse.json(
      {
        error: "Forbidden",
        message: `Agent execution halted: Kill switch is actively engaged for ${agent.name} (${agent.codename}).`,
        kill_switch: true,
      },
      { status: 403 }
    );
  }

  // 3. Request Body Validation
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Bad Request", message: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parseResult = createAgentRunSchema.safeParse(rawBody);
  if (!parseResult.success) {
    return NextResponse.json(
      {
        error: "Unprocessable Entity",
        message: "Validation failed for agent run payload.",
        details: parseResult.error.issues,
      },
      { status: 422 }
    );
  }

  const data = parseResult.data;

  // 4. Save Run into Store
  const newRun = agentStore.addRun({
    agentId: agent.id,
    agentName: agent.name,
    status: data.status,
    inputSources: data.input_sources,
    outputSummary: data.output_summary,
    model: data.model,
    promptVersion: data.prompt_version,
    affectedRecords: data.affected_records,
    approvalRequired: data.approval_required,
    approvalStatus: data.approval_required ? "pending" : "not_required",
    errorMessage: data.error_message || null,
    durationMs: data.duration_ms,
    tokensPrompt: data.tokens_prompt,
    tokensCompletion: data.tokens_completion,
    costUsd: data.cost_usd,
    payload: data.payload,
  });

  // 5. Write Immutable Audit Record
  await logAudit({
    actorId: agent.id,
    actorName: `${agent.name} (${agent.codename})`,
    actorRole: "agent",
    action: "agent_run_executed",
    entityType: "agent_run",
    entityId: newRun.id,
    entityLabel: `${agent.name}: ${data.output_summary.slice(0, 48)}...`,
    after: {
      status: newRun.status,
      approvalRequired: newRun.approvalRequired,
      model: newRun.model,
      durationMs: newRun.durationMs,
    },
  });

  return NextResponse.json(
    {
      success: true,
      message: "Agent run logged successfully.",
      run: newRun,
    },
    { status: 201 }
  );
}
