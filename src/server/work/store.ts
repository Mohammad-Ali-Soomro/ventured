import type { WorkItem, WorkItemKind, WorkStats } from "@/types/work";

// Initial Seed Work Items (mirrors supabase/seed.sql)
const workItemsStore: WorkItem[] = [
  // 4 Pending Approvals for Moses (Owner)
  {
    id: "40000000-0000-0000-0000-000000000001",
    kind: "approval",
    approvalType: "acquisition_diligence",
    title: "Approve Ralph & Russo Trademark Purchase Agreement ($1.4M)",
    status: "pending",
    ownerId: "00000000-0000-0000-0000-000000000001",
    ownerName: "Moses (CEO)",
    dueDate: "2026-10-10",
    isOverdue: false,
    nextAction: "Review closing contract and escrow terms for trademark deed",
    sourceUrl: "https://ventured.com/docs/rr-purchase-agreement.pdf",
    entityType: "brand",
    entityId: "10000000-0000-0000-0000-000000000001",
    entityLabel: "Ralph & Russo",
    entityHref: "/portfolio/ralph-and-russo",
    escalationRule: "Escalate to board if unreviewed after 72 hours",
    requestedBy: "Sarah Vance (Executive)",
    description: "Definitive asset purchase agreement for worldwide Class 18, 25, and 03 trademark portfolio from liquidator.",
    createdAt: "2026-10-06T09:00:00Z",
    updatedAt: "2026-10-06T09:00:00Z",
  },
  {
    id: "40000000-0000-0000-0000-000000000002",
    kind: "approval",
    approvalType: "commercial_economics",
    title: "Sign Kering Eyewear Exclusive License Term Sheet",
    status: "pending",
    ownerId: "00000000-0000-0000-0000-000000000001",
    ownerName: "Moses (CEO)",
    dueDate: "2026-10-11",
    isOverdue: false,
    nextAction: "Authorize minimum guaranteed royalty ($450K/yr) commitment",
    sourceUrl: "https://ventured.com/docs/kering-terms.pdf",
    entityType: "opportunity",
    entityId: "30000000-0000-0000-0000-000000000001",
    entityLabel: "Kering Eyewear // Ralph & Russo",
    entityHref: "/deals",
    escalationRule: "Notify legal counsel on execution",
    requestedBy: "Alex Mercer (Operator)",
    description: "Term sheet establishing 5-year exclusive eyewear license across US & Europe with $450k/year minimum floor.",
    createdAt: "2026-10-07T14:30:00Z",
    updatedAt: "2026-10-07T14:30:00Z",
  },
  {
    id: "40000000-0000-0000-0000-000000000003",
    kind: "approval",
    approvalType: "budget",
    title: "Authorize Diligence Expenditure: Totokaelo IP Chain Tracing ($8,500)",
    status: "pending",
    ownerId: "00000000-0000-0000-0000-000000000001",
    ownerName: "Moses (CEO)",
    dueDate: "2026-10-09",
    isOverdue: false,
    nextAction: "Approve retainer fee for specialized Delaware bankruptcy counsel",
    sourceUrl: "https://ventured.com/docs/invoice-delaware-counsel.pdf",
    entityType: "brand",
    entityId: "10000000-0000-0000-0000-000000000002",
    entityLabel: "Totokaelo",
    entityHref: "/portfolio/totokaelo",
    escalationRule: "Direct CEO signature required per Rule 2",
    requestedBy: "Sarah Vance (Executive)",
    description: "Specialized bankruptcy title audit fee to verify assignment chains across dissolved holding vehicles.",
    createdAt: "2026-10-08T08:15:00Z",
    updatedAt: "2026-10-08T08:15:00Z",
  },
  {
    id: "40000000-0000-0000-0000-000000000004",
    kind: "approval",
    approvalType: "rights_confirmation",
    title: "Approve Rights Clearance: Destination Earth US Outerwear Mark",
    status: "pending",
    ownerId: "00000000-0000-0000-0000-000000000001",
    ownerName: "Moses (CEO)",
    dueDate: "2026-10-12",
    isOverdue: false,
    nextAction: "Confirm transition from diligence_in_progress to cleared_for_authorized_outreach",
    sourceUrl: "https://ventured.com/docs/dest-earth-opinion.pdf",
    entityType: "opportunity",
    entityId: "30000000-0000-0000-0000-000000000008",
    entityLabel: "Samsonite // Destination Earth",
    entityHref: "/deals",
    escalationRule: "Rights mutation requires Moses sovereign approval",
    requestedBy: "Nolan (AI Agent)",
    agentRunId: "run-nolan-7892",
    description: "External legal opinion affirms no third-party claims or deadwood liens remain on US Class 25 trademark.",
    createdAt: "2026-10-08T11:00:00Z",
    updatedAt: "2026-10-08T11:00:00Z",
  },

  // Tasks
  {
    id: "40000000-0000-0000-0000-000000000005",
    kind: "task",
    title: "Conduct USPTO TSDR status audit for Paco Jeans Class 25",
    status: "in_progress",
    ownerId: "00000000-0000-0000-0000-000000000003",
    ownerName: "Alex Mercer",
    dueDate: "2026-10-13",
    isOverdue: false,
    nextAction: "Verify renewal declaration Section 8/9 filings",
    sourceUrl: "https://tsdr.uspto.gov/#caseNumber=74112233",
    entityType: "brand",
    entityId: "10000000-0000-0000-0000-000000000003",
    entityLabel: "Paco Jeans",
    entityHref: "/portfolio/paco-jeans",
    escalationRule: "Notify Alex Mercer if overdue",
    createdAt: "2026-10-05T12:00:00Z",
    updatedAt: "2026-10-05T12:00:00Z",
  },
  {
    id: "40000000-0000-0000-0000-000000000008",
    kind: "task",
    title: "Draft formal licensee term sheet for Paco Jeans x Centric Brands",
    status: "in_progress",
    ownerId: "00000000-0000-0000-0000-000000000003",
    ownerName: "Alex Mercer",
    dueDate: "2026-10-16",
    isOverdue: false,
    nextAction: "Incorporate off-price distribution percentage caps",
    sourceUrl: "https://ventured.com/docs/term-sheet-template.docx",
    entityType: "opportunity",
    entityId: "30000000-0000-0000-0000-000000000004",
    entityLabel: "Centric Brands // Paco Jeans",
    entityHref: "/deals",
    escalationRule: "Requires Sarah Vance review prior to dispatch",
    createdAt: "2026-10-06T15:00:00Z",
    updatedAt: "2026-10-06T15:00:00Z",
  },
  {
    id: "40000000-0000-0000-0000-000000000009",
    kind: "task",
    title: "Assemble high-resolution archive lookbook for Totokaelo",
    status: "completed",
    ownerId: "00000000-0000-0000-0000-000000000002",
    ownerName: "Sarah Vance",
    dueDate: "2026-10-04",
    isOverdue: false,
    nextAction: "Transmitted to Nordstrom creative team",
    sourceUrl: "https://ventured.com/assets/totokaelo-archive.pdf",
    entityType: "brand",
    entityId: "10000000-0000-0000-0000-000000000002",
    entityLabel: "Totokaelo",
    entityHref: "/portfolio/totokaelo",
    escalationRule: null,
    createdAt: "2026-10-01T10:00:00Z",
    updatedAt: "2026-10-04T16:00:00Z",
  },

  // Obligations
  {
    id: "40000000-0000-0000-0000-000000000006",
    kind: "obligation",
    title: "Submit Q3 Samsonite licensee royalty statement audit",
    status: "pending",
    ownerId: "00000000-0000-0000-0000-000000000002",
    ownerName: "Sarah Vance",
    dueDate: "2026-10-20",
    isOverdue: false,
    nextAction: "Reconcile reported distributor units against minimum floor",
    sourceUrl: "https://ventured.com/finance/samsonite-q3",
    entityType: "opportunity",
    entityId: "30000000-0000-0000-0000-000000000008",
    entityLabel: "Samsonite International",
    entityHref: "/deals",
    escalationRule: "Contractual audit deadline under Section 6.2",
    createdAt: "2026-10-04T09:00:00Z",
    updatedAt: "2026-10-04T09:00:00Z",
  },
  {
    id: "40000000-0000-0000-0000-000000000010",
    kind: "obligation",
    title: "File statutory trademark renewal affidavit for Ralph & Russo UK mark",
    status: "pending",
    ownerId: "00000000-0000-0000-0000-000000000001",
    ownerName: "Moses (CEO)",
    dueDate: "2026-11-15",
    isOverdue: false,
    nextAction: "Instruct London trademark solicitors to remit UKIPO fee",
    sourceUrl: "https://www.ipo.gov.uk/tmcase/Results/1/UK00003291823",
    entityType: "brand",
    entityId: "10000000-0000-0000-0000-000000000001",
    entityLabel: "Ralph & Russo",
    entityHref: "/portfolio/ralph-and-russo",
    escalationRule: "Statutory deadline non-extendable",
    createdAt: "2026-10-02T11:00:00Z",
    updatedAt: "2026-10-02T11:00:00Z",
  },

  // Escalations
  {
    id: "40000000-0000-0000-0000-000000000007",
    kind: "escalation",
    title: "Resolve conflicting trademark filing: State Property in Class 18",
    status: "pending",
    ownerId: "00000000-0000-0000-0000-000000000002",
    ownerName: "Sarah Vance",
    dueDate: "2026-10-14",
    isOverdue: false,
    nextAction: "Draft opposition notice or negotiate coexistence agreement",
    sourceUrl: "https://tsdr.uspto.gov/#caseNumber=86554434",
    entityType: "brand",
    entityId: "10000000-0000-0000-0000-000000000004",
    entityLabel: "State Property",
    entityHref: "/portfolio/state-property",
    escalationRule: "30-day opposition window closes soon",
    createdAt: "2026-10-03T14:00:00Z",
    updatedAt: "2026-10-03T14:00:00Z",
  },
  {
    id: "40000000-0000-0000-0000-000000000011",
    kind: "escalation",
    title: "Overdue title review: State Property license progression locked",
    status: "pending",
    ownerId: "00000000-0000-0000-0000-000000000001",
    ownerName: "Moses (CEO)",
    dueDate: "2026-10-05", // Overdue
    isOverdue: true,
    nextAction: "Review examiner notice on abandonment inquiry with IP counsel",
    sourceUrl: "https://tsdr.uspto.gov/#caseNumber=86554433",
    entityType: "opportunity",
    entityId: "30000000-0000-0000-0000-000000000006",
    entityLabel: "Centric Brands // State Property",
    entityHref: "/deals",
    escalationRule: "48h SLA breached. Escalated to Moses.",
    createdAt: "2026-10-01T08:00:00Z",
    updatedAt: "2026-10-05T09:00:00Z",
  },
];

export function getAllWorkItems(kind?: WorkItemKind): WorkItem[] {
  if (!kind) return workItemsStore;
  return workItemsStore.filter((w) => w.kind === kind);
}

export function getPendingApprovalsForOwner(): WorkItem[] {
  return workItemsStore
    .filter(
      (w) =>
        w.kind === "approval" &&
        w.status === "pending" &&
        w.ownerId === "00000000-0000-0000-0000-000000000001"
    )
    .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())
    .slice(0, 3);
}

export function getWorkItemById(id: string): WorkItem | null {
  return workItemsStore.find((w) => w.id === id) || null;
}

export function resolveApprovalWorkItem(
  id: string,
  decision: "approved" | "rejected",
  reason: string,
  resolvedBy: string = "Moses (CEO)"
): { success: boolean; item?: WorkItem; error?: string } {
  const item = workItemsStore.find((w) => w.id === id);
  if (!item) {
    return { success: false, error: "Work item not found" };
  }

  item.status = decision;
  item.resolutionReason = reason;
  item.resolvedAt = new Date().toISOString();
  item.updatedAt = new Date().toISOString();
  item.nextAction = `Resolved (${decision}) by ${resolvedBy}: "${reason}"`;

  return { success: true, item };
}

export function createWorkItemStore(newItem: Omit<WorkItem, "id" | "createdAt" | "updatedAt">): WorkItem {
  const item: WorkItem = {
    ...newItem,
    id: `wi-${workItemsStore.length + 1}-${Math.random().toString(36).substring(2, 6)}`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  workItemsStore.unshift(item);
  return item;
}

const REFERENCE_TIME = new Date("2026-10-08T12:00:00Z").getTime();

export function getWorkStatsStore(): WorkStats {
  const approvals = workItemsStore.filter((w) => w.kind === "approval" && w.status === "pending");
  const tasks = workItemsStore.filter((w) => w.kind === "task" && w.status !== "completed");
  const obligations = workItemsStore.filter((w) => w.kind === "obligation" && w.status !== "completed");
  const escalations = workItemsStore.filter((w) => w.kind === "escalation" && w.status !== "completed");

  let oldestAgeDays = 0;
  if (approvals.length > 0) {
    const oldestTimestamp = Math.min(...approvals.map((a) => new Date(a.createdAt).getTime()));
    oldestAgeDays = Math.max(1, Math.floor((REFERENCE_TIME - oldestTimestamp) / (1000 * 60 * 60 * 24)));
  }

  return {
    pendingApprovalsCount: approvals.length,
    openTasksCount: tasks.length,
    activeObligationsCount: obligations.length,
    openEscalationsCount: escalations.length,
    oldestApprovalAgeDays: oldestAgeDays,
  };
}
