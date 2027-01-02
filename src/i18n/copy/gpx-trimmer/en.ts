const copy = {
  title: 'GPX Trimmer: Cut a Track and Hide Your Home | Traceata',
  description:
    'Trim the start and end of a GPX track, hide everything near your home and remove times. Free, in your browser: the file is never uploaded.',
  faqs: [
    {
      q: 'Is my GPX file uploaded?',
      a: 'No. The trimmer reads your file in your browser, on your own device. It is never uploaded, stored or sent anywhere, and nothing is kept once you close the page. The only thing the page downloads is the map background, from OpenFreeMap.',
    },
    {
      q: 'Does it keep heart rate and cadence?',
      a: 'Yes, unless you turn on Sensor and device data. Heart rate, cadence and other extensions stay in every point you keep, exactly as they were written.',
    },
    {
      q: 'Why is my privacy zone not exactly around my home?',
      a: "The zone's centre is moved a little at random, by a quarter to half of its radius, so the gap in your track doesn't point straight at your front door. The map shows the area that will be hidden.",
    },
    {
      q: 'Can I trim a planned route?',
      a: 'Not yet. The trimmer cuts recorded tracks, and any planned routes in the file are kept as they are.',
    },
    {
      q: 'Will other apps accept the trimmed file?',
      a: 'The trimmed file is a standard GPX 1.1 file, and it keeps the namespaces and extensions of the original. We make no promises about how another service reads it.',
    },
    {
      q: 'How big a file can it open?',
      a: 'Up to 100 MB, the same limit as the Traceata app. A day hike opens at once; files with weeks of points can take a few seconds on a phone.',
    },
  ],
  og: {
    title: 'GPX trimmer: cut a track and hide where you live',
    description:
      'Drop a GPX file, cut its start and end, hide your home and download a clean copy. It all happens in your browser.',
  },
  tool: { name: 'Traceata GPX Trimmer', requirements: 'Requires a browser with WebGL for the map' },
  steps: [
    { title: 'Pick the file.', body: 'Drop a .gpx file above, or choose one.' },
    { title: 'Choose what to keep.', body: 'Move Keep from and to. The map shows what stays in gold.' },
    {
      title: 'Hide your places.',
      body: 'Turn on a privacy zone at the start or end. Everything near there is removed, even if the track passes by again later.',
    },
    {
      title: 'Apply and download.',
      body: "Apply the trim, check the numbers, then use Download GPX. Your original file isn't changed.",
    },
  ],
  privacy: [
    'The trimmer reads your file in your browser. It is never uploaded, stored or sent anywhere.',
    "Privacy zones are moved a little at random, so the gap in your track doesn't point to its centre.",
    'To draw the map, your browser loads map tiles from <a href="https://openfreemap.org/">OpenFreeMap</a>. The tile server sees which area you are looking at, never your file.',
  ],
  app: {
    heading: 'Record trips that stay private',
    body: 'Traceata, our iPhone app, keeps every trip on your device: no account, no cloud copy. It imports GPX, KML and FIT files, and you choose what you share.',
  },
  kicker: 'Free GPX trimmer',
  heading: 'Trim a GPX track and hide where you live.',
  dek: 'Cut the start and end of a track, hide everything near your home, and download a clean GPX to share. Your file is read here in your browser and never leaves your device.',
  toolLabel: 'GPX trimmer',
  howToHeading: 'How to trim a GPX file',
  dropTitle: 'Drop a GPX file to trim',
  dropButton: 'Choose a GPX file',
};

export type GpxTrimmerCopy = typeof copy;
export default copy;
