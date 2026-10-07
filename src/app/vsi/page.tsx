import * as React from "react";
import { PageBanner } from "@/components/ui/PageBanner";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { PillButton } from "@/components/ui/PillButton";
import { Stat } from "@/components/ui/Stat";
import { EmptyState } from "@/components/ui/EmptyState";
import { Sparkles, Cpu, Play } from "lucide-react";

export default function VsiPage() {
  return (
    <div className="space-y-6">
      <PageBanner
        imageSrc="/images/vsi.webp"
        heightVariant="tall"
        eyebrow="AUTONOMOUS LAYER // AGENT ORCHESTRATION"
        titleNodes={
          <>
            Specialized intelligence agents for brand <span className="italic">discovery</span> operations.
          </>
        }
        subtitle="Nolan and subagent workers analyzing bankruptcy dockets, synthesizing valuation comps, and drafting diligence memos."
        actions={
          <>
            <PillButton
              variant="onPhoto"
              size="lg"
              leftIcon={<Play className="h-4 w-4" />}
            >
              Dispatch Agent Task
            </PillButton>
            <PillButton
              variant="glass"
              size="lg"
              leftIcon={<Sparkles className="h-4 w-4" />}
            >
              Agent Parameters
            </PillButton>
          </>
        }
      />

      <div className="-mt-12 relative z-10 space-y-6 px-2 sm:px-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Stat
            label="Active Agent Tasks"
            value={4}
            delta={{ value: "Nolan Core + 3 Workers", neutral: true }}
            sourceLine="VSI Agent Runtime"
            lastRefreshed="Live (3s ago)"
            isSample
          />
          <Stat
            label="Daily Records Analyzed"
            value={14820}
            delta={{ value: "+24% compute efficiency", isPositive: true }}
            sourceLine="Official Gazette & PACER"
            lastRefreshed="15:45 UTC"
            isSample
          />
          <Stat
            label="Proposals Prepared"
            value={18}
            delta={{ value: "Human Approval Gated", isPositive: true }}
            sourceLine="Pending Moses Review"
            lastRefreshed="Today, 14:00"
            isSample
          />
        </div>

        <GlassPanel
          variant="strong"
          eyebrow="AGENT TELEMETRY // NOLAN SYSTEM STATUS"
          title={
            <>
              Autonomous execution traces and intelligence <span className="italic">synthesis</span>
            </>
          }
        >
          <EmptyState
            title="All Agent Pipelines Operating Normally"
            description="Nolan is polling registry deltas on 15-minute intervals. No rate limit penalties, timeouts, or policy violations detected."
            icon={<Cpu className="h-6 w-6 stroke-[1.5]" />}
            action={
              <PillButton variant="solid" size="md">
                Configure Agent Prompts
              </PillButton>
            }
          />
        </GlassPanel>
      </div>
    </div>
  );
}
