# 401k Calculator USA

Fast, privacy-first U.S. 401(k) retirement savings calculator built with React, TypeScript, Vite, and Tailwind CSS. Designed for zero-backend static deployment on **GitHub + Cloudflare Pages**.

## Key Features

- **100% Client-Side Calculations**: Live updates on every keystroke/slider move; zero salary or balance data leaves the browser.
- **Employer Match & Auto-Escalation**: Supports match % of contribution, match cap % of salary, annual salary growth, and annual contribution auto-escalation.
- **2025 IRS Baseline Limits**: Checks age-based employee deferrals (`$23,500` base, `+$7,500` age 50+, `+$11,250` ages 60–63, `$70,000` overall DC cap) with a non-blocking warning and direct `irs.gov` verification link.
- **Roth vs. Traditional Toggle**: Plain-English tax explanation and Year 1 tax-deferral illustration.
- **Custom SVG Visuals**: Interactive stacked Area/Bar growth chart with inflation-adjusted curve, Donut breakdown, Conservative/Base/Optimistic scenario cards, What-If contribution rate table (`3%–20%`), and collapsible Year-by-Year schedule.
- **Shareable & Printable**: Query-parameter URL sync, Copy Summary, Share URL, and print/PDF stylesheet.
- **SEO & Cloudflare Ready**: Structured JSON-LD (`WebApplication`, `FAQPage`, `BreadcrumbList`), `public/robots.txt`, `public/sitemap.xml`, `public/_headers`, and system font stack.

---

## Deploying to Cloudflare Pages via GitHub

1. **Push to GitHub**:
   Create a repository on GitHub and push this project.

2. **Create a Cloudflare Pages Project**:
   - Log in to the [Cloudflare Dashboard](https://dash.cloudflare.com/) and navigate to **Workers & Pages → Create → Pages → Connect to Git**.
   - Select your GitHub repository.

3. **Configure Build Settings**:
   - **Framework preset**: `Vite` (or `None`)
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Node version** (if needed in Environment Variables): `NODE_VERSION = 20`

4. **Update Canonical Domain URLs**:
   Before or after connecting your custom domain, replace `https://401kcalculatorusa.com/` with your live domain in:
   - `index.html` (`<link rel="canonical">`, `og:url`, and JSON-LD URLs)
   - `public/sitemap.xml`
   - `public/robots.txt`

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
