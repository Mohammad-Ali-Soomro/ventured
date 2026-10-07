-- Ventured Backend Dashboard: Initial Schema & Security Policies
-- Compliance: AGENTS.md Daylight Glass specification

-- 1. Custom Types & Enums
create type user_role as enum ('owner', 'executive', 'operator');
create type data_confidence as enum ('low', 'medium', 'high');
create type brand_rights_state as enum ('available_confirmed', 'restricted', 'committed', 'rights_need_confirmation');
create type rights_state as enum (
  'signal_only',
  'owner_estate_to_identify',
  'rights_need_confirmation',
  'diligence_in_progress',
  'not_pursuing',
  'cleared_for_authorized_outreach',
  'acquired_licensed'
);
create type opportunity_stage as enum (
  'sourced',
  'qualified',
  'outreach',
  'discovery',
  'proposal',
  'negotiation',
  'legal_review',
  'executed',
  'active'
);
create type work_item_kind as enum ('approval', 'task', 'obligation', 'escalation');
create type agent_run_status as enum ('success', 'failed', 'needs_approval', 'running');
create type candidate_source_lane as enum ('bankruptcy', 'trademark_event', 'patent_event', 'asset_lead');
create type ip_matter_kind as enum ('trademark', 'copyright', 'domain');

-- 2. Base Helper Functions
create or replace function update_updated_at_column()
returns trigger as $$
begin
  NEW.updated_at = now();
  return NEW;
end;
$$ language plpgsql;

-- 3. Profiles Table (Linked to Supabase auth.users)
create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  role user_role not null default 'operator',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger trg_profiles_updated_at
  before update on profiles
  for each row execute function update_updated_at_column();

-- Security definer functions for RLS
create or replace function current_role()
returns user_role as $$
declare
  v_role user_role;
begin
  select role into v_role from profiles where id = auth.uid();
  return coalesce(v_role, 'operator'::user_role);
end;
$$ language plpgsql security definer;

create or replace function is_owner()
returns boolean as $$
begin
  return current_role() = 'owner'::user_role;
end;
$$ language plpgsql security definer;

create or replace function is_executive()
returns boolean as $$
begin
  return current_role() in ('owner'::user_role, 'executive'::user_role);
end;
$$ language plpgsql security definer;

-- 4. Brands Table
create table brands (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  status text not null default 'active',
  thesis text,
  hero_image_url text,
  logo_url text,
  responsible_profile_id uuid references profiles(id) on delete set null,
  data_confidence data_confidence not null default 'medium',
  last_reviewed_at timestamptz,
  next_review_at timestamptz,
  sample_data boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger trg_brands_updated_at
  before update on brands
  for each row execute function update_updated_at_column();

-- 5. Brand Rights Table
create table brand_rights (
  id uuid primary key default gen_random_uuid(),
  brand_id uuid not null references brands(id) on delete cascade,
  category text not null,
  territory text not null,
  channel text not null,
  state brand_rights_state not null default 'rights_need_confirmation',
  source_url text,
  effective_date date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger trg_brand_rights_updated_at
  before update on brand_rights
  for each row execute function update_updated_at_column();

-- 6. Partners & Contacts
create table partners (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  type text not null,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger trg_partners_updated_at
  before update on partners
  for each row execute function update_updated_at_column();

create table contacts (
  id uuid primary key default gen_random_uuid(),
  partner_id uuid not null references partners(id) on delete cascade,
  name text not null,
  email text,
  role text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger trg_contacts_updated_at
  before update on contacts
  for each row execute function update_updated_at_column();

-- 7. Opportunities Table
create table opportunities (
  id uuid primary key default gen_random_uuid(),
  brand_id uuid not null references brands(id) on delete cascade,
  partner_id uuid not null references partners(id) on delete cascade,
  type text not null,
  stage opportunity_stage not null default 'sourced',
  rights_state rights_state not null default 'signal_only',
  owner_id uuid references profiles(id) on delete set null,
  next_action text,
  next_action_date date,
  probability_band text,
  blocker text,
  approval_required boolean not null default false,
  source_url text,
  last_interaction_at timestamptz,
  sample_data boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger trg_opportunities_updated_at
  before update on opportunities
  for each row execute function update_updated_at_column();

-- 8. Database-Level Rights Gate Trigger on Opportunities
create or replace function check_opportunity_rights_gate()
returns trigger as $$
begin
  if NEW.stage in ('outreach', 'proposal', 'negotiation', 'legal_review', 'executed', 'active')
     and NEW.rights_state not in ('cleared_for_authorized_outreach', 'acquired_licensed') then
    raise exception 'Rights Gate Violation: Opportunity cannot advance to % stage while rights state is %. Mark must be cleared_for_authorized_outreach or acquired_licensed first.',
      NEW.stage, NEW.rights_state
      using errcode = 'P0001';
  end if;
  return NEW;
end;
$$ language plpgsql;

create trigger trg_check_opportunity_rights_gate
  before insert or update on opportunities
  for each row
  execute function check_opportunity_rights_gate();

-- 9. Work Items Table (Approvals, Tasks, Obligations)
create table work_items (
  id uuid primary key default gen_random_uuid(),
  kind work_item_kind not null default 'task',
  title text not null,
  status text not null default 'pending',
  owner_id uuid references profiles(id) on delete set null,
  due_date timestamptz,
  next_action text,
  source_url text,
  entity_type text,
  entity_id uuid,
  escalation_rule text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger trg_work_items_updated_at
  before update on work_items
  for each row execute function update_updated_at_column();

-- 10. AI Agents & Runs
create table agents (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  purpose text not null,
  scope text not null,
  permitted_actions text[] not null default '{}',
  prohibited_actions text[] not null default '{}',
  schedule text,
  status text not null default 'idle',
  human_owner_id uuid references profiles(id) on delete set null,
  kill_switch boolean not null default false,
  last_run_at timestamptz,
  sample_data boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger trg_agents_updated_at
  before update on agents
  for each row execute function update_updated_at_column();

create table agent_runs (
  id uuid primary key default gen_random_uuid(),
  agent_id uuid not null references agents(id) on delete cascade,
  started_at timestamptz not null default now(),
  finished_at timestamptz,
  status agent_run_status not null default 'running',
  input_sources jsonb default '{}'::jsonb,
  output_summary text,
  prompt_version text,
  model text,
  affected_entities jsonb default '[]'::jsonb,
  approval_required boolean not null default false,
  error_message text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger trg_agent_runs_updated_at
  before update on agent_runs
  for each row execute function update_updated_at_column();

-- 11. Connectors & Source Events
create table connectors (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  kind text not null,
  status text not null default 'active',
  last_success_at timestamptz,
  items_processed int not null default 0,
  last_error text,
  latency_ms int,
  retry_state text,
  owner_id uuid references profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger trg_connectors_updated_at
  before update on connectors
  for each row execute function update_updated_at_column();

create table source_events (
  id uuid primary key default gen_random_uuid(),
  connector_id uuid references connectors(id) on delete set null,
  source_url text not null,
  retrieved_at timestamptz not null default now(),
  raw_payload jsonb not null default '{}'::jsonb,
  parser_version text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger trg_source_events_updated_at
  before update on source_events
  for each row execute function update_updated_at_column();

-- 12. Market Candidates & Factor Scores
create table market_candidates (
  id uuid primary key default gen_random_uuid(),
  canonical_name text not null,
  aliases text[] default '{}',
  source_lane candidate_source_lane not null,
  source_event_id uuid references source_events(id) on delete set null,
  jurisdiction text not null,
  category text not null,
  rights_state rights_state not null default 'signal_only',
  status text not null default 'discovered',
  owner_id uuid references profiles(id) on delete set null,
  next_action text,
  next_action_date date,
  global_brand_potential numeric,
  score_confidence numeric,
  thesis text,
  blocked_reason text,
  sample_data boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger trg_market_candidates_updated_at
  before update on market_candidates
  for each row execute function update_updated_at_column();

create table candidate_factors (
  id uuid primary key default gen_random_uuid(),
  candidate_id uuid not null references market_candidates(id) on delete cascade,
  dimension text not null,
  score numeric check (score >= 0 and score <= 100),
  weight numeric not null default 1.0,
  evidence_url text,
  note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger trg_candidate_factors_updated_at
  before update on candidate_factors
  for each row execute function update_updated_at_column();

-- 13. Watchlists & IP Matters
create table watchlists (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  owner_id uuid references profiles(id) on delete set null,
  criteria jsonb default '{}'::jsonb,
  source text,
  last_refreshed_at timestamptz,
  next_review_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger trg_watchlists_updated_at
  before update on watchlists
  for each row execute function update_updated_at_column();

create table ip_matters (
  id uuid primary key default gen_random_uuid(),
  brand_id uuid not null references brands(id) on delete cascade,
  kind ip_matter_kind not null default 'trademark',
  jurisdiction text not null,
  reference_number text not null,
  status text not null,
  renewal_date date,
  source_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger trg_ip_matters_updated_at
  before update on ip_matters
  for each row execute function update_updated_at_column();

-- 14. Audit Events (Immutable Insert-Only Log)
create table audit_events (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references profiles(id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id uuid,
  before jsonb,
  after jsonb,
  created_at timestamptz not null default now()
);

-- Note: No updated_at on audit_events; table is strictly append-only.

-- 15. Row Level Security (RLS) Configuration

alter table profiles enable row level security;
alter table brands enable row level security;
alter table brand_rights enable row level security;
alter table partners enable row level security;
alter table contacts enable row level security;
alter table opportunities enable row level security;
alter table work_items enable row level security;
alter table agents enable row level security;
alter table agent_runs enable row level security;
alter table connectors enable row level security;
alter table source_events enable row level security;
alter table market_candidates enable row level security;
alter table candidate_factors enable row level security;
alter table watchlists enable row level security;
alter table ip_matters enable row level security;
alter table audit_events enable row level security;

-- Profiles Policies
create policy "profiles_read_all" on profiles for select
  using (auth.role() = 'authenticated');

create policy "profiles_owner_all" on profiles for all
  using (is_owner())
  with check (is_owner());

create policy "profiles_self_update" on profiles for update
  using (id = auth.uid())
  with check (id = auth.uid() and role = current_role());

-- Brands Policies
create policy "brands_read" on brands for select
  using (auth.role() = 'authenticated');

create policy "brands_write" on brands for all
  using (is_executive())
  with check (is_executive());

-- Brand Rights Policies
create policy "brand_rights_read" on brand_rights for select
  using (auth.role() = 'authenticated');

create policy "brand_rights_write" on brand_rights for all
  using (is_executive())
  with check (is_executive());

-- Partners & Contacts Policies
create policy "partners_read" on partners for select
  using (auth.role() = 'authenticated');

create policy "partners_write" on partners for all
  using (is_executive())
  with check (is_executive());

create policy "contacts_read" on contacts for select
  using (auth.role() = 'authenticated');

create policy "contacts_write" on contacts for all
  using (is_executive())
  with check (is_executive());

-- Opportunities Policies (Role Gated)
create policy "opportunities_owner_all" on opportunities for all
  using (is_owner())
  with check (is_owner());

create policy "opportunities_executive_read" on opportunities for select
  using (is_executive());

create policy "opportunities_executive_write" on opportunities for all
  using (is_executive() and (owner_id = auth.uid() or owner_id is null))
  with check (is_executive());

create policy "opportunities_operator_read" on opportunities for select
  using (owner_id = auth.uid());

create policy "opportunities_operator_write" on opportunities for all
  using (owner_id = auth.uid())
  with check (owner_id = auth.uid());

-- Work Items Policies (Role Gated)
create policy "work_items_owner_all" on work_items for all
  using (is_owner())
  with check (is_owner());

create policy "work_items_executive_read" on work_items for select
  using (is_executive());

create policy "work_items_executive_write" on work_items for all
  using (is_executive() and (owner_id = auth.uid() or owner_id is null))
  with check (is_executive());

create policy "work_items_operator_read" on work_items for select
  using (owner_id = auth.uid());

create policy "work_items_operator_write" on work_items for all
  using (owner_id = auth.uid())
  with check (owner_id = auth.uid());

-- Agents & Runs Policies
create policy "agents_read" on agents for select
  using (auth.role() = 'authenticated');

create policy "agents_write" on agents for all
  using (is_owner())
  with check (is_owner());

create policy "agent_runs_read" on agent_runs for select
  using (auth.role() = 'authenticated');

create policy "agent_runs_insert" on agent_runs for insert
  with check (auth.role() = 'authenticated');

create policy "agent_runs_owner_write" on agent_runs for update
  using (is_owner())
  with check (is_owner());

-- Connectors & Source Events (Operator has NO access)
create policy "connectors_read" on connectors for select
  using (is_executive());

create policy "connectors_write" on connectors for all
  using (is_owner())
  with check (is_owner());

create policy "source_events_read" on source_events for select
  using (is_executive());

create policy "source_events_write" on source_events for all
  using (is_owner())
  with check (is_owner());

-- Market Candidates & Factors Policies
create policy "market_candidates_executive_read" on market_candidates for select
  using (is_executive());

create policy "market_candidates_operator_read" on market_candidates for select
  using (owner_id = auth.uid());

create policy "market_candidates_write" on market_candidates for all
  using (is_executive())
  with check (is_executive());

create policy "market_candidates_operator_write" on market_candidates for all
  using (owner_id = auth.uid())
  with check (owner_id = auth.uid());

create policy "candidate_factors_read" on candidate_factors for select
  using (is_executive() or exists (
    select 1 from market_candidates mc where mc.id = candidate_factors.candidate_id and mc.owner_id = auth.uid()
  ));

create policy "candidate_factors_write" on candidate_factors for all
  using (is_executive())
  with check (is_executive());

-- Watchlists & IP Matters Policies
create policy "watchlists_read" on watchlists for select
  using (auth.role() = 'authenticated');

create policy "watchlists_write" on watchlists for all
  using (is_executive())
  with check (is_executive());

create policy "ip_matters_read" on ip_matters for select
  using (auth.role() = 'authenticated');

create policy "ip_matters_write" on ip_matters for all
  using (is_executive())
  with check (is_executive());

-- Audit Events Policies: INSERT-ONLY! No update or delete policy for anyone!
create policy "audit_events_owner_read" on audit_events for select
  using (is_owner());

create policy "audit_events_insert" on audit_events for insert
  with check (auth.role() = 'authenticated');

-- Note: No UPDATE or DELETE policies are created on audit_events.
-- This ensures mathematical immutability for the audit log.
