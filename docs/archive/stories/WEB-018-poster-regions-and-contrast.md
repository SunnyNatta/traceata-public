# WEB-018: Travel poster: bolder routes, a clearer map and regions

**Epic:** Tools
**Priority:** Should Have
**Status:** Completed
**Depends on:** WEB-007

## Story

As someone who travels mostly within my own country,
I want the travel poster to show my routes boldly on a readable map and to count the regions I visited,
So that my year looks strong as a picture and says something even when I never crossed a border.

## Context

The travel year poster (WEB-007, `/travel-year-poster/`) works, but it looks weak, and for many people it says little:

- the routes are 0.25 % of the poster's shorter side, so they look like hairlines at preview size;
- in Night the country borders (`--contour` `#24324f` on `--navy` `#1b263d`, about 1.1:1) almost vanish, and the land has no fill;
- in Paper the gold routes on cream are about 1.6:1;
- the only place total is **Countries**, which is "1" for anyone who stayed home.

This story owns **the poster's map style (route width, casing, land fill, borders), the region lookup and its bundled data, and the Regions total**. The country lookup stays in `src/data/countries/` and keeps its API: WEB-011 (location history) uses it.

Product law: still no map tiles and no new third party. The region data is Natural Earth (public domain), bundled with the site as one small file per country, and is loaded from the site itself only for countries a track crosses. Nothing is uploaded or stored.

## Acceptance Criteria

**Routes and map**

1. Routes are drawn **0.5 % of the shorter side** wide (twice as thick as before), round caps and joins, **opaque** (translucent gold over the dark casing looked muddy in the browser check), over a **casing** in the look's `--route-casing` that is 0.12 % of the shorter side wider on each side, drawn under every route.
2. Land is **filled**: every country in view is filled with the look's land colour (Night `--surface-raised`, Paper `--surface-sunken`), holes left open (even-odd), and country borders are stroked in `--line-strong` of the look (region borders too, thinner).
3. The look's colours come only from `tokens.css` and are mapped one to one in `palette.ts`. `tests/poster/palette.test.ts` checks every field against its token. Text colours do not change, so poster text stays at WCAG AA contrast against the background.

**Regions**

4. A **region** is a Natural Earth admin-1 unit (state, province, county or department, at Natural Earth's granularity for each country). A region counts when at least **3 points** of the simplified tracks fall inside it, counted across the year's files, as countries do.
5. Region shapes are loaded **only for countries the tracks cross**, one file per country, from the site's own origin. A country without region data (or one whose file fails to load) gives no regions and no error. The poster is still made.
6. On the map, regions **visited** are tinted with the look's `--gold-soft` under the routes, and the region borders of visited countries are drawn as thin lines (the look's `--line-strong`, thinner than country borders) above the land and below the country borders.
7. **Totals**: a **Regions** total ("REGIONS", the count) is added after Countries. When the year's tracks are in **exactly one country**, Regions **replaces** Countries, and the names line under the totals lists the **regions** (ordered by first visit, as countries are) instead of the country. With two or more countries both totals show, and the names line lists countries.
8. With seven totals, rows **balance** (Square and Print: 4 + 3, not 6 + 1; Story: 3 + 2 + 2). The text block still scales down so nothing overlaps the footer.
9. The canvas `aria-label` includes the regions: "…, 1 country, 5 regions: Bavaria, Tyrol…" style. With one country it reads "…, 5 regions: Bavaria, Saxony, …". With several, "…, 3 countries: Germany, Austria, Italy, 7 regions." (names follow the total whose names are listed).

**Page and copy**

10. Credits line: "Country and region borders: Natural Earth." The FAQ "Where do the country borders come from?" becomes "Where do the borders come from?" and mentions regions, and a new FAQ "What counts as a region?" explains admin-1 regions, the 3-point rule and that some countries (for example the United Kingdom and France) are split into counties or departments. The `reference` table gets a **Regions** row.
11. 375 px and 1280 px, Night and Paper site themes: the routes are clearly visible in the preview, land and borders are visible in both looks, axe A/AA clean, no new third-party request in the e2e network log.

## Technical Notes

- Data: `ne_10m_admin_1_states_provinces.geojson`, `nvkelso/natural-earth-vector` tag `v5.1.2`. `scripts/data/build-regions.mjs` (run by hand, never fetches) shares the RDP, rounding and delta-integer encoding with `build-countries.mjs` through `scripts/data/shapes.mjs`, and writes `src/data/regions/<ADM0_A3>.json` keyed by the code in `countries.json`. Record the source in `src/data/regions/README.md`.
- `src/data/shapes.ts` holds the polygon decoding and point-in-shape pieces both lookups share; `src/data/countries/index.ts` keeps its API on top of it. `src/data/regions/index.ts` (Tier 1): `toRegions(json)`, `regionsOf(points, regions, minPoints)`, and a lazy loader per country through `import.meta.glob` so each country is its own chunk.
- Workers are built as ES modules (`vite.worker.format: 'es'` in `astro.config.mjs`) so a worker's dynamic imports stay separate chunks; as IIFE every region file was inlined into the poster worker.
- `summary.ts` gains `regions` per file. The worker loads region files for the file's countries before counting. `totals.ts` gains `regionsVisited`, the `regions` total and `placeNames`. `layout.ts` balances rows.
- `draw.ts` stays Tier 3: land fill, tint, region borders, country borders, casing, routes, back to front.

## Content and SEO

- No new page. `/travel-year-poster/` copy changes as in AC 10. The title and description stay.

## Out of Scope

- Region names in languages other than English.
- Merging Natural Earth's fine units (UK counties, French departments) into larger regions.
- Cities, parks or other places below admin-1.
- Region support in the location history tool (WEB-011).
- Map tiles, labels on the map, or a per-route colour.
