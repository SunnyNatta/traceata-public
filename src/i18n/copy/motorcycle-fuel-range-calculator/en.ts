// The fuel range calculator page (src/pages/[...lang]/motorcycle-fuel-range-calculator.astro) and its tool's markup
// (src/components/tools/FuelRange.astro). Words the script also shows are in src/i18n/ui/fuel.
const copy = {
  title: 'Motorcycle Fuel Range Calculator | Traceata',
  description:
    'How far will your tank take you? Work out your bike’s range and where to fill up on a GPX route. Litres, gallons, mpg and L/100 km.',
  faqs: [
    {
      q: 'How much reserve should I keep?',
      a: 'It depends on the country you ride in. In busy country a small reserve is fine, because a station is never far. Through empty country, the Alps’ high passes or a long ferry-free coast, keep more: 15 % is the starting point here, and many riders keep the reserve for emergencies and plan to fill up before they touch it.',
    },
    {
      q: 'How do I find my real consumption?',
      a: 'Fill the tank to full, ride, then fill it to full again. Divide the litres you put in by the distance you rode, then multiply by 100 for L/100 km. Do it over a few tanks and on the kind of road you plan to ride, because town, motorway and mountain riding all differ.',
    },
    {
      q: 'Why is my range lower than the manual’s?',
      a: 'Manufacturers measure consumption at steady, moderate speeds, with a light rider and no luggage. Speed, a headwind, a passenger, luggage, cold weather and climbing all raise consumption. Add a margin for hard riding in the calculator to see the effect.',
    },
    {
      q: 'Does it know where fuel stations are?',
      a: 'No. It works out the point on your route where the tank reaches the reserve, and says to fill up at the last station before it. Check your map for stations, and plan one earlier where the next is far.',
    },
    {
      q: 'Is my GPX uploaded?',
      a: 'No. The file is read in your browser, on your own device. It is never uploaded, stored or sent anywhere, and closing the page clears it.',
    },
    {
      q: 'Does it work for cars and vans?',
      a: 'Yes. The maths is the same: usable fuel divided by consumption. The page is written for riders, but the numbers work for any vehicle with a tank between 1 and 60 litres.',
    },
  ],
  og: {
    title: 'How far will this tank take you?',
    description:
      'Enter your tank, consumption and reserve to see your range, and drop a GPX of your route to see where you need to fill up.',
  },
  toolName: 'Traceata Fuel Range Calculator',
  steps: [
    { title: 'Usable fuel.', body: 'The tank minus the reserve you keep.' },
    { title: 'Real consumption.', body: 'Your average, plus a margin for hard riding.' },
    { title: 'Range.', body: 'Usable fuel divided by consumption.' },
    { title: 'Fuel stops.', body: 'Where the tank reaches the reserve along your route.' },
  ],
  privacy: [
    'The calculator runs in your browser. A GPX you drop is read on your device and never uploaded. The map loads tiles from OpenFreeMap; the tile server sees the area, never your route file.',
  ],
  app: {
    heading: 'Ride it, then keep it',
    body: 'Traceata, our iPhone app, records your rides on your phone with speed, distance and your photos on the route, and turns them into short videos. No account.',
  },
  kicker: 'Free fuel range calculator',
  heading: 'How far will this tank take you?',
  dek: 'Enter your tank, consumption and reserve to see your range, and drop a GPX of your route to see where you need to fill up.',
  toolLabel: 'Fuel range calculator',
  howToHeading: 'How the range is worked out',
  table: {
    heading: 'Range for common tanks',
    /** {pct} is the reserve kept, in percent. */
    caption: 'Range on a full tank, {pct} % reserve kept, to the nearest 5 km',
    tank: 'Tank',
    note: '1 US gal = 3.79 L, 1 UK gal = 4.55 L, 100 km = 62 mi.',
  },
  /** The calculator's markup (FuelRange.astro). */
  tool: {
    noScript: 'The calculator needs JavaScript. The table below shows the range of common tanks and consumptions.',
    formLabel: 'Your bike and your route',
    bikeHeading: 'Your bike',
    tank: 'Tank size',
    consumption: 'Consumption',
    reserveMode: { legend: 'Reserve', percent: 'Percent', amount: 'Amount' },
    reserve: 'Reserve to keep',
    reserveHint: 'What you keep in the tank as a safety margin. Many riders keep the reserve for emergencies.',
    margin: {
      label: 'Extra margin for hard riding',
      none: 'None',
      /** {n} is a percentage. */
      more: '+{n} % consumption',
      hint: 'Fast riding, headwind, a passenger, luggage or mountains use more fuel.',
    },
    distanceUnit: { label: 'Distances in', km: 'Kilometres', mi: 'Miles' },
    routeHeading: 'Your route (optional)',
    route: 'Route distance',
    routeHint: 'Leave it empty to see only your range.',
    dropTitle: 'Drop a GPX of your route',
    start: {
      label: 'Starting with',
      full: 'A full tank',
      threeQuarters: '3/4 of a tank',
      half: '1/2 a tank',
      quarter: '1/4 of a tank',
    },
    resultsHeading: 'Your range',
    rows: { full: 'Full-tank range', usable: 'Range before the reserve' },
    noRoute: 'Add a route distance or a GPX to plan your fuel stops.',
    routeResultsHeading: 'Your route',
    stops: 'Fuel stops',
    tripFuel: 'Fuel for the trip',
    fillHeading: 'Fill up by',
    fillNote: 'Fill up at the last station before each point. This calculator doesn’t know where stations are.',
    caveat:
      'Estimates from the numbers you enter. Real consumption changes with speed, wind, load and the road, so keep a margin and check where the next station is.',
    map: {
      label: 'Your route with the points to fill up by',
      unavailable: 'The map can’t be shown in this browser. The list above has every point.',
    },
  },
};

export type MotorcycleFuelRangeCalculatorCopy = typeof copy;
export default copy;
