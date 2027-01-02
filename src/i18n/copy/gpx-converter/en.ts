const copy = {
  title: 'GPX Converter: KML, KMZ, GeoJSON, TCX, CSV | Traceata',
  description:
    'Convert GPX to KML, KMZ, GeoJSON, TCX or CSV, and back. Free, and the file is converted in your browser: it is never uploaded.',

  faqs: [
    {
      q: 'Is my file uploaded?',
      a: 'No. The converter reads your file in your browser, on your own device, and writes the new file there too. It is never uploaded, stored or sent anywhere, and nothing is kept once you close the page. The only thing the page downloads is the map background, from OpenFreeMap.',
    },
    {
      q: 'Can it convert FIT files?',
      a: 'Not yet. FIT is a binary format from Garmin and others, and reading it needs a lot more code than the other formats. The Traceata app on iPhone imports FIT files, along with GPX and KML.',
    },
    {
      q: 'Why are my KML colours gone?',
      a: "A KML file can carry colours, icons and folders, but a track in GPX, GeoJSON, TCX or CSV has no place for them, so the converter doesn't read them. KML you write here has one line style, gold, the same for every track.",
    },
    {
      q: 'How do I open a CSV in Excel with the right accents?',
      a: 'The CSV is saved as UTF-8 with a byte order mark, which Excel and Numbers use to show accents correctly. Open it with File, Open, or drag it onto the app. If Excel still shows odd characters, use Data, From Text/CSV and choose UTF-8.',
    },
    {
      q: 'What is a KMZ file?',
      a: 'A KMZ is a KML file zipped up, often with icons or photos next to it. Google Earth saves them. The converter opens the KML inside, and saves KMZ as a zip holding just a doc.kml.',
    },
    {
      q: 'Why is TCX greyed out?',
      a: 'TCX is an activity format, and it needs a time on every point. A route from a planning tool, or a file that lost its times, has none, so TCX is off for it. GPX, KML, GeoJSON and CSV still work.',
    },
  ],

  og: {
    title: 'GPX converter: KML, KMZ, GeoJSON, TCX, CSV, never uploaded',
    description:
      'Drop a GPS file, check it on the map, and save it as GPX, KML, KMZ, GeoJSON, TCX or CSV. It all happens in your browser.',
  },
  tool: {
    name: 'Traceata GPS File Converter',
    requirements: 'Requires a browser with WebGL for the map',
  },
  steps: [
    { title: 'Pick the file.', body: 'GPX, KML, KMZ, GeoJSON, TCX or CSV; the format is detected for you.' },
    { title: 'Check the map.', body: 'It shows what was read.' },
    { title: 'Choose the new format.', body: "Notes tell you what doesn't carry over." },
    { title: 'Download.', body: 'The new file is saved on your device.' },
  ],
  privacy: [
    'The converter reads your file in your browser. It is never uploaded, stored or sent anywhere.',
    "Your original file isn't changed. Download saves a new file.",
    'To draw the map, your browser loads map tiles from <a href="https://openfreemap.org/">OpenFreeMap</a>. The tile server sees which area you are looking at, never your file.',
  ],
  app: {
    heading: 'Bring your tracks into a trip journal',
    body: 'Traceata, our iPhone app, imports GPX, KML and FIT files, and keeps each trip on your phone with its photos and notes. No account.',
  },
  kicker: 'Free GPS file converter',
  heading: 'Convert GPX, KML, GeoJSON, TCX and CSV.',
  dek: 'Move a track between apps, maps and spreadsheets. The file is converted here in your browser and never leaves your device.',
  toolLabel: 'GPS file converter',
  howToHeading: 'How to convert a GPS file',
  dropTitle: 'Drop a GPS file to convert',
  dropButton: 'Choose a file',
  dropFine: 'GPX, KML, KMZ, GeoJSON, TCX or CSV. Your file is read in this browser and never uploaded.',
  reference: {
    heading: 'What each format keeps',
    intro:
      "Every format keeps the line of a track. They differ in what else they can hold, so the Export tab lists what won't carry over before you download.",
    /** The table's accessible name (the table scrolls sideways on a phone). */
    regionLabel: 'What each format keeps',
    formatColumn: 'Format',
    columns: ['Tracks', 'Times', 'Elevation', 'Waypoints', 'Sensor data'],
    yes: 'Yes',
    no: 'No',
  },
};

export type GpxConverterCopy = typeof copy;
export default copy;
