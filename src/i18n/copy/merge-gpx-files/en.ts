const copy = {
  title: 'Merge GPX Files Online, Free and Private | Traceata',
  description:
    'Join several GPX files into one track, in time order, with waypoints kept. Free and in your browser: your files are never uploaded.',

  faqs: [
    {
      q: 'Are my GPX files uploaded?',
      a: 'No. The merger reads your files in your browser, on your own device. They are never uploaded, stored or sent anywhere, and nothing is kept once you close the page. The only thing the page downloads is the map background, from OpenFreeMap.',
    },
    {
      /** Not translated: the merge tool links to this answer by its id. */
      id: 'why-do-two-of-my-files-overlap',
      q: 'Why do two of my files overlap?',
      a: 'Usually two devices recorded the same ride, such as a watch and a phone, or one recording was started before the last one was stopped. Merging still works, but the overlapping stretch is drawn twice. If you want the ride once, remove one of the two files from the list.',
    },
    {
      q: 'Does merging keep heart rate and other data?',
      a: 'Yes. Every point keeps its heart rate, cadence, temperature and other extensions exactly as they were written. If two files use the same prefix for different extensions, the later file’s prefix is renamed so that both stay valid.',
    },
    {
      q: 'What happens to waypoints?',
      a: 'Waypoints from all the files are kept, in the order of the list. A waypoint with the same name as an earlier one, and within 10 meters of it, counts as a duplicate and is left out. Planned routes are all kept.',
    },
    {
      q: 'How many files can I merge?',
      a: 'Up to 50 files at once and 200 MB in total, with at most 100 MB for a single file. That is a few months of daily rides.',
    },
    {
      q: 'Can I merge GPX files on iPhone?',
      a: 'Yes. Tap Choose GPX files and pick several files in Files at once, or choose one and add the others with Add files.',
    },
  ],

  og: {
    title: 'Merge GPX files: join a trip into one track, never uploaded',
    description: 'Drop several GPX files, check their order and download one file. It all happens in your browser.',
  },
  tool: {
    name: 'Traceata GPX Merger',
    requirements: 'Requires a browser with WebGL for the map',
  },
  steps: [
    { title: 'Add the files.', body: 'Drop them all above, or choose them; add more any time.' },
    { title: 'Check the order.', body: 'Files are sorted by time. Move a file up or down if needed.' },
    {
      title: 'Choose how to join.',
      body: 'One track keeps gaps between files; one line joins them; separate tracks keep each file apart.',
    },
    {
      title: 'Apply and download.',
      body: "Check the whole trip, then use Download GPX. Your originals aren't changed.",
    },
  ],
  privacy: [
    'The merger reads your files in your browser. They are never uploaded, stored or sent anywhere.',
    "Your original files aren't changed. Download GPX saves a new file.",
    'To draw the map, your browser loads map tiles from <a href="https://openfreemap.org/">OpenFreeMap</a>. The tile server sees which area you are looking at, never your files.',
  ],
  app: {
    heading: 'Keep the whole trip in one place',
    body: 'Traceata, our iPhone app, imports GPX, KML and FIT files into trips you keep on your phone, with your photos on the route. No account.',
  },
  kicker: 'Free GPX merger',
  heading: 'Merge GPX files into one trip.',
  dek: 'Join a week of daily tracks, or a ride recorded in parts, into one GPX file. The files are read here in your browser and never leave your device.',
  toolLabel: 'GPX merger',
  howToHeading: 'How to merge GPX files',
  dropTitle: 'Drop GPX files to merge',
  dropButton: 'Choose GPX files',
};

export type MergeGpxFilesCopy = typeof copy;
export default copy;
