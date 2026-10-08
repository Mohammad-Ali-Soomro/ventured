export type MoneyState =
  | "pipeline"
  | "estimate"
  | "contracted"
  | "reported"
  | "calculated"
  | "invoiced"
  | "paid"
  | "unknown";

export type MoneyStateDefinition = {
  state: MoneyState;
  label: string;
  shortDescription: string;
  detailedDefinition: string;
  colorClass: string;
  bgColorClass: string;
  borderClass: string;
  ruleContext: string;
};

export const MONEY_STATES_CATALOG: MoneyStateDefinition[] = [
  {
    state: "pipeline",
    label: "Pipeline",
    shortDescription: "Discussions & Target Deal Values",
    detailedDefinition:
      "Target opportunity contract value currently in active pitch, discovery, or commercial term structuring. Non-binding and exploratory.",
    colorClass: "text-[#64748B]",
    bgColorClass: "bg-[#64748B]/12",
    borderClass: "border-[#64748B]/25",
    ruleContext: "Never recognized as revenue or committed capital.",
  },
  {
    state: "estimate",
    label: "Estimate",
    shortDescription: "Internal Wholesale Modeling",
    detailedDefinition:
      "Internal quantitative forecasts projecting potential gross merchandise value (GMV) and secondary royalties across retail doors.",
    colorClass: "text-[#B7791F]",
    bgColorClass: "bg-[#B7791F]/12",
    borderClass: "border-[#B7791F]/25",
    ruleContext: "Excluded from accounting statements and audit reconciliations.",
  },
  {
    state: "contracted",
    label: "Contracted",
    shortDescription: "Legally Binding Minimum Guarantees",
    detailedDefinition:
      "Minimum Guaranteed Royalties (MGR) committed in fully executed licensing agreements with enforceable covenants.",
    colorClass: "text-[#1D4ED8]",
    bgColorClass: "bg-[#1D4ED8]/12",
    borderClass: "border-[#1D4ED8]/25",
    ruleContext: "Enforceable legal obligation. Distinct from actual cash collection.",
  },
  {
    state: "reported",
    label: "Reported",
    shortDescription: "Licensee Self-Submitted Sales",
    detailedDefinition:
      "Gross sales, wholesale volumes, and return deductions formally submitted by licensees via quarterly royalty reports.",
    colorClass: "text-[#C2410C]",
    bgColorClass: "bg-[#C2410C]/12",
    borderClass: "border-[#C2410C]/25",
    ruleContext: "Unverified until audit and mathematical recalculation completes.",
  },
  {
    state: "calculated",
    label: "Calculated",
    shortDescription: "Audit-Verified Royalty Obligation",
    detailedDefinition:
      "Mathematical royalties computed by applying contractual percentage rates against audited net sales tiers, accounting for advances.",
    colorClass: "text-[#6D28D9]",
    bgColorClass: "bg-[#6D28D9]/12",
    borderClass: "border-[#6D28D9]/25",
    ruleContext: "Audit verified. Ready for formal commercial invoicing.",
  },
  {
    state: "invoiced",
    label: "Invoiced",
    shortDescription: "Formal Billing Issued",
    detailedDefinition:
      "Commercial invoice formally issued to the licensee's accounts payable department with net-30 or net-60 terms.",
    colorClass: "text-[#0A1428]",
    bgColorClass: "bg-[#0A1428]/10",
    borderClass: "border-[#0A1428]/20",
    ruleContext: "Accounts receivable booked in General Ledger.",
  },
  {
    state: "paid",
    label: "Paid",
    shortDescription: "Bank-Confirmed Cleared Funds",
    detailedDefinition:
      "Treasury funds confirmed received via bank wire or ACH clearance into Ventured designated capital accounts.",
    colorClass: "text-[#047857]",
    bgColorClass: "bg-[#047857]/12",
    borderClass: "border-[#047857]/25",
    ruleContext: "Recognized received revenue with bank audit trail.",
  },
  {
    state: "unknown",
    label: "Unknown",
    shortDescription: "Unreconciled / Missing Statement",
    detailedDefinition:
      "Delinquent, missing, or contradictory reporting period requiring formal audit escalation and legal notice.",
    colorClass: "text-[#DC2626]",
    bgColorClass: "bg-[#DC2626]/12",
    borderClass: "border-[#DC2626]/25",
    ruleContext: "Triggers immediate compliance flag and operator task.",
  },
];

export type RoyaltyStatementPreview = {
  id: string;
  period: string; // e.g. "Q3 2026"
  licensee: string;
  brand: string;
  category: string;
  contractedMgrUsd: number;
  reportedGmvUsd: number;
  calculatedRoyaltyUsd: number;
  status: MoneyState;
};
