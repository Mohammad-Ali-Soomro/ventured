export type ConnectorRetryState = "healthy" | "retrying" | "backoff" | "degraded";

export type Connector = {
  id: string;
  name: string;
  lane: string;
  endpoint: string;
  lastSuccessfulRun: string;
  itemsProcessed24h: number;
  itemsProcessedLifetime: number;
  errorCount24h: number;
  lastError: string | null;
  retryState: ConnectorRetryState;
  sourceLatencyMs: number;
  owningHuman: {
    id: string;
    name: string;
    role: string;
  };
  status: "live" | "scheduled" | "import_only" | "degraded";
};

export type AuditLogEntry = {
  id: string;
  timestamp: string;
  actorId: string;
  actorName: string;
  actorRole: "owner" | "executive" | "operator" | "agent";
  action: string;
  entityType: string;
  entityId: string;
  entityLabel: string;
  before: Record<string, unknown> | null;
  after: Record<string, unknown> | null;
  metadata?: Record<string, unknown>;
};

export type DataQualityIssueSeverity = "high" | "medium" | "low";

export type DataQualityIssueKind =
  | "missing_owner"
  | "missing_source"
  | "stale_next_action"
  | "invalid_status"
  | "stale_rights_verification";

export type DataQualityIssue = {
  id: string;
  kind: DataQualityIssueKind;
  title: string;
  description: string;
  severity: DataQualityIssueSeverity;
  affectedCount: number;
  records: {
    id: string;
    label: string;
    entityType: "brand" | "opportunity" | "candidate" | "right";
    href: string;
    detail: string;
  }[];
};

export type DepartmentStatus = "active" | "not_configured";

export type DepartmentScorecard = {
  id: string;
  number: number;
  name: string;
  leadName: string;
  leadRole: string;
  status: DepartmentStatus;
  keyMetricLabel: string;
  keyMetricValue: string;
  secondaryInfo: string;
  targetLink: string;
  description: string;
};
