# Site map

The catalogue of everything on traceata.com and where it lives. Read it before building (reuse first, skill `astro-components`); update it in the same change when you create, move, rename or delete a page, component or module.

## 1. Where new code goes

| You are adding…                                      | Put it in                                                                                              | Notes                                                                                       |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| A page                                               | `src/pages/<slug>.astro` + an entry in `PAGES` and `MENU` (`src/site.ts`)                              | `Base` layout; activity and alternative pages use their template                            |
| A blog post                                          | `src/content/blog/<slug>.md`                                                                           | Frontmatter schema in `src/content.config.ts`; laid out by `src/pages/blog/[...slug].astro` |
| A free tool page                                     | `src/pages/<slug>.astro` on `ToolPage` + entries in `PAGES`, `TOOLS`, `MENU` (Free tools, if featured) | Hub and related tools update themselves from `TOOLS`                                        |
| A section used on 2+ pages                           | `src/components/<Name>.astro`                                                                          | Typed `Props`, tokens only, a11y inside                                                     |
| Pure logic (math, parsing, formatting, data shaping) | `src/lib/<name>.ts`                                                                                    | Tier 1: unit test in `tests/`, add the file to `scripts/coverage/tier1-files.txt`           |
| Browser behaviour for one component                  | `<script>` in that component                                                                           | Thin: call into `src/lib` or `src/scripts`; progressive enhancement                         |
| Heavy browser work (file parsing)                    | `src/scripts/<tool>/` + a Web Worker                                                                   | Logic modules are Tier 1                                                                    |
| Static data                                          | `src/data/` (JSON + a typed `index.ts` that validates it)                                              |                                                                                             |
| Site-wide constants, nav, JSON-LD builders           | `src/site.ts`                                                                                          | Single source of truth                                                                      |
| Shared styles                                        | `src/styles/`                                                                                          | Design tokens only in `tokens.css`                                                          |
| Images, video, icons, verification files             | `public/`                                                                                              | Copied as is; version URLs with `?v=YYYYMMDD` when replaced                                 |
| A moved or renamed URL                               | `redirects` in `astro.config.mjs`                                                                      | Old links must keep working                                                                 |
| A browser check                                      | `e2e/*.spec.ts` (committed) or `e2e/scratch/` (throwaway, gitignored)                                  |                                                                                             |

## 2. Pages (`src/pages/`)

| Route                                                                                                                                   | File                         | What it is                                                                                |
| --------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- | ----------------------------------------------------------------------------------------- |
| `/`                                                                                                                                     | `index.astro`                | Home: what Traceata is, how to get it, what's inside                                      |
| `/about/`                                                                                                                               | `about.astro`                | Main features: recording, trip pages, videos, photo sets, navigation                      |
| `/privacy/`                                                                                                                             | `privacy.astro`              | Privacy policy (app and website); minimal footer                                          |
| `/trip-video/`                                                                                                                          | `trip-video.astro`           | Trip videos with photos on the route; example videos                                      |
| `/private-trip-journal/`                                                                                                                | `private-trip-journal.astro` | Pillar page: a private trip journal, no account                                           |
| `/motorcycle-ride-tracker/`, `/hiking-journal/`, `/road-trip-tracker/`, `/paddling-boating-tracker/`, `/flight-passenger-trip-tracker/` | `*.astro`                    | Activity pages on `ActivityPage`                                                          |
| `/strava-alternative/`, `/relive-alternative/`, `/rever-alternative/`, `/scenic-alternative/`                                           | `*-alternative.astro`        | Alternative pages on `AlternativePage`; claims sourced and dated                          |
| `/tools/`                                                                                                                               | `tools.astro`                | Free tools hub: `TOOLS` grouped by `TOOL_GROUPS`, static, no script                       |
| `/gpx-viewer/`                                                                                                                          | `gpx-viewer.astro`           | Free GPX viewer: drop a file, see the route, info panel, charts; processed in the browser |
| `/blog/`                                                                                                                                | `blog/index.astro`           | Blog index (`BlogCard` per post)                                                          |
| `/blog/<slug>/`                                                                                                                         | `blog/[...slug].astro`       | The one post template                                                                     |
| 404                                                                                                                                     | `404.astro`                  | Not found; `noindex`                                                                      |

Redirect stubs for old `*.html` URLs live in `public/`; moved pages are in `redirects` (`astro.config.mjs`).

## 3. Layout and components

| Name                                                                                 | File                                    | Responsibility                                                                                                                                |
| ------------------------------------------------------------------------------------ | --------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `Base`                                                                               | `src/layouts/Base.astro`                | `<head>` (title, description, canonical, OG/Twitter, JSON-LD, fonts, icons, Smart App Banner, analytics), nav, footer                         |
| `SiteNav`                                                                            | `src/components/SiteNav.astro`          | Header row (`inNav` pages) and the hamburger menu (`MENU`); Escape/outside-click close                                                        |
| `SiteFooter`                                                                         | `src/components/SiteFooter.astro`       | Footer columns from `MENU`; `minimal` variant                                                                                                 |
| `ActivityPage`                                                                       | `src/components/ActivityPage.astro`     | Template for activity pages: activities to pick, how a trip goes, slot for features, FAQ, links                                               |
| `AlternativePage`                                                                    | `src/components/AlternativePage.astro`  | Template for "<app> alternative" pages: strengths, side-by-side, moving over, FAQ, sources                                                    |
| `ToolPage`                                                                           | `src/components/ToolPage.astro`         | Template for free tool pages: intro, tool slot, how-to, reference slot, privacy, FAQ, app, related tools; builds WebApplication + FAQ JSON-LD |
| `ToolCard`, `RelatedTools`                                                           | `src/components/*.astro`                | A tool as one link card; the "More free tools" block every tool page ends with                                                                |
| `Faq`                                                                                | `src/components/Faq.astro`              | Questions section; JSON-LD via `faqJsonLd`                                                                                                    |
| `AppStoreBadge`                                                                      | `src/components/AppStoreBadge.astro`    | Apple's official badge, unaltered, 48 px                                                                                                      |
| `PrivacyBadges`                                                                      | `src/components/PrivacyBadges.astro`    | The "private by default" row                                                                                                                  |
| `TripVideoHook`                                                                      | `src/components/TripVideoHook.astro`    | Top-of-page hook: `TRIP_VIDEO` clip or a still                                                                                                |
| `TripClip`                                                                           | `src/components/TripClip.astro`         | Lazy, muted, looping clip with GIF/poster fallbacks and reduced-motion handling                                                               |
| `ExampleVideo`                                                                       | `src/components/ExampleVideo.astro`     | A finished example video with heading and caption                                                                                             |
| `PhoneShots`                                                                         | `src/components/PhoneShots.astro`       | Row of phone screenshots/clips with captions                                                                                                  |
| `PhotoGrid`                                                                          | `src/components/PhotoGrid.astro`        | Square photo grid                                                                                                                             |
| `RouteMap`                                                                           | `src/components/RouteMap.astro`         | Recorded route on the Traceata grid with photo pins (works without JS)                                                                        |
| `BlogCard`                                                                           | `src/components/BlogCard.astro`         | One post on the blog index                                                                                                                    |
| `GpxViewer`                                                                          | `src/components/gpx/GpxViewer.astro`    | GPX viewer stage (map, controls, toast, drop overlay); ships only the drop card until a file opens; script calls `ui/loader.ts`               |
| `GpxDropZone`                                                                        | `src/components/gpx/GpxDropZone.astro`  | Drop card with trail-mark art, reading/progress/error states and the privacy line                                                             |
| `GpxInfoPanel`                                                                       | `src/components/gpx/GpxInfoPanel.astro` | Info panel: header, More menu, units, stats, charts, overlay, lists; phone sheet and side layouts                                             |
| `GpxStatCard`, `GpxProfileCharts`, `GpxRouteColoring`, `GpxLineList`, `GpxSegmented` | `src/components/gpx/*.astro`            | Panel parts: stat tiles, speed/elevation charts, map overlay and legend, track/waypoint lists, segmented radio group                          |

## 4. Modules (TypeScript)

| Module           | File                                                                                                                                                                        | Responsibility                                                                                                                                                                                                | Tier          |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------- |
| Site config      | `src/site.ts`                                                                                                                                                               | `PAGES`, `MENU`, `MENU_LABELS`, `pageById`, App Store IDs, video metadata, `TOOLS`, `TOOL_GROUPS`, `toolById`, `relatedTools`, `toolJsonLd`, `toolsItemListJsonLd`, `faqJsonLd`, `tripVideoJsonLd`, font URLs | 1             |
| Source file      | `src/lib/source-file.ts`                                                                                                                                                    | `sourceFileFor`: page URL → source file, for the sitemap's `lastmod`                                                                                                                                          | 1             |
| Routes           | `src/data/routes/index.ts`                                                                                                                                                  | `toRoute` validates route JSON; the route table for `RouteMap`                                                                                                                                                | 1             |
| Blog             | `src/blog.ts`                                                                                                                                                               | `publishedPosts`: newest first, drafts only in dev                                                                                                                                                            | 2             |
| Content config   | `src/content.config.ts`                                                                                                                                                     | Blog collection schema                                                                                                                                                                                        | 3             |
| GPX parsing      | `src/scripts/gpx/parse.ts`, `stats.ts`, `simplify.ts`, `read.ts`, `worker.ts`                                                                                               | Parse GPX, trip stats (same maths as the app), simplification, `readGpx` result for the viewer; `worker.ts` is the thin Web Worker                                                                            | 1 (worker: 3) |
| GPX viewer maths | `src/scripts/gpx/{speedBands,elevationColor,smoothing,downsample,axis,speedRuns,gradientStops,calloutPlacement,panelDetents,mapPadding,layout,format,markers,statTiles}.ts` | Ports of the app's speed bands, colouring, chart axes/downsampling, callouts, panel detents, map padding, formatting, markers and stat tiles                                                                  | 1             |
| GPX viewer UI    | `src/scripts/gpx/ui/*.ts`                                                                                                                                                   | `loader` (drop card, worker, errors), `viewer` (orchestrator, lazy), `map` (MapLibre), `panel` (detent drag), `charts`, `render`, `lists`, `state`, `palette`, `readFile`                                     | 3             |

## 5. Styles

- `src/styles/tokens.css` — Night (default) and Paper (`prefers-color-scheme: light`) tokens: colours, fonts, radii, shadows.
- `src/styles/landing.css` — shared landing layout: hero, steps, FAQ, comparison, tool cards.
- `src/styles/blog.css` — article body and post meta, on top of `landing.css`.
- Page-specific CSS stays in the page's `<style is:global>` block.

## 6. Tooling

| Piece                 | File                                                                                                |
| --------------------- | --------------------------------------------------------------------------------------------------- |
| Unit tests            | `tests/*.test.ts` (Vitest, `vitest.config.ts`)                                                      |
| Coverage gate         | `scripts/coverage/check.mjs`, `tier1-files.txt`, `baseline.json`                                    |
| Fixtures              | `tests/fixtures/gpx/*` (GPX files for the viewer tests), `tests/gpx/*.test.ts`                      |
| Browser checks        | `e2e/smoke.spec.ts`, helpers `e2e/pages.ts`, static server `e2e/serve.mjs` (`playwright.config.ts`) |
| Lint / format / types | `eslint.config.js`, `.prettierrc.json`, `tsconfig.json`                                             |
| CI and deploy         | `.github/workflows/ci.yml` (verify), `deploy.yml` (Pages + IndexNow)                                |

## 7. Triage shortcuts

- **Wrong title, description or share card** → the page's `Base` props; default image `DEFAULT_OG_IMAGE` in `site.ts`.
- **Nav, menu or footer label** → `PAGES` / `MENU` / `MENU_LABELS` in `site.ts`.
- **Missing or wrong `lastmod`** → `sourceFileFor` (`src/lib/source-file.ts`); CI needs full git history.
- **Old URL 404s** → `redirects` in `astro.config.mjs` or a stub in `public/`.
- **Colour wrong in one theme** → `tokens.css` (Night is `:root`, Paper is the light media query).
- **Text glued to a link** → `compressHTML: false` must stay; check whitespace around inline elements.
- **Video not playing** → `TripClip` fallbacks (GIF, poster, reduced motion).
