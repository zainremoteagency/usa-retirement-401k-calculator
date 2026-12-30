# 401k Calculator USA

Fast, privacy-first U.S. 401(k) retirement savings calculator built with React, TypeScript, Vite, and Tailwind CSS. Designed for zero-backend static deployment on **Cloudflare Workers (Static Assets)** or **Cloudflare Pages** via GitHub.

## Key Features

- **100% Client-Side Calculations**: Live updates on every keystroke/slider move; zero salary or balance data leaves the browser.
- **Employer Match & Auto-Escalation**: Supports match % of contribution, match cap % of salary, annual salary growth, and annual contribution auto-escalation.
- **2026 IRS Limits (Indexed Annually)**: Checks age-based employee deferrals (`$24,500` base, `+$8,000` age 50+ / `$32,500` total, `+$11,250` ages 60–63 / `$35,750` total, `$72,000` overall DC cap) with a non-blocking warning and direct `irs.gov` verification link.
- **Roth vs. Traditional Toggle**: Plain-English tax explanation and Year 1 tax-deferral illustration.
- **Custom SVG Visuals**: Interactive stacked Area/Bar growth chart with inflation-adjusted curve, Donut breakdown, Conservative/Base/Optimistic scenario cards, What-If contribution rate table (`3%–20%`), and collapsible Year-by-Year schedule.
- **Shareable & Printable**: Query-parameter URL sync, Copy Summary, Share URL, and print/PDF stylesheet.
- **SEO & Cloudflare Ready**: Structured JSON-LD (`WebApplication`, `FAQPage`, `BreadcrumbList`), `public/robots.txt`, `public/sitemap.xml`, `public/_headers`, `wrangler.jsonc`, and system font stack.

---

## Deploying to Cloudflare Workers (Recommended) or Pages

### Option A: Cloudflare Workers (Static Assets via `wrangler.jsonc`)

This repository includes `wrangler.jsonc` configured for Cloudflare Workers Static Assets (`directory: "./dist"`, `not_found_handling: "single-page-application"`).

1. **Cloudflare Dashboard Git Integration (Workers Builds)**:
   - Go to **Workers & Pages → Create → Import a repository** and select your GitHub repo.
   - **Build command**: `npm run build`
   - **Deploy command**: `npx wrangler deploy`
2. **CLI Deploy**:
   ```bash
   npm run build
   npx wrangler deploy
   ```

### Option B: Cloudflare Pages via GitHub

1. **Create a Cloudflare Pages Project**:
   - Log in to the [Cloudflare Dashboard](https://dash.cloudflare.com/) and navigate to **Workers & Pages → Create → Pages → Connect to Git**.
   - Select your GitHub repository.
2. **Configure Build Settings**:
   - **Framework preset**: `Vite` (or `None`)
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Node version** (if needed in Environment Variables): `NODE_VERSION = 20`

### Live Site & Canonical Domain URLs

Canonical URLs, Open Graph tags, JSON-LD schemas, `public/sitemap.xml`, and `public/robots.txt` are configured for the live Workers deployment:
- `https://usa-retirement-401k-calculator.zainwebsites.workers.dev/`

If you later attach a custom domain, update that URL in `index.html`, `public/sitemap.xml`, and `public/robots.txt`.

---

## Where to Paste Adsterra Ad Codes

All Adsterra banner slots are centralized in a single file:

- **`src/config/ads.ts`**

Paste your verified Adsterra `<script>` / `<div>` snippets into the `htmlCode` fields for:
- `leaderboardHero` (728×90 responsive, placed below the hero strip)
- `inContentResults` (300×250, placed after the results section)
- `sidebarGuide` (300×600 desktop sidebar in the editorial guide)
- `leaderboardFaq` (728×90 responsive, placed after the FAQ section)

In production (`npm run build`), any slot with an empty `htmlCode: ''` stays cleanly hidden with zero empty placeholder boxes. No popunders, sticky overlays, or social bars are included.

---

## Local Development

```bash
npm install
npm run dev
```

Build and lint check:

```bash
npm run lint
npm run build
```
