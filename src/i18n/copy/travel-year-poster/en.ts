const copy = {
  title: 'Your Year of Trips as a Poster, From GPX | Traceata',
  description:
    'Turn a year of GPX files into a poster of every route with your distance, climb, days on the move and countries. Free, private, in your browser.',
  faqs: [
    {
      q: 'Are my files uploaded?',
      a: 'No. The tool reads your GPX files in your browser, on your own device, and draws the poster there too. Nothing is uploaded, stored or sent anywhere, and nothing is kept once you close the page. No map service is used.',
    },
    {
      q: 'Where do the borders come from?',
      a: 'From Natural Earth, a public domain map dataset: countries, and the states, provinces or counties inside them. The borders come with this site and are simplified, so they are drawn on your device and the page asks no map service for anything. The regions of a country are only loaded once one of your tracks crosses it.',
    },
    {
      q: 'What counts as a region?',
      a: 'The first level inside a country, as Natural Earth draws it: states in the United States, provinces in Canada, Länder in Germany. Some countries are split finer, so the United Kingdom shows counties and France shows departments. A region counts when at least 3 points of your simplified tracks fall inside it. When all your trips stay in one country, the poster names your regions instead of the country.',
    },
    {
      q: "Why isn't a country I passed through listed?",
      a: 'A country is listed when at least 3 points of your simplified tracks fall inside it, so a road that only touches a border does not add its neighbour. The borders are simplified too, so a very small country, or a short stretch near a coast, can be missed.',
    },
    {
      q: 'Can I make a poster of all my years?',
      a: 'Yes. Choose All years in the Year list. Files without times only appear there, because the tool cannot tell which year they belong to.',
    },
    {
      q: 'Which apps can export GPX files?',
      a: 'Most trackers and cycling or hiking apps can export a ride or a hike as GPX, usually from the activity page or the share menu. The Strava alternative page on this site shows one example of how to export and bring your rides over.',
    },
    {
      q: 'Can I print it?',
      a: 'Yes. The Print size is A3 portrait at 200 dpi (2339 × 3307 pixels), so it prints sharply at A3 and smaller. Square and Story are made for sharing on a screen.',
    },
  ],
  og: {
    title: 'Your year of trips on one poster',
    description:
      'Drop in your GPX files and get every route on one picture, with your totals and countries. It all happens in your browser: your files never leave your device.',
  },
  tool: { name: 'Traceata Travel Year Poster' },
  steps: [
    { title: 'Add your files.', body: 'Drop a year of GPX files, or several years.' },
    { title: 'Pick the year and the look.', body: 'Night or Paper; square, story or print size.' },
    { title: 'Check the numbers.', body: 'Totals, countries and regions come from the files themselves.' },
    { title: 'Download.', body: 'A PNG ready to share or print.' },
  ],
  privacy: [
    'Your files are read in your browser and never uploaded.',
    'The poster is drawn on your device. No map service is used, so nobody learns where you\u2019ve been.',
    'The start and end of each track are left out by default, so your home doesn\u2019t show.',
  ],
  app: {
    heading: 'Next year, keep every trip with its photos',
    body: 'Traceata, our iPhone app, records your trips and keeps them on your phone with your photos and notes, and turns them into short videos. No account.',
  },
  kicker: 'Free travel poster',
  heading: 'Your year of trips on one poster.',
  dek: 'Drop in your GPX files and get every route on one picture, with your distance, climb, days on the move and the countries you crossed. Made in your browser: your files never leave your device.',
  toolLabel: 'Travel year poster',
  howToHeading: 'How to make your travel poster',
  counted: {
    heading: 'How the numbers are counted',
    /** Each row is labelled with the poster's own label for that number (i18n/ui/poster totals). */
    rows: [
      { id: 'distance' as const, body: 'The distance between each pair of points in every file, added up.' },
      {
        id: 'climb' as const,
        body: 'The ups between points, ignoring changes under 3 meters, which are mostly GPS noise.',
      },
      {
        id: 'moving' as const,
        body: "From each file's first point to its last, added up. It only counts files that have times.",
      },
      {
        id: 'days' as const,
        body: "The different calendar days that have at least one point, in the time zone the file names, or your device's if it names none.",
      },
      { id: 'trips' as const, body: 'The number of files on the poster.' },
      {
        id: 'countries' as const,
        body: 'Countries with at least 3 points of your simplified tracks inside, listed in the order you first reached them.',
      },
      {
        id: 'regions' as const,
        body: 'States, provinces or counties with at least 3 points of your simplified tracks inside. When every trip stays in one country, Regions takes the place of Countries and the poster lists your regions.',
      },
    ],
    note: 'A total that would be 0 because your files have no times or no elevation is left off the poster.',
  },
  /** The tool itself (components/tools/TravelPoster.astro). */
  workspace: {
    dropTitle: 'Drop your GPX files here',
    dropButton: 'Choose GPX files',
    dropFine: 'Your files are read in this browser. They are never uploaded and nothing is kept.',
    addMore: 'Add more files',
    year: 'Year',
    titleLabel: 'Title',
    subtitle: 'Subtitle',
    look: 'Look',
    night: 'Night',
    paper: 'Paper',
    size: 'Size',
    square: 'Square',
    story: 'Story',
    print: 'Print',
    units: 'Units',
    kilometres: 'Kilometres',
    miles: 'Miles',
    nautical: 'Nautical',
    hide: 'Hide the start and end of each track',
    hideHint: "Leaves out 200 m at each end, so the poster doesn't show where you live.",
    download: 'Download poster (PNG)',
    share: 'Share…',
    preview: 'Poster preview',
    credit: 'Country and region borders: <a href="https://www.naturalearthdata.com/">Natural Earth</a>.',
  },
};

export type TravelYearPosterCopy = typeof copy;
export default copy;
