// The pace and speed converter's words, used by src/lib/calc/paceModel.ts, its page script and, through uiFor, the
// converter's markup.
const ui = {
  convert: {
    invalidPace: 'Enter a pace like 5:30.',
    invalidSpeed: 'Enter a speed like 12.5.',
    slow: 'Too slow to convert.',
    fast: 'Over 1,000 km/h: that’s faster than a passenger plane.',
  },
  /** The quick-pick buttons: `name` is read out once a button is pressed, `label` is the button's text. */
  picks: {
    walking: { name: 'Walking', label: 'Walking 5 km/h' },
    brisk: { name: 'Brisk walk', label: 'Brisk walk 6 km/h' },
    run: { name: 'Easy run', label: 'Easy run 6:00/km' },
    cycling: { name: 'Cycling', label: 'Cycling 20 km/h' },
    paddling: { name: 'Paddling', label: 'Paddling 6 km/h' },
    motorway: { name: 'Motorway', label: 'Motorway 120 km/h' },
  },
  /** Read out after a quick pick; {name} is the pick's name. */
  pickedLive: 'Set to {name}.',
  /** The distance presets of the solver. */
  presets: {
    '5k': '5 km',
    '10k': '10 km',
    half: 'Half marathon',
    marathon: 'Marathon',
    '100k': '100 km',
    custom: 'Custom',
  },
  solve: {
    distance: 'Enter a distance from 0.01 to 10,000.',
    time: 'Enter a time like 1:45:29 or 25:00.',
    pace: 'Enter a pace like 5:30.',
    timeRange: 'Enter a time above 0:00.',
    paceRange: 'Enter a pace from 0:01 to 99:59.',
    /** The worked-out value ({result}) and the speed ({speed}) on one line. */
    summary: '{result} · {speed}',
  },
};

export type PaceUi = typeof ui;
export default ui;
