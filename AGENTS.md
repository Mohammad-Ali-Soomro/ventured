# AGENTS.md: Ventured Backend Dashboard

## Product
Internal operating system for Ventured, a brand IP and licensing company. It finds dormant or bankrupt consumer brands, acquires or licenses their trademarks, and licenses them to manufacturers and retailers. A second layer, Ventured Super Intelligence, runs AI agents for the business. The owner and primary user is Moses (CEO). Nolan is an AI agent for operations, not a human.
This is a FIRST DRAFT built to prove engineering and design skill. Build a polished working vertical slice, not the full roadmap. Quality over breadth.

## Non-negotiable product rules
1. Decision first. Every screen answers: what needs attention, who owns it, what is the next action, what evidence supports it.
2. Evidence before automation. Agents may collect, summarize, rank and draft. They never file, spend, send, sign, or change rights data without a recorded human approval event.
3. Rights gating. A cancelled trademark, a bankruptcy or a portfolio listing never means a brand is available. A deal cannot move to proposal or outreach unless its rights state is `cleared_for_authorized_outreach`. Enforce this in the database AND the UI (disabled control with an explanatory tooltip).
4. Two separate scores for discovery candidates: Global Brand Potential (0 to 100) and Rights Availability (a state, not a number). A candidate can score high and still be blocked.
5. Money status discipline. Never show a forecast as revenue. Keep pipeline, estimate, contracted, reported, calculated, invoiced, paid and unknown as distinct labeled states.
6. No fabricated completeness. Missing data shows an honest empty state or a `rights need confirmation` state. All seeded demo data carries a visible "Sample data" chip.
7. Every mutation writes a row to `audit_events` (actor, action, entity, before, after, timestamp).
8. Compliance. Never scrape pages in ways that bypass terms, logins or rate limits. Use official APIs, bulk exports, or a human-reviewed CSV import. Always store source URL and retrieval timestamp.

## Stack
Next.js (App Router, TypeScript strict), Tailwind CSS, shadcn/ui (restyled to our tokens), motion (framer-motion), lucide-react (stroke 1.5), recharts, @tanstack/react-table, cmdk, zod, Supabase (Postgres, Auth, RLS) through @supabase/ssr. Deploy on Vercel. Server components by default. Mutations through server actions validated with zod.

## Design system: Daylight Glass
Reference: matrix.build (cinematic photo, editorial serif, pill buttons, frosted glass). Keep screenshots in /design-refs/. The UI must feel calm, expensive and confident. It must never look like a default admin template or a toy.

Fonts: Instrument Serif for display and page titles (regular plus italic accent words), Inter for UI text, Geist Mono for IDs, timestamps and numbers in tables.
Tokens (replace the brand-marked ones with the real Ventured colors once extracted):
- ink #0B1220, ink-2 #2B3547, ink-3 #5B6679 (muted text)
- paper #FBFAF7, sand #EFE9DD (BRAND: warm neutral), navy #0A1428 (photo fade)
- champagne #B08D57 (BRAND: accent, used sparingly for highlights and focus rings)
- glass rgba(255,255,255,0.74), glass-strong rgba(255,255,255,0.88), glass border rgba(255,255,255,0.7) plus an inner 1px rgba(11,18,32,0.06)
- shadow-glass: 0 24px 60px -24px rgba(11,18,32,0.35). Never pure black shadows.
- Rights state colors (text on 12 percent tinted background): signal_only slate #64748B, owner_estate_to_identify amber #B7791F, rights_need_confirmation orange #C2410C, diligence_in_progress blue #1D4ED8, cleared_for_authorized_outreach emerald #047857, not_pursuing gray #94A3B8, acquired_licensed violet #6D28D9.
Shape: buttons are full pills (h-12 on photo, h-10 in panels). Cards and panels radius 24px. Inputs radius 14px. Sidebar is a floating glass panel (272px, 16px inset from the viewport, radius 28px).
Type scale: hero display clamp(44px, 6vw, 84px), leading 0.95, tracking -0.02em, white over photos. Page titles serif 44px. Panel titles serif 24px. Body 14px/20px Inter. Eyebrow labels 11px uppercase tracking 0.16em (like matrix's BUILT-IN label).
Headline pattern: mix upright and italic words, for example "Good morning, Moses. Three decisions *need you*."
Page structure: every page starts with a PageBanner (photo, navy fade at the bottom, serif title, eyebrow label, one or two pill actions). Content panels overlap the banner bottom by 48px.
Buttons: on photo = white pill with ink text; in panels = ink pill with white text; secondary = glass pill with hairline border. Focus ring 2px champagne.
Background: fixed full-viewport photo with a 20 percent paper veil. Panels holding dense data (tables) use glass-strong so text contrast stays at WCAG AA or better.
Charts: recharts, monochrome ink and champagne only, rounded bars, hairline horizontal gridlines only, glass tooltips, no default rainbow palette.
Motion: motion library. Staggered fade-up on page load (60ms steps, 12px travel), slow 30s scale 1.00 to 1.04 on banner photos, number count-up on KPI cards, 150ms hover lift on cards. Honor prefers-reduced-motion. No bounce or spring overshoot.
Anti-childish rules: no emojis, no clip-art or cartoon illustrations, no purple gradients, no heavy borders, no more than two font families plus mono, no rainbow badges, no default shadcn look left untouched, no lorem ipsum, no layout shift.

## Roles
owner (Moses, full access and approvals), executive (broad read, approves assigned types), operator (assigned records only, no exports, no rights edits). Enforce with Postgres RLS and mirrored UI checks.

## Coding standards
- TypeScript strict, no `any`. Zod on every server action and route handler input.
- Components in src/components (ui/, shell/, charts/, domain/). Data access only through src/server/queries and src/server/actions.
- Never expose the Supabase service role key to the client. Env vars in .env.local, document them in .env.example.
- Accessible: semantic HTML, labels, visible focus, keyboard navigable, color is never the only signal.
- Loading skeletons in glass style, error boundaries per route, empty states per list.

## Definition of done for every task
`npm run build` and `npm run lint` pass with zero errors. The page was opened in the browser and checked at 1440px and 390px widths. Visual result compared against /design-refs/. Changes committed with a clear message.
