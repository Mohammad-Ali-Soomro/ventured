import * as React from "react";
import {
  Radio,
  HelpCircle,
  AlertTriangle,
  Search,
  CheckCircle2,
  XCircle,
  Award,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

export interface StatusChipProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "neutral" | "info" | "success" | "warning" | "error" | "champagne";
  icon?: React.ReactNode;
}

export function StatusChip({
  variant = "neutral",
  icon,
  children,
  className,
  ...props
}: StatusChipProps) {
  const variantStyles = {
    neutral: "text-ink-2 bg-ink/5 border-ink/10",
    info: "text-[#1D4ED8] bg-[#1D4ED8]/[0.12] border-[#1D4ED8]/20",
    success: "text-[#047857] bg-[#047857]/[0.12] border-[#047857]/20",
    warning: "text-[#B7791F] bg-[#B7791F]/[0.12] border-[#B7791F]/20",
    error: "text-[#C2410C] bg-[#C2410C]/[0.12] border-[#C2410C]/20",
    champagne: "text-[#B08D57] bg-[#B08D57]/[0.12] border-[#B08D57]/30",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[12px] font-medium tracking-tight border select-none",
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {icon && <span className="inline-flex shrink-0 items-center">{icon}</span>}
      <span>{children}</span>
    </span>
  );
}

export type RightsState =
  | "signal_only"
  | "owner_estate_to_identify"
  | "rights_need_confirmation"
  | "diligence_in_progress"
  | "cleared_for_authorized_outreach"
  | "not_pursuing"
  | "acquired_licensed";

export interface RightsStateConfig {
  label: string;
  textColor: string;
  bgColor: string;
  borderColor: string;
  icon: LucideIcon;
  description: string;
}

export const RIGHTS_STATE_CONFIG: Record<RightsState, RightsStateConfig> = {
  signal_only: {
    label: "Signal Only",
    textColor: "#64748B",
    bgColor: "rgba(100, 116, 139, 0.12)",
    borderColor: "rgba(100, 116, 139, 0.25)",
    icon: Radio,
    description: "External signal detected. No formal rights verification begun.",
  },
  owner_estate_to_identify: {
    label: "Owner / Estate to Identify",
    textColor: "#B7791F",
    bgColor: "rgba(183, 121, 31, 0.12)",
    borderColor: "rgba(183, 121, 31, 0.25)",
    icon: HelpCircle,
    description: "Trademark owner entity dissolved or deceased; estate pending tracing.",
  },
  rights_need_confirmation: {
    label: "Rights Need Confirmation",
    textColor: "#C2410C",
    bgColor: "rgba(194, 65, 12, 0.12)",
    borderColor: "rgba(194, 65, 12, 0.25)",
    icon: AlertTriangle,
    description: "Potential conflicting registry record or missing chain-of-title.",
  },
  diligence_in_progress: {
    label: "Diligence in Progress",
    textColor: "#1D4ED8",
    bgColor: "rgba(29, 78, 216, 0.12)",
    borderColor: "rgba(29, 78, 216, 0.25)",
    icon: Search,
    description: "Legal team reviewing title assignment, litigation history, and USPTO record.",
  },
  cleared_for_authorized_outreach: {
    label: "Cleared for Outreach",
    textColor: "#047857",
    bgColor: "rgba(4, 120, 87, 0.12)",
    borderColor: "rgba(4, 120, 87, 0.25)",
    icon: CheckCircle2,
    description: "Fully verified by counsel. Authorized for commercial outreach and licensing offers.",
  },
  not_pursuing: {
    label: "Not Pursuing",
    textColor: "#94A3B8",
    bgColor: "rgba(148, 163, 184, 0.12)",
    borderColor: "rgba(148, 163, 184, 0.25)",
    icon: XCircle,
    description: "Legal risk, encumbered mark, or non-viable commercial profile.",
  },
  acquired_licensed: {
    label: "Acquired / Licensed",
    textColor: "#6D28D9",
    bgColor: "rgba(109, 40, 217, 0.12)",
    borderColor: "rgba(109, 40, 217, 0.25)",
    icon: Award,
    description: "Asset actively under Ventured ownership or exclusive license agreement.",
  },
};

export interface RightsStateChipProps extends React.HTMLAttributes<HTMLSpanElement> {
  state: RightsState;
  showIcon?: boolean;
}

export function RightsStateChip({
  state,
  showIcon = true,
  className,
  ...props
}: RightsStateChipProps) {
  const config = RIGHTS_STATE_CONFIG[state] || RIGHTS_STATE_CONFIG.signal_only;
  const Icon = config.icon;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[12px] font-medium tracking-tight border select-none transition-colors",
        className
      )}
      style={{
        color: config.textColor,
        backgroundColor: config.bgColor,
        borderColor: config.borderColor,
      }}
      title={config.description}
      {...props}
    >
      {showIcon && <Icon className="h-3.5 w-3.5 shrink-0 stroke-[1.75]" />}
      <span>{config.label}</span>
    </span>
  );
}

export type BrandRightsState =
  | "available_confirmed"
  | "restricted"
  | "committed"
  | "rights_need_confirmation";

export const BRAND_RIGHTS_STATE_CONFIG: Record<BrandRightsState, RightsStateConfig> = {
  available_confirmed: {
    label: "Available Confirmed",
    textColor: "#047857",
    bgColor: "rgba(4, 120, 87, 0.12)",
    borderColor: "rgba(4, 120, 87, 0.25)",
    icon: CheckCircle2,
    description: "Rights verified and cleared available for licensing.",
  },
  restricted: {
    label: "Restricted",
    textColor: "#B7791F",
    bgColor: "rgba(183, 121, 31, 0.12)",
    borderColor: "rgba(183, 121, 31, 0.25)",
    icon: HelpCircle,
    description: "Subject to territorial restrictions or existing covenants.",
  },
  committed: {
    label: "Committed",
    textColor: "#6D28D9",
    bgColor: "rgba(109, 40, 217, 0.12)",
    borderColor: "rgba(109, 40, 217, 0.25)",
    icon: Award,
    description: "Committed under executed or binding license agreement.",
  },
  rights_need_confirmation: {
    label: "Needs Confirmation",
    textColor: "#C2410C",
    bgColor: "rgba(194, 65, 12, 0.12)",
    borderColor: "rgba(194, 65, 12, 0.25)",
    icon: AlertTriangle,
    description: "Potential registry conflict or incomplete chain of title.",
  },
};

export interface BrandRightsChipProps extends React.HTMLAttributes<HTMLSpanElement> {
  state: BrandRightsState;
  showIcon?: boolean;
}

export function BrandRightsChip({
  state,
  showIcon = true,
  className,
  ...props
}: BrandRightsChipProps) {
  const config =
    BRAND_RIGHTS_STATE_CONFIG[state] || BRAND_RIGHTS_STATE_CONFIG.rights_need_confirmation;
  const Icon = config.icon;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium tracking-tight border select-none transition-colors",
        className
      )}
      style={{
        color: config.textColor,
        backgroundColor: config.bgColor,
        borderColor: config.borderColor,
      }}
      title={config.description}
      {...props}
    >
      {showIcon && <Icon className="h-3 w-3 shrink-0 stroke-[1.75]" />}
      <span>{config.label}</span>
    </span>
  );
}

