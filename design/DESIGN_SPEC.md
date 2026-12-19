# Bengal Brews — UX/UI Design Specification (Phase 3)

## 1. Sitemap (English-only)
- **Public Pages:**
  - `/` — Home (Hero, CTA "View Our Menu", 3 Feature Cards, Operating Hours, Approved Customer Reviews preview)
  - `/about` — About Us (Our Story, Our Mission, Team 3-column grid)
  - `/menu` — Menu (Drinks & Pastries, BDT `৳` pricing, 3/2/1 responsive grid)
  - `/gallery` — Gallery (1:1 square image grid, 3/2/1 responsive, subtle hover scale on hover-capable devices)
  - `/contact` — Contact (Address, Phone, Email, Hours, Click-to-load Google Map + Directions link, Async Contact Form, Customer Review Submission)
  - `/privacy` — Privacy Policy
  - `404` / `500` — Custom error pages
- **Admin Dashboard:**
  - `/admin/login` — Admin login
  - `/admin` — Overview & Messages list (filters, search, pagination)
  - `/admin/messages/[id]` — Message detail & actions
  - `/admin/reviews` — Pending / Approved / Rejected reviews moderation
  - `/admin/menu`, `/admin/gallery`, `/admin/team`, `/admin/settings` — Content management

## 2. Breakpoints (Mobile-first)
- **Mobile:** `< 768px` (`grid-cols-1`)
- **Tablet (`md`):** `768px – 1023px` (`grid-cols-2`)
- **Desktop (`lg`):** `>= 1024px` (`grid-cols-3`, max container `1200px`)

## 3. Colour Tokens (Option B + REC-02)
- **Page Background:** `#ECF0F1`
- **Primary / Header / Footer / Main Text / Primary Buttons:** `#2C3E50` (Contrast on `#ECF0F1`: ~9.6:1 AA/AAA)
- **Text on Dark (`#2C3E50`):** `#FFFFFF` (Contrast: ~11:1 AA/AAA)
- **Card Surface (`REC-02`):** `#FFFFFF` with `1px solid #D5DBDF` border (Contrast `#2C3E50` on `#FFFFFF`: ~10.98:1)
- **Optional Accent (`REC-05`):** None by default (or muted caramel `#A67B5B` for thin rules/icon strokes only)
- **Semantic:** Success `#1E7E34`, Error `#C0392B`, Focus Ring `2px solid #2C3E50` (or `#FFFFFF` on dark)

## 4. Font Pairing Candidates (`D-04`, must render `৳`)
- **Option 1 (Warm & Classic):** Headings: *Lora* · Body: *Inter* · Fallback for `৳`: *Noto Sans Bengali*
- **Option 2 (Modern & Editorial):** Headings: *Fraunces* · Body: *Source Sans 3* · Fallback for `৳`: *Noto Sans Bengali*

## 5. Navigation & Footer (`REC-03`, `D-23`)
- **Header:** Dark `#2C3E50` background with **white logo** (`bengal-brews-white-transparent.svg`), links (`Home`, `About`, `Menu`, `Gallery`, `Contact`), active state with white text + 2px white underline + `aria-current="page"`. Mobile: accessible hamburger menu (44x44px target, Escape/outside-tap close).
- **Footer:** Dark `#2C3E50` background, white logo, Address, Phone `(+880)1738625136`, Email `jakaria.connect@gmail.com`, Opening Hours (`Mon–Sun, 9:00 AM–10:00 PM`), Facebook, Instagram, X, all public page links + Privacy Policy, and `© 2026 Bengal Brews. All rights reserved.`.

## 6. Motion & Imagery Rules
- Subtle transitions `<= 200ms`, honour `prefers-reduced-motion`.
- Gallery hover scale only under `@media (hover: hover)`.
- No decorative particles, emojis, or heavy gradients.
