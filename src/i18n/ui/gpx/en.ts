import type { PluralForms } from '../../../scripts/gpx/format';

// Words the GPX and format logic modules return (src/scripts/gpx/*.ts, src/scripts/formats/*.ts). Some run in the
// workspace's worker too. `{n}` in a plural set is the number, already formatted.
const ui = {
  /** Names given to lines, files and points that have none in the file. */
  names: {
    /** `{n}` counts from 1 in the file. */
    track: 'Track {n}',
    route: 'Route {n}',
    waypoint: 'Waypoint {n}',
    /** The title of a file whose name gives none. */
    file: 'GPX file',
    /** A polygon read from KML or GeoJSON, drawn as a track: `{name}` is the shape's own name. */
    outline: 'Outline',
    namedOutline: '{name} (outline)',
  },
  stats: {
    elapsed: 'Elapsed',
    moving: 'Moving',
    distance: 'Distance',
    averageSpeed: 'Avg speed',
    maxSpeed: 'Max speed',
    gain: 'Gain',
    loss: 'Loss',
    maxElevation: 'Max elevation',
    minElevation: 'Min elevation',
  },
  /** The info panel's heights, as screen readers hear them on the grabber. */
  detents: {
    collapsed: 'Collapsed',
    half: 'Half height',
    full: 'Full height',
  },
  trim: {
    zoneOff: 'Off',
    /** The step's label, in parts joined with `separator`: `{distance}` is how much was cut. */
    trimmed: 'Trimmed {distance}',
    removedTimes: 'removed times',
    removedSensorData: 'removed sensor data',
    separator: ', ',
    /** A slider's value: the distance from the start and the clock time. */
    sliderAt: '{distance} · {time}',
    /** `{kept}` and `{total}` are distances; `{points}` is one of `points`. */
    summary: 'Keeps {kept} of {total} · {keptPoints} of {points}',
    points: { one: '{n} point', other: '{n} points' } as PluralForms,
  },
  clean: {
    spikes: { one: '{n} spike', other: '{n} spikes' } as PluralForms,
    duplicates: { one: '{n} duplicate', other: '{n} duplicates' } as PluralForms,
    stops: { one: '{n} stop', other: '{n} stops' } as PluralForms,
    points: { one: '{n} point', other: '{n} points' } as PluralForms,
    /** The step's label is these phrases joined with `separator`, its first letter made upper case. */
    removed: 'removed {list}',
    merged: 'merged {stops}',
    reducedTo: 'reduced to {points}',
    separator: ', ',
    /** The label when no rule changed anything. */
    cleaned: 'Cleaned',
    /** `{size}` is a distance such as 12 m. */
    tolerance: 'Keeps every turn wider than about {size}.',
    /** A tolerance under one metre (or foot): `{size}` is 1 m. */
    underSize: '<{size}',
    /** `{where}` is the clock time of the spike, or its distance from the start when the file has no times. */
    spikeName: 'Spike removed at {where}',
    /** `{off}` is how far the point was from the track. */
    spikePopup: 'Spike removed · {off} off the track',
    spikePopupAt: 'Spike removed · {off} off the track · {where}',
    /** The count under Merge stop clusters: `{points}` is one of `points`, `{stops}` one of `stops`. */
    stopsRule: '{points} in {stops}',
    /** The count under Reduce: `{from}` is the number of points before. */
    reduceRule: { one: '{from} → {n} point', other: '{from} → {n} points' } as PluralForms,
  },
  split: {
    /** A part's name: `{title}` is the file's, `{index}` counts from 1. */
    part: '{title} – part {index} of {count}',
    /** A day's part: `{date}` is the day, such as Thu, 14 May 2026. */
    day: '{title} – {date}',
    /** The Intl locale for the day in a part's name (English writes the British way: Thu, 14 May 2026). */
    dayLocale: 'en-GB',
    kept: 'Kept part {index} of {count}',
    /** `{zone}` is a zone's name (Europe/Berlin) or an offset (GMT+2). */
    deviceZone: "This device's time zone ({zone})",
    fileZone: "The file's time zone ({zone})",
    /** The gap choices for Split at stops. */
    gaps: {
      '15m': '15 min',
      '30m': '30 min',
      '1h': '1 hour',
      '2h': '2 hours',
      '4h': '4 hours',
      '8h': '8 hours',
    },
  },
  merge: {
    /** The name of a merged file made of differently named ones: `{first}` is the first file's title. */
    defaultName: { other: '{first} and {n} more' } as PluralForms,
    label: { one: 'Merged {n} file', other: 'Merged {n} files' } as PluralForms,
    joins: {
      'one-track': 'One track',
      'one-line': 'One line',
      separate: 'Separate tracks',
    },
    joinHints: {
      'one-track': "Best for one trip recorded in parts. Gaps between files aren't drawn as lines.",
      'one-line': 'Joins the end of each file to the start of the next with a straight line.',
      separate: 'Keeps each day or recording as its own track.',
    },
    needOneMore: 'Add at least one more file to merge.',
    addHint: 'Add the files to join to this one.',
    /** `{max}` is the most files that can be merged; `{skipped}` is one of `skipped`. */
    tooMany: 'Only {max} files can be merged at once. {skipped}',
    tooBig: 'These files add up to more than 200 MB, which is more than the workspace can merge. {skipped}',
    skipped: { one: '{n} file was not added.', other: '{n} files were not added.' } as PluralForms,
    alreadyAdded: '{name} is already in the list.',
    moved: '{name} moved to position {position} of {total}.',
    removed: '{name} removed.',
    /** `{other}` is the name of the file this one overlaps. */
    overlap: 'Overlaps with {other}',
    /** English has no `one` form here yet, so the line reads as it always has. */
    files: { other: '{n} files' } as PluralForms,
    points: { one: '{n} point', other: '{n} points' } as PluralForms,
    /** The summary line's parts are joined with this. */
    separator: ' · ',
    /** From the first day to the last. */
    dateRange: '{first} – {last}',
    duplicates: {
      one: '{n} duplicate waypoint left out',
      other: '{n} duplicate waypoints left out',
    } as PluralForms,
  },
  formats: {
    /** When nothing is lost converting. */
    nothingLost: 'Everything in the file carries over.',
    /** The toast after a file opens: `{lost}` is one of `readLost`. */
    readAs: 'Read as {format}. {lost}',
    /** The same, with `{skipped}` one of `skipped`. */
    readAsSkipped: 'Read as {format}. {lost} {skipped}',
    skipped: {
      one: '{n} point without a position was skipped.',
      other: '{n} points without a position were skipped.',
    } as PluralForms,
    /** What the reader of each format does not keep, after "Read as …". */
    readLost: {
      kml: "Styles and folders aren't kept.",
      kmz: "Styles, folders and images aren't kept.",
      geojson: "Properties other than names, descriptions and times aren't kept.",
      tcx: "Calories and other summary data aren't kept.",
      csv: "Columns other than position, elevation, time and names aren't kept.",
    },
    /** The same, in the Export tab's list of what won't carry over. */
    sourceLost: {
      kml: "KML styles and folders aren't kept.",
      kmz: "KMZ styles, folders and images aren't kept.",
      geojson: "GeoJSON properties other than names, descriptions and times aren't kept.",
      tcx: "TCX calories and other summary data aren't kept.",
      csv: "CSV columns other than position, elevation, time and names aren't kept.",
    },
    /** `{format}` is the format being saved to. */
    sensorsLost: "Heart rate, cadence and other sensor data aren't kept in {format}.",
    extensionsLostCsv: "Extensions aren't kept in CSV.",
    waypointsLostTcx: "Waypoints and routes aren't kept in TCX.",
    partialTimesLost: "Times aren't kept in {format} unless every point has one.",
  },
};

export type GpxUi = typeof ui;
export default ui;
