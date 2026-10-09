# Ventured: Brand IP Operating System

Internal operating system for **Ventured**, a brand IP and licensing company. Ventured discovers dormant or bankrupt consumer brands, acquires or licenses their trademarks, and licenses them to premier global manufacturers and retailers. A second integrated layer, **Ventured Super Intelligence (VSI)**, runs AI agents for the business with strict human governance.

Built under the **Daylight Glass** design specification with non-negotiable rights gating and immutable audit telemetry.

---

## Non-Negotiable Product Rules Enforced

| Rule | Principle | Implementation |
|---|---|---|
| **Rule 1** | **Decision First** | Every screen answers: what needs attention, who owns it, next action, supporting evidence. |
| **Rule 2** | **Evidence Before Automation** | AI agents (Nolan, etc.) can summarize, draft, and rank. They never file, spend, send, sign, or change rights without human approval. |
| **Rule 3** | **Rights Gating** | A deal *cannot* progress to outreach, proposal, or negotiation unless its legal rights state is `cleared_for_authorized_outreach` or `acquired_licensed`. Enforced in the database trigger and UI (disabled control with tooltip). |
| **Rule 4** | **Dual-Score Discovery** | Candidates receive a Global Brand Potential (0-100) and a Rights Availability *state* (never a number). High commercial potential never bypasses legal clearance. |
| **Rule 5** | **Money Status Discipline** | Forecasts are never presented as revenue. Isolates 8 distinct states: `pipeline, estimate, contracted, reported, calculated, invoiced, paid, unknown`. |
| **Rule 6** | **No Fabricated Completeness** | Missing data displays an honest empty state or `rights need confirmation`. Seeded demonstration records carry visible `<SampleDataChip />` badges. |
| **Rule 7** | **Immutable Audit Trail** | Every state mutation writes a row to `audit_events` (actor, action, entity, before, after, timestamp). Append-only; no deletes or updates. |
| **Rule 8** | **Strict Compliance** | Zero illegal scraping. Ingestion uses official APIs (USPTO Open Data Portal / TSDR), bulk exports, or human-reviewed imports with source URLs and timestamps. |

---

## Design System: Daylight Glass

- **Reference**: `matrix.build` (cinematic photography, editorial serif, pill buttons, frosted glass, BUILT-IN style status indicators).
- **Typography**: 
  - Display & Page Titles: *Instrument Serif* (mixes upright and italic accent words).
  - UI Text: *Inter* (500/600 font weights, clean tracking).
  - IDs, Timestamps, Numbers: *Geist Mono*.
- **Palette**:
  - Ink `#0B1220`, Ink-2 `#2B3547`, Ink-3 `#5B6679`
  - Paper `#FBFAF7`, Sand `#EFE9DD`, Navy `#0A1428`
  - Champagne Accent `#B08D57` (used sparingly for highlights and 2px focus rings)
- **Glass Tokens**:
  - Default: `rgba(255, 255, 255, 0.74)` with `24px` backdrop blur.
  - Strong (dense data tables): `rgba(255, 255, 255, 0.88)` with `28px` backdrop blur (WCAG AA compliant).
  - Hairline borders: `border-white/70` with inner `1px rgba(11, 18, 32, 0.06)`.
  - Subtle noise texture overlay at 3% opacity.
- **Motion**:
  - Staggered entrances (60ms step, 12px travel).
  - 30-second subtle Ken Burns banner scale (1.00 to 1.04).
  - Universally disabled when `prefers-reduced-motion` is active. Zero bounce or overshoot.

---

## Quick Start & Setup

### Prerequisites
- Node.js 20+ (Node 22 or 24 recommended)
- npm or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/Mohammad-Ali-Soomro/ventured.git
cd ventured

# Install dependencies
npm install

# Start Next.js development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000).

---

## Authentication & Personas

Authentication is accessible at `/login`.
- Unauthenticated requests are intercepted by Next.js middleware and directed to `/login`.
- The system includes a zero-configuration local demo session mode with three personas:
  - **Moses** (`moses@example.com` / `ventured2026`) — **Owner** (full access, sovereign approvals, kill-switch, audit export).
  - **Sarah Vance** (`sarah@example.com` / `ventured2026`) — **Executive** (broad read, assigned approvals).
  - **Alex Mercer** (`alex@example.com` / `ventured2026`) — **Operator** (assigned records only, restricted from system connectors and audit trail).

---

## Environment Variables

Copy `.env.example` to `.env.local` for local execution or enter them in your Vercel Dashboard:

```env
# -----------------------------------------------------------------------------
# Supabase Database & Auth (Optional for demo mode; required for live DB)
# -----------------------------------------------------------------------------
NEXT_PUBLIC_SUPABASE_URL=https://[your-project-ref].supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOi...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOi... # Server-only! Never prefix with NEXT_PUBLIC_

# -----------------------------------------------------------------------------
# External IP & Trademark Registry APIs
# -----------------------------------------------------------------------------
USPTO_ODP_API_KEY=your-uspto-open-data-portal-api-key
USPTO_TSDR_API_KEY=your-uspto-tsdr-api-key

# -----------------------------------------------------------------------------
# Application Environment
# -----------------------------------------------------------------------------
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

> **Supabase Connection Checklist**: To connect your live Supabase project, follow the complete one-page guide in [`SUPABASE_CHECKLIST.md`](./SUPABASE_CHECKLIST.md).

---

## Architecture Overview

```
src/
├── app/                          # Next.js App Router
│   ├── command-center/           # Executive morning cockpit (Moses entry point)
│   ├── portfolio/                # Brand archive, category matrix & rights exceptions
│   │   └── [slug]/               # Single brand dossier, evidence links & audit history
│   ├── market-radar/             # Discovery engine (USPTO, Ch11, Patents, Oak Point)
│   ├── deals/                    # 9-stage pipeline board, partner directory & rights gating
│   │   └── partners/             # Licensee directory & contact dossiers
│   ├── ip-rights/                # Trademark docket, statutory declarations, chain of title
│   ├── finance/                  # 8-state royalty discipline, contracted vs calculated cash
│   ├── work/                     # Sovereign approval queue, human sign-off triggers
│   ├── agents/                   # Ventured Super Intelligence agent workspaces & kill-switches
│   │   └── [id]/                 # Deep workspace: purpose, permissions, runs & audit log
│   ├── operations/               # Connector observability, department KPIs, data quality
│   ├── about-this-build/         # Confidential owner technical dossier
│   ├── login/                    # Daylight Glass auth portal with persona quick-fill
│   └── api/
│       ├── agent-runs/           # Secured REST endpoint with SHA-256 Bearer auth
│       └── ingest/[adapterId]/   # Live registry connector intake endpoint
├── components/
│   ├── domain/                   # High-fidelity domain views (command, radar, portfolio, etc.)
│   ├── shell/                    # Floating glass sidebar, Topbar, command palette
│   └── ui/                       # GlassPanel, PillButton, PageBanner, StatusChip, Stat
├── server/
│   ├── actions/                  # Next.js Server Actions with strict Zod validation
│   ├── queries/                  # Composable data queries (in-memory + Supabase client)
│   ├── discovery/adapters/       # Extensible registry adapters (UsptoAdapter, Ch11, etc.)
│   └── audit.ts                  # Centralized append-only audit logger
└── types/                        # Strict TypeScript interfaces across all 8 modules
```

### Secured Agent Runs REST API
External autonomous agent processes (or cron runners) submit execution telemetry to:
```http
POST /api/agent-runs
Authorization: Bearer <AGENT_BEARER_TOKEN>
Content-Type: application/json
```
- Authenticates against cryptographic SHA-256 hashes stored with each agent workspace.
- Enforces the `kill_switch`: returns `HTTP 403 Forbidden` if Nolan or another agent is paused by Moses.
- Automatically writes an immutable audit record and updates the agent's last run timestamp and metrics.

---

## QA & Smoke Testing

The application includes an end-to-end smoke test suite using Playwright:

```bash
# Run the complete smoke test suite
npm run test:smoke
```

### Test Coverage:
1. **Login Flow**: Tests credential submission, session cookie creation, and redirection to Command Center.
2. **Command Center Cockpit**: Tests banner rendering, serif italic headlines, live source indicators, 6 KPI cards, and verifies zero horizontal overflow.
3. **Rights Gating (Rule 3)**: Tests that opportunities missing title clearance cannot progress past qualification.
4. **Human Approvals (Rule 2 & 7)**: Tests that owner approval decisions write immutable audit records.
5. **Ingestion Fallback (Rule 8)**: Tests that USPTO ingestion safely returns fixture fallbacks when API keys are unconfigured.
6. **Multi-Viewport Testing**: Validated at **1440px** (Desktop), **1024px** (Tablet), and **390px** (Mobile).

---

## Known Limitations & Phase 2 Roadmap

1. **PACER / CourtListener Real-Time Push**: Live Chapter 11 bankruptcy filing ingestion currently operates via periodic polling and structured import fixtures. Real-time court PACER RSS webhooks are scheduled for Phase 2.
2. **DocuSign Integration**: Sovereign approvals in `/work` currently write internal cryptographic audit signatures. Binding external DocuSign envelope generation will connect to this approval trigger in Phase 2.
3. **Accounting ERP Sync**: The Finance module rigorously enforces the 8 money states; bi-directional bank reconciliation (Plaid / QuickBooks / NetSuite) will be introduced once production banking is configured.

---

*Ventured Brand IP Operating System — Built for Moses (CEO).*
