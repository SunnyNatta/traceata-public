// The daylight calculator page (src/pages/[...lang]/daylight-calculator.astro) and its tool's markup
// (src/components/tools/Daylight.astro). Words the script also shows are in src/i18n/ui/daylight.
const copy = {
  title: 'Sunrise, Sunset and Daylight Calculator | Traceata',
  description:
    'Sunrise, sunset, twilight and golden hour for any place and date, and whether you’ll be back before dark. Worked out on your device.',
  faqs: [
    {
      q: 'What is civil twilight?',
      a: 'The time just before sunrise and just after sunset when the sun is less than 6° below the horizon. It is light enough to walk or ride without a torch. We call its start “first light” and its end “last light”, and last light is what the “back before dark” check uses.',
    },
    {
      q: 'What’s the difference between golden hour and blue hour?',
      a: 'Golden hour is when the sun is low, between 4° below and 6° above the horizon, and the light is warm and soft. Blue hour comes just before it in the morning and just after it in the evening, with the sun between 6° and 4° below the horizon, when the sky turns deep blue.',
    },
    {
      q: 'Why do I have to choose a time zone?',
      a: 'A browser can’t tell a place’s time zone from its coordinates without a large map of zone borders, which this page doesn’t carry. So it shows times in the zone you pick: your device’s own by default, any zone in the list, or the offset a GPX file names. Pick the zone of the place you’re going to. If the zone looks far from the place, the page asks.',
    },
    {
      q: 'How accurate are the times?',
      a: 'Within a minute of the NOAA Solar Calculator up to 65° north or south, and within about five minutes up to 72°, where bending light near the horizon makes the exact moment uncertain. They are for a flat, clear horizon: mountains and valleys block the low sun, so in a valley the sun sets earlier and last light comes sooner than shown.',
    },
    {
      q: 'Is my location sent anywhere?',
      a: 'No. The times are worked out in your browser and no service is asked. If you press “Use my location”, your browser reads it and keeps it on your device; if you press “Pick on a map”, your browser loads map tiles from OpenFreeMap, which see the area you view but not your coordinates. Nothing is stored.',
    },
    {
      q: 'What happens near the poles?',
      a: 'In summer the sun can stay up all day (the midnight sun) and in winter it can stay down all day (the polar night). The page then says so, shows 24 h or 0 h for the day length, and still shows any twilight that does happen. Each time that doesn’t happen reads “Doesn’t happen on this day”.',
    },
  ],
  og: {
    title: 'Will you be back before dark?',
    description:
      'Pick a place and a date to see sunrise, sunset, twilight and golden hour, then check your plan against the last light.',
  },
  toolName: 'Traceata Daylight Calculator',
  steps: [
    {
      title: 'Choose the place.',
      body: 'Type coordinates, pick it on the map, use your location or drop a GPX.',
    },
    {
      title: 'Choose the date and time zone.',
      body: 'Times are shown in the zone you pick: the zone of the place you’re going to.',
    },
    { title: 'Read the light.', body: 'Last light is the end of civil twilight: after it, you need a torch.' },
    { title: 'Check your plan.', body: 'Enter your start time and how long you’ll be out.' },
  ],
  privacy: [
    'Sun times are worked out in your browser; no service is asked. Your location, if you share it, stays on your device. The map is off until you open it; then your browser loads tiles from OpenFreeMap.',
  ],
  app: {
    heading: 'Keep the day you planned',
    body: 'Traceata, our iPhone app, records your trip on your phone with its route, times and photos, and keeps it there. No account.',
  },
  kicker: 'Free daylight calculator',
  heading: 'Will you be back before dark?',
  dek: 'Pick a place and a date to see sunrise, sunset, twilight and golden hour, then check your plan against the last light. Everything is worked out on your device.',
  toolLabel: 'Daylight calculator',
  howToHeading: 'How to plan with daylight',
  table: {
    heading: 'How long the day is through the year',
    label: 'Day length by month and latitude',
    caption:
      'Day length on the 21st of each month, Northern Hemisphere. In the south, swap the months: June ↔ December.',
    month: 'Month',
    /** A column heading; {n} is a latitude in degrees north. */
    latitude: '{n}° N',
    note: 'Worked out for the day on the 21st on the prime meridian.',
    hiking: 'Work out how long a hike takes',
  },
  /** The calculator's markup (Daylight.astro). */
  tool: {
    noScript:
      'The calculator needs JavaScript. The table below shows how long the day is through the year at several latitudes.',
    formLabel: 'Place, day and time zone',
    placeHeading: 'Place',
    lat: { label: 'Latitude', placeholder: 'e.g. 48.8584 N', hint: 'Degrees north or south, from -90 to 90.' },
    lon: { label: 'Longitude', placeholder: 'e.g. 2.2945 E', hint: 'Degrees east or west, from -180 to 180.' },
    useLocation: 'Use my location',
    pickOnMap: 'Pick on a map',
    mapTiles: 'Loads map tiles from OpenFreeMap.',
    dropTitle: 'Drop a GPX to use its start',
    dayHeading: 'Day and time zone',
    date: 'Date',
    zone: 'Time zone',
    zoneHint: 'Times are shown in this zone. Pick the zone of the place you’re going to.',
    resultsHeading: 'Daylight',
    rows: {
      civil: 'Civil twilight',
      sunrise: 'Sunrise',
      sunset: 'Sunset',
      length: 'Day length',
      noon: 'Solar noon',
      golden: 'Golden hour',
      blue: 'Blue hour',
      nautical: 'Nautical twilight (12° below)',
      astronomical: 'Astronomical twilight (18° below)',
    },
    civilNote: 'Civil twilight is when the sun is up to 6° below the horizon: light enough to walk without a torch.',
    moreTwilight: 'More twilight times',
    backHeading: 'Will I be back before dark?',
    start: 'Start time',
    duration: { label: 'Duration', placeholder: 'e.g. 5:30', hint: 'Hours and minutes, like 5:30.' },
    hiking: 'Work out your hike time',
    year: {
      heading: 'Sunrise and sunset through the year',
      date: 'Date',
      sunrise: 'Sunrise',
      sunset: 'Sunset',
      length: 'Day length',
    },
    map: {
      label: 'Pick the place on a map',
      note: 'Press the map to choose the place. The fields above work with the keyboard.',
      done: 'Done',
      mapLabel: 'Map to pick the place',
      unavailable: 'The map can’t be shown in this browser. Type the coordinates instead.',
    },
  },
};

export type DaylightCalculatorCopy = typeof copy;
export default copy;
