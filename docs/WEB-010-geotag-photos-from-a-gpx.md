# WEB-010: Geotag photos from a GPX track

**Epic:** Tools
**Priority:** Should Have
**Status:** New
**Depends on:** WEB-003, WEB-005, WEB-006

## Story

As someone who took photos with a camera that has no GPS, while my phone or watch recorded the trip,
I want to add the place each photo was taken from my GPX track, by matching the photo's time to the track,
So that my photos show up on maps and in apps where they happened, without uploading my photos or my track.

## Context

Mirrorless and DSLR cameras usually have no GPS, or their phone-link GPS is unreliable. The classic fix is "geotagging from a GPX": each photo's time-taken is looked up on the track and the position at that moment is written into the photo's EXIF. Desktop tools do this. Web tools upload photos.

This story adds `/geotag-photos/`. It reuses WEB-003's document model and kit (`parseGpxDocument`, `trackPoints`, `FileDropZone`, `downloadBlob`, `outputFileName`, `createPreviewMap`), WEB-005's `zipStore`, and WEB-006's JPEG/EXIF kit (`readSegments`, `readExif`, `photoInfo`, `orientationTransform`). It adds:

- **time matching**, `src/scripts/photos/match.ts`;
- an **EXIF GPS writer**, `src/scripts/photos/writeGps.ts`, which writes a GPS block **without moving any existing data** in the file (method in the Technical Notes).

This story owns **the geotagging page, time matching and the EXIF GPS writer**. Removing a location is WEB-006.

Product law: photos and track never leave the device. Only OpenFreeMap tiles are requested (the map is part of the tool here: it shows the track the visitor brought, not where photos were found). The image data is never re-encoded. Nothing is stored.

## Acceptance Criteria

**Adding the track and photos**

1. Two steps on the page, each with its own `FileDropZone`:
   - **1. The track** — **Drop a GPX file here** / **Choose a GPX file** (one file; WEB-003's errors; "This GPX file has no times, so photos can't be matched to it." when no point has a time).
   - **2. The photos** — **Drop photos here** / **Choose photos**, JPEG only, `multiple`, 500 photos and 50 MB each (WEB-006's limits, notes for HEIC and other formats).
     Either can come first; matching runs as soon as both are there. Choosing another GPX re-matches the photos.
2. After the track opens, the map shows it (gold, start ring, finish flag) and the line "<title> · <first time> – <last time> (<zone label>)".

**Time matching**

3. A photo's time is its `DateTimeOriginal` (else `DateTimeDigitized`, else `DateTime`). Photos with none are listed as "No time taken in this photo" and can't be matched.
4. **Camera time zone**: when a photo has `OffsetTimeOriginal`, that offset is used for that photo, and the row says "(from the photo)". Otherwise the select **The camera's clock was set to** applies to every photo without an offset. It offers "UTC±hh:mm" from −12:00 to +14:00 in 15-minute steps (incl. +05:45, +12:45). Default: the track's first point's offset when the GPX names one, else the device's current offset.
5. **Camera clock correction**: "The camera's clock was" `[ number ] minutes [ number ] seconds` `[ ahead | behind ]`, default 0. It is added to every photo's time before matching. Hint: "If the camera's clock was 2 minutes fast, choose 2 minutes ahead."
6. **Set the correction from a photo**: each matched or unmatched row has a **This photo was taken here** button. The visitor then presses the track on the map at the right spot. The correction becomes (time of the nearest track point) − (the photo's time in the chosen zone), rounded to the second, and the fields in AC 5 update. Pressing **Escape** cancels. The status line guides: "Press the place on the track where <name> was taken."
7. Position for a photo time `t`: if `t` is between two consecutive points of the same segment, the position is **interpolated linearly** between them by time (elevation too, when both have one); if `t` equals a point's time, that point. If `t` falls in a gap between segments, or between two points more than **10 minutes** apart, the photo gets the nearer point when it's within **2 minutes** of it, else it's unmatched: "No track at this time (gap of <duration>)". Before the first point or after the last: matched to the end point when within **Allowed gap** (select 0, 1, 5 (default), 15, 60 minutes), else "Taken <duration> before the track starts" / "after the track ends".
8. Photos that **already have a location** are listed with "Already has a location" and are left alone unless **Replace existing locations** (checkbox, off) is checked.

**List and map**

9. The summary: "<k> of <n> photos matched to the track." Rows (as WEB-006: thumbnail, name, time) show the photo's corrected time in the track's zone, and either the matched position ("<distance from start> along the track · <clock time>") or the reason it isn't matched.
10. Matched photos show on the map as thumbnail pins (WEB-006's pin style) along the track; changing the zone or correction moves them live (within 100 ms for 500 photos: matching is a binary search per photo, done on the main thread).
11. Each matched row has an **Include** checkbox (checked).

**Writing**

12. **Download <k> geotagged photos** makes copies of the checked, matched photos with these GPS tags written (EXIF 2.32 GPS IFD): `GPSVersionID` 2.3.0.0; `GPSLatitudeRef` "N"/"S"; `GPSLatitude` degrees/1, minutes/1, seconds×10000/10000; `GPSLongitudeRef` "E"/"W"; `GPSLongitude` same; `GPSAltitudeRef` 0/1 and `GPSAltitude` (metres ×100/100) when the track has elevation there; `GPSTimeStamp` (UTC h/1, m/1, s×1000/1000) and `GPSDateStamp` "YYYY:MM:DD" (UTC) of the corrected photo time; `GPSMapDatum` "WGS-84". When the photo had no `OffsetTimeOriginal`, it is **not** added (MVP: the photo's own time fields are never changed).
13. Everything else in the file stays byte-identical except: the TIFF header's IFD0 offset, the new IFD0 copy, the new GPS IFD appended at the end of the TIFF block, and the APP1 length field (Technical Notes). A photo with no EXIF APP1 gets a new one with IFD0 holding only the GPS pointer, inserted after APP0 (or right after SOI).
14. When the new APP1 would exceed 65,533 bytes (the JPEG segment limit), that photo is skipped and listed: "<name> has too much data to add a location to." The rest are written.
15. One photo downloads under its original name; several download as `outputFileName(track title, 'geotagged-photos', 'zip')` via `zipStore`. On devices where `navigator.canShare({ files })` works, **Save or share…** as WEB-006 AC 15.
16. **Also download the photo points as GPX** (checkbox, off): adds `<track title>-photos.gpx` with one waypoint per matched photo (name = file name, time = corrected UTC time, `ele` when known), written with `writeGpx`; inside the ZIP when there are several files, else a second download.
17. Reading every written photo back with WEB-006's `photoInfo` gives the matched position within 1e-6° and the altitude within 0.01 m, and the decoded pixels equal the original's (e2e, as WEB-006 AC 17).

**Quality**

18. Keyboard: both drop zones, every control, the per-row buttons, and the "taken here" flow. For it, besides pressing the map, a **Place on the track** slider (WEB-005's single-thumb slider over the track's points) appears and **Set** confirms, so the flow works without a pointer. Focus visible, 44 px targets.
19. 375/1280 px, Night/Paper: no sideways scroll, axe A/AA clean.
20. Manual check written in the PR: written photos show the right place in macOS Photos/Preview, Google Photos (upload of a **test** photo only) and `exiftool -gps:all -a -G1`; Lightroom Classic reads the location.

## Technical Notes

### Matching (`src/scripts/photos/match.ts`, Tier 1)

- `photoInstant(taken: { text, offsetMinutes }, zoneMinutes, correctionSeconds)` → UTC ms. The EXIF format is `YYYY:MM:DD HH:MM:SS` (allow `SubSecTimeOriginal` when present, as milliseconds).
- `positionAt(points: { lon, lat, ele, time, segment }[], t, { maxStepGapMs = 600_000, snapMs = 120_000, edgeMs })` → `{ kind: 'matched', lon, lat, ele, index, along }` | `{ kind: 'gap', gapMs }` | `{ kind: 'before' | 'after', byMs }`. Binary search over a sorted copy of the times (tracks are usually sorted; if not, sort indices by time and note "The track's times aren't in order; it was sorted for matching." in the status).
- `correctionFrom(photoInstantWithoutCorrection, trackPointTime)` → seconds; `splitCorrection(seconds)` → `{ minutes, seconds, direction }` for the fields.
- `zoneOptions()` → the AC 4 list; `defaultZone(trackOffset, deviceOffset)`.

### GPS writer (`src/scripts/photos/writeGps.ts`, Tier 1)

The goal is to add or replace the GPS IFD **without shifting any existing offset**, because Exif IFDs, maker notes and thumbnails all point to absolute offsets inside the TIFF block.

1. Read the Exif APP1 (WEB-006 `readSegments`/`readExif`). Keep its byte order (`II` or `MM`) for everything written.
2. Build a new GPS IFD: sorted entries (tag order), out-of-line values (rationals, ASCII) after it; word-aligned.
3. Build a **copy of IFD0** with the same entries, plus a `0x8825` GPSInfo LONG entry (or with its value replaced, if it existed), sorted by tag, with the same next-IFD offset (IFD1 stays where it is). Out-of-line values of IFD0 entries keep their old offsets (they don't move).
4. Append [new IFD0][new GPS IFD + values] at the **end** of the TIFF block, aligned to 2 bytes. Point the TIFF header's IFD0 offset (bytes 4–7) to the new IFD0. The old IFD0 and any old GPS IFD stay as unreferenced bytes. That's valid TIFF, and readers ignore them.
5. Update the APP1 length. Refuse above 65,533 (AC 14).
6. No EXIF at all: write a fresh APP1 `Exif\0\0` + TIFF header (`MM`, as most cameras do), IFD0 with only `0x8825`, then the GPS IFD.

- `writeGps(bytes, { lat, lon, ele, utcMs }): { ok: true, bytes } | { ok: false, reason: 'too-big' | 'damaged' | 'not-jpeg' }`.
- `toDms(value)` → `[d, m, s]` rationals with the denominators in AC 12, carrying 60 s → +1 min and 60 min → +1 deg.
- Tests (`tests/photos/writeGps.test.ts`): little- and big-endian photos; a photo with an existing GPS IFD (replaced); no EXIF (created); a photo with IFD1 thumbnail and maker note (both still read the same after writing: compare `readExif` output for every tag except the IFD0 GPS pointer); southern/western hemispheres and below-sea-level altitude; 59.99996 s rounding carry; too-big APP1; then `photoInfo` reads back what was written.

### Page

- `src/components/tools/GeotagPhotos.astro` + `src/scripts/tools/geotag/page.ts` (Tier 3). GPX parsing in WEB-003's `gpxDocWorker.ts` (`open` gives back `points` arrays incl. `time`). Photo heads read as WEB-006 (256 KB). Writing in WEB-006's photo worker, extended with `{ type: 'write-gps', bytes, position }`.

### Tests

- Fixtures: `tests/fixtures/photos/` gains `camera-no-gps-be.jpg` (`MM`, maker note, IFD1 thumbnail, `DateTimeOriginal`, no offset), `camera-offset.jpg` (`OffsetTimeOriginal` +02:00), `no-exif.jpg`; `tests/fixtures/gpx/photo-walk.gpx` (timed, with a 20-minute gap and elevation). `e2e/geotag-photos.spec.ts`: add track then photos and the reverse; summary counts; zone change and correction move matches; "taken here" via the slider path; download, read back positions and pixels; skipped/too-big listing; axe both themes and widths.

## Content and SEO

- URL: `/geotag-photos/`. Title: "Geotag Photos From a GPX Track, Free | Traceata" (47 characters). Description: "Add GPS locations to camera photos by matching their time to your GPX track. Free and private: photos and track stay in your browser." (133 characters).
- Kicker **Free photo geotagger**; `h1` **Put your camera photos on the map.**; dek: "Your camera knows when each photo was taken; your GPX track knows where you were. Match them, and write the place into copies of your photos. Everything happens here in your browser."
- How-to `h2` **How to geotag photos from a GPX file**: **Add the track.** / **Add the photos.** / **Line up the clocks.** "Pick the camera's time zone, or press a photo's place on the track to set the correction." / **Download.** "Copies with the location written in; your originals aren't changed."
- Privacy paragraphs: "Your photos and track are read in your browser and never uploaded." / "Pictures are copied exactly: nothing is re-compressed." / "To draw the map, your browser loads map tiles from OpenFreeMap. The tile server sees which area you're looking at, never your files."
- FAQ: "Are my photos uploaded?", "My camera's clock was wrong. What do I do?", "What if I forgot to change the camera's time zone?", "Why are some photos not matched?", "Does it work with RAW or HEIC photos?" (not yet), "Will Lightroom and Google Photos see the location?" (it's standard EXIF GPS; describe what was checked in AC 20).
- App section: `h2` **Photos on the route, automatically**; body: "Traceata, our iPhone app, puts the photos you take on the route of each trip as you go, and keeps them on your phone. No account."
- JSON-LD: `toolJsonLd({ name: 'Traceata Photo Geotagger', path: '/geotag-photos/', description, requirements: 'Requires a browser with WebGL for the map' })` + FAQ.
- Registry: `TOOLS` `{ id: 'geotag-photos', name: 'Geotag photos', summary: 'Add the place to camera photos from your GPX track.', group: 'photos' }`; nav/footer **Geotag photos**.
- Cross-link: WEB-006's page links here once ("Want to add a location instead? [Geotag photos from a GPX track](/geotag-photos/).").

## Out of Scope

- RAW (CR3, NEF, ARW, DNG), HEIC, PNG and video.
- Writing XMP sidecars.
- Changing a photo's own date/time fields or adding `OffsetTimeOriginal`.
- Geotagging without a track (placing photos by hand on a map).
- Reverse geocoding place names.
