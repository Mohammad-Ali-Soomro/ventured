"use client";

import * as React from "react";
import Link from "next/link";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { PillButton } from "@/components/ui/PillButton";
import {
  AlertCircle,
  CheckCircle2,
  Cpu,
  ArrowUpRight,
  ExternalLink,
} from "lucide-react";
import { approveAgentRunAction } from "@/server/actions/commandCenter";
import type { AgentExceptionItem } from "@/server/queries/commandCenter";

export function AgentExceptionFeed({
  exceptions,
}: {
  exceptions: AgentExceptionItem[];
}) {
  const [approvedIds, setApprovedIds] = React.useState<Record<string, boolean>>({});
  const [loadingIds, setLoadingIds] = React.useState<Record<string, boolean>>({});

  const handleApprove = async (runId: string) => {
    setLoadingIds((prev) => ({ ...prev, [runId]: true }));
    const formData = new FormData();
    formData.append("runId", runId);

    try {
      const res = await approveAgentRunAction(formData);
      if (res.success) {
        setApprovedIds((prev) => ({ ...prev, [runId]: true }));
      } else {
        alert(res.message);
      }
    } catch {
      alert("Error approving agent run");
    } finally {
      setLoadingIds((prev) => ({ ...prev, [runId]: false }));
    }
  };

  return (
    <GlassPanel
      variant="strong"
      eyebrow="AI AGENT OPERATIONS // ANOMALIES & DRAFTS"
      title={
        <>
          Autonomous agent exception feed & human <span className="italic">gating</span>
        </>
      }
      headerAction={
        <Link
          href="/vsi"
          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink-3 hover:text-ink transition-colors"
        >
          <span>VSI Telemetry</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      }
    >
      <div className="divide-y divide-black/[0.06]">
        {exceptions.map((item) => {
          const isFailed = item.status === "failed";
          const isApproved = approvedIds[item.id];
          const isLoading = loadingIds[item.id];

          return (
            <div
              key={item.id}
              className="flex flex-col gap-3 py-3.5 transition-colors hover:bg-black/[0.02] rounded-xl px-2 xl:flex-row xl:items-center xl:justify-between"
            >
              {/* Agent Name, Status Icon & Summary */}
              <div className="flex items-start gap-3 min-w-0 flex-1">
                <div
                  className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                    isFailed
                      ? "bg-[#C2410C]/[0.12] text-[#C2410C]"
                      : isApproved
                      ? "bg-emerald-500/15 text-emerald-700"
                      : "bg-champagne/15 text-champagne"
                  }`}
                >
                  {isFailed ? (
                    <AlertCircle className="h-4 w-4 stroke-[1.75]" />
                  ) : isApproved ? (
                    <CheckCircle2 className="h-4 w-4 stroke-[2]" />
                  ) : (
                    <Cpu className="h-4 w-4 stroke-[1.75]" />
                  )}
                </div>

                <div className="space-y-1 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-[13.5px] text-ink truncate">
                      {item.agentName}
                    </span>
                    <span
                      className={`rounded-md px-2 py-0.2 text-[10px] font-mono uppercase tracking-wider shrink-0 ${
                        isFailed
                          ? "bg-[#C2410C]/10 text-[#C2410C]"
                          : isApproved
                          ? "bg-emerald-500/10 text-emerald-700"
                          : "bg-amber-500/10 text-amber-800"
                      }`}
                    >
                      {isApproved
                        ? "Approved by Moses"
                        : isFailed
                        ? "Run Failed"
                        : "Awaiting Human Sign-off"}
                    </span>
                    <span className="font-mono text-[10px] text-ink-3 shrink-0">
                      {item.timestamp}
                    </span>
                  </div>

                  <p className="text-[13px] text-ink-2 leading-relaxed">
                    {item.summary}
                  </p>

                  {item.errorMessage && (
                    <p className="font-mono text-[11px] text-[#C2410C] break-words">
                      {item.errorMessage}
                    </p>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-2 self-start xl:self-center shrink-0 pl-11 xl:pl-0">
                {item.canApprove && !isApproved && (
                  <PillButton
                    variant="solid"
                    size="md"
                    isLoading={isLoading}
                    onClick={() => handleApprove(item.id)}
                    leftIcon={<CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />}
                  >
                    Approve
                  </PillButton>
                )}

                {isApproved && (
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-emerald-700 font-medium bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Audit Recorded
                  </span>
                )}

                <PillButton
                  variant="glass"
                  size="md"
                  href="/agents"
                  rightIcon={<ExternalLink className="h-3.5 w-3.5 text-ink-3" />}
                >
                  Open
                </PillButton>
              </div>
            </div>
          );
        })}
      </div>
    </GlassPanel>
  );
}
