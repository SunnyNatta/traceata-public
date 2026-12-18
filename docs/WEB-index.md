# traceata.com stories — index

Site stories use **WEB-NNN** IDs (the app's stories are US-NNN in the private app repo). One story per file: `docs/WEB-NNN-kebab-title.md`. Shipped stories move to `docs/archive/stories/`; this index lists only stories that are not Completed.

Statuses: **New / In Progress / Completed / Archived / Postponed** (skill `user-story-status`). Authoring rules: skill `user-story-creation`.

**The highest ID used so far is WEB-015.** The next story is WEB-016.

## Current

None. The next **New** Must Have in wave order becomes Current when an implementer starts it.

## Catalog

| ID                                                           | Title                                                       | Epic  | Priority    | Status | Depends on                         |
| ------------------------------------------------------------ | ----------------------------------------------------------- | ----- | ----------- | ------ | ---------------------------------- |
| [WEB-002](WEB-002-free-tools-page-and-tool-page-template.md) | Free tools page and tool page template                      | Tools | Must Have   | New    | —                                  |
| [WEB-003](WEB-003-gpx-trimmer-and-privacy-zones.md)          | GPX trimmer with privacy zones                              | Tools | Must Have   | New    | WEB-002                            |
| [WEB-004](WEB-004-merge-gpx-files.md)                        | Merge GPX files                                             | Tools | Must Have   | New    | WEB-003                            |
| [WEB-005](WEB-005-split-a-gpx-file.md)                       | Split a GPX file                                            | Tools | Must Have   | New    | WEB-003                            |
| [WEB-006](WEB-006-photo-location-viewer-and-remover.md)      | Photo location viewer and remover                           | Tools | Must Have   | New    | WEB-002, WEB-003, WEB-005          |
| [WEB-007](WEB-007-travel-year-poster.md)                     | Travel year poster from GPX files                           | Tools | Must Have   | New    | WEB-002, WEB-003                   |
| [WEB-008](WEB-008-gpx-cleaner.md)                            | GPX cleaner: remove GPS spikes and reduce points            | Tools | Should Have | New    | WEB-003                            |
| [WEB-009](WEB-009-gps-file-converter.md)                     | GPS file converter (GPX, KML, KMZ, GeoJSON, TCX, CSV)       | Tools | Should Have | New    | WEB-003, WEB-005                   |
| [WEB-010](WEB-010-geotag-photos-from-a-gpx.md)               | Geotag photos from a GPX track                              | Tools | Should Have | New    | WEB-003, WEB-005, WEB-006          |
| [WEB-011](WEB-011-location-history-viewer.md)                | Location history viewer for Google Maps Timeline exports    | Tools | Should Have | New    | WEB-002, WEB-003, WEB-007          |
| [WEB-012](WEB-012-hiking-time-calculator.md)                 | Hiking time calculator                                      | Tools | Should Have | New    | WEB-002, WEB-003                   |
| [WEB-013](WEB-013-motorcycle-fuel-range-calculator.md)       | Motorcycle fuel range calculator                            | Tools | Should Have | New    | WEB-002, WEB-003, WEB-012          |
| [WEB-014](WEB-014-pace-and-speed-converter.md)               | Pace and speed converter                                    | Tools | Should Have | New    | WEB-002, WEB-012                   |
| [WEB-015](WEB-015-daylight-calculator.md)                    | Daylight calculator: sunrise, sunset and "back before dark" | Tools | Should Have | New    | WEB-002, WEB-003, WEB-012, WEB-014 |

## Waves

Must Have stories ship in wave order before Should Have polish. Add a wave when the next batch of stories is written.

- **Wave 1:** WEB-001.
- **Wave 2 (free tools, Must Have):** WEB-002 → WEB-003 → WEB-004 → WEB-005 → WEB-006 → WEB-007. WEB-002 and WEB-003 lay the shared ground (tool page template, file-tool kit); WEB-005 adds the ZIP writer that WEB-006 uses.
- **Wave 3 (free tools, Should Have):** WEB-008, WEB-009, WEB-010, WEB-011, then the calculators WEB-012 → WEB-013 → WEB-014 → WEB-015 (WEB-012 builds the calculator kit the others reuse).

## Postponed

None.

## Archived

None.
