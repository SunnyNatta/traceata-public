// Words of the "Google Maps Timeline alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';

const faqs: Faq[] = [
  {
    q: 'What is a private alternative to Google Maps Timeline?',
    a: 'Traceata records the trips you choose and keeps them on your iPhone, with your photos and notes on the route. It needs no account. Unlike Timeline it does not log your days on its own: you press Record.',
  },
  {
    q: 'Does Traceata track me all day like Timeline?',
    a: 'No. It records from when you press Record until you press Finish. For a holiday, Multi-day adventure records the whole trip as one, for days or weeks, and is built to use about 5% battery a day when you are mostly staying put.',
  },
  {
    q: 'How do I export my Timeline on an iPhone?',
    a: "In the Google Maps app, tap your profile picture, then Settings, then Location & Privacy, and tap Export Timeline data. Google saves it as location-history.json. The menus can change, so check Google's help page if yours look different.",
    link: {
      href: 'https://support.google.com/maps/answer/6258979',
      label: 'Manage your Google Maps Timeline (Google Maps Help)',
    },
  },
  {
    q: 'Can I import my Timeline into Traceata?',
    a: 'One trip at a time, as GPX. Open your export in the free Location History viewer on this site, find a trip or a day, press Save as GPX and import that file into Traceata. The app does not open the Timeline file itself.',
  },
  {
    q: 'Will I lose my Timeline if I delete Google Maps?',
    a: "Google's help page says deleting Google Maps, or resetting the phone to factory settings, deletes the Timeline data on that device. Turn on its encrypted backup or export a copy first.",
  },
  {
    q: 'Does Traceata cost money?',
    a: 'Traceata is free to download and you can keep up to 5 trips free, forever. One payment unlocks unlimited trips and full videos. There is no subscription.',
  },
  {
    q: 'Is Traceata on Android?',
    a: 'No. Traceata is for iPhone only.',
  },
];

const copy = {
  title: 'Google Maps Timeline Alternative for iPhone | Traceata',
  description:
    'A private Google Maps Timeline alternative: Traceata records the trips you choose, with photos and notes, on your iPhone. No account. Bring old trips as GPX.',
  og: {
    title: 'A Google Maps Timeline alternative for the trips that matter',
    description: 'Record the trips you choose, with your photos on the route. No account, and it stays on your iPhone.',
  },
  kicker: 'Google Maps Timeline alternative',
  h1: 'A Google Maps Timeline alternative for the trips that matter.',
  dek: "Timeline logs where you've been. Traceata keeps the trips you want to remember: you press Record, and the route, your photos and your notes become a page you can reread. There's no account, and it stays on your iPhone.",
  /** The month the claims about Google Maps Timeline were last checked; shown in the template's sentences. */
  checked: 'December 2026',
  /** What Google Maps Timeline does that Traceata doesn't. */
  strengths: [
    'Recording on its own, every day, without you starting anything.',
    'Naming the places you visited, and sorting them by places, cities and countries.',
    'An encrypted backup on Google’s servers that you can bring to a new phone.',
    'An Android app.',
  ],
  /** The comparison table: row label, then Google Maps Timeline's cell and Traceata's cell. */
  rows: [
    {
      label: 'What it records',
      other: 'Your visits and routes, automatically, once Timeline is on',
      traceata: 'The trips you choose, from Record to Finish',
    },
    {
      label: 'Account',
      other: 'A Google account',
      traceata: 'None, ever',
    },
    {
      label: 'Where it is kept',
      other: 'On each signed-in device, with an optional encrypted backup on Google’s servers',
      traceata: 'On your iPhone, with a full backup to a file you keep',
    },
    {
      label: 'If you delete the app',
      other: 'The Timeline on that device is deleted; a backup can be imported again',
      traceata: 'The trips in the app are deleted; a backup file you saved can be opened again',
    },
    {
      label: 'Data linked to you (App Store privacy details)',
      other:
        'For all of Google Maps: location, contact info, contacts, search and browsing history, photos, purchases, identifiers, usage and more',
      traceata: 'None: Traceata has no servers and collects nothing',
    },
    {
      label: 'Export',
      other: 'One JSON file with your Timeline',
      traceata: 'GPX, KML or FIT for each trip',
    },
    {
      label: 'Price',
      other: 'Free',
      traceata: 'Keep 5 trips free, or pay once',
    },
  ],
  moveHeading: 'Bring your best Timeline trips with you',
  /** HTML. */
  moveSteps: [
    '<b>Export your Timeline.</b> In Google Maps on your iPhone, tap your profile picture, then Settings, then Location &amp; Privacy, and tap Export Timeline data. Save it to Files.',
    '<b>Open it in the free <a href="/location-history-viewer/">Location History viewer</a>.</b> It reads the file in your browser and never uploads it. Pick a year and find your trips.',
    '<b>Save a trip as GPX and import it.</b> Press Save as GPX, then tap Import on the Trips tab in Traceata. Photos you took during the trip join it on the map. The route is only as detailed as what Timeline recorded.',
  ],
  faqs,
  /** Where the claims about Google Maps Timeline come from. Keep each url as it is. */
  sources: [
    {
      label: 'Google Maps help: manage your Google Maps Timeline (iPhone and iPad)',
      url: 'https://support.google.com/maps/answer/6258979?hl=en&co=GENIE.Platform%3DiOS',
    },
    {
      label: 'Google Maps on the App Store, including App Privacy',
      url: 'https://apps.apple.com/us/app/google-maps/id585027354',
    },
  ],
  /** The page's own feature sections, keyed by section. alt describes the screenshot; paragraphs and more are HTML. */
  features: {
    chosen: {
      alt: 'A trip page in Traceata: a handwritten-style note, That was an epic 3-day adventure!, above photos of railway tracks taken at 11:57 AM',
      heading: 'Your trips, not your every move',
      paragraphs: [
        "Most days don't need a record. The ones that do deserve more than a line on a map. Press Record when you set off and Traceata keeps the route, places your photos where you took them and saves your notes beside them.",
      ],
      more: '<a href="/private-trip-journal/">What private means in Traceata →</a>',
    },
    holiday: {
      alt: 'The Montenegro trip page scrolled to its photos: the coast seen from the mountain road, and the car parked on a bend below a rock face',
      heading: 'Press Record once for the whole holiday',
      paragraphs: [
        'Choose Multi-day adventure and the trip records as one, for days or weeks. It stops using location while you stay put, to save battery. Tap Finish on the last evening and the holiday is one page. <a href="/blog/multi-day-adventure/">How multi-day trips work →</a>',
      ],
    },
  },
};

export type GoogleMapsTimelineAlternativeCopy = typeof copy;
export default copy;
