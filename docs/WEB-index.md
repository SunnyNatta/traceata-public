# traceata.com stories — index

Site stories use **WEB-NNN** IDs (the app's stories are US-NNN in the private app repo). One story per file: `docs/WEB-NNN-kebab-title.md`. Shipped stories move to `docs/archive/stories/`; this index lists only stories that are not Completed.

Statuses: **New / In Progress / Completed / Archived / Postponed** (skill `user-story-status`). Authoring rules: skill `user-story-creation`.

**The highest ID used so far is WEB-021.** The next story is WEB-022.

## Current

[WEB-019](WEB-019-app-store-links-show-the-page-type.md), **In Progress**.

## Catalog

| ID                                                       | Title                                                  | Epic           | Priority  | Status      | Depends on |
| -------------------------------------------------------- | ------------------------------------------------------ | -------------- | --------- | ----------- | ---------- |
| [WEB-019](WEB-019-app-store-links-show-the-page-type.md) | App Store links show which kind of page they came from | Infrastructure | Must Have | In Progress | —          |

## Waves

Must Have stories ship in wave order before Should Have polish. Add a wave when the next batch of stories is written.

- **Wave 1:** WEB-001.
- **Wave 2 (free tools, Must Have):** WEB-002 → WEB-003 → WEB-004 → WEB-005 → WEB-006 → WEB-007. WEB-002 builds the tool page template; WEB-003 turns the GPX viewer into the GPX workspace (tool modes, Undo, Download, landing pages) that WEB-004, 005, 008, 009 and 010 plug into; WEB-005 adds the ZIP writer; WEB-006 the JPEG/EXIF kit and the small preview map for tools outside the workspace.
- **Wave 3 (free tools, Should Have):** the workspace modes WEB-008, WEB-009, WEB-010, then WEB-011, then the calculators WEB-012 → WEB-013 → WEB-014 → WEB-015 (WEB-012 builds the calculator kit the others reuse).
- **Wave 4:** WEB-016 (geotag photo files from the track), scheduled by the owner on 2026-12-19.
- **Wave 5:** WEB-017 (GPX to video: the workspace's Video mode and `/gpx-to-video/`), from the design the owner approved on 2026-12-19.
- **Wave 6:** WEB-018 (travel poster: bolder routes, a clearer map and regions), from the plan the owner approved on 2026-12-19. Shipped.
- **Wave 7 (traffic, Must Have):** WEB-019, from the traffic plan the owner approved on 2026-12-30.
- **Wave 8 (traffic, Must Have):** WEB-020 (AllTrails, Polarsteps and Google Maps Timeline alternative pages), step 3 of the website plan the owner approved on 2026-12-30. Shipped.
- **Wave 9 (privacy, Must Have):** WEB-021, owner request on 2026-12-31. The live policy is wrong; ship it before app version 1.5.0 is submitted. Shipped.

## Postponed

None.

## Archived

None.
