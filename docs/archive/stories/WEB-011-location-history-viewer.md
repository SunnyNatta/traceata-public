# WEB-011: Location history viewer for Google Maps Timeline exports

**Epic:** Tools
**Priority:** Should Have
**Status:** Completed
**Depends on:** WEB-002, WEB-003, WEB-007

## Story

As someone who exported my Google Maps Timeline (location history) and has no good way to look at it,
I want to open the file in my browser and see where I've been, by year, with my trips, places and countries, and save a day or a trip as GPX,
So that I can explore years of my own movements, and keep the trips I care about, without giving that file to anyone.

## Context

Google moved Timeline onto the phone (2024–2025). The web Timeline was switched off, and people were told to export their data. The exported JSON is one of the most sensitive files a person owns: years of where they slept, worked and travelled. It can only be read with developer tools or by uploading it to a "visualiser" site. A viewer that runs in the browser fits Traceata's promise exactly.

This story adds `/location-history-viewer/`. It reads three export shapes (AC 2), shows a heatmap and a year/month timeline, lists trips and places, counts countries with WEB-007's country lookup, and exports a chosen day or date range as GPX (WEB-003's `writeGpx`), ready to open in the GPX viewer or import into the Traceata app.

New modules live in `src/scripts/history/`.

This story owns **the location history page, the export readers and the history summaries**.

Product law: the file never leaves the device. The page warns about map tiles before loading any (AC 10): tile requests for the areas the visitor looks at are the only network traffic. Nothing is stored, and the page says so in the drop zone. Claims about Google's export are kept to what the export file contains. The page names no Google product behaviour it can't check, and the FAQ links to Google's own help page for how to export.

## Acceptance Criteria

**Opening**

1. Drop zone: **Drop your location history file here** / **Choose the file**, `accept=".json,application/json"` (removed on iOS). Fine print: "Your location history is read in this browser. It is never uploaded and nothing is kept, not even after a reload."
2. Supported shapes, detected from the content (`detect.ts`), each a separate reader producing the same `HistoryData` (Technical Notes):
   - **On-device export, object form** — top-level object with `semanticSegments` (array); segments with `startTime`, `endTime`, and one of `timelinePath` (`[{ point: "48.1371°, 11.5754°", time }]`), `visit` (`{ topCandidate: { placeLocation: { latLng: "…°, …°" }, semanticType, placeId } }`) or `activity` (`{ start: { latLng }, end: { latLng }, distanceMeters, topCandidate: { type } }`). `rawSignals` and `userLocationProfile` are ignored.
   - **On-device export, array form** — top-level array of objects with `startTime`, `endTime` and `visit` (`topCandidate.placeLocation` as `"geo:48.137100,11.575400"`), `activity` (`start`/`end` as `"geo:…"`, `topCandidate.type`, `distanceMeters` as a string) or `timelinePath` (`[{ point: "geo:…", durationMinutesOffsetFromStartTime: "12" }]`).
   - **Older Takeout `Records.json`** — `{ locations: [{ latitudeE7, longitudeE7, timestamp | timestampMs, accuracy?, activity? }] }`.
3. Errors: not JSON: "This file isn't a location history export (it isn't JSON)."; JSON of another shape: "This JSON file isn't a location history export this viewer knows. It reads Timeline exports from the Google Maps app and Records.json from Google Takeout."; over **512 MB**: "This file is larger than 512 MB, which is more than the viewer can open in a browser."; parse fails from memory (caught `RangeError`, or the worker dying): "Your browser ran out of memory reading this file. Try a computer with more memory, or a smaller export."
4. Reading shows "Reading <name>… <percent>" (bytes read), then "Making sense of <n> records…". Reading and parsing happen in a worker. The page stays responsive (no long task over 200 ms).
5. Points with impossible values (lat/lon out of range, `0,0`, time before 2005 or in the future) are dropped and counted. The summary's fine print says "<k> unusable records were skipped." when k > 0.

**Overview**

6. After reading, the overview shows: the date range ("March 2014 – October 2026"), **Distance travelled** (sum of activity `distanceMeters` when present, else of path steps; `Records.json`: path steps, ignoring steps with a speed above 1,000 km/h or between points over 1 hour apart), **Places visited** (distinct `placeId`s, else visits clustered at 100 m), **Countries** (WEB-007's `countriesOf` on a sample of at most 200,000 points, spread evenly over time), **Days recorded** (distinct local dates).
7. A **Year** strip: one button per year with data, labelled with the year ("2019") over a small bar showing that year's distance relative to the biggest year, plus **All**. Selecting a year filters everything below. Inside a year, a **month** row (Jan–Dec buttons, disabled months with no data) filters further. These are toggle buttons with `aria-pressed`.
8. **Ways of moving** for the selection: a horizontal bar chart (SVG, no library) of distance by activity type, using the export's types mapped to plain words: `IN_PASSENGER_VEHICLE` → "Driving", `WALKING` → "Walking", `CYCLING` → "Cycling", `IN_BUS` → "Bus", `IN_TRAIN`/`IN_SUBWAY`/`IN_TRAM` → "Train, metro or tram", `FLYING` → "Flying", `IN_FERRY`/`SAILING` → "Boat", `RUNNING` → "Running", `MOTORCYCLING` → "Motorcycle", anything else → "Other". Each bar shows its distance in the units control's units and a percentage. A visually hidden table carries the same numbers for screen readers.
9. **Countries** for the selection: names with the first date seen, newest first.

**Map (opt-in)**

10. **Show on a map** button with the hint "Loads map tiles from OpenFreeMap for the areas you look at. The tile server sees those areas, never your file." Only then is MapLibre loaded. The map shows a **heatmap** of the selection's points (MapLibre `heatmap` layer, colours from `--gold-soft` to `--gold` to `--cream`), switching to small dots from zoom 13. It's framed to the selection (90 % of points, so one far-away trip doesn't zoom the world out), with a **Fit everything** button. Changing the year/month updates the source without reloading the map.

**Trips and days**

11. **Trips** for the selection: periods of at least one night where the visitor slept (the visit covering 03:00 local time) more than **100 km** from **home**. Home is the most common 03:00 location (clustered at 250 m) in the selected year, else in all data. Each trip row shows the dates ("12–19 May 2024"), nights, countries, distance, and **Show** (frames the map on it, if the map is open) and **Save as GPX**. **MVP:** home is computed and never shown or written anywhere: not on the page, not in any GPX, not in an `aria-label`.
12. **A day**: a date input **Pick a day** (bounded to the data's range) shows that day's path and visits on the map and in a list ("08:12–17:45 · Visit · <semantic type or 'Place'>", "17:45–18:20 · Driving · 23 km"), with **Save as GPX**.
13. **Save as GPX** (trip or day) writes `outputFileName('<from>-<to>' or '<date>', 'location-history', 'gpx')`, e.g. `2024-05-12-2024-05-19-location-history.gpx`, with one `<trk>` per day (name "<weekday, date>"), one `<trkseg>` per continuous path (gap over 30 minutes starts a new segment), times on every point, and visits as `<wpt>` (name = semantic type in plain words or "Place", `<time>` = arrival). **Hide around home** (checkbox, on by default) removes points within 500 m of home with WEB-003's zone logic before writing. The file opens in the GPX viewer.

**Quality**

14. All selections, buttons and lists work with the keyboard, with visible focus and `aria-pressed` states; announcing selection changes in a polite live region: "Showing 2024: 12,480 km, 9 countries."
15. 375/1280 px, Night/Paper: no sideways scroll, axe A/AA clean, 44 px targets.
16. A generated 300 MB `Records.json` (about 2 million records) opens in under 30 s on the e2e desktop project; a generated 50 MB `semanticSegments` file in under 10 s.
17. **Real-file check (manual, recorded in the PR):** the owner opens their own exports in each of the three shapes and confirms the date range, countries and one known trip. Real exports are **never committed**: `tests/fixtures/private/` is git-ignored. Committed fixtures are synthetic and follow the shapes in AC 2.

## Technical Notes

- **Data model** (`src/scripts/history/model.ts`): `HistoryData = { points: { t: Float64Array; lat: Float32Array; lon: Float32Array }; visits: { start, end, lat, lon, placeId: string | null, kind: string | null }[]; moves: { start, end, type: MoveType, meters: number | null, fromLat, fromLon, toLat, toLon }[]; skipped: number }`. Points sorted by time. `Float32Array` keeps 2 million points under 40 MB (float32 is ~1 m precise at these magnitudes, enough here).
- **Readers** (`src/scripts/history/`, Tier 1): `detect.ts` (shape from the first meaningful keys, without walking the whole tree); `semanticObject.ts`, `semanticArray.ts`, `records.ts`; `latLng.ts`: `parseDegreesPair("48.1371°, 11.5754°")`, `parseGeoUri("geo:48.1371,11.5754")`, both → `{ lat, lon } | null`; `time.ts`: ISO with offset (`parseTime` from WEB-003's `xml.ts`), `timestampMs` strings.
- **JSON parsing**: `JSON.parse` on the decoded text inside the worker. Read the file with `readBytes` (progress), decode with `TextDecoder`, parse, convert to `HistoryData`, then drop the parsed object so memory falls back. Streaming JSON parsing is out of scope; the 512 MB cap and memory message (AC 3) cover it.
- **Summaries** (Tier 1): `summaries.ts` — `dateRange`, `distance(data, range)`, `byActivity`, `daysRecorded(zone)`, `yearsWithData`, `monthsWithData(year)`; `home.ts` — `nightLocations(data)` (visit or nearest point at 03:00 local, local by the device's zone or each segment's offset), `homeOf(nights)`; `trips.ts` — `tripsAwayFrom(home, nights, minKm = 100)`; `day.ts` — `dayTimeline(data, date)`; `toGpx.ts` — `historyToGpxDoc(data, range, { hideHome, home, random })` then WEB-003's `writeGpx`. Countries via `src/data/countries/` (WEB-007), sampling with `evenSample(points, max)`.
- **Worker**: `src/scripts/history/worker.ts` (Tier 3) holds `HistoryData`; the page asks for summaries per selection (`summary {year?, month?}`), map points (`points {range}` → transferred `Float32Array`s, thinned to 300,000 for the heatmap), `day {date}`, `trips {year?}`, `gpx {range}`.
- **Page**: `src/components/tools/LocationHistory.astro` + `src/scripts/history/page.ts` (Tier 3). Bar chart built as SVG with `createElementNS`; numbers with `Intl.NumberFormat`; dates with `Intl.DateTimeFormat`.
- **Tests**: one test file per module in `tests/history/`; synthetic fixtures `semantic-object.json`, `semantic-array.json`, `records.json` (a home, a work place, a two-week trip abroad across two countries, a flight, bad records), plus `tests/fixtures/history/make-big.mjs` for size tests (not committed output). Cover: each lat/lng string form incl. negative and missing degree signs, `durationMinutesOffsetFromStartTime` maths, Records speed filter, home detection with a 3-month move between two homes (the year's home wins inside that year), trips (one night away = trip; 90 km away = not), day timeline order, GPX export never containing points within 500 m of home when hidden, and home never appearing in any output string. `e2e/location-history-viewer.spec.ts`: each fixture opens; overview numbers; year/month filters with `aria-pressed`; no MapLibre or tile request before **Show on a map**; day and trip GPX downloads parsed; errors for non-JSON and other JSON; axe both themes and widths.

## Content and SEO

- URL: `/location-history-viewer/`. Title: "Google Location History Viewer, Private | Traceata" (50 characters). Description: "Open your Google Maps Timeline export in your browser: heatmap, trips, places and countries by year. Your location history is never uploaded." (141 characters).
- Kicker **Free location history viewer**; `h1` **See your location history without handing it over.**; dek: "Open the Timeline file you exported from Google Maps and see where you've been, year by year, with your trips, places and countries. The file is read here in your browser and never leaves your device."
- How-to `h2` **How to view your Google Maps Timeline**: **Export your Timeline.** "In the Google Maps app, find the option to export your Timeline data, or use an older Google Takeout export. See Google's help page." The link goes to Google's own help article on exporting Timeline data. The implementer looks up its current URL when building the page; don't guess it. / **Open the file here.** / **Pick a year.** / **Save a trip as GPX.**
- Privacy paragraphs: "Your location history is read in your browser. It is never uploaded, stored or sent anywhere, and closing the page clears it." / "Where you live is worked out on your device to find your trips. It is never shown, and it is left out of the GPX files you save." / "The map is off until you open it. Then your browser loads map tiles from OpenFreeMap for the areas you look at; the tile server sees those areas, never your file."
- FAQ: "Is my location history uploaded?", "How do I export my Google Maps Timeline?" (link to Google's help, no step-by-step claims that may go stale), "Which files can it open?", "Why are some trips missing?" (needs a night more than 100 km from home; gaps in the export), "My file is huge. Will it open?" (up to 512 MB; computers do better than phones), "Can I put a trip into the Traceata app?" (save it as GPX, then import it in the app).
- App section: `h2` **Keep your trips, not your every move**; body: "Traceata, our iPhone app, records the trips you choose, with your photos and notes, and keeps them on your phone. It imports GPX files, so a trip saved here can go straight in."
- JSON-LD: `toolJsonLd({ name: 'Traceata Location History Viewer', path: '/location-history-viewer/', description })` + FAQ.
- Registry: `TOOLS` `{ id: 'location-history-viewer', name: 'Location history viewer', summary: 'Open your Google Maps Timeline export: trips, places, countries.', group: 'history' }`; nav/footer **Location history**.
- Privacy page: the tools paragraph adds "The location history viewer works out where you live on your device to find trips; it never shows it or puts it in files."
- Trademark use: "Google" and "Google Maps" are named only to say which file the tool opens (descriptive use). No Google logos or colours.

## Out of Scope

- The older Takeout "Semantic Location History" monthly files (`timelineObjects`), Apple's Significant Locations (not exportable), and other vendors' exports.
- Streaming JSON parsing past 512 MB.
- Editing or deleting records, or writing a modified export.
- Reverse geocoding place names (`placeId`s stay ids; visits show their semantic type).
- Sharing or a poster from history (WEB-007 reads GPX; a history poster could be a later story).
