# GPX viewer for traceata.com: feature spec

Dec 17, 2026 · @Alex

A free GPX viewer at traceata.com/gpx-viewer/ lets anyone open a GPX file and see it on a map with its stats, and the file never leaves their device. It runs entirely in the browser on the existing static Astro site, with no server, account or API key.

## Goals and who it’s for

**Goals**

1. Give people a fast, private way to look at a GPX file: map, distance, time, elevation, speed, waypoints.
2. Bring search traffic for “GPX viewer” style queries to traceata.com.
3. Show what Traceata does with tracks, and point people to the app without getting in their way.
4. Cost nothing to run.

**Who it’s for**

- Riders, hikers, sailors and pilots who got a GPX from a friend, a club, a watch or a planning site and want to check it before a trip.
- People leaving Strava, Relive or similar apps with a folder of exported GPX files.
- Traceata users checking a file before importing it, or an export they made.

Success looks like: a file is on the map within a second or two for a normal track, it works on an iPhone, and the page ranks for its main query within a few months.

## How it fits Traceata

The viewer carries Traceata’s privacy promise onto the website: the file is read in the browser and is never uploaded, stored or sent anywhere.

**What stays on the device:** the GPX file, every point in it, the stats and the elevation profile. Nothing is saved between visits, so closing the tab clears it.

**What does leave the device:** the map background. To draw the streets and terrain, the browser asks the tile server (OpenFreeMap, carried by Cloudflare) for map squares around the track. Those requests reveal the visitor’s IP address and roughly which area they are looking at, though not the track. The page should say this plainly in one line, and the [privacy page](https://traceata.com/privacy/) needs a short paragraph next to its Cloudflare Web Analytics one. No other new third party is added.

**Nudge toward the app, without pushing:**

- No app card and no limits for now: anyone can open as many files as they like.
- The route is drawn the way the app draws it (gold line, cream start, coral end) so the page looks like Traceata.
- No pop-ups, no email capture and no feature locked behind the app. The viewer is complete on its own.
- The site already shows Apple’s Smart App Banner on iPhone, and the page links to the app in its text below the viewer.

## User flows

The main flow is three steps: open the page, add a file, read the map and stats.

**Main flow**

1. The page opens on a short headline and a large drop area (“Drop a GPX file here, or choose one”). The map is not loaded yet.
2. The visitor drops a `.gpx` file or picks one with the file chooser.
3. The file is read in the browser. A short progress line shows for big files.
4. The map loads, fits the view to the file, and draws its tracks and routes. Start and end markers and waypoints appear.
5. Under the map: the stats panel and an elevation profile. Hovering or dragging along the profile moves a dot on the map.
6. Opening another file replaces the one on screen. Nothing is stored, between files or between visits.

**Several tracks in one file**

- Each track and route in the file gets its own colour and a row with its name and distance.
- The stats panel covers the whole file, counted the way the app counts a GPX it imports.
- Routes (`rte`) are drawn dashed, so planned routes look different from recorded tracks.
- Waypoints show as pins. Tapping one shows its name, description and elevation.

**Edge cases**

- Not a GPX, or broken XML: “This file isn’t a GPX file we can read” and the drop area stays ready.
- A GPX with no times: map, distance and elevation still show; time and speed show as “not in this file”.
- A GPX with no elevation: the elevation profile and gain are hidden.
- Track crossing the date line or a single point only: handled without breaking the map.
- The browser can’t run the map (no WebGL): stats, profile and track list still show, with one line saying the map can’t load in this browser.

## Track stats

Stats use the app’s own import formulas (from the roamable repo, dev branch), so a GPX shows the same distance, time, speed and climb on the website as it does once imported into Traceata. Like the app, the viewer joins every track, segment and route in the file into one line in file order.

| Stat                     | How it’s worked out (same as the app)                                                   | Needs in the file |
| ------------------------ | --------------------------------------------------------------------------------------- | ----------------- |
| Distance                 | Sum of great-circle (haversine) distances between points, Earth radius 6,371 km         | Positions         |
| Elapsed time             | Last point time minus first point time, only when every point has a time                | Times             |
| Moving time              | Same as elapsed time: the app has no pauses for an imported file                        | Times             |
| Average speed            | Distance divided by moving time                                                         | Times             |
| Max speed                | Fastest 5 to 10 second stretch, after dropping GPS jumps and bursts                     | Times             |
| Elevation gain and loss  | Point-to-point changes, ignoring any under 3 m; a point with no elevation counts as 0 m | Elevation         |
| Highest and lowest point | From the elevations in the file                                                         | Elevation         |
| Start and end            | Date and time of the first and last point                                               | Times             |
| Waypoints                | Count                                                                                   | Nothing extra     |

**Units:** metric or imperial, chosen from the browser’s region and switchable. Nautical miles and knots as a third option for sailors and pilots, with altitude in feet for pilots.

**Map overlay:** Solid, Speed or Elevation (WEB-001). Speed colours the route in five bands on a scale for walking, cycling or driving, and adds a speed chart; Elevation colours it from low to high. Options the file can't support are disabled with a reason.

## Library and tile choices

The viewer needs one new npm package, MapLibre GL JS, plus free OpenFreeMap tiles. Everything else is small code written for the site.

| Part              | Choice                                                                                                | Why                                                                                                                                                                                                                                                   |
| ----------------- | ----------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Map engine        | [MapLibre GL JS](https://maplibre.org/news/2026-09-02-maplibre-newsletter-august-2026/) 6.x, from npm | Open source (BSD-3), no key, smooth vector maps, tilt, works on iPhone Safari. Pin the exact version at install.                                                                                                                                      |
| Map tiles         | [OpenFreeMap](https://openfreemap.org) public tiles                                                   | Free, no key, no account, no cookies, no limit on map views, commercial use allowed. Styles include Positron, Bright, Liberty and Dark.                                                                                                               |
| GPX reading       | Small parser written for the site, run in a Web Worker                                                | Reads tracks, routes, waypoints, elevation and time. Browsers don’t offer their XML reader inside a worker, so a library like [togeojson](https://npmjs.com/package/@tmcw/togeojson) would have to run on the page itself and freeze it on big files. |
| Line thinning     | Douglas-Peucker simplification, about 40 lines of code                                                | Draws a 100,000-point track as a few thousand points with no visible difference.                                                                                                                                                                      |
| Elevation profile | Hand-drawn SVG, like the site’s existing route map component                                          | No chart library needed, matches the site’s look, light and dark themes for free.                                                                                                                                                                     |

**OpenFreeMap’s catches,** from its [terms](https://openfreemap.org/tos/) (read 2026-12-17):

- No uptime promise, and it can stop at any time. It is run by one person, funded by donations, with Cloudflare giving the bandwidth.
- Map data credit (“© OpenMapTiles, Data from OpenStreetMap”) must show. MapLibre adds it on its own.
- No satellite imagery, and the standard styles have no contour lines or hill shading. Hikers may miss those.

If OpenFreeMap ever goes away, the fallback is another free MapLibre style or a paid tile provider. Only the style address changes. Self-hosting the whole world on GitHub Pages isn’t possible, because a site there is limited to about 1 GB.

## How it fits the Astro site and GitHub Pages

The viewer is one new page and one component. The deploy workflow, sitemap and hosting stay as they are.

**New files**

- `src/pages/gpx-viewer.astro`: the page, using `Base.astro` like every other page, with its own title, description, share card and JSON-LD.
- `src/components/GpxViewer.astro`: the drop area, map, track list, stats and profile, with its client script.
- `src/scripts/gpx/`: the parser, stats, simplification and profile code in TypeScript, plus the Web Worker.

**Changed files**

- `src/site.ts`: add the `gpx-viewer` page id and list it in the top nav, the footer and the menu.
- `package.json`: add `maplibre-gl`.
- `src/pages/privacy.astro`: one paragraph on map tile requests.
- Link to the viewer from the import blog post and the Strava alternative page, which already talk about GPX.

**Loading**

- The page itself is plain HTML and CSS and loads as fast as the rest of the site.
- MapLibre and its CSS load only when the first file is added or the sample is tapped, through a dynamic `import()`. Astro and Vite split it into its own file on their own.
- The map style follows the site’s Night and Paper themes: OpenFreeMap’s Dark style for Night and Positron for Paper, with the track drawn in the site’s gold and coral.

**Hosting:** nothing changes. GitHub Pages serves the new page and script files like any other static files, and the existing deploy workflow builds them.

## Performance limits for big files

The viewer should take files up to 100 MB, the same limit the app’s import has, and stay responsive while it reads them.

| File size    | Typical source                     | Target                                                      |
| ------------ | ---------------------------------- | ----------------------------------------------------------- |
| Under 2 MB   | A day hike or ride                 | On the map in under 1 second                                |
| 2 to 20 MB   | A multi-day trip, 1-second logging | Under 3 seconds, progress line shown                        |
| 20 to 100 MB | Weeks of logging, merged exports   | Works, progress shown, may take 10 to 20 seconds on a phone |
| Over 100 MB  | Rare                               | Polite message: too big to open here, try splitting it      |

**How it stays fast**

- Reading happens in a Web Worker, so scrolling and buttons keep working while a big file loads.
- The worker keeps positions, times and elevation in compact number arrays, not one object per point.
- The map gets a simplified line, a few thousand points per track. Zooming in redraws a finer line for the area in view.
- The elevation profile samples at most about 1,000 points across its width.
- Each file is read once. Changing units or hiding a track doesn’t re-read anything.

These targets are estimates to check on a real iPhone during the build, not measured yet.

## Mobile and accessibility

Most visitors will be on an iPhone, so the viewer is designed for a phone first and must also work with a keyboard and screen reader.

**Mobile**

- The file chooser opens the iPhone’s Files app, so GPX files from Mail, AirDrop or iCloud Drive work. iOS Safari can grey out `.gpx` files when the chooser filters too strictly, so the filter needs testing on a real iPhone.
- On small screens the map is full width and about 60% of the screen tall, with stats and profile below it.
- One finger scrolls the page and two fingers move the map, so the map never traps the page scroll.
- Tap targets are at least 44 points, like the site’s existing route pins.

**Accessibility**

- The drop area is a real button with a hidden file input, so it works by keyboard and with VoiceOver.
- All stats are in text, as a definition list like the site’s other stat blocks, so screen readers read them without the map.
- The map gets a text label summing up the track (“Track from Cusco to Aguas Calientes, 42 km”).
- The elevation profile has a short text summary (“Climbs 1,240 m, highest point 4,215 m”) and works with the arrow keys.
- Track colours are chosen to be told apart by people with colour blindness, and each track row shows its name, not only its colour.
- Map fly-to animations are skipped when the visitor has reduced motion turned on.
- Text from inside a GPX file (names, descriptions) is shown as plain text only, never as HTML, so a crafted file can’t run code on the page.

## SEO value

A working tool is one of the few pages a small app site can rank with, because people search for it by name and link to it.

- **Target searches:** “GPX viewer”, “view GPX file online”, “open GPX file”, “GPX file viewer on iPhone”, “GPX map viewer”. Exact search volumes aren’t checked yet.
- **Page title:** “Free GPX Viewer: See a GPX File on a Map, Private, No Upload | Traceata”. The “no upload” angle is honest and most competing viewers can’t say it.
- **Content under the tool:** a short how-to, what each stat means, how to get a GPX out of Strava, Garmin and similar apps, and an FAQ using the site’s existing `faqJsonLd` helper.
- **Structured data:** `WebApplication` JSON-LD with price 0, next to the FAQ.
- **Internal links:** from the import blog post, the Strava, Relive and other alternative pages, and the activity pages. From the viewer, link to the import post and the app.
- **Fast first load:** the map library loads only after a file is added, so the page keeps the site’s good speed scores.
- **Sitemap and IndexNow:** both pick up the new page on their own through the existing setup.

## Out of scope

The first version views GPX files and nothing else.

- Trip planning and routing, which come later as their own feature.
- Editing, cutting or merging tracks, and exporting or converting files.
- KML, TCX and FIT files (see open questions).
- Saving tracks between visits, accounts, and share links. Without a server there is nowhere to keep a track for a link.
- Photos on the route, which stays the app’s reason to exist.
- Satellite imagery, 3D terrain, contour lines and offline maps.
- Heart rate, cadence and power from GPX extensions.
- Translations: the site is English only today.

## Decisions

Alex answered the open questions on 2026-12-16.

| Question                        | Decision                                                     |
| ------------------------------- | ------------------------------------------------------------ |
| Privacy wording about map tiles | OK as written, with a new paragraph on the privacy page      |
| File types                      | GPX only for now; KML, TCX and FIT later                     |
| Same numbers as the app         | Yes, use the app’s formulas                                  |
| Sample track                    | None: visitors open their own file                           |
| Address and placement           | traceata.com/gpx-viewer/, in the top nav and the footer menu |
| App card                        | None for now: unlimited viewing, nothing stored              |
| Who builds it                   | Claude, as a pull request on SunnyNatta/traceata-public      |

## Sources

- [OpenFreeMap](https://openfreemap.org) and its [terms of service](https://openfreemap.org/tos/), read 2026-12-17
- [MapLibre newsletter, August 2026](https://maplibre.org/news/2026-09-02-maplibre-newsletter-august-2026/) for the current GL JS version line
- [@tmcw/togeojson on npm](https://npmjs.com/package/@tmcw/togeojson)
- The site’s code at SunnyNatta/traceata-public, main branch, read 2026-12-17
