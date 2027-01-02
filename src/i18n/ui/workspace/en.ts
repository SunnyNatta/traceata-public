import type { PluralForms } from '../../../scripts/gpx/format';

// The GPX workspace's words in the browser: the tab registry (src/scripts/workspace/tools.ts), the shell, the modes
// (Trim, Clean, Split, Merge, Export) and the viewer's panel, lists and charts (src/scripts/gpx/ui/). The landing
// line under a tool page's drop card is built from `tools` and `landing` at build time too.
const ui = {
  /** Each tab: its name, and the verb for "where you can also …" (it reads before "the same file"). */
  tools: {
    view: { label: 'View', verb: 'view' },
    trim: { label: 'Trim', verb: 'trim' },
    clean: { label: 'Clean', verb: 'clean' },
    split: { label: 'Split', verb: 'split' },
    merge: { label: 'Merge', verb: 'merge' },
    export: { label: 'Export', verb: 'convert' },
    photos: { label: 'Photos', verb: 'see photos on' },
    video: { label: 'Video', verb: 'make a video of' },
  },
  /** Why a tab is off. */
  unavailable: {
    track: 'Needs a recorded track',
    times: 'Needs times in the track to place photos',
  },
  /** The line under a landing page's drop card: `{link}` links to the GPX viewer, `{list}` lists the other verbs. */
  landing: {
    line: 'Opens in the {link}, where you can also {list} the same file.',
    alone: 'Opens in the {link}.',
    link: 'Traceata GPX workspace',
  },
  /** What a failed read says, in the drop card, the toast and the Merge list. */
  read: {
    'too-big': 'This file is larger than 100 MB, which is more than the workspace can open.',
    'not-gpx': "This file isn't GPX, KML, KMZ, GeoJSON, TCX or CSV. FIT files can't be opened here yet.",
    damaged: "This file couldn't be read. It may be damaged or cut short.",
    /** A damaged file whose format is known: `{format}` is its name (KML, GeoJSON). */
    damagedFormat: "This {format} file couldn't be read. It may be damaged or cut short.",
    empty: 'This file has no tracks, routes or points to show.',
    'kmz-too-big': 'This KMZ unpacks to more than 100 MB, which is more than the workspace can open.',
    'kmz-unsupported': "This KMZ file uses a format that can't be opened here.",
    photosFirst: 'Open the GPX track first, then add the photos.',
    /** `{name}` is the file's name. */
    reading: 'Reading {name}…',
    /** Several files dropped at once: `{index}` counts from 1. */
    readingOf: 'Reading {name}… ({index} of {count})',
  },
  shell: {
    loading: 'Loading…',
    loadFailed: "This tool couldn't be loaded. Check your connection and try again.",
    tryAgain: 'Try again',
    apply: 'Apply',
    applying: 'Applying…',
    applyFailed: "That change couldn't be applied. Try other settings.",
    /** The toast after a step: `{label}` is the step's own label (Trimmed 2.10 km). */
    applied: '{label}.',
    undo: 'Undo',
    /** The Undo button's accessible name: `{label}` is the last step's label. */
    undoStep: 'Undo {label}',
    nothingToUndo: 'No more steps to undo',
    undid: 'Undid: {label}.',
    undone: 'Undone.',
    /** The file's name in the dialog when it has none. */
    thisFile: 'this file',
    /** The dialog before another file opens: `{next}` is the new file, `{title}` the open one. */
    openQuestion: "Open {next}? Your changes to {title} haven't been downloaded.",
    closeQuestion: "Close {title}? Your changes to it haven't been downloaded.",
    downloadAndOpen: 'Download and open',
    download: 'Download',
    openWithoutSaving: 'Open without saving',
    closeWithoutSaving: 'Close without saving',
    /** A landing page's mode the file can't use: `{reason}` is one of `unavailable`. */
    openedInViewBecause: '{reason}, so it opened in View.',
    /** `{verb}` is the mode's verb (trim, split, make a video of). */
    openedInView: 'This file has no recorded track to {verb}, so it opened in View.',
  },
  trim: {
    unchanged: 'Move a slider, turn on a zone or remove something to trim.',
    nothingLeft: 'Nothing left to keep. Move the sliders or make the zones smaller.',
    trimmed: 'Trimmed',
  },
  clean: {
    nothing: 'Nothing to clean with these settings.',
    updating: 'Updating…',
    failed: "That couldn't be checked. Try other settings.",
    /** `{total}` is one of `points`. */
    removes: 'Removes {removed} of {total}.',
    points: { other: '{n} points' } as PluralForms,
    cleaned: 'Cleaned',
  },
  split: {
    nothing: 'Nothing to split with these settings.',
    needsTimes: 'Needs times in the file',
    saveFailed: "That couldn't be saved. Try other settings.",
    tooMany: {
      one: 'This would make {n} part. Choose a bigger gap or fewer cuts.',
      other: 'This would make {n} parts. Choose a bigger gap or fewer cuts.',
    } as PluralForms,
    /** `{at}` is where the cut is: a distance, and a time when the file has times. */
    cutAt: 'Cut at {at}',
    removeCut: 'Remove cut at {at}',
    noTimes: 'No times',
    /** A part's line: its distance, duration and `points`. */
    part: '{distance} · {duration} · {points}',
    /** English has no `one` form here yet, so the row reads as it always has. */
    points: { other: '{n} points' } as PluralForms,
    download: 'Download',
    keepOnly: 'Keep only this part',
    /** The line above the parts: `{parts}` and `{points}` are the plural forms below. */
    summary: '{parts} · {distance} · {points}',
    parts: { one: '{n} part', other: '{n} parts' } as PluralForms,
    pointsInAll: { other: '{n} points in all' } as PluralForms,
    downloadAll: 'Download all (.zip)',
    label: 'Split',
  },
  merge: {
    /** The open file's row: `{name}` is its name. */
    openNow: '{name} (open now)',
    noTimes: 'No times',
    row: '{distance} · {points}',
    /** English has no `one` form here yet, so the row reads as it always has. */
    points: { other: '{n} points' } as PluralForms,
    moveUp: 'Move up',
    moveDown: 'Move down',
    remove: 'Remove',
    isOpenFile: 'This is the open file',
    sorted: 'Sorted by time.',
    /** The summary line and the note about duplicate waypoints, as one sentence pair. */
    summaryWithNote: '{summary}. {note}',
    /** The merge page's answer on why two files overlap. */
    overlapFaq: { href: '/merge-gpx-files/#why-do-two-of-my-files-overlap' },
  },
  export: {
    failed: "That couldn't be saved. Try another format.",
    planFailed: "What carries over couldn't be checked, but you can still download.",
    /** `{format}` is a format's name (KML). */
    download: 'Download {format}',
    /** `{name}` is the downloaded file's name. */
    saved: 'Saved {name}.',
    label: 'Exported',
  },
  panel: {
    /** The grabber's accessible name: `{height}` is how high the panel is (Half height). */
    grabber: 'Info panel, {height}',
    expand: 'Expand info panel',
    collapse: 'Collapse info panel',
    noTimeData: 'No time data',
    started: 'Started',
    finished: 'Finished',
    points: 'Points',
    linesTitle: 'Tracks and routes',
    /** More than one line: `{n}` of them. */
    linesCount: { other: '{n} tracks and routes' } as PluralForms,
    plannedRoute: 'Planned route',
    /** The waypoints' section title: `{count}` is how many. */
    waypointsTitle: 'Waypoints · {count}',
    showAll: { one: 'Show all {n} waypoint', other: 'Show all {n} waypoints' } as PluralForms,
    /** English has no `one` form here yet, so the page reads as it always has. */
    showMore: { other: 'Show {n} more waypoints' } as PluralForms,
  },
  /** The map region's accessible name. */
  mapLabel: {
    /** English has no `one` form here yet, so the label reads as it always has. */
    waypoints: { other: 'Map of {n} waypoints' } as PluralForms,
    /** `{lines}` is the track's name or `linesCount`; `{distance}` is the whole distance. */
    lines: 'Map of {lines}, {distance} in all',
  },
  /** Said when a file opens: `{name}` is its title, `{distance}` its length, `{climb}` its climb. */
  opened: {
    plain: 'Opened {name}.',
    distance: 'Opened {name}: {distance}.',
    climb: 'Opened {name}: climbs {climb}.',
    distanceClimb: 'Opened {name}: {distance}, climbs {climb}.',
  },
  charts: {
    /** The hidden line under the elevation chart: `{climb}` and `{highest}` are heights. */
    elevationSummary: 'Climbs {climb}, highest point {highest}',
    speedSummary: 'Average speed {average}, top speed {top}',
    /** The callout under a value: the distance from the start, and the clock time when there is one. */
    at: 'at {distance}',
    atTime: 'at {distance} · {time}',
    /** What a screen reader hears while moving along a chart: `{value}` is the speed or elevation. */
    valueText: '{distance} from the start, {value}',
  },
  viewer: {
    noMap: "This browser can't draw the map, but the stats and charts are from your file.",
    tilesFailed: "The map tiles couldn't load right now. Your track is drawn without the background.",
  },
};

export type WorkspaceUi = typeof ui;
export default ui;
