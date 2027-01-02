// The location history viewer's words for its scripts (src/scripts/history/*.ts), its worker included: the worker
// writes the day's lines, the ways of moving and the saved GPX files.

/** The forms of a counted phrase; translators add the forms their language needs (few, many ...). */
export type Plural = Partial<Record<Intl.LDMLPluralRule, string>> & { other: string };

/** Types a set of forms as `Plural`, so other languages may add forms English doesn't have. */
const forms = (set: Plural): Plural => set;

const ui = {
  failed: {
    'not-json': "This file isn't a location history export (it isn't JSON).",
    'unknown-shape':
      "This JSON file isn't a location history export this viewer knows. It reads Timeline exports from the Google Maps app and Records.json from Google Takeout.",
    'too-big': 'This file is larger than 512 MB, which is more than the viewer can open in a browser.',
    'out-of-memory':
      'Your browser ran out of memory reading this file. Try a computer with more memory, or a smaller export.',
  },
  /** {name} is the file's name, {percent} how much is read ("46%"). */
  reading: 'Reading {name}… {percent}',
  parsing: forms({ other: 'Making sense of {n} records…' }),
  skipped: forms({ one: '{n} unusable record was skipped.', other: '{n} unusable records were skipped.' }),
  /** Said to screen readers when the year or month changes. {label} is "2024", "May 2024" or `everything`. */
  announce: forms({
    one: 'Showing {label}: {distance}, {n} country.',
    other: 'Showing {label}: {distance}, {n} countries.',
  }),
  everything: 'everything',
  /** The months the file covers: "March 2014 – October 2026". */
  range: '{from} – {to}',
  /** Above the overview: the file's name and the months it covers. */
  summary: '{name}: {range}',
  allYears: 'All',
  /** A distance with its unit ("12,480 km"); the space is a no-break space. */
  distance: '{value}\u00a0{unit}',
  /** A distance in a day's line (ordinary space). */
  dayDistance: '{value} {unit}',
  /** The ways-of-moving chart: distance, then share of the total. */
  wayValue: '{distance} · {percent}',
  nights: forms({ one: '{n} night', other: '{n} nights' }),
  /** Joins a trip's facts: "3 nights · 1,240 km · Austria, Italy". */
  factSeparator: ' · ',
  listSeparator: ', ',
  show: 'Show',
  /** {dates} is the trip's dates, as shown. */
  showLabel: 'Show {dates} on the map',
  save: 'Save as GPX',
  saveLabel: 'Save {dates} as GPX',
  making: 'Making the GPX file…',
  saved: 'Saved {name}.',
  gpxFailed: "The GPX file couldn't be made.",
  moves: {
    driving: 'Driving',
    walking: 'Walking',
    cycling: 'Cycling',
    bus: 'Bus',
    rail: 'Train, metro or tram',
    flying: 'Flying',
    boat: 'Boat',
    running: 'Running',
    motorcycle: 'Motorcycle',
    other: 'Other',
  },
  /** What the export calls a place. */
  visits: {
    home: 'Home',
    work: 'Work',
    searched: 'Searched address',
    saved: 'Saved place',
    /** When the export gives no type, or one we don't know. */
    place: 'Place',
  },
  /** A line of the day: "08:12–17:45 · Visit · Work", "17:45–18:20 · Driving · 23 km". */
  day: {
    times: '{from}–{to}',
    visit: '{times} · Visit · {label}',
    move: '{times} · {label}',
    moveWithDistance: '{times} · {label} · {distance}',
  },
  /** Written into saved GPX files as the program that made them. */
  creator: 'Traceata location history viewer',
  /** The end of a saved file's name (2024-05-14-location-history.gpx). Lower case, no spaces. */
  fileName: 'location-history',
  /** Shown on the map when someone scrolls over it without the key that zooms. */
  map: {
    windowsHelp: 'Use Ctrl + scroll to zoom the map',
    macHelp: 'Use \u2318 + scroll to zoom the map',
    mobileHelp: 'Use two fingers to move the map',
  },
};

export type HistoryUi = typeof ui;
export default ui;
