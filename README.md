# Ventured: Brand IP Operating System & Backend Dashboard

Internal operating system for **Ventured**, a brand IP and licensing company. It finds dormant or bankrupt consumer brands, acquires or licenses their trademarks, and licenses them to premier global manufacturers and retailers. Built under the **Daylight Glass** design specification with strict evidence-before-automation gating.

---

## Architecture & Stack

- **Framework**: Next.js 16 (App Router, React 19, TypeScript strict mode)
- **Styling**: Tailwind CSS v4, custom `@theme` tokens, frosted glass backdrop filters
- **Design System**: Daylight Glass (`matrix.build` aesthetic, Instrument Serif, Inter, Geist Mono)
- **Database & Auth**: Supabase (PostgreSQL 15+, Row Level Security, Auth via `@supabase/ssr`)
- **Validation**: Zod schema validation on all inputs and server actions
- **Telemetry**: Append-only `audit_events` log table and VSI Agent orchestration

---

## Getting Started

### 1. Prerequisites
- Node.js 20+ (v24 recommended)
- A [Supabase](https://supabase.com) project or local Supabase CLI

### 2. Environment Configuration
Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Fill in your project credentials:
```env
NEXT_PUBLIC_SUPABASE_URL=https://<your-project-id>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<your-anon-key>
SUPABASE_SERVICE_ROLE_KEY=<your-service-role-key>

# External Registry APIs
USPTO_ODP_API_KEY=<your-uspto-odp-key>
USPTO_TSDR_API_KEY=<your-uspto-tsdr-key>
```

> **Security Rule**: The `SUPABASE_SERVICE_ROLE_KEY` is server-only and must NEVER be prefixed with `NEXT_PUBLIC_` or exposed to the client.

### 3. Database Migrations & Rights Gating Trigger
Run the migrations in `/supabase/migrations` against your Supabase database:

1. Open your Supabase Dashboard -> **SQL Editor**.
2. Run the migration file:
   - [`/supabase/migrations/20261007000001_initial_schema.sql`](file:///d:/Fiverr/Ventured/supabase/migrations/20261007000001_initial_schema.sql)
   This creates all 16 tables, enums, triggers, and RLS policies. It attaches the non-negotiable **rights gating trigger** on `opportunities` that rejects any update moving a deal to outreach, proposal, negotiation, legal review, executed, or active unless its rights state is `cleared_for_authorized_outreach` or `acquired_licensed`.

### 4. Seed Data
To populate the database with realistic demonstration assets:

1. In Supabase **SQL Editor**, run:
   - [`/supabase/seed.sql`](file:///d:/Fiverr/Ventured/supabase/seed.sql)
2. This will seed:
   - 3 User accounts & Profiles:
     - **Moses** (`moses@example.com` - `owner`)
     - **Sarah Vance** (`sarah@example.com` - `executive`)
     - **Alex Mercer** (`alex@example.com` - `operator`)
   - 5 Brands with campaign photography (Ralph & Russo, Totokaelo, Paco Jeans, State Property, Destination Earth)
   - 20+ Brand Rights rows across all 4 legal states
   - 6 Partners and contacts
   - 10 Commercial opportunities (including 3 gated by `rights_need_confirmation`)
   - 12 Work items (including 4 sovereign approvals awaiting Moses)
   - 3 AI Agents (Nolan, Trademark Watch, Filings Intake) & 15 Agent Runs
   - 4 Registry Connectors (USPTO, CH11.ai, Google Patents, Oak Point)
   - 8 IP Matters & 3 Watchlists

### 5. Running the Application

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000).

---

## Authentication & Personas

Authentication is email and password only.
- `/login`: Cinematic glass card over full-viewport architectural background.
- Unauthenticated requests are automatically redirected to `/login` via middleware.
- **Demo Mode**: If running locally without Supabase configured, click the persona quick-fill buttons on `/login` (Moses, Sarah, or Alex) with password `ventured2026` to test role-based behavior.

### User Roles & Row Level Security (RLS)
- **`owner` (Moses)**: Sovereign access. Reads and writes all tables, executes approvals, exports audit logs.
- **`executive`**: Broad operational read. Writes assigned opportunities and work items.
- **`operator`**: Restricted read/write only to rows assigned to their profile. Strictly prohibited from viewing `connectors` or `audit_events`.
- **`audit_events`**: Append-only table. No update or delete policies exist for any user role.

---

## Verification & Acceptance
- `npm run lint`: Zero errors or warnings.
- `npm run build`: Production compilation of all 14 routes.
