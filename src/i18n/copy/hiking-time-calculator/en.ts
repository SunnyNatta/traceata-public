// The hiking time calculator page (src/pages/[...lang]/hiking-time-calculator.astro) and its tool's markup
// (src/components/tools/HikingTime.astro). Words the script shows are in src/i18n/ui/hiking.
const copy = {
  title: 'Hiking Time Calculator: Miles or km, With Climb | Traceata',
  description:
    'How long does it take to hike 5 miles? About 1 h 37 min on the flat, 2 h 7 min with 1,000 ft of climb. Work out your hike by distance, climb and pace.',
  faqs: [
    {
      q: 'How long does it take to hike 5 miles?',
      a: 'About 1 h 37 min on flat ground at an average pace, and about 2 h 7 min with 1,000 ft of climb, by Naismith’s rule and without breaks. Rough ground, a heavy pack or a group takes longer.',
    },
    {
      q: 'What is an average hiking pace?',
      a: 'Naismith’s rule uses 5 km/h, or 3.1 mph, on the flat. That is 12:00 per kilometre or 19:19 per mile, before you add time for climb and breaks.',
      link: { href: '/pace-speed-converter/', label: 'Convert your hiking pace to km/h or mph' },
    },
    {
      q: 'What is Naismith’s rule?',
      a: 'A rule of thumb from 1892: allow one hour for every 5 km on the flat, and add one hour for every 600 m of climb. Langmuir later added corrections for the way down: a gentle descent saves a little time and a steep one costs some.',
    },
    {
      q: 'Which is more accurate, Naismith or Tobler?',
      a: 'They answer in different ways, so the two times differ. Naismith needs only the distance and the total climb. Tobler works out a speed for every slope, so with a GPX it follows the real ups and downs of the route, and it is usually the closer of the two for a long, varied trail. Treat both as estimates.',
    },
    {
      q: 'How do I count climb from a map?',
      a: 'Add up every uphill stretch along your route, not just the difference between the start and the highest point. On a map, count each contour line you cross going up. A route that rolls up and down all day has far more climb than its top and bottom suggest.',
    },
    {
      q: 'Why does a GPX give a different climb than my map?',
      a: 'GPS elevation is noisy, and a recording adds up every small wobble as climb. Like the GPX viewer, the calculator ignores steps smaller than 3 m, but a file can still read higher or lower than a map. Check it against the map, and enter your own number if you trust it more.',
    },
    {
      q: 'Does it work for trail running?',
      a: 'No. Both rules are for walking. A runner covers the same ground much faster, and the climb slows a runner differently, so these times would be too long.',
    },
    {
      q: 'Is my GPX uploaded?',
      a: 'No. The file is read in your browser, on your own device. It is never uploaded, stored or sent anywhere, and closing the page clears it.',
    },
  ],
  og: {
    title: 'How long will this hike take?',
    description:
      'Enter the distance and the climb, or drop a GPX of the route, and see your walking time, breaks included, and when you’ll be back.',
  },
  toolName: 'Traceata Hiking Time Calculator',
  steps: [
    {
      title: 'Naismith’s rule.',
      body: '5 km an hour on the flat, plus an hour for every 600 m of climb.',
    },
    { title: 'Langmuir’s corrections.', body: 'Gentle descents are a little faster, steep ones slower.' },
    {
      title: 'Tobler’s function.',
      body: 'A walking speed for every slope, fastest on a slight downhill.',
    },
    { title: 'Your pace and breaks.', body: 'Adjust for how you walk and how often you stop.' },
  ],
  privacy: ['The calculator runs in your browser. A GPX file you drop is read on your device and never uploaded.'],
  app: {
    heading: 'Keep the hike, not just the plan',
    body: 'Traceata, our iPhone app, records your hike on your phone with distance, time and climb, and puts your photos on the route. No account.',
  },
  kicker: 'Free hiking time calculator',
  heading: 'Hiking time calculator: how long will this hike take?',
  dek: "Enter the distance in miles or kilometres and the climb, or drop a GPX of the route, and see your walking time, breaks included, and when you'll be back.",
  toolLabel: 'Hiking time calculator',
  howToHeading: 'How the hiking time is worked out',
  tables: {
    miles: {
      heading: 'How long does it take to hike 2 to 12 miles?',
      caption: 'Naismith walking time in miles and feet, average pace, no breaks',
      /** A column heading; {n} is a climb in feet. */
      climb: '{n} ft climb',
    },
    km: {
      heading: 'Naismith times in kilometres',
      caption: 'Naismith walking time, average pace, no breaks',
      /** A column heading; {n} is a climb in metres. */
      climb: '{n} m climb',
      note: '1 km = 0.62 mi, 100 m = 328 ft.',
    },
    distance: 'Distance',
  },
  /** The calculator's markup (HikingTime.astro). */
  tool: {
    noScript: 'The calculator needs JavaScript. The tables below show Naismith times for common hikes.',
    formLabel: 'Your hike',
    hikeHeading: 'Your hike',
    distance: 'Distance',
    climb: 'Total climb',
    descent: 'Total descent',
    descentHint: 'Same as the climb unless you change it (most hikes end where they start).',
    steepness: {
      label: 'Steepness of the way down',
      gentle: 'Gentle (5–12°)',
      steep: 'Steep (over 12°)',
      mixed: 'Mixed',
    },
    gpxHeading: 'Or use a GPX file',
    dropTitle: 'Drop a GPX of the route',
    paceHeading: 'Pace and rests',
    pace: {
      label: 'Pace',
      relaxed: 'Relaxed',
      average: 'Average',
      fit: 'Fit',
      hint: 'Average is Naismith’s 5 km/h on the flat.',
    },
    breaks: {
      label: 'Breaks',
      none: 'None',
      /** {n} is minutes. */
      every: '{n} min every hour',
    },
    lunch: {
      label: 'Lunch break',
      none: 'None',
      /** {n} is minutes. */
      minutes: '{n} min',
    },
    start: 'Start time',
    resultsHeading: 'Your time',
    methods: {
      naismith: { name: 'Naismith’s rule', note: 'with Langmuir’s corrections' },
      tobler: { name: 'Tobler’s function', note: 'slope by slope' },
    },
    rows: { moving: 'Moving time', total: 'With breaks', back: 'Back by' },
    caveat:
      'Estimates for a fit adult on a good path. Rough ground, snow, heat, heavy packs and groups take longer. Check the weather and daylight before you go.',
    daylight: 'Check the daylight',
  },
};

export type HikingTimeCalculatorCopy = typeof copy;
export default copy;
