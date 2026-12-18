# WEB-005: Split a GPX file

**Epic:** Tools
**Priority:** Must Have
**Status:** New
**Depends on:** WEB-003

## Story

As someone with one long GPX recording of a multi-day trip, or a file too big for my device or a website,
I want to split it by day, at long stops, into equal parts or at points I choose,
So that I get one tidy file per day or stage, without uploading my track anywhere.

## Context

Many trackers record a whole trip in one file, and many devices and sites cap file size or point count. This story adds `/split-gpx-file/`, the counterpart of the merger (WEB-004).

It reuses WEB-003's kit (`parseGpxDocument`, `writeGpx`, `FileDropZone`, `attachDropZone`, `readBytes`, `downloadBlob`, `outputFileName`, `createPreviewMap`) and adds:

- the split logic, `src/scripts/gpx/split.ts`;
- a **ZIP writer**, `src/scripts/tools/zip.ts`, so all parts download as one file. Later stories reuse it: WEB-006 (photos), WEB-009 (KMZ) and WEB-010 (photos). It's a "stored" ZIP (no compression) written in TypeScript, so there's no new dependency.

This story owns **the split page, split logic and the ZIP writer**.

Product law: the file never leaves the device. Only OpenFreeMap tiles are requested. Nothing is stored.

## Acceptance Criteria

**Opening**

1. Same drop zone, reading states and error copy as WEB-003 (with "splitter" for "trimmer"). The "no track" error reads: "This GPX file has no recorded track to split."

**Ways to split**

2. **Split by** is a `GpxSegmented` radio group with four options. The first one available is selected when a file opens:
   - **Day** — a new part at each local midnight. Needs times; disabled with the hint "Needs times in the file" otherwise.
   - **Stops** — a new part wherever the time between two points is at least the chosen gap. Needs times (same hint). Also splits between `<trkseg>`s whose gap is at least the chosen gap.
   - **Equal parts** — 2 to 20 parts of equal distance.
   - **Points I choose** — cuts at points the visitor adds.
3. **Day** shows a **Time zone** select: "The file's time zone (UTC+02:00)" — the first point's offset, via `utcOffsetLabel`, only when the file names one — and "This device's time zone (Europe/Berlin)" (`Intl.DateTimeFormat().resolvedOptions().timeZone`). The default is the file's zone when it has one. A day with no points makes no part.
4. **Stops** shows a **Gap at least** select: 15 min, 30 min, 1 hour, 2 hours, 4 hours, 8 hours. Default **1 hour**. The points on both sides of a gap go to different parts; nothing is lost or repeated.
5. **Equal parts** shows a number input **Parts** (2–20, default 2, steppers and arrow keys). Each cut is at the first point whose distance from the start is at least `k × total / parts`. The cut point ends one part **and** starts the next (repeated), so the parts join up on the map.
6. **Points I choose** shows the WEB-003 range slider (one thumb, labelled **Cut at**, same value text "<distance> · <time>") and an **Add cut here** button. Cuts are listed as chips ("Cut at 42.1 km · 13:05", each with a **Remove cut** button), at most 50, never two at the same point (the button is disabled there). Clicking the track on the map moves the slider to the nearest point. As in Equal parts, the cut point is repeated in both parts.
7. Any split that would give one part, or more than **100** parts, shows "This would make <n> parts. Choose a bigger gap or fewer cuts." (for more than 100) or "Nothing to split with these settings." (for one part), and disables the downloads.

**Parts**

8. Under the options, a list of the resulting parts updates live. Each row has its colour swatch (`MULTI_TRACK_COLORS`, cycling), its name, "<distance> · <duration or 'No times'> · <points> points", and a **Download** button for that part alone.
9. Part names: **Day** → "<title> – <weekday, date>" (e.g. "Alps week – Tue 14 May 2026", with `Intl.DateTimeFormat(locale, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })`, in the chosen zone); other modes → "<title> – part <k> of <n>". The name goes into `<metadata><name>` and `<trk><name>`. The file name is `outputFileName(title, 'day-2026-05-14', 'gpx')` for days (ISO date in the chosen zone) and `outputFileName(title, 'part-03', 'gpx')` otherwise (two-digit, or three-digit past 99).
10. The preview map draws each part in its swatch colour, with the start ring and finish flag of the whole file, and a small numbered marker at the start of each part (text "1", "2"…, `--ink` on `--surface-raised`, 24 px circle; markers are `aria-hidden` because the list carries the same facts).

**What a part keeps**

11. Each part is a GPX 1.1 file (WEB-003 writer) with every root namespace of the original, the original `<metadata>` with the part's name, `<time>` = the part's first point time and `<bounds>` of the part, one `<trk>` per original track that has points in the part (keeping its `name` unless the part rename applies, `desc`, `type` and `extra`), and the points' extensions unchanged.
12. **Waypoints** go to the part with the **closest point**, by distance (ties go to the earlier part). With **Copy waypoints to every part** checked (default off), every part gets all waypoints.
13. **Routes** (`<rte>`) are not split: they go to the first part, and the list says under the parts: "Planned routes in the file are kept in part 1."

**Download all**

14. **Download all (.zip)** saves `outputFileName(title, 'split', 'zip')` holding every part's file, with the part file names from AC 9, in order. The ZIP opens in macOS Finder (Archive Utility), Windows Explorer and `unzip -t` without errors or warnings (checked by hand on each and by an e2e test that runs `unzip -t` when it is installed on the CI image, or skips with a reason).
15. File names with non-ASCII letters (e.g. "Côte d'Azur") keep them in the ZIP (UTF-8 flag set).

**Quality**

16. Keyboard: options, slider, Add cut here, Remove cut, every Download work with the keyboard; focus visible; after **Remove cut**, focus goes to the next chip or to **Add cut here**.
17. 375 px and 1280 px, Night and Paper: no sideways scroll, axe A/AA clean, 44 px targets.
18. Splitting a 50 MB file by day takes under 3 s on the e2e desktop project and **Download all** under 5 s.

## Technical Notes

- **Logic** `src/scripts/gpx/split.ts` (Tier 1), working on WEB-003's `trackPoints(doc)` arrays:
  - `cutsByDay(time, zone)` → indices where the local date changes. `zone` is `{ kind: 'offset', minutes }` or `{ kind: 'iana', name }`. For IANA zones, use `Intl.DateTimeFormat('en-CA', { timeZone, year, month, day })` to get `YYYY-MM-DD` per point (cache per hour bucket so 400,000 points stay fast). Test across a DST change (Europe/Berlin, last Sunday of March) and across the date line;
  - `cutsByGap(time, segmentStarts, gapMs)`;
  - `cutsByDistance(cumulative, parts)`;
  - `normaliseCuts(cuts, count)` (sorted, unique, no 0 or last);
  - `partRanges(cuts, count, { repeatCutPoint })` → `[start, end]` per part (Day and Stops: no repeat; Equal parts and Points I choose: repeat);
  - `splitDocument(doc, ranges, { names, copyWaypoints })` → `GpxDoc[]`;
  - `nearestPart(waypoint, parts)`;
  - `partName(title, mode, k, n, dayLabel)` and `partSuffix(...)`.
- **ZIP writer** `src/scripts/tools/zip.ts` (Tier 1): `zipStore(entries: { name: string; data: Uint8Array; modified: Date }[]): Blob`.
  - Local file header (`0x04034b50`), version needed 20, general purpose flag bit 11 (UTF-8 names), method 0 (stored), DOS time/date from `modified`, CRC-32, sizes, name; then data. Central directory entries (`0x02014b50`) and end of central directory (`0x06054b50`). No data descriptors, no ZIP64: refuse (throw a typed error) above 65,535 entries or 4 GiB, which the 100-part cap never reaches.
  - `crc32(bytes)` with a precomputed 256-entry table (polynomial `0xEDB88320`).
  - Tests: `crc32` of `""` = `0x00000000`, of `"123456789"` = `0xCBF43926`, of `"The quick brown fox jumps over the lazy dog"` = `0x414FA339`; a test-only reader (`tests/tools/readZip.ts`) parses the central directory and checks every entry's name, size, CRC and bytes; UTF-8 flag and name bytes for "Côte d'Azur.gpx"; DOS date encoding for 2026-05-14 13:05:08 (seconds halved); empty archive.
- **Worker**: reuse WEB-003's `gpxDocWorker.ts`, adding `{ type: 'export-parts', settings }` → `{ type: 'parts', files: { name, text }[] }`. The ZIP is built on the main thread from the texts (`TextEncoder`), off the critical path.
- **Page**: `src/components/tools/GpxSplitter.astro` + `src/scripts/tools/splitter/page.ts` (Tier 3). Map click → nearest point: reuse the viewer's `nearestIndex` idea on lon/lat (pure helper `nearestPointIndex(lon, lat, clickLon, clickLat)` in `split.ts`, Tier 1).
- **Tests**: `tests/gpx/split.test.ts` (every function above, plus: no point lost or doubled for Day and Stops; cut point repeated exactly once for Equal parts; waypoint assignment; routes to part 1; >100 parts and one-part refusals), `tests/tools/zip.test.ts`. Fixtures: `three-days.gpx` (one file, three local days, one 3-hour lunch stop, two segments), `night-ride-dst.gpx` (crosses the March DST change at night). `e2e/split-gpx-file.spec.ts`: each mode on `three-days.gpx`; part list counts and names; single part download parsed; Download all → read the ZIP with the test reader and parse each entry; disabled states and messages; axe both themes and widths.

## Content and SEO

- URL: `/split-gpx-file/`. Title: "Split a GPX File by Day or Distance, Free | Traceata" (52 characters). Description: "Split one GPX track into days, stages or equal parts, or cut it where you choose. Free and in your browser: the file is never uploaded." (135 characters).
- Kicker **Free GPX splitter**; `h1` **Split a GPX file into days or stages.**; dek: "Cut one long recording into a file per day, at long stops, into equal parts or wherever you choose. The file is read here in your browser and never leaves your device."
- How-to `h2` **How to split a GPX file**: **Pick the file.** / **Choose how to split.** "By day, at stops, into equal parts, or at points you pick on the map." / **Check the parts.** "Each part is listed with its distance and time, and drawn in its own colour." / **Download.** "One part at a time, or all of them in a ZIP."
- Privacy paragraphs as WEB-003's, with "splitter".
- FAQ: "Is my GPX file uploaded?", "Which time zone does Split by day use?", "Why is the cut point in both parts?", "What happens to waypoints and routes?", "How do I open the ZIP on iPhone?" (tap it in Files to unpack), "Is there a size limit?" (100 MB).
- App section: `h2` **One trip, every day of it**; body: "Traceata, our iPhone app, imports GPX, KML and FIT files and keeps each trip with its photos and notes, on your phone. No account."
- JSON-LD: `toolJsonLd({ name: 'Traceata GPX Splitter', path: '/split-gpx-file/', description, requirements: 'Requires a browser with WebGL for the map preview' })` + FAQ.
- Registry: `TOOLS` `{ id: 'split-gpx-file', name: 'Split a GPX file', summary: 'Cut one long track into days, stages or equal parts.', group: 'gpx' }` (not featured: the menu holds five); nav/footer **Split GPX**.

## Out of Scope

- Splitting planned routes (`<rte>`).
- Compressed (deflate) ZIPs. Stored is enough for text files of this size, and `CompressionStream('deflate-raw')` could be added later without changing the API.
- Splitting by point count or file size (Equal parts covers most needs; add later if asked).
- Merging parts back (WEB-004).
