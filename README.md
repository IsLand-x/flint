# Octo Landing

Lightweight, static, multilingual, SEO-first landing site for **Octo — Windows App Launcher** (Rust + GPUI).

## Highlights

- **Pure Static HTML (Zero Client JS)**: Built with [Astro](https://astro.build/) (`output: 'static'`). Navigation, language switcher, and FAQ all use native HTML elements (`<details>`, `<a>`) so crawlers and browsers render instantly with zero hydration overhead.
- **European + Chinese i18n Subdirectory Routing**:
  - `/` — English (default / `x-default`, UK, IE, Nordics, global)
  - `/de/` — Deutsch (DE / AT / CH)
  - `/fr/` — Français (FR / BE / CH)
  - `/es/` — Español (ES)
  - `/it/` — Italiano (IT)
  - `/nl/` — Nederlands (NL / BE)
  - `/pl/` — Polski (PL)
  - `/zh-cn/` — 简体中文 (CN)
- **3 High-Intent SEO Pages per Locale (24 static pages total)**:
  - `/` — Core landing page (`SoftwareApplication` + `FAQPage` JSON-LD)
  - `/alfred-alternative-windows/` — Objective comparison vs PowerToys Run / Command Palette, Raycast Windows, and Flow Launcher (`BreadcrumbList` JSON-LD)
  - `/benchmarks/` — Architecture & performance targets (`BreadcrumbList` JSON-LD)
- **Crawler & Search Engine Ready**:
  - Complete `<link rel="canonical">` and bidirectional `<link rel="alternate" hreflang="...">` + `x-default`
  - Auto-generated `/sitemap-index.xml` and `/sitemap-0.xml` with `xhtml:link` hreflang alternates
  - Auto-generated `/robots.txt` pointing to the sitemap
  - `/llms.txt` structured summary for AI search crawlers
  - Zero third-party fonts or trackers (GDPR-friendly out of the box in Europe)

## Development

```powershell
pnpm install
pnpm dev
```

## Production Build

Set `SITE_URL` to your production domain before building so `canonical`, `hreflang`, `og:url`, `robots.txt`, `llms.txt`, and `sitemap-index.xml` all use the exact domain:

```powershell
$env:SITE_URL="https://your-domain.com"
pnpm build
pnpm preview
```

Deploy the generated `dist/` directory directly to **Cloudflare Pages**, **Vercel**, **Netlify**, or **GitHub Pages**.

## Analytics (PV / UV / Downloads — EU GDPR Friendly)

All supported analytics options are **cookieless** (no EU cookie banner required) and emit **0 bytes of JS** when unset:

1. **Umami (Recommended for PV + UV + Download Clicks + Country/Language)**
   - Free Cloud tier (100k events/mo) or self-hosted Docker.
   - Set `PUBLIC_UMAMI_WEBSITE_ID` (and optionally `PUBLIC_UMAMI_SCRIPT_URL`).
   - All download buttons already carry `data-umami-event="download_click"`, `data-umami-event-locale`, and `data-umami-event-placement` (`header` / `hero` / `bottom_cta` / `comparison`).
2. **Cloudflare Web Analytics (Free PV / UV / Core Web Vitals)**
   - Set `PUBLIC_CF_BEACON_TOKEN`.
3. **Plausible Analytics (Cookieless PV / UV + Download Click Goals)**
   - Set `PUBLIC_PLAUSIBLE_DOMAIN`. All download buttons carry `plausible-event-name=download_click`.
4. **Real GitHub Releases Download Count**
   - Run `pnpm stats:downloads` locally to inspect actual `.exe` installer and `.zip` portable download counts from GitHub Releases (uses `gh` CLI for private repos, or public GitHub API).

## Adding Another European Language (e.g. `pt`, `sv`, `cs`)

1. Add the locale code and metadata in `src/i18n/config.ts` and `astro.config.mjs`.
2. Create `src/i18n/<locale>.ts` implementing `Dictionary`.
3. Register it in `src/i18n/index.ts`.
4. Run `pnpm build` — all 3 pages, `hreflang` links, language switchers, and `sitemap` entries update automatically.
