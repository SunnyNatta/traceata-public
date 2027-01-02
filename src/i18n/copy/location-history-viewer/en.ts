/** Google's own help page on exporting the Timeline (linked from an answer and a step). */
const GOOGLE_HELP = 'https://support.google.com/maps/answer/6258979';

const copy = {
  title: 'Google Location History Viewer, Private | Traceata',
  description:
    'Open your Google Maps Timeline export in your browser: heatmap, trips, places and countries by year. Your location history is never uploaded.',
  faqs: [
    {
      q: 'Is my location history uploaded?',
      a: 'No. The viewer reads your file in your browser, on your own device. It is never uploaded, stored or sent anywhere, and closing the page clears it. The only thing that leaves your device is a request for map tiles, and only after you press Show on a map.',
    },
    {
      q: 'How do I export my Google Maps Timeline?',
      a: "Google explains it on its own help page. The steps differ by phone and app version, so follow Google's page rather than a copy of it here.",
      link: { href: GOOGLE_HELP, label: 'Manage your Google Maps Timeline (Google Maps Help)' },
    },
    {
      q: 'Which files can it open?',
      a: 'Timeline exports from the Google Maps app, in both of the shapes the app writes (an object with semanticSegments, or a list of segments), and the older Records.json from Google Takeout. Other JSON files are refused with a message.',
    },
    {
      q: 'Why are some trips missing?',
      a: 'A trip needs at least one night more than 100 km from where you live, and the viewer works that out from where you were at 3 in the morning. If the export has gaps, or you spent the night closer than 100 km, no trip is listed.',
    },
    {
      q: 'My file is huge. Will it open?',
      a: 'Files up to 512 MB can open. A computer copes better than a phone: the whole file has to fit in your browser’s memory. If the browser runs out, the page says so.',
    },
    {
      q: 'Can I put a trip into the Traceata app?',
      a: 'Yes. Press Save as GPX on a trip or a day, then import the file in the Traceata app, which reads GPX.',
    },
  ],
  og: {
    title: 'See your location history without handing it over',
    description:
      'Open the Timeline file you exported from Google Maps and see where you have been, by year. It is read in your browser and never leaves your device.',
  },
  tool: { name: 'Traceata Location History Viewer' },
  steps: [
    {
      title: 'Export your Timeline.',
      body: `In the Google Maps app, find the option to export your Timeline data, or use an older Google Takeout export. See <a href="${GOOGLE_HELP}" rel="noopener">Google's help page</a>.`,
    },
    { title: 'Open the file here.', body: 'Drop it on the page or choose it. It is read on your device.' },
    { title: 'Pick a year.', body: 'See the heatmap, your trips, places and countries.' },
    { title: 'Save a trip as GPX.', body: 'Open it in the GPX viewer or import it in the Traceata app.' },
  ],
  privacy: [
    'Your location history is read in your browser. It is never uploaded, stored or sent anywhere, and closing the page clears it.',
    'Where you live is worked out on your device to find your trips. It is never shown, and it is left out of the GPX files you save.',
    'The map is off until you open it. Then your browser loads map tiles from OpenFreeMap for the areas you look at; the tile server sees those areas, never your file.',
  ],
  app: {
    heading: 'Keep your trips, not your every move',
    body: 'Traceata, our iPhone app, records the trips you choose, with your photos and notes, and keeps them on your phone. It imports GPX files, so a trip saved here can go straight in. <a href="/google-maps-timeline-alternative/">Compare it with Google Maps Timeline</a>.',
  },
  kicker: 'Free location history viewer',
  heading: 'See your location history without handing it over.',
  dek: "Open the Timeline file you exported from Google Maps and see where you've been, year by year, with your trips, places and countries. The file is read here in your browser and never leaves your device.",
  toolLabel: 'Location history viewer',
  howToHeading: 'How to view your Google Maps Timeline',
  /** The tool itself (components/tools/LocationHistory.astro). */
  workspace: {
    dropTitle: 'Drop your location history file here',
    dropButton: 'Choose the file',
    dropFine:
      'Your location history is read in this browser. It is never uploaded and nothing is kept, not even after a reload.',
    again: 'Open another file',
    units: 'Units',
    kilometres: 'Kilometres',
    miles: 'Miles',
    nautical: 'Nautical',
    year: 'Year',
    month: 'Month',
    stats: {
      distance: 'Distance travelled',
      places: 'Places visited',
      countries: 'Countries',
      days: 'Days recorded',
    },
    ways: 'Ways of moving',
    waysEmpty: 'No movements with a distance in this period.',
    waysCaption: 'Distance by way of moving',
    wayColumn: 'Way of moving',
    distanceColumn: 'Distance',
    shareColumn: 'Share',
    countries: 'Countries',
    countriesEmpty: 'No countries found in this period.',
    map: 'Map',
    mapShow: 'Show on a map',
    mapHint:
      'Loads map tiles from OpenFreeMap for the areas you look at. The tile server sees those areas, never your file.',
    mapLabel: 'Map of your location history',
    mapUnavailable: "This browser can't draw the map. The numbers above still work.",
    fit: 'Fit everything',
    trips: 'Trips',
    tripsHint:
      'A trip is a stretch of nights spent more than 100 km from where you live. Where you live is worked out on this device and never shown.',
    tripsEmpty: 'No trips found in this period.',
    day: 'A day',
    pickDay: 'Pick a day',
    dayEmpty: 'Nothing was recorded on this day.',
    hide: 'Hide around home',
    hideHint:
      'Leaves out everything within 500 m of where you live from the GPX files you save. It is never shown or written.',
  },
};

export type LocationHistoryViewerCopy = typeof copy;
export default copy;
