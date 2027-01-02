// Words of the "Relive alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';

const faqs: Faq[] = [
  {
    q: 'Is there a Relive alternative that works without an account?',
    a: 'Traceata makes trip videos with your photos and needs no account at all. It has no servers: your trips and photos stay on your iPhone, and the video is rendered there.',
  },
  {
    q: 'Is there a Relive alternative without a subscription?',
    a: 'Traceata has no subscription. You can keep up to 5 trips free; one payment unlocks unlimited trips and full videos: every format, up to 60 seconds, 4K or 60 fps, satellite maps and up to 20 photos.',
  },
  {
    q: 'How is a Traceata video different from a Relive video?',
    a: 'Both show your route with photos along it. Relive videos are 3D and, with Relive Plus, can have music and video clips. Traceata videos have no music; they pin your photos and notes to the places you took them, and they are made on your iPhone, with nothing to upload.',
  },
  {
    q: 'How many photos can a free video have?',
    a: "In Traceata, a free video shows up to 3 photos and 3 notes, and the unlock raises that to 20 photos. Relive's help centre says its free version allows up to 10 photos and clips, and Relive Plus up to 100.",
  },
  {
    q: 'Can I move my activities from Relive to Traceata?',
    a: "Yes, as GPX files. Relive's help centre says to go to relive.com/settings/my-data and click Download GPX. Then import the files into Traceata. If your activities came from Apple Health or a Garmin, you can also bring them in from there directly.",
  },
  {
    q: 'Does Traceata import from Garmin, Suunto or Polar automatically like Relive?',
    a: 'No. Traceata imports Apple Health workouts, automatically if you turn it on, and opens GPX, KML and FIT files, such as the FIT files Garmin watches and bike computers make. It does not connect to Garmin Connect, Suunto or Polar accounts.',
  },
  {
    q: 'Is Traceata on Android?',
    a: 'No. Traceata is for iPhone only.',
  },
];

const copy = {
  title: 'Relive Alternative: Private Trip Videos, No Account | Traceata',
  description:
    'Looking for a Relive alternative? Traceata turns hikes, rides and trips into videos with your photos, made on your iPhone. No account, no subscription.',
  og: {
    title: 'A private Relive alternative: trip videos made on your iPhone',
    description:
      'Your route draws itself and your photos pop up where you took them. No account, no subscription, no upload.',
  },
  kicker: 'Relive alternative',
  h1: 'A private Relive alternative: your trips as videos, made on your iPhone.',
  dek: "Traceata turns a hike, a ride or a road trip into a short video: the route draws itself across the map and your photos pop up where you took them. There's no account and no subscription, and the video is made on your phone, with nothing to upload.",
  /** The month the claims about Relive were last checked; shown in the template's sentences. */
  checked: 'December 2026',
  /** What Relive does that Traceata doesn't. */
  strengths: [
    '3D videos, with music and video clips (Relive Plus).',
    "More photos in a free video: up to 10 photos and clips, against Traceata's 3.",
    'Automatic imports from Garmin Connect, Suunto, Polar and other services.',
    'An Android app.',
  ],
  /** The comparison table: row label, then Relive's cell and Traceata's cell. */
  rows: [
    {
      label: 'Account',
      other: 'A Relive account; GPX export is on relive.com',
      traceata: 'None, ever',
    },
    {
      label: 'Data linked to you (App Store privacy details)',
      other:
        'Health and fitness, precise location, name and email, contacts, photos and videos, search history, identifiers, usage and diagnostics',
      traceata: 'None: Traceata has no servers and collects nothing',
    },
    {
      label: 'Free video',
      other: 'Up to 10 photos and clips',
      traceata: 'Tall, 15 seconds, 1080p, up to 3 photos and 3 notes',
    },
    {
      label: 'Paid video',
      other: 'Relive Plus: up to 100 photos and clips, music, HD, edit as often as you like',
      traceata: 'Every format, up to 60 seconds, 4K or 60 fps, satellite maps, up to 20 photos',
    },
    {
      label: 'Where activities come from',
      other: 'Recorded in the app, or imported from Apple Health, Garmin Connect, Suunto, Polar and more',
      traceata: 'Recorded in the app, or imported from Apple Health and GPX, KML or FIT files',
    },
    {
      label: 'Price',
      other: 'Relive Plus, a monthly or yearly subscription',
      traceata: 'Keep 5 trips free, or pay once',
    },
  ],
  /** HTML. */
  moveSteps: [
    "<b>Download your GPX from Relive.</b> Relive's help centre says to go to relive.com/settings/my-data and click Download GPX.",
    '<b>Or go to the source.</b> If an activity came from Apple Health, import it into Traceata from Health instead. Garmin watches and bike computers make FIT files, which Traceata opens too.',
    '<b>Import into Traceata.</b> Tap Import on the Trips tab and pick the files, or open them from Files, Mail or AirDrop. If a file has times, photos from your library taken during the activity join it on the map. <a href="/blog/import-gpx-fit-apple-health/">More on imports</a>.',
  ],
  faqs,
  /** Where the claims about Relive come from. Keep each url as it is. */
  sources: [
    {
      label: 'Relive on the App Store, including App Privacy',
      url: 'https://apps.apple.com/app/id1201703657',
    },
    {
      label: 'Relive help: number of photos and videos in your Relive video',
      url: 'https://support.relive.com/kb/guide/en/number-of-photos-and-or-videos-in-your-relive-video-HA9dqhYzNZ/Steps/3669589',
    },
    {
      label: 'Relive help: how to export an activity',
      url: 'https://support.relive.com/kb/guide/en/how-can-i-export-an-activity-from-relive-YvLbReNWjt/Steps/3692538',
    },
  ],
  /** The page's own feature sections, keyed by section. alt describes the screenshot; paragraphs and more are HTML. */
  features: {
    video: {
      alt: 'Selected photos for a trip video, picked for you: railway tracks, a rusty train, salt in a hand, a cactus and flags',
      heading: 'The video, without the upload',
      paragraphs: [
        'Open a trip and create a video. Traceata picks the photos for you from the ones you took during the trip, by when and where you took them, and you can swap them. Preview it, then render it on your iPhone. Your trip isn\'t uploaded unless you share it. <a href="/trip-video/">How trip videos work →</a>',
      ],
    },
    journal: {
      alt: 'A trip page read like a diary: a chapter with two people with raised arms on a salt flat and 14 more photos',
      heading: 'And a journal you keep',
      paragraphs: [
        'The video is one part. Every trip is also a page you can reread: the route on a map, your photos and notes where they happened, the day stop by stop, and the speed and elevation charts. All of it stays on your phone.',
      ],
      more: '<a href="/private-trip-journal/">What private means in Traceata →</a>',
    },
  },
};

export type ReliveAlternativeCopy = typeof copy;
export default copy;
