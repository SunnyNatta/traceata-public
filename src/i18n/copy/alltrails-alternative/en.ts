// Words of the "AllTrails alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';

const faqs: Faq[] = [
  {
    q: 'Is there an AllTrails alternative without an account?',
    a: 'Traceata records your hikes with no account at all. It has no servers and no community feed: your hikes, photos and notes stay on your iPhone. It does not have a trail database, so you bring the trail or plan the route yourself.',
  },
  {
    q: 'Can I export my own hikes from AllTrails for free?',
    a: "Yes, from the AllTrails website. AllTrails' help centre says members can export their own activities there in several file formats. Exporting in the mobile app, and exporting verified trails or custom routes, needs AllTrails Plus or Peak.",
  },
  {
    q: 'How do I move my AllTrails hikes to Traceata?',
    a: 'On the AllTrails website, open your profile, go to Activities, open a hike and choose Download route from its menu. Pick GPX Track, then import the file into Traceata from the Trips tab.',
  },
  {
    q: 'Can Traceata find trails near me?',
    a: 'No. Traceata has no trail database, reviews or trail conditions. Use AllTrails, a park website or a guidebook to choose the trail, and Traceata to record the day and remember it.',
  },
  {
    q: 'Can I follow a trail in Traceata?',
    a: 'Yes, if you have it as a GPX, KML or FIT file, or you can set the points you want to pass and Traceata builds a walking route with Apple Maps. Follow it while you record; once a route is built, following it works offline.',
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
  title: 'AllTrails Alternative: Private Hike Log, No Account | Traceata',
  description:
    'Want an AllTrails alternative for your own hikes? Traceata records them on your iPhone, with photos on the route and free GPX export. No account.',
  og: {
    title: 'A private AllTrails alternative for the hikes you keep',
    description:
      'Record your hikes with no account. Photos on the route, free GPX import and export, all on your iPhone.',
  },
  kicker: 'AllTrails alternative',
  h1: 'A private AllTrails alternative for the hikes you want to remember.',
  dek: "AllTrails helps you find a trail. Traceata keeps the day you had on it: the route, your photos where you took them, your notes and the climb. There's no account and no subscription, and it all stays on your iPhone.",
  /** The month the claims about AllTrails were last checked; shown in the template's sentences. */
  checked: 'December 2026',
  /** What AllTrails does that Traceata doesn't. */
  strengths: [
    'Finding a trail: more than 500,000 of them, with reviews, photos and conditions from other hikers.',
    'Offline trail and area maps, wrong-turn alerts and live sharing with friends and family (Plus or Peak).',
    'An advanced route builder (Peak) and community heatmaps (Plus or Peak).',
    'Sending routes to Garmin and COROS watches (Plus or Peak).',
    'An Android app and Wear OS support.',
  ],
  /** The comparison table: row label, then AllTrails's cell and Traceata's cell. */
  rows: [
    {
      label: 'Made for',
      other: 'Finding trails and navigating them',
      traceata: 'Recording your own hikes and rereading them',
    },
    {
      label: 'Account',
      other: 'An AllTrails account to keep and export your activities',
      traceata: 'None, ever',
    },
    {
      label: 'Who sees your hikes',
      other: 'You choose a privacy setting for each activity, such as followers or Only me',
      traceata: 'Only you. Nothing is shared unless you send it',
    },
    {
      label: 'Data linked to you (App Store privacy details)',
      other: 'Location, contact info, contacts, identifiers, usage data and diagnostics',
      traceata: 'None: Traceata has no servers and collects nothing',
    },
    {
      label: 'Exporting your own hikes',
      other: 'Free on the website; in the mobile app with Plus or Peak',
      traceata: 'Free in the app: GPX, KML or FIT',
    },
    {
      label: 'Exporting a trail or planned route',
      other: 'Plus or Peak, up to 10 files in 24 hours and 50 in 7 days',
      traceata: 'No trail database. Import a trail file you already have and follow it',
    },
    {
      label: 'Price',
      other: 'Free with occasional ads, or a yearly Plus or Peak subscription',
      traceata: 'Keep 5 trips free, or pay once',
    },
  ],
  /** HTML. */
  moveSteps: [
    '<b>Download your hikes from the AllTrails website.</b> On a computer, sign in, open your profile and go to Activities. Open a hike, choose Download route from the three-dot menu and pick GPX Track. This is free for your own activities. To look at a file first, open it in the free <a href="/gpx-viewer/">GPX viewer</a>.',
    '<b>Import into Traceata.</b> Tap Import on the Trips tab and pick the files, or open them from Files, Mail or AirDrop. If a file has times, photos you took during the hike join it on the map. Without the unlock Traceata keeps 5 trips, so start with your favourites. <a href="/blog/import-gpx-fit-apple-health/">More on imports</a>.',
    '<b>Recorded with an Apple Watch?</b> If the hike is a workout in Apple Health, bring it in from there with no files at all.',
  ],
  faqs,
  /** Where the claims about AllTrails come from. Keep each url as it is. */
  sources: [
    {
      label: 'AllTrails help: downloading and exporting files',
      url: 'https://support.alltrails.com/hc/en-us/articles/37230403315476-Downloading-and-exporting-files-from-AllTrails',
    },
    {
      label: 'AllTrails help: the benefits of premium membership',
      url: 'https://support.alltrails.com/hc/en-us/articles/43589223010708-The-benefits-of-AllTrails-premium-membership',
    },
    {
      label: 'AllTrails help: who can see my uploaded photos',
      url: 'https://support.alltrails.com/hc/en-us/articles/4409891648148-Who-can-see-my-uploaded-photos',
    },
    {
      label: 'AllTrails on the App Store, including App Privacy',
      url: 'https://apps.apple.com/us/app/alltrails-hike-bike-run/id405075943',
    },
  ],
  /** The page's own feature sections, keyed by section. alt describes the screenshot; paragraphs and more are HTML. */
  features: {
    after: {
      alt: 'The Machu Picchu hike read like a diary: a chapter at 12:54 PM with the Inca terraces falling into the valley and a photo taken in the ruins',
      heading: 'For after the trail',
      paragraphs: [
        "A finished hike becomes a page you can reread: the route on a map, the photos you took along the way placed where you took them, your notes, and the day stop by stop. There's nothing to review and no one to follow.",
        'Planning one? <a href="/hiking-time-calculator/">Estimate your hiking time</a> in your browser, free and with no account.',
      ],
      more: '<a href="/hiking-journal/">How Traceata works for hiking →</a>',
    },
    both: {
      alt: "The hike's elevation profile, from 2,384 m down to about 2,000 m over 6 km, above a photo of a llama in front of the ruins",
      heading: 'You can use both',
      paragraphs: [
        'Choose the trail in AllTrails, then press Record in Traceata and put the phone away. It keeps recording in the background, even with another app on screen. Afterwards the climb, the distance and your photos are on your phone, and you can export the track whenever you like.',
      ],
    },
  },
};

export type AllTrailsAlternativeCopy = typeof copy;
export default copy;
