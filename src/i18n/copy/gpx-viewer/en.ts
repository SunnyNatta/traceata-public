const copy = {
  title: 'Free GPX Viewer and Editor, No Upload | Traceata',
  description:
    'See a GPX file on a map with its stats, then trim it, hide your home or merge it with other files. Free, and nothing is uploaded.',

  faqs: [
    {
      q: 'Is my GPX file uploaded anywhere?',
      a: 'No. The file is read by your browser on your own device. It is never uploaded, stored or sent anywhere, and nothing is kept once you close the page. The only thing the page downloads is the map background, from OpenFreeMap.',
    },
    {
      q: 'Does it cost anything, or need an account?',
      a: 'No. The GPX viewer is free, has no account and no limit on how many files you open. Opening another file simply replaces the one on screen.',
    },
    {
      q: 'Does it work on iPhone?',
      a: 'Yes. Tap Choose a GPX file and pick it from Files, iCloud Drive or a folder where you saved it from Mail or AirDrop. Use two fingers to move the map, so one finger still scrolls the page.',
    },
    {
      q: 'Why is the climb lower than in another app?',
      a: 'Each app smooths elevation differently. This viewer counts climb and descent the same way the Traceata app does: it adds up the changes between points and ignores any change smaller than 3 meters, which filters out GPS noise.',
    },
    {
      q: "Why don't I see time or speed?",
      a: 'Time and speed need a time on every point. Files made by planning tools or route builders often have only positions, so the viewer shows the distance and elevation and leaves time and speed out.',
    },
    {
      q: 'Can I edit a GPX file here?',
      a: 'Yes. The Trim tab cuts the start and end of the track, hides everything near your home or the place you finished, and removes times or heart-rate data. The Clean tab removes GPS spikes and long-stop clusters and can cut the track to a point limit. The Split tab cuts one long track into days, stages or equal parts. The Photos tab places your photos on the track by time and can add them as waypoints. Every change can be undone, and Download GPX saves the result as a new file.',
    },
    {
      q: 'Can I make a video of my track?',
      a: "Yes. The Video tab turns the track into an MP4 where the route draws itself on the map, with the distance, time and climb counting up. It's made in your browser and nothing is uploaded.",
    },
    {
      q: 'Can I see my photos on the track?',
      a: "Yes. Add JPEG photos in the Photos tab. Each one is placed where you were when you took it, matched by time, the way the Traceata app does it. Your photos aren't uploaded or changed.",
    },
    {
      q: 'Can I merge GPX files here?',
      a: 'Yes. Drop several files together, or open one and use the Merge tab to add the others. They are put in time order, you choose how to join them, and Download GPX saves the whole trip as one file.',
    },
    {
      q: 'Is the original file changed?',
      a: 'No. Nothing is ever written back to your file. Download GPX saves a new copy, and the one you opened stays exactly as it was.',
    },
    {
      q: 'Can it open KML, FIT or TCX files?',
      a: "Yes for KML, KMZ, GeoJSON, TCX and CSV: they open like a GPX, and Export saves them in another format. FIT isn't supported yet; the Traceata app on iPhone imports FIT files.",
    },
    {
      q: 'How big a file can it open?',
      a: 'Up to 100 MB, the same limit as the Traceata app. A day hike opens at once; files with weeks of points can take a few seconds on a phone.',
    },
  ],

  og: {
    title: 'Free GPX viewer: your track on a map, never uploaded',
    description:
      'Drop a GPX file to see the route, distance, time, speed, climb and elevation. It all happens in your browser.',
  },
  tool: {
    name: 'Traceata GPX Viewer and Editor',
    requirements: 'Requires a browser with WebGL for the map',
  },
  steps: [
    {
      title: 'Pick the file.',
      body: 'Drop a .gpx file on the box above, or choose one (KML, KMZ, GeoJSON, TCX and CSV open too). On iPhone it opens from Files, so GPX files saved from Mail, AirDrop or iCloud Drive work.',
    },
    {
      title: 'See it on the map.',
      body: 'Each track and route gets its own colour, with routes dashed. The round marker is the start and the flag the end. Tap a waypoint pin to read its name and note.',
    },
    {
      title: 'Read the panel.',
      body: 'Distance, time, speed, climb and the highest and lowest point are in the info panel. On a phone, drag it up for more, or down to see more of the map. Move along the speed and elevation charts to see where each part of the trip happened.',
    },
    {
      title: 'Edit if you need to.',
      body: 'Use the tabs at the top of the panel to trim the file, clean up GPS spikes, split it into days or stages, merge it with others, or export it as KML, GeoJSON, TCX or CSV. Every change can be undone, and Download GPX saves the result.',
    },
    {
      title: 'Open the next one.',
      body: 'A new file replaces the one on screen. To join several files instead, drop them together or use the Merge tab, or add your photos to see them on the route. Nothing is saved.',
    },
  ],
  privacy: [
    "Most online GPX viewers upload your file to their server to draw it. This one doesn't: the file is read by your browser, on your device, and is gone when you close the page. No account, no cookies, no copy kept.",
    'To draw streets and terrain, your browser downloads map tiles from <a href="https://openfreemap.org/">OpenFreeMap</a>. Like any website, the tile server sees your IP address and which part of the map you\'re looking at, but never your track.',
  ],
  app: {
    heading: 'Keep your trips with your photos',
    body: 'Traceata, our iPhone app, imports GPX, KML and FIT files and Apple Health workouts (<a href="/blog/import-gpx-fit-apple-health/">how to bring old trips in</a>), and puts the photos you took on the route. Like this viewer, it keeps everything on your device.',
  },
  kicker: 'Free GPX viewer and editor',
  heading: 'See and edit a GPX file, without uploading it.',
  dek: 'Drop in a GPX file to see the route, its numbers and charts, then trim it, hide where you live and download a clean copy. Your file is read right here in your browser and never leaves your device.',
  toolLabel: 'GPX workspace',
  howToHeading: 'How to view a GPX file',
  reference: {
    heading: 'What the numbers mean',
    intro:
      'The viewer works out every number the same way the Traceata app does when it imports a GPX, so a file shows the same figures here and in the app. All tracks, segments and routes in the file count as one trip.',
    rows: [
      {
        label: 'Distance',
        body: "The distance between each pair of points, measured over the earth's surface, added up.",
      },
      { label: 'Time', body: "From the first point's time to the last one's. It needs a time on every point." },
      { label: 'Average speed', body: 'Distance divided by time.' },
      {
        label: 'Max speed',
        body: "The fastest stretch of 5 to 10 seconds, after dropping GPS jumps, so one bad point can't show 300 km/h.",
      },
      {
        label: 'Climb and descent',
        body: 'The ups and downs between points, ignoring changes under 3 meters, which are mostly GPS noise.',
      },
      { label: 'Highest and lowest', body: 'The top and bottom elevation in the file.' },
      {
        label: 'Map overlay',
        body: 'Colours the route by speed (fast to stopped, on a scale for walking, cycling or driving) or by elevation. It needs times or elevation in the file.',
      },
    ],
  },
};

export type GpxViewerCopy = typeof copy;
export default copy;
