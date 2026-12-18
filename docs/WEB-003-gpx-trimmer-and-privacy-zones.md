# WEB-003: GPX trimmer with privacy zones

**Epic:** Tools
**Priority:** Must Have
**Status:** New
**Depends on:** WEB-002

## Story

As someone about to share a GPX file that starts or ends at my home,
I want to cut the start and end of the track, hide everything near those places, and optionally remove the times,
So that I can share the route without showing where I live or when I left, and without uploading the file anywhere.

## Context

Activity sites hide a "privacy zone" around your home only on their own pages; the GPX file you export or send still starts at your door. Most online GPX editors that could fix this upload the file. This tool does it in the browser.

This story adds the page `/gpx-trimmer/` and builds the **file-tool kit** that WEB-004 to WEB-013 reuse:

1. a **GPX document model that keeps what it doesn't understand** (`src/scripts/gpx/document.ts`) and a **GPX writer** (`src/scripts/gpx/write.ts`). The viewer's parser (`parse.ts`) is built to read stats the way the app does. It drops extensions (heart rate, cadence, temperature), point names, `hdop`, `sat` and metadata, so it can't produce a file to give back. The document model keeps each point's unknown children as raw XML text and writes them back unchanged;
2. a shared **XML tokenizer** (`src/scripts/gpx/xml.ts`) taken out of `parse.ts`, so both parsers read the XML the same way;
3. a generic **`FileDropZone.astro`** component and **`attachDropZone()`** script, taken out of `GpxDropZone.astro` and `ui/loader.ts`. The viewer is moved onto them with no visible change;
4. **`readBytes`** moved from `src/scripts/gpx/ui/readFile.ts` to `src/scripts/tools/readFile.ts`, plus **`downloadBlob()`** and **`outputFileName()`** in `src/scripts/tools/`;
5. a small **preview map** (`src/scripts/tools/previewMap.ts`) on the viewer's MapLibre setup, with the MapLibre loading code moved to `src/scripts/map/maplibre.ts`.

This story owns **the trimmer page, its logic, and the kit above**. Merging is WEB-004, splitting WEB-005, spike removal and point reduction WEB-008.

Product law: the file never leaves the device. The only network requests the page makes are OpenFreeMap map tiles, which the privacy page already names (`#map-tiles`). That paragraph gets one wording change (AC 33). Nothing is stored: no `localStorage`, `sessionStorage`, IndexedDB, cookies or service worker.

## Acceptance Criteria

**Opening a file**

1. Before a file is chosen, the tool shows a `FileDropZone` with the title **Drop a GPX file here**, the button **Choose a GPX file**, and the fine print "Your file is read in this browser. It is never uploaded and nothing is kept." No MapLibre code or CSS is downloaded until a file is chosen or the drop zone is hovered or focused (checked in the e2e network log).
2. Dropping or choosing a file shows "Reading <file name>…" (with a progress bar for files over 2 MB, like the viewer), then the editor (AC 6).
3. Errors show in the drop zone, with this exact copy:
   - over 100 MB: "This file is larger than 100 MB, which is more than the trimmer can open."
   - not GPX: "This doesn't look like a GPX file."
   - broken XML: "This GPX file couldn't be read. It may be damaged or cut short."
   - no track points (only routes or waypoints, or nothing): "This GPX file has no recorded track to trim. Planned routes and waypoints can't be trimmed here."
4. Given a file whose names or descriptions contain HTML (`<img src=x onerror=alert(1)>`), the page shows that text literally and runs nothing (fixture `hostile-names.gpx`).
5. Choosing another file replaces the current one and resets every control to its default. **Close** returns to the empty drop zone and moves focus to **Choose a GPX file**.

**The editor**

6. After a file opens, the editor shows, top to bottom (one column below 1024 px; map left and controls right from 1024 px):
   - the file's title (first track name, else metadata name, else the file name, as the viewer does) and **Close**;
   - the **preview map** (AC 13), 360 px tall below 1024 px and 560 px from 1024 px;
   - **Keep from** and **to** sliders (AC 7);
   - **Privacy zones** (AC 9);
   - **Also remove** checkboxes (AC 11);
   - the summary line (AC 12) and the **Download trimmed GPX** button (AC 14).
7. **Keep from** and **to** are two `<input type="range">`, each labelled. They run over the track's points in file order: all `trkpt`s of all `trk` and `trkseg`, joined. **Keep from** starts at the first point and **to** at the last. Each slider's value text (`aria-valuetext`, and the visible label next to it) reads "<distance from the start> · <clock time>", for example "1.2 km · 08:14", or just the distance when the file has no times. Distances use the visitor's units (km, mi or nm, chosen with the viewer's `GpxSegmented` units control), and times use the zone rules in `format.ts` (`clockTime`).
8. The two sliders can't cross: moving **Keep from** past **to** stops it one point before **to**, and the other way round. Arrow keys move one point; Page Up / Page Down move 5 % of the points; Home / End go to the ends.
9. **Privacy zones** has two selects, **Hide around the start** and **Hide around the end**, each with the options Off, 100 m, 200 m, 500 m, 1 km (in imperial units: Off, 0.1 mi, 0.25 mi, 0.5 mi, 1 mi; in nautical: Off, 0.1 nm, 0.25 nm, 0.5 nm). Default: **Off**. When a zone is on, every track point within that distance of the zone's centre is removed, **anywhere in the track** (a ride that passes your house in the middle is cut there too). The zone's centre is the first (for the start) or last (for the end) point that **Keep from / to** keep.
10. So the cut-out circle doesn't point at the centre, each zone's centre is moved by a random offset of 25 % to 50 % of its radius, in a random direction, once per file opened (not on every slider move). Where removed points split a stretch of track, the output starts a new `<trkseg>` there, so no straight line is drawn across the zone. Waypoints inside a zone are removed too. Routes (`<rte>`) are kept unchanged, and the page says so under the zones: "Planned routes in the file are kept as they are."
11. **Also remove** has two checkboxes, both off by default:
    - **Times** — removes every `<time>` from points and waypoints, and the metadata `<time>`. Hint: "Hides when you were there. Speed and duration can't be worked out without times."
    - **Sensor and device data** — removes each point's `<extensions>` (heart rate, cadence, temperature, power) and `hdop`, `vdop`, `pdop`, `sat`, `fix`. Hint: "Heart rate, cadence and similar data."
12. The summary line updates live (within one animation frame of a change for files up to 50,000 points) and reads: "Keeps <kept distance> of <total distance> · <kept points> of <total points> points", numbers formatted with `Intl.NumberFormat` in the visitor's locale. If the settings would keep fewer than 2 points, the line reads "Nothing left to keep. Move the sliders or make the zones smaller." and **Download trimmed GPX** is disabled.

**Preview map**

13. The preview map shows the kept part of the track in gold (`--gold`) with the viewer's casing, the removed parts as a thin dashed `--ink-faint` line, each privacy zone as a translucent `--coral` circle **drawn at its real radius around its offset centre** (what the output hides, not where the house is), the start ring on the first kept point and the finish flag on the last kept point (the viewer's markers). The map frames the whole original track once on open, and does not re-frame when the sliders move. Without WebGL, the map area shows the viewer's no-WebGL note and the rest of the editor works.

**Output**

14. **Download trimmed GPX** saves `<original name without extension>-trimmed.gpx` (via `outputFileName(name, 'trimmed', 'gpx')`), a GPX 1.1 file that:
    - keeps every root namespace declaration (`xmlns:*`) and `xsi:schemaLocation` of the original, and sets `creator="Traceata GPX trimmer (traceata.com)"`;
    - keeps `<metadata>` (minus `<time>` when Times is checked); updates `<bounds>` to the kept points when the original had one;
    - keeps each kept point's `lat`, `lon`, `ele`, `time`, `name`, `desc`, `<extensions>` and other children **as they were in the original text**, except what AC 11 removes;
    - drops empty `<trkseg>`s and `<trk>`s that lose every point;
    - is valid GPX 1.1 (checked in a unit test against the structural rules in the Technical Notes) and opens in the GPX viewer with the stats of the kept points.
15. Given a file trimmed with Keep from = first point, to = last point, zones Off, nothing removed, the output's track points, waypoints and routes are equal to the input's (same coordinates, elevations, times and extensions; whitespace may differ).
16. The download is made with a `Blob` and an object URL that is revoked after the click; nothing is sent over the network (the e2e test sees no request other than map tiles).

**Viewer moved onto the kit (no visible change)**

17. `GpxDropZone.astro` is replaced by `FileDropZone` with the trail-mark art passed in its `art` slot. `ui/loader.ts` uses `attachDropZone()` for picking, drag and drop, the iOS `accept` workaround and resetting the input. Every existing viewer browser check passes unchanged, and the viewer's drop card looks the same in a screenshot at 375 px and 1280 px, Night and Paper.
18. `parse.ts` imports its tokenizer, `decode`, `attributes`, `number` and `parseTime` from `xml.ts`. The `readGpx` snapshot tests for every fixture are unchanged.

**Quality**

19. Everything works with the keyboard alone: drop zone button, units, sliders, selects, checkboxes, Download, Close; focus is visible on each; every control has a visible label.
20. At 375 px and 1280 px, Night and Paper: no sideways scroll, axe WCAG 2.2 A/AA with no serious or critical violations, touch targets at least 44 × 44 px (the sliders' thumbs included).
21. With reduced motion on, the map doesn't animate (no fly or ease).
22. A 50 MB file (about 400,000 points, generated by `tests/fixtures/gpx/make-big.mjs`) opens in under 5 s on the e2e desktop project, and moving a slider doesn't block the page for more than 100 ms (long-task observer in the e2e test).

## Technical Notes

### File-tool kit (reused by WEB-004 onward)

| File                                      | What                                                                                                                                                                                                                                                                                                                                                                                                          | Tier |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---- |
| `src/scripts/gpx/xml.ts`                  | `TOKEN`, `local`, `decode`, `attributes`, `number`, `parseTime`, `timeOffsetMinutes`, plus `escapeText(s)` and `escapeAttr(s)` (`&`, `<`, `>`, `"`, `'`). Moved out of `parse.ts`, behaviour unchanged.                                                                                                                                                                                                       | 1    |
| `src/scripts/gpx/document.ts`             | `parseGpxDocument(text, filename): GpxDocResult` (see below)                                                                                                                                                                                                                                                                                                                                                  | 1    |
| `src/scripts/gpx/write.ts`                | `writeGpx(doc, { creator }): string`                                                                                                                                                                                                                                                                                                                                                                          | 1    |
| `src/scripts/gpx/geo.ts`                  | `haversineMeters` re-exported from `stats.ts`; `destination(point, bearingDeg, meters)` (spherical); `cumulativeMeters(points): Float64Array`                                                                                                                                                                                                                                                                 | 1    |
| `src/scripts/tools/readFile.ts`           | `readBytes` moved from `gpx/ui/readFile.ts` (delete the old file, update the import)                                                                                                                                                                                                                                                                                                                          | 3    |
| `src/scripts/tools/download.ts`           | `downloadBlob(blob, fileName)` (`URL.createObjectURL`, a detached `<a download>`, `click()`, `revokeObjectURL` on the next task)                                                                                                                                                                                                                                                                              | 3    |
| `src/scripts/tools/fileName.ts`           | `outputFileName(original, suffix, ext)`: strips the last extension, replaces characters illegal on Windows/macOS (`\ / : * ? " < > \|` and control characters) with `-`, collapses repeats, trims to 120 characters, falls back to `track` when empty: `("Ride: 5/12.gpx", 'trimmed', 'gpx')` → `Ride- 5-12-trimmed.gpx`                                                                                      | 1    |
| `src/scripts/tools/dropZone.ts`           | `attachDropZone(root, { multiple, onFiles, onError })`: button → input click, `change`, drag depth counting, `is-over` class, iOS `accept` removal, `input.value = ''` after each pick. Logic moved from `ui/loader.ts`.                                                                                                                                                                                      | 3    |
| `src/components/tools/FileDropZone.astro` | Props `title`, `button`, `fine`, `accept`, `multiple?`; slot `art` (decorative, `aria-hidden`); markup and CSS of today's `GpxDropZone` with a `tool-drop` class prefix and `data-drop-*` hooks; reading/progress/error parts unchanged.                                                                                                                                                                      | 3    |
| `src/components/tools/TrailMark.astro`    | The trail-mark SVG from `GpxDropZone`, so the viewer and the tools share it.                                                                                                                                                                                                                                                                                                                                  | 3    |
| `src/scripts/map/maplibre.ts`             | `loadMapLibre`, `webglWorks`, `STYLE_DARK`, `STYLE_LIGHT`, the worker URL fix, the stylesheet link: moved out of `gpx/ui/map.ts`, which imports them.                                                                                                                                                                                                                                                         | 3    |
| `src/scripts/tools/previewMap.ts`         | `createPreviewMap(container, { reducedMotion })` → `{ setLines(lines), setCircles(circles), setMarkers(start, finish), fit(bounds), destroy() }`. Lines are `{ coords: [lon, lat][], style: 'kept' \| 'removed' \| { color: string } }`. Theme switching as the viewer does it (`setStyle` then re-add sources and layers). `cooperativeGestures: true`. Colours read from CSS variables via `ui/palette.ts`. | 3    |

### Document model (`document.ts`)

```ts
type DocPoint = {
  lat: number;
  lon: number;
  ele: number | null;
  time: number | null; // ms, from parseTime
  timeText: string | null; // the original <time> text, written back unchanged
  eleText: string | null; // the original <ele> text
  name: string | null;
  desc: string | null;
  /** Every other child element, as the exact source text (e.g. '<hdop>1.2</hdop><extensions>…</extensions>'). */
  extra: string;
};
type DocSegment = { points: DocPoint[]; extra: string };
type DocTrack = {
  name: string | null;
  desc: string | null;
  type: string | null;
  segments: DocSegment[];
  extra: string;
};
type DocRoute = { name: string | null; points: DocPoint[]; extra: string };
type GpxDoc = {
  version: '1.0' | '1.1';
  /** Root attributes other than version/creator (xmlns, xmlns:*, xsi:schemaLocation), in source order. */
  rootAttributes: [string, string][];
  metadata: { raw: string | null; time: number | null; name: string | null; hasBounds: boolean };
  waypoints: DocPoint[];
  routes: DocRoute[];
  tracks: DocTrack[];
  /** Anything else under <gpx> (root <extensions>), as source text. */
  extra: string;
  title: string; // same rule as ParsedGpx.title
};
type GpxDocResult = { ok: true; doc: GpxDoc } | { ok: false; reason: 'not-gpx' | 'unreadable' | 'empty' };
```

- Walk `xml.ts`'s `TOKEN` over the text like `parse.ts`. To keep "everything else" as source text, remember the **source index** where an unknown child element opens (`m.index`) and, when its matching end tag closes, slice `text.slice(start, TOKEN.lastIndex)` into the parent's `extra`. Known children (`ele`, `time`, `name`, `desc` on points; `name`, `desc`, `type` on `trk`) are read into fields. Anything inside an unknown child is not interpreted.
- GPX 1.0 files (`version="1.0"`, `<course>`, `<speed>` on points) parse the same way; their extra children go to `extra`. The writer always writes `version="1.1"` and the GPX 1.1 namespace, and keeps 1.0-only children in `extra` (MVP: they're written back as they were; strict validators may flag them, which is acceptable).
- Invalid points (missing or out-of-range lat/lon) are **dropped**, as in `parse.ts`.
- Point counts: up to 100 MB of text. Keep `extra` as `''` (not `null`) for the common case, so memory stays close to the number of points.

### Writer (`write.ts`)

- Output order follows GPX 1.1: `<?xml version="1.0" encoding="UTF-8"?>`, `<gpx version="1.1" creator=… xmlns="http://www.topografix.com/GPX/1/1" …rootAttributes>`, `<metadata>`, `<wpt>`_, `<rte>`_, `<trk>`*, `<extensions>`.
- Point children in GPX 1.1 order: `ele`, `time`, then `name`, `desc`, then `extra`. Where `eleText`/`timeText` exist and the value is unchanged, write the original text; otherwise write `ele` with up to 2 decimals and `time` as `new Date(ms).toISOString()`. `lat`/`lon` with up to 7 decimals and no trailing zeros (file format, not display, so no `Intl` here: use `Number(x.toFixed(7)).toString()`).
- Escape every text and attribute value with `escapeText` / `escapeAttr`. `extra` is written verbatim (it came from a parsed source and is well-formed).
- Two-space indentation, one element per line, `\n` line ends.
- Tests (`tests/gpx/write.test.ts`): round trip `parse → write → parse` equals for every fixture in `tests/fixtures/gpx/`; `readGpx` stats of the written text equal the original's; extensions with namespaced children survive; escaping of `& < > " '` in names; GPX 1.0 input written as 1.1; a "structural validity" helper in the test checks root element/namespace, element order and that every `trkpt` has `lat`/`lon`.

### Trim logic (`src/scripts/gpx/trim.ts`, Tier 1)

- `trackPoints(doc)` → flat list of `{ track, segment, index }` refs plus `cumulative: Float64Array` (metres) and `time: Float64Array` (NaN when missing), in file order.
- `zoneCentre(point, radius, random)` → the offset centre: bearing `random() * 360`, distance `radius * (0.25 + 0.25 * random())`, via `geo.destination`. `random` is a parameter (`Math.random` on the page, a seeded function in tests).
- `keepMask({ points, from, to, startZone, endZone })` → `Uint8Array` (1 = keep): 0 outside `[from, to]`; 0 within a zone's radius of its centre.
- `trimDocument(doc, mask, { removeTimes, removeSensorData })` → new `GpxDoc`: splits segments where the mask has a run of 0s inside a segment, drops empty segments and tracks, removes waypoints inside a zone, strips times and sensor children (`extensions`, `hdop`, `vdop`, `pdop`, `sat`, `fix`) from `extra` with a small regex over the top-level children (they are whole elements in `extra`), and updates `metadata.hasBounds` bounds.
- `summary(points, mask)` → `{ keptMeters, totalMeters, keptPoints, totalPoints }`. Kept distance counts only steps between consecutive kept points in the same output segment.
- Tests (`tests/gpx/trim.test.ts`): slider ends; sliders crossing are prevented in a pure `clampRange(from, to, moved, count)` helper; zone at the start removes only points within the radius; a track passing the start again mid-way is split into two segments there; zone centre distance from the start point is always between 25 % and 50 % of the radius (property test over 1,000 seeds); waypoints in a zone are removed; routes untouched; times removed everywhere incl. metadata; sensor data removed, other `extra` kept; nothing-left case; summary numbers for a fixture with known distances.

### Worker and page flow

- `src/scripts/tools/gpxDocWorker.ts` (thin, Tier 3) holds the parsed `GpxDoc`, so a big file is parsed once. Messages: `{ type: 'open', name, bytes }` → `{ type: 'opened', title, points: { lon, lat, cumulative, time } (Float64Arrays, transferred), preview: simplified indices per segment (from `simplifyIndices`) }` or `{ type: 'error', reason }`; `{ type: 'export', settings }` → `{ type: 'file', text }`.
- The page computes `keepMask` on the main thread from the transferred arrays for the live preview and summary (pure, fast). The worker repeats it when exporting, from the same settings and the same zone centres (the page sends the centres it drew, so the file matches the preview exactly).
- Page script: `src/scripts/tools/trimmer/page.ts` (Tier 3), loaded by the component `src/components/tools/GpxTrimmer.astro`; it lazily `import()`s `previewMap.ts` on first file or drop-zone hover/focus, like the viewer.

### Tests

- Unit: `xml.test.ts` (moved helpers, plus escaping), `document.test.ts`, `write.test.ts`, `trim.test.ts`, `fileName.test.ts`, `geo.test.ts`; add each new Tier 1 file to `scripts/coverage/tier1-files.txt`.
- Fixtures: reuse `tests/fixtures/gpx/*`; add `home-loop.gpx` (starts and ends at the same place and passes it mid-way), `with-extensions.gpx` (Garmin `gpxtpx:TrackPointExtension` heart rate and cadence, `hdop`, `sat`), `gpx10.gpx` (GPX 1.0 with `<speed>`).
- Browser: `e2e/gpx-trimmer.spec.ts` — open each fixture with `setInputFiles`; move sliders with the keyboard and check the summary; turn on a zone and check the summary drops; download (`page.waitForEvent('download')`), read the file and check it with `parseGpxDocument` (point count, no `<time>` when Times is on, no `<extensions>` when Sensor data is on); error copy for `broken.gpx`, `not-gpx.kml`, `waypoints-only.gpx`; hostile names shown as text; only `tiles.openfreemap.org` and analytics requests; no storage writes; axe at 375 × 812 and 1280 × 800 in both themes.
- Run the GPX viewer's browser checks to prove AC 17.

## Content and SEO

- URL: `/gpx-trimmer/`. Title: "GPX Trimmer: Cut a Track and Hide Your Home | Traceata" (54 characters). Description: "Trim the start and end of a GPX track, hide everything near your home and remove times. Free, in your browser: the file is never uploaded." (138 characters).
- Kicker **Free GPX trimmer**; `h1` **Trim a GPX track and hide where you live.**; dek: "Cut the start and end of a track, hide everything near your home, and download a clean GPX to share. Your file is read here in your browser and never leaves your device."
- How-to `h2` **How to trim a GPX file**, steps: **Pick the file.** "Drop a .gpx file above, or choose one." / **Choose what to keep.** "Move Keep from and to. The map shows what stays in gold." / **Hide your places.** "Turn on a privacy zone at the start or end. Everything near there is removed, even if the track passes by again later." / **Download.** "You get a new file; the original isn't changed."
- Privacy paragraphs (`ToolPage` `privacy` prop): "The trimmer reads your file in your browser. It is never uploaded, stored or sent anywhere." / "Privacy zones are moved a little at random, so the gap in your track doesn't point to its centre." / "To draw the map, your browser loads map tiles from OpenFreeMap. The tile server sees which area you are looking at, never your file."
- FAQ (exact questions; answers written by the implementer in the same voice, checked with skill `i18n`): "Is my GPX file uploaded?", "Does it keep heart rate and cadence?" (yes, unless you remove sensor data), "Why is my privacy zone not exactly around my home?", "Can I trim a planned route?" (not yet: routes are kept unchanged), "Will Strava or Komoot accept the trimmed file?" (it's standard GPX 1.1; say what the trimmer keeps, without promising another service's behaviour), "How big a file can it open?" (100 MB).
- App section: `h2` **Record trips that stay private**; body: "Traceata, our iPhone app, keeps every trip on your device: no account, no cloud copy. It imports GPX, KML and FIT files, and you choose what you share."
- JSON-LD: `toolJsonLd({ name: 'Traceata GPX Trimmer', path: '/gpx-trimmer/', description, requirements: 'Requires a browser with WebGL for the map preview' })` + FAQ.
- Registry: `TOOLS` entry `{ id: 'gpx-trimmer', name: 'GPX trimmer', summary: 'Cut the start and end of a track and hide where you live.', group: 'gpx', featured: true }`; `PAGES` entry nav/footer **GPX trimmer**; menu label **GPX trimmer: hide your home**.
- Privacy page (`#map-tiles`): change "The [GPX viewer](/gpx-viewer/) on this website reads your file…" to "The [free tools](/tools/) on this website read your files in your browser. Files are never uploaded…" and "To draw the map, your browser loads…" stays.
- Link the trimmer from the Strava alternative page's "moving over" copy only if that page already talks about exporting GPX (one sentence; skip otherwise).

## Out of Scope

- Removing GPS spikes, reducing points (WEB-008); merging (WEB-004); splitting (WEB-005).
- Trimming or editing planned routes (`<rte>`) or waypoints by hand.
- Drawing a privacy zone anywhere on the map (only around the start and end in this story).
- Remembering zones between visits (nothing is stored).
- Other input formats (WEB-009).
- Undo history beyond moving the controls back.
