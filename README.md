# Bengal Brews — Freshly Brewed. Warmly Served.

Specialty coffee shop and homemade bakery website in **Uttara, Dhaka, Bangladesh**.

**Live Demo:** [bengalbrews.jakariacd.workers.dev](https://bengalbrews.jakariacd.workers.dev/)

## Tech Stack
- **Framework:** Next.js 16 (App Router) · React 19 · TypeScript
- **Styling & Motion:** Tailwind CSS 4 · Framer Motion
- **Database:** Drizzle ORM (migrations/)
- **Deployment:** Cloudflare Workers via @opennextjs/cloudflare & Wrangler

## Project Structure
`	ext
├── src/                # Application source code
├── public/             # Static assets
├── migrations/         # Database migrations
├── design/             # Design references
├── next.config.ts      # Next.js configuration
├── open-next.config.ts # OpenNext Cloudflare adapter config
└── wrangler.jsonc      # Cloudflare Workers config
`

## Scripts
`ash
npm install
cp .env.example .env
npm run dev        # Start local dev server
npm run typecheck  # Run TypeScript check
npm run lint       # Run ESLint
npm run build      # Production build
`

## Author
**Jakaria Tanim** — [GitHub](https://github.com/jakariatanim) · [LinkedIn](https://www.linkedin.com/in/jakaria-tanim/) · [Email](mailto:jakaria.learn@gmail.com)