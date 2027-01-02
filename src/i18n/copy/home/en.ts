// The home page. Strings with tags (<b>, <i>, <a>) are HTML: keep the tags around the words they mark.
const copy = {
  title: 'Traceata: Private Trip Journal for iPhone',
  description:
    'A private trip journal for iPhone. Log routes, keep photos and notes, make trip videos. No account, no cloud. Keep up to five trips free.',
  /** Search engines' description of the app (JSON-LD). */
  jsonLd: {
    alternateName: 'Traceata: Private Trip Journal',
    description:
      'A private trip journal for iPhone. Log any trip, keep photos and notes where they happened, turn trips into videos and photo sets, and follow a route turn by turn. No account, no cloud.',
    featureList: [
      'Private: no account, no cloud, no feed',
      'Trip videos with your photos along the route',
      'Multi-day trips on very little battery',
      'Import and export GPX, KML and FIT',
      'Import workouts from Apple Health',
      'Photo sets to share',
      'Route plans with turn-by-turn navigation',
    ],
    offer: 'Free to download; keep up to 5 trips free, forever. A one-time in-app purchase unlocks unlimited trips.',
  },
  hero: {
    eyebrow: 'Private Trip Journal for iPhone',
    heading: 'Your private trip journal.',
    /** How to say the brand name, written for this language's readers. */
    pronunciation: 'Traceata is pronounced <i>TRAY-suh-tah</i>.',
    tagline:
      'Log your route, keep your photos and notes where they happened, and turn every trip into a video or photo set. It all stays privately on your iPhone.',
    sub: 'No account, no cloud, no feed. Just your trips, kept for you.',
    more: 'What Traceata does →',
  },
  chipsLabel: 'At a glance',
  /** The <b> part is shown large and gold. */
  chips: [
    '<b>5 trips</b> free, forever',
    '<b>Pay once</b> to unlock more',
    '<b>No</b> subscription',
    '<b>100%</b> on-device',
    '<b>No</b> account, ever',
  ],
  get: {
    heading: 'Get Traceata',
    /** Followed by the App Store badge. */
    status: '<b>Available now on the App Store.</b> Getting started takes a minute:',
    steps: [
      {
        title: 'Download it',
        body: "Open the App Store link on your iPhone, or search for <b>Traceata</b>, and tap Get. It's free.",
      },
      { title: 'Open it', body: 'No account and no sign-up. You land straight on Record, ready to go.' },
      {
        title: 'Allow location',
        body: 'Tap Record and choose <b>Always</b>, so recording keeps going in your pocket or behind your navigation app.',
      },
    ],
    costHeading: 'What it costs',
    cost: "Free to download, and you can keep up to 5 trips free, forever. Delete one and there's room for the next. No trial, no timer. Want unlimited trips, trip videos and photo sets? Pay once; the App Store shows the price in your own currency. No subscription, and you can share it with your family.",
  },
  features: {
    heading: "What's inside",
    items: {
      journal: {
        title: 'Trip journal',
        body: 'Every trip becomes a page with your route, photos and notes, right where they happened.',
        alt: 'A trip page with the route across a salt flat and photos pinned where they were taken',
      },
      video: {
        title: 'Trip videos',
        body: 'Map, photos and notes in a short film, made on your iPhone.',
        alt: 'Creating a trip video from a map and four photos',
      },
      photoset: {
        title: 'Photo sets',
        body: 'Shareable slides and collages from any trip.',
        alt: 'A photo set cover with a route map and photos',
      },
      record: {
        title: 'Log any trip',
        body: 'Press Record and put the phone away. Bring in old trips too.',
        alt: 'Recording a trip on a live map',
      },
      plans: {
        title: 'Navigate',
        body: 'Follow a route turn by turn, or open it in Apple Maps.',
        alt: 'Following a route with a turn banner and arrival time',
      },
    },
  },
  blog: { heading: 'From the blog', all: 'All blog posts →' },
  support: {
    heading: 'Support',
    body: 'Questions, bug reports, or feature requests.',
    button: 'Email support',
  },
};

export type HomeCopy = typeof copy;
export default copy;
