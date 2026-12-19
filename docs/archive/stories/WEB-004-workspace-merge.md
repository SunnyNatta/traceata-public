# WEB-004: Workspace Merge mode: join GPX files into one trip

**Epic:** Tools
**Priority:** Must Have
**Status:** Completed
**Depends on:** WEB-003

## Story

As someone with a multi-day trip recorded as one GPX file per day, or per device,
I want to add the other files to the one I have open and join them in the right order, with the waypoints kept,
So that I can view, edit and download the whole trip as one file, without uploading my tracks anywhere.

## Context

GPS watches, bike computers and phone apps write one file per recording, so a week's ride is often seven files. "Merge GPX files" is one of the most searched GPX tasks.

This story adds the **Merge** mode to the GPX workspace (WEB-003) and its landing page `/merge-gpx-files/`. It follows the workspace's mode contract (`ToolModule`, action bar, Apply/Undo, overlay) and adds the merge logic (`src/scripts/gpx/merge.ts`). It also makes the workspace accept **several files at once**: dropped or chosen several files, it opens Merge with them.

This story owns **the Merge mode, multi-file opening, merge logic and the merge landing page**.

Product law: files never leave the device. Only OpenFreeMap tiles are requested. Nothing is stored.

## Acceptance Criteria

**Getting files into Merge**

1. The workspace's file input gets `multiple`. Dropping or choosing **several** files:
   - on the empty workspace: every file is read, the **earliest** (by first point time; untimed files after timed, in the order given) opens as the current file, and the workspace enters **Merge** with the others already added;
   - on a workspace with a file open: it enters **Merge** with the dropped files added to the current one (no replace dialog: nothing is replaced).
     Dropping **one** file keeps WEB-003's behaviour (replace, with the guard dialog).
2. The **Merge** tab (label **Merge**, hash `#merge`, needs nothing, so it works with waypoint-only files) shows the file list and an **Add files** button (a second `FileDropZone`-style button with `multiple`; dropping files on the stage while in Merge also adds them).
3. Limits: at most **50 files** in the list (the current file counts) and **200 MB** in total. Over the limit: "Only 50 files can be merged at once. <n> files were not added." / "These files add up to more than 200 MB, which is more than the workspace can merge. <n> files were not added." (status region). A single file over 100 MB gets WEB-003's too-big message.
4. Each added file is read in the worker as it is added; a failing file shows its error in its row (WEB-003's messages), isn't merged, and can be removed. Adding the same file twice (same name, size and first point) adds it once: "<name> is already in the list."

**The list**

5. The current file is the first row, labelled "<title> (open now)". Each row: colour swatch (`MULTI_TRACK_COLORS`, in list order, cycling), name, first point date (`kickerDate`, or "No times"), distance, points, and icon buttons **Move up**, **Move down**, **Remove**. Move up is disabled on the first row, Move down on the last. **Remove** is disabled on the open file's row (to drop it, open another file instead), with the description "This is the open file".
6. Added files are placed by the time of their first point (oldest first; untimed after timed, in order added). After a manual move, a newly added timed file goes right before the first timed row whose start is later than its own, without reordering rows the visitor moved. **Sort by time** re-sorts everything.
7. When two timed rows overlap in time, both show "Overlaps with <other name>" in `--coral-ink`, linking to the FAQ answer "Why do two of my files overlap?". Merging still works.
8. Moves and removals are announced politely: "<name> moved to position <k> of <n>." / "<name> removed."

**Options**

9. **How to join** (`GpxSegmented`), default **One track**:
   - **One track** — one `<trk>`, one `<trkseg>` per original segment, in list order. Hint: "Best for one trip recorded in parts. Gaps between files aren't drawn as lines."
   - **One line** — one `<trk>` with one `<trkseg>` holding every point in list order. Hint: "Joins the end of each file to the start of the next with a straight line."
   - **Separate tracks** — one `<trk>` per original track, in list order, keeping names. Hint: "Keeps each day or recording as its own track."
10. **Name** (text input), default: the shared title when all files have the same one, else "<first title> and <n − 1> more". It goes into `<metadata><name>` and, for One track / One line, `<trk><name>`. After Apply it's the workspace's title.
11. **Waypoints** from all files are kept in list order; one with the same name (case-insensitive, trimmed) as an earlier one and within **10 m** of it is dropped as a duplicate. **Routes** are all kept, in list order.
12. Summary line: "<n> files · <distance> · <points> points · <first date> – <last date>" (dates when timed; one date when the same day), plus "<k> duplicate waypoints left out" when k > 0. Apply is disabled with fewer than 2 mergeable rows: "Add at least one more file to merge."

**Overlay and Apply**

13. The overlay draws each row's lines in its swatch colour (routes dashed), the start ring on the first point of the first row and the finish flag on the last point of the last row. For **One line**, the joining steps between files are dashed `--ink-faint`. The map frames all rows once when files are added (the only mode allowed to re-frame, because the area grows), not when reordering.
14. **Apply** makes the merged document the new version (step label "Merged <n> files"); Undo returns to the file as it was before merging. The merged file keeps every point's extensions. Root namespaces are the **union** of all files' declarations; when two files bind the same prefix to different URIs, the later file's prefix is renamed `<prefix>2` in its declaration and in its `extra` text. `<metadata><time>` is the earliest point time, and `<bounds>` covers all points when any file had bounds.
15. For **One track** and **Separate tracks**, the merged distance equals the sum of the rows' distances (unit test, 0.1 m tolerance). For **One line**, it's that sum plus the straight steps between files.

**Landing page `/merge-gpx-files/`**

16. `ToolPage` with `<GpxWorkspace initialTool="merge" dropTitle="Drop GPX files to merge" dropButton="Choose GPX files" />`. Dropping one file there opens it in Merge with an empty "add" list and the hint "Add the files to join to this one."

**Quality**

17. Keyboard: row buttons, Add files, options, Sort by time, Apply/Cancel. After Move up/down, focus stays on the same button of the moved row; after Remove, it goes to the next row's Remove (or the previous one's, or Add files).
18. 375 px: row name/date above numbers, buttons 44 × 44 px; no sideways scroll at 375 and 1280 px, Night and Paper; axe A/AA clean.
19. Ten 5 MB files are read and merged in under 10 s on the e2e desktop project; no long task over 200 ms while reading.

## Technical Notes

- **Logic** `src/scripts/gpx/merge.ts` (Tier 1): `sortByStart`, `insertByStart`, `overlaps`, `mergeDocuments(docs, { mode, name })`, `dedupeWaypoints(waypoints, meters = 10)`, `mergeNamespaces(docs)` + `renamePrefix(extra, from, to)` (rewrites `<from:`, `</from:` and ` from:attr=`; tested on Garmin and Strava extension samples), `defaultName(titles)`, `isDuplicate(a, b)`, `mergeLabel(n)`.
- **Worker** (WEB-003's `workspace/worker.ts`): `addSource {id, name, bytes}` → `sourceAdded {id, title, start, end, distance, points, overlay lines (simplified)}` | `sourceFailed {id, reason}`; `removeSource {id}`; the `apply` handler for `merge` takes `{ order, mode, name }`. Sources are parsed one at a time (queue) and dropped on Cancel or after Apply.
- **Mode UI**: `src/scripts/workspace/modes/merge.ts` (Tier 3); rows built with `createElement`/`textContent`. Register `merge` in `WORKSPACE_TOOLS` with `landing: 'merge-gpx-files'` and verb "merge".
- **Shell change**: `attachDropZone` already reports several files; the shell routes ≥ 2 files to Merge (AC 1). `chooseInitialFile(files)` (pure, in `merge.ts`) picks the earliest.
- **Tests**: `tests/gpx/merge.test.ts` (each rule; distances; namespace clash; duplicates at 9.9 m dropped and 10.1 m kept; initial file choice). Fixtures `day-1.gpx`, `day-2.gpx`, `day-3.gpx` (consecutive days, Garmin extensions), `phone-same-ride.gpx` (overlaps day 2). `e2e/workspace-merge.spec.ts`: drop three files in reverse on the empty workspace → day 1 open, Merge with 2 and 3 sorted; keyboard moves; overlap note; each join mode applied → panel stats and Download parsed (track/segment counts); Undo; limit messages (51 tiny generated files); landing page; axe both themes and widths.

## Content and SEO

- `/gpx-viewer/`: description becomes "See a GPX file on a map with its stats, then trim it, hide your home or merge it with other files. Free, and nothing is uploaded." (keep ≤ 160 when later modes are added); add the FAQ "Can I merge GPX files here?" and a how-to mention of Merge in step 5.
- **Landing** URL: `/merge-gpx-files/`. Title: "Merge GPX Files Online, Free and Private | Traceata" (51 characters). Description: "Join several GPX files into one track, in time order, with waypoints kept. Free and in your browser: your files are never uploaded." (131 characters).
- Kicker **Free GPX merger**; `h1` **Merge GPX files into one trip.**; dek: "Join a week of daily tracks, or a ride recorded in parts, into one GPX file. The files are read here in your browser and never leave your device."
- How-to `h2` **How to merge GPX files**: **Add the files.** "Drop them all above, or choose them; add more any time." / **Check the order.** "Files are sorted by time. Move a file up or down if needed." / **Choose how to join.** "One track keeps gaps between files; one line joins them; separate tracks keep each file apart." / **Apply and download.** "Check the whole trip, then use Download GPX. Your originals aren't changed."
- Privacy paragraphs as WEB-003's landing, with "files".
- FAQ: "Are my GPX files uploaded?", "Why do two of my files overlap?" (two devices recorded the same ride; remove one), "Does merging keep heart rate and other data?", "What happens to waypoints?", "How many files can I merge?" (50 files, 200 MB), "Can I merge GPX files on iPhone?" (choose several in Files).
- App section: `h2` **Keep the whole trip in one place**; body: "Traceata, our iPhone app, imports GPX, KML and FIT files into trips you keep on your phone, with your photos on the route. No account."
- JSON-LD: `toolJsonLd({ name: 'Traceata GPX Merger', path: '/merge-gpx-files/', description, requirements: 'Requires a browser with WebGL for the map' })` + FAQ.
- Registry: `PAGES` nav/footer **Merge GPX**; `TOOLS` `{ id: 'merge-gpx-files', name: 'Merge GPX files', summary: 'Join daily tracks or a ride recorded in parts into one GPX.', group: 'gpx' }`.

## Out of Scope

- Drag-and-drop row reordering (buttons only).
- Removing overlapping points automatically or choosing the better of two recordings.
- Merging other formats before WEB-009 (after it, any format the workspace opens can be merged).
