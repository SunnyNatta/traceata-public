# WEB-005: Workspace Split mode: cut a GPX file into days or stages

**Epic:** Tools
**Priority:** Must Have
**Status:** Completed
**Depends on:** WEB-003

## Story

As someone with one long GPX recording of a multi-day trip, or a file too big for my device or a website,
I want to split it by day, at long stops, into equal parts or at points I choose, and download the parts,
So that I get one tidy file per day or stage, without uploading my track anywhere.

## Context

This story adds the **Split** mode to the GPX workspace (WEB-003) and its landing page `/split-gpx-file/`. Unlike Trim, Split produces **several files**, so its action bar downloads the parts instead of applying a step. One part can also be **kept in the workspace** as a step, to keep editing it.

It adds:

- the split logic, `src/scripts/gpx/split.ts`;
- a **ZIP writer**, `src/scripts/tools/zip.ts` (stored, uncompressed, written in TypeScript, so there's no new dependency). WEB-006 and WEB-016 (photos) and WEB-009 (KMZ) reuse it;
- one addition to the mode contract: a mode can replace **Apply** with its own primary action (AC 9).

This story owns **the Split mode, split logic, the ZIP writer, the contract's custom action and the split landing page**.

Product law: the file never leaves the device. Only OpenFreeMap tiles are requested. Nothing is stored.

## Acceptance Criteria

**Ways to split**

1. The **Split** tab (label **Split**, hash `#split`, needs a track) shows **Split by** (`GpxSegmented`) with four options. The first available one is selected on entry:
   - **Day** — a new part at each local midnight. Needs times; disabled with the hint "Needs times in the file" otherwise.
   - **Stops** — a new part wherever the time between two points is at least the chosen gap (and between segments with such a gap). Needs times.
   - **Equal parts** — 2 to 20 parts of equal distance.
   - **Points I choose** — cuts where the visitor puts them.
2. **Day** has a **Time zone** select: "The file's time zone (UTC+02:00)" (the first point's offset, via `utcOffsetLabel`, only when the file names one) and "This device's time zone (Europe/Berlin)". Default: the file's when it has one. Days without points make no part.
3. **Stops** has **Gap at least**: 15 min, 30 min, 1 hour (default), 2 hours, 4 hours, 8 hours. Points either side of a gap go to different parts; nothing is lost or repeated.
4. **Equal parts** has a number input **Parts** (2–20, default 2). Each cut is at the first point whose distance from the start is at least `k × total / parts`. The cut point ends one part **and** starts the next, so parts join up.
5. **Points I choose** has a single-thumb slider **Cut at** (WEB-003's slider behaviour and value text "<distance> · <time>") and an **Add cut here** button. Cuts are listed as chips ("Cut at 42.1 km · 13:05", each with **Remove cut**), at most 50, never two at one point (the button is disabled there). Pressing the track on the map moves the slider to the nearest point. As in Equal parts, the cut point is repeated in both parts.
6. Settings giving one part show "Nothing to split with these settings."; over **100** parts: "This would make <n> parts. Choose a bigger gap or fewer cuts." In both cases the downloads are disabled.

**Parts list and overlay**

7. Under the options, the parts list updates live. Each row: swatch (`MULTI_TRACK_COLORS`, cycling), name, "<distance> · <duration or 'No times'> · <points> points", and two buttons: **Download** (that part alone) and **Keep only this part**.
8. The overlay draws each part in its swatch colour, the whole file's start ring and finish flag, and a numbered 24 px marker at each part's start (`--ink` on `--surface-raised`, `aria-hidden`, since the list carries the same facts).

**Actions**

9. Split's action bar shows **Download all (.zip)** (primary) and **Cancel** instead of Apply. The contract gains `ToolContext.setPrimaryAction({ label, run, enabled })`; modes that don't call it keep Apply.
10. **Download all (.zip)** saves `outputFileName(title, 'split', 'zip')` with every part's file in order. The ZIP opens without errors or warnings in macOS Archive Utility, Windows Explorer and `unzip -t` (manual check in the PR, and an e2e check that runs `unzip -t` when the CI image has it, or skips with a reason). Non-ASCII names ("Côte d'Azur") are kept (UTF-8 flag).
11. **Keep only this part** applies a step (label "Kept part <k> of <n>") that makes that part the workspace's file. The panel returns to View, and Undo restores the whole file.
12. Downloading doesn't change the history, and doesn't count as saving the workspace's file (the unsaved-changes guard is about the workspace's own version).

**What a part keeps**

13. Part names: **Day** → "<title> – <weekday, date>" (`Intl.DateTimeFormat(locale, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })` in the chosen zone, e.g. "Alps week – Tue 14 May 2026"); otherwise "<title> – part <k> of <n>". The name goes into `<metadata><name>` and `<trk><name>`. File names: `outputFileName(title, 'day-2026-05-14', 'gpx')` (ISO date in the chosen zone) or `outputFileName(title, 'part-03', 'gpx')` (two digits; three past 99).
14. Each part is GPX 1.1 (WEB-003 writer) with the original's root namespaces and metadata (part name, `<time>` = first point time, `<bounds>` of the part), one `<trk>` per original track with points in it (keeping `desc`, `type`, `extra`), and extensions unchanged.
15. **Waypoints** go to the part with the closest point (ties to the earlier part); **Copy waypoints to every part** (checkbox, off) puts all waypoints in every part. **Routes** go to part 1, and the panel says "Planned routes in the file are kept in part 1."

**Landing page `/split-gpx-file/`**

16. `ToolPage` with `<GpxWorkspace initialTool="split" dropTitle="Drop a GPX file to split" />`.

**Quality**

17. Keyboard: options, slider, Add cut here, Remove cut (focus then goes to the next chip or Add cut here), every Download and Keep button; focus visible; 44 px targets.
18. 375/1280 px, Night/Paper: no sideways scroll, axe A/AA clean.
19. Splitting a 50 MB file by day takes under 3 s on the e2e desktop project; Download all under 5 s.

## Technical Notes

- **Logic** `src/scripts/gpx/split.ts` (Tier 1), on WEB-003's `trackPoints` arrays:
  - `cutsByDay(time, zone)` (`{ kind: 'offset', minutes } | { kind: 'iana', name }`; IANA dates via `Intl.DateTimeFormat('en-CA', { timeZone, year, month, day })`, cached per hour bucket; tested across the March DST change in Europe/Berlin and across the date line);
  - `cutsByGap(time, segmentStarts, gapMs)`, `cutsByDistance(cumulative, parts)`, `normaliseCuts(cuts, count)`;
  - `partRanges(cuts, count, { repeatCutPoint })`;
  - `splitDocument(doc, ranges, { names, copyWaypoints })` → `GpxDoc[]`; `nearestPart(waypoint, parts)`;
  - `partName(...)`, `partSuffix(...)`, `nearestPointIndex(lon, lat, clickLon, clickLat)`.
- **ZIP writer** `src/scripts/tools/zip.ts` (Tier 1): `zipStore(entries: { name; data: Uint8Array; modified: Date }[]): Blob` with local headers (`0x04034b50`, version 20, flag bit 11 for UTF-8, method 0, DOS time/date, CRC-32, sizes), central directory (`0x02014b50`) and end record (`0x06054b50`); no data descriptors and no ZIP64. A typed error is thrown above 65,535 entries or 4 GiB. `crc32(bytes)` uses a 256-entry table (`0xEDB88320`). Tests: `crc32("")` = `0x00000000`, `"123456789"` = `0xCBF43926`, `"The quick brown fox jumps over the lazy dog"` = `0x414FA339`; a test-only reader `tests/tools/readZip.ts` checks names, sizes, CRCs and bytes; UTF-8 flag; DOS date for 2026-05-14 13:05:08 (seconds halved); empty archive.
- **Worker**: the `split` preview message returns part summaries and overlay lines; `splitFiles {settings}` → `{ files: { name, text }[] }`; Keep only this part uses the normal `apply` path with `{ settings, keep: k }`. The ZIP is built on the main thread from `TextEncoder` output.
- **Mode UI** `src/scripts/workspace/modes/split.ts` (Tier 3); register `split` with `landing: 'split-gpx-file'`, verb "split".
- **Tests**: `tests/gpx/split.test.ts` (every function; no point lost or doubled for Day/Stops; cut point repeated once for Equal/Points; waypoints; routes; one-part and >100 refusals), `tests/tools/zip.test.ts`. Fixtures `three-days.gpx` (three local days, a 3-hour stop, two segments), `night-ride-dst.gpx`. `e2e/workspace-split.spec.ts`: each mode; names; single download parsed; ZIP read with the test reader; Keep only this part + Undo; landing page; axe both themes and widths.

## Content and SEO

- `/gpx-viewer/`: add Split to the how-to step 5 and the FAQ "Can I edit a GPX file here?"; keep the description ≤ 160.
- **Landing** URL: `/split-gpx-file/`. Title: "Split a GPX File by Day or Distance, Free | Traceata" (52 characters). Description: "Split one GPX track into days, stages or equal parts, or cut it where you choose. Free and in your browser: the file is never uploaded." (135 characters).
- Kicker **Free GPX splitter**; `h1` **Split a GPX file into days or stages.**; dek: "Cut one long recording into a file per day, at long stops, into equal parts or wherever you choose. The file is read here in your browser and never leaves your device."
- How-to `h2` **How to split a GPX file**: **Pick the file.** / **Choose how to split.** "By day, at stops, into equal parts, or at points you pick on the map." / **Check the parts.** "Each part is listed with its distance and time, and drawn in its own colour." / **Download.** "One part at a time, or all of them in a ZIP."
- Privacy paragraphs as WEB-003's landing.
- FAQ: "Is my GPX file uploaded?", "Which time zone does Split by day use?", "Why is the cut point in both parts?", "What happens to waypoints and routes?", "How do I open the ZIP on iPhone?" (tap it in Files), "Is there a size limit?" (100 MB).
- App section: `h2` **One trip, every day of it**; body: "Traceata, our iPhone app, imports GPX, KML and FIT files and keeps each trip with its photos and notes, on your phone. No account."
- JSON-LD: `toolJsonLd({ name: 'Traceata GPX Splitter', path: '/split-gpx-file/', description, requirements: 'Requires a browser with WebGL for the map' })` + FAQ.
- Registry: `PAGES` nav/footer **Split GPX**; `TOOLS` `{ id: 'split-gpx-file', name: 'Split a GPX file', summary: 'Cut one long track into days, stages or equal parts.', group: 'gpx' }`.

## Out of Scope

- Splitting planned routes.
- Compressed ZIPs (`CompressionStream('deflate-raw')` could be added later without changing the API).
- Splitting by point count or file size.
