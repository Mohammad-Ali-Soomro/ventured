import * as React from "react";
import { PageBanner } from "@/components/ui/PageBanner";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { PillButton } from "@/components/ui/PillButton";
import { Stat } from "@/components/ui/Stat";
import { EmptyState } from "@/components/ui/EmptyState";
import { Sliders, ShieldCheck, Database } from "lucide-react";

export default function OperationsPage() {
  return (
    <div className="space-y-6">
      <PageBanner
        imageSrc="/images/operations.webp"
        heightVariant="tall"
        eyebrow="SYSTEM SETTINGS // INFRASTRUCTURE"
        titleNodes={
          <>
            Enterprise access controls and database <span className="italic">synchronization</span> health.
          </>
        }
        subtitle="Role-based access enforcement: owner (Moses), executive, operator. Supabase Row Level Security active."
        actions={
          <>
            <PillButton
              variant="onPhoto"
              size="lg"
              leftIcon={<ShieldCheck className="h-4 w-4" />}
            >
              Verify RLS Policies
            </PillButton>
            <PillButton
              variant="glass"
              size="lg"
              leftIcon={<Database className="h-4 w-4" />}
            >
              System Health
            </PillButton>
          </>
        }
      />

      <div className="-mt-12 relative z-10 space-y-6 px-2 sm:px-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Stat
            label="Database Latency"
            value={18}
            suffix="ms"
            delta={{ value: "Optimal", isPositive: true }}
            sourceLine="Supabase US-East Region"
            lastRefreshed="Live (5s ago)"
            isSample
          />
          <Stat
            label="Active RLS Policies"
            value={38}
            delta={{ value: "100% Tables Protected", isPositive: true }}
            sourceLine="Postgres Security Matrix"
            lastRefreshed="Today, 06:00"
            isSample
          />
          <Stat
            label="Audit Rows Logged"
            value={14290}
            delta={{ value: "+1,200 this week", isPositive: true }}
            sourceLine="audit_events Table"
            lastRefreshed="15:50 UTC"
            isSample
          />
        </div>

        <GlassPanel
          variant="strong"
          eyebrow="SYSTEM AUDIT // INFRASTRUCTURE TELEMETRY"
          title={
            <>
              Enterprise operational infrastructure and <span className="italic">compliance</span> records
            </>
          }
        >
          <EmptyState
            title="System Operations Healthy"
            description="All scheduled automated jobs, registry ingest cron routines, and database backups are synchronized without error."
            icon={<Sliders className="h-6 w-6 stroke-[1.5]" />}
            action={
              <PillButton variant="solid" size="md">
                View Infrastructure Logs
              </PillButton>
            }
          />
        </GlassPanel>
      </div>
    </div>
  );
}
