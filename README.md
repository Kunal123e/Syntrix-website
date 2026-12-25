# Syntrix Website

A minimal, monochrome 5-page static website for **Syntrix** (`Syntrix Hub`) built with Vite, React, TypeScript, Tailwind CSS v4, Framer Motion, and self-hosted `@fontsource` fonts (no Google CDN, no backend, no analytics, no tracking cookies, no browser storage).

> **Source note:** All 5 pages now use complete source copy — `b2c-summary.md.txt`, `b2b-pii-notes.md.txt`, `xray-copy.md.txt`, `logo.png.png`, and the CBC Automation copy provided directly in chat. Internal notes ("claims to avoid", credibility checks, failure logs) are excluded from the published site.

---

## Routes

| Path | Page | Source |
|---|---|---|
| `/` | Home / Ecosystem Overview | Prompt + module summaries |
| `/b2c` | Syntrix B2C (with interactive sample preview) | `b2c-summary.md.txt` sections 1–7 |
| `/b2b-pii-engine` | B2B PII Engine (cloud-gate pipeline) | `b2b-pii-notes.md.txt` (website-safe facts only) |
| `/cbc-report-automation` | CBC Report Automation (section 17 order) | CBC Automation copy (sections 1–17) |
| `/xray-assist` | Syntrix X-ray Assist (research preview) | `xray-copy.md.txt` verbatim |

---

## Edit Configuration (`src/siteConfig.ts`)

All contact details and feature flags live in `src/siteConfig.ts` (currently left as placeholders):

- `EMAIL` — displayed in footer, privacy notice, and used by the `mailto:` form fallback.
- `WHATSAPP` — international format digits; shows `[TO CONFIRM]` while placeholder.
- `LINKEDIN` / `INSTAGRAM` — external profile links.
- `GITHUB` — optional; automatically hidden when empty (`''`).
- `FORM_ENDPOINT` — optional HTTPS POST endpoint (e.g. Formspree). When empty, submitting opens a prefilled `mailto:` link (or shows a preview if `EMAIL` is still a placeholder).
- `DOMAIN` — production canonical origin (no trailing slash), used by `scripts/postbuild-seo.mjs` for per-route canonical URLs, Open Graph URLs, `sitemap.xml`, and `robots.txt`.
- `SHOW_SYNX` — defaults to `true`. Setting it to `false` (or building with `SHOW_SYNX=false`) eliminates SYNX reward tabs, balances, table, callout box, and reward wording across `/b2c` at build time via `__SHOW_SYNX__`.
- `LOGO_SRC` — defaults to `'/logo-640.webp'` (responsive AVIF/WebP `srcset` rendered with `mix-blend-mode: screen`; untouched original kept in `assets-original/logo.png`). To switch to a vector logo later, drop it into `/public/logo.svg` and change `LOGO_SRC` to `'/logo.svg'`.
- `CBC_DEMO_VIDEO_SRC` — optional path to the 15-second CBC demo video (e.g. drop `cbc-demo.mp4` into `/public/` and set `'/cbc-demo.mp4'`). Leaves the `[15-SECOND DEMO VIDEO]` placeholder visible while empty.

---

## Edit Copy (`src/content/*.ts`)

All page text lives in `src/content/` so copy can be edited without touching components:

- `src/content/common.ts` — nav links, disclaimers, contact form labels, privacy notice placeholder, SEO titles/descriptions.
- `src/content/home.ts` — Home hero, problem cards, ecosystem diagram labels, module summaries, principles, status board.
- `src/content/b2c.ts` — B2C hero, 3 contribution modes, how it works, sample demo data, planned reward rules, consent panel, B2B bridge.
- `src/content/b2bPii.ts` — B2B PII Engine hero, pipeline stages, 10 identifier categories, messy text notes, testing goals, languages/stack, FAQs.
- `src/content/cbc.ts` — CBC Report Automation copy (sections 1–17, plus short versions in `shortVersions`).
- `src/content/xray.ts` — X-ray Assist verbatim copy and placeholder demo findings.

---

## Run Locally

```bash
npm install
npm run dev
```

Type-check and create a production build (runs Vite + `scripts/postbuild-seo.mjs`):

```bash
npm run typecheck
npm run build
npm run preview
```

---

## Deploy

### Vercel
1. Import this folder (`syntrix-site`) into Vercel.
2. Framework preset: **Vite**.
3. Build command: `npm run build`. Output directory: `dist`.
4. `vercel.json` is already configured to rewrite SPA routes to `/index.html`.

### Netlify
1. Connect the repository or drag-and-drop the `dist` folder.
2. Build command: `npm run build`. Publish directory: `dist`.
3. `public/_redirects` (`/* /index.html 200`) is automatically copied into `dist/` for client-side routes.

---

## File Structure

```text
syntrix-site/
├── assets-original/
│   └── logo.png              # Untouched original copy of logo.png.png (not shipped)
├── public/
│   ├── _redirects
│   ├── logo-640.avif         # Optimized hero/nav logo (640w)
│   ├── logo-640.webp
│   ├── logo-941.avif         # Optimized watermark/OG logo (native 941w)
│   ├── logo-941.webp
│   └── robots.txt
├── scripts/
│   ├── check-placeholders.mjs # Prebuild warning check for [TO CONFIRM] & siteConfig
│   └── postbuild-seo.mjs      # Emits per-route index.html meta, preloads, sitemap.xml, robots.txt
├── src/
│   ├── components/           # Reusable monochrome design-system & interactive demos
│   ├── content/              # All editable page copy & SEO metadata
│   ├── lib/seo.ts            # Runtime document.title / meta updater
│   ├── pages/                # HomePage, B2CPage, B2BPiiPage, CbcPage, XrayPage
│   ├── App.tsx               # Router, route ribbon transition, global drawers
│   ├── index.css             # Tokens, typography, glow/arc effects, reduced motion
│   ├── main.tsx              # Self-hosted @fontsource imports
│   └── siteConfig.ts         # Placeholders & SHOW_SYNX flag
├── index.html
├── package.json
├── tsconfig.json
├── vercel.json
└── vite.config.ts
```

---

## `[TO CONFIRM]` Checklist Before Launch

- [ ] Replace placeholder values in `src/siteConfig.ts`: `EMAIL`, `WHATSAPP`, `LINKEDIN`, `INSTAGRAM`, optional `GITHUB`, `FORM_ENDPOINT`, and `DOMAIN`.
- [ ] Confirm live status of **Syntrix B2C** (currently marked `[TO CONFIRM]` on Home, Status Board, Ecosystem Diagram, and `/b2c`).
- [ ] Add short bios and focus areas for **Krish Rangwani** and **Kunal Kumawat** (`src/content/home.ts`, `teamRoadmap.members`) and confirm Next roadmap phrasing.
- [ ] Confirm live withdrawal/deletion workflow wording on `/b2c`.
- [ ] Confirm Gujarati, Hindi, Sanskrit, English language support goals on `/b2b-pii-engine`.
- [ ] Drop the real 15-second CBC demo video into `/public/` and set `CBC_DEMO_VIDEO_SRC` in `src/siteConfig.ts` (replaces `[15-SECOND DEMO VIDEO]`).
- [ ] Have a qualified professional review and replace `[PRIVACY NOTICE: have a qualified professional review before launch]` and retention periods in `src/content/common.ts`.
- [ ] Optionally add a vector logo at `/public/logo.svg` and update `LOGO_SRC` in `src/siteConfig.ts`.
