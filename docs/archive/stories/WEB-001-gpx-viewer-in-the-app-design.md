# WEB-001: GPX viewer in the Traceata app's design, for phones and wide screens

**Epic:** Tools
**Priority:** Must Have
**Status:** Completed
**Depends on:** —

## Story

As someone who opens a GPX file on traceata.com, on an iPhone or on a big screen,
I want to see it the way the Traceata app shows a trip: the map first, the route drawn in Traceata's colours, and an info panel with the trip's stats, charts and route colouring,
So that the viewer is quick and private to use, and it shows what the app looks like without asking me to install it.

## Context

The feature spec defines what the viewer does: read a GPX file in the browser, never upload it, and show the map, stats, elevation, tracks, routes and waypoints. Read it first. This story does **not** change what the viewer does or the numbers it shows. It changes **how it looks and is laid out**, so it matches the app's trip detail screen, and it adds two parts of that screen the spec left out (owner decision 2026-12-16):

1. a **Solid / Speed / Elevation** route-colouring control with the app's legend (it replaces the spec's "Colour by speed" switch), and
2. a **speed chart** above the elevation chart, with one shared scrub, when the file has times.

A first build is on the local branch `gpx-viewer` (commit `50dc7c4`, not pushed). It works, but its UI is a stacked web page: drop box, map card, a grid of stat boxes, a profile, two lists. This story **keeps its logic** (`parse.ts`, `stats.ts`, `simplify.ts`, most of `worker.ts`, the page's SEO copy, the nav, privacy and link edits) and **rebuilds its UI** in the app's design:

- **Phone (portrait):** the map fills the screen; the info panel floats over its bottom edge with three resting heights (collapsed, half, full), exactly like the app's trip info panel (`TripInfoPanel`).
- **Wide screens:** the map fills a wide stage; the info panel floats on its leading side as a column, like the app's landscape split (`TripDetailSplitChrome.landscape`).

The SEO content (how-to, what the numbers mean, privacy, FAQ, app link) stays below the tool in the site's normal text column.

This story owns **the viewer's UI and layout**, the Map overlay and the speed chart. What the viewer reads and the numbers it shows stay as the feature spec (`docs/GPX viewer for traceata.com feature spec.md`, owner decisions 2026-12-16) and v1 define them; the stat formulas are the app's GPX import formulas. Product law: nothing leaves the device but map tile requests, and OpenFreeMap is already named on the privacy page.

Work on the `gpx-viewer` branch, which holds v1 (commit `50dc7c4`). Open the pull request against `dev` on `SunnyNatta/traceata-public`.

### Where the design comes from

Every value in this story is copied from the app's source (repo `roamable`, branch `dev`). When a value here and the app ever disagree, the app wins and this story is fixed. The sources:

| Part                        | App source                                                                                                                                                                                 |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Colours, both themes        | `Traceata/Appearance/BrandPalette.swift`                                                                                                                                                   |
| Corner radii, touch targets | `Appearance/BrandRadius.swift`, `Appearance/BrandSize.swift`                                                                                                                               |
| Type roles                  | `Appearance/BrandFonts.swift`, `Appearance/OverlineStyle.swift`                                                                                                                            |
| Route line, casing          | `Library/TrackLineStyle.swift`, `Library/TrackOverlayPaint.swift`                                                                                                                          |
| Start ring, finish flag     | `Library/TrackRouteMarkers.swift`, `Library/TrackRouteMarkerDrawing.swift`, `Appearance/TrailMarkGeometry.swift`                                                                           |
| Speed bands                 | `Library/TrackSpeedBand.swift`                                                                                                                                                             |
| Elevation colouring         | `Library/TrackElevationColoring.swift`                                                                                                                                                     |
| Legend                      | `Library/TrackRouteLegend.swift`, `Features/Library/TrackRouteLegendView.swift`                                                                                                            |
| Charts                      | `Library/TrackProfileChartStyle.swift`, `Features/Library/TrackProfileCharts.swift`, `Library/SpeedChartPolicy.swift`, `Library/ChartDownsampling.swift`                                   |
| Info panel                  | `Features/Library/TripInfoPanel.swift`, `Library/TripInfoPanelStyle.swift`, `Library/TripInfoPanelDetent.swift`, `Library/TripInfoPanelDetents.swift`, `Library/TripInfoPanelChrome.swift` |
| Panel header                | `Features/Library/TrackDetailTitleHeader.swift`                                                                                                                                            |
| Stat card                   | `Features/Library/TripInfoStatCard.swift`, `Features/Library/TripInfoStatTile.swift`, `Library/TripInfoStatLayout.swift`                                                                   |
| Map framing                 | `Library/TrackMapEdgePadding.swift`                                                                                                                                                        |
| Panel content order         | `Features/Library/TrackDetailView.swift` (`infoContent`)                                                                                                                                   |
| Segmented control           | `Features/Library/BrandSegmentedControl.swift`                                                                                                                                             |

## Acceptance Criteria

**Empty state and loading**

1. Before a file is opened, `/gpx-viewer/` shows the intro and the drop card in the normal text column, styled as specified (surface card, radius 28, dashed `--line-strong` border, trail-mark glyph, gold **Choose a GPX file** button, fine print). No MapLibre JS or CSS, chart or panel code is downloaded until a file is chosen or the drop card is hovered or focused (checked in the network log).
2. Dragging a file over the stage shows the drop overlay; dropping or choosing a `.gpx` file shows "Reading <name>…", and files over 2 MB show a moving progress bar.
3. Every error in the _Edge cases_ table shows its exact message, in the drop card when empty or as a toast when a file is already showing (the old file stays).

**Phone layout (stage width < 768 px, portrait)**

4. After a file is read, the stage is full bleed and one screen tall (`100svh`), the page is scrolled so the stage's top is at the viewport's top, and the panel rises to **half** over the map's bottom.
5. The panel has the grabber (36 × 5, `--line-strong` 60 %), the kicker (`GPX · <date>`), the serif title and the More button; at collapsed and half it is a floating card inset 8 px with 28 px corners, at full it is edge to edge with 12 px top corners and square bottom corners.
6. Dragging the grabber or header moves the panel with the finger and settles to collapsed, half or full by the projected position (0.2 s of velocity); a quick flick up from collapsed reaches full; ties settle in the drag's direction.
7. At half and full the content scrolls; a downward drag with the content at its top moves the panel; at collapsed only the header shows and drags move the panel.
8. The grabber is a button: click / Enter cycles collapsed → half → full → collapsed; ↑ / ↓ raise and lower; VoiceOver reads "Info panel, Half height".
9. The map controls sit 12 px above the panel's top edge and hide at full; one finger scrolls the page past the stage and two fingers move the map.
10. The route is framed in the map area above the panel (24 px gutter), re-framed when the panel settles at collapsed or half, and not re-framed at full.

**Side layouts**

11. At 768–1099 px (and on a phone in landscape) the panel is a 360 px column on the trailing side, 12 px inset, radius 28, full stage height, scrolling inside; the map controls are at the top-leading corner. At ≥ 1100 px the panel is a 400 px column on the leading side and the controls are top-trailing.
12. The loaded stage breaks out of the text column to `min(1280px, 100vw − 40px)`, radius 28, with the specified heights; the SEO sections below stay in the text column.
13. The route is framed in the map area beside the panel (panel width + 12 + 24 px on the panel side, 24 px elsewhere, plus the controls column); the start, finish and the whole route are never under the panel or the controls.
14. Side-wide's collapse button shrinks the panel to its header and re-frames the map to the freed space; pressing it again restores it.
15. Resizing the window across a breakpoint, or rotating a phone, switches layouts without re-reading the file, keeps the chosen units, mode, scale and selection, and re-frames the route.

**Map drawing**

16. Each line has a 9.5 px `--route-casing` casing under a 5.5 px line, round joins and caps; one track is gold; several lines get gold then the Okabe-Ito colours in file order; routes are dashed.
17. The start ring (18 px, cream, casing edge, navy hole) is on the first point and the coral finish flag (30 px pole) stands on the last; a loop ending within 10 m of its start shows the flag only; one point shows the ring only.
18. The map is OpenFreeMap Dark in dark mode and Positron in light mode, and switching the system theme switches the map, the route casing, markers, panel and charts live without losing the file.
19. Waypoints show as pins; tapping one opens the restyled popup with its name, description (as plain text, cut at 400 characters) and elevation in the current units. A file whose waypoint name is `<img src=x onerror=alert(1)>` shows that text literally and runs nothing.

**Stats**

20. The stat card is one radius-16 card of `--surface-raised` tiles with 1 px `--line` gaps in two columns: Elapsed, Moving, Distance, Avg speed, Max speed, (filler), then Gain, Loss, Max elevation, Min elevation. Labels are overline style; values rounded, tabular, with muted units.
21. For the fixture files, every number equals what `stats.ts` returns today (Vitest snapshot of `readGpx` output for each fixture stays unchanged) and what the app shows after importing the same file (owner spot-checks three fixtures in the app).
22. A file without times shows `—` and "No time data" in Elapsed, Moving and Avg speed, `—` in Max speed, and no Started/Finished rows. A file without elevation shows no elevation group.
23. Started, Finished and Points show in the sunken well; the UTC offset shows when the point's offset differs from the visitor's.

**Charts**

24. With times and elevation, the panel shows the Speed chart then the Elevation chart, each on a `--surface-sunken` radius-16 plate, 140 px plots, dashed `--line` grid, muted axis labels with units, sharing one distance axis and aligned plots.
25. The elevation line is `--elev-high`, its area a vertical `--elev-low` 5 % → `--elev-high` 45 % gradient, with the gold peak dot at the highest sample. The speed line is coloured by band runs with no gaps between runs.
26. Scrubbing either chart (mouse, touch or arrow keys) shows the cursor and dot on both charts, the callout with value, distance and clock time, and the gold scrub dot on the map at the same point; the callout flips below near the top and stays inside the plate.
27. A vertical swipe over a chart on a phone scrolls the panel; a horizontal move scrubs.

**Route colouring and units**

28. The Map overlay control offers Solid, Speed and Elevation with the app's segmented style; Speed is disabled with "Needs times in the file" when there are no times, Elevation with "Needs elevation in the file" when there is no elevation.
29. Speed mode colours each track by the app's bands for the selected speed scale, shows the five-word legend and the Speed scale select; the scale starts at the guessed value; changing it recolours the map, the speed chart and nothing else; the band of a given speed matches the thresholds table exactly (Vitest table test for every boundary: e.g. On foot 8.0 → Cruise, 8.01 → Fast, 5.0 → Cruise, 4.99 → Slow, 3.0 → Slow, 2.99 → Crawl, 0 → Stopped).
30. Elevation mode colours each track from `--elev-low` at the file's lowest point to `--elev-high` at its highest and shows the Low–High ramp legend.
31. Routes stay dashed in their line colour in every mode.
32. km / mi / nm switch every number on the page, the chart axes and callouts, track and waypoint rows, popups and ARIA text, without re-reading the file.

**Lists**

33. Tracks and routes are listed with a swatch (dashed for routes), name, "Planned route" for routes, and distance; pressing a row frames that line (and lowers the phone panel to half).
34. Waypoints are listed with name and elevation; the first 200 show, then "Show all <n> waypoints"; pressing a row flies to the waypoint and opens its popup.

**Edge cases, accessibility, performance**

35. No WebGL: the map area shows the note; stats, charts and lists work; on phones the panel opens at full.
36. A track crossing the 180° meridian is framed the short way and drawn unbroken.
37. Opening another file replaces everything (title, stats, charts, lists, map, framing), resets the mode to Solid, the selection to none, and the phone panel to half; Close returns to the empty state and focuses Choose a GPX file.
38. The axe check reports zero violations for the empty state and a loaded file at 375 × 812, 900 × 1000 and 1440 × 900, in light and dark.
39. With reduced motion on, nothing animates (panel, fit, fly-to, scroll, spinner).
40. Every interactive control is reachable by keyboard in the order given in _Accessibility_, has a visible focus ring and a hit area of at least 44 × 44 px.
41. Nothing is written to any browser storage and no request leaves for anything but the site's own files and `tiles.openfreemap.org` (Playwright request log).
42. The spec's load-time targets hold on a real iPhone for the 1 MB and 20 MB fixtures, and the 90 MB fixture opens; panel drags stay smooth on that phone (owner check, numbers noted in the PR).
43. Lighthouse mobile on `/gpx-viewer/` before a file: Performance ≥ 95, Accessibility 100.

## Technical Notes

Every value below is copied from the app; see _Where the design comes from_ in Context.

### Design tokens

#### Colours

`src/styles/tokens.css` already holds the Night (dark) and Paper (light) surfaces, ink, gold and coral. **Add** the tokens below to both blocks of `tokens.css`, with these exact values from `BrandPalette.swift`. Do not change the existing site-wide tokens in this story (the site's Paper `--ink-muted` `#4f5970`, `--ink-faint` `#5f677b` and `--contour` `#e3d8c2` differ slightly from the app; aligning them is a separate change).

| Token             | Night                | Paper                   | Used for                               |
| ----------------- | -------------------- | ----------------------- | -------------------------------------- |
| `--route`         | `#f0c26b`            | `#f0c26b`               | Solid route line (first track)         |
| `--route-start`   | `#faf7f0`            | `#faf7f0`               | Start ring                             |
| `--route-finish`  | `#ee6b4d`            | `#e0583a`               | Finish flag cloth                      |
| `--navy`          | `#1b263d`            | `#1b263d`               | Start ring hole                        |
| `--speed-fast`    | `#7fd6ad`            | `#1f9a63`               | Speed band Fast                        |
| `--speed-cruise`  | `#f0c26b`            | `#d18e1e`               | Speed band Cruise                      |
| `--speed-slow`    | `#ee6b4d`            | `#d9532f`               | Speed band Slow                        |
| `--speed-crawl`   | `#c4485a`            | `#8e1f30`               | Speed band Crawl                       |
| `--speed-stopped` | `#7d89a3`            | `#9aa2b3`               | Speed band Stopped                     |
| `--elev-low`      | `#3fb6b2`            | `#23847f`               | Elevation low end                      |
| `--elev-high`     | `#f0c26b`            | `#f0c26b`               | Elevation high end, elevation line     |
| `--glass`         | `rgba(27,38,61,.78)` | `rgba(251,248,241,.82)` | Map control buttons                    |
| `--scrim`         | `rgba(8,12,22,.6)`   | `rgba(22,32,58,.36)`    | Behind the full-height panel on phones |
| `--coral-ink`     | `#ff8a70`            | `#a83a1f`               | Error text                             |

Already in `tokens.css` and used as-is: `--bg`, `--surface`, `--surface-raised`, `--surface-sunken`, `--line`, `--line-strong`, `--ink`, `--ink-muted`, `--ink-faint`, `--gold`, `--gold-pressed`, `--gold-ink`, `--gold-soft`, `--on-gold`, `--coral`, `--cream`, `--route-casing`, `--focus-ring`, `--shadow-card`, `--font-serif`, `--font-sans`, `--font-rounded`, `--radius-sm` (10), `--radius-md` (16), `--radius-lg` (28). Add `--radius-xs:6px`.

MapLibre paint properties can't read CSS variables. Read them once with `getComputedStyle(document.documentElement)` into a `Palette` object (`src/scripts/gpx/ui/palette.ts`) and read them again when `prefers-color-scheme` changes.

**No hard-coded colours** in the new components or scripts, except the multi-track colours below and in `palette.ts`'s fallback values.

#### Multi-track colours

A file with one line draws it in `--route` (gold), like the app. A file with several lines gives each its own colour in file order, gold first, then the Okabe-Ito colours v1 already uses: `#f0c26b`, `#56b4e9`, `#009e73`, `#cc79a7`, `#e69f00`, `#0072b2`, `#d55e00`, then repeat. Each track row also shows the line's name, never only its colour.

#### Type

| Role                                   | App                                                   | Web                                                                                                                                          |
| -------------------------------------- | ----------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Trip title                             | `tripTitle`: serif, `.title`, semibold                | `font: 600 clamp(22px, 2.4vw, 28px)/1.2 var(--font-serif)`                                                                                   |
| Kicker                                 | `.subheadline`, `ink-muted`                           | `15px/1.3 var(--font-sans)`, `--ink-muted`                                                                                                   |
| Overline (stat labels, section labels) | `.caption2` semibold, uppercase, tracking 0.9         | `600 12px/16px var(--font-sans)`, `text-transform:uppercase`, `letter-spacing:.075em` (0.9px at 12px), `--ink-muted`, wraps, never truncates |
| Stat value                             | `statLarge`: rounded, `.title`, semibold, tabular     | `600 26px/1.15 var(--font-rounded)`, `font-variant-numeric:tabular-nums`; 22px under 380px wide                                              |
| Stat unit                              | `statUnit`: rounded, `.footnote`, medium, `ink-muted` | `500 13px var(--font-rounded)`, `--ink-muted`, 3px gap after the value, on the value's baseline                                              |
| Body in panel                          | `.body`                                               | `16px/1.45 var(--font-sans)`                                                                                                                 |
| Caption (legend, axis)                 | `.caption`                                            | `13px var(--font-sans)`, `--ink-muted`                                                                                                       |

Text sizes are in `px` to match the site's CSS; they must still grow with browser zoom (no `max-height` that clips text, no fixed-height text boxes).

#### Sizes

- Touch targets: at least 44 × 44 px, 48 px preferred (`BrandSize.hitMinimum`, `hit`).
- Radii: xs 6, sm 10, md 16, lg 28 (`BrandRadius`). Pills and circles use `999px` / `50%`.
- Focus ring: `outline: 2px solid var(--focus-ring); outline-offset: 2px` on every focusable part.

### Visual spec

#### Route on the map

- **Casing:** every line is drawn twice: a `--route-casing` line 9.5 px wide (`lineWidth + casingExtraWidth` = 5.5 + 4), then the coloured line 5.5 px wide on top. Round joins and round caps on both. Casing opacity 1 (v1 used 0.85: change it).
- **Tracks** (`trk`) are solid. **Routes** (`rte`) are dashed (`line-dasharray: [2, 1.5]` in line widths), butt caps, with the same casing drawn solid under them.
- **Colour modes** (see _Route colouring_ below) apply to **tracks only**. Routes always keep their solid line colour and dashes, because MapLibre can't dash a gradient line and routes rarely carry times.
- At low zoom (below 6) widths scale down: 3.5 px line, 6 px casing (the app's thumbnail line). Use a `zoom` interpolate on `line-width`.

#### Start and finish markers

Drawn as inline SVG in MapLibre `Marker`s (HTML), so they stay crisp and pick up CSS variables.

- **Start:** an 18 px circle filled `--route-start`, with a 1.5 px `--route-casing` stroke, and a 7.5 px `--navy` hole in its centre. Anchor: centre.
- **Finish:** the app icon's flag: a cream pole 30 px tall standing on the last point, with a coral (`--route-finish`) cloth, both outlined 1 px in `--route-casing`. Build the SVG paths from `TrailMarkGeometry` (pole: width `16/1024`, height `210/1024` of the icon square; flag shape from `TrailMarkGeometry.flag`). Port `pole()` and `flag()` to `src/scripts/gpx/ui/markers.ts`, scaled so the pole is 30 px (`flagSide = 30 / (210/1024)`). Anchor: the pole's foot (`bottom`, with the x offset of `TrailMarkGeometry.finish.x`).
- **Rules** (`TrackRouteMarkers.pins`): the start is the file's first point, the finish its last (all lines joined in file order). One point only: start ring only. Start and finish 10 m apart or closer (a loop): the flag only. The flag draws above the ring.
- Each marker has `role="img"` and `aria-label` "Start" / "Finish", and is not focusable.

#### Waypoints

- A 26 px pin: `--surface-raised` circle with a 2 px `--route-casing` ring and a `--gold-ink` map-pin glyph (inline SVG), with a 44 px invisible hit area. Drawn as a MapLibre `symbol`/`circle` layer for speed (not HTML markers: files can hold thousands), with an image added via `map.addImage` from the SVG, re-added on theme change.
- Tapping one opens a popup (see _Waypoint popup_).

#### Scrub dot

While the charts are scrubbed, a 14 px dot moves on the map: `--gold` fill, 3 px `--route-casing` ring. It hides when the scrub ends.

#### Map background

- OpenFreeMap **Dark** (`https://tiles.openfreemap.org/styles/dark`) in Night, **Positron** (`…/styles/positron`) in Paper, switched live with `prefers-color-scheme`; after `setStyle` re-add sources, layers and images on `style.load`.
- Map controls (zoom in / out, full screen) are the site's own 48 px round buttons with `--glass` fill, `backdrop-filter: blur(12px)`, a `--line` 1 px border and `--ink` glyphs, stacked 8 px apart, 12 px from the map's top-trailing corner (`TripInfoPanelChrome.mapControlsPadding`, `mapControlsSpacing`, `mapControlSide`). Replace MapLibre's `NavigationControl` and `FullscreenControl` with these (call `map.zoomIn()`, `map.zoomOut()`, and the Fullscreen API on the **stage**, so the panel stays visible in full screen). Hide full screen where `document.fullscreenEnabled` is false (iPhone Safari).
- Attribution: MapLibre's compact attribution control, bottom-trailing, kept visible above the panel (move it with the map padding; see _Framing_).
- No rotation, no tilt (`dragRotate:false`, `pitchWithRotate:false`, `touchZoomRotate.disableRotation()`), as in v1.

#### Info panel

The panel is the app's trip info panel (`TripInfoPanelStyle`, `TripInfoPanelChrome`):

- Fill `--surface`, `box-shadow: var(--shadow-card)`.
- **Grabber** (phone only): 36 × 5 px pill, `--line-strong` at 60 % opacity, centred, 6 px from the top, inside a full-width 44 px tall drag strip.
- **Floating card** at collapsed and half: 8 px from the stage's leading, trailing and bottom edges, all corners 28 px. **Edge to edge** at full: no inset, top corners 12 px, bottom corners 0. Between half and full the inset and radii are interpolated by height (port `TripInfoPanelChrome.values`).
- **Header divider:** a 1 px `--line` line under the header, shown only at full height while the content is scrolled away from its top.
- Content padding 16 px on the sides, 16 px gap between blocks (`infoContent` spacing 16), 24 px at the end plus `env(safe-area-inset-bottom)`.

#### Panel header

Like `TrackDetailTitleHeader`:

1. **Kicker**, one line (two at most): a 16 px GPX file glyph in `--gold-ink`, then `GPX · <start date>` (for example "GPX · 3 Jun 2026"), `--ink-muted`. No date in the file: `GPX file`. Date format: `toLocaleDateString(undefined, { day:'numeric', month:'short', year:'numeric' })`.
2. **Title** in the serif title style: the first track's name, else the file's `<metadata><name>`, else the file name without `.gpx` (v1's `parseGpx` title rule and `titleFromFilename`, unchanged). Two lines and an ellipsis when collapsed (`-webkit-line-clamp:2`), free wrap at half and full. At least 44 px tall.
3. **Header actions**, at the trailing end of the title row: a 32 px round `--surface-raised` "More" button with `--ink-muted` ellipsis glyph (the app's `moreButtonSide`, 48 px hit area) that opens a small menu: **Open another file**, **Close file**. On wide screens these two show as text buttons instead (see _Layouts_).

#### Stat card

Like `TripInfoStatCard` and `TripInfoStatTile`:

- One card, radius 16 px, `overflow:hidden`, background `--line`; tiles are `--surface-raised` with 12 px padding and 1 px gaps between them, so the gaps read as `--line` hairlines. Use CSS grid `gap:1px` on the `--line` background.
- **Two columns**, each group starting on a new row; an odd group ends with an empty filler tile (`TripInfoStatTileGrid`).
- **Groups** (`TripInfoStatLayout`): first `Elapsed · Moving · Distance · Avg speed · Max speed`; second `Gain · Loss · Max elevation · Min elevation`.
- **Tile:** overline label, then the value and its unit on one baseline. Values shrink (not wrap or clip) when too wide: use `font-size: clamp(18px, 6cqi, 26px)` with the tile as a size container.
- **No times in the file:** Elapsed, Moving and Avg speed tiles show `—` with the caption "No time data" under it (`import.timeless.duration`, `import.timeless.hint`); Max speed shows `—`.
- **No elevation in the file:** the whole second group is gone (all or none).
- The `<dl>` structure stays: each tile is a `<div>` holding `<dt>` (label) and `<dd>` (value + unit), so screen readers read "Distance, 42.3 km".

Labels, exactly as in the app: **Elapsed**, **Moving**, **Distance**, **Avg speed**, **Max speed**, **Gain**, **Loss**, **Max elevation**, **Min elevation**.

#### Wall-clock rows

Under the stat card, two quiet rows in a `--surface-sunken` well (radius 16, padding 12 16): **Started** and **Finished**, label `--ink-muted` leading, value `--ink` trailing, separated by a 1 px `--line` hairline. Date and time with `{ dateStyle:'medium', timeStyle:'short' }`, plus the UTC offset of the point when it differs from the visitor's (`GMT+2`). Shown only when the file has times. Also in this well, a third row **Points** with the point count (the spec's waypoint count goes in the Waypoints section header instead).

#### Profile charts

Like `TrackProfileCharts` and `TrackProfileChartStyle`, hand-drawn SVG (no chart library). Order: **Speed** chart first, then **Elevation**, 12 px apart.

Each chart:

- An overline title ("Speed", "Elevation") above a **plate**: `--surface-sunken`, radius 16, padding 12.
- Plot height **140 px**, full plate width.
- **Grid:** 3–4 horizontal lines at "nice" values (port `ElevationChartAxis` / `ProfileAxisScaling`: steps of 1, 2, 2.5, 5 × 10ⁿ), 1 px `--line`, dashed 3 3. Y labels on the trailing side in caption style, `--ink-muted`, with the unit as a caption at the top trailing corner (`m`, `ft`, `km/h`, `mph`, `kn`). X labels: 3–5 distance ticks along the bottom, unit caption at the end. Both charts share **one x scale** (distance 0 → total) and the **same label column width**, so their plots line up.
- **Elevation:** a 2 px line in `--elev-high`; the area under it filled with a vertical gradient from `--elev-low` at 5 % opacity (bottom) to `--elev-high` at 45 % (top). A **peak dot** at the highest sample: 8 px `--gold` with a 2 px `--surface-sunken` ring (the first sample wins a tie).
- **Speed:** a 2 px line split into runs by speed band, each run in its band colour (`speedRuns`: a run changes where the band changes; neighbouring runs share their boundary sample so the line has no gaps). Speeds are the 15 s centred moving average (`SpeedChartPolicy.smoothingWindowSeconds`). Shown only when the file has times and at least 2 samples.
- **Samples:** at most 600 per chart (`ChartDownsampling.targetPointCount`), thinned with the min-max rule: keep the first and last sample and each bucket's lowest and highest, in order.

**Scrub** (shared by both charts):

- Pointer down or move on either plot (mouse hover too) selects the nearest sample by distance. Both charts show a vertical 1 px `--ink` cursor at that distance and a 10 px selection dot on their line (fill: the line colour at that point; 2 px `--surface-sunken` ring), and the map shows the scrub dot.
- A **callout** above the selected point on each chart: `--surface-raised`, radius 10, 1 px border `--ink` at 14 % opacity, min 92 × 44 px, a 10 px tail pointing at the dot, 11 px from the dot. It flips below the point when it would rise more than 10 px above the plot, and is clamped inside the plate horizontally (port `ChartCalloutPlacement`). Content: the value in `600 15px var(--font-rounded)` tabular (`1,240 m` or `18.4 km/h`), then a caption line with the distance from the start and, when the file has times, the local clock time of that point (`at 12.4 km · 14:32`).
- Touch: `touch-action: pan-y` on the plots, so a vertical swipe still scrolls; the scrub starts on a horizontal move or a 150 ms press. Lifting the finger keeps the selection; a tap outside the charts clears it. A mouse leaving the plot clears it.
- Keyboard: each plot is a `role="slider"` with `tabindex=0`. ←/→ move 1 % of the samples, Shift+←/→ or PageUp/PageDown 10 %, Home/End to the ends, Esc clears. `aria-valuetext` is the callout text ("12.4 km from the start, 1,240 m").

#### Route colouring

Like `routeColoring` in `TrackDetailView`, under the charts:

- An overline **Map overlay**, then a segmented control with **Solid**, **Speed**, **Elevation** (`BrandSegmentedControl`): track `--surface-sunken`, radius 10; thumb `--surface-raised`, inset 2 px, radius 8, `--shadow-card`; labels 15 px, `--ink`, semibold when selected, regular otherwise, `--ink-muted` when not; each segment at least 44 px tall. Built as a `<fieldset>` of radio inputs (v1's unit switch pattern), arrow keys move between them.
- **Solid:** each line in its line colour. Default.
- **Speed:** tracks coloured by speed band at each point. Disabled (and skipped by the arrow keys) when the file has no times, with the hint "Needs times in the file" under the control.
- **Elevation:** tracks coloured from `--elev-low` at the file's lowest point to `--elev-high` at its highest, linear in sRGB (`TrackElevationColoring.mix`). Disabled when the file has no elevation, with "Needs elevation in the file".
- **Legend** under the control (`TrackRouteLegendView`):
  - Speed: five swatches in a row (wrapping to a column if it doesn't fit): a 16 × 6 px pill in the band colour with a 1 px `--route-casing` outline, then the word in caption style: **Fast**, **Cruise**, **Slow**, **Crawl**, **Stopped**.
  - Elevation: **Low**, an 8 px tall pill with a `--elev-low` → `--elev-high` gradient and a 1 px `--route-casing` outline filling the row, **High**.
  - Solid: no legend.
- **Speed scale** (Speed mode only), a row under the legend: overline "Speed scale", then a compact select **On foot**, **Cycling**, **Driving**, **Water, snow and air**. Thresholds (km/h, from `TrackSpeedBand.thresholds`):

  | Scale               | Fast above | Cruise from | Slow from | Crawl below Slow |
  | ------------------- | ---------- | ----------- | --------- | ---------------- |
  | On foot             | 8          | 5           | 3         | < 3              |
  | Cycling             | 25         | 15          | 10        | < 10             |
  | Driving             | 90         | 60          | 40        | < 40             |
  | Water, snow and air | 30         | 20          | 10        | < 10             |

  A speed of 0, not finite, or between two points with the same time is **Stopped**. Fast is `> greenAbove`; Cruise `>= orangeFrom`; Slow `>= redFrom`; else Crawl.
  The scale starts at a guess from the file's average moving speed (`guessScale` in `speedBands.ts`): under 7 km/h On foot, under 30 Cycling, otherwise Driving. A track whose highest point is above 2,000 m **and** whose average speed is above 150 km/h is a flight: Water, snow and air. The guess is a starting point; the visitor's choice wins until another file is opened.

- The map, the speed chart's run colours and the legend always agree: they all read the same band function.
- Changing the mode or scale only repaints (`setPaintProperty`), never re-reads the file or rebuilds the sources.

#### Units

A segmented control with **km**, **mi**, **nm** (the same component as Route colouring), at the top of the panel content, under the header. Metric: m / km, km/h, m. Imperial: mi, mph, ft. Nautical: nm, kn, ft (as pilots use). Default from the browser's region as in v1 (`-US`, `-LR`, `-MM` → imperial). Switching units changes every number on the page (stats, charts, axis labels, callouts, track rows, waypoint popups, ARIA text) without re-reading the file.

Number formatting moves into `src/scripts/gpx/format.ts` (pure functions, tested): distance below 1 km in m; 2 decimals under 10 km / 10 mi / 10 nm, 1 decimal above; speeds 1 decimal; heights whole numbers; durations `5 s`, `12 min 04 s`, `2 h 05 min`, `3 d 4 h`. Use `Intl.NumberFormat` and `toLocaleString`, never string padding of numbers except the minute and second fields.

#### Tracks and routes

Overline **Tracks and routes** (with the count when more than one, "3 tracks and routes"), then one row per line, as app rows: 48 px min height, 1 px `--line` separators.

- Leading: a 22 × 6 px swatch in the line colour with a 1 px `--route-casing` outline; dashed for routes.
- Middle: the name (`--ink`, wraps), and for routes a second caption line "Planned route".
- Trailing: the distance, tabular, `--ink-muted`.
- Each row is a `<button>`: tapping it fits the map to that line (`fitBounds` with the framing padding; animated unless reduced motion), and on phones lowers the panel to half.
- With a single track the section is still shown (one row).

#### Waypoints

Overline **Waypoints · <count>**, then rows like Tracks: a pin glyph in `--gold-ink`, the name (or "Waypoint 7"), the elevation trailing when present. The first 200 rows, then a "Show all <n> waypoints" button that reveals the rest in steps of 200. A row press flies the map to the waypoint (zoom at least 14) and opens its popup; on phones it lowers the panel to half first.

#### Waypoint popup

The MapLibre popup restyled: `--surface-raised`, radius 16, padding 12 14, `--shadow-card`, tip in the same colour, a 44 px close button with a `--ink-muted` × glyph. Content: name in `600 16px var(--font-sans)`; the description in `14px`, `white-space: pre-line`, cut at 400 characters with "…"; the elevation as a caption. Text from the file goes in with `textContent` only, never `innerHTML`.

#### Privacy note

Last in the panel, a note well like `InfoNoteWell`: `--surface-sunken`, radius 16, padding 12 14, a 16 px info glyph in `--gold-ink`, and footnote text: "Your file was read in this browser. It isn't uploaded or kept. Map squares come from OpenFreeMap." with "OpenFreeMap" linking to the privacy policy's tiles paragraph (`/privacy/#map-tiles`; add that `id` to the paragraph).

#### Empty state (no file yet)

The drop area keeps v1's behaviour and copy and is restyled as an app card:

- `--surface` card, radius 28, a 2 px dashed `--line-strong` border, centred content, padding 48 24 (32 16 on phones), `min-height: 320px`.
- A 64 px trail-mark glyph: the app icon's trail (`TrailMarkGeometry.stem` + `ridgeArms`) in `--gold`, the start ring in `--route-start`, the flag in `--route-finish`, all with `--route-casing` edges (inline SVG built at build time in the component's frontmatter).
- **Drop a GPX file here** in the serif title style, "or", the gold prominent `.btn` **Choose a GPX file** (48 px), then the fine print in footnote `--ink-muted`: "Your file is read in this browser. It is never uploaded and nothing is kept."
- Drag over: border `--gold`, fill `--gold-soft`, 150 ms.
- Reading: the button is replaced by a progress line (see _Loading_). Errors: a `--coral-ink` message with a leading warning glyph under the button, `role="alert"`; the drop area stays ready.

### Layouts

The tool lives in one **stage** element. Its layout is picked by container width and height with CSS container queries on the stage (`container-type: inline-size`), with a JS mirror (`layout.ts`) for the panel logic. Breakpoints:

| Layout            | When                                                                       | Panel                                               | Stage size                                             |
| ----------------- | -------------------------------------------------------------------------- | --------------------------------------------------- | ------------------------------------------------------ |
| **Phone**         | stage width < 768 px **and** viewport height ≥ 500 px                      | Bottom panel over the map, three detents, draggable | Full bleed, `height: 100svh`                           |
| **Side, compact** | stage width 768–1099 px, **or** viewport height < 500 px (phone landscape) | Trailing column 360 px                              | `height: min(80svh, 760px)`; phone landscape: `100svh` |
| **Side, wide**    | stage width ≥ 1100 px                                                      | Leading column 400 px                               | `height: clamp(560px, 86svh, 920px)`                   |

#### Page structure

```
<main>
  .intro            (kicker, h1, dek: unchanged, normal text column)
  .gpxv-stage-wrap  (breaks out of the text column; see below)
    .gpxv-stage[data-state=empty|loading|loaded][data-layout=phone|side-compact|side-wide]
      .gpxv-drop                (empty and loading only)
      .gpxv-map                 (loaded only; MapLibre container)
      .gpxv-map-controls        (zoom in, zoom out, full screen)
      .gpxv-map-note            (no WebGL / tiles failed)
      .gpxv-panel               (loaded only)
  sections (how-to, numbers, privacy, FAQ, app): unchanged, normal text column
</main>
```

- **Empty state** at every width: the stage is just the drop card, inside the normal `.wrap` column (max 920 px), so the page looks like the rest of the site and the first load stays light.
- **Loaded:** `.gpxv-stage-wrap` breaks out of `.wrap`: on phones `width:100vw; margin-inline: calc(50% - 50vw)` (full bleed, no radius); from 768 px `width: min(1280px, 100vw - 40px)` centred the same way, with radius 28 and `--shadow-card` on the stage and `overflow:hidden`.
- On load the page scrolls so the stage's top meets the viewport's top (`scrollIntoView({block:'start'})`, instant under reduced motion). The site nav is not sticky, so nothing covers it.
- The rest of the page stays reachable: on phones the stage is one screen tall and the page scrolls past it with one finger, because MapLibre's `cooperativeGestures` needs two fingers to pan (as in v1). Keep that, and restyle its hint overlay ("Use two fingers to move the map") with `--scrim` and white `15px` text.

#### Phone: bottom panel

Port the app's detent logic to `src/scripts/gpx/panelDetents.ts` (pure, tested) and drive it from `ui/panel.ts`:

- **Heights** (`TripInfoPanelDetents.heights`): `available` = stage height minus 8 px top gap. **Collapsed** = measured grabber + header height, at least 44 px. **Half** = 50 % of available, never less than collapsed. **Full** = available.
- **Start:** the panel rises from 0 to **half** when the file is shown (300 ms, ease-out; instant under reduced motion).
- **Drag:** Pointer Events on the grabber strip and header (`touch-action:none` there). The panel follows the finger. On release, project the position by `velocity × 0.2 s` (`projectionSeconds`), clamp it, and settle to the nearest detent; on a tie, the one in the drag's direction (`settle`). Animate the settle 280 ms with `cubic-bezier(.2,.8,.2,1)`.
- **Content drag** (`contentDragMovesPanel`): at collapsed every drag moves the panel; at half and full the content scrolls, and a downward drag that starts with the content scrolled to its top moves the panel instead.
- **Content scrolling:** `overflow-y:auto` with `overscroll-behavior:contain` at half and full; `overflow:hidden` at collapsed (only the header shows).
- **Tap and keyboard:** the grabber is a `<button>` with `aria-label="Info panel"`, `aria-valuetext` "Collapsed" / "Half height" / "Full height" (the app's detent words). Click or Enter cycles collapsed → half → full → collapsed (`cycled`); ↑ raises one step and ↓ lowers one step (`raised`, `lowered`).
- **Chrome:** inset and radii interpolate between half and full (`TripInfoPanelChrome.values`). At full, a `--scrim` covers nothing (the map is hidden), the map controls hide (`showsMapControls`), and the header divider rule applies.
- **Map controls lift:** the controls sit 12 px above the panel's top edge, capped so they never leave the map (`mapControlsLift`).
- **Framing:** the route is framed above the panel (see _Framing_). Settling at full keeps the last framing (`framingDetent`). Settling at collapsed or half re-frames with an animation.
- Rotation to landscape switches to the side layout (container query + `resize`), keeping the panel's scroll position.

#### Side layouts (tablet, desktop, phone landscape)

- The panel is a column floating over the map: **side-wide** on the leading (left) side, 400 px wide; **side-compact** on the trailing (right) side, 360 px wide, so the map's controls move to the top-leading corner there. In both: 12 px from the stage's top, bottom and that side; radius 28; full height of the stage minus the insets; the content scrolls inside it (`overflow-y:auto`, `overscroll-behavior:contain`, thin scrollbar in `--line-strong`).
- No grabber and no detents. The header stays pinned at the top of the column; the divider shows once the content scrolls.
- Header actions show as two text buttons under the title instead of the More menu: **Open another file** (bordered pill, 44 px, `--line-strong` border, `--ink` text; hover border `--gold`) and **Close** (plain, `--ink-muted`).
- **Collapse button** (side-wide only): a 36 px round `--surface-raised` button at the header's trailing end with a sidebar glyph, `aria-expanded`. Collapsed, the panel shrinks to its header (title + kicker) as a floating card 400 px wide at the top; the map re-frames to the free space.
- The map fills the whole stage behind the panel; the framing keeps the route clear of the panel's column (see _Framing_).
- Phone landscape: the side-compact layout over a `100svh` stage, panel 320 px wide when the viewport is under 740 px wide, and `env(safe-area-inset-*)` added to the insets on the notch side.

#### Framing the route

Port `TrackMapEdgePadding` to `src/scripts/gpx/mapPadding.ts` (pure, tested) and pass the result to `fitBounds({ padding })` and `map.setPadding()`:

- **Phone** (`insets`): gutter 24 px; top = 24 (no Back button on the web, so `backRowHeight` is 0); bottom = the panel's covered height + 24, capped so at least 32 px of map remains; sides 24, shrunk on very narrow maps so at least 32 px remain.
- **Side layouts** (`splitInsets`): top, bottom and the far side 24 px; the panel side = panel width + its 12 px inset + 24 px; the controls side adds the 72 px controls column. When an axis would keep less than 32 px of map, shrink its larger inset first.
- `maxZoom: 16`; one point only: centre on it at zoom 14. Animated 800 ms, instant under reduced motion.
- A track that crosses the 180° meridian: compute bounds on longitudes shifted to `[0, 360)` when that span is smaller, and pass `[west, east]` with `east > 180` so `fitBounds` takes the short way (v1 doesn't: fix it in `worker.ts`, tested).

#### Close file

Close returns the stage to the empty state, removes the map instance (`map.remove()`) only if memory matters (keep it for the next file otherwise; v1 keeps it), clears `current`, and moves focus to the **Choose a GPX file** button. Opening another file keeps the layout and swaps the data in place, with the panel back at half on phones.

### Loading and states

- `data-state="empty"` → the drop card. `loading` → the drop card with the button replaced by a status line: a 16 px spinner in `--gold` (static ring under reduced motion), "Reading <file name>…", and for files over 2 MB a progress bar under it (4 px, `--surface-sunken` track, `--gold` fill, radius 2), fed by worker messages `{ type:'progress', fraction }` at least every 250 ms. `loaded` → the map stage.
- The stage switches to `loaded` and the panel shows **as soon as the worker answers**, before the map is ready; the map area shows `--surface-sunken` with a centred "Loading map…" caption until the first `idle`, then the route draws and frames.
- Errors (v1's messages, kept word for word) show in the drop card while `empty`; when a file is already showing, the new file's error shows as a toast at the stage's top centre (`--surface-raised`, radius 999, `--coral-ink` text, `role="alert"`, auto-hides after 6 s, a close button), and the old file stays.
- Drop anywhere on the stage works in every state (v1 behaviour), with a full-stage drop overlay while dragging: `--scrim` with a centred `--gold` dashed card "Drop to open".

### Edge cases (from the spec, plus layout cases)

| Case                            | What shows                                                                                                                                                                                                                                                                                            |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Not GPX / broken XML            | "This doesn't look like a GPX file. Other formats aren't supported yet." / "This GPX file couldn't be read. It may be damaged or cut short." Drop area stays ready.                                                                                                                                   |
| No track, route or waypoints    | "This GPX file has no track, route or waypoints to show."                                                                                                                                                                                                                                             |
| Over 100 MB                     | "This file is larger than 100 MB, which is more than the viewer can open." (checked before reading)                                                                                                                                                                                                   |
| No times                        | Time tiles show `—` + "No time data"; no Started/Finished rows; no speed chart; Speed mode disabled with its hint.                                                                                                                                                                                    |
| No elevation                    | No elevation group, no elevation chart, Elevation mode disabled with its hint.                                                                                                                                                                                                                        |
| Neither times nor elevation     | No charts section at all; Route colouring shows Solid only with both hints.                                                                                                                                                                                                                           |
| Waypoints only                  | Map frames the waypoints; no markers, no charts, stat card shows Distance `—`; Tracks section hidden; panel opens at half with Waypoints first.                                                                                                                                                       |
| One point                       | Start ring only, centred at zoom 14.                                                                                                                                                                                                                                                                  |
| Crossing the date line          | Frames the short way (see _Framing_); lines split at the meridian draw unbroken (MapLibre handles longitudes beyond ±180 when consecutive points are unwrapped: unwrap them in the worker).                                                                                                           |
| No WebGL                        | No map; the note "This browser can't draw the map, but the stats and charts are from your file." fills the map area; on phones the panel opens at **full**; on side layouts the panel column widens to the whole stage (max 720 px, centred). Charts, stats and lists work; the scrub dot is skipped. |
| Tiles fail                      | The route still draws on a `--surface-sunken` background; the note "The map tiles couldn't load right now. Your track is drawn without the background." shows as a dismissible pill at the map's top.                                                                                                 |
| Very long title or names        | Wrap (`overflow-wrap:anywhere`); title clamped to 2 lines only at collapsed.                                                                                                                                                                                                                          |
| 200 % browser zoom / large text | Panel content scrolls; nothing clipped; segmented controls wrap to two lines rather than truncate.                                                                                                                                                                                                    |

### Accessibility

Everything in the spec's accessibility list stays, and:

- The stage is a `<section aria-label="GPX viewer">`; the map is `role="region"` with the summary label from v1 (`Map of <name>, 42.3 km in all`), updated on unit change.
- Order for keyboard and screen readers: header (title, actions) → units → stat card → wall-clock rows → charts → route colouring → tracks → waypoints → privacy note → map controls → map. The panel comes **before** the map in the DOM; CSS positions it.
- Opening a file moves focus to the panel's title (`tabindex=-1`), which is announced with the summary in a polite live region: "Opened <name>: 42.3 km, climbs 1,240 m."
- Charts: `role="slider"` as above; each chart also has a visually hidden one-line summary: "Climbs 1,240 m, highest point 4,215 m" / "Average speed 18.4 km/h, top speed 52.1 km/h" (the app's `SpeedChartAccessibilityText`).
- Route colouring and units are radio groups with visible labels; disabled options are `disabled` with their hint linked by `aria-describedby`.
- Colour is never the only signal: speed bands have words in the legend, lines have names, routes are dashed.
- Contrast: every text/fill pair in `TripInfoPanelStyle.textPairs` holds WCAG AA in both themes with the site's tokens. The Playwright axe check (below) must pass with zero violations at all three layouts in both themes.
- `prefers-reduced-motion`: no panel animation, no fly-to or fit animation, no spinner rotation, no smooth scroll.
- Touch targets ≥ 44 px everywhere, including segmented segments, rows, popup close, map controls, grabber strip.

### Performance

The spec's targets stand (under 1 s on the map for < 2 MB, under 3 s for 2–20 MB, works for 20–100 MB on a phone). In addition:

- The page before a file is opened must not load MapLibre, its CSS, the chart code or the panel code: the empty state ships the drop card markup, its CSS and a small loader script only. Everything else comes through dynamic `import()` on the first file (or on pointer-enter/focus of the drop card, as v1 warms MapLibre).
- Lighthouse mobile on `/gpx-viewer/` before a file: Performance ≥ 95, Accessibility 100, no regression from v1.
- Panel drags run at 60 fps on an iPhone 12-class phone: animate `transform: translateY()` (not `height`) during the drag, set the real height only when it settles, and don't re-fit the map during the drag. Map padding updates are throttled to one per animation frame.
- Speed colouring: the gradient expression for a track has at most ~1,000 stops; merge neighbouring points in the same band into one stop pair (`step` expression on `line-progress`). Elevation: `interpolate` with at most 256 stops sampled evenly by distance.
- `ResizeObserver` on the stage drives layout changes; no `resize` polling.

### What to keep, change and add

**Keep as is** (logic and tests):

- `src/scripts/gpx/parse.ts` — GPX reading, title from file name.
- `src/scripts/gpx/stats.ts` — the app's import formulas. Its numbers must not change.
- `src/scripts/gpx/simplify.ts` — Douglas-Peucker.
- `src/pages/gpx-viewer.astro` SEO copy, title, description, JSON-LD, FAQ, related links (edit only the "How to view a GPX file" steps to describe the panel and the Map overlay, and add one row "Map overlay" to "What the numbers mean": Speed colours by the app's bands for the chosen speed scale; Elevation from the lowest to the highest point).
- v1's file input rules: a real `<button>` opening a hidden `<input type="file">`, `accept=".gpx,application/gpx+xml"` removed on iOS (Safari greys out `.gpx` files otherwise), the contents checked instead; the input reset after each pick so the same file can be opened twice.
- `src/site.ts` nav, footer and menu entries; the privacy paragraph (add `id="map-tiles"`); the links from the import post and the Strava page.

**Change** `src/scripts/gpx/worker.ts`:

- Return per-line **vertex arrays** for the simplified lines as typed arrays (transferred, not copied): `lon`, `lat` (`Float64Array`, longitudes unwrapped across ±180), `progress` (`Float32Array`, 0–1 along the line by distance), `speed` (`Float32Array`, m/s, 15 s smoothed, `NaN` without times), `ele` (`Float32Array`, `NaN` without elevation).
- Return **chart samples** for the whole file: `distance`, `ele`, `speed` (15 s centred moving average over time, as `SpeedChartPolicy`), `time` (`Float64Array`, ms), `lon`, `lat`, each thinned to ≤ 600 with the min-max rule (separately per chart: elevation by `ele`, speed by `speed`).
- Return `bounds` that take the short way across the date line, and `elevationRange: [min, max] | null`, `averageMovingSpeed` (= stats average), and the `guessScale` result.
- Post `{ type:'progress', fraction }` while reading big files (read with `file.stream()` and a `TextDecoderStream`, counting bytes).
- Keep the `readGpx(text, filename)` export pure for tests.

**Add** pure modules (tested with Vitest, Tier 1):

| File                                | Contents                                                                                                                        | Port of                                                             |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| `src/scripts/gpx/speedBands.ts`     | `SpeedScale` type, `THRESHOLDS`, `band(scale, kmh)`, `bandToken(band)`, `guessScale(avgKmh, maxEle)`                            | `TrackSpeedBand.swift`                                              |
| `src/scripts/gpx/elevationColor.ts` | `mix(low, high, t)`, `normalized(values)`                                                                                       | `TrackElevationColoring.swift`                                      |
| `src/scripts/gpx/smoothing.ts`      | 15 s centred moving average over time; segment-aware                                                                            | `SpeedChartPolicy.smoothedSpeeds`                                   |
| `src/scripts/gpx/downsample.ts`     | min-max thinning to a budget                                                                                                    | `ChartDownsampling.minMax`                                          |
| `src/scripts/gpx/axis.ts`           | nice ticks, domain padding, label formatting per unit                                                                           | `ElevationChartAxis`, `ProfileAxisScaling`                          |
| `src/scripts/gpx/speedRuns.ts`      | split samples into band runs sharing boundary samples                                                                           | `TrackProfileChartStyle.speedRuns`                                  |
| `src/scripts/gpx/gradientStops.ts`  | MapLibre `step` / `interpolate` expressions from progress + colours, capped stop counts                                         | —                                                                   |
| `src/scripts/gpx/panelDetents.ts`   | `heights`, `settle`, `raised`, `lowered`, `cycled`, `chromeValues`, `contentDragMovesPanel`, `mapControlsLift`, `framingDetent` | `TripInfoPanelDetent(s)`, `TripInfoPanelChrome`                     |
| `src/scripts/gpx/mapPadding.ts`     | `phoneInsets`, `sideInsets`                                                                                                     | `TrackMapEdgePadding`                                               |
| `src/scripts/gpx/layout.ts`         | `layoutFor(width, viewportHeight)` → `phone` / `side-compact` / `side-wide`                                                     | `TripDetailSplitChrome.resolve`                                     |
| `src/scripts/gpx/format.ts`         | units, distance, height, speed, duration, date, UTC offset (moved out of the component)                                         | —                                                                   |
| `src/scripts/gpx/markers.ts`        | `pins(points)` start/finish rule with the 10 m merge; trail-mark SVG paths                                                      | `TrackRouteMarkers`, `TrailMarkGeometry`                            |
| `src/scripts/gpx/statTiles.ts`      | groups, two-column rows with fillers, tile content (value/unit/none/timeless)                                                   | `TripInfoStatLayout`, `TripInfoStatTileGrid`, `TripInfoStatContent` |

**Add** UI (Tier 3, covered by Playwright, not unit tests):

- `src/components/gpx/GpxViewer.astro` — the stage shell, state attributes, the loader script. Replaces `src/components/GpxViewer.astro` (delete the old file; update the import in the page).
- `src/components/gpx/GpxDropZone.astro` — the empty-state card and its trail-mark SVG.
- `src/components/gpx/GpxInfoPanel.astro` — panel frame, grabber, header, content slots, privacy note.
- `src/components/gpx/GpxSegmented.astro` — the segmented control (used for units and Map overlay), props `name`, `legend`, `options`.
- `src/components/gpx/GpxStatCard.astro`, `GpxProfileCharts.astro`, `GpxRouteColoring.astro`, `GpxLineList.astro` — static markup and CSS shells that the client fills.
- `src/scripts/gpx/ui/state.ts` (current file, units, mode, scale, selection; a tiny event emitter), `ui/palette.ts`, `ui/map.ts` (MapLibre setup, sources, layers, repaint, framing, markers, popups, controls), `ui/panel.ts` (detents, drag, keyboard, header actions), `ui/charts.ts` (SVG drawing, scrub, callouts), `ui/lists.ts` (track and waypoint rows), `ui/render.ts` (stats, kicker, title, ARIA summaries).
- CSS lives in each component's `<style is:global>` block with a `gpxv-` prefix, like v1 and the rest of the site; shared token additions go in `tokens.css`.

One file per concern; no file over ~400 lines. No new npm packages beyond the ones the spec and the tooling branch already add (`maplibre-gl`, and the dev tools).

### MapLibre details

- Sources: `gpxv-lines` (GeoJSON, `lineMetrics: true`, one feature per line with `color`, `kind`, `index`), `gpxv-wpts`, `gpxv-cursor`. Markers for start/finish are `maplibregl.Marker`s with the SVG elements.
- Layers, bottom to top: `gpxv-casing` (all lines), `gpxv-routes` (dashed), `gpxv-tracks` (solid tracks; `line-color` in Solid mode, `line-gradient` in Speed/Elevation, one layer per track when gradients differ: `line-gradient` can't be data-driven, so add `gpxv-track-<i>` layers with a filter on `index`), `gpxv-wpts`, `gpxv-cursor`.
- Keep v1's worker URL fix (`setWorkerUrl` with `maplibre-gl-worker.mjs?url`), lazy `import()`, WebGL check, style error handling and `cooperativeGestures`.
- Theme change: `setStyle(url, { diff:false })`, then on `style.load` re-add images, sources and layers from `state`, and recolour markers (they read CSS variables, so only the SVG `fill`s that use `var()` update by themselves).

### Data

Nothing is stored: no `localStorage`, `sessionStorage`, IndexedDB, cookies or service worker. The chosen units and speed scale live in memory only. (The spec says nothing is saved between visits; that includes preferences.)

### Tests

Uses the site's tooling (`npm test` = Vitest over `tests/**/*.test.ts`, `npm run test:e2e` = Playwright against the built site, desktop 1280 × 800 and iPhone 15 projects, `@axe-core/playwright`, `npm run verify` runs everything). Do not add a second test stack or any new dependency.

**Unit (Vitest), one file per module under `tests/gpx/`:**

- `parse.test.ts`, `stats.test.ts` — v1 behaviour pinned with fixtures before any change (write these first, so the rework can't move a number).
- `speedBands.test.ts` — every threshold boundary for all four scales, 0 / NaN / negative → Stopped, `guessScale` cases.
- `elevationColor.test.ts` — ends, middle, clamping, flat file.
- `smoothing.test.ts`, `downsample.test.ts`, `speedRuns.test.ts`, `axis.test.ts`, `gradientStops.test.ts` (stop cap, merged band runs).
- `panelDetents.test.ts` — heights with tiny and huge stages, settle with flicks, ties, clamps, cycle/raise/lower, chrome interpolation, content-drag rule, controls lift cap.
- `mapPadding.test.ts`, `layout.test.ts` (every breakpoint edge: 767/768, 1099/1100, height 499/500), `format.test.ts` (each unit system), `markers.test.ts` (one point, loop within 10 m, normal), `statTiles.test.ts` (fillers, no time, no elevation).
- `worker.test.ts` — `readGpx` on fixtures: typed array lengths, progress monotonic 0→1, date-line bounds, unwrapped longitudes.

**Fixtures** in `tests/fixtures/gpx/`: `day-hike.gpx` (times + elevation), `no-times.gpx`, `no-elevation.gpx`, `multi-track-and-route.gpx` (3 tracks, 1 route, 5 waypoints), `waypoints-only.gpx`, `single-point.gpx`, `loop.gpx`, `date-line.gpx`, `flight.gpx`, `hostile-names.gpx` (HTML in names and descriptions), `broken.gpx`, `not-gpx.kml`. The 20 MB and 90 MB files are generated by `tests/fixtures/gpx/make-big.mjs` at test time, not committed.

**End to end (Playwright), `e2e/gpx-viewer.spec.ts`:** open each fixture through the file input in both projects; assert the layout (`data-layout`), panel detent on load, stat values, disabled overlay options and hints, error texts, hostile names rendered as text, axe at three viewports × two themes (`page.emulateMedia({ colorScheme })`), no storage writes, allowed request hosts only, and on mobile: drag the panel to full and to collapsed with `page.mouse`/touch events and check `aria-valuetext`. Visual screenshots of each layout in both themes are attached to the PR (not compared).

**Manual on devices** (noted in the PR): iPhone Safari (Files picker with `.gpx` from Mail, AirDrop and iCloud Drive; drag feel; landscape), iPad Safari, desktop Safari, Chrome and Firefox at 1280 and 1600 px.

### Definition of done

- All acceptance criteria met and checked; `npm run verify` green (format, lint, `astro check`, unit tests with the coverage gate, build, e2e).
- No change to any number `stats.ts` produced for the fixtures.
- Old `src/components/GpxViewer.astro` removed; no unused code from v1 left.
- `docs/GPX viewer for traceata.com feature spec.md` updated in the same PR: "Colour by speed" becomes the Map overlay (Solid / Speed / Elevation) with a speed chart, and the layout paragraph under _Mobile_ describes the panel.
- Screenshots of phone (collapsed, half, full), side-compact and side-wide, light and dark, in the PR description.
- This story's status set to **Completed** and `docs/WEB-index.md` updated in the same PR (skill `user-story-status`).

## Content and SEO

- URL: `/gpx-viewer/` (unchanged). Title: "Free GPX Viewer: See a GPX File on a Map, Private, No Upload | Traceata" (unchanged). Description: unchanged from v1. Structured data: `WebApplication` (price 0) and `FAQPage` from the page's FAQ, both unchanged.
- Copy edits on the page: rewrite the four "How to view a GPX file" steps for the new UI (the info panel, dragging it up on a phone, the Map overlay); add a "Map overlay" row to "What the numbers mean": Speed colours the track by the app's speed bands for the chosen speed scale; Elevation colours it from the lowest to the highest point.
- The page before a file is opened stays as light as v1 (Lighthouse criteria 43), so the page keeps its speed scores.
- Internal links (nav, menu, footer, import post, Strava page) and the sitemap are unchanged.

## Out of Scope

- Everything the spec lists as out of scope (planning, editing, other formats, saving, share links, photos, satellite, 3D, offline, heart rate etc., translations).
- Photos, notes, trip story, action tiles (Follow, Export, Edit, Delete), star and map layers from the app's trip detail.
- An activity picker beyond the four speed scales; activity colour tags.
- A map-style picker (only the theme decides Dark or Positron).
- Aligning the site-wide Paper tokens with the app's values.
- An app card or any nudge beyond what the spec already has.
