// Words of the "Strava alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';

const faqs: Faq[] = [
  {
    q: 'Is there a Strava alternative without an account?',
    a: 'Traceata records hikes, rides, runs and trips with no account at all. It has no servers and no feed: your trips stay on your iPhone, and nobody sees them unless you send them.',
  },
  {
    q: 'Is there a Strava alternative without social features?',
    a: 'Yes. Traceata has no followers, kudos, clubs or leaderboards. It is a private journal: each trip is a page with your route, your photos where you took them, and your notes.',
  },
  {
    q: 'Is Traceata a replacement for Strava training?',
    a: 'No. Traceata shows distance, time, speed and elevation, but it has no segments, fitness score or training analysis. If you train with Strava, keep it for that and use Traceata for the trips you want to remember.',
  },
  {
    q: 'Can I move my activities from Strava to Traceata?',
    a: 'Yes. On the Strava website you can export a single activity as GPX, or download your whole account from Settings. Import the files into Traceata from the Trips tab. Activities recorded on an Apple Watch can come straight from Apple Health instead.',
  },
  {
    q: 'Can I make a video of an activity with my photos?',
    a: 'Yes. Any trip in Traceata can become a short video where the route draws itself and your photos pop up where you took them. It is made on your iPhone, with no upload.',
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
  title: 'Private Strava Alternative: No Account, No Feed | Traceata',
  description:
    'Want a Strava alternative without the social feed? Traceata records your hikes, rides and trips and keeps them on your iPhone. No account, no subscription.',
  og: {
    title: 'A private Strava alternative: no account, no feed',
    description:
      'Record your hikes, rides and trips for yourself. Photos on the route, videos made on your iPhone, nothing uploaded.',
  },
  kicker: 'Strava alternative',
  h1: 'A private Strava alternative, for trips you keep to yourself.',
  dek: 'Traceata records your hikes, rides, runs and trips, and keeps each one as a page you can reread: the route, your photos where you took them, and your notes. No account, no followers, no feed. It all stays on your iPhone.',
  /** The month the claims about Strava were last checked; shown in the template's sentences. */
  checked: 'December 2026',
  /** What Strava does that Traceata doesn't. */
  strengths: [
    'A social network for athletes: followers, kudos, clubs and group activities.',
    'Segments and leaderboards.',
    'Training: your fitness over time, goals and workout analysis.',
    'Routes made for you and offline maps (Strava subscription).',
    'Activities from many watches and bike computers, and an Android app.',
  ],
  /** The comparison table: row label, then Strava's cell and Traceata's cell. */
  rows: [
    {
      label: 'Account',
      other: 'A Strava account; your activities and photos are kept by Strava',
      traceata: 'None, ever',
    },
    {
      label: 'Who sees your activities',
      other: 'Everyone, Followers or Only You, per activity; map visibility can hide where you start and finish',
      traceata: 'Only you. Nothing is shared unless you send it',
    },
    {
      label: 'Data linked to you (App Store privacy details)',
      other:
        'Health and fitness, location, name and email, contacts, photos and videos, purchases, search history, identifiers, usage and diagnostics',
      traceata: 'None: Traceata has no servers and collects nothing',
    },
    {
      label: 'Data used to track you (App Store privacy details)',
      other: 'Purchases and identifiers',
      traceata: 'None',
    },
    {
      label: 'Export',
      other: 'GPX per activity, or your whole account, from the Strava website',
      traceata: 'GPX, KML or FIT from the app, and a full backup to a file you keep',
    },
    {
      label: 'Price',
      other: 'Free, with a Strava subscription for routes, offline maps, segment leaderboards and training analysis',
      traceata: 'Keep 5 trips free, or pay once',
    },
  ],
  /** HTML. */
  moveSteps: [
    '<b>Pick your favourites, or take everything.</b> On the Strava website, open an activity and choose Export GPX from its menu. For your whole history, go to Settings, then My Account, and request the download of your account; Strava emails you a link. To look at a file first, open it in the free <a href="/gpx-viewer/">GPX viewer</a>.',
    '<b>Import into Traceata.</b> Tap Import on the Trips tab and pick the files, or open them from Files, Mail or AirDrop. If a file ends in .gz, uncompress it first. Without the unlock Traceata keeps 5 trips, so start with the ones that matter. <a href="/blog/import-gpx-fit-apple-health/">More on imports</a>.',
    '<b>Or go straight to Apple Health.</b> Workouts from an Apple Watch can come in from Health, with no files at all. <a href="/blog/import-gpx-fit-apple-health/">Apple Health routes with your photos</a>.',
  ],
  faqs,
  /** Where the claims about Strava come from. Keep each url as it is. */
  sources: [
    {
      label: 'Strava on the App Store, including App Privacy',
      url: 'https://apps.apple.com/us/app/strava-run-bike-walk/id426826309',
    },
    {
      label: 'Strava help: exporting your data and bulk export',
      url: 'https://support.strava.com/hc/en-us/articles/216918437-Exporting-your-Data-and-Bulk-Export',
    },
    {
      label: 'Strava help: activity privacy controls',
      url: 'https://support.strava.com/en-us/articles/15401987-how-do-my-activity-privacy-controls-work-on-strava',
    },
    {
      label: 'Strava help: map visibility',
      url: 'https://support.strava.com/en-us/articles/15402012-how-do-i-edit-my-map-visibility-on-strava',
    },
    {
      label: 'Strava subscription',
      url: 'https://www.strava.com/subscribe',
    },
  ],
  /** The page's own feature sections, keyed by section. alt describes the screenshot; paragraphs and more are HTML. */
  features: {
    journal: {
      alt: 'A trip page read like a diary: a chapter with two people with raised arms on a salt flat and 14 more photos',
      heading: 'A journal, not a feed',
      paragraphs: [
        "Strava is built around sharing. Traceata is built around remembering. Each trip is a page you can reread years later: the route on a map, the photos you took along the way placed where you took them, your notes, and the day stop by stop. No one else sees it, and there's no audience to record for.",
        'Planning the next one? <a href="/hiking-time-calculator/">Estimate your hiking time</a> in your browser, free and with no account.',
      ],
      more: '<a href="/private-trip-journal/">What private means in Traceata →</a>',
    },
    video: {
      alt: 'Selected photos for a trip video, picked for you, with the hint Tap to remove, touch and hold to view',
      heading: 'Your trip as a video, made on your phone',
      paragraphs: [
        'Turn a hike or a ride into a short film: the route draws itself across the map and your photos pop up where you took them. Traceata picks the photos and renders the video on your iPhone. Share it if you like; nothing is uploaded unless you do. <a href="/trip-video/">How trip videos work →</a>',
      ],
    },
  },
};

export type StravaAlternativeCopy = typeof copy;
export default copy;
