// Words of the "Scenic alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';

const faqs: Faq[] = [
  {
    q: 'Is there a Scenic alternative without an account?',
    a: 'Traceata records your motorcycle rides with no account at all. It has no servers, so your rides, photos and routes stay on your iPhone.',
  },
  {
    q: 'Can I import and export GPX without a subscription?',
    a: 'Yes. In Traceata, importing GPX, KML and FIT files and exporting your rides as GPX, KML or FIT are free. Scenic lists GPX import and export as Scenic Premium features.',
  },
  {
    q: 'Can I move my rides and routes from Scenic to Traceata?',
    a: 'Yes, as GPX files. Export them from Scenic, which needs Scenic Premium, then import the rides into Traceata from the Trips tab. A route you planned can come in as a plan, ready to follow.',
  },
  {
    q: 'Does Traceata find curvy roads like Scenic?',
    a: 'No. Traceata builds the route between the stops you set with Apple Maps, and can follow it turn by turn while you record. It has no curvy or beauty routing and no public route database. Scenic does both.',
  },
  {
    q: 'Can I make a video of my ride?',
    a: 'Yes. Any ride can become a short video where the route draws itself and your photos pop up where you took them, made on your iPhone. A free video is tall, 15 seconds and 1080p; the unlock adds other formats, up to 60 seconds and 4K.',
  },
  {
    q: 'Will it keep recording behind my navigation app?',
    a: 'Yes. Press Record and put the phone away. Traceata keeps recording in the background, even with another app on screen, and shows your ride on the Lock Screen and in the Dynamic Island.',
  },
  {
    q: 'Does Traceata cost money?',
    a: 'You can keep up to 5 rides and 5 planned routes free, forever. One payment unlocks unlimited rides and routes and full videos. No subscription.',
  },
];

const copy = {
  title: 'Scenic Alternative: Private Ride Log, No Account | Traceata',
  description:
    'Looking for a Scenic alternative? Traceata records your motorcycle rides on your iPhone, with free GPX import and export and ride videos. No account.',
  og: {
    title: 'A private Scenic alternative: your rides, kept on your iPhone',
    description:
      'Record rides with no account. Free GPX import and export, and ride videos with your photos, made on your iPhone.',
  },
  kicker: 'Scenic alternative',
  h1: 'A private Scenic alternative for logging your rides.',
  dek: "Traceata records your motorcycle rides and keeps each one as a page you can reread: the route, your photos where you took them, and the numbers. There's no account, GPX import and export are free, and everything stays on your iPhone.",
  /** The month the claims about Scenic were last checked; shown in the template's sentences. */
  checked: 'December 2026',
  /** What Scenic does that Traceata doesn't. */
  strengths: [
    'Curvy and beauty route generation, and random round trips (Scenic Premium).',
    'A database of public routes shared by other riders.',
    'Offline maps, safety camera alerts, and road closures and incidents (Scenic Premium).',
    'Apple CarPlay, and an Android app.',
  ],
  /** The comparison table: row label, then Scenic's cell and Traceata's cell. */
  rows: [
    {
      label: 'Account',
      other: "A Scenic account, created in the app; your data is kept in Scenic's database",
      traceata: 'None, ever',
    },
    {
      label: 'Data linked to you (App Store privacy details)',
      other: 'Precise location, email, your content, user ID and usage data',
      traceata: 'None: Traceata has no servers and collects nothing',
    },
    {
      label: 'Data used to track you (App Store privacy details)',
      other: 'Identifiers',
      traceata: 'None',
    },
    {
      label: 'GPX import and export',
      other: 'Scenic Premium',
      traceata: 'Free: GPX, KML and FIT',
    },
    {
      label: 'Following a planned route',
      other: 'Follow-the-line free; turn-by-turn with Scenic Premium',
      traceata: 'Turn by turn; 5 planned routes free',
    },
    {
      label: 'Your photos',
      other: 'Add photos during your rides',
      traceata: 'Photos from your library land on the route by themselves, and can become a ride video',
    },
    {
      label: 'Price',
      other: 'Free, with a Scenic Premium subscription',
      traceata: 'Keep 5 rides free, or pay once',
    },
  ],
  /** HTML. */
  moveSteps: [
    "<b>Export from Scenic.</b> Export your recorded rides and planned routes as GPX. Scenic's premium page lists export as a Scenic Premium feature.",
    '<b>Import your rides.</b> In Traceata, tap Import on the Trips tab and pick the files, or open them from Files, Mail or AirDrop. Each ride becomes a trip, and photos you took during it join it on the map. <a href="/blog/import-gpx-fit-apple-health/">More on imports</a>.',
    "<b>Bring your routes too.</b> On the Plans tab, choose Import a route. It's ready to follow turn by turn on your next ride.",
  ],
  faqs,
  /** Where the claims about Scenic come from. Keep each url as it is. */
  sources: [
    {
      label: 'Scenic Premium: free and premium features',
      url: 'https://scenic.app/premium/',
    },
    {
      label: 'Scenic Motorcycle Navigation on the App Store, including App Privacy',
      url: 'https://apps.apple.com/app/id1089668246',
    },
    {
      label: 'Scenic privacy policy',
      url: 'https://scenic.app/privacy-policy',
    },
    {
      label: 'Scenic web app sign-in ("Create one in the Scenic mobile app")',
      url: 'https://scenicapp.space',
    },
  ],
  /** The page's own feature sections, keyed by section. alt describes the screenshot; paragraphs and more are HTML. */
  features: {
    riders: {
      alt: 'Recording at night: a 3D map with a turn banner, the arrival time, and Pause and Add note buttons',
      heading: 'Built to ride with',
      paragraphs: [
        "Pick Motorcycle Touring or Adventure Motorcycling (ADV), press Record and put the phone away. Traceata keeps going behind your navigation app, with the ride on the Lock Screen and in the Dynamic Island. Plan a day out by setting your stops: Traceata builds the road route with Apple Maps, and once it's built, following it works offline.",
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

export type ScenicAlternativeCopy = typeof copy;
export default copy;
