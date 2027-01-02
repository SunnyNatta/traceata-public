// The hiking time calculator's words, used by src/lib/calc/hikingModel.ts and its page script.
const ui = {
  fields: {
    start: 'Enter a start time, like 08:00.',
    /** {min} and {max} are numbers, {unit} is km or mi. */
    distance: 'Enter a distance between {min} and {max} {unit}.',
    /** {unit} is m or ft. */
    climb: 'Enter a total climb between {min} and {max} {unit}.',
    descent: 'Enter a total descent between {min} and {max} {unit}.',
  },
  files: {
    'too-big': 'This file is over 100 MB, which is more than the calculator can read.',
    'not-gpx': "That doesn't look like a GPX file. Choose a .gpx file.",
    unreadable: "This file couldn't be read. It may be damaged.",
    empty: 'This file has no points in it.',
    'no-route': 'This file has no route to walk, only single places.',
  },
  noElevation: 'This file has no elevation, so enter the climb by hand.',
  live: {
    invalid: 'Check the highlighted fields to see your time.',
    /** Read out as the results change: {moving} and {total} are durations, {back} a clock time. */
    result: 'Naismith: {moving} moving, {total} with breaks, back by {back}.',
  },
};

export type HikingUi = typeof ui;
export default ui;
