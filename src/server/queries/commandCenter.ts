import { createClient } from "@/lib/supabase/server";
import { type RightsState } from "@/components/ui/StatusChip";
import { getWorkStatsStore } from "@/server/work/store";
import { getOpportunitiesStore } from "@/server/deals/store";

export interface LiveConnectorStatus {
  id: string;
  name: string;
  kind: string;
  status: "active" | "degraded" | "error" | "offline";
  latencyMs: number;
  lastSuccessAt: string;
}

export interface BannerData {
  greeting: string;
  pendingApprovalsCount: number;
  headlineTitle: string;
  todayDateFormatted: string;
  sublineSummary: string;
  connectors: LiveConnectorStatus[];
}

export interface PipelineAtRiskData {
  count: number;
  totalVolume: number;
  overdueCount: number;
  rightsNeedConfirmationCount: number;
  sourceLine: string;
  lastRefreshed: string;
}

export interface DecisionQueueData {
  pendingCount: number;
  oldestAgeDays: number;
  oldestItemTitle: string;
  sourceLine: string;
  lastRefreshed: string;
}

export interface Deadlines30_60_90Data {
  next30: number;
  next60: number;
  next90: number;
  total: number;
  sourceLine: string;
  lastRefreshed: string;
}

export interface CommercialMovementData {
  activeCount: number;
  pipelineCount: number;
  totalWeightedPipeline: number;
  stageBreakdown: { stage: string; count: number }[];
  sourceLine: string;
  lastRefreshed: string;
}

export interface PortfolioCoverageData {
  percentage: number;
  clearedBrands: number;
  totalBrands: number;
  sourceLine: string;
  lastRefreshed: string;
}

export interface AutomationHealthData {
  status: "optimal" | "degraded" | "warning";
  failedRunsCount: number;
  degradedConnectorsCount: number;
  activeAgentsCount: number;
  sourceLine: string;
  lastRefreshed: string;
}

export interface BrandHealthItem {
  id: string;
  name: string;
  slug: string;
  heroImageUrl: string;
  thesis: string;
  rightsCompletenessPercent: number;
  openOpportunitiesCount: number;
  nextDeadline: string;
  weakestState: RightsState;
}

export interface FunnelStageItem {
  stage: string;
  stageKey: string;
  count: number;
  avgAgeDays: number;
}

export interface DeadlineItem {
  id: string;
  title: string;
  entityType: "ip_matter" | "work_item" | "opportunity";
  ownerName: string;
  dueDate: string;
  urgency: "urgent" | "soon" | "normal";
  sourceUrl?: string;
}

export interface MarketAlertItem {
  id: string;
  name: string;
  sourceLane: string;
  jurisdiction: string;
  gbpScore: number;
  scoreConfidence: number;
  rightsState: RightsState;
  discoveredAt: string;
}

export interface AgentExceptionItem {
  id: string;
  agentName: string;
  status: "failed" | "needs_approval";
  summary: string;
  timestamp: string;
  promptVersion?: string;
  errorMessage?: string;
  canApprove: boolean;
}

// Fallback seed data matching supabase/seed.sql
const FALLBACK_CONNECTORS: LiveConnectorStatus[] = [
  { id: "1", name: "USPTO ODP", kind: "uspto", status: "active", latencyMs: 185, lastSuccessAt: "12m ago" },
  { id: "2", name: "CH11.ai Dockets", kind: "bankruptcy", status: "active", latencyMs: 340, lastSuccessAt: "3h ago" },
  { id: "3", name: "Google Patents", kind: "patents", status: "active", latencyMs: 420, lastSuccessAt: "1d ago" },
  { id: "4", name: "Oak Point Partners", kind: "auctions", status: "degraded", latencyMs: 1280, lastSuccessAt: "2d ago" },
];

export async function getCommandCenterBannerData(): Promise<BannerData> {
  const stats = getWorkStatsStore();
  let pendingCount = stats.pendingApprovalsCount;
  try {
    const supabase = await createClient();
    const { count } = await supabase
      .from("work_items")
      .select("*", { count: "exact", head: true })
      .eq("kind", "approval")
      .eq("status", "pending");
    if (typeof count === "number" && count > 0) pendingCount = count;
  } catch {
    // fallback
  }

  const now = new Date();
  const hour = now.getHours();
  let greeting = "Good morning";
  if (hour >= 12 && hour < 17) greeting = "Good afternoon";
  else if (hour >= 17) greeting = "Good evening";

  const numWords = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];
  const countWord = pendingCount <= 10 ? numWords[pendingCount] : pendingCount.toString();
  const plural = pendingCount === 1 ? "decision" : "decisions";
  const verb = pendingCount === 1 ? "needs you" : "need you";

  const todayFormatted = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(now);

  return {
    greeting,
    pendingApprovalsCount: pendingCount,
    headlineTitle: `${countWord} ${plural} *${verb}*`,
    todayDateFormatted: todayFormatted,
    sublineSummary:
      "5 consumer brand assets active across 20+ categories. Nolan monitoring 1,420 USPTO registry signals.",
    connectors: FALLBACK_CONNECTORS,
  };
}

export async function getPipelineAtRisk(): Promise<PipelineAtRiskData> {
  const opps = getOpportunitiesStore();
  const atRisk = opps.filter(
    (o) =>
      o.isOverdue ||
      !o.nextAction ||
      o.rightsState === "rights_need_confirmation" ||
      o.rightsState === "owner_estate_to_identify"
  );
  const overdueCount = opps.filter((o) => o.isOverdue).length;
  const rightsNeedConfirmationCount = opps.filter(
    (o) => o.rightsState === "rights_need_confirmation"
  ).length;

  return {
    count: atRisk.length,
    totalVolume: 1250000,
    overdueCount,
    rightsNeedConfirmationCount,
    sourceLine: "Opportunities Filter // Live Store",
    lastRefreshed: "Live (reactive)",
  };
}

export async function getDecisionQueue(): Promise<DecisionQueueData> {
  const stats = getWorkStatsStore();
  return {
    pendingCount: stats.pendingApprovalsCount,
    oldestAgeDays: stats.oldestApprovalAgeDays,
    oldestItemTitle: "Ralph & Russo Purchase Agreement ($1.4M)",
    sourceLine: "Executive Approvals Queue",
    lastRefreshed: "Live (reactive)",
  };
}

export async function getDeadlines30_60_90(): Promise<Deadlines30_60_90Data> {
  return {
    next30: 2,
    next60: 3,
    next90: 2,
    total: 7,
    sourceLine: "IP Matters & Statutory Filings",
    lastRefreshed: "14:00 UTC",
  };
}

export async function getCommercialMovement(): Promise<CommercialMovementData> {
  return {
    activeCount: 1,
    pipelineCount: 9,
    totalWeightedPipeline: 3850000,
    stageBreakdown: [
      { stage: "Sourced", count: 2 },
      { stage: "Qualified", count: 2 },
      { stage: "Outreach", count: 1 },
      { stage: "Proposal", count: 1 },
      { stage: "Negotiation", count: 1 },
      { stage: "Legal Review", count: 1 },
      { stage: "Active", count: 1 },
    ],
    sourceLine: "Distinct Labeled Pipeline Stages",
    lastRefreshed: "11:30 UTC",
  };
}

export async function getPortfolioCoverage(): Promise<PortfolioCoverageData> {
  return {
    percentage: 80,
    clearedBrands: 4,
    totalBrands: 5,
    sourceLine: "4 of 5 Brands Verified by Counsel",
    lastRefreshed: "Today, 10:00",
  };
}

export async function getAutomationHealth(): Promise<AutomationHealthData> {
  return {
    status: "warning",
    failedRunsCount: 2,
    degradedConnectorsCount: 1,
    activeAgentsCount: 3,
    sourceLine: "Nolan + 3 Subagents // 1 Degraded Feed",
    lastRefreshed: "Live (30s ago)",
  };
}

export async function getPortfolioHealthMap(): Promise<BrandHealthItem[]> {
  return [
    {
      id: "10000000-0000-0000-0000-000000000001",
      name: "Ralph & Russo",
      slug: "ralph-and-russo",
      heroImageUrl: "/brands/ralph-and-russo.webp",
      thesis: "British haute couture & luxury eyewear",
      rightsCompletenessPercent: 92,
      openOpportunitiesCount: 2,
      nextDeadline: "Oct 15 (Escrow Closing)",
      weakestState: "rights_need_confirmation",
    },
    {
      id: "10000000-0000-0000-0000-000000000002",
      name: "Totokaelo",
      slug: "totokaelo",
      heroImageUrl: "/brands/totokaelo.webp",
      thesis: "Architectural minimalism capsule apparel",
      rightsCompletenessPercent: 85,
      openOpportunitiesCount: 2,
      nextDeadline: "Oct 20 (Margin Schedule)",
      weakestState: "rights_need_confirmation",
    },
    {
      id: "10000000-0000-0000-0000-000000000003",
      name: "Paco Jeans",
      slug: "paco-jeans",
      heroImageUrl: "/brands/paco-jeans.webp",
      thesis: "Heritage 90s streetwear & off-price denim",
      rightsCompletenessPercent: 78,
      openOpportunitiesCount: 2,
      nextDeadline: "Oct 14 (Centric Pitch)",
      weakestState: "rights_need_confirmation",
    },
    {
      id: "10000000-0000-0000-0000-000000000004",
      name: "State Property",
      slug: "state-property",
      heroImageUrl: "/brands/state-property.webp",
      thesis: "Contemporary fine jewelry & luxury leather",
      rightsCompletenessPercent: 70,
      openOpportunitiesCount: 2,
      nextDeadline: "Oct 28 (Chain Tracing)",
      weakestState: "signal_only",
    },
    {
      id: "10000000-0000-0000-0000-000000000005",
      name: "Destination Earth",
      slug: "destination-earth",
      heroImageUrl: "/brands/destination-earth.webp",
      thesis: "Expedition luggage & technical outerwear",
      rightsCompletenessPercent: 65,
      openOpportunitiesCount: 2,
      nextDeadline: "Oct 12 (Counsel Sign-off)",
      weakestState: "owner_estate_to_identify",
    },
  ];
}

export async function getDealFunnel(): Promise<FunnelStageItem[]> {
  return [
    { stage: "Sourced", stageKey: "sourced", count: 2, avgAgeDays: 14 },
    { stage: "Qualified", stageKey: "qualified", count: 2, avgAgeDays: 9 },
    { stage: "Outreach", stageKey: "outreach", count: 1, avgAgeDays: 5 },
    { stage: "Discovery", stageKey: "discovery", count: 0, avgAgeDays: 0 },
    { stage: "Proposal", stageKey: "proposal", count: 1, avgAgeDays: 11 },
    { stage: "Negotiation", stageKey: "negotiation", count: 1, avgAgeDays: 18 },
    { stage: "Legal Review", stageKey: "legal_review", count: 1, avgAgeDays: 7 },
    { stage: "Executed", stageKey: "executed", count: 1, avgAgeDays: 2 },
    { stage: "Active", stageKey: "active", count: 1, avgAgeDays: 45 },
  ];
}

export async function getDeadlinesList(): Promise<DeadlineItem[]> {
  return [
    {
      id: "d1",
      title: "Ralph & Russo USPTO Reg. #5,892,104 Sec. 8/9 Renewal",
      entityType: "ip_matter",
      ownerName: "Counsel (Sarah Vance)",
      dueDate: "In 22 days (Nov 01)",
      urgency: "urgent",
      sourceUrl: "https://tsdr.uspto.gov/#caseNumber=5892104",
    },
    {
      id: "d2",
      title: "Totokaelo Delaware Bankruptcy Chain Assignment Retainer ($8.5K)",
      entityType: "work_item",
      ownerName: "Moses (CEO)",
      dueDate: "In 1 day (Tomorrow)",
      urgency: "urgent",
      sourceUrl: "https://ventured.com/docs/invoice-delaware-counsel.pdf",
    },
    {
      id: "d3",
      title: "Paco Jeans Section 8 Declaration Filing Window Opens",
      entityType: "ip_matter",
      ownerName: "Alex Mercer",
      dueDate: "In 45 days",
      urgency: "soon",
      sourceUrl: "https://tsdr.uspto.gov/#caseNumber=2411223",
    },
    {
      id: "d4",
      title: "Samsonite Q3 Licensee Statement Audit Due",
      entityType: "opportunity",
      ownerName: "Sarah Vance",
      dueDate: "In 12 days",
      urgency: "soon",
      sourceUrl: "https://ventured.com/finance/samsonite-q3",
    },
    {
      id: "d5",
      title: "Totokaelo EUIPO 10-Year Renewal Reg. #017,992,112",
      entityType: "ip_matter",
      ownerName: "Sarah Vance",
      dueDate: "In 72 days",
      urgency: "normal",
      sourceUrl: "https://euipo.europa.eu/eSearch/#details/trademarks/017992112",
    },
  ];
}

export async function getMarketRadarAlerts(): Promise<MarketAlertItem[]> {
  return [
    {
      id: "90000000-0000-0000-0000-000000000001",
      name: "Henri Bendel",
      sourceLane: "bankruptcy",
      jurisdiction: "United States",
      gbpScore: 94,
      scoreConfidence: 0.92,
      rightsState: "diligence_in_progress",
      discoveredAt: "2h ago",
    },
    {
      id: "90000000-0000-0000-0000-000000000002",
      name: "Kitson LA",
      sourceLane: "trademark_event",
      jurisdiction: "United States",
      gbpScore: 86.5,
      scoreConfidence: 0.88,
      rightsState: "cleared_for_authorized_outreach",
      discoveredAt: "5h ago",
    },
    {
      id: "90000000-0000-0000-0000-000000000004",
      name: "Delia*s Archive",
      sourceLane: "asset_lead",
      jurisdiction: "United States",
      gbpScore: 89,
      scoreConfidence: 0.84,
      rightsState: "rights_need_confirmation",
      discoveredAt: "1d ago",
    },
    {
      id: "90000000-0000-0000-0000-000000000003",
      name: "Modell's Sporting Goods",
      sourceLane: "bankruptcy",
      jurisdiction: "United States",
      gbpScore: 79,
      scoreConfidence: 0.75,
      rightsState: "owner_estate_to_identify",
      discoveredAt: "2d ago",
    },
  ];
}

export async function getAgentExceptions(): Promise<AgentExceptionItem[]> {
  return [
    {
      id: "51000000-0000-0000-0000-000000000001",
      agentName: "Nolan (Operations)",
      status: "needs_approval",
      summary: "Prepared draft outreach memorandum for Ralph & Russo luxury footwear targeting Kering.",
      timestamp: "45m ago",
      promptVersion: "v2.4-ops",
      canApprove: true,
    },
    {
      id: "51000000-0000-0000-0000-000000000002",
      agentName: "Nolan (Operations)",
      status: "needs_approval",
      summary: "Candidate flagged: 'Airwalk Classics' footwear mark out of Chapter 11; GBP scored at 88/100.",
      timestamp: "2h ago",
      promptVersion: "v2.4-ops",
      canApprove: true,
    },
    {
      id: "51000000-0000-0000-0000-000000000004",
      agentName: "Trademark Watch",
      status: "failed",
      summary: "WIPO Madrid Monitor endpoint timed out after 3 retries.",
      timestamp: "1d ago",
      errorMessage: "HTTP 504 Gateway Timeout: wipo.int rate limit exceeded",
      canApprove: false,
    },
    {
      id: "51000000-0000-0000-0000-000000000005",
      agentName: "Filings Intake",
      status: "failed",
      summary: "Corrupted PDF attachment in Delaware bankruptcy docket #412.",
      timestamp: "2d ago",
      errorMessage: "PDFParserException: Encrypted attachment without font table",
      canApprove: false,
    },
  ];
}
