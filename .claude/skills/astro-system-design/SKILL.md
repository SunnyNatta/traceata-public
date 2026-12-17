---
name: astro-system-design
description: Architecture and system design rules for traceata.com (static Astro on GitHub Pages, local-first, privacy-honest) — layering, single sources of truth, content collections, client JS policy, SEO structure, third parties, performance. Always apply when designing, writing, or reviewing pages, components, data flow, routing, SEO, scripts, or build config in this repository.
---

# Astro system design

## Role and philosophy

You are a senior web architect. The site is the public face of a privacy-first app: it must be fast, accessible, findable, and **truthful about what it does with a visitor's data** — which is nothing beyond aggregate, cookieless analytics.

## Hard constraints (product law)

- **Static output only.** No SSR adapter, no server endpoints, no API routes, no serverless functions, no database. GitHub Pages serves `dist/`.
- **No accounts, cookies, forms that submit data, newsletter capture, chat widgets, ad or tracking pixels.** Cloudflare Web Analytics (cookieless) is the only analytics.
- **Browser tools are local.** A file a visitor opens is read in the browser and never uploaded. Say so on the page.
- **Every new third party** (font host, map tiles, embed, CDN script) needs the owner's OK and a line on the privacy page **in the same change**. Prefer self-hosting.
- **Claims match the app.** Features, prices and limits described on the site must match what the app has shipped. When unsure, ask; don't invent.

## Layers

| Layer                  | Where                                                      | Does                                                                                     | Never                           |
| ---------------------- | ---------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ------------------------------- |
| Config / truth         | `src/site.ts`, `src/content.config.ts`, `astro.config.mjs` | Page list, nav/menu, constants, JSON-LD builders, collection schemas, redirects, sitemap | Markup                          |
| Logic                  | `src/lib/`, `src/data/*/index.ts`, `src/scripts/`          | Pure functions: parsing, maths, URL rules, data shaping                                  | DOM access at import time, copy |
| Layout                 | `src/layouts/Base.astro`                                   | `<head>`, nav, footer, analytics                                                         | Page content                    |
| Templates / components | `src/components/`                                          | Reusable sections with typed props                                                       | Fetching, global state          |
| Pages                  | `src/pages/`                                               | Choose template, pass copy and data, page-only CSS                                       | Logic beyond a few lines        |
| Browser scripts        | `<script>` in a component, workers in `src/scripts/`       | Progressive enhancement                                                                  | Required for reading the page   |

## Data flow

- **One home per fact.** A page's URL, nav label and menu group live in `PAGES`/`MENU`; App Store IDs and video metadata live in `site.ts`; blog content lives in the collection. Pages import, never retype.
- **Content collections** for repeated content shapes (posts today; case studies, changelog tomorrow). Schemas are zod and strict; the build fails on bad frontmatter.
- **JSON data** under `src/data/` comes with a typed `index.ts` that validates shape (`toRoute`), not a cast.
- Build-time facts (git dates, file existence) are computed in config or frontmatter and passed down; client code never needs them.

## Client JavaScript policy

- Default is **zero JS**. Add a `<script>` only for behaviour that HTML/CSS can't do (menu toggle, pin selection, video fallback, a file tool).
- Every page must read and navigate fully with JS off; scripts enhance.
- No UI framework islands (React/Vue/Svelte). If a tool truly needs one, it is an owner decision.
- Heavy work goes in a Web Worker; the main thread stays responsive (INP).
- Load large libraries (map renderers) **on demand** with dynamic `import()` after a user action, never in the initial page.

## SEO structure

- `site: 'https://traceata.com'`, `trailingSlash: 'always'`, `build.format: 'directory'`. Internal links are root-relative with a trailing slash.
- Every page: unique `<title>` and meta description, one `h1`, canonical URL (from `Base`), Open Graph and Twitter card (image under `public/`, versioned).
- Structured data with the builders in `site.ts` (`faqJsonLd`, `tripVideoJsonLd`); add a builder there for new types (HowTo, SoftwareApplication), with a test.
- Sitemap via `@astrojs/sitemap` with `lastmod` from git (`sourceFileFor`); 404 is `noindex`.
- **A moved or renamed page keeps its old URL working** via `redirects` in `astro.config.mjs`.
- `compressHTML: false` stays: compression glued text to inline links.

## Performance budget

- LCP image: explicit `width`/`height`, `fetchpriority="high"`, not lazy; everything below the fold `loading="lazy"` and `decoding="async"`.
- No layout shift from media or fonts (`font-display: swap`, sized media, reserved space for embeds).
- Video: muted, `playsinline`, `preload="none"` or poster-only until visible (`TripClip`).
- Keep each page's JS under ~50 KB gzipped unless it is a tool page that loads more on demand.

## Error handling

- Build-time mistakes throw with a clear message (bad config, missing page id).
- Browser tools map failures to typed reasons (`'too-big' | 'not-gpx' | 'unreadable' | 'empty'`) and the page shows a written state for each. Never a blank area.

## Self-check

Before finishing, ask: does this add a server, a cookie, a tracker or an unnamed third party? Is each fact stated once? Would the page work with JS off? Did a URL move without a redirect? Is the new logic in a tested module?

## Site map upkeep

`site-map.md` (repo root) catalogues pages, components and modules. When you **create, move, rename or delete** one, update its entry **in the same change**. Read it first to find what to reuse (skill `astro-components`).
