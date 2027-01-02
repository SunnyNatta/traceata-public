import type { Faq } from '../../../site';

const faqs: Faq[] = [
  {
    q: 'What is a good road trip tracker for iPhone?',
    a: 'Traceata records your road trip and keeps it as a journal page: the route on a map, the photos you took where you took them, your notes, and how far you went. It needs no account and keeps everything on your iPhone.',
  },
  {
    q: 'How do I record a road trip of several days?',
    a: 'Choose Multi-day adventure and tap Record on the first morning. It records the whole trip as one, town to town, on about 5% battery a day while you stay put, and around 15% on a full day of driving. Tap Finish on the last evening.',
  },
  {
    q: "And a single day's drive in full detail?",
    a: 'Pick Motoring / Overland Road Trips. GPS stays fully on from Record to Finish, so the line follows every bend in the road.',
  },
  {
    q: 'Will my photos be on the map?',
    a: 'Yes. Photos you take with any camera app appear on the route where you took them. They stay in your Photos library and are never uploaded.',
  },
  {
    q: 'Can I turn the road trip into a video?',
    a: 'Yes. The route draws itself across the map and your photos pop up where you took them, made on your iPhone. A free video is tall, 15 seconds and 1080p; the unlock adds square and widescreen, up to 60 seconds, 4K and satellite maps.',
  },
  {
    q: 'Can I share the trip without an account?',
    a: 'Yes. Send the video or a photo set, a cover and slides made from your photos, with any app. You can also export the route as GPX, KML or FIT. Nothing is shared unless you send it.',
  },
  {
    q: 'Is it free?',
    a: 'You can keep up to 5 trips free, forever, and a Multi-day adventure counts as one, however many weeks it runs. One payment unlocks unlimited trips and full videos. No subscription.',
  },
];

const copy = {
  title: 'Road Trip Tracker and Journal for iPhone | Traceata',
  description:
    'Record a road trip on iPhone, one day or several weeks: your route town to town, your photos where you took them, and a video to share. No account.',
  heroAlt:
    'A Traceata trip page for a 122 km drive along the Montenegro coast and up to Lake Skadar, with seven photos pinned along the route',
  og: {
    title: 'A road trip tracker and journal for iPhone',
    description: 'Your road trip on one map, with your photos where you took them, and a video to share. No account.',
  },
  kicker: 'Road trips',
  h1: 'Your road trip on one map, with every photo where you took it.',
  dek: "Record a day's drive or a month on the road. Traceata draws your route, puts your photos along it, and turns it into a video to share when you're home. No account, and it all stays on your iPhone.",
  /** The category and activity names are the app's own words. */
  activityShotAlt:
    "Traceata's activity picker at Motorized and Powersports, with Motoring and Overland Road Trips, Bus Touring and Multi-day adventure",
  activitiesIntro: 'Pick how closely to follow the trip on Record.',
  /** `name` is the app's own activity name. */
  activities: [
    {
      name: 'Motoring / Overland Road Trips',
      detail: 'a day of driving in full detail, from highway cruises to overlanding.',
    },
    {
      name: 'Multi-day adventure',
      detail: 'a trip of days or weeks as one, from town to town, on very little battery.',
    },
    { name: 'Motorcycle Touring', detail: 'the same road trip, on two wheels.' },
  ],
  stepsHeading: 'How a road trip goes',
  steps: [
    '<b>Plan the day, if you like.</b> Set your stops on the Plans tab and Traceata builds the road route with Apple Maps, to follow turn by turn.',
    '<b>Tap Record and drive.</b> Set Location to Always and keep your maps app on screen if you use one. Traceata records behind it.',
    '<b>Stop for photos.</b> Take them with any camera app, and add a note to remember the diner, the viewpoint or the flat tyre.',
    "<b>Tap Finish when you arrive.</b> On a Multi-day adventure, that's the last evening of the trip.",
    '<b>Share it.</b> Make a <a href="/trip-video/">video</a> or a photo set, and send it to whoever was in the car.',
  ],
  faqs,
  related: [
    { href: '/blog/multi-day-adventure/', title: 'Multi-day trips', text: 'A week on the road as one trip.' },
    {
      href: '/blog/salar-de-uyuni-ten-years-later/',
      title: 'A trip, ten years later',
      text: 'The Salar de Uyuni, reread in Traceata.',
    },
    { href: '/trip-video/', title: 'Trip videos', text: 'Your route and photos as a short film.' },
    { href: '/polarsteps-alternative/', title: 'Coming from Polarsteps', text: 'A travel journal with no account.' },
  ],
  /** The example video, described to search engines (JSON-LD VideoObject). */
  video: {
    name: 'A day on the Montenegro coast: a road trip video made with Traceata',
    description:
      'A 122 km drive from the Adriatic coast up to Lake Skadar in Montenegro: the route draws itself on the map and the photos from the day pop up where they were taken. Made on iPhone with Traceata.',
  },
  example: {
    heading: "A day's drive in Montenegro",
    alt: 'The Montenegro road trip video: the route draws itself along the coast and inland while photos pop up where they were taken',
    caption:
      'Tall, 15 seconds of route plus the title and closing map, 1080p on the standard map: the settings a free video uses.',
    /** HTML. */
    body: '122 km by car, from the Adriatic coast up the mountain road and down to Lake Skadar, made into a video in Traceata.',
  },
  page: {
    alt: 'The Montenegro trip page scrolled to its photos: the coast seen from the mountain road, and the car parked on a bend below a rock face',
    heading: 'The trip, kept as a page',
    /** HTML. */
    body: "Back home, the whole road trip is on one map, with your photos pinned where you stopped. Read it chapter by chapter, stop by stop. Years later, it's still on your phone, and still yours.",
    more: { href: '/blog/salar-de-uyuni-ten-years-later/', label: 'A trip page, ten years later →' },
  },
  weeks: {
    /** "Share as Photo Set" is the app's own button name. */
    alt: 'Share as Photo Set for the Montenegro trip: a collage cover with the route map, slides of the coast photos, and five of the seven photos picked',
    heading: 'Weeks on the road, one trip',
    /** HTML. */
    body: "A Multi-day adventure records a long trip from the first morning to the last evening as a single trip, and stops using location while you're parked. When you're home, send a photo set, a cover with the route and slides of your photos, to everyone who came along.",
    more: { href: '/blog/multi-day-adventure/', label: 'How to record a multi-day trip →' },
  },
};

export type RoadTripTrackerCopy = typeof copy;
export default copy;
