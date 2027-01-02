// The pace and speed converter page (src/pages/[...lang]/pace-speed-converter.astro) and its tool's markup
// (src/components/tools/PaceSpeed.astro). Words the script also shows are in src/i18n/ui/pace.
const copy = {
  title: 'Pace to km/h Converter: min/km, km/h and mph | Traceata',
  description:
    'Convert pace to km/h or mph, and km/h to min/km: 12 km/h is 5:00 per km. Type any pace or speed, or read it off the table. Free, works in your browser.',
  faqs: [
    {
      q: 'How do I convert min/km to km/h?',
      a: 'Divide 60 by the pace in minutes. A pace of 5:30 is 5.5 minutes, so 60 ÷ 5.5 is 10.9 km/h. To go the other way, divide 60 by the speed: 12 km/h is 60 ÷ 12 = 5 minutes per kilometre, or 5:00. Type either one above and the other fills in.',
    },
    {
      q: 'What is a good walking pace?',
      a: 'Most adults walk at 4 to 6 km/h on level ground, which is 15:00 to 10:00 per kilometre, or 2.5 to 3.7 mph. Walking uphill, with a pack or on rough ground is slower. There is no right number: it is the pace you can keep up comfortably.',
    },
    {
      q: 'What is a knot?',
      a: 'One nautical mile per hour. A nautical mile is 1,852 metres, so one knot is 1.852 km/h or about 1.15 mph. Boats, ships and aircraft use knots, and so does the speed in the Traceata viewer when you pick nautical units.',
    },
    {
      q: 'How fast is 10 km/h in min/mi?',
      a: '10 km/h is 6:00 per kilometre, and a mile is 1.609 km, so it is 9:39 per mile, or 6.2 mph. The quick-pick buttons and the converter give the same answer for any speed.',
    },
    {
      q: 'What’s a 500 m split?',
      a: 'The time a rower or paddler takes to cover 500 metres, the standard way to read a pace on a rowing machine and in a boat. A 2:00 split is 15.0 km/h. A lower split is faster, as with min/km.',
    },
  ],
  og: {
    title: 'Convert pace to km/h, mph and min/km',
    description:
      'Type a pace in min/km or min/mi to see it in km/h, mph and knots, or go from km/h to min/km. Then work out your time, distance or pace.',
  },
  toolName: 'Traceata Pace and Speed Converter',
  steps: [
    { title: 'Pace is time per distance.', body: '5:00 per km means five minutes for every kilometre.' },
    { title: 'Speed is distance per time.', body: '12 km/h means twelve kilometres in an hour.' },
    { title: 'One is the other turned over.', body: '60 divided by the pace in minutes gives the speed.' },
    { title: 'Knots are nautical miles an hour.', body: 'One knot is 1.852 km/h.' },
  ],
  privacy: ['The converter runs in your browser. Nothing you type is sent anywhere.'],
  app: {
    heading: 'See your real pace on every trip',
    body: 'Traceata, our iPhone app, records your walks, rides and paddles with speed, distance and time, and keeps them on your phone with your photos. No account.',
  },
  kicker: 'Free pace converter',
  heading: 'Convert pace to km/h, mph and min/km.',
  dek: 'Type a pace in min/km or min/mi to see it in km/h, mph and knots, or go from km/h to min/km. Then work out your time, distance or pace.',
  toolLabel: 'Pace and speed converter',
  howToHeading: 'How pace and speed relate',
  tables: {
    pace: {
      heading: 'Pace to km/h and mph',
      caption: 'From 3:00 to 12:00 per kilometre, in 30 second steps',
    },
    kmh: {
      heading: 'km/h to min/km',
      caption: 'From 8 to 21 km/h, with the pace per kilometre and per mile',
    },
    mph: {
      heading: 'mph to min/km and min/mi',
      caption: 'From 3 to 13 mph, with the pace per kilometre and per mile',
      note: '1 mile = 1.609 km, 1 knot = 1.852 km/h.',
    },
  },
  /** The converter's markup (PaceSpeed.astro). */
  tool: {
    noScript:
      'The converter needs JavaScript. The tables below convert common paces between min/km, min/mi, km/h and mph.',
    convertLabel: 'Convert pace and speed',
    pace: 'Pace',
    speed: 'Speed',
    /** Example values in the empty fields. */
    placeholders: {
      paceKm: 'e.g. 5:30',
      paceMi: 'e.g. 8:50',
      pace500m: 'e.g. 2:45',
      kmh: 'e.g. 11',
      mph: 'e.g. 6.8',
      knots: 'e.g. 5.9',
      mps: 'e.g. 3.03',
      time: 'e.g. 1:45:00',
    },
    /** The knots field's label (a unit written as a word). */
    knots: 'knots',
    moreUnits: 'More units',
    picksLabel: 'Common speeds',
    solveHeading: 'Time, distance, pace',
    workOut: 'Work out',
    time: 'Time',
    distance: 'Distance',
    presetLabel: 'Distance preset',
    showSplits: 'Show splits',
    splitsLimit: 'Splits are shown for distances up to 200.',
    splitsLabel: 'Splits at an even pace',
  },
};

export type PaceSpeedConverterCopy = typeof copy;
export default copy;
