# Multi-day adventure on the website: design

Date: 2026-11-29. Feature source: app stories US-278 to US-285 and the app spec
`2026-11-27-multiday-adventure-design.md` (private repo).

## Intent

Multi-day adventure ships in the launch build. It is the one activity built to stay on for a
whole trip of days or weeks, and nothing else on the site says Traceata can do that. The site
should explain it well enough that a traveller planning a long trip understands what they get,
what it costs in battery, and what it asks for (Always location), and the page should be
findable by people searching for a low-battery way to track a long trip on iPhone.

## Goals

- A dedicated page, `multi-day-adventure.html`, in the trip story page's style.
- A card on the home page that leads to it, and a mention in "Record anything".
- The privacy policy covers location, motion and notifications, which it does not mention today.
- Battery figures on the page (owner decision, 2026-11-29).

## Non-goals

- No new build step, script, framework or backend. Plain HTML and inline CSS, like the other pages.
- No change to pricing copy: an adventure is one trip, like any other.
- No naming of competing apps.

## Anti-goals

- Promising precision. The page says plainly the line is rough and the mode is not for hikes.
- Promising more than the app does. Every claim maps to a shipped story (US-278 to US-285).

## Approaches

|       | Approach                                                            | Trade-off                                                                                        | Verdict                 |
| ----- | ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ----------------------- |
| A     | Home card, "Record anything" line and privacy section only          | Small, no screenshots needed, but a launch differentiator gets four sentences and no search page | Rejected                |
| **B** | **Own page + home card + "Record anything" line + privacy section** | Most work; needs better screenshots for the best result                                          | **Chosen by the owner** |
| C     | A larger section on the home page, no own page                      | The home page is already long, and it would not rank on its own                                  | Rejected                |

## The page: `multi-day-adventure.html`

Built by copying `trip-memories.html` (same tokens, nav, `.phones`, `.note`, `.cta`, footer,
Cloudflare beacon). Article layout, 720 px column.

**Head**

- Title: `Multi-day trip tracker for iPhone, on very little battery | Traceata`
- Description: `Leave Traceata on for a whole trip of days or weeks. It draws your route from town to
town, puts your photos along it and uses about 5% battery a day when you stay put. No account.`
- Canonical, Open Graph and Twitter tags as on the trip story page; `og:image` is the hero image.
- JSON-LD: none needed (it is a feature page, not an article). Builder may skip it.

**Sections, in order, with draft copy** (final wording is the builder's to polish, keeping the facts)

1. Kicker "Multi-day adventure". H1: **Leave it on for the whole trip.**
   Dek: For trips that last days or weeks. Start it on the first morning, finish it on the last
   evening, and Traceata keeps the route from town to town on very little battery.
   Hero: the town-to-town illustration (see Assets).
2. **How it saves battery.** It records your position roughly, to about 100 m, and keeps a point
   every few hundred metres to about 1 km. When you stay put, it stops looking for your location
   entirely and waits for you to move again. Everything else that costs power is off: no
   barometer, no Live Activity, no spoken splits, no screen kept awake.
   Two figures, as stat tiles: **about 5% a day** when you're mostly staying put; **about 2% an
   hour** on the move (around 15% on a full travel day). Wording: "built to use".
3. **What you get.** One trip for the whole journey: a line from town to town, your photos
   (from any camera app) placed where you took them, and the trip's length in days. On Record
   the pill reads "Day 4 · 612 km". Screenshot: trip card ("3 days, 4 hours · 412.3 km").
4. **It keeps you posted.** An evening reminder at 8 pm: "Day 3 of your adventure. Traceata is
   still recording. 412.0 km so far." After 3 days in one place: "Still travelling?", with a
   Finish trip button. An alert if tracking stops. At most one a day, all from your iPhone itself.
   Notifications are asked for once, at the first adventure, and are optional.
5. **What it needs.** Location set to **Always**, because it records for days with the phone in
   your pocket. Motion & Fitness, so it can tell when you're standing still. Screenshot: the
   "Always Location Needed" alert. `.note`: your location and motion data stay on this iPhone.
6. **What it isn't.** The line is rough on purpose: it won't follow every street or trail, and a
   flight is a straight line. For a hike or a ride you want in detail, pause the adventure and
   record that one with its own activity.
7. **CTA** (`.cta`): "Free, like every trip": an adventure counts as one of your 5 free trips,
   however many weeks it runs. Button to `index.html#status`. Fine print as on the trip story page.

## Home page (`index.html`)

- New card in "What it does", placed right after "Record anything", with a globe tile icon
  (inline SVG in the `.tile` style):
  **Multi-day adventure.** For trips that last days or weeks. Start it on the first morning and
  finish it on the last. Traceata draws a rough line from town to town, rests while you stay put
  and puts your photos along the way, on about 5% battery a day.
  Link: "How the multi-day adventure works →" to the new page.
- "Record anything": add "…and the whole two-week trip, with the Multi-day adventure." with a link.
- Nav and footer: add "Adventure" before "Trip story" (on the new page too; the trip story page
  gets it in its nav and footer). Check it fits on a 320 px wide screen.

## Privacy policy (`privacy.html`)

New section **Location, motion and notifications**, placed after "What stays on your iPhone":

- Location is used to record your trips, and only while a trip is recording. Coordinates stay on
  the iPhone and are never sent to us or anyone else.
- Always access keeps a recording going in the background; a Multi-day adventure requires it.
- Motion & Fitness data is used on the device to notice when you are standing still (so an
  adventure can stop using location) and to read the barometer for altitude.
- Notifications are local, scheduled by the app on your iPhone; there is no push server.
  Effective date becomes the publish date.

## Assets

The supplied screenshots (US-278/279/282) are simulator test captures. Usable now:
`US-278-always-needed.png` and `US-282-card.png` cropped to its top card. The rest show a
2-point straight line, `0.0 km`, test data or a resumed-recording banner.

My call: build now with those two plus an inline SVG hero illustration in the home page art's
style (contour lines, a gold route joining 4 or 5 town dots, a start ring and the coral flag).
Images go in `images/adventure/` as JPG at the size used for the story images (591 px wide),
with `?v=` cache-busting, `width`/`height`, `alt`, `loading="lazy"` below the fold.

When the owner stages a realistic adventure (4 to 6 days through several towns, geotagged
photos), these slots get real screenshots: trip page with photos (section 3, and replaces the
illustration as `og:image`), Record with "Day N · distance" (section 3), a clean picker
(section 5), and the evening notification (section 4). The page reads complete without them.

## Left to the builder

- Final copy polish within the facts above; British "travelling" as the app uses it.
- Stat tile styling, reusing the home page `.chip` look or a simple two-up grid.
- Verify in both themes and at 320, 390 and desktop widths.
