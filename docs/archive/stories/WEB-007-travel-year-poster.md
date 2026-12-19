# WEB-007: Travel year poster from GPX files

**Epic:** Tools
**Priority:** Must Have
**Status:** Completed
**Depends on:** WEB-002, WEB-003

## Story

As someone with a year's worth of GPX files from rides, hikes and trips,
I want to drop them all in and get a poster of every route with my totals and the countries I crossed,
So that I can share my year as one picture, made on my own device, without handing my tracks to a website.

## Context

Year-in-review images are shared widely at the end of each year. Today they come from platforms that hold your data. This story adds `/travel-year-poster/`: drop up to 1,000 GPX files, pick a year and a look, and download a PNG.

New pieces:

- `src/scripts/poster/` — the totals (`totals.ts`), map projection and fitting (`projection.ts`), layout (`layout.ts`) and the canvas drawing (`draw.ts`);
- a **country lookup** with bundled border data, `src/data/countries/`. WEB-011 (location history) reuses it.

It reuses WEB-003's kit (`FileDropZone`, `attachDropZone`, `readBytes`, `downloadBlob`, `outputFileName`, and `keepMask` / `zoneCentre` from `trim.ts` for the privacy trim) and the viewer's `parseGpx`, `tripStats` and `simplifyIndices`.

This story owns **the poster page, poster logic and the country lookup**.

Product law: files never leave the device. **No map tiles** are used: the poster is drawn from the tracks and the bundled borders only, so the page contacts no third party except fonts and analytics, as every page does. The border data is Natural Earth (public domain), credited on the page. Nothing is stored.

## Acceptance Criteria

**Adding files**

1. Drop zone: **Drop your GPX files here**, button **Choose GPX files**, `multiple`, plus **Add more files**. Fine print: "Your files are read in this browser. They are never uploaded and nothing is kept."
2. Limits: 1,000 files, 500 MB in total, 100 MB per file, with messages in the style of WEB-004 AC 3 ("Only 1,000 files can go on one poster. <n> files were not added." / "These files add up to more than 500 MB, which is more than the poster can read. <n> files were not added.").
3. Files are read one at a time in a worker. Progress reads "Reading <k> of <n> files…" with a progress bar. Each file is reduced at once to what the poster needs: per track, the simplified line (`simplifyIndices` with a per-file budget of 2,000 points), its stats (`tripStats`), its first point time, and its country codes (AC 10). The full text is then dropped, so memory stays small.
4. Files that fail are counted, not listed one by one: "<k> files couldn't be read and were left out." with a **Show which** disclosure (`<details>`) listing the names and reasons.

**Choosing what's on it**

5. **Year** select: every calendar year that has at least one file (by the file's first point time, in the file's own UTC offset when it names one, else the device's zone), newest first, plus **All years**. Default: the year with the most files. Files without times are only on **All years**, and the select's hint says "<k> files without times only appear on All years."
6. **Title**: a text input, max 40 characters, default "My <year> in motion" (or "My trips" for All years). **Subtitle**: max 60 characters, default empty.
7. **Look**: `GpxSegmented` with **Night** (navy background `--navy`, routes `--gold`, borders `--contour`) and **Paper** (cream background `--cream`, routes `--route` Paper value, borders `--line-strong` Paper value). The poster always uses the chosen look's colours, whatever the site's theme. The colours are read from `tokens.css`, both themes, at build time (a small exported map in `src/scripts/poster/palette.ts`, tested against `tokens.css` so they can't drift apart).
8. **Size**: `GpxSegmented` with **Square** (2160 × 2160 px), **Story** (1080 × 1920 px) and **Print** (A3 portrait at 200 dpi: 2339 × 3307 px). Default **Square**.
9. **Hide the start and end of each track** checkbox, **on** by default, hint "Leaves out 200 m at each end, so the poster doesn't show where you live." It uses WEB-003's zone logic: a 200 m zone around each track's first and last point, centres offset at random.

**What the poster shows**

10. **Countries**: a country counts when at least **3 points** of the simplified tracks fall inside it (so a border-hugging road doesn't add a neighbour). Point-in-polygon with bounding-box prefilter on the bundled borders. The list is ordered by first visit (earliest point time; untimed after, by name). English names from the data (`NAME_EN`).
11. **Totals**, shown on the poster in the visitor's units (`format.ts`, with a units control): **Distance** (sum), **Climb** (sum of `elevationGainMeters`), **Moving time** (sum of `movingSeconds`, only from timed files; shown as "312 h"), **Days on the move** (distinct local dates with points), **Trips** (number of files), **Countries** (count). A total that's 0 because the files lack the data (no times, no elevation) is left off the poster, not shown as 0.
12. **Layout** (all sizes): an outer margin of 6 % of the shorter side; the map area takes the top 66 % (Square, Print) or 62 % (Story); under it, the title (serif, Newsreader 600), the subtitle, then a row (Story: two rows) of up to six totals, each a big number with a small overline label; then the country names joined with " · " in up to two lines (cut with "+ <k> more" if longer); at the bottom-right corner, a small trail mark and "traceata.com" in `--ink-faint` of the look, 1.5 % of the shorter side high.
13. **Map drawing**: every route of the chosen year, drawn with round caps and joins at a width of 0.25 % of the shorter side, with 70 % opacity so busy places glow brighter; on top of the borders of the countries the tracks touch (and their neighbours whose bounds intersect the view) as thin `--contour` lines; no fill, no labels. The projection is Web Mercator, fitted to the tracks' bounds with 6 % padding, and keeps the aspect ratio of the map area. When the tracks span more than 180° of longitude, or the fit would make the world smaller than the map area, the whole world is shown in Equal Earth instead, and a unit test fixes which one a given set of bounds gets.
14. A live preview (the same drawing at the size of the preview box, at device pixel ratio) updates within 300 ms of any change, without blocking typing (redraws are debounced and run off a `requestAnimationFrame`).

**Download**

15. **Download poster (PNG)** draws the poster at full size on an `OffscreenCanvas` where supported (else a hidden canvas) and saves `outputFileName(title, size, 'png')`, e.g. "My 2026 in motion-square.png". The PNG has the exact pixel size of AC 8.
16. Before drawing text, the page waits for the poster fonts with `document.fonts.load('600 64px Newsreader')` and `document.fonts.load('500 24px <site sans>')`. If they fail to load within 3 s, it draws with the system serif and sans, and the poster is still made.
17. Where `navigator.canShare({ files })` works, **Share…** opens the share sheet with the PNG.
18. The preview has a text alternative: the canvas has `role="img"` and an `aria-label` built by `posterDescription(totals, countries, year)`, e.g. "Poster: My 2026 in motion. 4,210 km, 38,400 m of climb, 41 days on the move, 23 trips, 6 countries: Germany, Austria, Italy, Switzerland, Slovenia, Croatia."

**Quality**

19. Keyboard: every control and button, focus visible. 375 px: controls stack above the preview; preview keeps the poster's aspect ratio and fits the width; no sideways scroll; 1280 px: controls left, preview right. Night and Paper site themes; axe A/AA clean.
20. 500 GPX files totalling 300 MB (generated) are read in under 60 s on the e2e desktop project with the page responsive (no long task over 200 ms), and memory after reading stays under 300 MB (Chrome `performance.memory` in the e2e test, Chromium only).
21. The page loads no third-party resource other than the site's fonts and analytics (no tiles), checked in the e2e network log.

## Technical Notes

### Country data (`src/data/countries/`)

- Source: Natural Earth **1:50m Admin 0 – Countries** (public domain), GeoJSON from the `nvkelso/natural-earth-vector` repository (`geojson/ne_50m_admin_0_countries.geojson`), pinned to a release tag in the build script.
- `scripts/data/build-countries.mjs` (plain JS tool script, run by hand, output committed): reads the file from a path given on the command line (the maintainer downloads it; the script doesn't fetch), keeps `ADM0_A3`, `NAME_EN`, `CONTINENT`, simplifies each ring with the same RDP as `simplify.ts` at 0.02° tolerance, drops rings with fewer than 4 points, rounds coordinates to 3 decimals, and writes `src/data/countries/countries.json` (target under 450 KB raw, about 150 KB gzipped). Record the source URL, tag and date at the top of `src/data/countries/README.md`.
- `src/data/countries/index.ts` (Tier 1): `toCountries(json)` validates the JSON (shape, ring closure, numeric ranges) and returns `{ code, name, bbox, polygons }[]`; `countryAt(lon, lat, countries)` uses the bbox then ray casting with holes; `countriesOf(points, countries, minPoints = 3)`. Lazy: the worker `import()`s the JSON on first use, so the page itself doesn't ship it.
- Tests: Berlin → DEU, Lake Constance shore points (DEU/AUT/CHE), a test that lists which microstates (Vatican City, Monaco, San Marino, Liechtenstein, Andorra) the simplified data still finds and which fall into a neighbour, so the behaviour is written down, a point at sea → null, a polygon with a hole (Lesotho in South Africa) → LSO not ZAF, antimeridian (Fiji, Chukotka).

### Poster logic (`src/scripts/poster/`, Tier 1 except `draw.ts`)

- `totals.ts`: `yearOf(fileStart, offsetMinutes, deviceZone)`, `yearsOf(files)`, `filesForYear(files, year | 'all')`, `posterTotals(files, units)`, `daysOnTheMove(files, zone)`, `posterDescription(...)`.
- `projection.ts`: `mercator(lon, lat)`, `equalEarth(lon, lat)` (Šavrič et al. 2018 polynomial), `chooseProjection(bounds)`, `fit(bounds, box, padding)` → `(lon, lat) → [x, y]`; antimeridian handling by unwrapping longitudes like `read.ts`.
- `layout.ts`: `posterLayout(size, totalsCount, countryCount)` → rectangles for map, title, subtitle, totals, countries and footer, in pixels; `fitText(text, maxWidth, measure)` (measure function passed in, so the test needs no canvas) → shortened text with "+ k more".
- `palette.ts`: the two looks' colours (AC 7).
- `draw.ts` (Tier 3): draws onto a `CanvasRenderingContext2D`/`OffscreenCanvasRenderingContext2D` from the layout and projected paths. Draw tracks as one `Path2D` per file.
- `src/scripts/poster/worker.ts` (Tier 3): reads files (queue), parses with `parseGpx`, computes stats, simplified lines (as `Float32Array` lon/lat), countries; posts each file's summary back (transferred).

### Page

- `src/components/tools/TravelPoster.astro` + `src/scripts/poster/page.ts` (Tier 3). The trimming is applied in the worker when the file is read (the checkbox default is on). Toggling it re-runs the trim on the kept simplified lines on the main thread: the 200 m zone works the same on simplified points, because simplification always keeps the first and last points.

### Tests

- `tests/poster/totals.test.ts`, `projection.test.ts` (known points, fit keeps aspect, Equal Earth vs Mercator choice, date line), `layout.test.ts` (every size; totals row wraps on Story; fitText), `palette.test.ts` (matches `tokens.css`), `tests/data/countries.test.ts`.
- `e2e/travel-year-poster.spec.ts`: add generated files across two years and three countries; year select contents and default; totals and countries in the `aria-label`; download PNG and check its size from the IHDR chunk; font fallback when fonts are blocked (route Google Fonts to an abort); no tile requests; axe both themes and widths. Attach the three sizes × two looks as screenshots in the PR.

## Content and SEO

- URL: `/travel-year-poster/`. Title: "Your Year of Trips as a Poster, From GPX | Traceata" (51 characters). Description: "Turn a year of GPX files into a poster of every route with your distance, climb, days on the move and countries. Free, private, in your browser." (144 characters).
- Kicker **Free travel poster**; `h1` **Your year of trips on one poster.**; dek: "Drop in your GPX files and get every route on one picture, with your distance, climb, days on the move and the countries you crossed. Made in your browser: your files never leave your device."
- How-to `h2` **How to make your travel poster**: **Add your files.** "Drop a year of GPX files, or several years." / **Pick the year and the look.** "Night or Paper; square, story or print size." / **Check the numbers.** "Totals and countries come from the files themselves." / **Download.** "A PNG ready to share or print."
- `reference` slot table **How the numbers are counted**: Distance, Climb, Moving time, Days on the move, Trips, Countries (the AC 10–11 rules in plain words).
- Privacy paragraphs: "Your files are read in your browser and never uploaded." / "The poster is drawn on your device. No map service is used, so nobody learns where you've been." / "The start and end of each track are left out by default, so your home doesn't show."
- Credits line under the tool: "Country borders: Natural Earth." (link to `https://www.naturalearthdata.com/`).
- FAQ: "Are my files uploaded?", "Where do the country borders come from?", "Why isn't a country I passed through listed?" (fewer than 3 points inside; borders simplified), "Can I make a poster of all my years?", "Which apps can export GPX files?" (without promising third-party features: name that most trackers can export GPX and point to the Strava alternative page for one example), "Can I print it?" (Print size is A3 at 200 dpi).
- App section: `h2` **Next year, keep every trip with its photos**; body: "Traceata, our iPhone app, records your trips and keeps them on your phone with your photos and notes, and turns them into short videos. No account."
- JSON-LD: `toolJsonLd({ name: 'Traceata Travel Year Poster', path: '/travel-year-poster/', description })` + FAQ.
- OG image: a real example poster (Night, Square, made from the site's own demo tracks), `public/images/tools/travel-year-poster.png?v=YYYYMMDD`, 1200 × 630 crop.
- Registry: `TOOLS` `{ id: 'travel-year-poster', name: 'Travel year poster', summary: 'Every route of your year on one poster, with your totals.', group: 'history', featured: true }`; nav/footer **Travel poster**; menu label **Your year as a poster**.

## Out of Scope

- Map tiles or satellite backgrounds behind the routes.
- Photos on the poster.
- Choosing a custom colour per route or per activity.
- FIT, KML or location history input (WEB-009 converts formats; WEB-011 owns location history).
- Printing or ordering prints through any service.
- Animated or video posters.
