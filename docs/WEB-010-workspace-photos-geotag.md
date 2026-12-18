# WEB-010: Workspace Photos mode: geotag camera photos from the open track

**Epic:** Tools
**Priority:** Should Have
**Status:** New
**Depends on:** WEB-003, WEB-005, WEB-006

## Story

As someone who took photos with a camera that has no GPS, while my phone or watch recorded the trip,
I want to add my photos to the track I have open, see them on the route, and download copies with the place written in,
So that my photos show up where they happened in maps and apps, without uploading my photos or my track.

## Context

Mirrorless and DSLR cameras usually have no GPS. The classic fix is **geotagging from a GPX**: each photo's time-taken is looked up on the track, and the position at that moment is written into the photo's EXIF.

In the GPX workspace (WEB-003) the track is already open, so this is a **Photos** tab: add photos, line up the camera's clock, see them as pins along the route, then download geotagged copies. The photo points can also be **added to the file as waypoints** (a normal workspace step). The landing page is `/geotag-photos/`.

It reuses WEB-006's JPEG/EXIF kit (`readSegments`, `readExif`, `photoInfo`, `orientationTransform`, the photo worker, pin style) and WEB-005's `zipStore`. It adds:

- **time matching**, `src/scripts/photos/match.ts`;
- an **EXIF GPS writer**, `src/scripts/photos/writeGps.ts`, which adds a GPS block without moving any existing data in the photo.

This story owns **the Photos mode, time matching, the GPS writer and the geotag landing page**. Removing a location from photos stays WEB-006 (a separate page: those visitors have no track).

Product law: photos and track never leave the device. Only OpenFreeMap tiles are requested (for the track the visitor opened). Image data is never re-encoded. Nothing is stored.

## Acceptance Criteria

**Adding photos**

1. The **Photos** tab (label **Photos**, hash `#photos`, needs a track **with times**; disabled otherwise with "Needs times in the track to match photos") has an **Add photos** button (JPEG, `multiple`, WEB-006's limits of 500 photos and 50 MB each, and its notes for HEIC and other formats). Dropping JPEGs on the stage while a file is open enters Photos with them. Dropping only JPEGs on the **empty** workspace shows "Open the GPX track first, then add the photos." and opens nothing.
2. Photos are listed as in WEB-006 (only the first 256 KB of each is read): thumbnail, name, time taken. A photo with no time is listed as "No time taken in this photo" and can't be matched.

**Lining up the clocks**

3. A photo's time is `DateTimeOriginal` (else `DateTimeDigitized`, else `DateTime`), plus `SubSecTimeOriginal` when present. When it has `OffsetTimeOriginal`, that offset is used, and the row says "(from the photo)".
4. **The camera's clock was set to**: a select of "UTC±hh:mm" from −12:00 to +14:00 in 15-minute steps, used for photos without an offset. Default: the track's first offset when the file names one, else the device's.
5. **Camera clock correction**: "The camera's clock was `[minutes]` minutes `[seconds]` seconds `[ahead | behind]`", default 0. Hint: "If the camera's clock was 2 minutes fast, choose 2 minutes ahead."
6. **This photo was taken here** (per row): the visitor then presses the place on the track. The map, or a **Place on the track** slider with **Set** for keyboard users (WEB-005's single-thumb slider), gives the nearest point. The correction becomes (that point's time − the photo's time in the chosen zone), rounded to the second. **Escape** cancels; the status line guides: "Press the place on the track where <name> was taken."

**Matching**

7. For a photo time `t` between two consecutive points of one segment, the position is **interpolated linearly by time**, elevation included when both points have it. In a gap between segments, or between points more than **10 minutes** apart, the photo snaps to the nearer point when within **2 minutes**, else it's unmatched: "No track at this time (gap of <duration>)". Before the first or after the last point: matched to the end point within **Allowed gap** (0, 1, 5 (default), 15 or 60 minutes), else "Taken <duration> before the track starts" / "after the track ends".
8. Photos that **already have a location** say "Already has a location" and aren't changed unless **Replace existing locations** (off) is checked.
9. Summary: "<k> of <n> photos matched to the track." Each row shows its corrected time in the track's zone and "<distance along the track> · <clock time>" or why it isn't matched, with an **Include** checkbox (checked for matched photos).
10. Overlay: the track in gold and the matched photos as thumbnail pins (WEB-006's style) at their positions. Changing the zone or correction moves them within 100 ms for 500 photos (binary search per photo on the main thread).

**Actions**

11. The primary action (WEB-005's `setPrimaryAction`) is **Download <k> geotagged photos**. A secondary button, **Add as waypoints**, applies a workspace step (label "Added <k> photo waypoints"): one `<wpt>` per included matched photo, named by file name, with `<time>` (corrected UTC) and `<ele>` when known. Undo removes them.
12. Written GPS tags (EXIF 2.32 GPS IFD): `GPSVersionID` 2.3.0.0; `GPSLatitudeRef`/`GPSLatitude` and `GPSLongitudeRef`/`GPSLongitude` (degrees/1, minutes/1, seconds×10000/10000); `GPSAltitudeRef`/`GPSAltitude` (×100/100) when the track has elevation there; `GPSTimeStamp` (UTC h/1, m/1, s×1000/1000) and `GPSDateStamp` "YYYY:MM:DD" (UTC); `GPSMapDatum` "WGS-84". The photo's own date and time fields are never changed.
13. Everything else in each photo stays byte-identical except the TIFF header's IFD0 offset, the appended IFD0 copy and GPS IFD, and the APP1 length (Technical Notes). A photo without EXIF gets a new APP1 after APP0 (or SOI).
14. A photo whose APP1 would exceed 65,533 bytes is skipped and listed: "<name> has too much data to add a location to."
15. One photo downloads under its original name; several as `outputFileName(title, 'geotagged-photos', 'zip')`. Where `navigator.canShare({ files })` works, **Save or share…** as WEB-006 AC 15.
16. Reading every written photo back with `photoInfo` gives the matched position within 1e-6° and the altitude within 0.01 m, and the decoded pixels equal the original's (e2e).

**Landing page `/geotag-photos/`**

17. `ToolPage` with `<GpxWorkspace initialTool="photos" dropTitle="Drop your GPX track first" dropButton="Choose a GPX file" />`. Once the track opens, Photos is active with an empty list and **Add photos** focused.

**Quality**

18. Keyboard: every control, per-row buttons, the taken-here flow without a pointer; focus visible; 44 px targets.
19. 375/1280 px, Night/Paper: no sideways scroll, axe A/AA clean.
20. Manual (in the PR): written photos show the right place in macOS Photos/Preview, `exiftool -gps:all -a -G1`, Lightroom Classic, and Google Photos (a **test** photo only).

## Technical Notes

### Matching (`src/scripts/photos/match.ts`, Tier 1)

- `photoInstant(taken, zoneMinutes, correctionSeconds)` → UTC ms (EXIF `YYYY:MM:DD HH:MM:SS`, sub-seconds as ms).
- `positionAt(points, t, { maxStepGapMs = 600_000, snapMs = 120_000, edgeMs })` → `{ kind: 'matched', lon, lat, ele, index, along } | { kind: 'gap', gapMs } | { kind: 'before' | 'after', byMs }`, by binary search over time (sort indices by time when the track isn't sorted, and say "The track's times aren't in order; it was sorted for matching.").
- `correctionFrom(...)`, `splitCorrection(seconds)`, `zoneOptions()`, `defaultZone(trackOffset, deviceOffset)`, `photoWaypoints(matches)` → `DocPoint[]`.

### GPS writer (`src/scripts/photos/writeGps.ts`, Tier 1)

Add or replace the GPS IFD **without shifting any existing offset** (Exif IFDs, maker notes and thumbnails point to absolute offsets in the TIFF block):

1. Read the Exif APP1 with WEB-006's kit; keep its byte order.
2. Build a new GPS IFD (entries in tag order; out-of-line values after it; word-aligned).
3. Build a **copy of IFD0** with the same entries plus `0x8825` GPSInfo (or its value replaced), in tag order, with the same next-IFD offset; out-of-line values keep their old offsets.
4. Append [IFD0 copy][GPS IFD + values] at the end of the TIFF block (2-byte aligned) and point the TIFF header's IFD0 offset (bytes 4–7) at the copy. Old IFD0/GPS bytes stay, unreferenced (valid TIFF).
5. Update the APP1 length; refuse above 65,533.
6. No EXIF: a fresh APP1 `Exif\0\0`, TIFF header `MM`, IFD0 with only `0x8825`, then the GPS IFD.

- `writeGps(bytes, { lat, lon, ele, utcMs })` → `{ ok: true, bytes } | { ok: false, reason: 'too-big' | 'damaged' | 'not-jpeg' }`; `toDms(value)` with carries (60 s → +1 min, 60 min → +1°).
- Tests (`tests/photos/writeGps.test.ts`): both byte orders; existing GPS replaced; no EXIF; IFD1 thumbnail and maker note read the same after writing (compare `readExif` for every tag except the GPS pointer); S/W hemispheres; below sea level; 59.99996 s carry; too-big; read back with `photoInfo`.

### Mode

- `src/scripts/workspace/modes/photos.ts` (Tier 3); register `photos` with `landing: 'geotag-photos'`, verb "geotag photos for". Photo heads are read as in WEB-006, and writing goes through WEB-006's photo worker with `{ type: 'write-gps', bytes, position }`. The workspace worker's `apply` handler for `photos` adds the waypoints.
- Shell: route JPEG drops to Photos (AC 1) using WEB-006's `sniffFormat`.
- **Tests**: `tests/photos/match.test.ts` (interpolation, gaps, snapping, edges, zones, corrections, unsorted track); fixtures `camera-no-gps-be.jpg` (`MM`, maker note, IFD1 thumbnail, no offset), `camera-offset.jpg` (+02:00), `no-exif.jpg`, `tests/fixtures/gpx/photo-walk.gpx` (timed, 20-minute gap, elevation). `e2e/workspace-photos.spec.ts`: add photos, counts, zone and correction move pins, taken-here via the slider, download and read back positions and pixels, Add as waypoints + Undo, too-big listing, JPEG on empty workspace message, landing page, axe.

## Content and SEO

- `/gpx-viewer/`: add Photos to the how-to step 5 and FAQ; description stays ≤ 160.
- **Landing** URL: `/geotag-photos/`. Title: "Geotag Photos From a GPX Track, Free | Traceata" (47 characters). Description: "Add GPS locations to camera photos by matching their time to your GPX track. Free and private: photos and track stay in your browser." (133 characters).
- Kicker **Free photo geotagger**; `h1` **Put your camera photos on the map.**; dek: "Your camera knows when each photo was taken; your GPX track knows where you were. Match them, and write the place into copies of your photos. Everything happens here in your browser."
- How-to `h2` **How to geotag photos from a GPX file**: **Open the track.** / **Add the photos.** / **Line up the clocks.** "Pick the camera's time zone, or press a photo's place on the track to set the correction." / **Download.** "Copies with the location written in; your originals aren't changed."
- Privacy paragraphs: "Your photos and track are read in your browser and never uploaded." / "Pictures are copied exactly: nothing is re-compressed." / "To draw the map, your browser loads map tiles from OpenFreeMap. The tile server sees which area you're looking at, never your files."
- FAQ: "Are my photos uploaded?", "My camera's clock was wrong. What do I do?", "What if I forgot to change the camera's time zone?", "Why are some photos not matched?", "Does it work with RAW or HEIC photos?" (not yet), "Will Lightroom and Google Photos see the location?" (standard EXIF GPS; what was checked in AC 20).
- App section: `h2` **Photos on the route, automatically**; body: "Traceata, our iPhone app, puts the photos you take on the route of each trip as you go, and keeps them on your phone. No account."
- JSON-LD: `toolJsonLd({ name: 'Traceata Photo Geotagger', path: '/geotag-photos/', description, requirements: 'Requires a browser with WebGL for the map' })` + FAQ.
- Registry: `PAGES` nav/footer **Geotag photos**; `TOOLS` `{ id: 'geotag-photos', name: 'Geotag photos', summary: 'Add the place to camera photos from your GPX track.', group: 'photos' }`.
- WEB-006's page links here once: "Want to add a location instead? [Geotag photos from a GPX track](/geotag-photos/)."

## Out of Scope

- RAW, HEIC, PNG and video; XMP sidecars.
- Changing a photo's own date/time fields or adding `OffsetTimeOriginal`.
- Placing photos by hand without a track.
- Showing photos that already have GPS on the track without geotagging (could be a later "photos on the route" view).
