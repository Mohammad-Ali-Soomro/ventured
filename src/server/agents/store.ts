import crypto from "crypto";
import type { AgentWorkspace, AgentRun } from "@/types/agents";

// Hashing helper for bearer tokens
export function hashToken(token: string): string {
  return crypto.createHash("sha256").update(token.trim()).digest("hex");
}

// Known test/dev bearer tokens for agents (used by API and verified in tests)
export const AGENT_DEV_TOKENS = {
  nolan: "vsi_nolan_live_token_77a91c8e",
  "trademark-watch": "vsi_tmwatch_live_token_44b209d1",
  "filings-intake": "vsi_filings_live_token_88e33f10",
} as const;

export const SEED_AGENTS: AgentWorkspace[] = [
  {
    id: "nolan",
    name: "Nolan",
    codename: "NOLAN-OPS-01",
    status: "active",
    purpose:
      "Chief Operating Agent for autonomous docket analysis, discovery synthesis, and commercial briefing generation.",
    scope:
      "Monitors bankruptcy courts, resolves applicant entity chains, calculates global brand potential scores, and drafts approval dossiers for human review.",
    systemsAccessed: [
      "USPTO Open Data Portal API",
      "Delaware & SDNY Bankruptcy Dockets",
      "Internal Deal Registry",
      "Pitch & Diligence Memo Generator",
      "Audit Log Subsystem",
    ],
    permittedActions: [
      "Collect public registry records and cancellation notices",
      "Calculate 0-100 Global Brand Potential scores",
      "Cluster related trademark classes across jurisdictions",
      "Synthesize comparable licensing royalty benchmarks",
      "Draft commercial briefing memos and approval requests",
    ],
    prohibitedActions: [
      "Never submit trademark filings or renewals to registries",
      "Never dispatch emails or commercial proposals to external partners",
      "Never sign or execute licensing or acquisition contracts",
      "Never disburse funds or commit financial guarantees",
      "Never modify a brand's Rights State without recorded human approval",
    ],
    inputs: [
      "USPTO cancelled trademark event streams",
      "Chapter 11 Schedule B intellectual property filings",
      "Retail distribution category queries from Moses",
      "Licensee partner historical performance reports",
    ],
    runSchedule: "Continuous polling every 15 minutes; daily portfolio synthesis at 06:00 UTC",
    currentJob: "Synthesizing Class 25 trademark cancellation cluster for Paco Jeans sub-line.",
    lastRunTime: "2026-10-08T18:48:00Z",
    sourceEvidence: [
      {
        title: "USPTO TSDR Case #74112233 Cancellation Order",
        url: "https://tsdr.uspto.gov/#caseNumber=74112233",
        timestamp: "2026-10-08T18:45:00Z",
      },
      {
        title: "Delaware Bankruptcy Docket 20-11234 Schedule B IP Exhibit",
        url: "https://www.deb.uscourts.gov",
        timestamp: "2026-10-08T16:20:00Z",
      },
    ],
    outputRecordsCount: 284,
    costAndUsage: {
      tokensUsed7d: 1420000,
      cost7dUsd: 18.4,
      runs7dCount: 164,
      avgLatencyMs: 840,
    },
    failureState: null,
    humanOwner: {
      id: "00000000-0000-0000-0000-000000000001",
      name: "Moses (CEO)",
      role: "owner",
    },
    killSwitch: false,
    sparkline7d: [14, 22, 19, 28, 31, 26, 34],
    sampleData: true,
  },
  {
    id: "trademark-watch",
    name: "Trademark Watch",
    codename: "TM-WATCH-02",
    status: "active",
    purpose:
      "Autonomous registry sentinel tracking trademark cancellations, abandonment notices, and statutory renewal deadlines.",
    scope:
      "Continuous polling of USPTO Open Data Portal and TSDR API across 25 core lifestyle, apparel, and consumer goods Nice classes.",
    systemsAccessed: [
      "USPTO Open Data Portal (ODP)",
      "USPTO Trademark Status & Document Retrieval (TSDR)",
      "EUIPO eSearch Portal",
      "UK IPO Trade Mark Inquiry",
    ],
    permittedActions: [
      "Poll status transitions to cancelled, expired, or abandoned",
      "Identify renewal deadlines inside 90 days and escalate to docket",
      "Draft candidate discovery records with registry links and dates",
    ],
    prohibitedActions: [
      "Cannot file statutory statements of use or Section 8/9 renewals",
      "Cannot contact trademark applicants, owners, or counsel of record",
      "Cannot clear a brand for commercial outreach without human diligence",
    ],
    inputs: [
      "USPTO Official Gazette bulk XML feeds",
      "TSDR status transition webhooks",
      "Nice Class 18, 25, 03, 14, 09, 28 priority watchlists",
    ],
    runSchedule: "Hourly at minute 15 (24 runs per day)",
    currentJob: "Waiting for next hourly registry poll (scheduled 19:15 UTC).",
    lastRunTime: "2026-10-08T18:15:00Z",
    sourceEvidence: [
      {
        title: "USPTO Gazette Vol. 148 No. 41 Cancellation Notices",
        url: "https://data.uspto.gov",
        timestamp: "2026-10-08T18:15:00Z",
      },
    ],
    outputRecordsCount: 512,
    costAndUsage: {
      tokensUsed7d: 890000,
      cost7dUsd: 11.2,
      runs7dCount: 168,
      avgLatencyMs: 420,
    },
    failureState: null,
    humanOwner: {
      id: "00000000-0000-0000-0000-000000000002",
      name: "Sarah Vance",
      role: "executive",
    },
    killSwitch: false,
    sparkline7d: [24, 24, 25, 24, 26, 24, 25],
    sampleData: true,
  },
  {
    id: "filings-intake",
    name: "Filings Intake",
    codename: "FILINGS-INTAKE-03",
    status: "active",
    purpose:
      "Bankruptcy docket and private trustee portfolio asset schedule parser and rights extraction engine.",
    scope:
      "Ingests Chapter 11 dockets (Delaware, SDNY, CDCA) and Oak Point liquidation feeds to detect dormant consumer brand assets.",
    systemsAccessed: [
      "Federal Judiciary PACER System",
      "Oak Point Trustee Bulk Data Feed",
      "Delaware Court Docket Automation",
    ],
    permittedActions: [
      "Extract Debtor Intellectual Property Schedules (Exhibit B)",
      "Cross-reference debtor legal entity against registered trademark owners",
      "Generate candidate dossier with bankruptcy case citation and trustee contacts",
    ],
    prohibitedActions: [
      "Cannot contact bankruptcy trustees or debtor counsel",
      "Cannot submit asset purchase bids or Section 363 inquiries",
      "Cannot modify legal ownership or chain-of-title records",
    ],
    inputs: [
      "Daily Chapter 11 voluntary petition notices",
      "Oak Point quarterly liquidation catalogs",
      "SEC 8-K bankruptcy notification filings",
    ],
    runSchedule: "Twice daily at 04:00 and 16:00 UTC",
    currentJob: "Completed SDNY Case 24-10492 debtor asset extraction.",
    lastRunTime: "2026-10-08T16:00:00Z",
    sourceEvidence: [
      {
        title: "SDNY Bankruptcy Court Docket #24-10492 Schedule B-4",
        url: "https://www.nysb.uscourts.gov",
        timestamp: "2026-10-08T16:00:00Z",
      },
    ],
    outputRecordsCount: 146,
    costAndUsage: {
      tokensUsed7d: 540000,
      cost7dUsd: 6.8,
      runs7dCount: 42,
      avgLatencyMs: 1250,
    },
    failureState: null,
    humanOwner: {
      id: "00000000-0000-0000-0000-000000000003",
      name: "Alex Mercer",
      role: "operator",
    },
    killSwitch: false,
    sparkline7d: [6, 8, 5, 9, 7, 11, 8],
    sampleData: true,
  },
];

export const SEED_AGENT_RUNS: AgentRun[] = [
  {
    id: "run-001",
    agentId: "nolan",
    agentName: "Nolan",
    timestamp: "2026-10-08T18:48:00Z",
    status: "awaiting_approval",
    inputSources: ["USPTO TSDR", "Delaware Bankruptcy 20-11234"],
    outputSummary:
      "Drafted preliminary acquisition thesis and calculated Global Brand Potential score of 88/100 for Delia's trademark portfolio. Identified 4 live retail licensees.",
    model: "claude-3-5-sonnet-20241022",
    promptVersion: "diligence-thesis-v2.4",
    affectedRecords: [
      {
        type: "candidate",
        id: "cand-001",
        label: "Delia's (Apparel Class 25)",
        href: "/market-radar",
      },
      {
        type: "approval",
        id: "appr-001",
        label: "Approve Acquisition Diligence Memo",
        href: "/work",
      },
    ],
    approvalRequired: true,
    approvalStatus: "pending",
    linkedApprovalId: "appr-001",
    errorMessage: null,
    durationMs: 1420,
    tokensPrompt: 4200,
    tokensCompletion: 1120,
    costUsd: 0.042,
    sampleData: true,
  },
  {
    id: "run-002",
    agentId: "trademark-watch",
    agentName: "Trademark Watch",
    timestamp: "2026-10-08T18:15:00Z",
    status: "completed",
    inputSources: ["USPTO Open Data Portal (ODP)"],
    outputSummary:
      "Processed 48 cancellation notices across Class 25 & 18. Detected 3 matching candidates with heritage consumer recall. Ingested into Market Radar queue.",
    model: "gpt-4o-mini",
    promptVersion: "uspto-cancellation-classifier-v1.8",
    affectedRecords: [
      {
        type: "candidate",
        id: "cand-004",
        label: "B. Moss Clothing (Class 25)",
        href: "/market-radar",
      },
      {
        type: "candidate",
        id: "cand-006",
        label: "Rugged Bear (Class 25)",
        href: "/market-radar",
      },
    ],
    approvalRequired: false,
    approvalStatus: "not_required",
    errorMessage: null,
    durationMs: 380,
    tokensPrompt: 3100,
    tokensCompletion: 450,
    costUsd: 0.008,
    sampleData: true,
  },
  {
    id: "run-003",
    agentId: "filings-intake",
    agentName: "Filings Intake",
    timestamp: "2026-10-08T16:00:00Z",
    status: "completed",
    inputSources: ["SDNY Bankruptcy Docket #24-10492"],
    outputSummary:
      "Parsed Section 363 asset declaration. Extracted schedule of 12 dormant luxury footwear trademarks. Chain of title verified against Delaware corporate registry.",
    model: "claude-3-5-sonnet-20241022",
    promptVersion: "bankruptcy-schedule-extractor-v3.1",
    affectedRecords: [
      {
        type: "brand",
        id: "10000000-0000-0000-0000-000000000001",
        label: "Ralph & Russo",
        href: "/portfolio/ralph-and-russo",
      },
    ],
    approvalRequired: false,
    approvalStatus: "not_required",
    errorMessage: null,
    durationMs: 2450,
    tokensPrompt: 7800,
    tokensCompletion: 1850,
    costUsd: 0.089,
    sampleData: true,
  },
  {
    id: "run-004",
    agentId: "nolan",
    agentName: "Nolan",
    timestamp: "2026-10-08T14:30:00Z",
    status: "awaiting_approval",
    inputSources: ["Deal Pipeline", "Target Corporation License Agreement"],
    outputSummary:
      "Evaluated commercial proposal for Paco Jeans x Target retail expansion. Drafted minimum guarantee royalty structure (\$350k MGR / 6.5% net sales).",
    model: "claude-3-5-sonnet-20241022",
    promptVersion: "commercial-terms-structuring-v2.0",
    affectedRecords: [
      {
        type: "opportunity",
        id: "opp-002",
        label: "Paco Jeans x Target Retail Program",
        href: "/deals",
      },
      {
        type: "approval",
        id: "appr-002",
        label: "Authorize Commercial Economics",
        href: "/work",
      },
    ],
    approvalRequired: true,
    approvalStatus: "pending",
    linkedApprovalId: "appr-002",
    errorMessage: null,
    durationMs: 1820,
    tokensPrompt: 5100,
    tokensCompletion: 1400,
    costUsd: 0.055,
    sampleData: true,
  },
  {
    id: "run-005",
    agentId: "trademark-watch",
    agentName: "Trademark Watch",
    timestamp: "2026-10-08T13:15:00Z",
    status: "completed",
    inputSources: ["USPTO TSDR API"],
    outputSummary:
      "Routine hourly check. 12 marks evaluated; all active without adverse opposition or abandonment proceedings.",
    model: "gpt-4o-mini",
    promptVersion: "uspto-cancellation-classifier-v1.8",
    affectedRecords: [],
    approvalRequired: false,
    approvalStatus: "not_required",
    errorMessage: null,
    durationMs: 290,
    tokensPrompt: 1800,
    tokensCompletion: 120,
    costUsd: 0.003,
    sampleData: true,
  },
  {
    id: "run-006",
    agentId: "filings-intake",
    agentName: "Filings Intake",
    timestamp: "2026-10-08T04:00:00Z",
    status: "failed",
    inputSources: ["Oak Point Liquidation Feed"],
    outputSummary: "Connection timeout while requesting quarterly trustee export archive.",
    model: "claude-3-5-sonnet-20241022",
    promptVersion: "bankruptcy-schedule-extractor-v3.1",
    affectedRecords: [],
    approvalRequired: false,
    approvalStatus: "not_required",
    errorMessage: "HTTP 504 Gateway Timeout: Remote feed server did not respond within 30,000ms. Queued for scheduled retry.",
    durationMs: 30000,
    tokensPrompt: 450,
    tokensCompletion: 0,
    costUsd: 0.001,
    sampleData: true,
  },
];

// In-Memory store singleton for runtime mutations (kill switch, new runs)
class AgentStore {
  private agents: Map<string, AgentWorkspace> = new Map();
  private runs: AgentRun[] = [];
  private tokenHashes: Map<string, string> = new Map(); // agentId -> tokenHash

  constructor() {
    // Populate seed agents
    SEED_AGENTS.forEach((agent) => {
      this.agents.set(agent.id, { ...agent });
    });
    // Populate seed runs
    this.runs = [...SEED_AGENT_RUNS];

    // Populate token hashes
    Object.entries(AGENT_DEV_TOKENS).forEach(([agentId, rawToken]) => {
      this.tokenHashes.set(agentId, hashToken(rawToken));
    });
  }

  getAgents(): AgentWorkspace[] {
    return Array.from(this.agents.values());
  }

  getAgentById(id: string): AgentWorkspace | undefined {
    return this.agents.get(id);
  }

  getRuns(agentId?: string): AgentRun[] {
    if (agentId) {
      return this.runs.filter((r) => r.agentId === agentId);
    }
    return [...this.runs];
  }

  getRunById(runId: string): AgentRun | undefined {
    return this.runs.find((r) => r.id === runId);
  }

  setKillSwitch(agentId: string, killSwitch: boolean): AgentWorkspace | null {
    const agent = this.agents.get(agentId);
    if (!agent) return null;
    agent.killSwitch = killSwitch;
    agent.status = killSwitch ? "killed" : "active";
    this.agents.set(agentId, { ...agent });
    return this.agents.get(agentId) || null;
  }

  verifyBearerToken(token: string): AgentWorkspace | null {
    const incomingHash = hashToken(token);
    for (const [agentId, storedHash] of this.tokenHashes.entries()) {
      if (storedHash === incomingHash) {
        return this.agents.get(agentId) || null;
      }
    }
    return null;
  }

  addRun(run: Omit<AgentRun, "id" | "timestamp" | "sampleData">): AgentRun {
    const newRun: AgentRun = {
      ...run,
      id: `run-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      timestamp: new Date().toISOString(),
      sampleData: false,
    };
    this.runs.unshift(newRun);

    // Update agent last run time and stats
    const agent = this.agents.get(run.agentId);
    if (agent) {
      agent.lastRunTime = newRun.timestamp;
      agent.outputRecordsCount += newRun.affectedRecords.length || 1;
      agent.costAndUsage.runs7dCount += 1;
      agent.costAndUsage.tokensUsed7d +=
        (newRun.tokensPrompt || 0) + (newRun.tokensCompletion || 0);
      agent.costAndUsage.cost7dUsd += newRun.costUsd || 0;
      this.agents.set(run.agentId, { ...agent });
    }

    return newRun;
  }
}

// Global singleton to survive module re-evaluations in dev
declare global {
  var __venturedAgentStore: AgentStore | undefined;
}

export const agentStore: AgentStore =
  globalThis.__venturedAgentStore || (globalThis.__venturedAgentStore = new AgentStore());
