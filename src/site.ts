// The site's pages, in the order they appear in the nav and footer.
export type PageId =
  | 'home'
  | 'about'
  | 'adventure'
  | 'imports'
  | 'trip-memories'
  | 'privacy'
  | 'blog'
  | 'trip-video'
  | 'private-trip-journal'
  | 'rever-alternative'
  | 'relive-alternative'
  | 'how-to-record-a-trip'
  | 'apple-health-routes-with-photos'
  | 'strava-alternative'
  | 'scenic-alternative'
  | 'motorcycle-ride-tracker'
  | 'hiking-journal'
  | 'road-trip-tracker'
  | 'paddling-boating-tracker'
  | 'flight-passenger-trip-tracker'
  | 'not-found';

export const SUPPORT_EMAIL = 'support@traceata.com';

export const APP_STORE_ID = '6839419490';
export const APP_STORE_URL = `https://apps.apple.com/app/id${APP_STORE_ID}`;

/** Share-card image for pages that don't pass their own `og`. */
export const DEFAULT_OG_IMAGE = '/images/screenshots/01-recording-live-map.jpg?v=20261213';

/**
 * The hook clip: a trip video with photos popping up along the route. Null until it's
 * recorded; pages then show a still in its place. When it exists, set `src` (an MP4 under
 * /videos/), `poster`, `uploadDate` (ISO 8601 datetime with a timezone, e.g.
 * '2026-12-13T00:00:00+00:00': Google rejects a bare date) and `duration` (ISO 8601, e.g. 'PT24S'). Pages then
 * play it and describe it to search engines as a VideoObject.
 */
/** gif: an animated fallback for browsers that can't play the clip (or won't autoplay it). */
export type Video = { src: string; poster: string; uploadDate: string; duration: string; gif?: string };
export const TRIP_VIDEO: Video | null = null;

/** A finished example on the trip video page: square, satellite, 31 s, made with the unlock. */
export const EXAMPLE_VIDEO: Video = {
  src: '/videos/uyuni-trip-video.mp4',
  poster: '/videos/uyuni-trip-video-poster.jpg',
  gif: '/videos/uyuni-trip-video.gif',
  uploadDate: '2026-12-13T00:00:00+00:00',
  duration: 'PT31S',
};

export type Faq = { q: string; a: string };

/** schema.org FAQPage for a page's questions. Answers are plain text, as shown on the page. */
export function faqJsonLd(faqs: Faq[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  };
}

/** schema.org VideoObject for a clip; by default the hook clip, or null until TRIP_VIDEO is set. */
export function tripVideoJsonLd(name: string, description: string, clip: Video | null = TRIP_VIDEO) {
  if (!clip) return null;
  const abs = (p: string) => new URL(p, 'https://traceata.com').href;
  return {
    '@type': 'VideoObject',
    name,
    description,
    thumbnailUrl: abs(clip.poster),
    contentUrl: abs(clip.src),
    uploadDate: clip.uploadDate,
    duration: clip.duration,
  };
}

/**
 * Every page, in footer order. `inNav: true` also puts a page in the header row next to the
 * menu button; keep that to two or three. All pages are in the menu (MENU).
 */
export const PAGES: { id: Exclude<PageId, 'home'>; href: string; nav: string; footer: string; inNav?: true }[] = [
  { id: 'about', href: '/about/', nav: 'About', footer: 'About' },
  { id: 'adventure', href: '/multi-day-adventure/', nav: 'Adventure', footer: 'Adventure' },
  { id: 'imports', href: '/imports/', nav: 'Imports', footer: 'Imports' },
  { id: 'trip-memories', href: '/trip-memories/', nav: 'Trip story', footer: 'Trip story' },
  { id: 'privacy', href: '/privacy/', nav: 'Privacy', footer: 'Privacy Policy' },
  { id: 'blog', href: '/blog/', nav: 'Journal', footer: 'Journal' },
  { id: 'trip-video', href: '/trip-video/', nav: 'Trip video', footer: 'Trip video', inNav: true },
  { id: 'private-trip-journal', href: '/private-trip-journal/', nav: 'Private journal', footer: 'Private trip journal', inNav: true },
  { id: 'rever-alternative', href: '/rever-alternative/', nav: 'REVER alternative', footer: 'REVER alternative' },
  { id: 'relive-alternative', href: '/relive-alternative/', nav: 'Relive alternative', footer: 'Relive alternative' },
  { id: 'strava-alternative', href: '/strava-alternative/', nav: 'Strava alternative', footer: 'Strava alternative' },
  { id: 'scenic-alternative', href: '/scenic-alternative/', nav: 'Scenic alternative', footer: 'Scenic alternative' },
  { id: 'motorcycle-ride-tracker', href: '/motorcycle-ride-tracker/', nav: 'Motorcycle rides', footer: 'Motorcycle rides' },
  { id: 'hiking-journal', href: '/hiking-journal/', nav: 'Hiking', footer: 'Hiking' },
  { id: 'road-trip-tracker', href: '/road-trip-tracker/', nav: 'Road trips', footer: 'Road trips' },
  { id: 'paddling-boating-tracker', href: '/paddling-boating-tracker/', nav: 'On the water', footer: 'On the water' },
  { id: 'flight-passenger-trip-tracker', href: '/flight-passenger-trip-tracker/', nav: 'Flights and passengers', footer: 'Flights and passengers' },
  { id: 'how-to-record-a-trip', href: '/how-to-record-a-trip/', nav: 'Record a trip', footer: 'How to record a trip' },
  { id: 'apple-health-routes-with-photos', href: '/apple-health-routes-with-photos/', nav: 'Apple Health routes', footer: 'Apple Health routes with photos' },
];

/** The main (hamburger) menu: every page, grouped. Page ids refer to PAGES. */
export const MENU: { heading: string; items: Exclude<PageId, 'home'>[] }[] = [
  { heading: 'What it does', items: ['about', 'trip-video', 'private-trip-journal', 'trip-memories', 'blog'] },
  { heading: 'For your trips', items: ['motorcycle-ride-tracker', 'hiking-journal', 'road-trip-tracker', 'paddling-boating-tracker', 'flight-passenger-trip-tracker'] },
  { heading: 'How to', items: ['how-to-record-a-trip', 'adventure', 'apple-health-routes-with-photos', 'imports'] },
  { heading: 'Switching apps', items: ['strava-alternative', 'relive-alternative', 'rever-alternative', 'scenic-alternative'] },
  { heading: 'Your data', items: ['privacy'] },
];

/** Menu labels where the nav or footer label reads too short on its own. */
export const MENU_LABELS: Partial<Record<PageId, string>> = {
  'about': 'About Traceata',
  'adventure': 'Record a multi-day trip',
  'imports': 'Import GPX, FIT and Apple Health',
  'trip-memories': 'A trip story, ten years later',
  'blog': 'Journal: real trips, real routes',
  'trip-video': 'Trip videos with your photos',
  'private-trip-journal': 'A private trip journal',
  'privacy': 'Privacy policy',
  'rever-alternative': 'Coming from REVER',
  'relive-alternative': 'Coming from Relive',
  'strava-alternative': 'Coming from Strava',
  'motorcycle-ride-tracker': 'Motorcycle rides',
  'hiking-journal': 'Hiking',
  'road-trip-tracker': 'Road trips',
  'paddling-boating-tracker': 'On the water',
  'flight-passenger-trip-tracker': 'Flights and passengers',
  'scenic-alternative': 'Coming from Scenic',
  'how-to-record-a-trip': 'Record a trip',
  'apple-health-routes-with-photos': 'Apple Health routes with your photos',
};

export const FONTS_FULL =
  'https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,600;1,6..72,400&display=swap';
export const FONTS_UPRIGHT =
  'https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,400;6..72,600&display=swap';
