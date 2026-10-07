-- Ventured Backend Dashboard: Seed Data
-- Compliance: AGENTS.md Daylight Glass specification
-- All seeded records marked with sample_data = true

-- 1. Seed Demo Auth Users & Profiles
-- Profiles linked to deterministic UUIDs for local development & demonstration
do $$
declare
  v_moses_id uuid := '00000000-0000-0000-0000-000000000001';
  v_exec_id  uuid := '00000000-0000-0000-0000-000000000002';
  v_oper_id  uuid := '00000000-0000-0000-0000-000000000003';
begin
  -- Seed auth.users if auth schema is present (Supabase local/hosted)
  if exists (select 1 from information_schema.tables where table_schema = 'auth' and table_name = 'users') then
    insert into auth.users (id, email, raw_user_meta_data, role, aud, encrypted_password, email_confirmed_at, created_at, updated_at)
    values
      (v_moses_id, 'moses@example.com', '{"full_name": "Moses", "role": "owner"}'::jsonb, 'authenticated', 'authenticated', crypt('ventured2026', gen_salt('bf')), now(), now(), now()),
      (v_exec_id, 'sarah@example.com', '{"full_name": "Sarah Vance", "role": "executive"}'::jsonb, 'authenticated', 'authenticated', crypt('ventured2026', gen_salt('bf')), now(), now(), now()),
      (v_oper_id, 'alex@example.com', '{"full_name": "Alex Mercer", "role": "operator"}'::jsonb, 'authenticated', 'authenticated', crypt('ventured2026', gen_salt('bf')), now(), now(), now())
    on conflict (id) do nothing;
  end if;

  -- Insert Profiles
  insert into profiles (id, full_name, role)
  values
    (v_moses_id, 'Moses', 'owner'),
    (v_exec_id, 'Sarah Vance', 'executive'),
    (v_oper_id, 'Alex Mercer', 'operator')
  on conflict (id) do update set
    full_name = excluded.full_name,
    role = excluded.role;
end $$;

-- 2. Five Seed Brands
insert into brands (id, name, slug, status, thesis, hero_image_url, logo_url, responsible_profile_id, data_confidence, last_reviewed_at, next_review_at, sample_data)
values
  (
    '10000000-0000-0000-0000-000000000001',
    'Ralph & Russo',
    'ralph-and-russo',
    'active',
    'Historic British couture and red carpet heritage with strong consumer brand recall across global luxury markets. High licensing potential in ready-to-wear, bridal, and luxury eyewear.',
    '/brands/ralph-and-russo.webp',
    '/images/logos/ralph-and-russo.svg',
    '00000000-0000-0000-0000-000000000001',
    'high',
    now() - interval '2 days',
    now() + interval '30 days',
    true
  ),
  (
    '10000000-0000-0000-0000-000000000002',
    'Totokaelo',
    'totokaelo',
    'active',
    'Avant-garde architectural fashion boutique brand with deep cult following among design-forward urban consumers. Re-launch as high-margin capsule apparel and furniture collections.',
    '/brands/totokaelo.webp',
    '/images/logos/totokaelo.svg',
    '00000000-0000-0000-0000-000000000002',
    'high',
    now() - interval '5 days',
    now() + interval '25 days',
    true
  ),
  (
    '10000000-0000-0000-0000-000000000003',
    'Paco Jeans',
    'paco-jeans',
    'active',
    'Iconic 1990s urban denim and streetwear label with substantial archival cachet and TikTok vintage resurgence. Licensing into North American off-price and specialty retail chains.',
    '/brands/paco-jeans.webp',
    '/images/logos/paco-jeans.svg',
    '00000000-0000-0000-0000-000000000003',
    'medium',
    now() - interval '1 day',
    now() + interval '14 days',
    true
  ),
  (
    '10000000-0000-0000-0000-000000000004',
    'State Property',
    'state-property',
    'active',
    'Premium contemporary urban jewelry and lifestyle label. Untapped licensing potential in streetwear accessories, leather goods, and premium denim.',
    '/brands/state-property.webp',
    '/images/logos/state-property.svg',
    '00000000-0000-0000-0000-000000000001',
    'medium',
    now() - interval '3 days',
    now() + interval '45 days',
    true
  ),
  (
    '10000000-0000-0000-0000-000000000005',
    'Destination Earth',
    'destination-earth',
    'active',
    'Eco-technical expedition gear and utilitarian luggage brand. Ideal vehicle for sustainable technical apparel and eco-adventure equipment licenses.',
    '/brands/destination-earth.webp',
    '/images/logos/destination-earth.svg',
    '00000000-0000-0000-0000-000000000002',
    'low',
    now() - interval '7 days',
    now() + interval '60 days',
    true
  )
on conflict (id) do nothing;

-- 3. Brand Rights (3 to 6 per brand mixing all 4 states)
insert into brand_rights (brand_id, category, territory, channel, state, source_url, effective_date)
values
  -- Ralph & Russo Rights
  ('10000000-0000-0000-0000-000000000001', 'Haute Couture & Eveningwear', 'United States', 'Department Stores & Boutiques', 'available_confirmed', 'https://tsdr.uspto.gov/#caseNumber=87654321', '2024-01-15'),
  ('10000000-0000-0000-0000-000000000001', 'Luxury Eyewear', 'European Union', 'Optical Retail', 'committed', 'https://euipo.europa.eu/eSearch/#details/trademarks/017992112', '2025-06-01'),
  ('10000000-0000-0000-0000-000000000001', 'Fine Fragrance & Cosmetics', 'Global', 'Luxury Travel Retail', 'restricted', 'https://tsdr.uspto.gov/#caseNumber=88123456', '2024-03-20'),
  ('10000000-0000-0000-0000-000000000001', 'Leather Handbags & Shoes', 'United Kingdom', 'Direct-to-Consumer & Boutiques', 'available_confirmed', 'https://www.ipo.gov.uk/tmcase/Results/1/UK00003291823', '2024-02-10'),
  ('10000000-0000-0000-0000-000000000001', 'Home & Bridal Bedding', 'North America', 'Specialty Home', 'rights_need_confirmation', 'https://tsdr.uspto.gov/#caseNumber=89234567', '2025-01-01'),

  -- Totokaelo Rights
  ('10000000-0000-0000-0000-000000000002', 'Architectural Apparel (Capsules)', 'United States', 'Online Flagship & Multi-brand', 'available_confirmed', 'https://tsdr.uspto.gov/#caseNumber=88445566', '2024-04-12'),
  ('10000000-0000-0000-0000-000000000002', 'Minimalist Footwear', 'Japan & Korea', 'Concept Stores', 'restricted', 'https://j-platpat.inpit.go.jp/t0100', '2025-02-15'),
  ('10000000-0000-0000-0000-000000000002', 'Ceramics & Objects', 'United States', 'Museum Shops & Specialty', 'available_confirmed', 'https://tsdr.uspto.gov/#caseNumber=88445567', '2024-05-18'),
  ('10000000-0000-0000-0000-000000000002', 'Modern Furniture', 'European Union', 'Contract Design', 'rights_need_confirmation', 'https://euipo.europa.eu/eSearch/#details/trademarks/018234991', '2025-08-01'),

  -- Paco Jeans Rights
  ('10000000-0000-0000-0000-000000000003', 'Denim Jeans & Jackets', 'United States', 'Off-Price & Mass Merchandisers', 'committed', 'https://tsdr.uspto.gov/#caseNumber=74112233', '2024-09-01'),
  ('10000000-0000-0000-0000-000000000003', 'Graphic Streetwear & Hoodies', 'North America', 'Urban Specialty Chains', 'available_confirmed', 'https://tsdr.uspto.gov/#caseNumber=74112234', '2024-10-15'),
  ('10000000-0000-0000-0000-000000000003', 'Sneakers & Skate Shoes', 'Latin America', 'Sporting Goods Retail', 'rights_need_confirmation', 'https://marcas.inpi.gov.br/paco-shoes', '2025-03-01'),
  ('10000000-0000-0000-0000-000000000003', 'Accessories & Headwear', 'United States', 'Wholesale Distributors', 'restricted', 'https://tsdr.uspto.gov/#caseNumber=74112235', '2024-11-20'),

  -- State Property Rights
  ('10000000-0000-0000-0000-000000000004', 'Precious Jewelry & Timepieces', 'Global', 'Fine Jewelry Salons', 'available_confirmed', 'https://tsdr.uspto.gov/#caseNumber=86554433', '2024-07-01'),
  ('10000000-0000-0000-0000-000000000004', 'Leather Goods & Wallets', 'United States', 'Department Stores', 'rights_need_confirmation', 'https://tsdr.uspto.gov/#caseNumber=86554434', '2025-04-10'),
  ('10000000-0000-0000-0000-000000000004', 'Eyewear & Sunglasses', 'Asia Pacific', 'Optical Specialty', 'restricted', 'https://wipo.int/romarin/details?id=1298834', '2025-01-20'),

  -- Destination Earth Rights
  ('10000000-0000-0000-0000-000000000005', 'Technical Outerwear', 'North America', 'Outdoor Equipment Chains', 'available_confirmed', 'https://tsdr.uspto.gov/#caseNumber=90112233', '2024-08-15'),
  ('10000000-0000-0000-0000-000000000005', 'Expedition Backpacks & Luggage', 'Global', 'Travel Specialty & DTC', 'committed', 'https://tsdr.uspto.gov/#caseNumber=90112234', '2024-12-01'),
  ('10000000-0000-0000-0000-000000000005', 'Footwear & Hiking Boots', 'European Union', 'Sporting Goods', 'rights_need_confirmation', 'https://euipo.europa.eu/eSearch/#details/trademarks/019934221', '2025-05-15');

-- 4. Six Seed Partners and Contacts
insert into partners (id, name, type, notes)
values
  ('20000000-0000-0000-0000-000000000001', 'Kering Eyewear Group', 'Manufacturer / Licensee', 'Global leader in luxury eyewear design, production and distribution.'),
  ('20000000-0000-0000-0000-000000000002', 'Inter Parfums, Inc.', 'Distributor / Fragrance', 'Prestige fragrance licensee with global department store reach.'),
  ('20000000-0000-0000-0000-000000000003', 'Centric Brands LLC', 'Lifestyle Apparel Holding', 'Major licensee for denim, kids, and contemporary apparel across North America.'),
  ('20000000-0000-0000-0000-000000000004', 'Samsonite International', 'Travel Goods Manufacturer', 'Global leader in premium luggage, bags, and travel accessories.'),
  ('20000000-0000-0000-0000-000000000005', 'Nordstrom Specialty Holding', 'Retail Partner', 'Luxury department store retailer with exclusive capsule distribution capabilities.'),
  ('20000000-0000-0000-0000-000000000006', 'Marquee Brands', 'Brand Management Group', 'Strategic peer group and potential co-investment or sub-licensing partner.')
on conflict (id) do nothing;

insert into contacts (partner_id, name, email, role)
values
  ('20000000-0000-0000-0000-000000000001', 'Gianluca Moretti', 'g.moretti@keringeyewear.com', 'EVP Business Development'),
  ('20000000-0000-0000-0000-000000000002', 'Claire Delacroix', 'cdelacroix@interparfums.fr', 'Global Licensing Director'),
  ('20000000-0000-0000-0000-000000000003', 'Mark Steinberg', 'msteinberg@centricbrands.com', 'Senior Vice President Apparel'),
  ('20000000-0000-0000-0000-000000000004', 'Hanna Lindqvist', 'hlindqvist@samsonite.com', 'Head of Brand Collaborations'),
  ('20000000-0000-0000-0000-000000000005', 'David Kim', 'dkim@nordstrom.com', 'VP Designer Buying'),
  ('20000000-0000-0000-0000-000000000006', 'Elena Rostova', 'erostova@marqueebrands.com', 'Managing Director Licensing');

-- 5. Ten Seed Opportunities Spread Across Stages
-- (At least 3 with rights_need_confirmation in sourced/qualified to verify rights gating)
insert into opportunities (
  id, brand_id, partner_id, type, stage, rights_state, owner_id, next_action, next_action_date,
  probability_band, blocker, approval_required, source_url, last_interaction_at, sample_data
)
values
  -- Opportunity 1: Executed
  (
    '30000000-0000-0000-0000-000000000001',
    '10000000-0000-0000-0000-000000000001',
    '20000000-0000-0000-0000-000000000001',
    'Exclusive License',
    'executed',
    'cleared_for_authorized_outreach',
    '00000000-0000-0000-0000-000000000001',
    'Execute formal trademark assignment escrow',
    '2026-10-15',
    '100%',
    null,
    true,
    'https://ventured.com/deals/ralph-russo-kering',
    now() - interval '2 days',
    true
  ),
  -- Opportunity 2: Negotiation
  (
    '30000000-0000-0000-0000-000000000002',
    '10000000-0000-0000-0000-000000000001',
    '20000000-0000-0000-0000-000000000002',
    'Master Fragrance License',
    'negotiation',
    'cleared_for_authorized_outreach',
    '00000000-0000-0000-0000-000000000001',
    'Review revised royalty rate terms from Inter Parfums',
    '2026-10-18',
    '80%',
    null,
    true,
    'https://ventured.com/deals/ralph-russo-fragrance',
    now() - interval '1 day',
    true
  ),
  -- Opportunity 3: Proposal
  (
    '30000000-0000-0000-0000-000000000003',
    '10000000-0000-0000-0000-000000000002',
    '20000000-0000-0000-0000-000000000005',
    'Retail Capsule Exclusive',
    'proposal',
    'cleared_for_authorized_outreach',
    '00000000-0000-0000-0000-000000000002',
    'Deliver wholesale margin schedule to David Kim',
    '2026-10-20',
    '65%',
    null,
    false,
    'https://ventured.com/deals/totokaelo-nordstrom',
    now() - interval '3 days',
    true
  ),
  -- Opportunity 4: Outreach
  (
    '30000000-0000-0000-0000-000000000004',
    '10000000-0000-0000-0000-000000000003',
    '20000000-0000-0000-0000-000000000003',
    'Master Denim License',
    'outreach',
    'cleared_for_authorized_outreach',
    '00000000-0000-0000-0000-000000000003',
    'Introductory executive pitch with Mark Steinberg',
    '2026-10-14',
    '40%',
    null,
    false,
    'https://ventured.com/deals/paco-centric',
    now() - interval '4 hours',
    true
  ),
  -- Opportunity 5: Sourced (Blocked: rights_need_confirmation)
  (
    '30000000-0000-0000-0000-000000000005',
    '10000000-0000-0000-0000-000000000003',
    '20000000-0000-0000-0000-000000000006',
    'Latin America Distribution',
    'sourced',
    'rights_need_confirmation',
    '00000000-0000-0000-0000-000000000003',
    'Counsel must resolve Brazil INPI trademark cancellation conflict',
    '2026-10-25',
    '20%',
    'Conflicting registry record in Brazil INPI docket 899124',
    false,
    'https://marcas.inpi.gov.br/paco-shoes',
    now() - interval '6 days',
    true
  ),
  -- Opportunity 6: Qualified (Blocked: rights_need_confirmation)
  (
    '30000000-0000-0000-0000-000000000006',
    '10000000-0000-0000-0000-000000000004',
    '20000000-0000-0000-0000-000000000001',
    'Eyewear Capsule',
    'qualified',
    'rights_need_confirmation',
    '00000000-0000-0000-0000-000000000002',
    'Trace Singapore assignment chain before drafting term sheet',
    '2026-10-28',
    '30%',
    'Chain of title gap between holding entity and original founder',
    false,
    'https://ventured.com/diligence/state-property',
    now() - interval '4 days',
    true
  ),
  -- Opportunity 7: Sourced (Blocked: owner_estate_to_identify)
  (
    '30000000-0000-0000-0000-000000000007',
    '10000000-0000-0000-0000-000000000005',
    '20000000-0000-0000-0000-000000000004',
    'Outdoor Expedition Gear',
    'sourced',
    'owner_estate_to_identify',
    '00000000-0000-0000-0000-000000000003',
    'Trace probate records in Delaware bankruptcy court',
    '2026-11-02',
    '15%',
    'Liquidating trust dissolved; successor estate unclear',
    false,
    'https://pacer.uscourts.gov/docket/2021-ch11-0941',
    now() - interval '8 days',
    true
  ),
  -- Opportunity 8: Legal Review
  (
    '30000000-0000-0000-0000-000000000008',
    '10000000-0000-0000-0000-000000000005',
    '20000000-0000-0000-0000-000000000004',
    'Global Luggage License',
    'legal_review',
    'cleared_for_authorized_outreach',
    '00000000-0000-0000-0000-000000000001',
    'Final counsel sign-off on territory warranty carve-outs',
    '2026-10-12',
    '90%',
    null,
    true,
    'https://ventured.com/deals/dest-earth-samsonite',
    now() - interval '12 hours',
    true
  ),
  -- Opportunity 9: Active
  (
    '30000000-0000-0000-0000-000000000009',
    '10000000-0000-0000-0000-000000000002',
    '20000000-0000-0000-0000-000000000003',
    'North America Footwear Co-Brand',
    'active',
    'acquired_licensed',
    '00000000-0000-0000-0000-000000000002',
    'Collect Q3 POS sales audit report',
    '2026-10-31',
    '100%',
    null,
    false,
    'https://ventured.com/deals/totokaelo-footwear',
    now() - interval '1 day',
    true
  ),
  -- Opportunity 10: Qualified (Blocked: signal_only)
  (
    '30000000-0000-0000-0000-000000000010',
    '10000000-0000-0000-0000-000000000004',
    '20000000-0000-0000-0000-000000000006',
    'Urban Streetwear Capsule',
    'qualified',
    'signal_only',
    '00000000-0000-0000-0000-000000000003',
    'Submit title audit request to external counsel',
    '2026-11-05',
    '25%',
    'Signal only detected; no title diligence begun',
    false,
    'https://ventured.com/deals/state-property-marquee',
    now() - interval '5 days',
    true
  )
on conflict (id) do nothing;

-- 6. Twelve Work Items (4 Approvals Pending for Moses)
insert into work_items (
  id, kind, title, status, owner_id, due_date, next_action, source_url, entity_type, entity_id, escalation_rule
)
values
  -- 4 Approvals Pending for Moses (Owner)
  (
    '40000000-0000-0000-0000-000000000001',
    'approval',
    'Approve Ralph & Russo Trademark Purchase Agreement ($1.4M)',
    'pending',
    '00000000-0000-0000-0000-000000000001',
    now() + interval '2 days',
    'Review closing contract and escrow terms for trademark deed',
    'https://ventured.com/docs/rr-purchase-agreement.pdf',
    'brand',
    '10000000-0000-0000-0000-000000000001',
    'Escalate to board if unreviewed after 72 hours'
  ),
  (
    '40000000-0000-0000-0000-000000000002',
    'approval',
    'Sign Kering Eyewear Exclusive License Term Sheet',
    'pending',
    '00000000-0000-0000-0000-000000000001',
    now() + interval '3 days',
    'Authorize minimum guaranteed royalty ($450K/yr) commitment',
    'https://ventured.com/docs/kering-terms.pdf',
    'opportunity',
    '30000000-0000-0000-0000-000000000001',
    'Notify legal counsel on execution'
  ),
  (
    '40000000-0000-0000-0000-000000000003',
    'approval',
    'Authorize Diligence Expenditure: Totokaelo IP Chain Tracing ($8,500)',
    'pending',
    '00000000-0000-0000-0000-000000000001',
    now() + interval '1 day',
    'Approve retainer fee for specialized Delaware bankruptcy counsel',
    'https://ventured.com/docs/invoice-delaware-counsel.pdf',
    'brand',
    '10000000-0000-0000-0000-000000000002',
    'Direct CEO signature required per Rule 2'
  ),
  (
    '40000000-0000-0000-0000-000000000004',
    'approval',
    'Approve Rights Clearance: Destination Earth US Outerwear Mark',
    'pending',
    '00000000-0000-0000-0000-000000000001',
    now() + interval '4 days',
    'Confirm transition from diligence_in_progress to cleared_for_authorized_outreach',
    'https://ventured.com/docs/dest-earth-opinion.pdf',
    'opportunity',
    '30000000-0000-0000-0000-000000000008',
    'Rights mutation requires Moses sovereign approval'
  ),

  -- 8 Tasks, Obligations & Escalations
  (
    '40000000-0000-0000-0000-000000000005',
    'task',
    'Conduct USPTO TSDR status audit for Paco Jeans Class 25',
    'in_progress',
    '00000000-0000-0000-0000-000000000003',
    now() + interval '5 days',
    'Verify renewal declaration Section 8/9 filings',
    'https://tsdr.uspto.gov/#caseNumber=74112233',
    'brand',
    '10000000-0000-0000-0000-000000000003',
    null
  ),
  (
    '40000000-0000-0000-0000-000000000006',
    'obligation',
    'Submit Q3 Samsonite licensee royalty statement audit',
    'pending',
    '00000000-0000-0000-0000-000000000002',
    now() + interval '12 days',
    'Reconcile reported distributor units against minimum floor',
    'https://ventured.com/finance/samsonite-q3',
    'opportunity',
    '30000000-0000-0000-0000-000000000008',
    'Contractual audit deadline under Section 6.2'
  ),
  (
    '40000000-0000-0000-0000-000000000007',
    'escalation',
    'Resolve conflicting trademark filing: State Property in Class 18',
    'pending',
    '00000000-0000-0000-0000-000000000002',
    now() + interval '6 days',
    'Draft opposition notice or negotiate coexistence agreement',
    'https://tsdr.uspto.gov/#caseNumber=86554434',
    'brand',
    '10000000-0000-0000-0000-000000000004',
    '30-day opposition window closes soon'
  ),
  (
    '40000000-0000-0000-0000-000000000008',
    'task',
    'Upload high-res campaign assets for Totokaelo lookbook',
    'completed',
    '00000000-0000-0000-0000-000000000003',
    now() - interval '1 day',
    'Archived in digital asset repository',
    'https://ventured.com/assets/totokaelo-archive',
    'brand',
    '10000000-0000-0000-0000-000000000002',
    null
  ),
  (
    '40000000-0000-0000-0000-000000000009',
    'task',
    'Map licensee candidate target list for Destination Earth apparel',
    'in_progress',
    '00000000-0000-0000-0000-000000000002',
    now() + interval '8 days',
    'Filter top 10 performance outdoor apparel manufacturers',
    'https://ventured.com/partners/targets',
    'brand',
    '10000000-0000-0000-0000-000000000005',
    null
  ),
  (
    '40000000-0000-0000-0000-000000000010',
    'obligation',
    'Deliver audited statement to Inter Parfums licensing counsel',
    'pending',
    '00000000-0000-0000-0000-000000000002',
    now() + interval '15 days',
    'Send certified statement of trademark ownership and chain of title',
    'https://ventured.com/legal/cert-chain-rr',
    'opportunity',
    '30000000-0000-0000-0000-000000000002',
    null
  ),
  (
    '40000000-0000-0000-0000-000000000011',
    'task',
    'Review Nolan automated extraction log from PACER Bankruptcy dockets',
    'completed',
    '00000000-0000-0000-0000-000000000003',
    now() - interval '2 days',
    'All 14 flagged marks triaged into Market Radar',
    'https://ventured.com/vsi/runs/pacer-0929',
    'agent',
    null,
    null
  ),
  (
    '40000000-0000-0000-0000-000000000012',
    'task',
    'Update quarterly insurance binder for active brand IP portfolio',
    'pending',
    '00000000-0000-0000-0000-000000000002',
    now() + interval '20 days',
    'Submit schedule of owned marks to underwriters',
    'https://ventured.com/ops/insurance',
    'brand',
    null,
    null
  )
on conflict (id) do nothing;

-- 7. Three AI Agents
insert into agents (
  id, name, purpose, scope, permitted_actions, prohibited_actions, schedule, status, human_owner_id, kill_switch, last_run_at, sample_data
)
values
  (
    '50000000-0000-0000-0000-000000000001',
    'Nolan (Operations)',
    'Chief operations intelligence agent responsible for orchestrating registry ingestion, candidate scoring, and partner brief drafting.',
    'System-wide autonomous telemetry, market monitoring, and draft generation.',
    array['collect_signals', 'summarize_filings', 'rank_candidates', 'draft_briefs', 'notify_executives'],
    array['file_trademarks', 'send_outreach', 'sign_agreements', 'spend_funds', 'mutate_rights_state'],
    'Every 15 minutes',
    'active',
    '00000000-0000-0000-0000-000000000001',
    false,
    now() - interval '12 minutes',
    true
  ),
  (
    '50000000-0000-0000-0000-000000000002',
    'Trademark Watch',
    'Monitors weekly USPTO Official Gazette, EUIPO Bulletin, and WIPO databases for trademark status mutations, oppositions, and cancellations.',
    'Global trademark registries and official gazette publications.',
    array['query_gazette', 'track_deadlines', 'flag_cancellations', 'generate_alerts'],
    array['file_opposition', 'contact_applicants', 'modify_dockets'],
    'Daily at 02:00 UTC',
    'active',
    '00000000-0000-0000-0000-000000000002',
    false,
    now() - interval '14 hours',
    true
  ),
  (
    '50000000-0000-0000-0000-000000000003',
    'Filings Intake',
    'Parses federal bankruptcy dockets (PACER / CH11.ai) and Delaware Court of Chancery filings to extract brand IP assets entering restructuring auctions.',
    'Bankruptcy dockets, liquidation filings, and trustee auction catalogs.',
    array['download_dockets', 'extract_schedules', 'match_brand_names', 'calculate_gbp'],
    array['bid_at_auction', 'contact_trustees', 'sign_ndas'],
    'Every 6 hours',
    'idle',
    '00000000-0000-0000-0000-000000000003',
    false,
    now() - interval '3 hours',
    true
  )
on conflict (id) do nothing;

-- 8. Fifteen Agent Runs (2 Failures, 3 Awaiting Approval)
insert into agent_runs (
  id, agent_id, started_at, finished_at, status, input_sources, output_summary, prompt_version, model, affected_entities, approval_required, error_message
)
values
  -- 3 Awaiting Approval
  (
    '51000000-0000-0000-0000-000000000001',
    '50000000-0000-0000-0000-000000000001',
    now() - interval '45 minutes',
    now() - interval '40 minutes',
    'needs_approval',
    '{"source": "USPTO ODP API", "batch_size": 250}'::jsonb,
    'Prepared draft outreach memorandum for Ralph & Russo luxury footwear license targeting Kering.',
    'v2.4-ops',
    'gemini-1.5-pro',
    '["10000000-0000-0000-0000-000000000001", "30000000-0000-0000-0000-000000000001"]'::jsonb,
    true,
    null
  ),
  (
    '51000000-0000-0000-0000-000000000002',
    '50000000-0000-0000-0000-000000000001',
    now() - interval '2 hours',
    now() - interval '1 hour 55 minutes',
    'needs_approval',
    '{"source": "PACER Feed", "docket": "2026-CH11-0492"}'::jsonb,
    'Identified bankrupt footwear heritage mark "Airwalk Classics"; Global Brand Potential scored at 88/100.',
    'v2.4-ops',
    'gemini-1.5-pro',
    '[]'::jsonb,
    true,
    null
  ),
  (
    '51000000-0000-0000-0000-000000000003',
    '50000000-0000-0000-0000-000000000003',
    now() - interval '5 hours',
    now() - interval '4 hours 50 minutes',
    'needs_approval',
    '{"source": "CH11.ai Liquidation Catalog", "items": 18}'::jsonb,
    'Drafted candidate dossier for Henri Bendel retail trademark portfolio entering Chapter 7 liquidation.',
    'v1.8-intake',
    'gemini-1.5-flash',
    '[]'::jsonb,
    true,
    null
  ),

  -- 2 Failures
  (
    '51000000-0000-0000-0000-000000000004',
    '50000000-0000-0000-0000-000000000002',
    now() - interval '1 day',
    now() - interval '23 hours 58 minutes',
    'failed',
    '{"source": "WIPO Romarin API", "query": "international_marks"}'::jsonb,
    'WIPO Madrid Monitor endpoint timed out after 3 retries.',
    'v2.1-watch',
    'gemini-1.5-flash',
    '[]'::jsonb,
    false,
    'HTTP 504 Gateway Timeout: wipo.int rate limit exceeded'
  ),
  (
    '51000000-0000-0000-0000-000000000005',
    '50000000-0000-0000-0000-000000000003',
    now() - interval '2 days',
    now() - interval '1 day 23 hours',
    'failed',
    '{"source": "PACER SDNY Dockets", "case": "24-bk-10884"}'::jsonb,
    'Failed to parse corrupted PDF attachment from bankruptcy court docket 412.',
    'v1.8-intake',
    'gemini-1.5-flash',
    '[]'::jsonb,
    false,
    'PDFParserException: Encrypted attachment without readable font table'
  ),

  -- 10 Successes
  (
    '51000000-0000-0000-0000-000000000006',
    '50000000-0000-0000-0000-000000000001',
    now() - interval '12 minutes',
    now() - interval '8 minutes',
    'success',
    '{"source": "USPTO Gazette", "week": 40}'::jsonb,
    'Scanned 1,420 trademark registrations; zero conflicting notices against owned marks.',
    'v2.4-ops',
    'gemini-1.5-pro',
    '["10000000-0000-0000-0000-000000000001"]'::jsonb,
    false,
    null
  ),
  (
    '51000000-0000-0000-0000-000000000007',
    '50000000-0000-0000-0000-000000000002',
    now() - interval '14 hours',
    now() - interval '13 hours 45 minutes',
    'success',
    '{"source": "EUIPO Gazette"}'::jsonb,
    'Completed daily European Union bulletin sweep. Flagged 3 renewals.',
    'v2.1-watch',
    'gemini-1.5-flash',
    '[]'::jsonb,
    false,
    null
  ),
  (
    '51000000-0000-0000-0000-000000000008',
    '50000000-0000-0000-0000-000000000003',
    now() - interval '18 hours',
    now() - interval '17 hours 40 minutes',
    'success',
    '{"source": "CH11.ai Feed"}'::jsonb,
    'Ingested 44 bankruptcy schedule B asset filings; mapped 12 consumer trademarks.',
    'v1.8-intake',
    'gemini-1.5-flash',
    '[]'::jsonb,
    false,
    null
  ),
  (
    '51000000-0000-0000-0000-000000000009',
    '50000000-0000-0000-0000-000000000001',
    now() - interval '1 day 4 hours',
    now() - interval '1 day 3 hours 50 minutes',
    'success',
    '{"source": "USPTO TSDR"}'::jsonb,
    'Synchronized renewal audit dates across entire active IP portfolio.',
    'v2.4-ops',
    'gemini-1.5-pro',
    '[]'::jsonb,
    false,
    null
  ),
  (
    '51000000-0000-0000-0000-000000000010',
    '50000000-0000-0000-0000-000000000002',
    now() - interval '1 day 12 hours',
    now() - interval '1 day 11 hours 40 minutes',
    'success',
    '{"source": "UK IPO Feed"}'::jsonb,
    'Successfully mapped Ralph & Russo London trade register updates.',
    'v2.1-watch',
    'gemini-1.5-flash',
    '["10000000-0000-0000-0000-000000000001"]'::jsonb,
    false,
    null
  ),
  (
    '51000000-0000-0000-0000-000000000011',
    '50000000-0000-0000-0000-000000000003',
    now() - interval '2 days 6 hours',
    now() - interval '2 days 5 hours 45 minutes',
    'success',
    '{"source": "Oak Point Catalog"}'::jsonb,
    'Processed Oak Point bankrupt marks auction list. Scored 6 candidates.',
    'v1.8-intake',
    'gemini-1.5-flash',
    '[]'::jsonb,
    false,
    null
  ),
  (
    '51000000-0000-0000-0000-000000000012',
    '50000000-0000-0000-0000-000000000001',
    now() - interval '3 days',
    now() - interval '2 days 23 hours',
    'success',
    '{"source": "Internal Deal Comps"}'::jsonb,
    'Synthesized valuation comps for North American denim licensing agreements.',
    'v2.4-ops',
    'gemini-1.5-pro',
    '["30000000-0000-0000-0000-000000000004"]'::jsonb,
    false,
    null
  ),
  (
    '51000000-0000-0000-0000-000000000013',
    '50000000-0000-0000-0000-000000000002',
    now() - interval '3 days 14 hours',
    now() - interval '3 days 13 hours',
    'success',
    '{"source": "USPTO Bulk Zip"}'::jsonb,
    'Extracted and indexed 14,800 brand records from monthly bulk trademark archive.',
    'v2.1-watch',
    'gemini-1.5-flash',
    '[]'::jsonb,
    false,
    null
  ),
  (
    '51000000-0000-0000-0000-000000000014',
    '50000000-0000-0000-0000-000000000003',
    now() - interval '4 days',
    now() - interval '3 days 23 hours',
    'success',
    '{"source": "PACER Delaware"}'::jsonb,
    'Indexed debtor assets for apparel retailer Express Chapter 11 filing.',
    'v1.8-intake',
    'gemini-1.5-flash',
    '[]'::jsonb,
    false,
    null
  ),
  (
    '51000000-0000-0000-0000-000000000015',
    '50000000-0000-0000-0000-000000000001',
    now() - interval '5 days',
    now() - interval '4 days 23 hours',
    'success',
    '{"source": "VSI Synthesis"}'::jsonb,
    'Completed weekly executive operating briefing for Moses.',
    'v2.4-ops',
    'gemini-1.5-pro',
    '[]'::jsonb,
    false,
    null
  )
on conflict (id) do nothing;

-- 9. Four Connectors
insert into connectors (
  id, name, kind, status, last_success_at, items_processed, last_error, latency_ms, retry_state, owner_id
)
values
  (
    '60000000-0000-0000-0000-000000000001',
    'USPTO Open Data Portal (ODP)',
    'uspto',
    'active',
    now() - interval '12 minutes',
    14290,
    null,
    185,
    'healthy',
    '00000000-0000-0000-0000-000000000001'
  ),
  (
    '60000000-0000-0000-0000-000000000002',
    'CH11.ai Bankruptcy Docket Feed',
    'bankruptcy_dockets',
    'active',
    now() - interval '3 hours',
    4120,
    null,
    340,
    'healthy',
    '00000000-0000-0000-0000-000000000002'
  ),
  (
    '60000000-0000-0000-0000-000000000003',
    'Google Patents Public BigQuery',
    'patents',
    'active',
    now() - interval '1 day',
    89200,
    null,
    420,
    'healthy',
    '00000000-0000-0000-0000-000000000003'
  ),
  (
    '60000000-0000-0000-0000-000000000004',
    'Oak Point Partners Insolvent Mark Intake',
    'auction_listings',
    'degraded',
    now() - interval '2 days',
    1840,
    'Remote API rate limiting: 429 Too Many Requests',
    1280,
    'backoff_exponential',
    '00000000-0000-0000-0000-000000000001'
  )
on conflict (id) do nothing;

-- 10. Three Watchlists
insert into watchlists (id, name, owner_id, criteria, source, last_refreshed_at, next_review_at)
values
  (
    '70000000-0000-0000-0000-000000000001',
    'Distressed Consumer Brands',
    '00000000-0000-0000-0000-000000000001',
    '{"category": ["apparel", "footwear", "luxury"], "jurisdiction": "US", "min_revenue_peak": 50000000}'::jsonb,
    'PACER & Bankruptcy Court Gazette',
    now() - interval '6 hours',
    now() + interval '24 hours'
  ),
  (
    '70000000-0000-0000-0000-000000000002',
    'Cancelled Consumer Marks',
    '00000000-0000-0000-0000-000000000002',
    '{"status": "cancelled", "classes": [18, 25, 3, 9], "abandonment_type": "section_8_failure"}'::jsonb,
    'USPTO Official Gazette Weekly Feed',
    now() - interval '1 day',
    now() + interval '6 days'
  ),
  (
    '70000000-0000-0000-0000-000000000003',
    'Legacy Brands with Global Recognition',
    '00000000-0000-0000-0000-000000000001',
    '{"min_gbp": 85, "brand_age_years": 25, "territories": ["US", "EU", "UK", "JP"]}'::jsonb,
    'VSI Brand Graph Analytics',
    now() - interval '2 days',
    now() + interval '14 days'
  )
on conflict (id) do nothing;

-- 11. Eight IP Matters (3 with Renewal Dates inside Next 90 Days)
insert into ip_matters (id, brand_id, kind, jurisdiction, reference_number, status, renewal_date, source_url)
values
  -- Renewal inside 90 days #1 (Renewal Date: +30 days)
  (
    '80000000-0000-0000-0000-000000000001',
    '10000000-0000-0000-0000-000000000001',
    'trademark',
    'United States',
    'USPTO Reg. #5,892,104',
    'Renewal Required (Sec. 8/9)',
    current_date + interval '30 days',
    'https://tsdr.uspto.gov/#caseNumber=5892104'
  ),
  -- Renewal inside 90 days #2 (Renewal Date: +45 days)
  (
    '80000000-0000-0000-0000-000000000002',
    '10000000-0000-0000-0000-000000000003',
    'trademark',
    'United States',
    'USPTO Reg. #2,411,223',
    'Section 8 Affidavit Due',
    current_date + interval '45 days',
    'https://tsdr.uspto.gov/#caseNumber=2411223'
  ),
  -- Renewal inside 90 days #3 (Renewal Date: +72 days)
  (
    '80000000-0000-0000-0000-000000000003',
    '10000000-0000-0000-0000-000000000002',
    'trademark',
    'European Union',
    'EUIPO Reg. #017,992,112',
    '10-Year Renewal Due',
    current_date + interval '72 days',
    'https://euipo.europa.eu/eSearch/#details/trademarks/017992112'
  ),
  -- Future Renewals (> 90 days)
  (
    '80000000-0000-0000-0000-000000000004',
    '10000000-0000-0000-0000-000000000001',
    'trademark',
    'United Kingdom',
    'UK IPO #UK00003291823',
    'Registered / Active',
    current_date + interval '420 days',
    'https://www.ipo.gov.uk/tmcase/Results/1/UK00003291823'
  ),
  (
    '80000000-0000-0000-0000-000000000005',
    '10000000-0000-0000-0000-000000000004',
    'trademark',
    'United States',
    'USPTO Reg. #6,120,449',
    'Registered / Active',
    current_date + interval '600 days',
    'https://tsdr.uspto.gov/#caseNumber=6120449'
  ),
  (
    '80000000-0000-0000-0000-000000000006',
    '10000000-0000-0000-0000-000000000005',
    'trademark',
    'United States',
    'USPTO Reg. #5,992,831',
    'Registered / Active',
    current_date + interval '310 days',
    'https://tsdr.uspto.gov/#caseNumber=5992831'
  ),
  (
    '80000000-0000-0000-0000-000000000007',
    '10000000-0000-0000-0000-000000000001',
    'domain',
    'Global ICANN',
    'ralphandrusso.com',
    'Active Escrow DNS',
    current_date + interval '540 days',
    'https://whois.icann.org/en/lookup?name=ralphandrusso.com'
  ),
  (
    '80000000-0000-0000-0000-000000000008',
    '10000000-0000-0000-0000-000000000002',
    'domain',
    'Global ICANN',
    'totokaelo.com',
    'Active DNS Parked',
    current_date + interval '180 days',
    'https://whois.icann.org/en/lookup?name=totokaelo.com'
  )
on conflict (id) do nothing;

-- 12. Six Market Candidates (Clearly Labeled Sample Rows)
insert into market_candidates (
  id, canonical_name, aliases, source_lane, jurisdiction, category, rights_state, status,
  owner_id, next_action, next_action_date, global_brand_potential, score_confidence, thesis, blocked_reason, sample_data
)
values
  (
    '90000000-0000-0000-0000-000000000001',
    'Henri Bendel',
    array['Bendel', 'Bendel New York', 'Henri Bendel 1895'],
    'bankruptcy',
    'United States',
    'Luxury Accessories & Retail',
    'diligence_in_progress',
    'under_review',
    '00000000-0000-0000-0000-000000000001',
    'Review L Brands IP divestiture record from 2019',
    '2026-10-18',
    94.0,
    0.92,
    'Iconic 123-year-old Manhattan luxury heritage. High commercial potential for handbag, beauty, and travel accessories re-launch.',
    null,
    true
  ),
  (
    '90000000-0000-0000-0000-000000000002',
    'Kitson LA',
    array['Kitson', 'Kitson Los Angeles'],
    'trademark_event',
    'United States',
    'Y2K Celebrity Apparel & Novelty',
    'cleared_for_authorized_outreach',
    'ready_for_outreach',
    '00000000-0000-0000-0000-000000000002',
    'Draft licensing term sheet for specialty retail chains',
    '2026-10-16',
    86.5,
    0.88,
    'Pinnacle early-2000s Hollywood trend boutique brand. Massive cultural nostalgia and licensing potential in graphic streetwear.',
    null,
    true
  ),
  (
    '90000000-0000-0000-0000-000000000003',
    'Modell''s Sporting Goods',
    array['Modells', 'Gotta Go To Mo''s'],
    'bankruptcy',
    'United States',
    'Athletic Footwear & Sporting Goods',
    'owner_estate_to_identify',
    'tracing_estate',
    '00000000-0000-0000-0000-000000000003',
    'Request liquidation trustee status from NJ Bankruptcy Court',
    '2026-10-24',
    79.0,
    0.75,
    'Over a century of East Coast brand equity. Viable private label athletics mark for regional retailers.',
    'Liquidating trust dissolved; successor trademark owner entity unconfirmed.',
    true
  ),
  (
    '90000000-0000-0000-0000-000000000004',
    'Delia*s Archive',
    array['Delias', 'dELiA*s'],
    'asset_lead',
    'United States',
    'Teen Apparel & Nostalgia Catalog',
    'rights_need_confirmation',
    'blocked',
    '00000000-0000-0000-0000-000000000002',
    'Determine scope of existing fast-fashion sub-license in Class 25',
    '2026-10-28',
    89.0,
    0.84,
    'Top Y2K catalog brand with viral social media recall. Class 25 rights encumbered by expiring third-party license.',
    'Expiring third-party license in Class 25 requires formal notice of termination.',
    true
  ),
  (
    '90000000-0000-0000-0000-000000000005',
    'Loehmann''s',
    array['Loehmanns', 'The Back Room'],
    'trademark_event',
    'United States',
    'Off-Price Designer Retail',
    'signal_only',
    'discovered',
    '00000000-0000-0000-0000-000000000003',
    'Order complete TSDR assignment history from USPTO',
    '2026-11-04',
    72.5,
    0.68,
    'Historic pioneer of off-price designer discount fashion. Strong potential for digital outlet e-commerce licensing.',
    null,
    true
  ),
  (
    '90000000-0000-0000-0000-000000000006',
    'Borders Books & Music',
    array['Borders'],
    'bankruptcy',
    'United States',
    'Media, Books & Cafe Lifestyle',
    'not_pursuing',
    'archived',
    '00000000-0000-0000-0000-000000000001',
    'Closed dossier; mark acquired by competitor in liquidation',
    '2026-12-01',
    64.0,
    0.95,
    'Substantial name recognition but mark was acquired by Barnes & Noble during 2011 liquidation auction.',
    'Legal block: mark owned by active competitor with ongoing commercial use.',
    true
  )
on conflict (id) do nothing;

-- 13. Candidate Factors (Scored dimensions 0-100)
insert into candidate_factors (candidate_id, dimension, score, weight, evidence_url, note)
values
  ('90000000-0000-0000-0000-000000000001', 'cultural_cachet', 96, 1.5, 'https://vogue.com/article/henri-bendel-legacy', 'Historic Fifth Avenue luxury prominence'),
  ('90000000-0000-0000-0000-000000000001', 'historical_sales', 92, 1.2, 'https://sec.gov/l-brands-2018-10k', 'Peak annual retail volume exceeding $85M'),
  ('90000000-0000-0000-0000-000000000001', 'trademark_strength', 94, 1.0, 'https://tsdr.uspto.gov/#caseNumber=71223344', 'Incontestable USPTO registrations'),
  ('90000000-0000-0000-0000-000000000002', 'cultural_cachet', 91, 1.5, 'https://latimes.com/lifestyle/kitson-era', '2000s celebrity paparazzi staple'),
  ('90000000-0000-0000-0000-000000000002', 'historical_sales', 82, 1.0, 'https://wwd.com/kitson-sales', 'Peak annual sales $30M across 17 locations'),
  ('90000000-0000-0000-0000-000000000004', 'cultural_cachet', 95, 1.5, 'https://thecut.com/delias-catalog-nostalgia', 'Extensive viral reach on TikTok and Instagram');

-- 14. Seed Audit Events (Initial system state audit rows)
insert into audit_events (actor_id, action, entity_type, entity_id, before, after, created_at)
values
  (
    '00000000-0000-0000-0000-000000000001',
    'system_seed_initialized',
    'system',
    null,
    null,
    '{"status": "initialized", "version": "1.0.0", "sample_records": true}'::jsonb,
    now() - interval '7 days'
  ),
  (
    '00000000-0000-0000-0000-000000000001',
    'rights_state_cleared',
    'opportunity',
    '30000000-0000-0000-0000-000000000001',
    '{"rights_state": "diligence_in_progress"}'::jsonb,
    '{"rights_state": "cleared_for_authorized_outreach", "approved_by": "Moses"}'::jsonb,
    now() - interval '3 days'
  );
