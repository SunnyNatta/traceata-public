// The daylight calculator's words, used by src/lib/calc/daylightLabels.ts, daylightModel.ts, its page script and,
// through uiFor, the calculator's markup. Clock times are placed with {time}, {start}, {end} and the like.
const ui = {
  none: "Doesn't happen on this day",
  waiting: 'Choose a place to see daylight times.',
  fixFields: 'Fix the highlighted fields to see daylight times.',
  fields: {
    lat: {
      empty: 'Enter a latitude, or use the map.',
      invalid: 'Enter a latitude from -90 to 90, like 48.8584 or 48.8584 N.',
    },
    lon: {
      empty: 'Enter a longitude, or use the map.',
      invalid: 'Enter a longitude from -180 to 180, like 2.2945 or 2.2945 E.',
    },
    date: { empty: 'Choose a date.', invalid: 'Choose a date between 1900 and 2100.' },
  },
  geo: {
    denied: 'Location access was not allowed. Type the coordinates or pick the place on the map.',
    unavailable: "Your location couldn't be found. Type the coordinates or pick the place on the map.",
  },
  files: {
    'too-big': 'This file is over 100 MB. Pick a smaller GPX.',
    'not-gpx': "This doesn't look like a GPX file. Pick a .gpx file.",
    unreadable: "This file couldn't be read. Try another GPX.",
    empty: 'This GPX has no points in it.',
    'no-points': 'This GPX has no points to start from.',
  },
  zoneHint: 'This time zone looks far from the place. Is it the right one?',
  polar: {
    day: "The sun doesn't set on this day (midnight sun).",
    night: "The sun doesn't rise on this day (polar night).",
  },
  times: {
    nextDay: '{time} (next day)',
    previousDay: '{time} (previous day)',
    /** A stretch of time from {start} to {end}. */
    span: '{start}–{end}',
    /** {first} and {last} are times, or the `none` text. */
    twilight: 'First light {first} · Last light {last}',
    /** Golden and blue hour: {morning} and {evening} are spans, or the `none` text. */
    pair: 'Morning {morning} · Evening {evening}',
  },
  back: {
    waiting: "Enter a start time and how long you'll be out.",
    badStart: 'Enter a start time, like 08:30.',
    badDuration: "Enter how long you'll be out as hours and minutes, like 5:30, up to 48 hours.",
    noDark: "It doesn't get dark enough for a last light on this day.",
    noLight: "There is no daylight on this day, so there's no last light.",
    noPlace: 'Choose a place first.',
    /** {back} and {last} are clock times. */
    atLastLight: 'Back at {back}, right at last light ({last}).',
    /** {margin} is a duration. */
    before: 'Back at {back}, {margin} before last light ({last}).',
    /** {latest} is the latest start time that is back with light. */
    after: 'Back at {back}, {margin} after last light. Start by {latest} to be back with light.',
  },
  year: {
    noSunrise: 'No sunrise',
    noSunset: 'No sunset',
    /** {year} is a year, {zone} the chosen time zone's name. */
    caption: 'Sunrise, sunset and day length on the 1st and 15th of each month of {year}, in {zone}',
  },
  zones: {
    /** The group of time zones whose names have no region. */
    other: 'Other',
    /** {zone} is the device's time zone name. */
    device: 'This device ({zone})',
    /** {offset} is a UTC offset like UTC+02:00. */
    file: 'From the file ({offset})',
  },
  live: {
    sunrise: 'Sunrise {time}.',
    sunset: 'Sunset {time}.',
    /** {times} is the `twilight` text. */
    civil: 'Civil twilight {times}.',
  },
  /** The map marker's accessible name. */
  chosenPlace: 'The chosen place',
  fromFile: {
    /** {from} is the "From {title}" text, {details} the details below joined with `separator`. */
    line: '{from}: {details}.',
    separator: ', ',
    start: 'starts at the first point',
    /** {date} is the date in the file, as YYYY-MM-DD. */
    date: 'on {date}',
    /** {offset} is a UTC offset like UTC+02:00. */
    offset: '{offset} (from the file)',
  },
};

export type DaylightUi = typeof ui;
export default ui;
