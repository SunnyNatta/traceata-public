// The travel year poster's words for its scripts: src/scripts/poster/*.ts and the page's markup where the script
// rewrites the same text. Text drawn on the poster itself (the totals' labels and units, the place list's "+ 3 more",
// the default title) is here too.

/** The forms of a counted phrase; translators add the forms their language needs (few, many ...). */
export type Plural = Partial<Record<Intl.LDMLPluralRule, string>> & { other: string };

/** Types a set of forms as `Plural`, so other languages may add forms English doesn't have. */
const forms = (set: Plural): Plural => set;

const ui = {
  files: {
    failed: {
      'too-big': 'Larger than 100 MB, which is more than the poster can read.',
      'not-gpx': "Doesn't look like a GPX file.",
      unreadable: 'Damaged or cut short.',
      empty: 'Has no track, route or waypoints.',
      'no-track': 'Has waypoints only, no track or route to draw.',
    },
    /** One line per file that couldn't be read: the file's name, then why. */
    failedLine: '{name}: {reason}',
    /** {max} is 1,000; {n} is how many files were left out. */
    tooMany: forms({
      one: 'Only {max} files can go on one poster. {n} file was not added.',
      other: 'Only {max} files can go on one poster. {n} files were not added.',
    }),
    /** {n} is how many files were left out. */
    tooLarge: forms({
      one: 'These files add up to more than 500 MB, which is more than the poster can read. {n} file was not added.',
      other:
        'These files add up to more than 500 MB, which is more than the poster can read. {n} files were not added.',
    }),
    /** Chosen by {total}. */
    reading: forms({ other: 'Reading {done} of {total} files…' }),
    failedSummary: forms({
      one: "{n} file couldn't be read and was left out.",
      other: "{n} files couldn't be read and were left out.",
    }),
    nothingReadable: 'None of these files could be read, so there is nothing to put on a poster.',
    /** The hint under the Year list. "All years" is the list's last choice (allYears below). */
    untimed: forms({
      one: '{n} file without times only appears on All years.',
      other: '{n} files without times only appear on All years.',
    }),
    added: forms({ one: '{n} file added', other: '{n} files added' }),
    duplicates: forms({
      one: '{n} file was already added.',
      other: '{n} files were already added.',
    }),
  },
  allYears: 'All years',
  sizes: {
    square: '2160 × 2160 px.',
    story: '1080 × 1920 px.',
    print: '2339 × 3307 px: A3 portrait at 200 dpi.',
  },
  making: 'Making the poster…',
  saved: 'Saved {name}.',
  shareFailed: "The poster couldn't be shared. Download it instead.",
  drawFailed: "The poster couldn't be drawn in this browser.",
  /** The download's name when the title is empty (poster-square.png). Lower case, no spaces. */
  fileName: 'poster',
  /** The default title. {year} is a year such as 2026. */
  title: { year: 'My {year} in motion', all: 'My trips' },
  /** The small overlines above the poster's numbers (drawn in capitals). */
  totals: {
    distance: 'Distance',
    climb: 'Climb',
    moving: 'Moving time',
    days: 'Days on the move',
    trips: 'Trips',
    countries: 'Countries',
    regions: 'Regions',
  },
  /** Units of moving time beside the number. */
  hours: 'h',
  minutes: 'min',
  /** On the poster, after the place names that don't fit: "+ 3 more". */
  more: forms({ other: '+ {n} more' }),
  /** The poster as text, read by screen readers: "Poster: My 2026 in motion. 4,210 km, 38,400 m of climb, …". */
  description: {
    head: 'Poster: {title}.',
    /** {head} is the line above, {totals} the phrases below joined with the separator. */
    withTotals: '{head} {totals}.',
    untitled: 'untitled',
    separator: ', ',
    /** A total followed by the names it counts: "6 countries: Germany, Austria". */
    names: '{total}: {names}',
    distance: '{value} {unit}',
    climb: '{value} {unit} of climb',
    moving: '{value} {unit} moving',
    /** The phrases below are chosen by the number. */
    days: forms({ one: '{value} day on the move', other: '{value} days on the move' }),
    trips: forms({ one: '{value} trip', other: '{value} trips' }),
    countries: forms({ one: '{value} country', other: '{value} countries' }),
    regions: forms({ one: '{value} region', other: '{value} regions' }),
  },
};

export type PosterUi = typeof ui;
export default ui;
