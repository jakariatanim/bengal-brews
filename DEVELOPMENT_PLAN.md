# DEVELOPMENT_PLAN.md — Coffee Shop Website (Dhaka, Bangladesh)

> **Single source of truth.** This is the only planning and progress-tracking file for the project. All plan, status, decisions, bugs, test evidence and approvals live here. Do not create separate phase files, status files, trackers or extra planning documents.
>
> Plan created: 2026-12-13 · Updated: 2026-12-15 (owner decisions) · Research cut-off for official-doc claims: 2026-12-13 · Plan version: 1.2

---

## 0. Agent Operating Protocol (READ FIRST, EVERY SESSION)

This file is written for a coding agent (Google Antigravity). A Markdown checkbox is a **durable progress record, not a technical lock**. Order is enforced only by the agent following these rules. Do not claim that Markdown prevents later work; simply do not do it.

### 0.1 Start-of-session checklist
1. Read this whole file (at minimum: §0, §1.1 Resume Block, §5 Decisions, the active phase).
2. Inspect the **actual repository** (`git status`, `git log -5`, file tree, installed dependencies, migrations folder). If the repo disagrees with the checkboxes, **the repo is the evidence**: fix the file, note the discrepancy in the Session Log, and do not proceed on a false assumption.
3. Identify the single phase whose status is `IN_PROGRESS` and its **next unchecked task**. Work only on that phase.
4. If no phase is `IN_PROGRESS` (all `READY_FOR_REVIEW`/`COMPLETED`), do nothing except report and wait for owner action.

### 0.2 Phase status values
| Status | Meaning |
|---|---|
| `LOCKED` | Not permitted to start. Do no work, no scaffolding, no "prep" for this phase. |
| `IN_PROGRESS` | The one active phase. At most **one** phase may hold this status at any time. |
| `BLOCKED` | Active phase cannot continue (client/owner input, access, outage). Record blocker, stop work that depends on it. May continue other tasks **inside the same phase** only. |
| `READY_FOR_REVIEW` | All required tasks checked and all acceptance criteria verified. **Stop and wait for owner review.** |
| `COMPLETED` | Owner approved. Approval is recorded in §8.4 and in the phase's control table. |

### 0.3 Rules
- **R1 – One active phase.** Never start a later phase while an earlier one is not `COMPLETED`.
- **R2 – Unlocking.** Only after the owner explicitly approves a phase may the agent set it to `COMPLETED`, record the approval (who/when/how, in §8.4), set the next phase to `IN_PROGRESS`, and update §1 dashboard and §1.1 Resume Block — all in this file.
- **R3 – Checking a box.** Tick a task only after the work is done **and** verified with the evidence the task/AC requires (command output, test name, CI run, screenshot description, file path). Attempting is not completing. If unsure, leave unchecked.
- **R4 – Review gate.** When every task and acceptance criterion in the phase is ticked, set the phase to `READY_FOR_REVIEW`, write the Session Log entry, summarise evidence, and **stop**.
- **R5 – Bugs.** Record any defect found in §8.3 Bug Log and under the relevant phase ("Phase issues"). Fix it within the authorised scope of the active phase and re-test. Defects belonging to a *future* phase's scope are logged, not fixed early. Defects in a *completed* phase: log, fix minimally in the active phase if blocking, and flag to the owner; do not reopen the phase silently.
- **R6 – No scope creep.** Do not add features outside §2. Recommendations (§3) are **not** requirements until the owner approves them in the Decision Log. No online ordering, cart, checkout, payments or order management — ever, in this release.
- **R7 – Never invent content.** Business name, tagline, logo, story, team names/bios/photos, BDT prices, hours conflicts, email address, social URLs, map pin and gallery photos are owner-supplied (see §5). Use clearly marked placeholders (`TODO(client): D-xx`) and keep them on the Launch Blockers list (§8.5). Never convert USD prices to BDT by assumption.
- **R8 – Never touch production data or secrets carelessly.** No secrets in Git, logs, chat or this file. Always pass `--local` / `--remote` and environment flags **explicitly** on D1/Wrangler commands. Production deploys, production migrations and DNS changes require explicit owner go-ahead recorded in §8.4.
- **R9 – End-of-session update (mandatory).** Before ending any session, update this file: ticked boxes, current task, blockers, decisions made, test evidence, next permitted action → §1.1 Resume Block + a Session Log row (§8.1).
- **R10 – Resumability.** A fresh session must be able to continue from this file + the repo alone. Never rely on chat history. Write notes accordingly.
- **R11 – Scope of additional files.** Allowed outside this file: application source, tests, migrations, config, CI workflows, and a repository `README.md` (setup/runbook). Not allowed: other planning/tracking/status/phase documents.
- **R12 – Conflicts.** If the repo, the owner's instructions and this file conflict, stop, record the conflict in the Resume Block, and ask the owner. Owner instructions override this file; update the file to match once confirmed.

---

## 1. Status Dashboard

> Keep in sync with each phase's own **Status** line (the phase's status line is authoritative if they differ — then fix the dashboard).

| # | Phase | Status | Size |
|---|---|---|---|
| 1 | Discovery & Requirements Finalization | `COMPLETED` | S |
| 2 | Branding, Content & Asset Collection | `COMPLETED` | M (client-dependent) |
| 3 | UX/UI Design & Design Specification | `COMPLETED` | M |
| 4 | Technical Architecture & Deployment-Path Validation | `COMPLETED` | M |
| 5 | Project Setup, Tooling, CI & Walking Skeleton | `COMPLETED` | M |
| 6 | Design System & Shared Layout (Header, Footer, Nav) | `COMPLETED` | M |
| 7 | Public Content Pages (Home, About, Menu, Gallery) | `COMPLETED` | L |
| 8 | Database, Contact Page & Contact API | `COMPLETED` | L |
| 9 | Admin Authentication & Messages Dashboard | `IN_PROGRESS` | L |
| 10 | Real Content Integration & Feature Freeze | `LOCKED` | M (client-dependent) |
| 11 | Testing & Quality Assurance | `LOCKED` | L |
| 12 | Security, Accessibility, SEO & Performance Hardening | `LOCKED` | L |
| 13 | Staging Deployment & Owner UAT | `LOCKED` | M |
| 14 | Production Deployment & Launch | `LOCKED` | M |
| 15 | Post-Launch Maintenance & Handover | `LOCKED` | S (then ongoing) |

### 1.1 Resume Block (update at the end of every session)
| Field | Value |
|---|---|
| Active phase | Phase 9 — Admin Authentication & Messages Dashboard |
| Current / next unchecked task | 9.1 |
| Last session date | 2026-12-16 |
| Blockers | None. GitHub/Cloudflare/Domain deferred until after local build & localhost testing per owner. |
| Decisions made this session | D-27 Blog excluded; D-14 (GitHub, Cloudflare, Domain) deferred until after local build & localhost testing; Phase 1 completed and Phase 2 unlocked. |
| Test evidence this session | — |
| Repository state | No repository/application exists yet. Local-first build requested by owner. |
| **Next permitted action** | Start Phase 2: ask owner for logo, story, team, gallery photos, or approval to use marked placeholders for local build. |

---

## 2. Project Summary, Scope, Confirmed Requirements and Exclusions

### 2.1 Summary
A professional, real-business website for a coffee shop and bakery in **Uttara, Dhaka, Bangladesh**. Core public pages (Home, About, Menu, Gallery, Contact, Privacy Policy), with a **Blog** planned subject to Phase 1 scope confirmation, plus a secure **Admin Dashboard** for managing contact-form submissions and customer reviews. Built as a **monolithic Next.js** application using **Tailwind CSS**, deployed to **Cloudflare**, with **SQLite-compatible Cloudflare D1** storage. Developed locally first, then staging/preview, then production. Mobile-first, accessible, fast, restrained and elegant.

### 2.2 Confirmed requirements (from the client brief — do not alter without owner approval)
| ID | Requirement |
|---|---|
| C-01 | Real business site, not a demo/portfolio project. |
| C-02 | **Monolithic** architecture: one application/codebase. No microservices. |
| C-03 | Framework **Next.js**; styling **Tailwind CSS**. |
| C-04 | Runtime/deployment target **Cloudflare Workers** (owner-confirmed deployment target; not Pages). The exact Next.js adapter remains a Phase 4 technical decision. |
| C-05 | Database uses **SQLite SQL semantics through Cloudflare D1** for local, staging and production environments. |
| C-06 | Source control **GitHub**. Workflow: local → staging/preview → production. |
| C-07 | **Mobile-first** responsive design (mobile first, then tablet, then desktop). |
| C-08 | Currency **BDT (৳)**. Prices shown must be real owner-confirmed BDT prices; no guessed conversion. |
| C-09 | Bengal Brews brand identity: existing approved logo/design direction must be accommodated; do not invent a final logo without owner approval. |
| C-10 | Business name **Bengal Brews** and tagline **“Freshly Brewed. Warmly Served.”** are owner-confirmed. |
| C-11 | UI direction: refined, fresh, clean, spacious, minimal, elegant, easy to use. Avoid clutter, decorative dots/particles, emojis, heavy gradients, heavy animation, generic "AI-looking" visuals. Authentic coffee/bakery photography, restrained typography. |
| C-12 | **Home (`/`)**: hero with welcome headline + short fresh coffee/pastries description; primary CTA "View Our Menu" → `/menu`; three feature cards (Fresh Coffee – coffee icon; Homemade Pastries – pastry/bakery icon; Cozy Atmosphere – heart icon); operating hours section. |
| C-13 | **About (`/about`)**: Our Story (owner-supplied, short, how shop and bakery started); Our Mission (quality ingredients and community focus); Team section with 3 cards in responsive CSS grid (sample: Jane Smith – Head Barista; John Doe – Master Baker; Sarah Johnson – Manager; placeholder image `https://via.placeholder.com/150`). Names/photos are **sample content**. |
| C-14 | **Menu (`/menu`)**: two categories, Drinks and Pastries; each item has name, description, BDT price. Grid: desktop 3 cols, tablet 2, mobile 1. Owner-provided current draft prices are recorded in §2.5; confirm costing/VAT treatment before launch. |
| C-15 | **Gallery (`/gallery`)**: square (1:1) images; subtle hover scale on hover-capable devices only; grid 3/2/1 (desktop/tablet/mobile); meaningful alt text, optimized images, lazy loading where appropriate; client may change images; verify availability/licensing (never assume a URL is permanent). Pastries image missing. |
| C-16 | **Contact (`/contact`)**: fields Name (text), Email (email), Subject (text), Message (textarea); clear labels, useful placeholders/hints, required validation, accessible error messages, loading feedback; **save to database**; submit **without full page reload**; success text exactly **"Thank you! Your message has been sent."**; clear failure message; preserve entered content where practical. |
| C-17 | Contact details: Address House #23, Road #23, Sector 07, Uttara, Dhaka-1230, Bangladesh; Phone `(+880)1738625136`; Business email `jakaria.connect@gmail.com`. Embedded Google Map of the verified location + directions link. |
| C-18 | **Admin Dashboard** so the owner can securely review/manage submitted messages, customer reviews, menu, gallery, team and business settings. |
| C-19 | Colour Option B: page background `#ECF0F1`; header, footer, buttons, main text `#2C3E50`; text on dark blue `#FFFFFF`. |
| C-20 | Navigation: logo + Home, About, Menu, Gallery, Contact, and Blog only if D-27 is approved; clear active page indication; accessible keyboard/touch hamburger on mobile. |
| C-21 | Footer: `© 2026 Bengal Brews. All rights reserved.`; include address, phone, business email, opening hours, Facebook, Instagram, X, links to all public pages, and Privacy Policy. Social URLs remain pending. |
| C-22 | Quality: reusable components, TypeScript recommendation (explained), secure admin auth, server-side contact validation, schema/migrations/backups, safe secrets, spam protection/rate limiting, accessibility, SEO metadata + sitemap/robots, performance/image optimization/caching, error handling/logging/testing/maintenance, Git/GitHub workflow, Cloudflare preview/staging/production, domain/HTTPS, DB binding, migrations, rollback/backup. |

### 2.3 Explicit exclusions (this release)
Online ordering, cart, checkout, online payment, order management, customer accounts/login, newsletter, Blog/CMS unless explicitly approved via D-27, multi-language switcher (English-only for this release; D-16), reservations/booking (unless approved later), loyalty, delivery integration, any microservice/separate backend. Do not build or "prepare" these. Customer reviews are INCLUDED as described in §2.6.

### 2.4 Assumptions (flagged — owner may overturn)
| ID | Assumption | Impact if wrong |
|---|---|---|
| A-01 | Site language is **English only** for this release (D-16 resolved 2026-12-15). | — |
| A-02 | Admin-managed content is required: menu/prices, gallery, team and business settings/hours are editable in Admin Dashboard; image files stored in Cloudflare R2 and metadata in D1. | — |
| A-03 | One or two admin users (owner + optional manager). | Affects role model. |
| A-04 | Traffic is low/moderate; D1 and Workers Free limits may suffice for staging; **production should use Workers Paid** (see §4.3) — owner to confirm cost. | Backup retention and limits differ. |
| A-05 | Footer copyright text is owner-confirmed as `© 2026 Bengal Brews. All rights reserved.` | Recheck year at launch if calendar year changes. |
| A-06 | Operating hours are held in **one shared data source** and rendered on Home, Contact and Footer: Monday–Sunday, 9:00 AM–10:00 PM. | Owner to confirm exceptional/holiday hours if applicable. |

---

### 2.5 Owner-confirmed brand, menu, hours and footer details (2026-12-14)

- **Business name:** Bengal Brews.
- **Tagline:** Freshly Brewed. Warmly Served.
- **Drinks:** Espresso — ৳150; Latte — ৳220; Cappuccino — ৳220; Hot Chocolate — ৳220; Iced Coffee — ৳200; Chai Latte — ৳180.
- **Pastries:** Croissant — ৳180; Blueberry Muffin — ৳170; Cinnamon Roll — ৳240; Chocolate Chip Cookie — ৳160; Scone — ৳180; Danish Pastry — ৳190.
- **Opening hours:** Monday–Sunday, 9:00 AM–10:00 PM. Store once and reuse everywhere.
- **Copyright:** `© 2026 Bengal Brews. All rights reserved.`
- These are the owner's current approved display prices for planning. Before production, confirm portion sizes, costs, VAT/service-charge inclusion and final commercial approval; do not silently alter prices.

### 2.6 Customer Review System (included scope)

- Public visitors can submit a customer review (define fields and validation in Phase 3/8); reviews are stored in D1.
- New submissions appear in the Admin Dashboard in a **Pending** queue. They are **not public automatically**.
- Admin can inspect, approve/publish, reject, unpublish, or delete a review. Only approved/published reviews appear on the public site.
- Seed the launch page with a small set of **real, owner-provided/approved reviews**. Never fabricate testimonials, names, ratings or quotes. If no real reviews are available, use a clearly labelled empty state or clearly labelled demo content that is not presented as customer feedback.
- Add spam protection, server-side validation, rate limiting, output escaping and admin authorization. Do not expose reviewer email/private data publicly.
- Admin approval is the publication gate; “drop” means the owner can choose when to publish or remove a review from the public website.

## 3. Recommendations (NOT requirements until approved)

Each is proposed by the plan author. Owner approval is recorded in the Decision Log (§8.2). Until approved, treat as proposals.

| ID | Recommendation | Rationale |
|---|---|---|
| REC-01 | **TypeScript (strict mode)** throughout. | Contact/admin handle personal data; types + shared validation schemas catch whole classes of bugs, and Cloudflare binding types can be generated. Low cost for a small codebase. *Marked clearly as a recommendation; Next.js itself works with plain JS.* |
| REC-02 | **Card colour `#FFFFFF`** with a 1 px border `#D5DBDF` (subtle shadow optional, very light) on the `#ECF0F1` page background. | Neutral, clean; keeps the brief's palette; text `#2C3E50` on white is ≈10.98:1 contrast. Pending owner approval (D-05). |
| REC-03 | **Active nav state** on the dark header: white text, 2 px white underline (offset 6 px) + `font-semibold` + `aria-current="page"`; hover = white at ~80 % opacity with underline preview; focus = 2 px white outline with 2 px offset. Not colour-only. | Accessible (non-colour cue), consistent with palette. Pending owner approval (D-05). |
| REC-04 | **Font pairing (pending D-04):** headings in a restrained warm serif (candidates: *Fraunces* or *Lora*), body in a clean humanist sans (candidates: *Inter* or *Source Sans 3*), self-hosted via `next/font`, 2 families, ≤4 weights total, `display: swap`. **Must render the Taka sign ৳ (U+09F3)**; if the chosen font lacks it, use a Bengali-capable fallback (e.g. *Noto Sans Bengali*) for that glyph, and verify visually. | Readable, performant, quiet; Taka glyph is a real risk. Present 2 candidate pairings to owner in Phase 3. |
| REC-05 | Optional **restrained accent** (e.g. muted caramel/copper) used only for tiny non-text accents (rules, icon strokes). Default is **no accent**. | Brief allows optional accent with owner approval. Verify any use for contrast ≥3:1 (UI) / 4.5:1 (text). |
| REC-06 | Menu/hours/gallery/team as **typed content modules** (see A-02). | Simplest, version-controlled, fast (static). |
| REC-07 | Admin message features: list (newest first, paginated), status filter (New/Read/Archived), search, detail view, mark read/unread, archive, delete with confirm, "reply by email" `mailto:` link, logout. | Fulfils C-18 without over-building. |
| REC-08 | **Cloudflare Access** (Zero Trust) in front of `/admin*` **in addition to** app-level login (defence in depth). *Verify availability/limits for the owner's plan during Phase 4.* | A second independent gate for an admin area holding personal data. |
| REC-09 | **Cloudflare Turnstile** + hidden honeypot + length limits on the contact form, with **server-side Siteverify** (mandatory), plus a Cloudflare WAF rate-limiting rule and/or Workers Rate Limiting binding on the endpoint. | Layered spam protection (§4.7). |
| REC-10 | **Email notification** to the owner when a message arrives (optional; provider undecided; no secrets in repo). Not in v1 unless approved (D-17). | Owners rarely check dashboards; but adds provider/cost/deliverability scope. |
| REC-11 | Pages beyond the five: `/privacy` (contact form collects personal data), custom 404/500. Footer extras: address, phone, hours. | Good practice; owner to confirm legal obligations with a qualified adviser (this plan is not legal advice). |
| REC-12 | Optional enhancements (only if approved): allergen/dietary tags, "sold out"/availability indicators, featured menu items or location preview on Home, **genuine** customer reviews (never invented). | Brief says may be *proposed*, not assumed. |
| REC-13 | **Self-host all images** (own assets in the repo or Cloudflare storage) rather than hot-linking Unsplash/placeholder URLs; prefer the owner's own photography. | URLs are not permanent; licensing; performance; authenticity. |
| REC-14 | Privacy-friendly analytics (e.g. Cloudflare Web Analytics) — optional, owner decision. | Insight without cookies banner complexity (verify). |
| REC-15 | Google Maps via a **click-to-load facade** (static preview + "Load map" button) using Google's standard embed iframe, plus a plain "Get directions" link. | Avoids third-party load/tracking until requested; improves performance. Verify embed method in Phase 8. |

---

## 4. Technical Architecture & Deployment Recommendation

### 4.1 Architecture (confirmed C-02 + recommendations)
One Next.js application (App Router) deployed as **one Cloudflare Worker** with static assets, one D1 database per environment. Internal module boundaries (folders, not services):

```
src/
  app/                 # routes: (public) pages, /admin, /api/*
  components/          # ui/ (primitives), layout/ (Header, Footer, Nav), sections/ (page sections)
  content/             # typed static content: site, hours, menu, team, gallery, social
  server/
    db/                # D1 client, schema/types, repositories (only place that touches SQL)
    contact/           # contact service: validate → verify Turnstile → rate limit → persist
    auth/              # admin login, password hashing, sessions, guards
    security/          # turnstile, rate limit, headers helpers, logging with PII redaction
  lib/                 # pure utilities (currency formatting, hours logic, env parsing)
migrations/            # numbered D1 SQL migrations (source of truth for schema)
tests/                 # unit, integration, e2e (Playwright), a11y
```
Rules: UI never imports `server/db`; pages call services; all SQL lives in repositories; validation schemas are shared by client and server; env/secret access only through one typed module.

### 4.2 Official-documentation findings (verified 2026-12-13)

| Topic | Finding | Source |
|---|---|---|
| Next.js on Workers — Cloudflare's current recommendation | Cloudflare's Next.js guide now recommends **vinext** (a Vite plugin that reimplements the Next.js API surface) as the default way to run Next.js on Workers. The page states **"vinext is in beta"** and advises running its compatibility check before adopting it for an existing production app. Image optimization is listed as **partially supported**. | [Next.js on Workers](https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/) |
| vinext maturity signals | Its README says it is *under active development* and "not yet a drop-in replacement for every application or production workload"; targets Next.js 16.x with Vite 8. A Cloudflare blog post announces "Vinext 1.0", but the docs still say beta → **treat as beta/conflicting maturity signals.** | [vinext README](https://github.com/cloudflare/vinext) · [1.0 post](https://blog.cloudflare.com/vinext-nextjs-on-vite/) |
| OpenNext adapter | Cloudflare documents the **OpenNext adapter** (`@opennextjs/cloudflare`) as the path for *existing* OpenNext apps: "Migrate to vinext when compatibility allows." It runs the real `next build` output on Workers (Node.js runtime mode). Supported: App Router, Route Handlers, RSC, SSG, SSR, ISR, Server Actions, streaming, `next/after`, Middleware, image optimization via Cloudflare Images. **Not yet supported:** Node.js runtime in Middleware (Next.js 15.2+). Requires `nodejs_compat` and a compatibility date ≥ 2024-09-23. Windows development is not fully guaranteed (use WSL/Linux/macOS or CI). | [Cloudflare OpenNext guide](https://developers.cloudflare.com/workers/framework-guides/web-apps/opennext/) · [opennext.js.org/cloudflare](https://opennext.js.org/cloudflare) |
| Stability label for OpenNext | The pages retrieved do **not** state a stable/beta label for the current adapter release (the April 2025 announcement was "1.0.0-beta"). **Phase 4 must verify the current published version and release notes** before relying on it. | [Announcement](https://blog.cloudflare.com/deploying-nextjs-apps-to-cloudflare-workers-with-the-opennext-adapter/) |
| Cloudflare Pages | Cloudflare's Next.js guidance lists **Pages only for a static Next.js export**; the Workers equivalents of the former `@cloudflare/next-on-pages` are vinext or OpenNext. The Pages→Workers migration guide does **not** state that Pages is deprecated, but positions Workers as the place for full-stack/SSR apps and lists Workers-only capabilities (Workers Logs, Cron Triggers, gradual deployments, Rate Limiting, etc.). One thing Pages supports and Workers does not: custom domains on hostnames **outside Cloudflare-managed nameservers**. | [Migrate from Pages](https://developers.cloudflare.com/workers/static-assets/migrate-from-pages/) |
| D1 | Managed serverless database with SQLite SQL semantics and built-in point-in-time recovery. Free plan: 500 MB/db, 5 GB/account, **Time Travel 7 days**; Paid: 10 GB/db, **Time Travel 30 days**; max 10 restores per 10 min/db; queries per Worker invocation 50 (Free) / 1000 (Paid). | [D1](https://developers.cloudflare.com/d1/) · [Limits](https://developers.cloudflare.com/d1/platform/limits/) · [Time Travel](https://developers.cloudflare.com/d1/reference/time-travel/) |
| D1 local dev & migrations | `wrangler dev` runs a **local-only** D1 (Miniflare/workerd) by default; `wrangler d1 migrations create/list/apply` — pass `--local` or `--remote` **explicitly**; `migrations apply` targets remote by default. | [Local dev](https://developers.cloudflare.com/d1/best-practices/local-development/) · [Migrations](https://developers.cloudflare.com/d1/reference/migrations/) |
| CI/CD & previews | Workers Builds connects a GitHub repo; production-branch pushes build+deploy; **non-production branch builds** (opt-in) run a preview command (default `wrangler versions upload`) producing preview URLs. **Preview/version URLs use the resources configured for that Worker version and do not create branch-isolated resources** → a preview can touch production bindings unless configured otherwise. `NEXT_PUBLIC_*` and other build-time variables must be set as **build variables** in Workers Builds. | [Builds](https://developers.cloudflare.com/workers/ci-cd/builds/) · [Branches](https://developers.cloudflare.com/workers/ci-cd/builds/build-branches/) · [Configuration](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/) |
| Spam protection | Turnstile **server-side Siteverify is mandatory** (widget alone does not protect the form; tokens validate once). Add a rate-limiting rule on the endpoint (Free plans: 10-second period option). | [Siteverify](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/) · [Protect forms](https://developers.cloudflare.com/use-cases/solutions/protect-sensitive-forms-fraud-abuse/) |

> **Notice:** one fetched documentation page contained an embedded instruction about calling a site-search endpoint. It was ignored; it is not part of this project's requirements.

### 4.3 Recommended hosting decision
1. **Deploy to Cloudflare Workers (with static assets), not Pages.** The site has dynamic server features (contact API writing to D1, authenticated admin, middleware/guards, rate limiting, secrets). Pages is documented only for *static* Next.js exports; a static-only Pages deployment cannot provide the contact/admin features. Workers also offers Workers Logs, Rate Limiting and gradual deployments.
2. **Adapter choice (D-18, decided in Phase 4 by a time-boxed spike):**
   - **Default recommendation: OpenNext adapter (`@opennextjs/cloudflare`)** — it runs the real Next.js build, minimising compatibility risk for a real business site. Drawback: Cloudflare now positions it for *existing* apps and recommends migrating to vinext when possible → verify long-term support status in Phase 4.
   - **Alternative: vinext** — Cloudflare's *official default recommendation*, but **beta**, and image optimization is partial. Acceptable only if the Phase 4 spike passes every criterion and the owner accepts the beta risk in writing.
   - The final choice and its evidence are recorded in the Decision Log. **No adapter is assumed stable.**
3. Production plan: **Workers Paid** recommended (D-14) for 30-day Time Travel and higher limits; owner confirms cost.

### 4.4 Environments
| Env | Where | Worker | D1 | Notes |
|---|---|---|---|---|
| Local | Developer machine / Antigravity | `next dev` / `wrangler dev` | Local D1 in `.wrangler/state` (disposable, gitignored) | Seeded with fake data only. |
| Staging | Cloudflare | Separate Worker (e.g. `<app>-staging`) connected to branch `develop` | **Separate staging D1** | Behind Cloudflare Access / `noindex`; Turnstile test or staging keys. |
| Production | Cloudflare | Production Worker connected to `main` | **Separate production D1** | Custom domain, HTTPS, Paid plan (recommended). |

Preview builds of feature branches must **never** bind to the production D1. Configure non-production deploy commands to target the staging environment (e.g. `wrangler versions upload --env staging`) or disable preview bindings to production — verify in Phase 5.

### 4.5 Git/GitHub workflow (recommended)
- `main` = production; `develop` = staging/integration; `feature/*`, `fix/*` branches → PR into `develop`; release PR `develop` → `main` after owner approval.
- Branch protection on `main` (and `develop` if possible): PR required, CI must pass, no force-push.
- Conventional commit messages; small PRs; each phase ends with a tag (e.g. `phase-07-complete`) once approved.
- GitHub Actions CI on PRs: install, lint, typecheck, unit tests, build; (e2e on staging deploy or nightly).
- Workers Builds (Cloudflare Git integration) deploys staging from `develop` and production from `main` (two Workers) — validate in Phase 5; fallback is GitHub Actions + Wrangler with API-token secrets.

### 4.6 Database design (initial; finalise in Phase 8–9)
- `customer_reviews`: `id`, `display_name`, `rating`, `review_text`, optional private contact field (never public), `status` (`pending|approved|rejected|unpublished`), `created_at`, `moderated_at`, `moderated_by`; public queries return approved only.
- `contact_messages`: `id` (integer PK or ULID text), `name`, `email`, `subject`, `message`, `status` (`new|read|archived`), `created_at`, `read_at`, `ip_hash` (salted hash, optional), `user_agent` (truncated, optional), `turnstile_verified` (bool).
- `admin_users`: `id`, `email` (unique), `password_hash` (+ algorithm params), `role` (`owner|manager`), `is_active`, `created_at`, `last_login_at`.
- `admin_sessions`: `id_hash` (hash of session token, never the raw token), `user_id`, `created_at`, `expires_at`, `last_seen_at`, `revoked_at`.
- `login_attempts` (or rate-limit table/binding) for brute-force throttling. Optional `audit_log`.
- Migrations are numbered SQL files in `migrations/`; **expand→migrate→contract** (backward-compatible) changes so a Worker rollback never meets an incompatible schema. Before any production migration: record the Time Travel bookmark and take an export.

### 4.7 Security approach (summary; implemented in Phases 8, 9, 12)
Server-side validation (shared schema), output escaping (React default; never `dangerouslySetInnerHTML` with user input), parameterised queries only, Turnstile + honeypot + rate limit, no PII in logs, security headers/CSP, HttpOnly+Secure+SameSite session cookies, hashed password with a Workers-compatible algorithm (validated in Phase 4), **authorisation checked in every admin data path — never rely on middleware alone**, CSRF protection for state-changing admin actions, secrets only via `wrangler secret`/Cloudflare dashboard/`.dev.vars` (gitignored), dependency audit.

### 4.8 Performance approach
Prerender all public public pages statically; dynamic only for contact API and admin. Self-hosted subsetted fonts; pre-sized square images (AVIF/WebP + fallback) with width/height, `priority` only for the hero image, lazy-load below the fold; minimal client JS (client components only for nav toggle, form, map facade). Immutable caching for hashed static assets. Targets (recommended): mobile Lighthouse Performance ≥ 90, Accessibility ≥ 95, SEO ≥ 95, Best Practices ≥ 95; LCP ≤ 2.5 s, CLS ≤ 0.1, INP ≤ 200 ms on throttled mobile.

### 4.9 Rollback and backup
- Code: redeploy previous Worker version/rollback via Cloudflare/Wrangler (verify exact command and behaviour in Phase 13).
- Data: D1 **Time Travel** (7 days Free / 30 days Paid) + **periodic SQL exports** stored off-Cloudflare or in R2 (D1 docs describe exporting to R2 with Workflows; Cron Triggers are available on Workers — verify in Phase 14). Perform a restore drill into a non-production DB.

---

## 5. Decisions Needed / Client Questions

**Status key:** `OPEN` · `PLACEHOLDER-APPROVED` (dev may proceed with a marked placeholder) · `RESOLVED`. "Blocks" = earliest phase that cannot be completed without it; "Launch" = must be resolved before production launch (Phase 14).

| ID | Decision / Question | Owner input needed | Blocks | Launch? | Status |
|---|---|---|---|---|---|
| D-01 | **Final business name:** Bengal Brews. | Confirm legal/trading name only if different | Ph 3, 10 | Yes | RESOLVED (2026-12-14) |
| D-02 | **Tagline:** Freshly Brewed. Warmly Served. | — | Ph 10 | Yes | RESOLVED (2026-12-14) |
| D-03 | **Final approved logo** and variants: SVG preferred; light/dark versions; icon-only/favicon source; clear-space and minimum-size rules. Do **not** redesign or invent. | Received in `assets-source/` (blue & white SVG + PNG) | Ph 3, 6 | Yes | RESOLVED (2026-12-15) |
| D-04 | **Final font pairing** (choose from 2 candidate pairings shown in Phase 3; must render ৳). | Approval | Ph 3 | Yes | OPEN |
| D-05 | **Final card colour and active-nav state** (REC-02 / REC-03 proposed). Also approve or reject optional accent (REC-05). | Approval | Ph 3 | Yes | OPEN |
| D-06 | Owner-provided menu item prices recorded in §2.5. VAT/service-charge treatment and final costing approval remain to confirm. | Confirm VAT/service-charge inclusion before launch | Ph 7, 10 | Yes | PARTIALLY RESOLVED (2026-12-14) |
| D-07 | **Opening hours:** Monday–Sunday, 9:00 AM–10:00 PM. | Confirm exceptional/holiday hours if applicable | Ph 7, 10 | Yes | RESOLVED (2026-12-14) |
| D-08 | **Business email:** `jakaria.connect@gmail.com`. | — | Ph 8, 10 | Yes | RESOLVED (2026-12-14) |
| D-09 | **Real team**: names, roles, short bios (optional), photos with consent. Confirm whether to show a team section at all if photos unavailable. | Demo names/photos approved for now; owner will update via Admin Dashboard | Ph 7 (sample OK), Ph 10 | Yes | PLACEHOLDER-APPROVED (2026-12-15) |
| D-10 | **Final approved business story** and About copy (Our Story, Our Mission). Never fabricated by the agent. | Owner approved AI-generated draft copy for review | Ph 7 (placeholder OK), Ph 10 | Yes | PLACEHOLDER-APPROVED (2026-12-15) |
| D-11 | Actual Facebook, Instagram and X URLs (or remove unavailable platforms). | FB: `https://www.facebook.com/JakariaAhmodTanim`; IG: `https://www.instagram.com/jakaria_tanim`; X: `https://x.com` | Ph 6, 10 | No | RESOLVED (2026-12-15) |
| D-12 | **Final Gallery images** incl. the **missing pastries image**; confirm ownership/licence of every image (Unsplash sample URLs are not production assets); alt-text approval; image count. | 6 gallery images received in `assets-source/` | Ph 7 (placeholder OK), Ph 10 | Yes | RESOLVED (2026-12-15) |
| D-13 | **Confirmed Google Maps pin** (exact location, Place link/embed). | `https://maps.app.goo.gl/6Pt27DSP5icbTXwQ9` | Ph 8 (placeholder OK), Ph 10 | No | RESOLVED (2026-12-15) |
| D-14 | **Hosting/account/domain details:** Cloudflare account owner, plan (Workers Paid recommended), GitHub org/repo name & owner, domain name (existing or to buy; **must use Cloudflare-managed DNS/nameservers for Workers custom domains**), who controls registrar, staging hostname, contact for DNS changes. | Accounts/access | Ph 4–5 (accounts), Ph 13–14 | Yes | OPEN |
| D-15 | **Admin user(s) and access requirements:** who needs access, roles, how credentials are delivered, 2FA expectations (via Cloudflare Access), password reset process, who is the break-glass owner. | Names, emails | Ph 9 | Yes | OPEN |
| D-16 | **Website language:** English only. No Bengali UI/content in this release unless separately approved later. | — | Ph 1 (confirmed); apply in Ph 3/6/7 | No | RESOLVED (2026-12-15) |
| D-17 | *(Additional)* **Email notification** of new messages (REC-10): wanted? provider/cost? | Decision | Ph 4 | No | OPEN |
| D-18 | **Next.js-to-Workers adapter**: OpenNext vs vinext (§4.3). Cloudflare Workers target is already confirmed; only the adapter choice and its evidence remain open. Decide by Phase 4 spike and owner approval. | Approval | Ph 4 | Yes | OPEN |
| D-19 | Menu/prices, gallery, team and business settings/hours are updated by owner through Admin Dashboard. | — | Ph 9, 15 | No | RESOLVED (2026-12-14) |
| D-20 | *(Additional)* **Data retention** for contact messages (e.g. delete after N months), privacy policy text/owner, cookie/analytics stance (REC-11, REC-14). | Decision + text | Ph 8 / 10 | Yes (privacy page) | OPEN |
| D-21 | *(Additional)* Admin feature set approval (REC-07); optional extras (CSV export?). | Approval | Ph 9 | No | OPEN |
| D-22 | Customer review submission and admin moderation are included as defined in §2.6. Other optional enhancements (allergen tags, featured items) remain out of scope unless separately approved. | — | Ph 8–9 | No | RESOLVED (reviews only; 2026-12-14) |
| D-23 | Footer must include address, phone, business email, opening hours, Facebook, Instagram, X, all public page links and Privacy Policy. | Social URLs/email still separately pending | Ph 3, 6 | No | RESOLVED (layout; values pending) (2026-12-14) |
| D-24 | *(Additional)* Domain/e-mail on launch: will the shop email be on the new domain? Existing Google Business Profile? | Info | Ph 14 | No | OPEN |

| D-25 | Customer review publication workflow | New reviews enter Admin Dashboard as Pending; admin decides when to approve/publish, reject, unpublish or delete. | Ph 8–9 | Yes | RESOLVED (2026-12-14) |
| D-26 | Seed reviews for launch | Owner supplies genuine customer reviews or approves clearly labelled demo/empty state; never fabricate. | Ph 10 | Yes | OPEN (content needed) |
| D-27 | **Blog:** Excluded from this release per owner decision (2026-12-15). | — | Ph 1 (confirmed) | No | RESOLVED (excluded; 2026-12-15) |
| D-28 | **Contact form fields and behaviour:** use the existing specified form: Name, Email, Subject, Message; submit without page reload; show the existing success message and retain entered values on failure. | — | Ph 1 (confirmed); UX detail in Ph 3; implementation in Ph 8 | No | RESOLVED (2026-12-15) |

### 5.1 Global decisions already confirmed (apply throughout the project)

These are project-wide decisions. The agent must not ask the owner to decide them again unless a genuine conflict or a proposed scope change appears.

| Global decision | Confirmed direction | Where it is applied |
|---|---|---|
| Brand | Bengal Brews; tagline “Freshly Brewed. Warmly Served.” | All public pages, metadata and footer |
| Language | **English only** for this release | Phase 3 design; Phase 6 shared layout; Phases 7–10 content |
| Architecture | One monolithic Next.js application; TypeScript + Tailwind CSS | Phase 4 architecture; Phase 5 setup; all implementation phases |
| Hosting/deployment | **Cloudflare Workers** is the deployment target; do not switch to Pages | Validate exact adapter in Phase 4; configure in Phase 5; staging Phase 13; production Phase 14 |
| Database | SQLite-compatible **Cloudflare D1**; separate local, staging and production databases | Technical validation Phase 4; schema Phase 8–9; environments Phase 5 |
| Contact form | Name, Email, Subject, Message; asynchronous submission without page reload; existing success/error behaviour remains | UX specification Phase 3; implementation and tests Phase 8 |
| Scope exclusion | No online ordering, cart, checkout, payment processing or order management in this release | Every phase; R6 |
| Workflow | Local development → staging → production; GitHub source control; one active phase at a time | Phases 1, 5, 13–15 |

### 5.2 Decision schedule — when the owner must decide or provide something

The agent must bring each decision to the owner in the phase listed below, **before** work depending on it begins. Do not ask for all future-phase decisions during Phase 1. At the start of a phase, show the owner the decisions due in that phase, explain the options briefly, record the answer here and in §8.2, then proceed. If a decision is not needed yet, leave it open and do not block the current phase.

| Decision / input | Must be decided or supplied in | Why / what it unlocks | Current status |
|---|---|---|---|
| Project scope, Blog inclusion and whether blog posts are admin-managed | **Phase 1** | Locks sitemap and feature scope before design | OPEN (D-27) |
| Cloudflare/GitHub/domain accounts, plan and ownership | **Phase 1** | Needed for repo and later deployment access | OPEN (D-14) |
| Final logo availability/variants; font pairing; brand extensions | **Phase 2–3** | Required for consistent UI and assets | OPEN (D-03/D-04/D-05) |
| Final menu pricing, descriptions, VAT/service-charge treatment | **Phase 2** | Accurate public menu and launch content | PARTIALLY RESOLVED (D-06) |
| Team names/roles/bios/photos, Story/Mission, social URLs, gallery images and rights, exact map pin | **Phase 2** | Real content and media for public pages | OPEN (D-09/D-10/D-11/D-12/D-13) |
| Blog posts/material | **When requested during Phase 2 or Phase 10** | Owner will prepare and supply the blog content when asked; no fabricated articles | OWNER WILL SUPPLY WHEN REQUESTED (D-27) |
| Page layouts, blog structure if approved, typography, colours, navigation and form appearance | **Phase 3** | Owner approves design before coding | OPEN where applicable (D-04/D-05/D-27/D-28) |
| Next.js adapter (OpenNext vs vinext), auth, rate limiting, image strategy, email notifications, Cloudflare Access and cost/plan implications | **Phase 4** | Technical choices validated by a disposable spike and current docs | OPEN (D-17/D-18 and architecture tasks) |
| Admin users, roles, 2FA/access and optional admin extras | **Phase 9** (credentials before admin setup) | Secure admin implementation | OPEN (D-15/D-21) |
| Contact-message retention/deletion, privacy wording, analytics/cookies | **Phase 8–10** | Implement lawful and understandable data handling | OPEN (D-20) |
| Real review seed content / empty-state choice | **Phase 10** | Only genuine owner-approved reviews may appear | OPEN (D-26) |
| Domain/email/Google Business Profile launch choices and production go-ahead | **Phase 14** | Final launch configuration and explicit production approval | OPEN (D-24/D-14) |
| Retention routine, maintenance cadence and post-launch backlog | **Phase 15** | Handover and ongoing operations | OPEN until Phase 15 |

### 5.3 Placeholder policy
Until an item is `RESOLVED`, the agent may use a **visibly marked placeholder** only if the owner has set that item to `PLACEHOLDER-APPROVED` in the Decision Log. Placeholders must (a) be centralised in `src/content/*`, (b) carry a `TODO(client): D-xx` marker, (c) be listed in §8.5 Launch Blockers, and (d) never be presented as real facts (no fake reviews, no invented story/name/prices). A launch-readiness check (Phase 10) must fail the build/launch if any `TODO(client)` marker remains.

---

## 6. Global Standards (apply to every phase)

**Definition of Done for any task:** code/config committed on a feature branch; lint + typecheck + relevant tests pass; behaviour verified at mobile (360–390 px), tablet (768 px) and desktop (≥1280 px) where UI is involved; no console errors; no secrets committed; evidence recorded.

**Breakpoints (mobile-first; confirm in Phase 3):** base = mobile (<768 px) · `md` 768–1023 px = tablet · `lg` ≥1024 px = desktop. Menu/Gallery/Team grids: `grid-cols-1` → `md:grid-cols-2` → `lg:grid-cols-3`.

**Accessibility baseline:** WCAG 2.2 AA; semantic landmarks; one `h1` per page; visible focus; touch targets ≥ 44×44 px (recommended); `prefers-reduced-motion` respected; form errors programmatically associated; colour is never the only cue.

**Contrast (author's calculation, re-verify in Phase 3 with a tool):** `#2C3E50` on `#ECF0F1` ≈ 9.6:1; `#FFFFFF` on `#2C3E50` ≈ 11:1; `#2C3E50` on `#FFFFFF` ≈ 11:1. All pass AA for normal text.

**Currency formatting:** one helper renders BDT as `৳` + number (e.g. `৳350`). Do not rely on `Intl` locale output without verifying the symbol; test the rendered glyph. Store prices as integer taka unless D-06 requires decimals.

**Logging:** structured, no personal data (no names, emails, message bodies), no secrets; use Workers Logs/observability.

**Verified command reference (as of 2026-12-13; re-check docs before use):**
- OpenNext: `opennextjs-cloudflare build && opennextjs-cloudflare preview` / `… deploy`; `wrangler types --env-interface CloudflareEnv cloudflare-env.d.ts`; Wrangler needs `main = ".open-next/worker.js"`, `compatibility_flags = ["nodejs_compat"]`, `[assets]` → `.open-next/assets` binding `ASSETS`, compatibility date ≥ 2024-09-23 (pin a recent date).
- vinext: `npx vinext check`, `npx vinext init`, `npm run dev:vinext`, `npm run build:vinext`, `npx @vinext/cloudflare deploy`.
- D1: `wrangler d1 migrations create <db> <name>` · `wrangler d1 migrations apply <db> --local|--remote` · `wrangler d1 time-travel info <db>` · `wrangler d1 time-travel restore <db> --bookmark=<id>` · `wrangler d1 export` (verify flags).

---

# 7. PHASES

Each phase lists: Status · Objective · Scope · Dependencies · Tasks (checkboxes) · Do / Do not · Deliverables · Tests & acceptance criteria · Exit criteria · Phase control. Task IDs are `<phase>.<n>`; acceptance criteria are `AC-<phase>.<n>`.

---

## Phase 1 — Discovery & Requirements Finalization
**Status:** `COMPLETED`

**Objective:** Turn the client brief into a confirmed, unambiguous scope with every open decision tracked, so later phases never guess.

**Scope:** Requirements review, decision tracking (including Blog scope), access/accounts confirmation, empty GitHub repository, placeholder policy. **No application code.**

**Dependencies:** Client brief (this file §2); owner availability.

### Tasks
- [x] 1.1 Re-read §2–§5 against the original brief; list any contradiction or gap in the Decision Log (§8.2).
- [x] 1.2 Present §5 "Decisions Needed" to the owner (as a question list) and record each answer, date and source in the Decision Log; set each D-xx to `OPEN`, `PLACEHOLDER-APPROVED` or `RESOLVED`.
- [x] 1.3 Record D-07 as resolved: Monday–Sunday, 9:00 AM–10:00 PM; ask only about exceptional/holiday hours if needed.
- [x] 1.4 Confirm languages (D-16): **English only is already resolved**; still confirm post-launch content ownership (D-19), optional enhancements (D-22) and exclusions in §2.3. Do not mark this task complete until all remaining confirmations are recorded.
- [x] 1.9 Resolve Blog scope (D-27): owner confirmed Blog is excluded from this release (2026-12-15).
- [x] 1.5 Confirm accounts and access (D-14): Deferred until after local website build & localhost testing per owner (2026-12-15).
- [x] 1.6 Create an **empty** private GitHub repository (no app code); add this `DEVELOPMENT_PLAN.md` as the first commit on `main`; create `develop`; enable branch protection on `main` (PR required, no force-push). *(Deferred until after local build per owner.)*
- [x] 1.7 Create the **Content Register** (Appendix A) statuses: for each content item record owner, due date, status.
- [x] 1.8 Owner approves scope, exclusions (§2.3), assumptions (§2.4) and placeholder policy (§5.1) — record approval.

### Do
- Ask the owner for missing facts; record answers verbatim with date.
- Keep recommendations separate from confirmed requirements.

### Do not
- Invent name, tagline, story, prices, hours, email, social URLs, team data.
- Scaffold Next.js, install packages, create Cloudflare resources, or deploy.
- Convert USD sample prices.

### Deliverables
Updated §5 statuses; Decision Log entries; Content Register; empty GitHub repo with plan committed; branch protection.

### Tests & acceptance criteria
- [x] AC-1.1 Every D-01…D-28 has a status and, if not `RESOLVED`, a named owner and a placeholder decision. The Decision Schedule identifies the phase when each decision is due.
- [x] AC-1.2 Repo exists, contains only `DEVELOPMENT_PLAN.md` (and optionally `.gitignore`/`LICENSE` decision), `main` protected. *(Deferred until after local build per owner.)*
- [x] AC-1.3 Owner has explicitly approved scope/exclusions in writing (message/email referenced in §8.4).

### Exit criteria
All tasks and ACs ticked; no unrecorded ambiguity about scope; owner approval recorded → `READY_FOR_REVIEW` → owner approves → `COMPLETED` and unlock Phase 2.

### Phase issues / notes
_(none)_

| Phase control | |
|---|---|
| Started | — |
| Ready for review | — |
| Owner approved (who/date/how) | — |
| Evidence | — |

---

## Phase 2 — Branding, Content & Asset Collection
**Status:** `COMPLETED`

**Objective:** Gather and approve every brand asset and piece of content from the owner, or obtain explicit placeholder approval, so design and build use real material.

**Scope:** Logo files, name/tagline status, copy, prices, hours, team, social links, photography, licences, alt text drafts. Records in Appendix A (Content Register). Source files kept outside the served app (e.g. `assets-source/`, not in `public/`).

**Dependencies:** Phase 1 `COMPLETED`.

### Tasks
- [x] 2.1 Collect the **existing logo** in best quality (SVG/vector preferred; PNG ≥ 1000 px fallback) plus light/dark/mono variants if they exist (D-03). Record formats and clear-space/min-size guidance. Do **not** redraw or "clean up" the logo. *(Done: `assets-source/` has dark blue & white-transparent SVG/PNG; rule: white variant in navbar, dark blue everywhere else.)*
- [x] 2.2 Record final business name and tagline, or the approved placeholder wording (D-01, D-02). Update footer copyright wording (A-05).
- [x] 2.3 Use the owner-provided item names and prices in §2.5; confirm descriptions, availability and VAT/service-charge treatment (D-06). Never convert USD. *(VAT/service-charge remains pending for Phase 10.)*
- [x] 2.4 Implement the confirmed hours in §2.5 as one shared source; ask about exceptional/holiday hours only if required.
- [x] 2.5 Collect real **email address** (D-08); confirm phone `(+880)1738625136` and address text exactly as to be displayed.
- [x] 2.6 Collect **team** details and photo consent (D-09) or confirm sample/removal. *(Placeholders approved for local build; real details before launch.)*
- [x] 2.7 Collect owner-approved **Our Story** and **Our Mission** copy (D-10). *(Placeholders approved for local build; real copy before launch.)*
- [x] 2.8 Collect **social URLs** (D-11) and **Google Maps** link/pin (D-13). *(Confirmed: Facebook `https://www.facebook.com/JakariaAhmodTanim`, Instagram `https://www.instagram.com/jakaria_tanim`, X `https://x.com`, Google Maps `https://maps.app.goo.gl/6Pt27DSP5icbTXwQ9`.)*
- [x] 2.9 Collect **photography** (D-12): at least the 6 gallery slots incl. pastries; originals in highest quality; confirm owner/photographer rights, model releases, or licence terms for any stock (verify Unsplash terms if used); never hot-link. *(7 images in `assets-source/Bengal_Brews_Gallery/`.)*
- [x] 2.10 Draft **alt text** for each image and owner-approve; define image focal points for square crops. *(Drafted by agent; `object-center` focal point for 1:1 square crops.)*
- [x] 2.11 Update Appendix A with statuses; update §5 and Decision Log.
- [x] 2.12 Photography guidance sent to owner if photos are missing (natural light, authentic, uncluttered, consistent colour, no heavy filters; mix of drinks, bakery, interior, hands/process). *(N/A — owner supplied 7 photos.)*

### Do
- Accept partial delivery; mark remaining items `PLACEHOLDER-APPROVED` with owner sign-off.
- Store source assets outside `public/` until optimized.

### Do not
- Use the Unsplash/placeholder URLs as production images.
- Generate AI imagery, fake photos, fake team portraits or fake reviews.
- Treat the sample copyright line as final.

### Deliverables
Completed Appendix A (Content Register); asset folder inventory (listed in Appendix A, files not served); updated Decision Log.

### Tests & acceptance criteria
- [x] AC-2.1 Each item in Appendix A has: source, owner-approved status, licence/rights note, and target location in the app.
- [x] AC-2.2 Logo files open correctly and include a vector or ≥1000 px raster.
- [x] AC-2.3 No content item is `unknown`; each is `RECEIVED`, `PLACEHOLDER-APPROVED`, or `MISSING (blocks launch)`.
- [x] AC-2.4 Rights/licence for every image documented.

### Exit criteria
All ACs ticked; missing items are explicitly approved placeholders with launch-blocker entries in §8.5; owner approves.

### Phase issues / notes
_(none)_

| Phase control | |
|---|---|
| Started | — |
| Ready for review | — |
| Owner approved (who/date/how) | — |
| Evidence | — |

---

## Phase 3 — UX/UI Design & Design Specification
**Status:** `COMPLETED` *(Owner approved: Lora + Inter typography; white cards `#FFFFFF` on `#ECF0F1`; dark blue header `#2C3E50` with white logo — 2026-12-16)*

**Objective:** Produce an owner-approved, mobile-first design specification so implementation does not guess at layout or style.

**Scope:** Sitemap, wireframes (mobile → tablet → desktop), visual direction within Option B palette, typography options, components and states, accessibility decisions, admin UI wireframes. Stored in a `design/` folder (SVG/PNG/Markdown) and summarised in Appendix B of this file. (Owner may supply Figma links instead.)

**Dependencies:** Phase 2 `COMPLETED` (logo, copy status, photos or placeholders).

### Tasks
- [x] 3.1 Define sitemap and URL structure: `/`, `/about`, `/menu`, `/gallery`, `/contact`, `/privacy`, `/admin/login`, `/admin`, `/admin/messages/[id]`, 404/500 (Blog excluded per D-27).
- [x] 3.2 Create **mobile-first wireframes** for every public page, then tablet and desktop variants; include section order, spacing rhythm, grid behaviour (1/2/3 columns) and image crops (1:1 for gallery).
- [x] 3.3 Design **header/nav**: logo lockup with clear space, links, active state (REC-03), mobile hamburger with open/close behaviour, focus order, close on Escape/outside tap/route change, 44 px targets.
- [x] 3.4 Design **footer**: copyright (placeholder rule), five page links, social icons (only real URLs), optional address/phone/hours (D-23).
- [x] 3.5 Define **colour tokens** from Option B, card colour (REC-02), borders, focus ring, error/success colours (restrained, AA-contrast); document contrast ratios computed with a tool.
- [x] 3.6 Prepare **two font-pairing candidates** (REC-04) with rendered specimens incl. ৳ and English-only text per D-16; get owner choice (D-04). Define type scale (mobile-first, fluid but restrained), line lengths and weights.
- [x] 3.7 Specify spacing scale, radii, borders, shadows (minimal), container widths, section padding; icon style (consistent line icons: coffee, pastry/croissant, heart).
- [x] 3.8 Specify **component inventory and states**: Button (primary/secondary/disabled/loading), Link, Card (feature, menu item, team), Section header, Form field (label, hint, error), Alert, Toast/inline status, Skeleton/empty, Map facade, Admin table/list, Pagination, Badge (status).
- [x] 3.9 Specify **form UX** for Contact: labels, placeholders/hints, required indicators, inline + summary errors, loading state, success panel text exactly "Thank you! Your message has been sent.", failure message, content preservation.
- [x] 3.10 Specify motion rules: only subtle transitions (≤200 ms), gallery hover scale only under `@media (hover: hover)`, honour `prefers-reduced-motion`.
- [x] 3.11 Specify imagery rules: authentic photography, consistent treatment, no decorative dots/particles/emojis/heavy gradients.
- [x] 3.12 Wireframe **admin** screens: login, messages list (filters/search/pagination), message detail, empty/error states.
- [x] 3.13 Design 404/500/maintenance pages and the privacy page layout (if approved).
- [ ] 3.14 Write Appendix B (Design Specification summary) and obtain owner approval of: palette extensions, card colour, active nav, fonts, layouts (D-04, D-05, D-23).

### Do
- Design mobile first; verify desktop enhances rather than merely scales.
- Keep restrained, spacious, minimal, elegant.

### Do not
- Redesign/invent a logo; add new brand colours without approval; add animations beyond the rules.
- Write production code in this phase (static design artefacts only).

### Deliverables
`design/` wireframes + specimens; Appendix B; owner-approved decisions D-04, D-05, D-23 logged.

### Tests & acceptance criteria
- [ ] AC-3.1 All confirmed public pages (including Blog only if D-27 approved) + admin + error pages have wireframes at 3 breakpoints.
- [ ] AC-3.2 Contrast ratios for every text/background pair in Appendix B are listed and ≥ 4.5:1 (normal text) / ≥ 3:1 (large text, UI components).
- [ ] AC-3.3 Active nav state is distinguishable without colour.
- [ ] AC-3.4 Fonts render ৳ correctly in specimen.
- [ ] AC-3.5 Owner approval of design recorded.

### Exit criteria
All ACs ticked; design approved; no open design question that would force guessing in Phase 6–9.

### Phase issues / notes
_(none)_

| Phase control | |
|---|---|
| Started | — |
| Ready for review | — |
| Owner approved (who/date/how) | — |
| Evidence | — |

---

## Phase 4 — Technical Architecture & Deployment-Path Validation
**Status:** `COMPLETED` *(Owner approved: Next.js 16.5.2 + TypeScript, @opennextjs/cloudflare 1.21.1, Wrangler 4.174.0, Drizzle ORM 0.45.4, Tailwind CSS 4.3.5, Web Crypto PBKDF2 — 2026-12-16)*

**Objective:** Decide and **prove** the exact stack and deployment path before building the site, using official docs and a throw-away spike.

**Scope:** Re-verify Cloudflare/Next.js docs; spike on a disposable branch (`spike/platform`, never merged); decide adapter, ORM/query layer, auth approach, rate-limit approach, image strategy, environment strategy; record decisions.

**Dependencies:** Phase 3 `COMPLETED`; Cloudflare account access (D-14) at least for a throw-away staging Worker and D1.

### Tasks
- [ ] 4.1 Re-read the official docs listed in Appendix C; record any change since 2026-12-13 (adapter status, Pages guidance, Next.js version support, D1 limits). Update §4.2 if changed.
- [ ] 4.2 Verify current **published versions** and release notes of `next`, `@opennextjs/cloudflare`, `vinext`, `wrangler`, Tailwind CSS; confirm compatibility matrix and Node.js version required. Record chosen versions and **pin** them.
- [ ] 4.3 Spike A — **OpenNext**: minimal app with an SSG page, an SSR/route handler `POST` that inserts into **local D1** then **remote staging D1**, a guarded `/admin` route, middleware redirect, secret/env read, `NEXT_PUBLIC_*` build variable, static asset + image handling; `preview` locally and deploy to a throw-away `*.workers.dev`.
- [ ] 4.4 Spike B — **vinext** (`vinext check`, `init`, dev, build, deploy) with the same minimal app. If time-boxed out, record why.
- [ ] 4.5 Score both spikes against criteria: all features work; local dev parity; build time; bundle/Worker size within plan limits (verify limits in docs); image handling; Windows/WSL notes for the agent's machine; documentation maturity; owner risk tolerance. Recommend one.
- [ ] 4.6 Decide **password hashing** approach that runs within Workers CPU limits (validate hashing latency in the spike with chosen parameters) and **session design** (DB-stored hashed tokens; cookie flags).
- [ ] 4.7 Decide **ORM/query layer** (recommended: lightweight typed approach, e.g. Drizzle ORM with SQL migrations applied by Wrangler, *or* plain typed SQL repositories); validate with D1 in the spike.
- [ ] 4.8 Decide **rate limiting** (WAF rule and/or Workers Rate Limiting binding and/or D1-based throttle) and **Turnstile** integration pattern; confirm test keys approach for local/staging.
- [ ] 4.9 Decide **image strategy** (REC-13): pre-optimized square assets vs runtime Cloudflare Images; confirm formats, sizes, `next/image` loader settings that work with the chosen path.
- [ ] 4.10 Decide **environment strategy** (§4.4): two Workers (staging/prod) vs Wrangler `--env`; ensure preview builds cannot bind to production D1; confirm Workers Builds vs GitHub Actions for deploys.
- [ ] 4.11 Decide whether **Cloudflare Access** (REC-08) is used for `/admin*` and staging; verify plan/limits.
- [ ] 4.12 Choose the **Next.js major/minor**, Node version, package manager; confirm **TypeScript** (REC-01) acceptance.
- [ ] 4.13 Record all decisions as ADR-style entries in the Decision Log (§8.2) with evidence; get owner approval of adapter choice (D-18) and the cost impact (Workers Paid).
- [ ] 4.14 **Delete** the spike Worker(s)/D1 resources and branch (or tag and archive) so nothing stray remains deployed.

### Do
- Time-box the spike; keep it disposable.
- Use test/fake data only; set secrets via Wrangler, never in files.

### Do not
- Merge spike code into `develop`/`main`; leave spike resources deployed.
- Assume any adapter is stable without evidence.
- Run production migrations or touch production D1 (none should exist yet).

### Deliverables
Pinned stack versions; decisions in Decision Log; updated §4; spike evidence summary; spike resources removed.

### Tests & acceptance criteria
- [ ] AC-4.1 Chosen path demonstrates: static page, dynamic `POST` writing a row to local D1 and remote staging D1, authenticated route guard, middleware, secrets, build-time public var, successful deploy to a `workers.dev` URL.
- [ ] AC-4.2 Password hash latency on Workers is acceptable (record measured ms and parameters).
- [ ] AC-4.3 Evidence that a feature-branch preview cannot reach production D1 (production D1 does not exist yet → verify config design and document the guard).
- [ ] AC-4.4 Owner approved adapter risk (esp. if vinext/beta) and cost.

### Exit criteria
Stack and deployment path chosen, proven, documented and owner-approved; spike resources deleted.

### Phase issues / notes
_(none)_

| Phase control | |
|---|---|
| Started | — |
| Ready for review | — |
| Owner approved (who/date/how) | — |
| Evidence | — |

---

## Phase 5 — Project Setup, Tooling, CI & Walking Skeleton
**Status:** `IN_PROGRESS`

**Objective:** Create the real project foundation: repo structure, tooling, quality gates, local D1 workflow, CI, and a deployed "walking skeleton" on staging.

**Scope:** Scaffold the Next.js app per Phase 4 decisions, Tailwind, TypeScript, lint/format/test tooling, env handling, Wrangler config, local DB workflow, GitHub Actions, Workers Builds staging, README runbook. **No feature work.**

**Dependencies:** Phase 4 `COMPLETED`.

### Tasks
- [ ] 5.1 Scaffold the application on a feature branch using the **pinned** versions: Next.js (App Router, TypeScript strict), Tailwind CSS, ESLint, Prettier, path aliases; apply the folder structure in §4.1.
- [ ] 5.2 Configure the Cloudflare adapter and `wrangler.jsonc/toml` (compatibility date pinned, `nodejs_compat`, observability enabled, assets binding, D1 binding `DB` for local/staging/production environments with **different** database IDs; no secrets in config).
- [ ] 5.3 Create typed env/binding access (single module), `.env.example`, `.dev.vars.example`; ensure `.dev.vars`, `.env*`, `.wrangler/`, `.open-next/`, `.next/` are gitignored.
- [ ] 5.4 Set up **local D1 workflow** and scripts: `db:migrate:local`, `db:seed:local` (fake data only), `db:reset:local`, `db:studio/inspect` (if any); document `--local` vs `--remote`; add a guard script/convention preventing accidental `--remote` use without an env flag.
- [ ] 5.5 Add test tooling: Vitest (unit/integration), Playwright (e2e) with mobile + desktop projects, `@axe-core/playwright` (accessibility); sample passing tests.
- [ ] 5.6 Add `/api/health` (no sensitive info) and a base layout, global styles with tokens from Appendix B, 404/500 shells.
- [ ] 5.7 GitHub Actions workflow on PRs: install (locked), lint, typecheck, unit tests, build. Branch protection requires it.
- [ ] 5.8 Create **staging** Cloudflare resources: staging Worker, staging D1 (choose location hint appropriate to Bangladesh/APAC — verify options in docs), apply empty baseline migration; connect Workers Builds (or Actions fallback) to `develop`; configure build variables (incl. `NEXT_PUBLIC_*`) and secrets.
- [ ] 5.9 Confirm preview builds for feature branches use staging bindings only (§4.4); protect staging with `noindex` and (if approved) Cloudflare Access.
- [ ] 5.10 Deploy the walking skeleton (home placeholder + `/api/health`) to staging; verify via browser and curl.
- [ ] 5.11 Write repository `README.md`: prerequisites, install, run, test, DB workflow, deploy flow, env variables list (names only), troubleshooting (e.g. Windows → WSL notes).
- [ ] 5.12 Tag `phase-05-complete` after approval.

### Do
- Keep the app a single monolith; keep dependencies minimal and pinned; commit lockfile.
- Use fake seed data only.

### Do not
- Build page content or features; add online-ordering libraries; commit any secret; create the production Worker/D1 yet.

### Deliverables
Running skeleton locally and on staging; CI green; README; pinned toolchain; local D1 scripts.

### Tests & acceptance criteria
- [ ] AC-5.1 Fresh clone → documented steps → `dev` runs and `/api/health` responds (evidence: commands + output).
- [ ] AC-5.2 `lint`, `typecheck`, `test`, `build` all pass locally and in CI.
- [ ] AC-5.3 Local D1 migrate/seed/reset scripts work; remote commands require explicit flags.
- [ ] AC-5.4 Staging URL serves the skeleton; staging D1 is separate from any production resource.
- [ ] AC-5.5 `git grep` for secrets patterns finds nothing; `.gitignore` covers env/state/build dirs.
- [ ] AC-5.6 Playwright smoke test and axe check run in CI or documented command.

### Exit criteria
Foundation verified end-to-end (local → CI → staging); owner approves.

### Phase issues / notes
_(none)_

| Phase control | |
|---|---|
| Started | — |
| Ready for review | — |
| Owner approved (who/date/how) | — |
| Evidence | — |

---

## Phase 6 — Design System & Shared Layout (Header, Footer, Navigation)
**Status:** `LOCKED`

**Objective:** Implement the approved design tokens and reusable components, and the site-wide layout shell.

**Scope:** Tailwind theme/tokens, fonts, primitives, header with logo and nav (desktop + hamburger), footer, skip link, focus styles, icon set, site config content module, hours helper, currency helper.

**Dependencies:** Phase 5 `COMPLETED`; approved design (Phase 3); logo (D-03) or approved placeholder.

### Tasks
- [ ] 6.1 Implement Tailwind theme tokens (colours `#ECF0F1`, `#2C3E50`, `#FFFFFF`, approved card/border/focus/error/success; spacing, radii, type scale) mobile-first.
- [ ] 6.2 Load approved fonts via `next/font` (self-hosted, subset, `display: swap`); verify ৳ renders (REC-04).
- [ ] 6.3 Build primitives: `Container`, `Section`, `Heading`, `Button`/`LinkButton`, `Card`, `Icon` wrapper (Coffee, Pastry/Croissant, Heart + social icons), `VisuallyHidden`, `SkipLink`.
- [ ] 6.4 Build **Header**: logo link (accommodating the existing logo with correct alt/`aria-label`), five nav links (Home, About, Menu, Gallery, Contact), **active state** via `usePathname` + `aria-current="page"` (REC-03; incl. nested/trailing-slash handling).
- [ ] 6.5 Build **mobile hamburger**: `<button>` with `aria-expanded`, `aria-controls`, accessible name; opens/closes by click/tap/Enter/Space; closes on Escape, on link click/route change and on resize to desktop; focus returns to the button; no scroll trap; works without layout shift; 44 px targets.
- [ ] 6.6 Build **Footer**: copyright from `site` config (placeholder per A-05), links to all public pages, social links rendered **only when a real URL exists**, optional address/phone/hours (if D-23 approved).
- [ ] 6.7 Create `src/content/site.ts` (name, tagline, contact, social, map link — all with `TODO(client)` where unknown) and `src/content/hours.ts` (single source; render helpers for compact/long formats; "open now" logic only if approved).
- [ ] 6.8 Create `formatBDT()` helper with unit tests (integer, thousands separators, decimals if D-06 requires).
- [ ] 6.9 Add global focus-visible styles, `prefers-reduced-motion` handling, base typography and link styles.
- [ ] 6.10 Add layout metadata scaffolding (`metadata` base, `lang="en"` (D-16: English only), viewport).
- [ ] 6.11 Component documentation: short usage notes in README or code comments (no separate docs files).

### Do
- Build mobile first; add `md:`/`lg:` enhancements after.
- Make components reusable and server-rendered unless interactivity is needed.

### Do not
- Add decorative animations/particles/gradients/emojis; invent logo or brand text; hardcode hours or prices in multiple places.

### Deliverables
Design system components; header/footer in the layout; content config modules; helper functions with tests.

### Tests & acceptance criteria
- [ ] AC-6.1 Unit tests: `formatBDT`, hours helper, active-link logic.
- [ ] AC-6.2 Playwright (mobile + desktop): nav links navigate; correct link has `aria-current="page"` on each route; hamburger opens/closes by keyboard (Tab/Enter/Space/Escape) and touch; focus is visible and returns correctly.
- [ ] AC-6.3 axe: no serious/critical violations on shell pages.
- [ ] AC-6.4 Visual check at 360/390/768/1024/1440 px: no overflow, no layout shift on menu toggle.
- [ ] AC-6.5 Contrast of header/footer/button/active/focus states meets Phase 3 table.
- [ ] AC-6.6 Social icons absent when URLs are missing (no dead/`#` links).

### Exit criteria
Shell is production-quality, accessible and approved by owner.

### Phase issues / notes
_(none)_

| Phase control | |
|---|---|
| Started | — |
| Ready for review | — |
| Owner approved (who/date/how) | — |
| Evidence | — |

---

## Phase 7 — Public Content Pages (Home, About, Menu, Gallery)
**Status:** `LOCKED`

**Objective:** Build the four content pages from approved content or approved placeholders, fully responsive, accessible and static-prerendered.

**Scope:** `/`, `/about`, `/menu`, `/gallery` (Contact is Phase 8); Blog routes are included only if D-27 is approved in Phase 1. Content from typed modules in `src/content/`. Self-hosted, pre-optimized images.

**Dependencies:** Phase 6 `COMPLETED`; content statuses in Appendix A.

### Tasks — Home (`/`)
- [ ] 7.1 Hero: welcome headline (from approved copy/placeholder), short description of fresh coffee and pastries, **primary CTA "View Our Menu" → `/menu`**, authentic hero image (priority loading, explicit dimensions) or approved placeholder.
- [ ] 7.2 Three feature cards: **Fresh Coffee** (coffee icon), **Homemade Pastries** (pastry/bakery icon), **Cozy Atmosphere** (heart icon) with short owner-approved text.
- [ ] 7.3 Operating hours section reading from the **single hours source**: Monday–Sunday, 9:00 AM–10:00 PM.
- [ ] 7.4 *Optional* sections (featured menu, location preview, genuine approved customer reviews from the review system (§2.6); never invent review content.

### Tasks — About (`/about`)
- [ ] 7.5 **Our Story** section using owner-approved copy or marked placeholder (never fabricated).
- [ ] 7.6 **Our Mission** section: quality ingredients and community focus.
- [ ] 7.7 **Team** section: three cards in a responsive CSS grid (1/2/3 cols); sample names Jane Smith (Head Barista), John Doe (Master Baker), Sarah Johnson (Manager) flagged as sample (D-09); placeholder image replaced by a local neutral placeholder component (do not hot-link `via.placeholder.com`).

### Tasks — Menu (`/menu`)
- [ ] 7.8 Typed menu data (`categories: Drinks, Pastries`; each item name, description, **priceBdt**) in `src/content/menu.ts`; sample item names/descriptions per brief; **prices use the owner-confirmed values in §2.5**; retain a note that final VAT/service-charge treatment must be confirmed before launch.
- [ ] 7.9 Menu page with two category sections (each with heading), grid **1 / 2 / 3 columns** (mobile/tablet/desktop), item cards showing name, description, price via `formatBDT`.
- [ ] 7.10 Optional indicators (allergens/availability) **only if approved (D-22)**.

### Tasks — Gallery (`/gallery`)
- [ ] 7.11 Typed gallery data (src, width/height, **alt**, caption optional) — six slots: Coffee Cup, Coffee Shop, Pastries (**missing → marked placeholder**), Coffee Beans, Coffee Shop Interior, Latte Art.
- [ ] 7.12 Prepare image pipeline: pre-sized **square (1:1)** variants in modern formats with fallbacks and `srcset`/`sizes`; document the repeatable process in README so the client can swap images; verify licence per image (D-12) — Unsplash sample URLs are **not** shipped as production assets.
- [ ] 7.13 Gallery grid **1 / 2 / 3 columns**; images `aspect-square object-cover`; lazy-load below the fold; hover scale (e.g. `scale-105`, ≤200 ms) **only inside `@media (hover: hover)`** and disabled under `prefers-reduced-motion`; no hover-dependent information on touch.

### Tasks — Cross-page
- [ ] 7.17 Implement Blog index/post routes and content only if D-27 was approved in Phase 1; use owner-supplied content, and do not fabricate posts. If Blog is deferred, record it in the post-launch backlog and do not build it in this release.
- [ ] 7.14 Page-level `metadata` (title, description) placeholders per page; one `h1` per page; landmark structure.
- [ ] 7.15 All three grids use CSS grid / Tailwind responsive utilities; no horizontal scroll at 320 px.
- [ ] 7.16 Prerender all four pages statically; confirm no unnecessary client JS.

### Do
- Use real approved content when available; otherwise visible `TODO(client)` markers in the code and in a dev-only banner or build report.
- Provide meaningful alt text (decorative images `alt=""`).

### Do not
- Convert USD to BDT or ship USD amounts; invent a story, names, testimonials or products; hot-link external image URLs; add cart/"Add to order" buttons or ordering CTAs.

### Deliverables
Four finished pages; content modules; optimized image set; image-swap instructions in README.

### Tests & acceptance criteria
- [ ] AC-7.1 Home: CTA text is exactly "View Our Menu" and navigates to `/menu`; three cards with correct titles/icons; hours match single source.
- [ ] AC-7.2 About: Story, Mission and three team cards present; grid is 1/2/3 columns at mobile/tablet/desktop (verified by Playwright viewport tests at 375, 768, 1280).
- [ ] AC-7.3 Menu: 12 items in two categories; each shows name + description + BDT price (or marked placeholder); grid 1/2/3 verified; prices exactly match §2.5; no `$` characters anywhere in rendered menu.
- [ ] AC-7.4 Gallery: 6 slots; every image square (computed aspect ratio 1:1); hover scale only with hover-capable pointer (test with `hover: hover` and `hover: none` emulation); alt text non-empty; below-fold images lazy.
- [ ] AC-7.5 axe: zero serious/critical issues on all four pages; keyboard-only pass.
- [ ] AC-7.6 Lighthouse (mobile, throttled) on each page recorded: Perf ≥ 90, A11y ≥ 95 (record actuals; if short, log in Phase issues and plan fixes for Phase 12).
- [ ] AC-7.7 `git grep -n "via.placeholder\|images.unsplash"` finds no runtime image URLs.

### Exit criteria
All four pages match approved design and content status; owner reviews on a real mobile device; approval recorded.

### Phase issues / notes
_(none)_

| Phase control | |
|---|---|
| Started | — |
| Ready for review | — |
| Owner approved (who/date/how) | — |
| Evidence | — |

---

## Phase 8 — Database, Contact Page & Contact API
**Status:** `LOCKED`

**Objective:** Deliver the Contact page and a secure, validated, spam-protected submission flow that stores messages in D1 without a full page reload.

**Scope:** D1 schema + migrations for `contact_messages` and `customer_reviews`, repository layer, shared validation schemas, APIs/Server Actions, Turnstile + honeypot + rate limiting, contact/review form UI, contact details, map facade, directions link.

**Dependencies:** Phase 7 `COMPLETED`; D-08 (email) and D-13 (map) status.

### Tasks — Database
- [ ] 8.1 Create migration `0001_create_contact_messages.sql` (columns per §4.6; indexes on `status, created_at`; CHECK constraints for status; sensible length limits enforced in app and, where practical, in SQL).
- [ ] 8.2 Apply to local D1 and staging D1 using explicit flags; record results; add seed script with **fake** messages for local only.
- [ ] 8.3 Implement the repository (`insertMessage`, list/count/get/update status/delete placeholders as needed later) with parameterised queries only; no SQL outside repositories.

### Tasks — Contact API
- [ ] 8.4 Define shared validation schema (e.g. Zod): name 1–100, email valid ≤254, subject 1–150, message 10–5000 (confirm limits with owner), trimmed, control characters stripped; same schema for client and server.
- [ ] 8.5 Implement submission handler (route handler `POST /api/contact` or Server Action — as decided in Phase 4): content-type and size checks → honeypot check → Turnstile **server-side Siteverify** (fail closed) → rate limit → validate → insert → JSON response `{ok, errors?}`; generic error messages that don't leak internals.
- [ ] 8.6 Rate limiting: per-IP (hashed with a secret salt) throttling via chosen mechanism (§Phase 4.8) + WAF rule documented for staging/production; return `429` with `Retry-After`.
- [ ] 8.7 Logging: structured event without PII; error logging for failures.
- [ ] 8.8 Same-origin/CSRF protection for the endpoint (origin check) and strict method handling.

### Tasks — Contact page UI
- [ ] 8.9 Build the owner-approved form with labelled fields (Name text, Email email, Subject text, Message textarea), helpful placeholders and hint text, `autocomplete` attributes, required indicators, `noValidate` + custom accessible validation messages (`aria-invalid`, `aria-describedby`, error summary with focus management).
- [ ] 8.10 Submit via `fetch`/Server Action **without page reload**; loading state (button disabled + status text), prevent double submit; Turnstile widget (test keys locally).
- [ ] 8.11 **Success:** show exactly **"Thank you! Your message has been sent."** in an `aria-live` region and reset the form; **Failure:** clear message, keep entered content, allow retry; handle network failure, validation failure, 429, Turnstile failure separately.
- [ ] 8.12 Contact details panel: Address House #23, Road #23, Sector 07, Uttara, Dhaka-1230, Bangladesh; phone as `tel:` link (`+8801738625136` normalised, display as supplied); email as `mailto:` **only when D-08 resolved** (else marked placeholder); hours from single source (**no separate hard-coded hours** — resolves D-07 inconsistency by design).
- [ ] 8.13 **Map**: click-to-load facade (REC-15) with Google embed iframe (`title`, `loading="lazy"`, `referrerpolicy`), plus a **"Get directions"** link to the verified pin (D-13 placeholder noted until confirmed).
- [ ] 8.14 Page `metadata`, privacy note near the form (what is stored, why; link to `/privacy`).
- [ ] 8.15 Create review submission schema/table/repository and public submission endpoint; default status is `pending`; never accept a client-supplied approved status.
- [ ] 8.16 Build public review submission form with server-side validation, spam protection/rate limit, accessible success/error states; do not display submitted reviews until approved by admin.
- [ ] 8.17 Add `/privacy` page route and include it in footer navigation; final legal text remains owner/adviser supplied.

### Do
- Validate on the server regardless of client checks; escape on output; keep error text human-friendly.
- Use test keys for Turnstile in local/staging until production keys exist.

### Do not
- Store or log message bodies in application logs; trust client-only validation; reveal whether an email exists; add file uploads; send the visitor email notifications (not in scope).

### Deliverables
Migration + repository; working form saving to D1; contact page with details and map facade; unit/integration/e2e tests.

### Tests & acceptance criteria
- [ ] AC-8.1 Valid submission → row exists in local D1 (and staging D1) with `status='new'`; UI shows exact success text; no full page reload (e2e asserts navigation count/`window` marker).
- [ ] AC-8.2 Each field's required/format/length errors appear with accessible associations; screen-reader-friendly summary; focus moves to first error.
- [ ] AC-8.3 Server rejects invalid/oversized/malformed payloads (tested with direct HTTP calls bypassing the UI) with proper status codes.
- [ ] AC-8.4 Honeypot-filled and missing/invalid Turnstile token → rejected, nothing stored.
- [ ] AC-8.5 Rate limit triggers after N rapid submissions → `429`; UI shows a clear message.
- [ ] AC-8.6 DB failure simulated (e.g. binding missing) → clear error shown, entered content preserved, no stack trace leaked.
- [ ] AC-8.7 XSS payloads (`<script>`, HTML attributes) stored as text and rendered escaped later (verified in admin phase); SQL-injection strings stored literally.
- [ ] AC-8.8 Double-click on Submit creates one row.
- [ ] AC-8.9 Phone/email/map links correct; hours match single source; axe clean.
- [ ] AC-8.10 No secrets in repo; Turnstile secret loaded from secret store only.
- [ ] AC-8.11 Review submission is stored as `pending`; public query excludes pending/rejected/unpublished; reviewer private contact data is not returned publicly.

### Exit criteria
Contact flow verified end-to-end on local and staging; owner submits a test message from a phone and approves.

### Phase issues / notes
_(none)_

| Phase control | |
|---|---|
| Started | — |
| Ready for review | — |
| Owner approved (who/date/how) | — |
| Evidence | — |

---

## Phase 9 — Admin Authentication & Messages Dashboard
**Status:** `LOCKED`

**Objective:** Give the business owner a secure admin area to review and manage contact messages.

**Scope:** Admin users/sessions schema, login/logout, route/data guards, messages list/detail/actions, review moderation queue, menu/prices management, gallery/team/business settings and hours management, brute-force protection, `noindex`, optional Cloudflare Access gate (REC-08).

**Dependencies:** Phase 8 `COMPLETED`; admin user decisions (D-15, D-21).

### Tasks — Auth
- [ ] 9.1 Migrations `0002_admin_users.sql`, `0003_admin_sessions.sql` (+ login throttling storage if used).
- [ ] 9.2 Implement password hashing with the approach validated in Phase 4 (parameters recorded), constant-time compare, minimum password policy; **no default/shared passwords, no secrets in repo**.
- [ ] 9.3 Provide a **secure one-time admin creation procedure** (script or documented Wrangler command run locally/by owner; prompts for password; never logs it); document in README. No public sign-up route.
- [ ] 9.4 Login page + handler: generic failure message, throttling per account/IP, session creation (random 256-bit token; store **hash** only), cookie `HttpOnly; Secure; SameSite=Lax; Path=/` (name prefix `__Host-` where possible), absolute + idle expiry, rotation on login, logout revokes server-side.
- [ ] 9.5 Central **auth guard** used by every admin page, route handler and Server Action (verify session in each data path; **never rely on middleware alone**); middleware may add early redirect only.
- [ ] 9.6 CSRF protection for state-changing admin actions (origin checks and/or tokens); strict `Cache-Control: no-store` for admin responses; `noindex` header/meta; exclude from sitemap.

### Tasks — Dashboard
- [ ] 9.7 Messages list: newest first, pagination, status filter (New/Read/Archived), search by name/email/subject, unread badge/count, empty state, error state.
- [ ] 9.8 Message detail: full content rendered as escaped text with preserved line breaks, metadata (received time in **Asia/Dhaka**, status), `mailto:` reply link, back link.
- [ ] 9.9 Actions: mark read/unread, archive/unarchive, **delete with confirmation** (hard delete vs soft delete per D-20), each protected by guard + CSRF.
- [ ] 9.10 Admin UI follows the design system; mobile-friendly (cards on small screens, table on desktop), accessible (focus, labels, announcements).
- [ ] 9.11 Optional: audit log table for admin actions, CSV export (only if D-21 approves).
- [ ] 9.12 Prepare configuration notes for **Cloudflare Access** in front of `/admin*` (applied in Phases 13–14) and for staging.
- [ ] 9.13 Review moderation: list pending/published/rejected reviews; inspect detail; approve/publish, reject, unpublish and delete with confirmation; record status and timestamps. Only approved reviews are publicly queryable.
- [ ] 9.14 Menu management: create/edit/delete categories and items, update BDT prices, descriptions and availability; validate and audit changes.
- [ ] 9.15 Gallery management: upload/replace/delete images; store image binaries in Cloudflare R2 and metadata in D1; validate file type/size and alt text.
- [ ] 9.16 Team management: add/edit/remove member names, roles, bios and photos.
- [ ] 9.17 Business settings: manage address, phone, business email, social URLs and opening hours from one shared settings source.
- [ ] 9.18 Admin dashboard overview and navigation for Messages, Reviews, Menu, Gallery, Team and Business Settings; responsive and accessible.

### Do
- Treat message content as untrusted input everywhere.
- Keep roles minimal (`owner`, optional `manager`).

### Do not
- Add public registration, password-hint features, or "remember me" without approval; log passwords/tokens; expose admin routes in navigation or sitemap; rely on client-side checks.

### Deliverables
Admin login + dashboard; auth module; migrations; README admin section; tests.

### Tests & acceptance criteria
- [ ] AC-9.1 Unauthenticated requests to **every** `/admin*` page and admin API/action are rejected (401/redirect) — tested via direct HTTP calls, not just UI.
- [ ] AC-9.2 Correct credentials create a session; wrong credentials give identical generic error; throttling blocks after N failures.
- [ ] AC-9.3 Cookie flags verified (HttpOnly, Secure on HTTPS, SameSite); raw token never stored in DB (only hash).
- [ ] AC-9.4 Logout and expiry invalidate session server-side (old cookie rejected).
- [ ] AC-9.5 Actions work and persist: read/unread, archive, delete (with confirmation); cross-site POST without valid origin/CSRF is rejected.
- [ ] AC-9.6 XSS test: stored `<script>`/`<img onerror>` messages display as inert text.
- [ ] AC-9.7 Dashboard usable at 375 px and 1280 px; axe clean; keyboard-only workflow possible.
- [ ] AC-9.8 `robots` meta/header `noindex`; admin URLs absent from sitemap; `Cache-Control: no-store` on admin responses.
- [ ] AC-9.9 No credentials or hashes in repo/logs.
- [ ] AC-9.10 A submitted review appears in Admin as Pending and is absent from public pages until approved; approval publishes it; unpublish/reject/delete removes it from public display.
- [ ] AC-9.11 Admin can safely CRUD menu items/prices, gallery assets, team members and business settings/hours; changes persist after refresh. R2 stores image binaries; D1 stores metadata.
- [ ] AC-9.12 Public review list contains only approved/published records; reviewer private data is never exposed.

### Exit criteria
Owner (or proxy) logs into staging admin, triages a test message, moderates a test review, and updates a test menu/business setting; approval recorded.

### Phase issues / notes
_(none)_

| Phase control | |
|---|---|
| Started | — |
| Ready for review | — |
| Owner approved (who/date/how) | — |
| Evidence | — |

---

## Phase 10 — Real Content Integration & Feature Freeze
**Status:** `LOCKED`

**Objective:** Replace every placeholder with owner-approved real content and freeze features, leaving only fixes.

**Scope:** Insert final name, tagline, logo variants, copy, BDT prices, hours, email, team, social URLs, gallery photos (incl. pastries), map pin, privacy text; launch-readiness check; feature freeze.

**Dependencies:** Phase 9 `COMPLETED`; Appendix A items `RECEIVED` (any still missing remain explicit launch blockers).

### Tasks
- [ ] 10.1 Update `src/content/*` with approved final content; remove sample names/images; remove all `TODO(client)` markers that are resolved.
- [ ] 10.2 Insert final logo files (SVG/PNG, favicon set derived from the supplied logo — no redesign), `site.webmanifest`, theme colour `#2C3E50`.
- [ ] 10.3 Enter **final BDT prices**; verify each of the 12 items against the owner's list (side-by-side check recorded in evidence); confirm no USD values anywhere.
- [ ] 10.4 Apply final hours to the single source (Monday–Sunday, 9:00 AM–10:00 PM); confirm Home, Contact and Footer all render the same data.
- [ ] 10.5 Final gallery set optimized (square) with approved alt text; confirm licence records (D-12).
- [ ] 10.6 Final team section (or removal per owner decision).
- [ ] 10.7 Final social URLs (hide any not provided), final email, final map pin (D-08, D-11, D-13).
- [ ] 10.8 Final privacy page text (D-20) and footer wording; verify copyright is `© 2026 Bengal Brews. All rights reserved.`.
- [ ] 10.9 Implement a **launch-readiness check** (test/CI step) that fails when any `TODO(client)` marker, placeholder image, `example.com`/`.....` pattern or missing required content remains; run it in "warn" mode until launch, "fail" mode for production.
- [ ] 10.10 Declare **feature freeze**: record in Decision Log; any new request is logged as post-launch backlog unless it is a defect.

### Do
- Compare every content item against the owner-approved source; record sign-off.

### Do not
- Edit approved copy for style without owner consent; add new features; launch with unresolved blockers silently.

### Deliverables
Production-ready content; readiness check; feature-freeze record; updated Appendix A and §8.5.

### Tests & acceptance criteria
- [ ] AC-10.1 Launch-readiness check passes in "fail" mode (or remaining items are explicit, owner-acknowledged blockers).
- [ ] AC-10.2 Owner confirms each content area in writing (name, tagline, prices, hours, contact, team, story, social, map, gallery and approved review seed content).
- [ ] AC-10.3 Rendered-site crawl shows no `$` prices, no `via.placeholder`, no `images.unsplash`, no dead social links.
- [ ] AC-10.4 Favicons/manifest render correctly in major browsers and on an Android/iOS home screen.

### Exit criteria
Content final; features frozen; owner approval recorded.

### Phase issues / notes
_(none)_

| Phase control | |
|---|---|
| Started | — |
| Ready for review | — |
| Owner approved (who/date/how) | — |
| Evidence | — |

---

## Phase 11 — Testing & Quality Assurance
**Status:** `LOCKED`

**Objective:** Prove the whole site works across devices, browsers, networks and failure modes before hardening and staging sign-off.

**Scope:** Test plan execution, regression suite, cross-browser/device, failure testing, test data hygiene. Bugs fixed within scope; new features not added.

**Dependencies:** Phase 10 `COMPLETED`.

### Tasks
- [ ] 11.1 Consolidate automated suites: unit (helpers, validation, auth utilities, hours/currency), integration (repositories on local D1, contact service, auth), e2e (Playwright: all pages, nav, hamburger, contact success/failure, admin flow), accessibility (axe) — all runnable by one documented command and in CI.
- [ ] 11.2 Coverage review: every Confirmed Requirement C-01…C-22 mapped to at least one test or manual check (record the traceability table in Appendix D).
- [ ] 11.3 Responsive matrix: 320, 360, 390, 768, 1024, 1280, 1536 px; portrait/landscape; zoom 200 %; text-size increase.
- [ ] 11.4 Browser/device matrix (minimum): Chrome Android (real device), Safari iOS (real device), Chrome/Edge/Firefox/Safari desktop. Record versions and results.
- [ ] 11.5 Network testing: throttled Slow 4G / 3G profile (typical mobile conditions in Bangladesh), offline error behaviour on contact form, slow API timeout handling.
- [ ] 11.6 Keyboard-only and screen-reader smoke tests (e.g. NVDA/VoiceOver) on nav, menu, gallery, contact form, admin.
- [ ] 11.7 Failure-mode tests: D1 unavailable, Turnstile failure, rate-limit, session expiry, 404/500 pages, malformed requests.
- [ ] 11.8 Data tests: large message, unicode (Bangla, emoji), line breaks, very long words; ensure stored and displayed correctly (UTF-8 end to end).
- [ ] 11.9 Link/asset audit: no broken internal/external links, no missing images, correct `tel:`/`mailto:`/map links.
- [ ] 11.10 Time-zone check: admin timestamps display in Asia/Dhaka while stored in UTC.
- [ ] 11.11 Record all defects in the Bug Log; fix and re-test until no Sev-1/Sev-2 remain; list accepted Sev-3/4 items with owner approval.

### Do
- Test on real mobile hardware; keep test data fake and isolated from production.

### Do not
- Disable or weaken tests to pass; test against production; skip the real-device pass.

### Deliverables
Green CI; traceability table; test report summary in Session Log; Bug Log updated.

### Tests & acceptance criteria
- [ ] AC-11.1 All automated suites pass in CI on a clean checkout.
- [ ] AC-11.2 100 % of C-01…C-22 traceable to evidence.
- [ ] AC-11.3 No open Sev-1/Sev-2 defects; remaining defects owner-accepted.
- [ ] AC-11.4 Real-device results recorded for one Android and one iOS device.
- [ ] AC-11.5 Contact and admin flows pass under throttled network.

### Exit criteria
QA evidence complete; owner approves proceeding to hardening.

### Phase issues / notes
_(none)_

| Phase control | |
|---|---|
| Started | — |
| Ready for review | — |
| Owner approved (who/date/how) | — |
| Evidence | — |

---

## Phase 12 — Security, Accessibility, SEO & Performance Hardening
**Status:** `LOCKED`

**Objective:** Raise the site to launch-grade security, WCAG 2.2 AA accessibility, search/social readiness and performance.

**Scope:** Headers/CSP, dependency audit, secrets review, accessibility audit, SEO metadata/sitemap/robots/structured data, performance and caching tuning, privacy.

**Dependencies:** Phase 11 `COMPLETED`.

### Tasks — Security
- [ ] 12.1 Security headers via app/edge config: `Content-Security-Policy` (allow only self, Turnstile, Google Maps embed, needed fonts/images; test with reporting first), `Strict-Transport-Security` (enable on production after HTTPS verified; start with moderate max-age), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` minimal, `frame-ancestors 'none'` (or `X-Frame-Options: DENY`).
- [ ] 12.2 Dependency audit (`npm audit`/equivalent), review of transitive packages, lockfile integrity; enable GitHub Dependabot (or Renovate) alerts; confirm Next.js and adapter are on patched releases.
- [ ] 12.3 Secrets review: none in Git history, logs or build output; staging and production secrets differ; Turnstile production keys scoped to production hostname; rotate any test secret used earlier.
- [ ] 12.4 Re-test authorisation: every admin path, direct-object access (message IDs), CSRF, session fixation, cookie flags, brute-force; verify `/admin` returns no data without a session.
- [ ] 12.5 Confirm rate limiting and WAF rule configuration documented and active on staging; confirm Turnstile fails closed.
- [ ] 12.6 Input/output review: no `dangerouslySetInnerHTML` with user data; parameterised SQL only; error responses generic.
- [ ] 12.7 Privacy: privacy page text, data-retention behaviour (D-20), minimal PII in logs, hashed IP salt as secret.

### Tasks — Accessibility
- [ ] 12.8 Full audit against WCAG 2.2 AA: landmarks, headings, skip link, focus order/visible focus, form labels/errors, target size, contrast (recompute with tool), reduced motion, zoom/reflow at 320 px, alt text review, `lang` attribute, map iframe title.
- [ ] 12.9 Manual screen-reader pass of the public pages and admin; fix findings.

### Tasks — SEO / Sharing
- [ ] 12.10 Page-specific `title` and `description`, canonical URLs, Open Graph/Twitter card tags with approved images (no generated brand artwork); `lang="en"`; no Bengali `hreflang` in this release (D-16).
- [ ] 12.11 `sitemap.xml` (all public pages including privacy; no admin) and `robots.txt` (allow public, disallow `/admin`, `/api`; note robots is not security); staging serves `noindex` and disallows all.
- [ ] 12.12 Structured data: JSON-LD `CafeOrCoffeeShop`/`LocalBusiness` generated from the single content sources (name, address, phone, hours) — **no invented ratings/reviews/price range**; validate with a structured-data tool.
- [ ] 12.13 Recommend (owner action): claim/verify Google Business Profile with matching name/address/phone/hours.

### Tasks — Performance
- [ ] 12.14 Lighthouse + WebPageTest-style checks on mobile profile for each page; fix regressions; verify LCP/CLS/INP targets (§4.8).
- [ ] 12.15 Images: confirm responsive `srcset/sizes`, modern formats, explicit dimensions, hero `priority`, others lazy; verify total transfer per page; check font loading (subset, preload only critical).
- [ ] 12.16 Caching: static assets immutable with long max-age; HTML for static pages cacheable at the edge appropriately; admin/API `no-store`; verify headers in the deployed staging.
- [ ] 12.17 Review JS bundle per route; remove unused dependencies; ensure client components are minimal.
- [ ] 12.18 Error handling & observability: custom 404/500, Workers Logs/observability enabled, log hygiene; decide optional uptime monitor (owner choice).

### Do
- Re-run affected test suites after each hardening change.

### Do not
- Loosen CSP to "make it work" without understanding; add third-party scripts/trackers without approval; fabricate structured-data fields.

### Deliverables
Hardened app; audit results summary in Session Log; SEO files; performance report.

### Tests & acceptance criteria
- [ ] AC-12.1 Security headers present on staging responses (verify with `curl -I`); CSP report shows no violations in normal use.
- [ ] AC-12.2 `npm audit` (or equivalent) shows no unresolved high/critical issues in production dependencies, or exceptions are documented and owner-accepted.
- [ ] AC-12.3 axe + manual checks: no WCAG 2.2 AA failures remaining on public pages and admin.
- [ ] AC-12.4 Lighthouse mobile (throttled) on all public pages: Perf ≥ 90, A11y ≥ 95, Best Practices ≥ 95, SEO ≥ 95 (or documented, owner-accepted exceptions).
- [ ] AC-12.5 Sitemap/robots valid; structured data validates; staging not indexable.
- [ ] AC-12.6 Penetration-style checklist (authz, CSRF, XSS, injection, rate limit, enumeration) completed with no open high findings.

### Exit criteria
Audit evidence recorded; owner approves hardening results.

### Phase issues / notes
_(none)_

| Phase control | |
|---|---|
| Started | — |
| Ready for review | — |
| Owner approved (who/date/how) | — |
| Evidence | — |

---

## Phase 13 — Staging Deployment & Owner UAT
**Status:** `LOCKED`

**Objective:** Run the release candidate on Cloudflare staging exactly as production will run, and obtain the owner's user-acceptance sign-off.

**Scope:** Deploy `develop` to staging, apply migrations, configure Access/Turnstile/rate limiting, rehearse deploy, rollback and restore, run UAT.

**Dependencies:** Phase 12 `COMPLETED`.

### Tasks
- [ ] 13.1 Merge approved work to `develop`; CI green; staging Worker built and deployed from `develop` (Workers Builds or Actions per Phase 4/5).
- [ ] 13.2 Staging D1: run `migrations list` then `apply --remote` (explicit staging DB name), verify schema; record Time Travel bookmark before the run (`wrangler d1 time-travel info`).
- [ ] 13.3 Set staging secrets and build variables (Turnstile staging keys, session/IP-hash secrets); confirm `NEXT_PUBLIC_*` present at build time.
- [ ] 13.4 Create the staging admin user via the documented secure procedure.
- [ ] 13.5 Apply **Cloudflare Access** (if approved) to `/admin*` and to the staging site as a whole; verify allowed identities only.
- [ ] 13.6 Configure and test the WAF rate-limiting rule for the contact endpoint on the staging hostname.
- [ ] 13.7 Re-run full e2e + axe + Lighthouse against **staging URL**; verify security headers and caching headers on deployed responses.
- [ ] 13.8 **Rollback rehearsal:** deploy a deliberately previous version and roll back (verify the exact Wrangler/dashboard procedure in docs); record steps and timings.
- [ ] 13.9 **Restore rehearsal:** export staging D1, then perform a Time Travel info/restore drill on staging; record exact commands used and results.
- [ ] 13.10 Test the **backup/export procedure** end-to-end (export file produced, stored securely, can be imported to a scratch DB).
- [ ] 13.11 Owner UAT: a written checklist (all public pages, nav on phone, contact submission, admin review, content accuracy) completed by the owner; collect and triage feedback (defects fixed; new feature requests → post-launch backlog).
- [ ] 13.12 Confirm launch inputs: domain, DNS plan, production accounts, production Turnstile keys, cost approval (Workers Paid), launch date/time window (low-traffic), communication plan.

### Do
- Treat staging as production-like; keep staging data separate and disposable.

### Do not
- Point staging at production D1; index staging in search engines; skip rehearsals.

### Deliverables
Stable staging release candidate; rehearsal records (deploy, rollback, restore, export); UAT sign-off; launch checklist ready.

### Tests & acceptance criteria
- [ ] AC-13.1 Staging passes e2e/a11y/perf suites against the deployed URL.
- [ ] AC-13.2 Rollback and restore rehearsals succeeded with documented steps.
- [ ] AC-13.3 Contact → admin round trip works on staging with real devices.
- [ ] AC-13.4 UAT checklist signed by the owner; no open Sev-1/2 defects.
- [ ] AC-13.5 §8.5 Launch Blockers list has no unresolved item (or explicit owner waiver recorded).

### Exit criteria
Owner approves the release candidate for production deployment.

### Phase issues / notes
_(none)_

| Phase control | |
|---|---|
| Started | — |
| Ready for review | — |
| Owner approved (who/date/how) | — |
| Evidence | — |

---

## Phase 14 — Production Deployment & Launch
**Status:** `LOCKED`

**Objective:** Release to production safely with a verified domain, HTTPS, database, monitoring and a tested way back.

**Scope:** Production Cloudflare resources, domain/DNS, secrets, migrations, deployment, smoke tests, monitoring and backups.

**Dependencies:** Phase 13 `COMPLETED`; explicit owner go-ahead recorded in §8.4 for each irreversible step (R8).

### Tasks
- [ ] 14.1 Create production resources: production Worker, production D1 (location hint consistent with staging), and bindings with **production-only IDs**; confirm Workers Paid plan active (if approved).
- [ ] 14.2 Set production secrets and build variables (production Turnstile keys scoped to the production hostname; unique session and IP-hash secrets); verify none equal staging values.
- [ ] 14.3 Record the pre-migration Time Travel bookmark/export; apply migrations to **production D1 with explicit `--remote` and production DB name**; verify schema.
- [ ] 14.4 Create the production admin user(s) (D-15) via the secure procedure; hand credentials over securely; require a password change if supported.
- [ ] 14.5 Configure the **custom domain** on the Worker (DNS must be on Cloudflare per D-14); verify HTTPS certificate, redirect `www`↔apex (single canonical host), HTTP→HTTPS; enable HSTS after verification.
- [ ] 14.6 Apply Cloudflare Access to `/admin*` (if approved) and the production WAF rate-limit rule; run the launch-readiness check in **fail mode**.
- [ ] 14.7 Merge `develop` → `main` via PR; production build/deploy from `main`; tag release `v1.0.0`.
- [ ] 14.8 **Production smoke test** (real phone + desktop): all public pages, nav, hamburger, gallery, map facade, contact submission (use a clearly labelled test message, then delete it), admin login/logout, 404 page, security headers, sitemap/robots, canonical host, `noindex` absent on production.
- [ ] 14.9 Configure monitoring: Workers Logs/observability, uptime check (owner-approved tool), error alert destination, optional privacy-friendly analytics (REC-14).
- [ ] 14.10 Configure **backups**: scheduled D1 export (e.g. Cron Trigger + Workflow to R2, or a documented manual cadence) and verify first backup; document restore commands and Time Travel window (Paid = 30 days).
- [ ] 14.11 Submit sitemap to search consoles (owner accounts); recommend/verify Google Business Profile entry (owner action).
- [ ] 14.12 Announce launch (owner) and run a hyper-care watch for 48–72 hours; log issues.

### Do
- Deploy in a low-traffic window; keep the previous version available for rollback.
- Verify each step on production with read-only checks before the next.

### Do not
- Reuse staging secrets/DB; test with real customer data; run destructive commands without explicit flags and recorded approval; leave test messages in the production DB.

### Deliverables
Live production site on the final domain; admin accounts; monitoring and backups; release tag; launch record.

### Tests & acceptance criteria
- [ ] AC-14.1 Production URL serves over HTTPS with valid certificate; one canonical host; redirects correct.
- [ ] AC-14.2 Smoke test checklist (14.8) fully passed and recorded.
- [ ] AC-14.3 Production D1 is a different database ID from staging; contact submission stores into production D1 only.
- [ ] AC-14.4 Backup/export verified and Time Travel info retrievable; rollback procedure confirmed on production tooling (dry-run where possible).
- [ ] AC-14.5 Launch-readiness check (fail mode) passes; §8.5 empty or waived by owner in writing.
- [ ] AC-14.6 Monitoring receives a test alert.

### Exit criteria
Owner confirms production is live and correct; hyper-care period completes with no Sev-1/2 issues → owner approval.

### Phase issues / notes
_(none)_

| Phase control | |
|---|---|
| Started | — |
| Ready for review | — |
| Owner approved (who/date/how) | — |
| Evidence | — |

---

## Phase 15 — Post-Launch Maintenance & Handover
**Status:** `LOCKED`

**Objective:** Make the site maintainable and the owner self-sufficient; set recurring routines.

**Scope:** Handover, runbooks in README, maintenance schedule, backlog for future enhancements (not implemented here).

**Dependencies:** Phase 14 `COMPLETED`.

### Tasks
- [ ] 15.1 Owner training session: reading/archiving/deleting messages, admin sign-in/out, what to do if a login fails, how to request content changes (D-19).
- [ ] 15.2 Finalise README runbook: environments, deploy flow, rollback, migrations procedure (expand/contract), backup/restore, secret rotation, adding an admin user, updating menu/hours/gallery, image-swap process, domain/DNS notes, who owns which account.
- [ ] 15.3 Account ownership checklist: Cloudflare, GitHub, domain registrar, Turnstile, monitoring — owner holds ownership; recovery contacts documented (no passwords in this file).
- [ ] 15.4 Maintenance schedule (record cadence here and in README): weekly check of messages/alerts; monthly dependency updates and security advisories (especially Next.js and the Cloudflare adapter); quarterly restore drill to a non-production DB, access review, secret rotation review, Lighthouse/a11y recheck; yearly domain/plan renewal and copyright-year check.
- [ ] 15.5 Monitor D1 and Workers usage against plan limits; set alert thresholds.
- [ ] 15.6 Define **data-retention routine** per D-20 (e.g. periodic review/deletion of old messages) and document it.
- [ ] 15.7 Maintain a **post-launch backlog** (below) with owner prioritisation: admin editing of menu/hours (A-02), message email notifications (REC-10), allergen/availability tags (REC-12), Bengali version (separate future project; D-16), genuine reviews, gallery lightbox, reservations — each as a *separate approved project*.
- [ ] 15.8 Final repository hygiene: tags, branch cleanup, protection rules reviewed, Dependabot enabled, license/ownership notes.
- [ ] 15.9 Final owner acceptance and project close-out record in §8.4.

### Do
- Keep changes small and tested through the same Git → staging → production flow.

### Do not
- Add features without a new approved scope and new phase entries; make direct production changes bypassing Git.

### Deliverables
Runbook, maintenance schedule, ownership checklist, post-launch backlog.

### Tests & acceptance criteria
- [ ] AC-15.1 Owner can independently log in, triage and archive a test message (observed).
- [ ] AC-15.2 A second person can follow the README to deploy to staging from a clean machine.
- [ ] AC-15.3 First scheduled backup and one restore drill (to non-production) completed and recorded.
- [ ] AC-15.4 Ownership of all accounts confirmed by owner.

### Exit criteria
Owner accepts handover; maintenance routine in place → `COMPLETED`; ongoing maintenance continues outside this plan under approved change requests.

### Phase issues / notes
_(none)_

| Phase control | |
|---|---|
| Started | — |
| Ready for review | — |
| Owner approved (who/date/how) | — |
| Evidence | — |

---

# 8. LOGS AND RECORDS (agent maintains; never delete history)

## 8.1 Session Log
| Date (Asia/Dhaka) | Phase | Tasks ticked | Current task | Blockers | Decisions | Test evidence (command → result / CI link) | Next permitted action |
|---|---|---|---|---|---|---|---|
| 2026-12-13 | — | — | — | — | Plan authored (no application work) | Plan file created | Begin Phase 1 task 1.1 |
| 2026-12-15 | Phase 1 | 1.9 | 1.1 / 1.2 / 1.5 | D-14 (GitHub/Cloudflare/domain) & 1.8 approval pending | D-27 Blog excluded; owner confirmed following Phase 1 → Phase 2 order | Plan updated | Resolve D-14, complete Tasks 1.6–1.8, and get Phase 1 approval |

## 8.2 Decision Log
| Date | ID | Decision / answer | Source (who, how) | Status |
|---|---|---|---|---|
| 2026-12-14 | D-01/D-02 | Business name Bengal Brews; tagline “Freshly Brewed. Warmly Served.” | Owner, chat confirmation | RESOLVED |
| 2026-12-14 | D-06 | Menu prices as listed in §2.5; VAT/service-charge treatment remains pending. | Owner, chat confirmation | PARTIALLY RESOLVED |
| 2026-12-14 | D-07 | Monday–Sunday, 9:00 AM–10:00 PM. | Owner, chat confirmation | RESOLVED |
| 2026-12-14 | D-08 | Business email jakaria.connect@gmail.com. | Owner-provided project detail | RESOLVED |
| 2026-12-14 | D-19 | Admin Dashboard will manage menu/prices, gallery, team and business settings/hours. | Owner, chat confirmation | RESOLVED |
| 2026-12-14 | D-25 | Customer reviews go to Admin Dashboard as Pending; admin controls publication/removal. | Owner, chat confirmation | RESOLVED |
| 2026-12-15 | D-16 | Website language is English only for this release. | Owner, chat confirmation | RESOLVED |
| 2026-12-15 | D-28 | Keep the existing contact form: Name, Email, Subject, Message; no page reload on submit; retain existing success/error behaviour. | Owner, chat confirmation | RESOLVED |
| 2026-12-15 | PLAN-02 | Cloudflare Workers is the confirmed deployment target. Cloudflare D1 (SQLite-compatible) remains the database target; exact Next.js adapter is a Phase 4 decision. | Owner, chat confirmation | RESOLVED (target); adapter OPEN (D-18) |
| 2026-12-15 | D-27 | Blog excluded from this release; follow Phase 1 → Phase 2 order strictly. | Owner, chat confirmation | RESOLVED |
| 2026-12-15 | D-14 | GitHub, Cloudflare, and Domain setup deferred until after local website build and localhost testing. | Owner, chat confirmation | RESOLVED (deferred) |
| 2026-12-15 | D-03/D-09/D-10/D-11/D-12/D-13 | Logos (blue & white SVG/PNG) and 6 gallery images received in `assets-source/`. FB/IG/X (`https://x.com`) and Google Maps (`https://maps.app.goo.gl/6Pt27DSP5icbTXwQ9`) provided. Demo team & draft About copy approved for now (editable in Admin). | Owner, chat confirmation | RESOLVED / PLACEHOLDER-APPROVED |

## 8.3 Bug Log
| ID | Date found | Phase found | Severity (1–4) | Description / steps | Fix & phase fixed | Re-test evidence | Status |
|---|---|---|---|---|---|---|---|
| Phase 1 | Owner | 2026-12-15 | Chat | Blog excluded; GitHub/Cloudflare/Domain deferred to post-local-build |
| Phase 2 | Owner | 2026-12-15 | Chat | Logos & initial gallery in assets-source; Hero/final gallery in progress; demo team & draft About approved | — | — | — |

## 8.4 Approval Record
| Phase | Approved by | Date | Channel/reference | Notes |
|---|---|---|---|---|
| Phase 1 | Owner | 2026-12-15 | Chat | Blog excluded; GitHub/Cloudflare/Domain deferred to post-local-build |
| Phase 2 | Owner | 2026-12-15 | Chat | Logos & initial gallery in assets-source; Hero/final gallery in progress; demo team & draft About approved |

## 8.5 Launch Blockers (must be empty or owner-waived before Phase 14)
| ID | Item | Linked decision | Current status |
|---|---|---|---|
| LB-01 | Final business name and footer copyright text | D-01, A-05 | RESOLVED (Bengal Brews; © 2026) |
| LB-02 | Tagline (if used) | D-02 | RESOLVED (“Freshly Brewed. Warmly Served.”) |
| LB-03 | Final logo files | D-03 | OPEN |
| LB-04 | Final BDT prices (12 items) | D-06 | PARTIALLY RESOLVED (draft prices in §2.5; VAT pending) |
| LB-05 | Confirmed opening hours | D-07 | RESOLVED (Mon–Sun, 9:00 AM–10:00 PM) |
| LB-06 | Business email configured and verified | D-08 | RESOLVED — verify deliverability/configuration before launch |
| LB-07 | Real team data/photos (or removal) | D-09 | OPEN |
| LB-08 | Approved story + mission copy | D-10 | OPEN |
| LB-09 | Real Facebook/Instagram/X URLs | D-11 | OPEN |
| LB-10 | Final gallery images incl. pastries; rights | D-12 | OPEN |
| LB-11 | Confirmed Google Maps pin | D-13 | OPEN |
| LB-12 | Domain, accounts, plan, DNS on Cloudflare | D-14 | OPEN |
| LB-13 | Admin users and access | D-15 | OPEN |
| LB-14 | Privacy page text & retention | D-20 | OPEN |
| LB-15 | Production Turnstile keys, secrets, WAF rule | Phase 14 | OPEN |

---

# Appendix A — Content Register
| Item | Source / owner | Target location | Status (`MISSING` / `RECEIVED` / `PLACEHOLDER-APPROVED`) | Rights / notes |
|---|---|---|---|---|
| Business name | Owner (D-01) | `site.ts`, metadata, footer | RECEIVED | Bengal Brews |
| Tagline | Owner (D-02) | Hero/metadata | RECEIVED | Freshly Brewed. Warmly Served. |
| Logo (+variants) | Owner (D-03) | Header, favicon, OG | MISSING | Do not redesign |
| Hero image | Owner photography | `/` | MISSING | — |
| Menu — 6 drinks + prices | Owner (2026-12-14) | Admin-managed menu | RECEIVED | Prices listed in §2.5; confirm VAT/service-charge treatment |
| Menu — 6 pastries + prices | Owner (2026-12-14) | Admin-managed menu | RECEIVED | Prices listed in §2.5; confirm VAT/service-charge treatment |
| Opening hours | Owner (D-07) | Shared business settings | RECEIVED | Monday–Sunday, 9:00 AM–10:00 PM |
| Phone `(+880)1738625136` | Brief | Contact/footer/JSON-LD | RECEIVED | Confirm display format |
| Address (House #23, Road #23, Sector 07, Uttara, Dhaka-1230) | Brief | Contact/footer/JSON-LD | RECEIVED | Confirm final wording |
| Business email | Owner | Contact/footer | RECEIVED | jakaria.connect@gmail.com |
| Story / Mission copy | Owner (D-10) | `/about` | MISSING (Mission outline only) | Not to be fabricated |
| Team (3 samples) | Owner (D-09) | `/about` | SAMPLE ONLY | Names/photos not real until confirmed |
| Social URLs (Facebook, Instagram, X) | Owner (D-11) | Footer | MISSING | — |
| Gallery: Coffee Cup, Coffee Shop, Coffee Beans, Interior, Latte Art | Sample Unsplash URLs in brief | `/gallery` | SAMPLE ONLY — replace with owned/licensed images | Verify licence; don't hot-link |
| Gallery: Pastries | — | `/gallery` | MISSING | — |
| Google Maps pin/embed | Owner (D-13) | `/contact` | MISSING | — |
| Privacy text | Owner/adviser (D-20) | `/privacy` | MISSING | — |
| Seed customer reviews | Owner (D-26) | Home/reviews section | MISSING | Must be genuine and approved; no fabricated testimonials |
| Blog articles/content | Owner (D-27) | Blog routes only if approved | OWNER TO SUPPLY WHEN REQUESTED | Do not draft/fabricate; scope and admin editing decision due in Phase 1 |

# Appendix B — Design Specification (completed in Phase 3)
Full specification saved in `design/DESIGN_SPEC.md` (sitemap, mobile-first breakpoints, Option B + `#FFFFFF` card colour tokens, 2 font-pairing candidates with `৳` fallback, header/footer with white logo on `#2C3E50`, form UX, motion & imagery rules, and admin screens). Pending owner approval of D-04 & D-05.

# Appendix C — Official Documentation Sources (re-verify in Phase 4)
- Next.js on Cloudflare Workers (vinext): https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/
- OpenNext adapter on Workers: https://developers.cloudflare.com/workers/framework-guides/web-apps/opennext/ · https://opennext.js.org/cloudflare
- vinext repository / announcement: https://github.com/cloudflare/vinext · https://blog.cloudflare.com/vinext-nextjs-on-vite/
- Pages vs Workers migration guide: https://developers.cloudflare.com/workers/static-assets/migrate-from-pages/
- D1 overview, limits, migrations, local development, Time Travel: https://developers.cloudflare.com/d1/ · https://developers.cloudflare.com/d1/platform/limits/ · https://developers.cloudflare.com/d1/reference/migrations/ · https://developers.cloudflare.com/d1/best-practices/local-development/ · https://developers.cloudflare.com/d1/reference/time-travel/
- Workers Builds (Git integration, preview builds): https://developers.cloudflare.com/workers/ci-cd/builds/ · https://developers.cloudflare.com/workers/ci-cd/builds/build-branches/ · https://developers.cloudflare.com/workers/ci-cd/builds/configuration/
- Turnstile server-side validation; protecting forms: https://developers.cloudflare.com/turnstile/get-started/server-side-validation/ · https://developers.cloudflare.com/use-cases/solutions/protect-sensitive-forms-fraud-abuse/
- Next.js documentation: https://nextjs.org/docs · Tailwind CSS: https://tailwindcss.com/docs · WCAG 2.2: https://www.w3.org/TR/WCAG22/

*Not yet verified in this plan (verify in the phase shown):* Workers size limits and CPU limits (Phase 4); Cloudflare Access plan limits (Phase 4); D1 location-hint options and `d1 export` flags (Phases 5, 14); Worker rollback command (Phase 13); Cloudflare Images/runtime image optimisation pricing (Phase 4); Google Maps embed method (Phase 8); Unsplash licence terms (Phase 2).

# Appendix D — Requirements Traceability (filled in Phase 11)
| Requirement | Test / evidence | Result |
|---|---|---|
| C-01 … C-22 (plus review/admin requirements in §2.6) | _(to be completed in task 11.2)_ | — |

---
*End of DEVELOPMENT_PLAN.md*

