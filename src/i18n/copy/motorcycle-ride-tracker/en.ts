import type { Faq } from '../../../site';

const faqs: Faq[] = [
  {
    q: 'What is a good private motorcycle ride tracker for iPhone?',
    a: 'Traceata records your rides with no account and keeps them on your iPhone. Each ride is saved with its route, distance, time, speed and elevation, and the photos you took along the way appear on the map where you took them.',
  },
  {
    q: 'Does it keep recording while I use a navigation app?',
    a: 'Yes. Press Record and put the phone away. With Location set to Always, Traceata records in the background, behind any navigation app, and shows the ride on the Lock Screen and in the Dynamic Island.',
  },
  {
    q: 'Can I plan a ride and follow it?',
    a: 'Yes. Set your stops and Traceata builds the road route with Apple Maps; follow it turn by turn while you record. Once a route is built, following it works offline. You can also import a route from a GPX, KML or FIT file. You can keep 5 planned routes free.',
  },
  {
    q: 'How far will my tank take me?',
    a: 'Planning a long ride through empty country? Try the fuel range calculator, which works out your range from your tank, consumption and reserve, and where to fill up along a GPX of your route.',
    link: { href: '/motorcycle-fuel-range-calculator/', label: 'Open the fuel range calculator' },
  },
  {
    q: 'Can I make a video of my ride?',
    a: 'Yes. Any ride can become a short video where the route draws itself and your photos pop up where you took them, made on your iPhone. A free video is tall, 15 seconds and 1080p; the unlock adds square and widescreen, up to 60 seconds, 4K and satellite maps.',
  },
  {
    q: 'How do I record a motorcycle tour that lasts a week?',
    a: 'Use a Multi-day adventure. It records the whole tour as one trip, with a rougher line, on about 5% battery a day while you stay put. For a day you want in full detail, record it as its own ride with Motorcycle Touring or Adventure Motorcycling.',
  },
  {
    q: 'Can I export my rides?',
    a: 'Yes. Export any ride as GPX, KML or FIT, free, or back up everything to a file you keep.',
  },
  {
    q: 'Is it free?',
    a: 'You can keep up to 5 rides free, forever. One payment unlocks unlimited rides, routes and full videos. No subscription.',
  },
];

const copy = {
  title: 'Private Motorcycle Ride Tracker for iPhone | Traceata',
  description:
    'Record your motorcycle rides on iPhone with no account: route, speed and photos on the map, ride videos and GPX export. Your rides stay on your phone.',
  og: {
    title: 'A private motorcycle ride tracker for iPhone',
    description:
      'Record rides behind your navigation app, see your photos on the route, and turn a ride into a video. No account.',
  },
  heroAlt:
    'A Traceata trip page for a 209 km motorcycle ride through the Ontario Highlands, with three photos of the bike pinned along the route past Algonquin Park',
  kicker: 'Motorcycle rides',
  h1: 'A private ride tracker for your motorcycle.',
  dek: 'Record a ride, put the phone away, and come home to the route on a map with the photos you took where you took them. Traceata keeps every ride on your iPhone, with no account and no feed.',
  /** The activity names (Adventure Motorcycling, Motoring…) are the app's own words. */
  activityShotAlt:
    "Traceata's activity picker at Motorized and Powersports: Adventure Motorcycling, Enduro, Motorcycle Touring, Motoring and Overland Road Trips",
  activitiesIntro: 'Traceata has activities for riding. Pick one on Record; it sets how closely the ride is followed.',
  /** `name` is the app's own activity name. */
  activities: [
    { name: 'Motorcycle Touring', detail: 'long-distance highway, scenic and paved road riding.' },
    { name: 'Adventure Motorcycling (ADV)', detail: 'dual-sport riding across mixed tarmac, gravel and trail.' },
    { name: 'Multi-day adventure', detail: 'a tour of days or weeks as one trip, on very little battery.' },
  ],
  stepsHeading: 'How a ride goes',
  steps: [
    '<b>Plan it, if you like.</b> Set your stops on the Plans tab; Traceata builds the road route with Apple Maps. Or import a route from a GPX file.',
    '<b>Tap Record and ride.</b> Set Location to Always, put the phone in its mount or your pocket, and open your navigation app if you use one. Traceata keeps recording behind it.',
    '<b>Glance when you want.</b> A big speedometer, a compass, time en route or the live map, and the ride on the Lock Screen and in the Dynamic Island. Following a plan? The turn banner shows the next turn.',
    '<b>Stop for photos.</b> Take them with any camera app. Tap Add note to pin a thought to the spot.',
    '<b>Tap Finish.</b> The ride is saved: route coloured by speed, distance, time, elevation, and your photos where you took them.',
  ],
  faqs,
  related: [
    {
      href: '/rever-alternative/',
      title: 'Coming from REVER',
      text: 'An honest side by side, and how to bring your rides.',
    },
    { href: '/scenic-alternative/', title: 'Coming from Scenic', text: 'Free GPX import and export, no account.' },
    { href: '/blog/multi-day-adventure/', title: 'Multi-day tours', text: 'A week on the bike as one trip.' },
  ],
  ride: {
    /** Fv63 is the road name shown in the screenshot: keep it. */
    alt: 'Recording at night: a 3D map with a turn banner reading Turn right onto Fv63 in 100 m, the arrival time, and Pause and Add note buttons',
    heading: 'Made to ride with',
    body: "Traceata records in the background from Record to Finish, with GPS fully on, so the line follows every bend. If iOS closes the app, recording picks up from the last saved point. Following a planned route, the turn banner and arrival time stay on screen, and the route keeps working offline once it's built.",
  },
  home: {
    alt: "The ride's page scrolled to its photos: the motorcycle by a guardrail above a lake, then parked in front of a white country church, and the ride's distance of 209.3 km",
    heading: 'Back home, the whole ride',
    /** HTML. */
    body: 'Open the ride and your photos are already on it, in the order you stopped: the lake, the church, the last fuel stop. Scrub along the speed and elevation profiles to see any point of the ride. Turn the ride into a <a href="/trip-video/">video</a> or a photo set to send, or export it as GPX.',
  },
};

export type MotorcycleRideTrackerCopy = typeof copy;
export default copy;
