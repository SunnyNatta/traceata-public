const copy = {
  title: 'Split a GPX File by Day or Distance, Free | Traceata',
  description:
    'Split one GPX track into days, stages or equal parts, or cut it where you choose. Free and in your browser: the file is never uploaded.',

  faqs: [
    {
      q: 'Is my GPX file uploaded?',
      a: 'No. The splitter reads your file in your browser, on your own device. It is never uploaded, stored or sent anywhere, and nothing is kept once you close the page. The only thing the page downloads is the map background, from OpenFreeMap.',
    },
    {
      q: 'Which time zone does Split by day use?',
      a: "By default, the time zone written in the file's own times, so a day ends at midnight where you were riding. You can switch to this device's time zone instead. Days with no points make no part.",
    },
    {
      q: 'Why is the cut point in both parts?',
      a: 'When you split into equal parts or at points you choose, the cut point ends one part and starts the next, so the parts join up on the map with no gap. Splitting by day or at stops puts every point in exactly one part.',
    },
    {
      q: 'What happens to waypoints and routes?',
      a: 'Each waypoint goes to the part with the point closest to it, or to every part if you tick Copy waypoints to every part. Planned routes in the file are kept in part 1. Heart rate, cadence and other extensions stay on every point.',
    },
    {
      q: 'How do I open the ZIP on iPhone?',
      a: 'Tap the ZIP in the Files app and iPhone unpacks it into a folder. To use one part, open it from there, or use Download on a single part instead.',
    },
    {
      q: 'Is there a size limit?',
      a: 'Up to 100 MB for the file you open, the same limit as the Traceata app. A split into up to 100 parts is allowed.',
    },
  ],

  og: {
    title: 'Split a GPX file: one file per day or stage, never uploaded',
    description:
      'Drop a GPX file, choose how to cut it and download the parts one by one or as a ZIP. It all happens in your browser.',
  },
  tool: {
    name: 'Traceata GPX Splitter',
    requirements: 'Requires a browser with WebGL for the map',
  },
  steps: [
    { title: 'Pick the file.', body: 'Drop a .gpx file above, or choose one.' },
    {
      title: 'Choose how to split.',
      body: 'By day, at stops, into equal parts, or at points you pick on the map.',
    },
    {
      title: 'Check the parts.',
      body: 'Each part is listed with its distance and time, and drawn in its own colour.',
    },
    { title: 'Download.', body: 'One part at a time, or all of them in a ZIP.' },
  ],
  privacy: [
    'The splitter reads your file in your browser. It is never uploaded, stored or sent anywhere.',
    "Your original file isn't changed. Each download is a new file.",
    'To draw the map, your browser loads map tiles from <a href="https://openfreemap.org/">OpenFreeMap</a>. The tile server sees which area you are looking at, never your file.',
  ],
  app: {
    heading: 'One trip, every day of it',
    body: 'Traceata, our iPhone app, imports GPX, KML and FIT files and keeps each trip with its photos and notes, on your phone. No account.',
  },
  kicker: 'Free GPX splitter',
  heading: 'Split a GPX file into days or stages.',
  dek: 'Cut one long recording into a file per day, at long stops, into equal parts or wherever you choose. The file is read here in your browser and never leaves your device.',
  toolLabel: 'GPX splitter',
  howToHeading: 'How to split a GPX file',
  dropTitle: 'Drop a GPX file to split',
  dropButton: 'Choose a GPX file',
};

export type SplitGpxFileCopy = typeof copy;
export default copy;
