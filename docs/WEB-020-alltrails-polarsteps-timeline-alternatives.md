# WEB-020: Alternative pages for AllTrails, Polarsteps and Google Maps Timeline

**Epic:** Pages
**Priority:** Must Have
**Status:** In Progress
**Depends on:** —

## Story

As someone looking for a private replacement for AllTrails, Polarsteps or Google Maps Timeline,
I want an honest page that compares my app with Traceata and says what I can bring over,
So that I can decide whether to switch before I install anything.

## Context

The site has alternative pages for Strava, Relive, REVER and Scenic on `AlternativePage`. This is step 3 of the website traffic plan the owner approved on 2026-12-30.

This story owns **three new pages and the links to them**. The template stays as it is, apart from one optional prop: Polarsteps history can't be imported directly, so "Bring your Polarsteps history with you" would promise too much.

Product law: claims about the other app come from its own pages, listed and dated on the page. Claims about Traceata match the shipped app and what the site already says.

## Acceptance Criteria

1. `/alltrails-alternative/`, `/polarsteps-alternative/` and `/google-maps-timeline-alternative/` exist on `AlternativePage`, each with a side-by-side table, what the other app does better, how to move, FAQ and sources read in December 2026.
2. The AllTrails page says **your own activities export free from the AllTrails website**, and that exporting verified trails and custom routes, or exporting in the mobile app, needs Plus or Peak.
3. The Polarsteps page says the data download is **photos and JSON, not GPX**, that Traceata doesn't open it, and what still works. Its section heading makes no promise of a direct move.
4. The Timeline page says Timeline **records on its own and Traceata doesn't**: you press Record. It gives Google's iPhone export steps and links the Location History viewer to save a trip as GPX.
5. No page claims that Traceata has a trail database, a community, live following, printed books, all-day automatic tracking or an Android app.
6. The pages are in `PAGES`, `MENU` ("Switching apps") and the sitemap, and each has one link in from a related page: Hiking, Road trips and the Location History viewer.
7. Existing alternative pages render the same as before.
8. Each page has one `h1`, a unique title and description, valid FAQ structured data, no axe violations and no sideways scroll at 375 px and 1280 px, in Night and Paper.

## Technical Notes

- Reuses `AlternativePage`, `AppStoreBadge`, `Faq`. Extends `AlternativePage` with optional `moveHeading`; the default keeps today's text.
- Layout and copy only: no new Tier 1 logic. `tests/site.test.ts` and the Playwright page suite read `PAGES`, so they cover the new pages.
- WEB-019 is on its own branch and gives every id ending in `-alternative` the `site-switch` campaign, so these pages need nothing extra.

## Content and SEO

New URLs as in AC 1. Structured data: `FAQPage` from the template. No redirects. No new third party.

## Out of Scope

- A Polarsteps JSON to GPX converter.
- Reading Timeline exports in the app.
- Translations (step 5 of the plan).
