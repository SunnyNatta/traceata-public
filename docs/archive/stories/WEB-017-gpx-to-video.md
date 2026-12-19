# WEB-017: GPX to video: a trip video made in the browser

**Epic:** Tools
**Priority:** Should Have
**Status:** Completed
**Depends on:** WEB-003, WEB-010

## Story

As someone with a GPX track of a hike, ride or road trip,
I want to turn it into a short video where the route draws itself across the map while the distance, time and climb count up,
So that I can post my trip as a story or reel without uploading the track anywhere or installing anything.

## Context

The Traceata app makes trip videos on iPhone (route drawing itself, photos popping up, satellite maps, up to 4K: see `/trip-video/` and its FAQ). Nothing on the site makes a video today. This story adds a **Video** mode to the GPX workspace (WEB-003) and a landing page, `/gpx-to-video/`, that opens the workspace in that mode, the way `/gpx-trimmer/` opens Trim.

**The design is approved** (owner, 2026-12-19): [Trip video maker canvas](https://claude.ai/artifact/KXXY1f3hh7r1YQdmwoC4xX). Its boards are: setup (interactive), Making the video, Video ready, the frame (three shapes, Night/Paper, rules), phone, and edge states. Where this story and the canvas differ, **this story wins**. Two deliberate differences:

- The Video tab sits **after Photos**, at the end of the tab row (the registry order). The canvas mock put it before Export.
- **Make video** is the action bar's primary action (`setPrimaryAction`), as every other mode does it, not a button inside the panel.

How it works, in one paragraph: MapLibre renders **one still** of the map behind the route, off screen, using the site's own OpenFreeMap style (`dark` for Night, `positron` for Paper). That still is captured as an `ImageBitmap`, and the track is projected onto it once. Every frame is then drawn with **Canvas 2D**: a 4% push-in of the still, the route up to "now", the markers, a photo card, the title and stats plates, and the credits. The same drawing function paints the small live preview and the full-size frames. Full-size frames go through **WebCodecs** (`VideoEncoder`, H.264) into an **MP4** written by **Mediabunny**, then the visitor downloads or shares the file. The map is fetched once, so a video costs about as many tile requests as opening the map.

**One new dependency: `mediabunny`** (MPL-2.0, tree-shakable, no dependencies of its own). It writes the MP4 container and drives `VideoEncoder`. CLAUDE.md requires the owner's yes before any new dependency: approving this story is that yes. It is loaded on demand (dynamic `import()`) only when the Video tab opens. No other dependency is added.

This story owns **the Video mode, the video renderer (`src/scripts/video/`), the `/gpx-to-video/` page and its tool entry**. Photos and their time matching belong to WEB-010; this story only reads the photos already placed there. The app's trip video page stays as it is, apart from one link (Content and SEO).

Product law:

- **Local-first.** The track, photos and video stay on the device. Nothing is uploaded.
- **Third parties.** The only third party is OpenFreeMap tiles, already named on the privacy page. That paragraph gains one sentence for this tool in the same change (AC 30).
- **Map licence.** OpenStreetMap data is ODbL and OpenMapTiles asks for credit. Every frame carries "© OpenMapTiles © OpenStreetMap contributors", and the visitor can't turn it off (AC 16).
- **Claims match the app.** The upsell names only shipped app features: satellite maps, notes, up to 20 photos picked by time and place, up to 4K (from `/trip-video/` FAQ).

## Acceptance Criteria

**The mode and its options**

1. The workspace has a **Video** tab (label **Video**, hash `#video`, `needs: 'track'`, verb **make a video of**). For a file without a track it is disabled with the existing reason "Needs a recorded track". `landingLine` on other landing pages now lists "…and make a video of the same file."
2. The panel shows, in this order: **Title** (text field, default the open file's `title`, else its name without extension, `maxlength="60"`), **Shape** (Tall 9:16 · Square · Wide 16:9; default Tall), **Length** (15 s · 30 s · 60 s; default 30 s), **Quality** (720p · 1080p; default **720p** on a coarse pointer, `(pointer: coarse)`, else 1080p), **Map** (Night · Paper; default follows `prefers-color-scheme`), then a **Show** group of four switches:
   - **Title**: "The title and date at the top"
   - **Distance, time and climb**: "Count up as the route draws"
   - **Elevation profile**: "Fills in along the bottom"
   - **Photos**: "<k> photos placed in the Photos tab"

   Each segmented control is a `<fieldset>` with a `<legend>` and `<button type="button" aria-pressed>` options. Each switch is a `<label>` around an `<input type="checkbox">`.

3. Switch states for a track without what they need:
   - No times: the stats switch reads **Distance and climb** with the note "This track has no times, so time is left out".
   - No elevation: **Elevation profile** is disabled with the note "This track has no elevation". Climb is left out of the stats.
   - No photos placed, or a track without times: **Photos** is disabled, with the note "Add photos in the Photos tab" or "Needs times in the track to place photos".
4. The settings persist while the visitor moves between tabs and reset when another file opens (`ctx.onFileEnd`). They are not saved between visits.
5. Under the switches, one summary line, e.g. "1080 × 1920, 30 s. About 2 minutes to make, about 30 MB." The sizes are in AC 20 and the estimate rules in AC 21.
6. The action bar's primary action is **Make video** (`setPrimaryAction`). The mode never applies a workspace step: no history, no unsaved mark, and Undo and Download GPX are unchanged.

**The preview**

7. While the mode is open, the map area of the stage is replaced by the **preview** (`ctx.stage`, see Technical Notes), on `--surface-sunken`:
   - Above: "Preview" and the output size, e.g. "1080 × 1920 · 30 fps".
   - The frame canvas, as large as fits (desktop: 600 px tall for Tall, 520 px for Square, up to 720 px wide for Wide; 375 px: the stage width minus 32 px).
   - A **Play preview** / **Pause preview** button (44 px), a range input named "Preview position", and a "0:13 / 0:30" clock.
   - The note "The preview is the real renderer at a small size. Map © OpenMapTiles © OpenStreetMap contributors, also written into the video."

   The map controls are hidden while the preview shows.

8. The preview is drawn by the **same `drawFrame`** as the video, from a map still rendered at the preview size with the same CSS framing (AC 13). It is the same picture, smaller.
9. Changing the title, a switch or the length redraws the preview **within 100 ms**, with no new map still. Changing **Shape** or **Map** makes a new still: the old frame stays, with a small "Updating the map…" status, until the new one is ready.
10. The preview does not play by itself. **Play** plays it in real time (`requestAnimationFrame`) from the scrubber's position and stops at the end. Dragging the range input or using its arrow keys shows that moment. Reduce Motion changes nothing here because playback is always the visitor's choice.

**The frame** (the canvas's "The frame" board; all sizes in **u = min(W, H) / 24**)

11. Shapes and sizes in pixels, even on both sides:

    | Shape  | 720p       | 1080p       |
    | ------ | ---------- | ----------- |
    | Tall   | 720 × 1280 | 1080 × 1920 |
    | Square | 720 × 720  | 1080 × 1080 |
    | Wide   | 1280 × 720 | 1920 × 1080 |

    The video is **30 fps**.

12. **Map:** OpenFreeMap `dark` for Night and `positron` for Paper (the site's `STYLE_DARK` and `STYLE_LIGHT`). No satellite and no 3D. MapLibre's own attribution control is off because the frame draws the credit itself.
13. **Camera:** the map still is **4% larger** than the frame (`PUSH = 1.04`) and framed so the whole route fits inside the frame's safe area (AC 14) even at the end of the push-in. The frame shows the still scaled from 1.00 to 1.04 about its centre, linearly over the whole video, and the camera never moves otherwise. The still's CSS size is `W·PUSH / pixelRatio` by `H·PUSH / pixelRatio`, with `pixelRatio = min(W, H) / 400`, so a given shape gets the same zoom and label size at any resolution (preview, 720p or 1080p).
14. **Safe area** for the route: u·1.5 from the sides, below the title plate plus u when it shows (else u), and above the stats plate minus u when it shows (else 2u, clear of the credits).
15. **Route** (drawn by `drawFrame`, never by MapLibre):
    - The part travelled: a gold line, `#f0c26b`, 0.36u wide, over a navy casing, `#0c1220`, 0.62u wide, with round caps and joins.
    - The part still to come: a dashed ghost line, 0.22u wide, dashes 0.5u / 0.45u. It is cream at 22% (`rgba(250,247,240,.22)`) on Night and navy at 28% (`rgba(22,32,58,.28)`) on Paper.
    - Separate segments are drawn as separate lines, never joined across a gap.
    - Start: a ring of radius 0.42u, fill `#0c1220`, cream `#faf7f0` stroke 0.2u.
    - Now: a cream disc of radius 0.62u with a 0.2u `#0c1220` rim and a coral `#ee6b4d` dot of 0.24u. It shows while the route is drawing.
    - Finish: a coral disc of radius 0.42u with a cream 0.2u stroke, from the moment the route is complete.
16. **Credits on every frame, always:** "traceata.com" at the bottom left and "© OpenMapTiles © OpenStreetMap contributors" at the bottom right. Baseline at H − 0.45u, 0.42u system sans, `#c9cfdb` on Night and `#3d4456` on Paper, each with a 0.15u halo in the map's land colour so it reads over any tile. There is no switch for either.
17. **Plates** are Night glass on either map (`rgba(12,18,32,.74)`, radius 0.6u):
    - **Title plate** (when on): at (u, u), padding 0.5u × 0.8u, at most W − 2u wide. The title is Newsreader 600 at 1.45u, cut with "…" to one line. Under it, when the track has times, the date, e.g. "14 Sep 2026" (`kickerDate`), in 0.62u sans `#aab4c8`. With the title empty and no date, there is no plate.
    - **Stats plate** (when stats or elevation are on): from u to W − u, bottom edge at H − 1.5u, padding 0.6u × 0.8u, gap 0.5u.
      - The **elevation strip** is 2.2u tall. The whole profile is an area in `#3fb6b2` at 35%; the part done is an area in `#f0c26b` at 55% under a 0.08u gold line; a cream cursor 0.08u wide marks "now".
      - The **stats row** has equal columns for Distance, Time and Climb, leaving out what the track lacks. Each value is rounded 600 at 1.2u with its unit in 0.6u `#aab4c8`, over an uppercase label in 0.46u `#aab4c8`, letter-spacing 0.06em.
18. **Counting up:**
    - Distance is the distance so far, with `distanceMeasure` in the visitor's units.
    - Time is the elapsed time so far, as `h:mm` with unit "h" from an hour, else `m:ss` with unit "min".
    - Climb is the climb so far, with `heightMeasure`, counted as the app counts it: each step from the point before, steps under 3 m ignored, a missing elevation counted as 0 m.

    On the last frame they equal the workspace panel's Distance, Time and Climb.

19. **Pacing** (`timeline.ts`):
    - The video lasts exactly L seconds (L·30 frames).
    - The last 3 s are the **outro**: 1 s holding the whole route with the finish disc, then the **end card** fading in over 0.4 s. The end card is `#121a2b` at 94% over the frame, centred: the route mark (gold line on casing, cream start ring, coral flag; 3.4u), the title (Newsreader 600, 1.9u), a totals line in 0.8u rounded `#aab4c8` (e.g. "18.4 km · 5:12 h · 600 m climb", leaving out what the track lacks), and "Made with Traceata · traceata.com" in 0.62u `#f0c26b` 600.
    - **Photos:** each pauses the route for **1.5 s** at its place. The card pops in (scale 0.6 to 1 with opacity, 0.25 s, ease-out), stays, and fades out over the last 0.2 s. At most `min(5, floor((L/2 − 3) / 1.5))` photos are shown: 3 at 15 s, 5 at 30 s and 60 s. With more placed, they are picked evenly by route position (first and last included).
    - The rest of the time draws the route. **With times**, the route moves by time, skipping stillness: a step counts its time only when its speed is ≥ 0.3 m/s, at most 60 s per step, and nothing across a segment break. **Without times**, or when no step counts, it moves evenly by distance.
20. **The file:** an MP4 (H.264, `avc`, no audio), 30 fps, a key frame every 2 s. Bitrate is 8 Mbit/s at 1080p and 4 Mbit/s at 720p, so the size estimate is `bitrate × L / 8`, shown in MB as "about 30 MB". The file is named with `outputFileName(file.name, 'video', 'mp4')`, e.g. `durmitor-loop-video.mp4`.

**Making the video**

21. The summary's **time estimate** is `3 s + frames / rate`, with rate from this table:

    | Pointer | 1080p  | 720p   |
    | ------- | ------ | ------ |
    | Fine    | 20 fps | 40 fps |
    | Coarse  | 8 fps  | 15 fps |

    Under 60 s it reads "Less than a minute to make"; from 60 s, "About N minutes to make", rounded up (1 minute singular). Any figure is only ever "about".

22. **Make video** replaces the panel with **Making your video**:
    - Under the heading: "1080 × 1920, 30 s, Night map".
    - A progress bar (`role="progressbar"`, `aria-valuenow`) with the percentage, and "About 40 s left" on the right.
    - A three-row list: **Map loaded** (✓ once the full-size still is ready), **Drawing frames** with "378 / 900", and **Saving the MP4**.
    - The note "Keep this tab open. It's fastest while the tab is in front; in the background the browser slows it down."
    - A **Cancel** button, and "Nothing is uploaded. The video is made on this device."

    The preview stage shows each frame as it is drawn (every 6th frame, scaled into the preview canvas). The primary action reads **Making video…** and is disabled.

23. **Time left** appears after 3 s **and** 2%; before that the row reads "Working out the time left…". It is `elapsed / done × (1 − done)`, updated at most once a second:
    - Under 60 s: rounded up to 10 s ("About 40 s left").
    - Otherwise: whole minutes rounded up ("About 3 min left").
24. **Video ready:**
    - Heading **Your video is ready**, then "Made in 1 min 12 s on this device." (`duration`).
    - A file row: the file name in mono, then "MP4 · 1080 × 1920 · 30 s · 28 MB" (the real `blob.size`, `Intl.NumberFormat` `unit: 'megabyte'`, `maximumFractionDigits: 0`, at least 1).
    - The stage plays the result in a `<video controls playsinline>` from an object URL.
    - The primary action becomes **Download MP4** (`downloadBlob`).
    - A **Share** button shows only when `canShareFiles('video/mp4')` is true, and shares `{ files: [file], title }`.
    - The link **Change settings and make another** returns to the settings.
    - The app note: "**Your photos, picked for you.** The Traceata app makes this video on iPhone with satellite maps, notes and up to 20 photos, found by when and where you took them. [See trip videos](/trip-video/)".

    The object URL is revoked when the visitor leaves this state, the tab or the file.

25. **Cancel**, leaving the Video tab, opening another file or closing the workspace stops the render at once (`AbortController`, `output.cancel()`), frees the full-size still, and returns to the settings with no message. While rendering, a `beforeunload` handler asks before the page is left. It is removed when the render ends.

**Failure paths** (the canvas's "Edge states" board; copy lives in `src/scripts/video/messages.ts`)

26. **No encoder.** Without `VideoEncoder`, or when `canEncodeVideo('avc', { width, height, bitrate })` is false for every size:
    - The panel shows a `role="status"` note: **This browser can't make videos**, "It can show the preview, but it can't save an MP4. A recent Chrome, Edge, Safari or Firefox can."
    - **Make video** is disabled. The preview still works.

    When only 1080p can't be encoded, the note reads **This browser can't make a 1080p video.** "Choose 720p." and Make video is disabled only while 1080p is chosen.

27. **The map didn't load.** A still not ready within **20 s**, or a style/tile error with `areTilesLoaded()` still false at `idle`, shows `role="alert"`: **The map didn't load**, "The video needs the map background. Check your connection, then try again." with a **Try again** button (44 px). Nothing is encoded without a map.
28. **The video couldn't be finished.** An encoder or muxer error, or failing to create the full-size still or a bitmap, shows `role="alert"` with **The video couldn't be finished** and one of:
    - Out of memory (a `QuotaExceededError`, a `RangeError`, or a message matching `/memory/i`) at 1080p: "The browser ran out of memory at 1080p. Try 720p, or a shorter video." with **Try again at 720p**, which switches Quality and starts again.
    - Out of memory at 720p: "The browser ran out of memory. Try a shorter video."
    - Anything else: "Something went wrong while making the video. Try again."

    Every case also offers **Back to settings**. Nothing partial is downloaded.

29. **Tracks:**
    - A track of a single point, or with zero length, disables Make video with "This track is too short to draw."
    - A track crossing the antimeridian is framed by its longitudes unwrapped, so it isn't drawn across the world (reuse `boundsOfLine`'s approach after unwrapping).
    - Tracks of up to 200,000 points render with no frame taking over 50 ms to draw at 1080p on the e2e desktop project, because the drawn line is simplified to ≤ 5,000 points per segment in still pixels (Technical Notes 7).

**Privacy, quality and accessibility**

30. The privacy page's `#map-tiles` paragraph adds, after the photo location tool's sentence: "The GPX to video tool draws the map into the video from the same tiles; the video is made on your device and is never uploaded."
31. The **only** network requests while the mode is open and while rendering are OpenFreeMap style, tile, glyph and sprite URLs, plus the existing Newsreader font stylesheet. No track data appears in any URL.
32. Keyboard: every control, the scrubber, Play, Cancel, Try again, Share and the link are reachable with Tab in order and work with Enter or Space. Focus is visible (`--focus-ring`). Targets are ≥ 44 px. After Make video, focus moves to the **Making your video** heading (`tabindex="-1"`); on Ready, to **Your video is ready**; on failure, to the alert's heading. Status changes are also announced through the workspace's live region ("Making your video", "Your video is ready", the failure title).
33. At 375 px and 1280 px, in Night and Paper: no sideways scroll, axe A/AA clean in the settings, making, ready and each failure state. On a phone the preview is above the panel sheet, as on the canvas's phone board.
34. A 15 s 720p Tall video of `tests/fixtures/gpx/day-hike.gpx` renders on the e2e desktop project in **under 30 s**. The file starts with an `ftyp` box, contains an `avc1` sample entry, and has `L·30` frames (read back with Mediabunny's `Input` in the test).

## Technical Notes

**New dependency.** `npm install mediabunny` (use the current release; record it with `^`). Read the API used below against the docs at mediabunny.dev before writing `encode.ts`: `Output`, `Mp4OutputFormat`, `BufferTarget`, `CanvasSource`, `canEncodeVideo`, and `Input`/`ALL_FORMATS`/`BufferSource` for the test. Import only those names so tree-shaking keeps the chunk small.

**Where code goes** (add each to `site-map.md`):

| File                                   | Tier | What                                                                                          |
| -------------------------------------- | ---- | --------------------------------------------------------------------------------------------- |
| `src/scripts/video/spec.ts`            | 1    | Types and constants: shapes, sizes, bitrates, `PUSH`, `FPS`, `u`                              |
| `src/scripts/video/series.ts`          | 1    | Per-point running distance, elapsed time, climb and pace weights                              |
| `src/scripts/video/timeline.ts`        | 1    | Frame → `{ fraction, photo, outro }`; photo picking                                           |
| `src/scripts/video/layout.ts`          | 1    | Plate rectangles, safe area, map padding, photo card box, preview size, `ellipsize`           |
| `src/scripts/video/scene.ts`           | 1    | Projected, simplified route in still pixels; position at a fraction; stats text at a fraction |
| `src/scripts/video/estimate.ts`        | 1    | Size and time estimates, time left, their wording                                             |
| `src/scripts/video/messages.ts`        | 1    | Every visible string of the mode, incl. failure classification                                |
| `src/scripts/video/draw.ts`            | 3    | `drawFrame(ctx, scene, frame)`: painting only, as `poster/draw.ts`                            |
| `src/scripts/video/mapStill.ts`        | 3    | Off-screen MapLibre still: create, frame, wait, capture                                       |
| `src/scripts/video/encode.ts`          | 3    | Mediabunny + WebCodecs loop, cancel, errors                                                   |
| `src/scripts/workspace/modes/video.ts` | 3    | The mode UI                                                                                   |
| `src/pages/gpx-to-video.astro`         | 3    | Landing page                                                                                  |

**1. Registry and contract.** In `tools.ts`:

```ts
export type WorkspaceToolId = 'view' | 'trim' | 'clean' | 'split' | 'merge' | 'export' | 'photos' | 'video';
// …appended after photos:
{
  id: 'video',
  label: 'Video',
  hash: 'video',
  needs: 'track',
  verb: 'make a video of',
  landing: 'gpx-to-video',
  load: () => import('./modes/video'),
},
```

`ToolContext` gains one member; the shell implements it by putting the element in `.gpxv-stage` over the map's grid area (`position:absolute; inset:0` of the map box), hiding `[data-gpxv-controls]`, and removing it when the mode unmounts:

```ts
/** Shows `element` in place of the map (the Video preview); null brings the map back. Cleared when the mode closes. */
stage(element: HTMLElement | null): void;
```

The Photos mode exports what Video reads, so it never reaches into `kept` itself:

```ts
// workspace/modes/photos.ts
/** The photos the visitor has added for the open file, with the clock settings, or null when there are none. */
export function placedPhotoSources(): {
  files: { id: string; file: File; info: PhotoInfo }[];
  zone: number;
  correction: number;
} | null {
  if (!kept || kept.entries.length === 0) return null;
  return {
    files: kept.entries.map(({ id, file, info }) => ({ id, file, info })),
    zone: kept.zone,
    correction: kept.correction,
  };
}
```

Video places them with `buildTimeIndex` and `placePhoto` (WEB-010), keeping `kind: 'time'` photos and `kind: 'own'` ones with a `placement`. It uses `placement.index` for their place on the route.

`share.ts`: `canShareFiles(type = 'image/jpeg')` builds its probe file with that type and name extension (`a.jpg` or `a.mp4`). Existing callers are unchanged.

**2. Spec** (`spec.ts`):

```ts
export type Shape = 'tall' | 'square' | 'wide';
export type Quality = 720 | 1080;
export type MapLook = 'night' | 'paper';
export type LengthSeconds = 15 | 30 | 60;
export const FPS = 30;
export const PUSH = 1.04;
export const OUTRO_SECONDS = 3;
export const PHOTO_SECONDS = 1.5;
export const KEY_FRAME_SECONDS = 2;
export const BITRATE: Record<Quality, number> = { 720: 4_000_000, 1080: 8_000_000 };

export type VideoSettings = {
  title: string;
  shape: Shape;
  length: LengthSeconds;
  quality: Quality;
  map: MapLook;
  showTitle: boolean;
  showStats: boolean;
  showElevation: boolean;
  showPhotos: boolean;
};

/** Output pixels: the short side is the quality, the long side 16/9 of it; always even. */
export function frameSize(shape: Shape, quality: Quality): { width: number; height: number } {
  const long = Math.round((quality * 16) / 9 / 2) * 2;
  if (shape === 'square') return { width: quality, height: quality };
  return shape === 'tall' ? { width: quality, height: long } : { width: long, height: quality };
}
export const unitOf = (w: number, h: number) => Math.min(w, h) / 24;
/** Device pixels per CSS pixel for the map still, so the map's zoom and labels look the same at any size. */
export const stillPixelRatio = (w: number, h: number) => Math.min(w, h) / 400;
```

**3. Series** (`series.ts`), built once per file from the `TrackSnapshot`:

```ts
export type Series = {
  /** Metres along the track (the snapshot's `cumulative`). */
  distance: Float64Array;
  /** Seconds since the first point; null without times. */
  elapsed: Float64Array | null;
  /** Climb so far in metres, as tripStats counts it; null without elevation. */
  climb: Float64Array | null;
  /** Running pace weight, 0 at the first point; the route's progress is weight / total. */
  pace: Float64Array;
};
const MOVING_MPS = 0.3;
const MAX_STEP_S = 60;
const NOISE_FLOOR = 3; // as ELEVATION_NOISE_FLOOR in gpx/stats.ts: export that constant and import it here
```

Pace rule, for each step i−1 → i:

- At a segment start, the weight is 0.
- With times, when the step is moving (`d / dt ≥ 0.3`), the weight is `min(dt, 60)`.
- Otherwise the weight is 0.

When the weights add up to 0, or the track has no times, the distance step is the weight instead. Test that `climb.at(-1)` equals `tripStats(fixes).elevationGainMeters` for `day-hike.gpx` and `photo-walk.gpx`, and that `elapsed.at(-1)` equals `elapsedSeconds`.

**4. Timeline** (`timeline.ts`):

```ts
export type FrameState = {
  /** 0–1 along the pace weights: how much of the route is drawn. */
  fraction: number;
  /** The photo on screen and its card's appearance, 0–1 (pop-in, hold, fade). */
  photo: { id: string; appear: number } | null;
  /** 0 until the end card starts, then 0–1 over its 0.4 s fade. */
  endCard: number;
  /** 0–1 over the whole video, for the push-in. */
  zoom: number;
};
export function maxPhotos(length: LengthSeconds): number {
  return Math.max(0, Math.min(5, Math.floor((length / 2 - OUTRO_SECONDS) / PHOTO_SECONDS)));
}
/** Evenly spread by route position, first and last kept. Input sorted by fraction. */
export function pickPhotos<T extends { fraction: number }>(photos: readonly T[], max: number): T[] {
  /* … */
}
export function timeline(
  length: LengthSeconds,
  photos: readonly { id: string; fraction: number }[],
): (frame: number) => FrameState;
```

Draw time `D = L − 3 − 1.5·k`. The draw clock runs linearly from 0 to D over the non-photo frames. When it reaches a photo's fraction (`fraction · D`), it holds for 45 frames. The photo's `appear` goes 0→1 over the first 7.5 frames (0.25 s), stays 1, then 1→0 over the last 6 frames (0.2 s). The outro starts at frame `(L − 3)·30`: 30 frames at fraction 1, then the end card from frame `(L − 2)·30` with `endCard` 0→1 over 12 frames. A photo's fraction is `pace[index] / pace.at(-1)`. Tests:

- Frame count is exactly `L·30`.
- The fraction is monotonic and ends at 1 before the outro.
- Each photo holds exactly 45 frames at its fraction.
- Photo limits per L.
- Picking is even (7 photos at L=30 picks indices 0, 2, 3, 5, 6, from `Math.round(j·(n−1)/(max−1))`).
- Zero photos.
- Two photos at the same fraction play one after the other.

**5. Layout** (`layout.ts`), pure geometry in output pixels from `u`:

```ts
export type Rect = { x: number; y: number; w: number; h: number };
export type FrameLayout = {
  u: number;
  title: Rect | null;
  stats: Rect | null;
  elevation: Rect | null; // inside `stats`
  statsRow: Rect | null; // inside `stats`
  safe: Rect; // where the route must fit at full push-in
  creditsBaseline: number;
};
export function frameLayout(
  w: number,
  h: number,
  show: { title: boolean; date: boolean; stats: boolean; elevation: boolean },
  measure: { titleHeight: number },
): FrameLayout;
/** MapLibre fitBounds padding, in CSS px of the still, so the route lands in `safe` at zoom 1.04. */
export function stillPadding(
  layout: FrameLayout,
  w: number,
  h: number,
): { top: number; right: number; bottom: number; left: number };
export function photoCard(
  head: { x: number; y: number },
  portrait: boolean,
  layout: FrameLayout,
  w: number,
  h: number,
): Rect;
export function previewSize(shape: Shape, box: { width: number; height: number }): { width: number; height: number };
export function ellipsize(text: string, max: number, measure: (s: string) => number): string;
```

`stillPadding`: the still is `PUSH` × the frame. At full zoom the frame shows the still's centre `W × H`, so each side's padding in still pixels is `(PUSH − 1)/2 · side + safe inset`, divided by `stillPixelRatio`.

`photoCard`: 8.4u × 6.3u (landscape) or 6.3u × 8.4u (portrait), centred over the head, clamped to [u, W − u].

- Top is `head.y − h − 1.2u`, but not above the title plate's bottom + 0.4u (or u).
- If that would cover the head, the card goes below it (`head.y + 1.2u`), clamped above the stats plate.

Test every rect at the six output sizes, with plates on and off.

**6. Map still** (`mapStill.ts`):

```ts
/** The map behind the route, and every track point in its pixels. */
export type Still = { bitmap: ImageBitmap; xs: Float32Array; ys: Float32Array; width: number; height: number };

export async function makeStill(opts: {
  look: MapLook;
  width: number; // output frame pixels
  height: number;
  lon: Float64Array; // the track, longitudes unwrapped across the antimeridian
  lat: Float64Array;
  padding: { top: number; right: number; bottom: number; left: number }; // stillPadding(), CSS px
  signal: AbortSignal;
}): Promise<Still> {
  const [maplibregl, { default: workerUrl }] = await loadMapLibre();
  maplibregl.setWorkerUrl(workerUrl);
  const ratio = stillPixelRatio(opts.width, opts.height);
  const host = document.createElement('div');
  // Off screen but laid out: display:none would give a 0×0 canvas.
  host.style.cssText =
    `position:fixed;left:-100000px;top:0;pointer-events:none;` +
    `width:${(opts.width * PUSH) / ratio}px;height:${(opts.height * PUSH) / ratio}px`;
  host.setAttribute('aria-hidden', 'true');
  document.body.append(host);
  const map = new maplibregl.Map({
    container: host,
    style: opts.look === 'night' ? STYLE_DARK : STYLE_LIGHT,
    pixelRatio: ratio,
    interactive: false,
    attributionControl: false, // the frame draws the credit itself (AC 16)
    fadeDuration: 0,
    canvasContextAttributes: { preserveDrawingBuffer: true },
    bounds: boundsOf(opts.lon, opts.lat),
    fitBoundsOptions: { padding: opts.padding, animate: false },
  });
  try {
    // Resolves on 'idle' once areTilesLoaded(); rejects on 20 s, on abort, or on a style or tile error (AC 27).
    await idleWithin(map, 20_000, opts.signal);
    const bitmap = await createImageBitmap(map.getCanvas());
    const xs = new Float32Array(opts.lon.length);
    const ys = new Float32Array(opts.lon.length);
    for (let i = 0; i < xs.length; i++) {
      const p = map.project([opts.lon[i], opts.lat[i]]);
      xs[i] = p.x * ratio;
      ys[i] = p.y * ratio;
    }
    return { bitmap, xs, ys, width: bitmap.width, height: bitmap.height };
  } finally {
    // No MapLibre map outlives the call: at most the workspace map plus this one exist at a time.
    map.remove();
    host.remove();
  }
}
```

The preview keeps its own still until the shape, map or safe area changes. A render makes its own full-size still and closes it (`bitmap.close()`) when it ends, fails or is cancelled. Photo pins already placed at their point index use `xs[index]`, `ys[index]`.

**7. Scene** (`scene.ts`, pure): builds what `drawFrame` reads from the projected points, the series, the layout and the settings.

- Each segment is simplified to ≤ 5,000 points in still pixels with `simplifyIndices` (existing), and a lookup keeps each kept point's pace weight.
- `positionAt(fraction)` binary-searches the pace array and interpolates between neighbours in still pixels.
- `statsAt(fraction)` returns `{ value, unit, label }[]` with the AC 18 wording.
- `profile` is ≤ 240 columns from `minMaxIndices` over elevation by distance.
- `toFrame(x, y, zoom)` maps still pixels to frame pixels: `s = 1 + (PUSH − 1)·zoom`, `sw = W·PUSH / s`, `ox = (W·PUSH − sw)/2`, `x' = (x − ox) · W / sw` (the same for y).

Test positions at fractions 0, ½ and 1, the segment breaks, the stats at the end against the panel's figures, and that `toFrame` puts the safe area's corners on the frame's safe rect at zoom 1.

**8. Drawing** (`draw.ts`), the only place that paints:

```ts
export function drawFrame(ctx: CanvasRenderingContext2D, scene: Scene, state: FrameState, fonts: Fonts): void {
  // 1. still, with the push-in: ctx.drawImage(scene.still, ox, oy, sw, sh, 0, 0, W, H)
  // 2. ghost line, casing, gold line (per segment, up to scene.positionAt(state.fraction))
  // 3. start ring; head while 0 < fraction < 1; finish disc at fraction 1
  // 4. photo card (scale/opacity from state.photo.appear), drawn from its ImageBitmap with cover cropping
  // 5. title plate, stats plate (strip + row), credits with halo
  // 6. end card at state.endCard opacity
}
```

The preview calls it with a canvas of `previewSize` and a scene built from the preview still. Fonts come from `chooseFonts` (`poster/fonts.ts`), waiting for `600 64px Newsreader`. Photo bitmaps are made once per render with `createImageBitmap(file, { imageOrientation: 'from-image', resizeWidth: card width in output pixels × 2, resizeQuality: 'high' })` and closed afterwards.

**9. Encoding** (`encode.ts`, main thread: MapLibre needs the DOM, and Canvas 2D at 1080p draws a frame in a few milliseconds while WebCodecs encodes on its own threads):

```ts
import { BufferTarget, CanvasSource, Mp4OutputFormat, Output, canEncodeVideo } from 'mediabunny';

export async function encodable(width: number, height: number, bitrate: number): Promise<boolean> {
  return typeof VideoEncoder !== 'undefined' && canEncodeVideo('avc', { width, height, bitrate });
}

export async function encode(opts: {
  canvas: HTMLCanvasElement | OffscreenCanvas;
  frames: number;
  bitrate: number;
  draw(frame: number): void;
  onProgress(done: number): void;
  signal: AbortSignal;
}): Promise<Blob> {
  const output = new Output({ format: new Mp4OutputFormat({ fastStart: 'in-memory' }), target: new BufferTarget() });
  const source = new CanvasSource(opts.canvas, {
    codec: 'avc',
    bitrate: opts.bitrate,
    keyFrameInterval: KEY_FRAME_SECONDS,
    latencyMode: 'quality',
  });
  output.addVideoTrack(source, { frameRate: FPS });
  const stop = () => void output.cancel();
  opts.signal.addEventListener('abort', stop, { once: true });
  try {
    await output.start();
    for (let i = 0; i < opts.frames; i++) {
      opts.signal.throwIfAborted();
      opts.draw(i);
      await source.add(i / FPS, 1 / FPS); // waits when the encoder's queue is full
      opts.onProgress((i + 1) / opts.frames);
      if (i % 4 === 3) await yieldToPage(); // keeps the page responsive between frames
    }
    await output.finalize();
    const buffer = output.target.buffer;
    if (!buffer) throw new Error('No output');
    return new Blob([buffer], { type: 'video/mp4' });
  } finally {
    opts.signal.removeEventListener('abort', stop);
  }
}

/** scheduler.yield where it exists, else a MessageChannel hop (not clamped like setTimeout in a background tab). */
function yieldToPage(): Promise<void> {
  /* … */
}
```

The full-size canvas is an `OffscreenCanvas(W, H)` where it exists, else a detached `<canvas>` (as `poster/page.ts`).

**10. Messages** (`messages.ts`): every string in the ACs as exported constants or functions, including `failureFrom(error: unknown, quality: Quality): { title; body; retry: 'again' | '720p' }`. Test each branch, the summary line for all 18 combinations of shape × length × quality, and the singular/plural wording.

**11. The mode** (`modes/video.ts`): builds its panel with `createElement`/`textContent` (the title is visitor text), keeps settings in a module-level `kept` reset by `onFileEnd` (as Photos), loads `mediabunny` with `import('mediabunny')` on mount, and checks `encodable` for both qualities once per shape.

State machine: `settings → making → ready | failed → settings`. Each state is one function that renders the panel. Rebuild the preview still on shape or map changes, debounced 250 ms, using an `AbortController` per rebuild so a stale still never lands. The scene's layout changes (title, plates) also change the still padding: **rebuild the still** when a plate switch changes the safe area too. A title edit only redraws.

**12. Tests.**

- **Vitest:**
  - `tests/video/spec.test.ts`
  - `series.test.ts`
  - `timeline.test.ts`
  - `layout.test.ts`
  - `scene.test.ts` (with a fake `project`)
  - `estimate.test.ts`
  - `messages.test.ts`
  - `tests/workspace/tools.test.ts` (new tab, landing line wording)
  - `tests/tools/share.test.ts` (the type parameter)

  Add the new Tier 1 files to `scripts/coverage/tier1-files.txt`.

- **Playwright** `e2e/workspace-video.spec.ts`: stub tiles as `workspace-photos.spec.ts` does (a background-only style). Then check:
  - The tab and `#video`.
  - Controls and summary for `day-hike.gpx`, `no-times.gpx` and `no-elevation.gpx`.
  - The preview canvas isn't blank (sample pixels).
  - Scrubbing changes it.
  - A full 15 s 720p render (AC 34): download it and check `ftyp`, `avc1` and the frame count with Mediabunny `Input`.
  - Cancel.
  - Unsupported: `addInitScript(() => { delete (window as any).VideoEncoder })` → AC 26 note and disabled action.
  - Map failure: route tiles to `abort()` → AC 27 alert.
  - The only third-party hosts are OpenFreeMap.
  - axe in each state, at both projects and in both themes.

  When a project's browser can't encode H.264, `test.skip` the full render with the reason logged, but every other check still runs there.

- **Scratch browser-verify** at 375 px and 1280 px, Night and Paper, for the canvas's boards.

## Content and SEO

- URL: `/gpx-to-video/`. Title: "GPX to Video: Animate Your Route, Free, No Upload | Traceata" (≤ 60 characters). Description: "Turn a GPX file into a trip video: the route draws itself on the map while distance, time and climb count up. Free, made in your browser." (≤ 160 characters).
- Page: `ToolPage` with `current="gpx-to-video"`, kicker "Free tool", heading "Turn a GPX file into a trip video", dek "The route draws itself across the map while the distance, time and climb count up. Your photos can pop up where you took them. It's all made in your browser, and nothing is uploaded.", then `<GpxWorkspace initialTool="video" dropTitle="Drop a GPX file to make a video" dropButton="Choose a GPX file" />`.
- `tool = { name: 'Traceata GPX to Video', path: '/gpx-to-video/', requirements: 'Requires a browser with WebGL and WebCodecs video encoding' }` (the existing SoftwareApplication JSON-LD in `ToolPage`).
- How it works, three steps:
  1. **Open the track.** "Drop a GPX file, or a KML, TCX or GeoJSON. Add photos in the Photos tab if you want them in the video."
  2. **Pick the shape and length.** "Tall for stories, square for a feed, wide for a screen. 15, 30 or 60 seconds, in 720p or 1080p."
  3. **Make it and save the MP4.** "Your browser draws every frame and saves an MP4 you can post anywhere. Nothing is uploaded."
- FAQ (FAQPage JSON-LD, the canvas's five questions, answers verbatim from the canvas's setup board):
  - "Is my GPX file uploaded to make the video?"
  - "What do I get?"
  - "Does it work on iPhone and Android?"
  - "My file has no times. Can it still be a video?"
  - "Why is there a map credit in the corner?"
- App section, under the FAQ: "**Want satellite maps and your photos picked for you?** The Traceata app on iPhone records the trip, finds your photos by time and place, and makes the video with satellite maps, notes and up to 4K. Keep up to 5 trips free." with a link **See trip videos in the app** → `/trip-video/`.
- `site.ts`:
  - `PageId` gains `'gpx-to-video'`.
  - `PAGES` gains `{ id: 'gpx-to-video', href: '/gpx-to-video/', nav: 'GPX to video', footer: 'GPX to video' }`, after `geotag-photos`.
  - `TOOLS` gains `{ id: 'gpx-to-video', name: 'GPX to video', summary: 'Turn a track into a video: the route draws itself on the map.', group: 'gpx' }`, after `gpx-converter`. It is not featured (the menu's five stay).
- Internal links: `/trip-video/` adds one line under its "How to turn a trip into a video" list: "Have a GPX file and no iPhone at hand? [Make a simple trip video in your browser](/gpx-to-video/)." `/gpx-viewer/` adds the FAQ "Can I make a video of my track?" with the answer "Yes. The Video tab turns the track into an MP4 where the route draws itself on the map, with the distance, time and climb counting up. It's made in your browser and nothing is uploaded." Its "Can I edit a GPX file here?" answer is unchanged.
- OG image: `/images/screenshots/06b-trip-video-photos.jpg?v=20261213` until a still of the web tool is captured. Sitemap and IndexNow pick the page up as usual. No redirects.

## Out of Scope

- Satellite or 3D maps, a following camera, 4K, 60 fps, sound or music, notes, or a watermark-free option (app features, or not planned).
- Picking which photos appear, captions, or photos not added in the Photos tab.
- WebM, GIF or any format other than MP4; a server-side render; uploading or sharing to a service from the page.
- Saving settings or videos between visits.
- Rendering in a Web Worker (a later optimisation if main-thread rendering proves janky; it needs fonts in workers and a transferable still).
- Any change to the app or to `/trip-video/` beyond the one link above.
