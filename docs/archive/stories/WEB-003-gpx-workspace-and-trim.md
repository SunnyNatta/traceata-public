# WEB-003: GPX workspace with tool modes, and Trim with privacy zones

**Epic:** Tools
**Priority:** Must Have
**Status:** Completed
**Depends on:** WEB-002

## Story

As someone with a GPX file to look at and tidy before I share it,
I want to open it once and then trim it, hide where I live, and download the result, all in the same place I view it,
So that I don't have to carry the same file from site to site, and it never leaves my device.

## Context

The GPX viewer (`/gpx-viewer/`, WEB-001) reads a file and shows it: the map, the info panel with stats, charts, route colouring and lists. It can't change a file.

This story turns the viewer into the **GPX workspace**: the same stage and panel, plus **tool modes** that change the open file. Each change is applied step by step to one in-memory document, with **Undo** and a **Download GPX** button. The first mode, **Trim**, ships with the workspace. Later stories add **Merge** (WEB-004), **Split** (WEB-005), **Clean** (WEB-008), **Export as / open other formats** (WEB-009) and **Photos** (WEB-010: photos shown on the track) to the same tab row.

Search brings people in by task ("trim gpx", "merge gpx files", "gpx to kml"), so each mode also gets a **landing page** with its own URL, title, `h1`, how-to and FAQ. It mounts the **same workspace component** with that mode chosen. This story builds the landing-page mechanism and the first landing page, `/gpx-trimmer/`. Switching modes inside the workspace never leaves the page, so the file stays open.

This story owns:

1. **the workspace shell**: the tab row, mode lifecycle (enter, live preview, Apply, Cancel), the edit history (Undo), Download GPX, the replace-file and leave-page guards, the map overlay, and the mode registry and mode contract that later stories plug into;
2. the **GPX document model and writer** (`document.ts`, `write.ts`, `xml.ts`), which keep what the viewer's parser drops (extensions, point names, `hdop`, `sat`, metadata);
3. the shared **file-tool kit** that pages outside the workspace also use: `FileDropZone`, `attachDropZone`, `readBytes`, `downloadBlob`, `outputFileName`, and the MapLibre loader moved to `src/scripts/map/maplibre.ts`;
4. the **Trim** mode and its landing page `/gpx-trimmer/`.

The viewer's look, layout and numbers (WEB-001) don't change in **View** mode. What you see after Apply is exactly what you download: the workspace re-reads the edited file with the viewer's `readGpx` (AC 13).

Product law: the file never leaves the device. The only network requests are OpenFreeMap tiles, already named on the privacy page (`#map-tiles`; reworded in AC 41). Nothing is stored: no `localStorage`, `sessionStorage`, IndexedDB, cookies or service worker.

## Acceptance Criteria

**Opening (unchanged from the viewer, generalised)**

1. Before a file is opened, the page is as light as the viewer is today: the drop card only. No MapLibre, panel, chart, workspace or mode code is downloaded until a file is chosen or the drop card is hovered or focused (e2e network log). The drop card is the new `FileDropZone` with the viewer's trail-mark art and today's copy, and it looks the same (screenshot at 375 px and 1280 px, Night and Paper).
2. Reading, progress and errors behave as today. Error copy keeps the viewer's messages. A landing page may override the drop card's title and button (AC 31).

**Tab row and modes**

3. Once a file is open, the panel shows a **tab row** directly under its header: `role="tablist"` with the accessible name "Workspace tools", one `role="tab"` per available mode in registry order (this story: **View**, **Trim**). The tabs share the `GpxSegmented` look and scroll sideways on narrow panels without wrapping. Arrow keys move between tabs, Home/End go to the ends, and Enter/Space activates (manual activation, so arrowing doesn't start a mode).
4. **View** is today's panel content (stat card, charts, overlay, lists). Other tabs show their mode's controls in the same panel scroll area (`role="tabpanel"`, labelled by its tab).
5. A mode that needs track points (Trim) is disabled, with the tooltip and `aria-description` "Needs a recorded track", when the file has none (waypoints or routes only).
6. Entering a mode: the phone panel rises to **half** if it was **collapsed**; the map **hides the route layers** and shows the mode's **overlay** instead (AC 16). Map framing doesn't change.
7. Every editing mode has a sticky **action bar** at the bottom of its tab panel: **Apply** (primary, gold) and **Cancel**. Apply is disabled while the mode's settings would change nothing, or are invalid (the mode's message shows above the bar). **Cancel**, or choosing the View tab, leaves the mode with no change and restores the route layers. **Escape** in a mode acts as Cancel when focus isn't in a select.
8. A mode's settings reset to their defaults each time the mode is entered.
9. The mode code is loaded on first entry (`import()`), with "Loading…" in the tab panel. A failed load shows "This tool couldn't be loaded. Check your connection and try again." with **Try again**.

**History, Undo, Download**

10. **Apply** sends the mode's settings to the worker, which makes a **new version** of the document. The workspace then returns to **View** with every number, chart, list and the map redrawn from the new version, and shows a status toast: "<Step label>. **Undo**", e.g. "Trimmed 2.1 km. Undo". The toast's Undo button works for 6 s; Undo also stays in the header.
11. The panel header kicker shows "GPX · <date> · Edited (<n> steps)" after the first step. The header gets an **Undo** button (icon button, accessible name "Undo <last step label>"; `Ctrl/Cmd+Z` when focus isn't in a text field) and the More menu gets **Download GPX**. Undo goes back one version, up to **10 steps**. Older versions are dropped, and Undo is disabled at the oldest kept version, with the description "No more steps to undo".
12. **Download GPX** saves the current version as `outputFileName(title, 'edited', 'gpx')` (GPX 1.1, `writeGpx`, creator "Traceata GPX workspace (traceata.com)"). Before any step, the item reads **Download GPX** too and saves the file re-written (allowed, harmless: it's how a visitor gets GPX 1.1 out of a 1.0 file).
13. After each Apply and Undo, the viewer data comes from `readGpx(writeGpx(version))`. The panel shows exactly what the downloaded file will show when opened again (unit test: stats of `readGpx(writeGpx(doc))` equal the panel's for every fixture after a no-op trim).
14. **Opening another file** while the history has steps that weren't downloaded since the last change opens a `<dialog>`: "Open <new name>? Your changes to <title> haven't been downloaded." with **Download and open** (downloads, then opens), **Open without saving**, and **Cancel** (focus starts on Cancel). **Close** in the header asks the same, without the first option's "and open". Without unsaved steps, no dialog.
15. **Leaving the page** with unsaved steps triggers the browser's own leave-page confirmation (`beforeunload` with `preventDefault()`). With no unsaved steps there's no prompt.

**Map overlay**

16. `map.ts` gains `setOverlay(overlay | null)` and `setRouteVisible(boolean)`. An overlay holds `lines` (`{ coords, style: 'kept' | 'removed' | 'part', color? , dashed? }`), `circles` (`{ centre, radiusMeters, kind: 'zone' }`), `points` (`{ coord, kind: 'removed' | 'stop' | 'cut' | 'fuel', label? }`) and `markers` (start ring / finish flag on given coordinates). Styles: kept → `--gold` with the viewer's casing; removed → 1.5 px dashed `--ink-faint`; zone → `--coral` fill at 18 % with a 1.5 px `--coral` edge; parts → the given colour. Overlays survive a theme switch (re-added on `style.load`, like the route). Overlay layer ids are prefixed `gpxw-`.

**Landing pages and deep links**

17. `src/components/gpx/GpxWorkspace.astro` (the old `GpxViewer`, renamed) takes props `initialTool?: WorkspaceToolId`, `dropTitle?`, `dropButton?`, `dropFine?`. With `initialTool`, the workspace enters that mode as soon as a file opens (if available for that file; else View, with the toast "This file has no recorded track to trim, so it opened in View.").
18. On `/gpx-viewer/`, a URL hash `#trim` (and later `#clean`, `#split`, `#merge`, `#export`, `#photos`) works like `initialTool`. Switching tabs there updates the hash with `history.replaceState` (no new history entries). Landing pages don't change the URL when tabs change.
19. Every landing page shows, under its drop card, one line: "Opens in the Traceata GPX workspace, where you can also view, <other live modes in plain words> the same file." It's built from the mode registry, so it lists only modes that exist.

**Trim mode**

20. The **Trim** tab panel shows, top to bottom: **Keep from** and **to** sliders; **Privacy zones**; **Also remove**; the summary line; the action bar.
21. **Keep from** and **to** are two `<input type="range">`, each labelled, running over the track's points in file order (all `trkpt`s of all `trk`/`trkseg`, joined). Each one's visible value and `aria-valuetext` read "<distance from the start> · <clock time>" ("1.2 km · 08:14"), or the distance only without times. Distances use the workspace's units; times use `clockTime` with the file's offset rules.
22. The two sliders can't cross: moving one past the other stops it one point short. Arrow keys move one point, Page Up/Down 5 % of the points, Home/End the ends.
23. **Privacy zones**: two selects, **Hide around the start** and **Hide around the end**, each with Off (default), 100 m, 200 m, 500 m, 1 km (imperial: Off, 0.1 mi, 0.25 mi, 0.5 mi, 1 mi; nautical: Off, 0.1 nm, 0.25 nm, 0.5 nm). A zone removes **every** track point within its radius of its centre, **anywhere** in the track. The centre is the first (start) or last (end) point the sliders keep.
24. Each zone's centre is moved by a random offset of 25–50 % of its radius, in a random direction, once per entry into Trim mode, so the gap doesn't point at the house. Where removed points cut through a segment, the output starts a new `<trkseg>`, so no straight line crosses the zone. Waypoints inside a zone are removed. Routes are kept unchanged, and the panel says so: "Planned routes in the file are kept as they are."
25. **Also remove**: **Times** (removes every `<time>` from points, waypoints and metadata; hint "Hides when you were there. Speed and duration can't be worked out without times.") and **Sensor and device data** (removes each point's `<extensions>`, `hdop`, `vdop`, `pdop`, `sat`, `fix`; hint "Heart rate, cadence and similar data."). Both off by default.
26. The summary line updates within one frame for files up to 50,000 points: "Keeps <kept distance> of <total> · <kept points> of <total points> points". Fewer than 2 points left: "Nothing left to keep. Move the sliders or make the zones smaller." and Apply is disabled. All settings at their defaults: Apply is disabled ("Move a slider, turn on a zone or remove something to trim.").
27. **Overlay**: kept part gold, removed parts dashed, each zone's circle at its real radius around its offset centre (what will be hidden, not where the house is), the start ring and finish flag on the first and last kept points.
28. **Apply** step label: "Trimmed <removed distance>" (or "Removed times" / "Removed sensor data" / joined with ", " when several things changed).
29. Given Keep from = first, to = last, zones Off, nothing removed, Apply is disabled. A unit test proves the same settings through `trimDocument` return points, waypoints and routes equal to the input's.

**Trim landing page `/gpx-trimmer/`**

30. `src/pages/gpx-trimmer.astro` uses `ToolPage` (WEB-002) with `<GpxWorkspace initialTool="trim" …/>` in its tool slot and the copy in _Content and SEO_.
31. Its drop card reads **Drop a GPX file to trim** / **Choose a GPX file**.

**GPX output**

32. Every download from the workspace is a GPX 1.1 file that keeps every root namespace declaration and `xsi:schemaLocation` of the original; keeps `<metadata>` (updating `<bounds>` when present); and keeps each kept point's `lat`, `lon`, `ele`, `time`, `name`, `desc`, extensions and other children **as written in the original**, except what a step removed. Empty segments and tracks are dropped.
33. A download is a `Blob` with an object URL revoked after the click. Nothing is sent over the network.

**Viewer behaviour kept**

34. In View mode, every WEB-001 browser check passes unchanged. The `readGpx` snapshot of every fixture is unchanged, and `parse.ts`'s behaviour is unchanged after moving its tokenizer to `xml.ts`.

**Quality**

35. Keyboard: tabs, every control, Apply/Cancel, Undo, Download, the dialog (focus trapped while open, returned after). Focus is visible everywhere, and every control has a visible label.
36. 375 px (phone panel) and 1280 px (side panel), Night and Paper: no sideways scroll, axe WCAG 2.2 A/AA with no serious or critical violations, 44 × 44 px targets (slider thumbs included).
37. Reduced motion: no animation of the panel, the map, or the toast.
38. A 50 MB file (about 400,000 points, from `make-big.mjs`) opens in Trim in under 5 s on the e2e desktop project; moving a slider never blocks the page for more than 100 ms; Apply finishes in under 4 s.
39. A file with HTML in names (`hostile-names.gpx`) shows text literally in every mode and the dialog.
40. Memory: 10 history versions of a 50 MB file stay under 1 GB in Chromium (versions share unchanged point objects; checked with `performance.memory` in the e2e test).

**Privacy page**

41. `#map-tiles` reads: "The [free tools](/tools/) on this website read your files in your browser. Files are never uploaded, stored or sent to us or anyone else, and nothing is kept once you close the page. To draw a map, your browser loads map tiles from OpenFreeMap, which is delivered through Cloudflare. Those requests show your IP address and the area of the map you are viewing, but not your files."

## Technical Notes

### Shell (`src/scripts/workspace/`)

| File          | What                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Tier |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---- |
| `tools.ts`    | `type WorkspaceToolId = 'view' \| 'trim' \| 'clean' \| 'split' \| 'merge' \| 'export' \| 'photos'`; `WORKSPACE_TOOLS: { id, label, hash, needs: 'nothing' \| 'track', verb: string, landing?: PageId, load: () => Promise<ToolModule> }[]` (this story: view, trim); `availableTools(file)`, `toolFromHash(hash)`, `landingLine(currentId)` (AC 19), all pure                                                                                                                          | 1    |
| `history.ts`  | `createHistory(limit = 10)` → `{ push(version, label), undo(), current, canUndo, steps, unsaved, markSaved() }`, pure                                                                                                                                                                                                                                                                                                                                                                  | 1    |
| `contract.ts` | Types only: `ToolModule = { mount(ctx: ToolContext): ToolHandle }`; `ToolContext = { root: HTMLElement; file: OpenFile (title, points: { lon, lat, cumulative, time } Float64Arrays, hasTimes, hasElevation, segmentStarts); units: Units; overlay(o: Overlay \| null): void; setApplyEnabled(ok: boolean, message?: string): void; request<T>(msg): Promise<T> (to the worker); random: () => number }`; `ToolHandle = { settings(): unknown; stepLabel(): string; unmount(): void }` | 3    |
| `shell.ts`    | Tab row, mode lifecycle, action bar, toasts, Undo, Download, dialogs, guards; calls into `viewer.ts` to redraw                                                                                                                                                                                                                                                                                                                                                                         | 3    |
| `worker.ts`   | Replaces `gpx/worker.ts` for the workspace: `open {name, bytes}` → parses **both** `readGpx` (for View) and `parseGpxDocument` (for edits) from the same text; keeps `history` of `GpxDoc`s; `apply {tool, settings}` → runs the tool's pure function (a `Map<WorkspaceToolId, (doc, settings) => GpxDoc>`), writes, re-reads with `readGpx`, returns `{ viewer: ViewerResult, points }` (transferred); `undo`; `download` → `{ text }`; tool-specific `preview` messages              | 3    |

- **Versions share points**: tool functions build new arrays but reuse unchanged `DocPoint` objects (never mutate one), so 10 versions cost little more than one.
- `ui/loader.ts` becomes the workspace loader; `ui/viewer.ts` gets `show(result, name, { keepView })` so a redraw after Apply keeps the panel layout, units, scale and detent.
- `GpxViewer.astro` → `GpxWorkspace.astro`; `GpxInfoPanel.astro` gains the tab row and tab panels; a new `GpxActionBar.astro` (Apply/Cancel) and `GpxReplaceDialog.astro` (`<dialog>`).

### Document model and writer (also used outside the workspace)

| File                                      | What                                                                                                                                                                                                                                                                             | Tier |
| ----------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---- |
| `src/scripts/gpx/xml.ts`                  | `TOKEN`, `local`, `decode`, `attributes`, `number`, `parseTime`, `timeOffsetMinutes` moved out of `parse.ts` unchanged; plus `escapeText`, `escapeAttr`                                                                                                                          | 1    |
| `src/scripts/gpx/document.ts`             | `parseGpxDocument(text, filename): GpxDocResult`                                                                                                                                                                                                                                 | 1    |
| `src/scripts/gpx/write.ts`                | `writeGpx(doc, { creator }): string`                                                                                                                                                                                                                                             | 1    |
| `src/scripts/gpx/geo.ts`                  | `haversineMeters` (re-export), `destination(point, bearingDeg, meters)`, `cumulativeMeters(points)`                                                                                                                                                                              | 1    |
| `src/scripts/gpx/points.ts`               | `trackPoints(doc)` → refs `{ track, segment, index }` + `lon`, `lat`, `cumulative`, `time` arrays and `segmentStarts`; `applyMask(doc, mask, { splitOnGaps })` → new `GpxDoc` (shared by Trim, Clean)                                                                            | 1    |
| `src/scripts/tools/readFile.ts`           | `readBytes`, moved from `gpx/ui/readFile.ts`                                                                                                                                                                                                                                     | 3    |
| `src/scripts/tools/download.ts`           | `downloadBlob(blob, fileName)`                                                                                                                                                                                                                                                   | 3    |
| `src/scripts/tools/fileName.ts`           | `outputFileName(original, suffix, ext)`: strips the extension, replaces `\ / : * ? " < > \|` and control characters with `-`, collapses repeats, max 120 characters, `track` when empty; `("Ride: 5/12.gpx", 'edited', 'gpx')` → `Ride- 5-12-edited.gpx`; empty suffix → no dash | 1    |
| `src/scripts/tools/dropZone.ts`           | `attachDropZone(root, { multiple, onFiles })`, moved out of `ui/loader.ts` (drag depth, `is-over`, iOS `accept` removal, input reset)                                                                                                                                            | 3    |
| `src/components/tools/FileDropZone.astro` | Props `title`, `button`, `fine`, `accept`, `multiple?`; slot `art`; today's `GpxDropZone` markup and CSS with `tool-drop` / `data-drop-*` names                                                                                                                                  | 3    |
| `src/components/tools/TrailMark.astro`    | The trail-mark SVG                                                                                                                                                                                                                                                               | 3    |
| `src/scripts/map/maplibre.ts`             | `loadMapLibre`, `webglWorks`, `STYLE_DARK`, `STYLE_LIGHT`, worker URL fix, stylesheet link, moved out of `gpx/ui/map.ts`                                                                                                                                                         | 3    |

`GpxDocument` types:

```ts
type DocPoint = {
  lat: number;
  lon: number;
  ele: number | null;
  eleText: string | null; // original <ele> text, written back unchanged
  time: number | null;
  timeText: string | null; // ms + original <time> text
  name: string | null;
  desc: string | null;
  /** Every other child element, as exact source text ('<hdop>1.2</hdop><extensions>…</extensions>'). */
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
  rootAttributes: [string, string][]; // xmlns, xmlns:*, xsi:schemaLocation, in source order
  metadata: { raw: string | null; time: number | null; name: string | null; hasBounds: boolean };
  waypoints: DocPoint[];
  routes: DocRoute[];
  tracks: DocTrack[];
  extra: string; // root <extensions>
  title: string; // same rule as ParsedGpx.title
};
type GpxDocResult = { ok: true; doc: GpxDoc } | { ok: false; reason: 'not-gpx' | 'unreadable' | 'empty' };
```

- Parse like `parse.ts`, with the same `TOKEN`. For each unknown child element, remember its source start index (`m.index`), and when its end tag closes, add `text.slice(start, TOKEN.lastIndex)` to the parent's `extra`. Children of unknown elements are not interpreted. Invalid points are dropped, as in `parse.ts`. GPX 1.0 parses the same way, and its 1.0-only children stay in `extra`.
- Writer: `<?xml version="1.0" encoding="UTF-8"?>`; `<gpx version="1.1" creator=… xmlns="http://www.topografix.com/GPX/1/1" …rootAttributes>`; then metadata, `wpt`s, `rte`s, `trk`s, root extensions. Point children in GPX 1.1 order: `ele`, `time`, `name`, `desc`, then `extra`. Original `eleText`/`timeText` when unchanged, else `ele` to 2 decimals and `toISOString()`. `lat`/`lon` to at most 7 decimals with no trailing zeros (`Number(x.toFixed(7)).toString()`: a file format, not display, so no `Intl`). Escape every text and attribute; `extra` verbatim. Two-space indentation, `\n`.

### Trim (`src/scripts/gpx/trim.ts`, Tier 1)

- `clampRange(from, to, moved, count)`; `zoneCentre(point, radius, random)` (bearing `random()·360`, distance `radius·(0.25 + 0.25·random())`, via `destination`); `keepMask({ points, from, to, startZone, endZone })`; `trimDocument(doc, mask, { removeTimes, removeSensorData })` (uses `applyMask` with `splitOnGaps: true`, removes waypoints in zones, strips `<time>` and the sensor children from `extra` with a regex over its top-level elements, updates bounds); `trimSummary(points, mask)`; `trimLabel(...)`.
- The mode sends the zone **centres it drew** with its settings, so the applied file matches the overlay exactly.
- Mode UI: `src/scripts/workspace/modes/trim.ts` (Tier 3).

### Tests

- Unit (`tests/gpx/`, `tests/workspace/`, `tests/tools/`): `xml`, `document` (extensions with namespaces, GPX 1.0, invalid points, hostile text), `write` (round trip `parse → write → parse` for every fixture; `readGpx` stats unchanged after a write; escaping; element order), `points`, `trim` (slider ends, crossing, zone anywhere in the track splits the segment, zone offset always 25–50 % over 1,000 seeds, waypoints in zones, routes untouched, times and sensor data removed, nothing-left), `history` (limit, undo, unsaved/markSaved), `tools` (availability, hash parsing, landing line), `fileName`, `geo`. Add each Tier 1 file to `scripts/coverage/tier1-files.txt`.
- Fixtures: `home-loop.gpx` (starts, passes and ends at the same place), `with-extensions.gpx` (Garmin `gpxtpx` heart rate and cadence, `hdop`, `sat`), `gpx10.gpx`.
- Browser `e2e/gpx-workspace.spec.ts`: lazy loading (AC 1); tab row keyboard; Trim with keyboard → summary; Apply → stats change, kicker shows steps, toast Undo works; Undo in header; Download parsed with `parseGpxDocument` (no `<time>` when Times on, no `<extensions>` when Sensor data on, extensions kept otherwise); replace-file dialog; `beforeunload` registered only with unsaved steps; `#trim` deep link and `replaceState`; `/gpx-trimmer/` opens in Trim with its drop copy and landing line; waypoint-only file → Trim disabled; only `tiles.openfreemap.org` and analytics requests; no storage writes; axe in View and Trim at 375 × 812 and 1280 × 800, both themes. All existing viewer specs keep passing.
- Run skill `browser-verify` on `/gpx-viewer/` and `/gpx-trimmer/`.

## Content and SEO

**`/gpx-viewer/` (the workspace's home)**

- Title: "Free GPX Viewer and Editor, No Upload | Traceata" (48 characters). Description: "See a GPX file on a map with distance, time, speed and climb, then trim it and hide your home. Free, and your file never leaves your browser." (141 characters). Each later mode story updates both to name its task, and keeps them within 65 and 160 characters.
- Kicker **Free GPX viewer and editor**; `h1` **See and edit a GPX file, without uploading it.**; dek: "Drop in a GPX file to see the route, its numbers and charts, then trim it, hide where you live and download a clean copy. Your file is read right here in your browser and never leaves your device."
- How-to: keep the four viewer steps and add a fifth: **Edit if you need to.** "Use the tabs at the top of the panel to trim the file. Every change can be undone, and Download GPX saves the result."
- FAQ: keep the viewer's, and add "Can I edit a GPX file here?" (Trim today; each mode story extends the answer) and "Is the original file changed?" (no, you download a new copy).
- `TOOLS` entry for `gpx-viewer` (WEB-002): name **GPX viewer and editor**, summary "See a GPX file on a map, trim it and download a clean copy."; menu label **GPX viewer and editor**; nav/footer **GPX viewer** (unchanged).
- JSON-LD: name "Traceata GPX Viewer and Editor"; otherwise unchanged.

**`/gpx-trimmer/` (landing)**

- Title: "GPX Trimmer: Cut a Track and Hide Your Home | Traceata" (54 characters). Description: "Trim the start and end of a GPX track, hide everything near your home and remove times. Free, in your browser: the file is never uploaded." (138 characters).
- Kicker **Free GPX trimmer**; `h1` **Trim a GPX track and hide where you live.**; dek: "Cut the start and end of a track, hide everything near your home, and download a clean GPX to share. Your file is read here in your browser and never leaves your device."
- How-to `h2` **How to trim a GPX file**: **Pick the file.** "Drop a .gpx file above, or choose one." / **Choose what to keep.** "Move Keep from and to. The map shows what stays in gold." / **Hide your places.** "Turn on a privacy zone at the start or end. Everything near there is removed, even if the track passes by again later." / **Apply and download.** "Apply the trim, check the numbers, then use Download GPX. Your original file isn't changed."
- Privacy paragraphs: "The trimmer reads your file in your browser. It is never uploaded, stored or sent anywhere." / "Privacy zones are moved a little at random, so the gap in your track doesn't point to its centre." / "To draw the map, your browser loads map tiles from OpenFreeMap. The tile server sees which area you are looking at, never your file."
- FAQ: "Is my GPX file uploaded?", "Does it keep heart rate and cadence?", "Why is my privacy zone not exactly around my home?", "Can I trim a planned route?" (not yet; routes are kept), "Will other apps accept the trimmed file?" (standard GPX 1.1; no promises about other services), "How big a file can it open?" (100 MB).
- App section: `h2` **Record trips that stay private**; body: "Traceata, our iPhone app, keeps every trip on your device: no account, no cloud copy. It imports GPX, KML and FIT files, and you choose what you share."
- JSON-LD: `toolJsonLd({ name: 'Traceata GPX Trimmer', path: '/gpx-trimmer/', description, requirements: 'Requires a browser with WebGL for the map' })` + FAQ.
- Registry: `PAGES` `{ id: 'gpx-trimmer', href: '/gpx-trimmer/', nav: 'GPX trimmer', footer: 'GPX trimmer' }`; `TOOLS` `{ id: 'gpx-trimmer', name: 'GPX trimmer', summary: 'Cut the start and end of a track and hide where you live.', group: 'gpx' }` (not featured: the workspace is the featured GPX entry).
- Canonical: each landing page is its own canonical URL (its copy is its own). Landing pages link to `/gpx-viewer/` in the landing line (AC 19) and through `RelatedTools`.

## Out of Scope

- Merge, Split, Clean, other formats, Photos (WEB-004, 005, 008, 009, 010).
- Redo, and more than 10 steps of history.
- Trimming planned routes or editing waypoints by hand.
- Privacy zones anywhere on the map (only around the start and end).
- Keeping edits between visits or across pages.
- Editing points by dragging them on the map.
