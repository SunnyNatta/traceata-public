# WEB-016: Geotag photo files from the track

**Epic:** Tools
**Priority:** Should Have
**Status:** New
**Depends on:** WEB-005, WEB-006, WEB-010

## Story

As a photographer whose camera has no GPS, with a GPX track of the same trip,
I want to download copies of my photos with the place written into them,
So that Google Photos, Lightroom, Apple Photos and other apps show them on a map, without uploading my photos or my track.

## Context

WEB-010 shows photos on the open track in the workspace, placed the way the Traceata app places them (closest position by time), without changing any file. This story adds the step after that: **writing the position into the photos' EXIF**, so the location travels with the file outside Traceata.

**Not scheduled.** Decided 2026-12-18: the app already places photos without GPS on the track, so Traceata users don't need geotagged files. The audience is photographers who don't use the app, reached through search ("geotag photos from GPX"). The EXIF writer is the riskiest code in the free tools (a bug can damage someone's photos), so pick this story up only when search data shows demand. It stays out of every wave until the owner moves it (skill `user-story-status`).

It extends the WEB-010 Photos mode, adds an **EXIF GPS writer** (`src/scripts/photos/writeGps.ts`) that adds a GPS block without moving any existing data, and adds the landing page `/geotag-photos/`. It reuses WEB-006's JPEG/EXIF kit and photo worker, and WEB-005's `zipStore`.

This story owns **the GPS writer, the photo download action in the Photos mode and the geotag landing page**.

Product law: photos and track stay on the device. Image data is never re-encoded. Nothing is stored.

## Acceptance Criteria

**Download action**

1. In the Photos mode (WEB-010), a secondary action **Download <k> geotagged photos** joins **Add as waypoints**. Each placed photo **without** its own GPS has an **Include** checkbox (checked). Photos with their own location aren't included unless **Replace existing locations** (off) is checked.
2. Written position: the position WEB-010 shows for the photo (the app's rule), so the file and the screen agree.
3. Written tags (EXIF 2.32 GPS IFD): `GPSVersionID` 2.3.0.0; `GPSLatitudeRef`/`GPSLatitude` and `GPSLongitudeRef`/`GPSLongitude` (degrees/1, minutes/1, seconds×10000/10000); `GPSAltitudeRef`/`GPSAltitude` (×100/100) when the track point has elevation; `GPSTimeStamp` (UTC h/1, m/1, s×1000/1000) and `GPSDateStamp` "YYYY:MM:DD" of the corrected photo time; `GPSMapDatum` "WGS-84". The photo's own date and time fields are never changed.
4. Everything else in each photo stays byte-identical, except the TIFF header's IFD0 offset, the appended IFD0 copy and GPS IFD, and the APP1 length (Technical Notes). A photo without EXIF gets a new APP1 after APP0 (or SOI).
5. A photo whose APP1 would exceed 65,533 bytes is skipped and listed: "<name> has too much data to add a location to."
6. One photo downloads under its original name; several as `outputFileName(title, 'geotagged-photos', 'zip')` via `zipStore`, total up to 1 GB (WEB-006's message and limit). Where `navigator.canShare({ files })` works, **Save or share…** as WEB-006 AC 15.
7. Reading every written photo back with `photoInfo` gives the shown position within 1e-6° and the altitude within 0.01 m, and the decoded pixels equal the original's (e2e, as WEB-006 AC 17).

**Landing page `/geotag-photos/`**

8. `ToolPage` with `<GpxWorkspace initialTool="photos" dropTitle="Drop your GPX track first" dropButton="Choose a GPX file" />`. Once the track opens, Photos is active with **Add photos** focused. Register `landing: 'geotag-photos'` on the `photos` tool.

**Quality**

9. Keyboard, focus, 44 px targets, 375/1280 px, Night/Paper, axe A/AA clean.
10. Manual (in the PR): written photos show the right place in macOS Photos/Preview, `exiftool -gps:all -a -G1`, Lightroom Classic, and Google Photos (a **test** photo only).

## Technical Notes

### GPS writer (`src/scripts/photos/writeGps.ts`, Tier 1)

Add or replace the GPS IFD **without shifting any existing offset** (Exif IFDs, maker notes and thumbnails point to absolute offsets in the TIFF block):

1. Read the Exif APP1 with WEB-006's kit; keep its byte order.
2. Build a new GPS IFD (entries in tag order; out-of-line values after it; word-aligned).
3. Build a **copy of IFD0** with the same entries plus `0x8825` GPSInfo (or its value replaced), in tag order, with the same next-IFD offset; out-of-line values keep their old offsets.
4. Append [IFD0 copy][GPS IFD + values] at the end of the TIFF block (2-byte aligned) and point the TIFF header's IFD0 offset (bytes 4–7) at the copy. The old IFD0/GPS bytes stay, unreferenced (valid TIFF).
5. Update the APP1 length; refuse above 65,533.
6. No EXIF: a fresh APP1 `Exif\0\0`, TIFF header `MM`, IFD0 with only `0x8825`, then the GPS IFD.

- `writeGps(bytes, { lat, lon, ele, utcMs })` → `{ ok: true, bytes } | { ok: false, reason: 'too-big' | 'damaged' | 'not-jpeg' }`; `toDms(value)` with carries (60 s → +1 min, 60 min → +1°).
- Writing runs in WEB-006's photo worker (`{ type: 'write-gps', bytes, position }`), one photo at a time.
- Tests (`tests/photos/writeGps.test.ts`): both byte orders; existing GPS replaced; no EXIF; IFD1 thumbnail and maker note read the same after writing (compare `readExif` for every tag except the GPS pointer); S/W hemispheres; below sea level; 59.99996 s carry; too-big; read back with `photoInfo`. Fixtures from WEB-010, plus `no-exif.jpg`. E2E extends `e2e/workspace-photos.spec.ts` with the download, read back positions and pixels, and the landing page.

## Content and SEO

- **Landing** URL: `/geotag-photos/`. Title: "Geotag Photos From a GPX Track, Free | Traceata" (47 characters). Description: "Add GPS locations to camera photos by matching their time to your GPX track. Free and private: photos and track stay in your browser." (133 characters).
- Kicker **Free photo geotagger**; `h1` **Put your camera photos on the map.**; dek: "Your camera knows when each photo was taken; your GPX track knows where you were. Match them, and write the place into copies of your photos. Everything happens here in your browser."
- How-to `h2` **How to geotag photos from a GPX file**: **Open the track.** / **Add the photos.** / **Line up the clocks.** "Pick the camera's time zone, or press a photo's place on the track to set the correction." / **Download.** "Copies with the location written in; your originals aren't changed."
- Privacy paragraphs: "Your photos and track are read in your browser and never uploaded." / "Pictures are copied exactly: nothing is re-compressed." / "To draw the map, your browser loads map tiles from OpenFreeMap. The tile server sees which area you're looking at, never your files."
- FAQ: "Are my photos uploaded?", "My camera's clock was wrong. What do I do?", "Why are some photos far from the track?", "Does it work with RAW or HEIC photos?" (not yet), "Will Lightroom and Google Photos see the location?" (standard EXIF GPS; what was checked in AC 10), "Do I need this if I use Traceata?" (no: the app places your photos on the track by itself).
- App section: `h2` **Photos on the route, automatically**; body: "Traceata, our iPhone app, places your photos on the route of each trip by time, even photos without a location, and keeps them on your phone. No account."
- JSON-LD: `toolJsonLd({ name: 'Traceata Photo Geotagger', path: '/geotag-photos/', description, requirements: 'Requires a browser with WebGL for the map' })` + FAQ.
- Registry: `PAGES` nav/footer **Geotag photos**; `TOOLS` `{ id: 'geotag-photos', name: 'Geotag photos', summary: 'Add the place to camera photos from your GPX track.', group: 'photos' }`.
- WEB-006's page links here once: "Want to add a location instead? [Geotag photos from a GPX track](/geotag-photos/)."

## Out of Scope

- RAW, HEIC, PNG and video; XMP sidecars.
- Changing a photo's own date/time fields or adding `OffsetTimeOriginal`.
- A placement rule other than WEB-010's.
