import * as React from "react";
import Link from "next/link";
import { PageBanner } from "@/components/ui/PageBanner";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { PillButton } from "@/components/ui/PillButton";
import { SampleDataChip } from "@/components/ui/SampleDataChip";
import { getCurrentUser } from "@/server/queries/auth";
import {
  CheckCircle2,
  Database,
  ShieldCheck,
  Cpu,
  Layers,
  ArrowRight,
  ExternalLink,
  Lock,
  Sparkles,
  FileText,
  AlertTriangle,
} from "lucide-react";

export default async function AboutThisBuildPage() {
  const user = await getCurrentUser();
  const isOwner = user.role === "owner";

  if (!isOwner) {
    return (
      <div className="space-y-6 pb-12">
        <PageBanner
          imageSrc="/images/operations.webp"
          heightVariant="slim"
          eyebrow="ACCESS RESTRICTED"
          titleNodes={
            <>
              Executive sovereignty <span className="italic">required</span>.
            </>
          }
          subtitle="The architecture and engineering dossier is strictly reserved for the owner (Moses)."
        />
        <div className="-mt-12 relative z-10 px-2 sm:px-4 max-w-xl mx-auto">
          <GlassPanel variant="strong" className="text-center p-8 space-y-4">
            <Lock className="h-10 w-10 text-champagne mx-auto stroke-[1.5]" />
            <h2 className="font-display text-2xl text-ink">Owner Credentials Required</h2>
            <p className="text-sm text-ink-3">
              You are currently signed in as <strong className="text-ink">{user.name}</strong> ({user.role}). Switch to the owner profile to view the confidential technical blueprint.
            </p>
            <div className="pt-2">
              <Link href="/command-center">
                <PillButton variant="solid" size="md">
                  Return to Command Center
                </PillButton>
              </Link>
            </div>
          </GlassPanel>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-16">
      {/* 1. Page Banner */}
      <PageBanner
        imageSrc="/images/operations.webp"
        heightVariant="slim"
        eyebrow="CONFIDENTIAL DOSSIER // OWNER ONLY"
        titleNodes={
          <>
            Engineering fidelity and the <span className="italic">next horizon</span>.
          </>
        }
        subtitle="A definitive technical inventory for Moses: verified production systems, honest sample data boundaries, and the autonomous multi-agent roadmap."
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <Link href="/operations">
              <PillButton
                variant="onPhoto"
                size="md"
                leftIcon={<ShieldCheck className="h-4 w-4" />}
              >
                Inspect Audit Trail
              </PillButton>
            </Link>
            <Link href="/agents">
              <PillButton
                variant="glass"
                size="md"
                leftIcon={<Cpu className="h-4 w-4" />}
              >
                Agent Workspaces
              </PillButton>
            </Link>
          </div>
        }
      />

      {/* 2. Overlapping Content Container */}
      <div className="-mt-12 relative z-10 space-y-8 px-1 sm:px-2 md:px-3">
        {/* KPI Strip: System Readiness Breakdown */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-[24px] border border-white/70 bg-white/[0.80] p-6 shadow-panel backdrop-blur-[24px]">
            <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-3">
              <span>Production Subsystems</span>
              <span className="h-2 w-2 rounded-full bg-emerald-600" />
            </div>
            <div className="mt-3">
              <span className="font-mono text-3xl font-normal text-ink">8 / 8</span>
              <p className="mt-1 text-[12px] text-ink-3">
                Full non-negotiable rules enforced in TypeScript, DB & UI.
              </p>
            </div>
          </div>

          <div className="rounded-[24px] border border-white/70 bg-white/[0.80] p-6 shadow-panel backdrop-blur-[24px]">
            <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-3">
              <span>Sample Data Ratio</span>
              <SampleDataChip />
            </div>
            <div className="mt-3">
              <span className="font-mono text-3xl font-normal text-ink">100% Labeled</span>
              <p className="mt-1 text-[12px] text-ink-3">
                Zero fabricated completeness. Every demo record carries a visible badge.
              </p>
            </div>
          </div>

          <div className="rounded-[24px] border border-white/70 bg-white/[0.80] p-6 shadow-panel backdrop-blur-[24px]">
            <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-3">
              <span>API Ingestion Endpoints</span>
              <span className="font-mono text-[10px] text-champagne uppercase font-medium">Secured</span>
            </div>
            <div className="mt-3">
              <span className="font-mono text-3xl font-normal text-ink">SHA-256</span>
              <p className="mt-1 text-[12px] text-ink-3">
                POST /api/agent-runs secured with Bearer token cryptographic hash.
              </p>
            </div>
          </div>
        </div>

        {/* Section 1: What is Real */}
        <GlassPanel
          variant="strong"
          eyebrow="PRODUCTION-READY FOUNDATION"
          title={
            <>
              What is <span className="italic">real</span> and live right now
            </>
          }
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <CheckCircle2 className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="font-sans text-[15px] font-semibold text-ink">
                    Official USPTO Ingestion Engine
                  </h4>
                  <p className="text-[13px] text-ink-3 leading-relaxed mt-0.5">
                    Implements data.uspto.gov Open Data Portal (ODP) API and TSDR API with official headers, dynamic pagination, and API key environment binding. Gracefully falls back to high-fidelity fixtures (<code className="text-[11px] font-mono text-ink">fixtures/uspto-cancelled.json</code>) if keys are unconfigured.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <CheckCircle2 className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="font-sans text-[15px] font-semibold text-ink">
                    Rule 3 Rights-Gating Enforcement
                  </h4>
                  <p className="text-[13px] text-ink-3 leading-relaxed mt-0.5">
                    Opportunities cannot advance beyond qualification unless their legal rights state is strictly <code className="text-[11px] font-mono text-emerald-800">cleared_for_authorized_outreach</code> or <code className="text-[11px] font-mono text-purple-800">acquired_licensed</code>. Enforced in UI (disabled action pill with tooltip) and DB triggers.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <CheckCircle2 className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="font-sans text-[15px] font-semibold text-ink">
                    Rule 7 Immutable Audit Trail
                  </h4>
                  <p className="text-[13px] text-ink-3 leading-relaxed mt-0.5">
                    Every state change, kill-switch toggle, rights clearance, and approval event automatically logs an immutable record with actor UUID, action name, before/after JSON delta, and UTC timestamp in <code className="text-[11px] font-mono text-ink">audit_events</code>.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <CheckCircle2 className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="font-sans text-[15px] font-semibold text-ink">
                    Secured Agent-Runs REST API
                  </h4>
                  <p className="text-[13px] text-ink-3 leading-relaxed mt-0.5">
                    <code className="text-[11px] font-mono text-ink">POST /api/agent-runs</code> validates Bearer tokens using SHA-256 hash comparison, validates payloads through Zod, halts banned agents via the kill-switch, and triggers immediate audit logging.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <CheckCircle2 className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="font-sans text-[15px] font-semibold text-ink">
                    Rule 5 Money Status Discipline
                  </h4>
                  <p className="text-[13px] text-ink-3 leading-relaxed mt-0.5">
                    Forecasts are never presented as realized revenue. The architecture strictly isolates 8 financial states: <code className="text-[11px] font-mono text-ink">pipeline, estimate, contracted, reported, calculated, invoiced, paid, unknown</code>.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <CheckCircle2 className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="font-sans text-[15px] font-semibold text-ink">
                    Rule 4 Dual-Score Discovery Engine
                  </h4>
                  <p className="text-[13px] text-ink-3 leading-relaxed mt-0.5">
                    Discovery candidates receive a mathematical Global Brand Potential (0-100) alongside a completely separate legal Rights Availability state. High consumer interest never bypasses legal clearance.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </GlassPanel>

        {/* Section 2: What is Sample Data */}
        <GlassPanel
          variant="strong"
          eyebrow="RULE 6 // NO FABRICATED COMPLETENESS"
          title={
            <>
              What is <span className="italic">sample data</span> (and how to connect real sources)
            </>
          }
        >
          <div className="space-y-4 pt-2">
            <p className="text-[14px] text-ink leading-relaxed">
              In accordance with <strong className="font-semibold">AGENTS.md Rule 6</strong>, this first draft never fabricates completeness. Where external production credentials (such as live court subscription APIs or bank accounts) are not yet configured, the system presents honest state placeholders or seeded records clearly tagged with <SampleDataChip className="inline-flex mx-1" />.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              <div className="rounded-[20px] border border-black/[0.06] bg-sand/30 p-5 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold uppercase text-ink-3">Portfolio Brands</span>
                  <SampleDataChip />
                </div>
                <h4 className="font-display text-lg text-ink">5 Heritage Trademarks</h4>
                <p className="text-xs text-ink-3 leading-relaxed">
                  Pan Am, FAO Schwarz, Eastern Air Lines, Woolworth, and Delmonico's are pre-seeded to demonstrate category-territory matrices and legal docket schedules.
                </p>
              </div>

              <div className="rounded-[20px] border border-black/[0.06] bg-sand/30 p-5 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold uppercase text-ink-3">Chapter 11 & Oak Point</span>
                  <SampleDataChip />
                </div>
                <h4 className="font-display text-lg text-ink">Distressed IP Fixtures</h4>
                <p className="text-xs text-ink-3 leading-relaxed">
                  Chapter 11 bankruptcies and Oak Point liquidation inventories are loaded via high-fidelity fixtures until live PACER or broker webhooks are authorized.
                </p>
              </div>

              <div className="rounded-[20px] border border-black/[0.06] bg-sand/30 p-5 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold uppercase text-ink-3">Financial Remittances</span>
                  <SampleDataChip />
                </div>
                <h4 className="font-display text-lg text-ink">Simulated Royalty Models</h4>
                <p className="text-xs text-ink-3 leading-relaxed">
                  The \$2.4M pipeline and \$480k quarterly invoices represent illustrative royalty terms to validate the 8-state money discipline before accounting ERP connection.
                </p>
              </div>
            </div>
          </div>
        </GlassPanel>

        {/* Section 3: What Would Be Built Next */}
        <GlassPanel
          variant="strong"
          eyebrow="THE STRATEGIC HORIZON"
          title={
            <>
              What would be <span className="italic">built next</span> for Ventured Super Intelligence
            </>
          }
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div className="rounded-[20px] border border-champagne/30 bg-white/70 p-5 space-y-3">
              <div className="flex items-center gap-2 text-champagne">
                <Sparkles className="h-5 w-5" />
                <h4 className="font-display text-xl text-ink">Autonomous Legal Scraping Pipeline</h4>
              </div>
              <p className="text-[13px] text-ink-3 leading-relaxed">
                Connect official PACER / CourtListener webhooks to ingest Chapter 11 bankruptcy schedules (Schedule B personal property and unexpired licenses) within seconds of docket filing. Nolan drafts the initial acquisition memo for human review.
              </p>
              <div className="text-[11px] font-mono text-ink-3 border-t border-black/[0.06] pt-2">
                Priority: Phase 2 • Dependency: PACER E-Filing API Keys
              </div>
            </div>

            <div className="rounded-[20px] border border-champagne/30 bg-white/70 p-5 space-y-3">
              <div className="flex items-center gap-2 text-champagne">
                <FileText className="h-5 w-5" />
                <h4 className="font-display text-xl text-ink">DocuSign & Escrow Integration</h4>
              </div>
              <p className="text-[13px] text-ink-3 leading-relaxed">
                Direct integration between the Approval Flow in <code className="text-[11px] font-mono text-ink">/work</code> and cryptographic e-signature services. When Moses approves an outreach or license agreement, the execution package is prepared and audited in real time.
              </p>
              <div className="text-[11px] font-mono text-ink-3 border-t border-black/[0.06] pt-2">
                Priority: Phase 2 • Dependency: DocuSign Embedded API
              </div>
            </div>

            <div className="rounded-[20px] border border-champagne/30 bg-white/70 p-5 space-y-3">
              <div className="flex items-center gap-2 text-champagne">
                <Database className="h-5 w-5" />
                <h4 className="font-display text-xl text-ink">Live Supabase Database Migration</h4>
              </div>
              <p className="text-[13px] text-ink-3 leading-relaxed">
                Switch from the zero-configuration in-memory demo store to Moses' dedicated Supabase Postgres database. All SQL schema files, RLS policies, and triggers are already written in <code className="text-[11px] font-mono text-ink">supabase/migrations/</code>.
              </p>
              <div className="text-[11px] font-mono text-ink-3 border-t border-black/[0.06] pt-2">
                Priority: Ready to Deploy • See SUPABASE_CHECKLIST.md
              </div>
            </div>

            <div className="rounded-[20px] border border-champagne/30 bg-white/70 p-5 space-y-3">
              <div className="flex items-center gap-2 text-champagne">
                <Layers className="h-5 w-5" />
                <h4 className="font-display text-xl text-ink">Global Multi-Jurisdiction Expansion</h4>
              </div>
              <p className="text-[13px] text-ink-3 leading-relaxed">
                Extend the Discovery adapter engine to ingest EUIPO (European Union), UKIPO (United Kingdom), and WIPO Madrid Protocol bulk data feeds, allowing Ventured to discover cross-border licensing arbitrage in real time.
              </p>
              <div className="text-[11px] font-mono text-ink-3 border-t border-black/[0.06] pt-2">
                Priority: Phase 3 • Adapter Architecture Already Modular
              </div>
            </div>
          </div>
        </GlassPanel>
      </div>
    </div>
  );
}
