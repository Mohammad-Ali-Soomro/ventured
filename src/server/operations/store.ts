import type {
  Connector,
  AuditLogEntry,
  DataQualityIssue,
  DepartmentScorecard,
} from "@/types/operations";
import { getAuditEvents } from "@/server/audit";

export const SEED_CONNECTORS: Connector[] = [
  {
    id: "uspto-odp",
    name: "USPTO Open Data Portal (ODP)",
    lane: "Trademark Events & Cancellations",
    endpoint: "https://api.data.uspto.gov/api/v1/trademarks/search",
    lastSuccessfulRun: "2026-10-08T18:30:00Z",
    itemsProcessed24h: 342,
    itemsProcessedLifetime: 14890,
    errorCount24h: 0,
    lastError: null,
    retryState: "healthy",
    sourceLatencyMs: 310,
    owningHuman: {
      id: "00000000-0000-0000-0000-000000000001",
      name: "Moses (CEO)",
      role: "owner",
    },
    status: "live",
  },
  {
    id: "uspto-tsdr",
    name: "USPTO TSDR API (Status & Documents)",
    lane: "Trademark Status & Chain-of-Title",
    endpoint: "https://tsdr.uspto.gov/status",
    lastSuccessfulRun: "2026-10-08T18:15:00Z",
    itemsProcessed24h: 128,
    itemsProcessedLifetime: 8420,
    errorCount24h: 1,
    lastError: "Rate limit threshold reached (handled with backoff queue)",
    retryState: "healthy",
    sourceLatencyMs: 540,
    owningHuman: {
      id: "00000000-0000-0000-0000-000000000002",
      name: "Sarah Vance",
      role: "executive",
    },
    status: "live",
  },
  {
    id: "ch11-delaware",
    name: "U.S. Bankruptcy Court (Delaware Docket)",
    lane: "Chapter 11 Debtor IP Schedules",
    endpoint: "https://www.deb.uscourts.gov/dockets",
    lastSuccessfulRun: "2026-10-08T15:45:00Z",
    itemsProcessed24h: 24,
    itemsProcessedLifetime: 1240,
    errorCount24h: 0,
    lastError: null,
    retryState: "healthy",
    sourceLatencyMs: 890,
    owningHuman: {
      id: "00000000-0000-0000-0000-000000000003",
      name: "Alex Mercer",
      role: "operator",
    },
    status: "scheduled",
  },
  {
    id: "ch11-sdny",
    name: "U.S. Bankruptcy Court (SDNY Docket)",
    lane: "Chapter 11 Section 363 Sales",
    endpoint: "https://www.nysb.uscourts.gov/dockets",
    lastSuccessfulRun: "2026-10-08T14:20:00Z",
    itemsProcessed24h: 16,
    itemsProcessedLifetime: 980,
    errorCount24h: 0,
    lastError: null,
    retryState: "healthy",
    sourceLatencyMs: 920,
    owningHuman: {
      id: "00000000-0000-0000-0000-000000000003",
      name: "Alex Mercer",
      role: "operator",
    },
    status: "scheduled",
  },
  {
    id: "oak-point",
    name: "Oak Point Trustee Feed",
    lane: "Dormant Private Estate Portfolios",
    endpoint: "sftp://feed.oakpoint.com/liquidations",
    lastSuccessfulRun: "2026-10-08T08:00:00Z",
    itemsProcessed24h: 4,
    itemsProcessedLifetime: 310,
    errorCount24h: 1,
    lastError: "Connection timeout on remote archive; queued for scheduled retry",
    retryState: "backoff",
    sourceLatencyMs: 1450,
    owningHuman: {
      id: "00000000-0000-0000-0000-000000000002",
      name: "Sarah Vance",
      role: "executive",
    },
    status: "degraded",
  },
  {
    id: "google-patents",
    name: "Google Patents Global Prior Art",
    lane: "Global Utility & Design Prior Art",
    endpoint: "https://patents.google.com/api",
    lastSuccessfulRun: "2026-10-06T12:00:00Z",
    itemsProcessed24h: 0,
    itemsProcessedLifetime: 540,
    errorCount24h: 0,
    lastError: null,
    retryState: "healthy",
    sourceLatencyMs: 220,
    owningHuman: {
      id: "00000000-0000-0000-0000-000000000001",
      name: "Moses (CEO)",
      role: "owner",
    },
    status: "import_only",
  },
];

export const SEED_DEPARTMENTS: DepartmentScorecard[] = [
  {
    id: "dept-1",
    number: 1,
    name: "Executive & Portfolio Strategy",
    leadName: "Moses (CEO)",
    leadRole: "owner",
    status: "active",
    keyMetricLabel: "Active Brands",
    keyMetricValue: "5 Brands",
    secondaryInfo: "3 Decisions pending owner approval",
    targetLink: "/command-center",
    description: "Capital allocation, portfolio governance, and brand acquisition thesis.",
  },
  {
    id: "dept-2",
    number: 2,
    name: "Legal & Rights Diligence",
    leadName: "Sarah Vance",
    leadRole: "executive",
    status: "active",
    keyMetricLabel: "Registered Matters",
    keyMetricValue: "16 Matters",
    secondaryInfo: "2 Rights need confirmation",
    targetLink: "/ip-rights",
    description: "Chain-of-title verification, trademark clearing, and licensing covenants.",
  },
  {
    id: "dept-3",
    number: 3,
    name: "Trademark Acquisition",
    leadName: "Moses (CEO)",
    leadRole: "owner",
    status: "active",
    keyMetricLabel: "Sourced Candidates",
    keyMetricValue: "6 Candidates",
    secondaryInfo: "Delia's at 88/100 potential",
    targetLink: "/market-radar",
    description: "Direct IP acquisition, bankruptcy auctions, and trustee asset purchase agreements.",
  },
  {
    id: "dept-4",
    number: 4,
    name: "Commercial Licensing",
    leadName: "Alex Mercer",
    leadRole: "operator",
    status: "active",
    keyMetricLabel: "Open Opportunities",
    keyMetricValue: "10 Deals",
    secondaryInfo: "\$2.4M Pipeline value",
    targetLink: "/deals",
    description: "Commercial pitching, licensee partner negotiation, and royalty rate structuring.",
  },
  {
    id: "dept-5",
    number: 5,
    name: "Partner Management & Retail",
    leadName: "Alex Mercer",
    leadRole: "operator",
    status: "active",
    keyMetricLabel: "Strategic Partners",
    keyMetricValue: "6 Key Partners",
    secondaryInfo: "Target, Kith, Uniqlo, Luxottica",
    targetLink: "/deals/partners",
    description: "Distribution channels, department store retail programs, and manufacturing covenants.",
  },
  {
    id: "dept-6",
    number: 6,
    name: "Brand Heritage & Creative Archives",
    leadName: "Unassigned",
    leadRole: "unassigned",
    status: "not_configured",
    keyMetricLabel: "Cataloged Assets",
    keyMetricValue: "Not configured",
    secondaryInfo: "Pending archive digitization",
    targetLink: "/portfolio",
    description: "Original brand guidelines, lookbooks, vintage advertising, and packaging archives.",
  },
  {
    id: "dept-7",
    number: 7,
    name: "Royalty Accounting & Finance",
    leadName: "Sarah Vance",
    leadRole: "executive",
    status: "active",
    keyMetricLabel: "Money States",
    keyMetricValue: "8 Distinct States",
    secondaryInfo: "Contracted MGRs enforced",
    targetLink: "/finance",
    description: "Licensee statement audit, minimum guarantee tracking, and payment reconciliation.",
  },
  {
    id: "dept-8",
    number: 8,
    name: "Technology & AI Agents (VSI)",
    leadName: "Moses (CEO)",
    leadRole: "owner",
    status: "active",
    keyMetricLabel: "Autonomous Agents",
    keyMetricValue: "3 Active Agents",
    secondaryInfo: "Nolan, TM Watch, Filings Intake",
    targetLink: "/agents",
    description: "Ventured Super Intelligence agents, prompt engineering, and docket scrapers.",
  },
  {
    id: "dept-9",
    number: 9,
    name: "Operations & Governance",
    leadName: "Sarah Vance",
    leadRole: "executive",
    status: "active",
    keyMetricLabel: "Data Connectors",
    keyMetricValue: "6 Connectors",
    secondaryInfo: "100% Audit trail logging",
    targetLink: "/operations",
    description: "System observability, data ingestion pipelines, and compliance verification.",
  },
  {
    id: "dept-10",
    number: 10,
    name: "Market Research & Consumer Signals",
    leadName: "Unassigned",
    leadRole: "unassigned",
    status: "not_configured",
    keyMetricLabel: "Signal Feeds",
    keyMetricValue: "Not configured",
    secondaryInfo: "Consumer recall indices unmapped",
    targetLink: "/market-radar",
    description: "Consumer sentiment polling, search interest trends, and nostalgia metrics.",
  },
  {
    id: "dept-11",
    number: 11,
    name: "International Distribution & Customs",
    leadName: "Unassigned",
    leadRole: "unassigned",
    status: "not_configured",
    keyMetricLabel: "Territory Covenants",
    keyMetricValue: "Not configured",
    secondaryInfo: "Customs recordations pending",
    targetLink: "/ip-rights",
    description: "Cross-border gray-market protection, customs trademark recordation, and tariff compliance.",
  },
  {
    id: "dept-12",
    number: 12,
    name: "Media, PR & Brand Equity",
    leadName: "Unassigned",
    leadRole: "unassigned",
    status: "not_configured",
    keyMetricLabel: "Press Campaigns",
    keyMetricValue: "Not configured",
    secondaryInfo: "Agency retainers unassigned",
    targetLink: "/portfolio",
    description: "Brand revival press announcements, influencer partnerships, and cultural storytelling.",
  },
  {
    id: "dept-13",
    number: 13,
    name: "Investor Relations & Capital Allocation",
    leadName: "Unassigned",
    leadRole: "unassigned",
    status: "not_configured",
    keyMetricLabel: "Fund Vehicles",
    keyMetricValue: "Not configured",
    secondaryInfo: "LP reporting portal unconfigured",
    targetLink: "/finance",
    description: "Limited partner reporting, acquisition co-investment syndicates, and equity returns.",
  },
];

export const SEED_DATA_QUALITY_ISSUES: DataQualityIssue[] = [
  {
    id: "dq-1",
    kind: "missing_source",
    title: "Missing Source Verification URL",
    description: "Rights record has no verifiable primary registry or court docket citation.",
    severity: "high",
    affectedCount: 2,
    records: [
      {
        id: "r8",
        label: "Totokaelo (Digital & Virtual Assets, Global)",
        entityType: "right",
        href: "/portfolio/totokaelo",
        detail: "Domain ownership totokaelo.com active but ICANN assignment missing counsel sign-off.",
      },
      {
        id: "r16",
        label: "Destination Earth (Home, EU)",
        entityType: "right",
        href: "/portfolio/destination-earth",
        detail: "EUIPO registration search incomplete; prior art identified without docket link.",
      },
    ],
  },
  {
    id: "dq-2",
    kind: "stale_next_action",
    title: "Overdue Commercial Next Action",
    description: "Active deal commitment target date has lapsed without a recorded update.",
    severity: "high",
    affectedCount: 2,
    records: [
      {
        id: "opp-001",
        label: "Ralph & Russo x Luxottica (Eyewear)",
        entityType: "opportunity",
        href: "/deals",
        detail: "Next action 'Receive counsel mark-up on section 4.2' was due on 2026-10-04 (overdue).",
      },
      {
        id: "opp-003",
        label: "Delia's x Urban Outfitters (Apparel)",
        entityType: "opportunity",
        href: "/deals",
        detail: "Target commitment was due on 2026-10-06 (overdue).",
      },
    ],
  },
  {
    id: "dq-3",
    kind: "missing_owner",
    title: "Unassigned Department or Opportunity Lead",
    description: "Record has no responsible individual assigned for operational accountability.",
    severity: "medium",
    affectedCount: 5,
    records: [
      {
        id: "dept-6",
        label: "Brand Heritage & Creative Archives",
        entityType: "brand",
        href: "/operations",
        detail: "Department has no assigned lead officer.",
      },
      {
        id: "dept-10",
        label: "Market Research & Consumer Signals",
        entityType: "brand",
        href: "/operations",
        detail: "Department has no assigned lead officer.",
      },
    ],
  },
  {
    id: "dq-4",
    kind: "stale_rights_verification",
    title: "Stale Rights Verification (>90 Days)",
    description: "Chain-of-title review period has expired and requires legal re-verification.",
    severity: "medium",
    affectedCount: 1,
    records: [
      {
        id: "10000000-0000-0000-0000-000000000003",
        label: "Paco Jeans",
        entityType: "brand",
        href: "/portfolio/paco-jeans",
        detail: "Last formal legal review occurred on 2026-06-15 (115 days ago).",
      },
    ],
  },
  {
    id: "dq-5",
    kind: "invalid_status",
    title: "Premature Progression Blocked by Rights Gating",
    description: "Commercial deal attempted to move past outreach while rights were uncleared.",
    severity: "low",
    affectedCount: 1,
    records: [
      {
        id: "opp-004",
        label: "Destination Earth x REI (Accessories)",
        entityType: "opportunity",
        href: "/deals",
        detail: "Rights state is 'rights_need_confirmation'. Progression safely blocked by Rule 3.",
      },
    ],
  },
];

export async function getConnectors(): Promise<Connector[]> {
  return [...SEED_CONNECTORS];
}

export async function getDepartments(): Promise<DepartmentScorecard[]> {
  return [...SEED_DEPARTMENTS];
}

export async function getDataQualityIssues(): Promise<DataQualityIssue[]> {
  return [...SEED_DATA_QUALITY_ISSUES];
}

export async function getOperationsAuditLog(filters?: {
  actor?: string;
  action?: string;
  entityType?: string;
}): Promise<AuditLogEntry[]> {
  const allEvents = await getAuditEvents(200);

  let mapped: AuditLogEntry[] = allEvents.map((evt) => ({
    id: evt.id,
    timestamp: evt.createdAt,
    actorId: evt.actorId || "00000000-0000-0000-0000-000000000001",
    actorName: evt.actorName || "Moses (CEO)",
    actorRole: (evt.actorRole as AuditLogEntry["actorRole"]) || "owner",
    action: evt.action,
    entityType: evt.entityType,
    entityId: evt.entityId || "system",
    entityLabel: evt.entityLabel || evt.entityType,
    before: evt.before || null,
    after: evt.after || null,
    metadata: evt.metadata,
  }));

  if (filters?.actor && filters.actor !== "all") {
    mapped = mapped.filter((e) =>
      e.actorName.toLowerCase().includes(filters.actor!.toLowerCase())
    );
  }
  if (filters?.action && filters.action !== "all") {
    mapped = mapped.filter((e) =>
      e.action.toLowerCase().includes(filters.action!.toLowerCase())
    );
  }
  if (filters?.entityType && filters.entityType !== "all") {
    mapped = mapped.filter(
      (e) => e.entityType.toLowerCase() === filters.entityType!.toLowerCase()
    );
  }

  return mapped;
}
