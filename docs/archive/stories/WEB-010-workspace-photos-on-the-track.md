# WEB-010: Workspace Photos mode: see your photos on the track

**Epic:** Tools
**Priority:** Should Have
**Status:** Completed
**Depends on:** WEB-003, WEB-006

## Story

As someone with a GPX track and photos from the same trip, some of them from a camera without GPS,
I want to add the photos to the open track and see each one where I was when I took it,
So that I can relive the trip with its pictures on the route, the way the Traceata app shows them, without uploading anything.

## Context

The Traceata app shows a trip's photos on its track. A photo without GPS is placed at the track's **closest position by time**, so camera photos land in the right place without any geotagging. This story brings the same view to the GPX workspace (WEB-003) as a **Photos** tab. It is **view only**: photo files are never changed.

The mode is a live demo of an app feature, and its app section says so. Writing the location into the photo files (geotagging) is WEB-016, a separate story that isn't scheduled.

It reuses WEB-006's JPEG/EXIF **reader** (`readSegments`, `photoInfo`, `orientationTransform`, thumbnails and pin style) and adds the time matching, `src/scripts/photos/match.ts`.

This story owns **the Photos mode and time matching**. It has no landing page: there's little search demand for "photos on a GPX track", and "geotag photos" would promise file writing that this story doesn't do. The mode is reached from the workspace's tab row and `/gpx-viewer/#photos`.

**The placement rule must match the app's.** The rule below is "closest position by time", as the owner describes the app. Before implementation, the owner confirms it against the app's source (repo `roamable`), including how the app handles photos far outside the track's time span or in a gap, and their own GPS. If the app differs, the app wins and AC 6–8 are updated in this file first. The app's source file is named in this story when confirmed.

Product law: photos and track stay on the device; photos are read, never changed or uploaded. Only OpenFreeMap tiles are requested (for the track already open). Nothing is stored.

## Acceptance Criteria

**Adding photos**

1. The **Photos** tab (label **Photos**, hash `#photos`, needs a track **with times**; otherwise disabled with "Needs times in the track to place photos") has an **Add photos** button (JPEG, `multiple`; WEB-006's limits of 500 photos and 50 MB each, and its notes for HEIC and other formats). Dropping JPEGs on the stage while a file is open enters Photos with them. Dropping only JPEGs on the **empty** workspace says "Open the GPX track first, then add the photos." and opens nothing.
2. Photos are listed as in WEB-006 (only the first 256 KB of each is read): thumbnail, name, time taken. A photo with no time taken is listed as "No time taken in this photo" and isn't placed.
3. Photos are added to the view, not to the file: they don't change the history and don't count as unsaved changes (except through **Add as waypoints**, AC 12). They stay while the visitor moves between tabs, and are cleared when another file is opened or the workspace is closed (object URLs revoked).

**Lining up the clocks**

4. A photo's time is `DateTimeOriginal` (else `DateTimeDigitized`, else `DateTime`), plus `SubSecTimeOriginal` when present. With `OffsetTimeOriginal`, that offset is used, and the row says "(from the photo)". Otherwise the select **The camera's clock was set to** applies: "UTC±hh:mm" from −12:00 to +14:00 in 15-minute steps. Default: the track's first offset when the file names one, else the device's.
5. **Camera clock correction**: "The camera's clock was `[minutes]` minutes `[seconds]` seconds `[ahead | behind]`", default 0, hint "If the camera's clock was 2 minutes fast, choose 2 minutes ahead." **This photo was taken here** (per row) lets the visitor press the place on the track (or use a **Place on the track** slider with **Set**, WEB-005's single-thumb slider, for keyboard users). The correction becomes the nearest point's time minus the photo's time, rounded to the second. **Escape** cancels; the status line guides: "Press the place on the track where <name> was taken."

**Placement (the app's rule, to be confirmed: see Context)**

6. A photo **without** GPS is placed at the track point whose time is **closest** to the photo's corrected time, across all segments. Ties go to the earlier point.
7. **MVP** (until the app's handling is confirmed): every timed photo gets a position, even far outside the track's time span. A photo more than **30 minutes** from its closest point is still placed, and its row adds the note "Taken <duration> before the track starts" / "after the track ends" / "during a <duration> gap in the track", so a wrong camera clock is easy to spot.
8. A photo **with** its own GPS is placed at its own position (pin with a small `--ink` ring to tell it apart), and the row says "Has its own location". **MVP**, to be confirmed against the app.
9. Summary: "<k> photos on the track · <m> with their own location · <u> without a time".

**On the map and in the panel**

10. Overlay: the track in gold, and each placed photo as a thumbnail pin (WEB-006's style; clusters of pins closer than 24 px into a gold count bubble). Changing the zone or correction moves the pins within 100 ms for 500 photos (binary search per photo, main thread).
11. Pressing a pin opens a popup with a larger thumbnail (up to 240 px wide, the photo itself via object URL, oriented by the browser), the name, the time and "<distance along the track> · <clock time>". It highlights the row. Pressing a row (or its **Show on map** link) flies to the pin and opens it. Pins are `<button>`s named "<name>, taken <time>".
12. **Add as waypoints** is the action bar's primary action (WEB-005's `setPrimaryAction`). It applies a workspace step (label "Added <k> photo waypoints"): one `<wpt>` per placed photo with a time, named by file name, with `<time>` (corrected, UTC) and `<ele>` from the track point when known. Undo removes them. The rest of the mode never changes the file.
13. Under the list, a note: "Photos are only shown here. Your photo files aren't changed."

**Quality**

14. Keyboard: Add photos, the clock controls, per-row buttons, pins and the taken-here flow without a pointer; focus visible; 44 px targets.
15. 375/1280 px, Night/Paper: no sideways scroll, axe A/AA clean.
16. 300 photos of 5 MB each are listed and placed in under 4 s on the e2e desktop project, with no long task over 200 ms.

## Technical Notes

- **Matching** `src/scripts/photos/match.ts` (Tier 1):
  - `photoInstant(taken, zoneMinutes, correctionSeconds)` → UTC ms (EXIF `YYYY:MM:DD HH:MM:SS`, sub-seconds as ms);
  - `closestByTime(times: Float64Array, t)` → index, by binary search over time-sorted indices (sort once per file; unsorted tracks are sorted for matching, and the status says "The track's times aren't in order; photos were placed by sorted time.");
  - `placement(points, t)` → `{ index, lon, lat, ele, along, offsetMs, context: 'within' | 'before' | 'after' | 'gap', gapMs? }`, where `context` only drives the AC 7 note;
  - `correctionFrom(...)`, `splitCorrection(seconds)`, `zoneOptions()`, `defaultZone(trackOffset, deviceOffset)`, `photoWaypoints(placements)` → `DocPoint[]`.
- **Mode UI** `src/scripts/workspace/modes/photos.ts` (Tier 3); register `photos` in `WORKSPACE_TOOLS` with no `landing`, verb "see photos on". The workspace worker's `apply` handler for `photos` adds the waypoints. Photo heads are read as in WEB-006, and rows are built with `createElement`/`textContent`.
- **Shell**: route JPEG drops to Photos (AC 1) with WEB-006's `sniffFormat`.
- **Tests**: `tests/photos/match.test.ts`: closest point by time incl. ties, across segments and gaps, before/after the span, zones and corrections, the unsorted track, waypoints. Fixtures: `camera-no-gps-be.jpg` (`MM`, no offset), `camera-offset.jpg` (+02:00), `phone-gps.jpg` (own location), `tests/fixtures/gpx/photo-walk.gpx` (timed, with a 20-minute gap and elevation). `e2e/workspace-photos.spec.ts`: add photos; summary; pins move with zone and correction; taken-here via the slider; popup; Add as waypoints + Undo + Download parsed; photo files never downloaded or changed; JPEG on empty workspace; axe both themes and widths.

## Content and SEO

- No new page. `/gpx-viewer/`: add Photos to how-to step 5 ("…or add your photos to see them on the route") and the FAQ answer "Can I edit a GPX file here?"; add the FAQ "Can I see my photos on the track?" ("Yes. Add JPEG photos in the Photos tab. Each one is placed where you were when you took it, matched by time, the way the Traceata app does it. Your photos aren't uploaded or changed."). Keep the description ≤ 160.
- In the Photos tab, under the list, one app line: "Traceata, our iPhone app, does this for every trip, automatically. [Get it on the App Store](APP_STORE_URL)."
- No `TOOLS` entry (it isn't a page).

## Out of Scope

- Writing GPS into photo files, downloading photos, or any change to them (WEB-016).
- A landing page.
- RAW, HEIC, PNG and video.
- Photo editing, captions, or saving the photo set between visits.
