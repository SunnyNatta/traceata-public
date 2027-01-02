const copy = {
  title: 'GPX Cleaner: Fix GPS Spikes, Reduce Points | Traceata',
  description:
    'Remove GPS spikes and stop clusters from a GPX track and cut it to 500, 2,000 or 10,000 points. Free, in your browser: never uploaded.',

  faqs: [
    {
      q: 'Is my file uploaded?',
      a: 'No. The cleaner reads your file in your browser, on your own device. It is never uploaded, stored or sent anywhere, and nothing is kept once you close the page. The only thing the page downloads is the map background, from OpenFreeMap.',
    },
    {
      q: 'Why does my track have spikes?',
      a: 'A GPS fix can bounce off buildings, tunnels and canyon walls, so a single point lands hundreds of metres from where you were. The track jumps out and straight back. Spikes add distance you never rode and a top speed you never reached.',
    },
    {
      q: 'Will cleaning change my distance?',
      a: 'Usually a little shorter, and a lot shorter when there were spikes. The Before and After table shows points, distance, max speed and climb for both versions, and marks every figure that changes by more than 1 percent.',
    },
    {
      q: 'How many points does my GPS unit take?',
      a: 'It depends on the device. Look in its manual or on its support page for the most points in one track, then pick a limit at or below it. The cleaner keeps the turns that matter and always keeps the start and end of each segment, so the shape of the route holds.',
    },
    {
      q: 'Does it keep heart rate data?',
      a: 'Yes, on every point it keeps. A point that is removed takes its own heart rate, cadence and other sensor data with it, and the points that stay are not changed. Waypoints and planned routes are never touched.',
    },
    {
      q: 'Can it fill in missing elevation?',
      a: "No. That would need an elevation service, which means sending your track to someone else's server. The cleaner only removes points; it never adds or changes data.",
    },
  ],

  og: {
    title: 'GPX Cleaner: remove GPS spikes and reduce points, never uploaded',
    description:
      'Drop a GPX file, see the spikes and stop clusters it would remove, and download a cleaner track. It all happens in your browser.',
  },
  tool: {
    name: 'Traceata GPX Cleaner',
    requirements: 'Requires a browser with WebGL for the map',
  },
  steps: [
    { title: 'Pick the file.', body: 'Drop a .gpx file above, or choose one.' },
    { title: "Check what's removed.", body: 'Spikes show as red dots on the map.' },
    { title: 'Reduce if needed.', body: 'Choose a point limit for older GPS units or websites.' },
    { title: 'Apply and download.', body: 'Undo is there if you change your mind.' },
  ],
  privacy: [
    'The cleaner reads your file in your browser. It is never uploaded, stored or sent anywhere.',
    "Your original file isn't changed. Download saves a new file.",
    'To draw the map, your browser loads map tiles from <a href="https://openfreemap.org/">OpenFreeMap</a>. The tile server sees which area you are looking at, never your file.',
  ],
  app: {
    heading: 'Tracks that look right from the start',
    body: 'Traceata, our iPhone app, records your trips on your phone and keeps them there, with your photos and notes. It imports GPX, KML and FIT files too.',
  },
  kicker: 'Free GPX cleaner',
  heading: 'Clean up a GPX track.',
  dek: 'Remove GPS jumps and the tangle of points from long stops, and bring the track down to the points your device can take. Your file is read here in your browser and never leaves your device.',
  toolLabel: 'GPX cleaner',
  howToHeading: 'How to clean a GPX file',
  dropTitle: 'Drop a GPX file to clean',
  dropButton: 'Choose a GPX file',
  reference: {
    heading: 'What each rule does',
    intro:
      'The rules run in this order. Each one shows how many points it removes, and the table shows the numbers before and after.',
    rows: [
      {
        label: 'Remove GPS spikes',
        body: 'A point is a spike when the track jumps to it and away again much faster than your activity allows (30 km/h on foot, 120 km/h cycling, 300 km/h driving, 1,000 km/h boat, snow or air), or, with no times, when it is more than 50 m from both neighbours and much farther than they are from each other. The first or last point goes only when it is more than 500 m from the rest of the track.',
      },
      {
        label: 'Merge stop clusters',
        body: 'A run of points that stays within 5, 10 or 25 m of where it began for at least a minute (or five points, without times) keeps only its first and last point, so the length of the stop stays in the file.',
      },
      { label: 'Remove duplicate points', body: 'A point at the same place, and time, as the one before it.' },
      {
        label: 'Reduce to at most',
        body: 'Drops the points that matter least to the shape, until the track fits the limit you choose. The start and end of every segment stay. The hint says how wide a turn has to be to survive.',
      },
    ],
  },
};

export type GpxCleanerCopy = typeof copy;
export default copy;
