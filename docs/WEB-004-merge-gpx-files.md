# WEB-004: Merge GPX files

**Epic:** Tools
**Priority:** Must Have
**Status:** New
**Depends on:** WEB-003

## Story

As someone with a multi-day trip recorded as one GPX file per day, or per device,
I want to join the files into one GPX, in the right order, with the waypoints kept,
So that I can view, share or import the whole trip as one, without uploading my tracks anywhere.

## Context

GPS watches, bike computers and phone apps write one file per recording, so a week's ride is often seven files. "Merge GPX files" is one of the most searched GPX tasks, and the tools that do it online upload the files.

This story adds `/merge-gpx-files/`. It reuses WEB-003's kit unchanged: `parseGpxDocument`, `writeGpx`, `FileDropZone` (with `multiple`), `attachDropZone`, `readBytes`, `downloadBlob`, `outputFileName`, `createPreviewMap`. It adds the merge logic (`src/scripts/gpx/merge.ts`) and the page.

This story owns **the merge page and merge logic**. Splitting one file is WEB-005, cleaning WEB-008.

Product law: files never leave the device. Only OpenFreeMap tiles are requested (already on the privacy page). Nothing is stored.

## Acceptance Criteria

**Adding files**

1. The drop zone reads **Drop GPX files here** with the button **Choose GPX files**, accepts several files at once (`multiple`), and also accepts more files after the first ones (dropped on the tool or chosen with **Add more files**).
2. Limits: at most **50 files** and **200 MB in total**. Files over the limit aren't added, and the page says (status region, not alert): "Only 50 files can be merged at once. <n> files were not added." or "These files add up to more than 200 MB, which is more than the merger can open. <n> files were not added." A single file over 100 MB gets WEB-003's too-big message with "merger" for "trimmer".
3. Each file is read in the worker as it is added. A file that fails shows in the list with its error (WEB-003's messages; a file with only waypoints is **accepted**), is not merged, and has a **Remove** button.
4. Adding the same file twice (same name, same size, same first point) adds it once and says "<name> is already in the list."

**The list**

5. Each file is a row with a colour swatch (the viewer's `MULTI_TRACK_COLORS`, in list order, cycling), the file name, the date of its first point (`kickerDate`, or "No times" when it has none), its distance, its points count, and three buttons: **Move up**, **Move down**, **Remove** (icon buttons with those accessible names; Move up disabled on the first row, Move down on the last).
6. When files are added, the list is **sorted by the time of each file's first point**, oldest first; files without times go after the timed ones in the order they were added. After a manual move, adding more files inserts them by time among the timed rows without reordering the rows the visitor moved (rule: a new timed file goes right before the first timed row whose start is later than its own).
7. A **Sort by time** button re-sorts the whole list by AC 6's rule.
8. When two timed files overlap in time (one starts before the other ends), both rows show the note "Overlaps with <other name>" in `--coral-ink`, and the merge still works. This is the common "same ride from watch and phone" mistake, so the note links to the FAQ answer "Why do two of my files overlap?".
9. Moving or removing a row announces the new position in a polite live region: "<name> moved to position <k> of <n>." / "<name> removed."

**Options**

10. **How to join** (a `GpxSegmented` radio group), default **One track**:
    - **One track** — one `<trk>`, one `<trkseg>` per original segment, in list order. Hint: "Best for one trip recorded in parts. Gaps between files aren't drawn as lines."
    - **One line** — one `<trk>` with a single `<trkseg>` holding every point in list order. Hint: "Joins the end of each file to the start of the next with a straight line."
    - **Separate tracks** — one `<trk>` per original track, in list order, each keeping its name. Hint: "Keeps each day or recording as its own track."
11. **Name** text input, default: the first file's title when every file has the same title, else "<first title> and <n − 1> more". The name goes into `<metadata><name>` and, for One track / One line, the `<trk><name>`.
12. **Waypoints**: all waypoints from all files are kept, in list order. A waypoint with the same name (case-insensitive, trimmed) as an earlier one and within **10 m** of it is dropped as a duplicate. The summary counts them: "<k> duplicate waypoints left out".
13. **Routes**: all `<rte>` from all files are kept unchanged, in list order.

**Preview and output**

14. The preview map shows each file's track in its swatch colour (routes dashed), the overall start ring on the first point of the first row and the finish flag on the last point of the last row. With **One line**, the joining steps between files are drawn as a thin dashed `--ink-faint` line. Re-ordering updates the map without re-framing it.
15. The summary line reads "<n> files · <distance> · <points> points · <first date> – <last date>" (the dates only when the files have times; one date when they're the same day). Distances in the units of the `GpxSegmented` units control.
16. **Download merged GPX** saves `outputFileName(name, 'merged', 'gpx')` — e.g. "Alps week-merged.gpx" — a GPX 1.1 file written with WEB-003's `writeGpx`: root namespaces are the **union** of every file's namespace declarations (when two files bind the same prefix to different URIs, the later file's prefix is renamed `<prefix>2` in its `extra` text and declaration); `<metadata>` has the name, the earliest point time as `<time>`, and `<bounds>` of all points; every point keeps its extensions.
17. The button is disabled with fewer than 2 mergeable files, and the hint under it says "Add at least two files to merge."
18. The merged file opens in the GPX viewer; for **One track** and **Separate tracks** its distance equals the sum of the files' distances (unit test, 0.1 m tolerance). For **One line** it is that sum plus the straight steps between files.

**Quality**

19. Keyboard: every row button, the options, Sort by time, Add more files and Download work with the keyboard; after **Move up/down**, focus stays on the same button of the moved row; after **Remove**, focus goes to the next row's Remove (or the previous row's, or **Add more files** when the list is empty).
20. At 375 px the rows stack name/date above the numbers and the three buttons stay 44 × 44 px; no sideways scroll at 375 and 1280 px, Night and Paper; axe A/AA clean.
21. Ten 5 MB files (generated) are read and merged in under 10 s on the e2e desktop project; the page stays responsive while files are being read (no long task over 200 ms).

## Technical Notes

- **Logic** `src/scripts/gpx/merge.ts` (Tier 1):
  - `sortByStart(items)` and `insertByStart(list, item)` (AC 6 rules, on `{ id, start: number | null }`);
  - `overlaps(list)` → pairs of ids whose `[start, end]` intersect;
  - `mergeDocuments(docs, { mode: 'one-track' | 'one-line' | 'separate', name })` → `GpxDoc`;
  - `dedupeWaypoints(waypoints, meters = 10)`;
  - `mergeNamespaces(docs)` → `{ rootAttributes, renames: Map<docIndex, Map<prefix, newPrefix>> }`, and `renamePrefix(extra, from, to)` that rewrites `<from:` / `</from:` / ` from:attr=` in an `extra` string (tested on Garmin and Strava extension samples);
  - `defaultName(titles)`;
  - `isDuplicate(a, b)` (name, size, first point).
- **Worker**: extend WEB-003's `gpxDocWorker.ts` with a multi-document mode, or add `src/scripts/tools/gpxDocsWorker.ts` that holds a `Map<id, GpxDoc>`. Messages: `add {id, name, bytes}` → `added {id, title, start, end, distance, points, preview}` | `failed {id, reason}`; `remove {id}`; `export {order, mode, name}` → `file {text}`. Files are read one at a time (queue) so memory peaks at one file's text plus the parsed docs.
- **Page**: `src/components/tools/GpxMerger.astro` + `src/scripts/tools/merger/page.ts` (Tier 3). Rows are built with `document.createElement` and `textContent` (file names are untrusted).
- **Units, swatches, markers**: reuse `format.ts`, `GpxSegmented`, `ui/palette.ts`'s `MULTI_TRACK_COLORS`, `previewMap`.
- **Tests**: `tests/gpx/merge.test.ts` (every rule above; three made-up docs with known distances; namespace clash; duplicate waypoints at 9.9 m kept-out and 10.1 m kept); fixtures `day-1.gpx`, `day-2.gpx`, `day-3.gpx` (consecutive days, Garmin extensions), `phone-same-ride.gpx` (overlaps day-2). `e2e/merge-gpx-files.spec.ts`: add three files in reverse order → sorted; move and remove with the keyboard; overlap note; each mode's download parsed and checked (track/segment counts); limit messages (generate 51 tiny files in the test); axe both themes and widths; only tiles and analytics requests.

## Content and SEO

- URL: `/merge-gpx-files/`. Title: "Merge GPX Files Online, Free and Private | Traceata" (51 characters). Description: "Join several GPX files into one track, in time order, with waypoints kept. Free and in your browser: your files are never uploaded." (131 characters).
- Kicker **Free GPX merger**; `h1` **Merge GPX files into one trip.**; dek: "Join a week of daily tracks, or a ride recorded in parts, into one GPX file. The files are read here in your browser and never leave your device."
- How-to `h2` **How to merge GPX files**: **Add the files.** "Drop them above or choose them; add more any time." / **Check the order.** "Files are sorted by time. Move a file up or down if needed." / **Choose how to join.** "One track keeps gaps between files; one line joins them; separate tracks keep each file apart." / **Download.** "You get one new file; the originals aren't changed."
- Privacy paragraphs: as WEB-003's, with "merger" and "files".
- FAQ: "Are my GPX files uploaded?", "Why do two of my files overlap?" (two devices recorded the same ride; remove one), "Does merging keep heart rate and other data?", "What happens to waypoints?", "How many files can I merge?" (50 files, 200 MB), "Can I merge GPX files on iPhone?" (yes, choose several in Files).
- App section: `h2` **Keep the whole trip in one place**; body: "Traceata, our iPhone app, imports GPX, KML and FIT files into trips you keep on your phone, with your photos on the route. No account."
- JSON-LD: `toolJsonLd({ name: 'Traceata GPX Merger', path: '/merge-gpx-files/', description, requirements: 'Requires a browser with WebGL for the map preview' })` + FAQ.
- Registry: `TOOLS` `{ id: 'merge-gpx-files', name: 'Merge GPX files', summary: 'Join daily tracks or a ride recorded in parts into one GPX.', group: 'gpx', featured: true }`; nav/footer **Merge GPX**; menu label **Merge GPX files**.

## Out of Scope

- Drag-and-drop re-ordering of rows (buttons only in this story).
- Removing overlapping points automatically, or picking the "better" of two overlapping recordings.
- Merging other formats (WEB-009).
- Trimming or cleaning while merging (WEB-003, WEB-008).
