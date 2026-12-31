# WEB-021: Privacy policy says what leaves the iPhone

**Epic:** Privacy
**Priority:** Must Have
**Status:** Completed
**Depends on:** —

## Story

As a Traceata user reading the privacy policy
I want it to say exactly which data leaves my iPhone, to whom and when
So that I can trust the policy and decide which features to use

## Context

`/privacy/` (effective December 17, 2026) says twice that coordinates "are never sent to us, or to anyone else, by Traceata". **That is false.** Traceata has no servers and receives nothing, but the app does send locations to Apple and to OpenStreetMap's Overpass service. Several of these senders are already in version 1.0 (build 9, released 2026-12-13): trip and place naming, route building, place search, rerouting and stop signs. So **the page is wrong today**. Version 1.5.0 (trips from photos) adds more, and the page must be corrected **before 1.5.0 is submitted**. The app's App Store listing and in-app privacy sheet link to this page.

This story owns **the text of `/privacy/` and the few sentences elsewhere on the site that contradict it**. It changes no layout and adds no third party to the website itself.

### What the app really sends (checked in the app code, 2026-12-31)

| What leaves the iPhone                                                              | To                                       | When                                                                                                                                                                                                                                           | App source                                            |
| ----------------------------------------------------------------------------------- | ---------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| A coordinate, to get a place or country name                                        | Apple (geocoder)                         | Automatically naming trips, **including imported and Apple Health trips** (also at app launch for trips without a route name); trip story, Journal, PDFs and journey books, postcards, journey suggestions and titles, plan names              | `CoreLocationTripLocalityResolver`, `TripRouteNaming` |
| Coordinates of photos' trips and places                                             | Apple (geocoder)                         | Naming a found trip and its places (**1.5.0**, US-457 to US-461)                                                                                                                                                                               | `FoundTripPageModel`                                  |
| A plan's or route's points                                                          | Apple Maps                               | Building a road, walking or cycling route. Straight-line routing sends nothing                                                                                                                                                                 | `MapKitRouteProvider`                                 |
| Current position and a point on the route                                           | Apple Maps                               | Leaving a followed route, when a new way back is made                                                                                                                                                                                          | `MapKitRouteProvider`                                 |
| Typed search text and the visible map region                                        | Apple Maps                               | Searching for a place to add                                                                                                                                                                                                                   | `MapKitPlaceSearch`                                   |
| The map area being viewed                                                           | Apple Maps                               | Showing any map, drawing map images for videos, share images and PDFs, Look Around and 3D views                                                                                                                                                | MapKit                                                |
| The squares of about 2 km that a route crosses, plus the IP address and app version | OpenStreetMap data via `overpass-api.de` | Following a road or cycling route, to show stop signs. Not walking, water, snow or air. Squares are cached on the iPhone for 30 days. No position, route line, cookies or trip data is sent, but the squares show roughly where the route runs | `OverpassStopSignClient`, `StopSignTile`              |

Also true and missing from the page: dictation uses **on-device** speech recognition only; the diagnostics file leaves only if the user sends it; purchases are handled by Apple; a photo or video kept in iCloud Photos may be downloaded from the user's own iCloud to be shown.

## Acceptance Criteria

1. Neither sentence **"never sent to us, or to anyone else, by Traceata"** appears on `/privacy/`, and no other sentence on the page says or implies that coordinates never leave the iPhone.
2. The **effective date** is the date this change is published.
3. Given the summary box, when the page is read, then it says: "Traceata is a private trip journal that keeps your trips on your device. We have no servers and receive nothing. Some features need Apple Maps or OpenStreetMap, and this page says exactly what they are sent."
4. In "Location, motion and notifications", the last sentence of **Location** is replaced by: "Your trips are stored only on your iPhone and are never sent to us. Some features send locations to Apple or to OpenStreetMap: see <a href="#what-leaves">What leaves your iPhone</a>."
5. A new section `<h2 id="what-leaves">What leaves your iPhone</h2>` follows "Location, motion and notifications", opening with: "Traceata has no servers, so none of this comes to us. These requests go straight from your iPhone to the service named, which also sees your IP address, as any server does." It has these five entries, with this copy:
   - **Place names.** "To name your trips and the places on them, including trips you import from files or Apple Health, Traceata sends a coordinate to Apple. This happens for trip titles, the trip story and Journal, PDFs, journeys, postcards and plans."
   - **Trips from your photos.** "From version 1.5.0, Traceata can find past trips from when and where your photos were taken. The search runs on your iPhone. To name a trip it found and its places, it sends their coordinates to Apple. Your photos are not sent."
   - **Planning, search and rerouting.** "Building a route sends its points to Apple Maps. Searching for a place sends your search words and the map area. If you leave a route you are following and a new way back is made, your position and a point on the route are sent too."
   - **Stop signs.** "When you follow a road or cycling route, Traceata asks OpenStreetMap, through overpass-api.de, for the stop signs in the map squares (about 2 km) that the route crosses. It does not send your position, your route or your trips, but the squares show roughly where the route runs. The service also sees the app's version. The squares are kept on your iPhone for 30 days."
   - **Maps.** "Showing a map, or drawing one into a video, picture or PDF, loads map images from Apple Maps, so Apple sees the area."
6. The Apple entries link to Apple's privacy policy (`https://www.apple.com/legal/privacy/`). The stop-sign entry links to the OpenStreetMap Foundation privacy policy (`https://osmfoundation.org/wiki/Privacy_Policy`) and names OpenStreetMap contributors. **MVP:** also name overpass-api.de as the operator of the request, as in the copy above.
7. The **Maps** section reads: "Map imagery is loaded from Apple Maps and is subject to Apple's Privacy Policy. Traceata does not upload your recorded tracks." (keep the existing link).
8. **Photos** (both places that mention them) says photos are read on the device and never uploaded by Traceata, **and** that with the user's permission the app searches the library for past trips (not only "a trip's time window"), writes the captions the user types to those photos, and may download an item from the user's iCloud Photos to show it.
9. **Apple Health:** "Your Health data is not sent to us or to anyone else" is replaced by: "Your Health data is never sent to us, sold or used for advertising. Like any trip, a trip saved from a workout may have a coordinate sent to Apple to name it." The statements that Traceata never writes to Apple Health and has no servers stay.
10. A short section **Dictation, diagnostics and purchases** says: "Dictating a note uses speech recognition on your iPhone. A diagnostics file, with no locations or trip content, leaves your iPhone only if you send it. Purchases are handled by Apple; we receive no payment details."
11. The sections "We collect nothing", "This website", "Children", "Sharing", "Changes" and "Contact" keep their meaning. "We collect nothing" stays true: nothing above is received by Traceata.
12. Elsewhere on the site, these sentences are corrected so none contradicts the policy (claims that there is no account, no Traceata server and no upload of trips stay):
    - `multi-day-adventure.md`: "It doesn't send anything anywhere: there's no account and no Traceata server." → "There's no account and no Traceata server, so your recording is never sent to us."
    - `import-gpx-fit-apple-health.md`: "It isn't sent to us or to anyone else" → "It is never sent to us"
    - `trip-video.astro`: the FAQ's "Nothing leaves your phone unless you share it." → "Your trip isn't uploaded unless you share it. Map images come from Apple Maps." and the intro's "from trips that never leave it" → "with nothing to upload".
13. A search of `src/` for "anywhere", "never leave", "leaves your", "to anyone" finds no other statement about **the app** that AC 5's table makes false. Statements about the website's browser tools are out of scope.
14. The page reads correctly at **375 px and 1280 px**, in **Night and Paper**, with no horizontal scroll. The new links are reachable by keyboard with visible focus. The axe check passes.
15. A Playwright check asserts: AC 1's phrase is absent; `#what-leaves` exists with the words "Apple", "OpenStreetMap" and "overpass-api.de"; the effective date is a valid date no earlier than the publish date.

## Technical Notes

- Copy lives in `src/pages/privacy.astro`; reuse its existing `h2` and `p` styles. No new component, script or dependency.
- The five entries can be an unordered list with a bold lead. If list styles are missing, add them in the page's own `<style>`.
- New `e2e/privacy.spec.ts`; `npm run verify` green.
- Also update the `description` meta only if it stops being true ("Traceata collects nothing" remains true).
- `site-map.md` needs no change (no page added or moved).
- Before writing, recheck the table against the app repo if the app has changed since 2026-12-31.

## Content and SEO

- URL: `/privacy/` (unchanged; `https://traceata.com/privacy` keeps redirecting to it, which the app links to). Title and `h1` unchanged. Description unchanged. No new structured data. Internal link added: `#what-leaves` from the Location paragraph.

## Out of Scope

- **App repo follow-ups (a US story there, not this one):** the location permission strings say location "is not sent to Traceata or any server"; the Health permission string says data "never leaves your device"; the in-app privacy row for stop signs says the route is never sent without saying the squares show roughly where it runs. These should be aligned with this policy.
- **Third-party map layers and Maps+:** in the app's code but hidden (`MapLayerCatalog.showsThirdPartySources = false`). Turning them on needs a new privacy entry naming each map server **before** that release.
- **App Store privacy label** ("Data Not Collected"): owned by the app's listing doc, unchanged.
- Legal review, translations of the policy, and the South Korea location law check (owner).
- Changes to Cloudflare Web Analytics or the browser tools' wording.
