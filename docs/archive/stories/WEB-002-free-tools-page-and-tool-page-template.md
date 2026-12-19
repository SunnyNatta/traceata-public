# WEB-002: Free tools page and tool page template

**Epic:** Tools
**Priority:** Must Have
**Status:** Completed
**Depends on:** —

## Story

As someone who found one free Traceata tool, or who is looking for one,
I want one page that lists every free tool, and every tool page built the same way,
So that I can find the tool I need and trust that each one keeps my files on my device.

## Context

Today there is one tool, the GPX viewer (`/gpx-viewer/`, WEB-001). Its page (`src/pages/gpx-viewer.astro`) writes its own layout by hand: intro (kicker, `h1`, dek), the tool, "How to …" steps, a reference table, "Private by design", the FAQ, an app section and three related links. Its `WebApplication` JSON-LD is written inline in the page. The menu has a **Free tools** group holding only `gpx-viewer`.

WEB-003 to WEB-015 turn the viewer into a GPX workspace (with landing pages for trimming, merging, splitting, cleaning and converting, and a Photos mode) and add photo, history and planning tools. Every one of those pages needs the same shell. Without a shared one, each would copy the viewer page's markup, which the site's component law forbids (skill `astro-components`: "a page never copies another page's markup"). This story builds the shared pieces **once** and moves the GPX viewer page onto them, with **no visible change to the viewer**:

1. a **`/tools/` hub page** listing every live tool, grouped;
2. a **`TOOLS` registry** in `src/site.ts` (single source of truth for tool names, one-line summaries, groups and order);
3. a **`ToolPage.astro` template** (like `ActivityPage` and `AlternativePage`) for every tool page;
4. a **`RelatedTools.astro`** block that every tool page ends with;
5. a **`toolJsonLd()`** builder in `src/site.ts` for the `WebApplication` structured data.

This story owns **the hub page, the registry, the tool page template, the related-tools block and the JSON-LD builder**. It adds no tool. Each later tool story adds its page to `PAGES`, `TOOLS` and the menu in its own change. The file drop zone, file reading and download helpers that the file tools share are WEB-003.

Product law: the hub is a static page with no script. It contacts no third party.

## Acceptance Criteria

**Registry**

1. `src/site.ts` exports `type ToolGroup = 'gpx' | 'photos' | 'plan' | 'history'` and `TOOL_GROUPS: { id: ToolGroup; heading: string; intro: string }[]` in this order and with this copy:
   - `gpx` — heading **GPX files**, intro "View, trim, join, split, clean and convert GPS tracks."
   - `photos` — heading **Photos**, intro "See where a photo was taken, hide it, or add it from your track."
   - `history` — heading **Your travel history**, intro "Turn years of tracks and location history into maps and numbers."
   - `plan` — heading **Plan a trip**, intro "Quick sums for hikers, riders and anyone racing the sunset."
2. `src/site.ts` exports `TOOLS: { id: PageId; name: string; summary: string; group: ToolGroup; featured?: true }[]`. In this story it holds one entry: `{ id: 'gpx-viewer', name: 'GPX viewer', summary: 'See a GPX file on a map with distance, time, speed, climb and charts.', group: 'gpx', featured: true }`.
3. `toolById(id)` returns the entry and throws for an id that isn't in `TOOLS` (a build-time mistake, like `pageById`).
4. A unit test fails the build when a `TOOLS` id is missing from `PAGES`, when two `TOOLS` entries share an id, when a summary is longer than 90 characters or doesn't end with a full stop, or when a `TOOLS` id is missing from the menu's **Free tools** group (or the reverse: a menu Free tools item, other than `tools` itself, isn't in `TOOLS`).

**Hub page `/tools/`**

5. `src/pages/tools.astro` exists, is in `PAGES` as `{ id: 'tools', href: '/tools/', nav: 'Free tools', footer: 'Free tools' }` and in `PageId`.
6. The page shows the kicker **Free tools**, the `h1` **Free tools for your trips, and nothing leaves your device.** and the dek: "Small tools for GPS tracks, photos and trip planning. They run in your browser: your files are never uploaded, there's no account, and nothing is kept when you close the page."
7. Below the intro, one `section` per `TOOL_GROUPS` entry that has at least one tool, in `TOOL_GROUPS` order, with an `h2` (the heading), the intro line, and one `ToolCard` per tool of that group in `TOOLS` order. A group with no tool is not rendered (so today only **GPX files** shows).
8. A `ToolCard` is a single link (the whole card is the `<a>`) to the tool's `href`, showing the tool's `name` as a bold line and its `summary` below; its accessible name is the tool name followed by the summary. Cards sit in a grid: one column below 640 px, two columns from 640 px, three from 1024 px; every card is at least 44 px tall and has the site's visible focus ring.
9. After the groups, a "Private by design" section with this copy: "Every tool here reads your files in your browser. Nothing is uploaded, stored or sent to us or anyone else. Tools with a map load map tiles from OpenFreeMap; the tile server sees which area you are looking at, never your file. See the [privacy policy](/privacy/)."
10. The page ships **no client JavaScript** of its own (checked in the e2e network log: no script request other than Cloudflare Web Analytics and the site's shared scripts that every page loads).

**Menu, nav and footer**

11. `MENU`'s **Free tools** group becomes `['tools', 'gpx-viewer']`: `tools` first, labelled **All free tools** via `MENU_LABELS`, then the featured tools (`featured: true` in `TOOLS`) in `TOOLS` order. The menu never lists more than five tools under Free tools; tools without `featured` are reached through the hub.
12. **MVP:** the header row keeps its current items (`inNav` unchanged). Swapping the header's **GPX viewer** for **Free tools** is an owner decision for later.
13. The footer lists **Free tools** (it follows `PAGES` order: put `tools` right before `gpx-viewer`).

**Tool page template**

14. `src/components/ToolPage.astro` renders, in this order:
    - the intro: kicker, `h1`, dek (props `kicker`, `heading`, `dek`);
    - a `<section class="tool" aria-label={toolLabel}>` holding the default slot (the tool itself);
    - a "How to" section: `h2` from prop `howToHeading`, then an ordered list from prop `steps: { title: string; body: string }[]` (rendered like the viewer's `.steps` list: bold title, then the body);
    - an optional named slot `reference` (for a table such as the viewer's "What the numbers mean"); nothing is rendered when it's empty;
    - "Private by design": `h2` **Private by design** and the paragraphs from prop `privacy: string[]`, followed by the fixed sentence "See the [privacy policy](/privacy/)." as its own paragraph;
    - the FAQ (`Faq` component with prop `faqs`);
    - an app section: `h2` from prop `app.heading`, paragraph `app.body` and the link **Get Traceata on the App Store** (`APP_STORE_URL`);
    - `RelatedTools` (prop `current: PageId`).
15. `ToolPage` passes `title`, `description`, `og`, `current` and the JSON-LD to `Base`. The JSON-LD is an `@graph` of `toolJsonLd(...)` and `faqJsonLd(faqs)`, built inside the template, so a tool page only passes its data.
16. `RelatedTools` shows the `h2` **More free tools** and up to three `ToolCard`s: first the other tools in the current tool's group (in `TOOLS` order), then tools from other groups in `TOOLS` order, never the current tool; then the link **See all free tools** to `/tools/`. The pick is a pure function `relatedTools(current, tools, count = 3)` in `src/site.ts`.
17. `toolJsonLd({ name, path, description, requirements })` returns `{ '@type': 'WebApplication', name, url: 'https://traceata.com' + path, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any (runs in the browser)', browserRequirements: requirements, description, isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, publisher: { '@type': 'Organization', name: 'Traceata', url: 'https://traceata.com/' } }`. `requirements` is optional; when it's missing, `browserRequirements` is left out.

**GPX viewer moved onto the template**

18. `src/pages/gpx-viewer.astro` uses `ToolPage`. Its intro, steps, the "What the numbers mean" table (in the `reference` slot), privacy copy, FAQ and app section keep their exact current text. Its old "Keep your trips with your photos" `.related` link row (import post, Strava, trip video) is replaced by the app section (same paragraph) plus `RelatedTools`; the import-post link moves into the app paragraph: "… imports GPX, KML and FIT files and Apple Health workouts ([how to bring old trips in](/blog/import-gpx-fit-apple-health/)), and puts the photos you took on the route."
19. The viewer's JSON-LD output is **byte-for-byte equal** to today's (a unit test compares `toolJsonLd` for the viewer with today's inline object, with `browserRequirements: 'Requires a browser with WebGL for the map'`).
20. The viewer still works exactly as before: `e2e/smoke.spec.ts` and the viewer's own browser checks pass unchanged.

**Quality**

21. At 375 px and 1280 px, in Night and Paper, `/tools/` and `/gpx-viewer/` have no sideways scroll, pass axe WCAG 2.2 A/AA with no serious or critical violations, and the cards' text contrast is at least 4.5:1.
22. `/tools/` passes the smoke checks: HTTP 200, one `h1`, title ≤ 65 characters, description 25–160 characters, canonical `https://traceata.com/tools/`, in the sitemap.

## Technical Notes

- **Files to add:** `src/pages/tools.astro`, `src/components/ToolPage.astro`, `src/components/ToolCard.astro` (props `name`, `summary`, `href`), `src/components/RelatedTools.astro` (prop `current: PageId`).
- **Files to change:** `src/site.ts` (`PageId`, `PAGES`, `MENU`, `MENU_LABELS`, `TOOL_GROUPS`, `TOOLS`, `toolById`, `relatedTools`, `toolJsonLd`), `src/pages/gpx-viewer.astro`, `site-map.md` (new page row, new components, `TOOLS` in the Site config row, and a "Where new code goes" row: "A free tool page → `src/pages/<slug>.astro` on `ToolPage` + entries in `PAGES`, `TOOLS`, `MENU` (Free tools, if featured)").
- Model `ToolPage` on `ActivityPage.astro` / `AlternativePage.astro`: typed `interface Props`, shared CSS in `src/styles/landing.css` (it already has `.intro`, `.steps`, `.section`, `.compare`); add `.tool-grid` and `.tool-card` rules there, tokens only (`--surface-raised`, `--line`, `--ink`, `--ink-muted`, `--radius-lg`, `--focus-ring`). The viewer's `.gpx-tool { padding: 8px 0 44px }` moves into the template as `.tool`.
- The card's accessible name: put the name in a `<b>` and the summary in a `<span>` inside the `<a>`; no `aria-label` needed.
- `relatedTools(current, tools, count)` takes the list as a parameter so the test can pass a made-up registry with several groups (today's `TOOLS` has one entry).
- **Tests (Tier 1, `tests/site.test.ts`):** registry rules (AC 4), `toolById` throws, `relatedTools` ordering (same group first, other groups next, never current, `count` respected, fewer tools than `count`), `toolJsonLd` with and without `requirements`, viewer JSON-LD equality (AC 19).
- **Browser (Tier 2):** the smoke suite picks `/tools/` up from `PAGES` by itself. Add `e2e/tools.spec.ts`: the hub shows one card per `TOOLS` entry with the right `href`; groups without tools aren't rendered; the menu's Free tools group lists **All free tools** first; `/gpx-viewer/` ends with **More free tools** and **See all free tools**.
- Run skill `browser-verify` at 375 px and 1280 px, Night and Paper, for both pages.

## Content and SEO

- URL: `/tools/`. Title: "Free GPX and Trip Tools, No Upload | Traceata" (45 characters). Description: "Free browser tools for GPX files, photo locations and trip planning. Your files never leave your device: no upload, no account, nothing kept." (141 characters). `h1` as in AC 6.
- Structured data: an `ItemList` of the tools (`itemListElement` of `ListItem` with `position`, `name`, `url`), built by `toolsItemListJsonLd(TOOLS)` in `src/site.ts` (unit-tested), so it stays in step with the registry.
- Open Graph: type `website`, title "Free trip tools that never upload your files", description as the meta description, image `DEFAULT_OG_IMAGE`.
- Internal links in: menu (**All free tools**), footer, every tool page's **See all free tools**. Out: one card per tool.
- No redirects (new URL).

## Out of Scope

- Any new tool (WEB-003 onward add themselves to `TOOLS`).
- Search or filters on the hub.
- Changing the header row (AC 12).
- The GPX workspace, its landing pages and the shared drop zone, file reading and download helpers (WEB-003). A workspace landing page is an ordinary `ToolPage` whose tool slot holds `GpxWorkspace`.
- Tool icons or illustrations on the cards (a later design story if wanted).
