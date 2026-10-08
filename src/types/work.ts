export type WorkItemKind = "approval" | "task" | "obligation" | "escalation";

export type ApprovalType =
  | "rights_confirmation"
  | "brand_creative_approval"
  | "proposal_send_approval"
  | "commercial_economics"
  | "legal_review"
  | "budget"
  | "acquisition_diligence"
  | "exception_closure";

export const APPROVAL_TYPE_OPTIONS: { id: ApprovalType; label: string; description: string }[] = [
  {
    id: "rights_confirmation",
    label: "Rights confirmation",
    description: "Confirmation of trademark status, territory clearance, or license scope.",
  },
  {
    id: "brand_creative_approval",
    label: "Brand or creative approval",
    description: "Packaging, lookbook, trademark placement, or creative direction sign-off.",
  },
  {
    id: "proposal_send_approval",
    label: "Proposal or send approval",
    description: "Formal commercial outreach, term sheet submission, or partnership proposal.",
  },
  {
    id: "commercial_economics",
    label: "Commercial economics",
    description: "Royalty minimums, advance payment schedules, or wholesale rate changes.",
  },
  {
    id: "legal_review",
    label: "Legal review",
    description: "Indemnification, governing jurisdiction, or license agreement warranty clauses.",
  },
  {
    id: "budget",
    label: "Budget",
    description: "Capital commitment, legal retainer allocation, or diligence filing costs.",
  },
  {
    id: "acquisition_diligence",
    label: "Acquisition diligence",
    description: "Opening bankruptcy court asset purchase bid or trademark purchase deed.",
  },
  {
    id: "exception_closure",
    label: "Exception closure",
    description: "Resolution of an unconfirmed right, title cloud, or audit exception.",
  },
];

export interface WorkItem {
  id: string;
  kind: WorkItemKind;
  approvalType?: ApprovalType;
  title: string;
  status: "pending" | "in_progress" | "approved" | "rejected" | "completed";
  ownerId: string;
  ownerName: string;
  dueDate: string;
  isOverdue?: boolean;
  nextAction: string;
  sourceUrl?: string | null;
  entityType: "brand" | "opportunity" | "contract" | "matter" | "agent_run";
  entityId?: string | null;
  entityLabel: string;
  entityHref?: string;
  escalationRule?: string | null;
  agentRunId?: string | null;
  requestedBy?: string;
  description?: string;
  resolutionReason?: string | null;
  resolvedAt?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface WorkStats {
  pendingApprovalsCount: number;
  openTasksCount: number;
  activeObligationsCount: number;
  openEscalationsCount: number;
  oldestApprovalAgeDays: number;
}
