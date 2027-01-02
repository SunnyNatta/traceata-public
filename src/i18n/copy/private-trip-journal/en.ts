// The private trip journal page. Strings with tags (<b>, <a>) are HTML: keep the tags around the words they mark.
import type { Faq } from '../../../site';

const faqs: Faq[] = [
  {
    q: 'Is there a trip journal app that works without an account?',
    a: 'Yes. Traceata has no accounts at all. You open it and you land on Record. There is nothing to sign up for, no email and no password.',
  },
  {
    q: 'Where are my trips stored?',
    a: "Only on your iPhone, inside the app's private storage: tracks, notes, titles, saved places and trips imported from Apple Health. Traceata has no servers, so it never receives your trips. If you back up your iPhone to iCloud or a computer, the app's data is in that backup like any other app's.",
  },
  {
    q: 'Does Traceata upload or copy my photos?',
    a: 'No. Your photos stay in your Photos library. Traceata reads them in place on your iPhone to show the ones taken during a trip, where they were taken.',
  },
  {
    q: 'Does it work offline?',
    a: "Recording uses your iPhone's GPS, and your trips, notes and stats live on the phone, so there is no account or server to reach. Map imagery is loaded from Apple Maps.",
  },
  {
    q: 'Can I log a trip without draining my battery?',
    a: 'For a hike, ride or paddle, Traceata keeps GPS fully on for a detailed route. For a trip of days or weeks, a Multi-day adventure records a rougher route and stops using location while you stay put. It is built to use about 5% battery a day when you are mostly staying put.',
  },
  {
    q: 'Can I get my trips out again?',
    a: 'Yes. Traceata uses open formats: you can export trips as GPX, KML or FIT, and import tracks from other apps, devices and Apple Health. Exports only happen when you tap them.',
  },
  {
    q: 'Can I still share a trip?',
    a: "If you want to. Turn a trip into a video or a photo set and send it wherever you like. Your trip isn't uploaded unless you share it, and there is no public feed or profile.",
  },
  {
    q: 'What does it cost?',
    a: 'Free to download, and you can keep up to 5 trips free, forever. Unlimited trips and full trip videos and photo sets come with one payment; the App Store shows the price in your currency. No subscription.',
  },
];

const copy = {
  title: 'Private Trip Journal and GPS Logger for iPhone | Traceata',
  description:
    'A trip journal only you can read: route, photos and notes kept on your iPhone. No account, no cloud, no feed. Log any trip and turn it into a video.',
  faqs,
  /** The hook clip's name and description for search engines (JSON-LD). */
  video: {
    name: 'A Traceata trip video',
    description:
      'A trip from a private trip journal, played back as a video: the route draws itself and photos pop up where they were taken.',
  },
  og: {
    title: 'A private trip journal: your trips, kept only on your iPhone',
    description:
      'Route, photos and notes on one page, with no account, no cloud and no feed. Turn any trip into a video or photo set.',
  },
  kicker: 'Private trip journal',
  heading: 'A trip journal only you can read.',
  dek: "Traceata logs where you went and keeps each trip as a journal page: the route, your photos and notes where they happened, and the numbers. It all lives on your iPhone. There's no account, no cloud and no feed, because Traceata has no servers at all.",
  /** Under the App Store badge. */
  fine: 'Keep up to 5 trips free.',
  private: {
    heading: 'What "private" means here',
    intro: 'Lots of apps say private and mean "private profile". Traceata means there is nobody on the other end.',
    /** Each point: a bold first sentence (`title`), then the rest (`body`, HTML). */
    points: [
      { title: 'No account.', body: "No email, no password, no sign-up screen. Open the app and you're on Record." },
      {
        title: 'No servers.',
        body: "Your routes, notes, places and imported workouts are stored only on your iPhone. We can't see them, sell them or lose them, because we never have them.",
      },
      {
        title: 'No copies of your photos.',
        body: 'They stay in your Photos library and are read in place to show them on the trip.',
      },
      { title: 'No feed.', body: 'No followers, likes or public profile. Share a trip only when you choose to.' },
      {
        title: 'No analytics or ads in the app.',
        body: '<a href="/privacy/">The privacy policy</a> is short on purpose.',
      },
    ],
  },
  journal: {
    heading: "Every trip becomes a page you'll reread",
    body: 'When you finish, the trip turns into a journal page: the route on a map, coloured by speed, with distance, time and elevation. Your photos and notes sit where they happened, and the day unfolds stop by stop, like a diary. No tagging: Traceata finds the photos by when and where you took them.',
    more: 'See a real trip page →',
    /** 1:30 PM is the chapter's time as the screenshot shows it. */
    alt: 'A trip page read like a diary: a 1:30 PM chapter with two people with raised arms on a salt flat and 14 more photos, followed by the next chapter',
  },
  log: {
    heading: 'A private GPS trip logger, too',
    body: 'Hike, ride, paddle, drive, sail or sit by a train window: press Record and put the phone away. Traceata keeps logging in the background, even behind your navigation app. Going away for longer? A <a href="/blog/multi-day-adventure/">Multi-day adventure</a> keeps days or weeks as one trip on about 5% battery a day while you stay put. Old tracks come in from <a href="/blog/import-gpx-fit-apple-health/">GPX, KML, FIT and Apple Health</a>, and go out again in the same open formats.',
    alt: 'Recording at night: a 3D map with a turn banner, the arrival time, and Pause and Add note buttons',
  },
  share: {
    heading: "Private doesn't mean you can't share",
    body: 'Turn any trip into a <a href="/trip-video/">trip video</a>, where the route draws itself and your photos pop up where you took them, or into a photo set for a group chat. Both are made on your iPhone. You decide what leaves it, and where it goes.',
    alts: [
      'Creating a trip video: map or satellite, and four photos from the trip picked for you',
      'A photo set: a collage cover with a route map and photos, and Share and Save to Photos buttons',
    ],
  },
  faqHeading: 'Questions',
  more: {
    heading: 'More from Traceata',
    links: [
      { href: '/trip-video/', title: 'Trip videos', text: 'Your route and photos as a short film.' },
      {
        href: '/blog/multi-day-adventure/',
        title: 'Multi-day adventures',
        text: 'One trip for a week away, on little battery.',
      },
      { href: '/blog/import-gpx-fit-apple-health/', title: 'Bring old trips', text: 'GPX, KML, FIT and Apple Health.' },
    ],
  },
  cta: 'Free on the App Store. Keep up to 5 trips free, forever.',
};

export type PrivateTripJournalCopy = typeof copy;
export default copy;
