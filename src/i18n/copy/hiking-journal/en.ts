import type { Faq } from '../../../site';

const faqs: Faq[] = [
  {
    q: 'What is a good hiking journal app for iPhone?',
    a: 'Traceata records your hikes and keeps each one as a journal page: the route on a map, the photos you took where you took them, your notes, and the elevation profile. It needs no account and keeps everything on your iPhone.',
  },
  {
    q: 'Can I see my hike with my photos on the map?',
    a: 'Yes. Take photos with any camera app during the hike. When you open it in Traceata, the photos from your library taken during the hike are on the route where you took them. They stay in your Photos library and are never uploaded.',
  },
  {
    q: 'Does it show elevation?',
    a: 'Yes. Each hike has an elevation profile you can scrub along, with the highest and lowest points and how much you climbed.',
  },
  {
    q: 'I record hikes with my Apple Watch. Can I use those?',
    a: 'Yes. Import Apple Watch workouts from Apple Health, by hand or automatically for the kinds you choose. Each one becomes a hike in Traceata with your photos on its route. Importing from Health is free.',
  },
  {
    q: 'Can I plan a hike and follow it?',
    a: 'Yes. Set the points you want to pass and Traceata builds a walking route with Apple Maps, or import a trail from a GPX, KML or FIT file. Follow it while you record; once a route is built, following it works offline.',
  },
  {
    q: 'How long will my hike take?',
    a: 'Planning a day hike? Try the hiking time calculator, which works out your walking time from the distance and the climb, or from a GPX of the route.',
    link: { href: '/hiking-time-calculator/', label: 'Open the hiking time calculator' },
  },
  {
    q: 'What about a hike over several days?',
    a: 'Pick Backpacking to record it in full detail. For a long trek of a week or more, where battery matters more than every switchback, a Multi-day adventure records the whole journey as one trip on about 5% battery a day while you stay put.',
  },
  {
    q: 'Is it free?',
    a: 'You can keep up to 5 hikes free, forever. One payment unlocks unlimited hikes and full videos. No subscription.',
  },
];

const copy = {
  title: 'Hiking Journal for iPhone: Your Hikes With Photos | Traceata',
  description:
    'Record your hikes on iPhone and keep each one as a journal page: the route, elevation, and your photos where you took them. No account, no upload.',
  og: {
    title: 'A private hiking journal for iPhone',
    description: 'Your hikes with their route, elevation and the photos you took along the way, kept on your iPhone.',
  },
  heroAlt:
    'A Traceata trip page for a 6 km hike around Machu Picchu, with three photos pinned on the trail below Huayna Picchu',
  kicker: 'Hiking',
  h1: 'A hiking journal that keeps your photos on the trail.',
  dek: 'Record a hike, or bring one in from your Apple Watch. Traceata keeps it as a page you can reread: the trail on a map, the photos you took where you took them, the elevation, and your notes. No account, and no upload.',
  /** The category and activity names are the app's own words. */
  activityShotAlt:
    "Traceata's activity picker at Foot and Ground: Backpacking, Climbing, Hiking, Nordic Walking, Road Running and Rock Scrambling",
  activitiesIntro:
    'Traceata has activities for being on foot. Pick one on Record; it sets how closely your route is followed.',
  /** `name` is the app's own activity name. */
  activities: [
    { name: 'Hiking', detail: 'on-trail forest, mountain and backcountry hiking.' },
    { name: 'Backpacking', detail: 'multi-day wilderness trekking, carrying your gear.' },
    { name: 'Trail Running', detail: 'off-road running over natural terrain.' },
    { name: 'Walking & Urban Exploration', detail: 'city roaming, park walks and sightseeing.' },
  ],
  stepsHeading: 'How a hike goes',
  steps: [
    '<b>Plan it, if you like.</b> Set the points you want to pass on the Plans tab and Traceata builds a walking route, or import a trail from a GPX file.',
    '<b>Tap Record at the trailhead.</b> Set Location to Always and put the phone away. Traceata keeps recording with the screen off.',
    '<b>Take photos as you go.</b> Use any camera app. Tap Add note to pin a thought to a viewpoint or a junction.',
    '<b>Glance when you want.</b> The compass, time en route, or the live map.',
    '<b>Tap Finish at the end.</b> The hike is saved with its route, distance, time and elevation, and your photos where you took them.',
  ],
  faqs,
  related: [
    {
      href: '/blog/import-gpx-fit-apple-health/',
      title: 'Apple Watch hikes',
      text: 'Your Apple Health routes with your photos.',
    },
    { href: '/strava-alternative/', title: 'Coming from Strava', text: 'A journal instead of a feed.' },
    { href: '/alltrails-alternative/', title: 'Coming from AllTrails', text: 'Bring your recorded hikes with you.' },
    { href: '/trip-video/', title: 'Trip videos', text: 'Your hike and photos as a short film.' },
  ],
  page: {
    /** 12:54 PM is the time shown in the screenshot. */
    alt: 'The Machu Picchu hike read like a diary: a chapter at 12:54 PM with the Inca terraces falling into the valley and a photo taken in the ruins',
    heading: 'A page for every hike',
    /** HTML. */
    body: "Traceata groups your photos into chapters along the way, so a hike reads like a diary: the start, the climb, the view from the top. Your notes sit where you wrote them. Years later, it's still there, on your phone.",
    more: { href: '/private-trip-journal/', label: 'What private means in Traceata →' },
  },
  elevation: {
    alt: "The hike's elevation profile, from 2,384 m down to about 2,000 m over 6 km, above the first of its three photos, a llama in front of the ruins",
    heading: 'Every climb, on the profile',
    /** HTML, one string per paragraph. */
    body: [
      'Scrub along the elevation profile to see how high you were at any point, and how fast you went. The hike shows its highest and lowest points and how much you climbed in all. Used to thinking in pace? <a href="/pace-speed-converter/">Convert your pace to km/h</a>.',
      'Turn a hike into a <a href="/trip-video/">video where your photos pop up along the trail</a>, or export it as GPX, KML or FIT.',
    ],
  },
};

export type HikingJournalCopy = typeof copy;
export default copy;
