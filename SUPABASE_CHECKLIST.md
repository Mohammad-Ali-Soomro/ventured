# Supabase Production Connection Checklist for Moses

This step-by-step checklist enables you to transition the Ventured Dashboard from the default zero-config in-memory demonstration store to your dedicated Supabase PostgreSQL instance.

---

## 1. Create Your Supabase Project
1. Navigate to [supabase.com](https://supabase.com) and create or select an organization.
2. Click **New Project**:
   - **Name**: `Ventured-OS` (or your preferred name)
   - **Database Password**: Generate and securely store a strong password.
   - **Region**: Choose the AWS region closest to your target users (e.g. `us-east-1` or `eu-west-1`).
   - **Pricing Plan**: Free or Pro tier.

---

## 2. Retrieve Project API Credentials
In your Supabase project dashboard, open **Project Settings** -> **API**:
1. Copy the **Project URL** (format: `https://[project-ref].supabase.co`).
2. Under **Project API keys**:
   - Copy the `anon` / `public` key.
   - Copy the `service_role` / `secret` key.
   > **Security Notice**: Keep the `service_role` key strictly private. Never expose it in client code or commit it to GitHub.

---

## 3. Apply Database Migrations (Schema & Rights Gating)
The complete schema, Row Level Security (RLS) policies, and the database rights-gating trigger are bundled in the repository.

1. In Supabase Dashboard, open the **SQL Editor** from the left navigation.
2. Click **New query**.
3. Open and copy the contents of [`supabase/migrations/20261007000001_initial_schema.sql`](file:///d:/Fiverr/Ventured/supabase/migrations/20261007000001_initial_schema.sql).
4. Paste the SQL into the editor and click **Run**.
5. **Verify execution**: You should see 16 tables created, including:
   - `profiles`, `brands`, `brand_rights`, `opportunities`, `partners`, `partner_contacts`
   - `work_items`, `agents`, `agent_runs`, `connectors`, `ip_matters`, `audit_events`
   - Non-negotiable trigger: `enforce_rights_gating_trigger` on the `opportunities` table.

---

## 4. Seed Initial Demonstration Data
To populate the portfolio brands, category-territory matrix, and audit trail:

1. In the Supabase **SQL Editor**, click **New query**.
2. Open and copy the contents of [`supabase/seed.sql`](file:///d:/Fiverr/Ventured/supabase/seed.sql).
3. Paste into the editor and click **Run**.
4. This seeds:
   - 3 initial personas (Moses - `owner`, Sarah - `executive`, Alex - `operator`)
   - 5 dormant heritage brands (Pan Am, FAO Schwarz, Eastern Air Lines, Woolworth, Delmonico's)
   - Multi-category rights clearance records and sample license opportunities
   - Initial audit events and agent definitions

---

## 5. Configure Authentication & User Accounts
1. In Supabase Dashboard, open **Authentication** -> **Users**.
2. Click **Add user** -> **Create user**:
   - **Email**: `moses@example.com` (or your actual corporate email)
   - **Password**: Set your secure password.
   - **Auto Confirm**: Check **Auto Confirm Email**.
3. Copy the generated User UID for Moses.
4. In **SQL Editor**, link the auth user to your `profiles` table:
   ```sql
   UPDATE public.profiles 
   SET id = '<YOUR-NEW-AUTH-UID>' 
   WHERE email = 'moses@example.com';
   ```
   *(If using a different corporate email, insert a corresponding row into `public.profiles` with `role = 'owner'`)*.

---

## 6. Configure Environment Variables in Vercel
In your [Vercel Dashboard](https://vercel.com):
1. Navigate to your `ventured` project -> **Settings** -> **Environment Variables**.
2. Add the following keys (target: Production & Preview):
   - `NEXT_PUBLIC_SUPABASE_URL`: `https://[your-project-ref].supabase.co`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`: `[your-anon-key]`
   - `SUPABASE_SERVICE_ROLE_KEY`: `[your-service-role-key]`
3. *(Optional for live USPTO registry feed)*:
   - `USPTO_ODP_API_KEY`: Your USPTO Open Data Portal API key.
   - `USPTO_TSDR_API_KEY`: Your USPTO TSDR API key.
4. Trigger a **Redeploy** on Vercel to activate the new environment variables.

---

## 7. Verification & Acceptance Testing
Once deployed with live Supabase credentials:

1. **Sign In**: Navigate to `/login` and sign in with your corporate email and password. Confirm redirection to `/command-center`.
2. **Rights Gate Test (Rule 3)**:
   - Navigate to `/deals`.
   - Locate an opportunity with rights state other than `cleared_for_authorized_outreach` (e.g. `rights_need_confirmation`).
   - Verify that advancing stage to Proposal or Outreach is disabled with tooltip *"Rights need confirmation before this deal can progress."*
3. **Audit Trail Verification (Rule 7)**:
   - Navigate to `/work` and approve a pending decision item.
   - Open `/operations` -> **Audit Log** tab.
   - Verify an immutable audit row was written displaying your User ID, action `approve_work_item`, before/after delta, and UTC timestamp.
4. **VSI Agent Kill-Switch (Prompt 7)**:
   - Navigate to `/agents`.
   - Click the kill-switch on Nolan. Confirm modal.
   - Verify agent state flips to paused and an audit log event is recorded immediately.

---

*For technical inquiries or deeper API integrations, see [`README.md`](file:///d:/Fiverr/Ventured/README.md) or open the confidential dossier at `/about-this-build`.*
