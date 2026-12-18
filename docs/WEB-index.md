# traceata.com stories — index

Site stories use **WEB-NNN** IDs (the app's stories are US-NNN in the private app repo). One story per file: `docs/WEB-NNN-kebab-title.md`. Shipped stories move to `docs/archive/stories/`; this index lists only stories that are not Completed.

Statuses: **New / In Progress / Completed / Archived / Postponed** (skill `user-story-status`). Authoring rules: skill `user-story-creation`.

**The highest ID used so far is WEB-016.** The next story is WEB-017.

## Current

None. The next **New** Must Have in wave order becomes Current when an implementer starts it.

## Catalog

| ID                                                           | Title                                                                             | Epic  | Priority    | Status | Depends on                                  |
| ------------------------------------------------------------ | --------------------------------------------------------------------------------- | ----- | ----------- | ------ | ------------------------------------------- |
| [WEB-002](WEB-002-free-tools-page-and-tool-page-template.md) | Free tools page and tool page template                                            | Tools | Must Have   | New    | —                                           |
| [WEB-003](WEB-003-gpx-workspace-and-trim.md)                 | GPX workspace with tool modes, and Trim with privacy zones                        | Tools | Must Have   | New    | WEB-002                                     |
| [WEB-004](WEB-004-workspace-merge.md)                        | Workspace Merge mode: join GPX files into one trip                                | Tools | Must Have   | New    | WEB-003                                     |
| [WEB-005](WEB-005-workspace-split.md)                        | Workspace Split mode: cut a GPX file into days or stages                          | Tools | Must Have   | New    | WEB-003                                     |
| [WEB-006](WEB-006-photo-location-viewer-and-remover.md)      | Photo location viewer and remover                                                 | Tools | Must Have   | New    | WEB-002, WEB-003, WEB-005                   |
| [WEB-007](WEB-007-travel-year-poster.md)                     | Travel year poster from GPX files                                                 | Tools | Must Have   | New    | WEB-002, WEB-003                            |
| [WEB-008](WEB-008-workspace-clean.md)                        | Workspace Clean mode: remove GPS spikes and reduce points                         | Tools | Should Have | New    | WEB-003                                     |
| [WEB-009](WEB-009-workspace-formats.md)                      | Workspace formats: open KML, KMZ, GeoJSON, TCX and CSV, and Export as any of them | Tools | Should Have | New    | WEB-003, WEB-005                            |
| [WEB-010](WEB-010-workspace-photos-on-the-track.md)          | Workspace Photos mode: see your photos on the track                               | Tools | Should Have | New    | WEB-003, WEB-006                            |
| [WEB-011](WEB-011-location-history-viewer.md)                | Location history viewer for Google Maps Timeline exports                          | Tools | Should Have | New    | WEB-002, WEB-003, WEB-007                   |
| [WEB-012](WEB-012-hiking-time-calculator.md)                 | Hiking time calculator                                                            | Tools | Should Have | New    | WEB-002, WEB-003                            |
| [WEB-013](WEB-013-motorcycle-fuel-range-calculator.md)       | Motorcycle fuel range calculator                                                  | Tools | Should Have | New    | WEB-002, WEB-003, WEB-006, WEB-012          |
| [WEB-014](WEB-014-pace-and-speed-converter.md)               | Pace and speed converter                                                          | Tools | Should Have | New    | WEB-002, WEB-012                            |
| [WEB-015](WEB-015-daylight-calculator.md)                    | Daylight calculator: sunrise, sunset and "back before dark"                       | Tools | Should Have | New    | WEB-002, WEB-003, WEB-006, WEB-012, WEB-014 |
| [WEB-016](WEB-016-geotag-photo-files-from-the-track.md)      | Geotag photo files from the track                                                 | Tools | Should Have | New    | WEB-005, WEB-006, WEB-010                   |

## Waves

Must Have stories ship in wave order before Should Have polish. Add a wave when the next batch of stories is written.

- **Wave 1:** WEB-001.
- **Wave 2 (free tools, Must Have):** WEB-002 → WEB-003 → WEB-004 → WEB-005 → WEB-006 → WEB-007. WEB-002 builds the tool page template; WEB-003 turns the GPX viewer into the GPX workspace (tool modes, Undo, Download, landing pages) that WEB-004, 005, 008, 009 and 010 plug into; WEB-005 adds the ZIP writer; WEB-006 the JPEG/EXIF kit and the small preview map for tools outside the workspace.
- **Wave 3 (free tools, Should Have):** the workspace modes WEB-008, WEB-009, WEB-010, then WEB-011, then the calculators WEB-012 → WEB-013 → WEB-014 → WEB-015 (WEB-012 builds the calculator kit the others reuse).
- **Not scheduled:** WEB-016 (geotagging photo files). The app already places photos without GPS on the track; pick it up only if search data shows demand (owner decision 2026-12-18).

## Postponed

None.

## Archived

None.
