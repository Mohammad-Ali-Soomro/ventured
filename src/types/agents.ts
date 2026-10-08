export type AgentStatus = "active" | "idle" | "running" | "paused" | "killed";

export type AgentRunStatus =
  | "completed"
  | "failed"
  | "awaiting_approval"
  | "running";

export type AgentOwner = {
  id: string;
  name: string;
  role: string;
  avatarUrl?: string;
};

export type AgentSourceEvidence = {
  title: string;
  url: string;
  timestamp: string;
};

export type AgentCostAndUsage = {
  tokensUsed7d: number;
  cost7dUsd: number;
  runs7dCount: number;
  avgLatencyMs: number;
};

export type AgentWorkspace = {
  id: string;
  name: string;
  codename: string;
  status: AgentStatus;
  purpose: string;
  scope: string;
  systemsAccessed: string[];
  permittedActions: string[];
  prohibitedActions: string[];
  inputs: string[];
  runSchedule: string;
  currentJob: string | null;
  lastRunTime: string;
  sourceEvidence: AgentSourceEvidence[];
  outputRecordsCount: number;
  costAndUsage: AgentCostAndUsage;
  failureState: string | null;
  humanOwner: AgentOwner;
  killSwitch: boolean;
  sparkline7d: number[]; // 7 numbers
  sampleData: boolean;
};

export type AffectedRecord = {
  type: string;
  id: string;
  label: string;
  href?: string;
};

export type AgentRun = {
  id: string;
  agentId: string;
  agentName: string;
  timestamp: string;
  status: AgentRunStatus;
  inputSources: string[];
  outputSummary: string;
  model: string;
  promptVersion: string;
  affectedRecords: AffectedRecord[];
  approvalRequired: boolean;
  approvalStatus?: "pending" | "approved" | "rejected" | "not_required";
  linkedApprovalId?: string;
  errorMessage?: string | null;
  durationMs: number;
  tokensPrompt: number;
  tokensCompletion: number;
  costUsd: number;
  payload?: Record<string, unknown>;
  sampleData: boolean;
};
