// Words of the "REVER alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';

const faqs: Faq[] = [
  {
    q: 'Is there a REVER alternative without an account or a subscription?',
    a: 'Traceata records motorcycle rides with no account at all, and it has no subscription: you can keep up to 5 trips free, and one payment unlocks unlimited trips. Your rides stay on your iPhone.',
  },
  {
    q: 'Can I move my rides from REVER to Traceata?',
    a: "Yes, as GPX files. REVER's FAQ says Pro members can export rides as GPX from the REVER website, including a bulk export. Import those files into Traceata from the Trips tab, or open them from Files or AirDrop.",
  },
  {
    q: 'Does Traceata plan twisty routes like REVER?',
    a: 'No. Traceata lets you draw a route with stops on the map and follow it turn by turn, or open it in Apple Maps, but it has no curvy-road routing engine or curated road recommendations. REVER does both.',
  },
  {
    q: 'Can I make a video of my ride?',
    a: 'Yes. Any ride can become a short video where the route draws itself and your photos pop up where you took them. It is made on your iPhone. A free video is tall, 15 seconds and 1080p; the unlock adds other formats, up to 60 seconds and 4K.',
  },
  {
    q: 'Will it record a long tour over several days?',
    a: "Yes. A Multi-day adventure records a tour of days or weeks as one trip, using about 5% battery a day while you are not moving. For a single day's ride in full detail, use Motorcycle Touring or Adventure Motorcycling.",
  },
  {
    q: 'Does it keep recording behind my navigation app?',
    a: 'Yes. Press Record and put the phone away; Traceata keeps recording in the background, even with another navigation app on screen, and shows your ride on the Lock Screen and in the Dynamic Island.',
  },
  {
    q: 'Is Traceata on Android?',
    a: 'No. Traceata is for iPhone only.',
  },
];

const copy = {
  title: 'REVER Alternative Without an Account or Subscription | Traceata',
  description:
    'Looking for a REVER alternative? Traceata records your rides and keeps them on your iPhone, with ride videos and GPX export. No account, no subscription.',
  og: {
    title: 'A private REVER alternative: your rides, kept on your iPhone',
    description:
      'Record rides with no account and no subscription. Turn them into videos with your photos, and export GPX any time.',
  },
  kicker: 'REVER alternative',
  h1: 'A private REVER alternative for keeping your rides.',
  dek: "Traceata records your motorcycle rides and keeps each one as a journal page: the route, your photos where you took them, and the numbers. There's no account to sign into and no subscription. Your rides stay on your iPhone.",
  /** The month the claims about REVER were last checked; shown in the template's sentences. */
  checked: 'December 2026',
  /** What REVER does that Traceata doesn't. */
  strengths: [
    'A riding community, where riders share their adventures and compete in challenges.',
    'Route planning built for riders: twisty-road routing and an off-road planner.',
    'Curated road recommendations (Butler Maps, with REVER Pro).',
    'Offline maps, weather radar and alerts, and LiveRIDE texts to a contact when you start and finish (REVER Pro).',
    'An Android app.',
  ],
  /** The comparison table: row label, then REVER's cell and Traceata's cell. */
  rows: [
    {
      label: 'Account',
      other: 'A REVER account; rides sync to devices signed into it',
      traceata: 'None, ever',
    },
    {
      label: 'Data linked to you (App Store privacy details)',
      other: 'Email, precise location, contacts, photos and videos, identifiers, usage data',
      traceata: 'None: Traceata has no servers and collects nothing',
    },
    {
      label: 'Ride videos with your photos',
      other: 'Not offered; you share a link or an image of the ride',
      traceata: 'Made on your iPhone',
    },
    {
      label: 'GPX export',
      other: 'REVER Pro, from the REVER website',
      traceata: 'GPX, KML or FIT, from the app, free',
    },
    {
      label: 'Price',
      other: 'Free, with a REVER Pro subscription',
      traceata: 'Keep 5 trips free, or pay once',
    },
  ],
  /** HTML. */
  moveSteps: [
    "<b>Export from REVER.</b> On the REVER website, export your rides as GPX. REVER's FAQ says this needs REVER Pro and offers a bulk export for many rides at once.",
    '<b>Import into Traceata.</b> Tap Import on the Trips tab and pick the files, or open them from Files, Mail or AirDrop. Each ride becomes a trip with its route, distance and time. <a href="/blog/import-gpx-fit-apple-health/">More on imports</a>.',
    '<b>Watch your photos find their place.</b> If the GPX has times, photos from your library taken during the ride join it on the map.',
  ],
  faqs,
  /** Where the claims about REVER come from. Keep each url as it is. */
  sources: [
    {
      label: 'REVER FAQ (rever.co/faqs)',
      url: 'https://www.rever.co/faqs',
    },
    {
      label: 'REVER on the App Store, including App Privacy',
      url: 'https://apps.apple.com/us/app/rever-discover-map-navigate/id975571447',
    },
  ],
  /** The page's own feature sections, keyed by section. alt describes the screenshot; paragraphs and more are HTML. */
  features: {
    riders: {
      alt: 'Recording at night: a 3D map with a turn banner, the arrival time, and Pause and Add note buttons',
      heading: 'Built to ride with',
      paragraphs: [
        'Pick Motorcycle Touring or Adventure Motorcycling (ADV), press Record and put the phone away. Traceata keeps going behind your navigation app, with the ride on the Lock Screen and in the Dynamic Island. Glance down for a big speedometer, a compass or the live map. Planning a day out? Draw the route with stops and follow it turn by turn, or open it in Apple Maps.',
      ],
      more: 'Touring for a week? <a href="/blog/multi-day-adventure/">Record the whole trip as one adventure →</a>',
    },
    rideVideo: {
      alt: 'Selected photos for a trip video, picked for you, with the hint Tap to remove, touch and hold to view',
      heading: 'Your ride as a video, with your photos',
      paragraphs: [
        'Back home, turn the ride into a short film: the route draws itself across the map and the photos you took along the way pop up where you stopped. Traceata picks the photos and renders the video on your iPhone, with no upload. <a href="/trip-video/">How trip videos work →</a>',
      ],
    },
  },
};

export type ReverAlternativeCopy = typeof copy;
export default copy;
