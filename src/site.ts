import { localizedPath, type Locale } from './i18n/locales';

// The site's pages, in the order they appear in the nav and footer.
export type PageId =
  | 'home'
  | 'about'
  | 'privacy'
  | 'blog'
  | 'trip-video'
  | 'private-trip-journal'
  | 'tools'
  | 'gpx-viewer'
  | 'gpx-trimmer'
  | 'gpx-cleaner'
  | 'gpx-converter'
  | 'merge-gpx-files'
  | 'split-gpx-file'
  | 'photo-location-remover'
  | 'geotag-photos'
  | 'gpx-to-video'
  | 'travel-year-poster'
  | 'location-history-viewer'
  | 'hiking-time-calculator'
  | 'motorcycle-fuel-range-calculator'
  | 'pace-speed-converter'
  | 'daylight-calculator'
  | 'rever-alternative'
  | 'relive-alternative'
  | 'strava-alternative'
  | 'scenic-alternative'
  | 'alltrails-alternative'
  | 'polarsteps-alternative'
  | 'google-maps-timeline-alternative'
  | 'motorcycle-ride-tracker'
  | 'hiking-journal'
  | 'road-trip-tracker'
  | 'paddling-boating-tracker'
  | 'flight-passenger-trip-tracker'
  | 'not-found';

/** A page with a label, in PAGES: every page but the home page and the 404. */
export type ListedPageId = Exclude<PageId, 'home' | 'not-found'>;

export const SUPPORT_EMAIL = 'support@traceata.com';

export const APP_STORE_ID = '6839419490';
/** The plain App Store address, for structured data. Visible links use `appStoreUrl`. */
export const APP_STORE_URL = `https://apps.apple.com/app/id${APP_STORE_ID}`;

/**
 * The developer account's provider token (`pt`) from App Store Connect's campaign link generator.
 * Public once it is in a link, so not a secret. If it is null, links are plain.
 */
export const APP_STORE_PROVIDER_TOKEN: string | null = '129869863';

/** The one campaign of each translated language. Apple allows 30 characters. */
const LANGUAGE_CAMPAIGNS = {
  de: 'site-de',
  es: 'site-es',
  'es-419': 'site-es419',
  fr: 'site-fr',
  it: 'site-it',
  'pt-BR': 'site-ptbr',
  ja: 'site-ja',
  ko: 'site-ko',
  pl: 'site-pl',
  cs: 'site-cs',
} as const satisfies Record<Exclude<Locale, 'en'>, string>;

/**
 * Where a download started, as App Store Connect shows it: the kind of page in English, the language
 * elsewhere. Few on purpose: Apple shows a campaign only after five first-time downloads.
 */
export type Campaign =
  | 'site-home'
  | 'site-tools'
  | 'site-switch'
  | 'site-activity'
  | 'site-blog'
  | (typeof LANGUAGE_CAMPAIGNS)[keyof typeof LANGUAGE_CAMPAIGNS];

const ACTIVITY_PAGES: ReadonlySet<PageId> = new Set<PageId>([
  'motorcycle-ride-tracker',
  'hiking-journal',
  'road-trip-tracker',
  'paddling-boating-tracker',
  'flight-passenger-trip-tracker',
]);

/**
 * The campaign for a page's App Store links: the language's own on a translated page; in English the
 * kind of page, `site-home` when it has none of its own.
 */
export function campaignForPage(id: PageId, locale: Locale): Campaign {
  if (locale !== 'en') return LANGUAGE_CAMPAIGNS[locale];
  if (id === 'tools' || TOOLS.some((t) => t.id === id)) return 'site-tools';
  if (id.endsWith('-alternative')) return 'site-switch';
  if (ACTIVITY_PAGES.has(id)) return 'site-activity';
  if (id === 'blog') return 'site-blog';
  return 'site-home';
}

/** The App Store link for a campaign, or the plain address when there is no provider token. */
export function appStoreUrl(campaign: Campaign, token: string | null = APP_STORE_PROVIDER_TOKEN): string {
  if (!token) return APP_STORE_URL;
  const query = new URLSearchParams({ pt: token, ct: campaign, mt: '8' });
  return `https://apps.apple.com/app/apple-store/id${APP_STORE_ID}?${query.toString()}`;
}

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

/** The Montenegro road trip, rendered in the app: tall, free settings. */
export const ROAD_TRIP_VIDEO: Video = {
  src: '/videos/montenegro-trip-video.mp4',
  poster: '/videos/montenegro-trip-video-poster.jpg',
  uploadDate: '2026-12-16T00:00:00+00:00',
  duration: 'PT26S',
};

/** `id` lets a link point at one answer (Merge links its overlap note to the FAQ). */
/** `link` adds one outside link after the answer (kept out of the JSON-LD, which is plain text). */
export type Faq = { q: string; a: string; id?: string; link?: { href: string; label: string } };

/** schema.org FAQPage for a page's questions. Answers are plain text, as shown on the page. */
export function faqJsonLd(faqs: Faq[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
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
export const PAGES: { id: ListedPageId; href: string; nav: string; footer: string; inNav?: true }[] = [
  { id: 'about', href: '/about/', nav: 'About', footer: 'About' },
  { id: 'privacy', href: '/privacy/', nav: 'Privacy', footer: 'Privacy Policy' },
  { id: 'blog', href: '/blog/', nav: 'Blog', footer: 'Blog', inNav: true },
  { id: 'trip-video', href: '/trip-video/', nav: 'Trip video', footer: 'Trip video', inNav: true },
  {
    id: 'private-trip-journal',
    href: '/private-trip-journal/',
    nav: 'Private journal',
    footer: 'Private trip journal',
    inNav: true,
  },
  { id: 'tools', href: '/tools/', nav: 'Free tools', footer: 'Free tools' },
  { id: 'gpx-viewer', href: '/gpx-viewer/', nav: 'GPX viewer', footer: 'GPX viewer', inNav: true },
  { id: 'gpx-trimmer', href: '/gpx-trimmer/', nav: 'GPX trimmer', footer: 'GPX trimmer' },
  { id: 'merge-gpx-files', href: '/merge-gpx-files/', nav: 'Merge GPX', footer: 'Merge GPX' },
  { id: 'split-gpx-file', href: '/split-gpx-file/', nav: 'Split GPX', footer: 'Split GPX' },
  { id: 'gpx-cleaner', href: '/gpx-cleaner/', nav: 'GPX cleaner', footer: 'GPX cleaner' },
  { id: 'gpx-converter', href: '/gpx-converter/', nav: 'GPX converter', footer: 'GPX converter' },
  { id: 'photo-location-remover', href: '/photo-location-remover/', nav: 'Photo locations', footer: 'Photo locations' },
  { id: 'geotag-photos', href: '/geotag-photos/', nav: 'Geotag photos', footer: 'Geotag photos' },
  { id: 'gpx-to-video', href: '/gpx-to-video/', nav: 'GPX to video', footer: 'GPX to video' },
  { id: 'travel-year-poster', href: '/travel-year-poster/', nav: 'Travel poster', footer: 'Travel poster' },
  {
    id: 'location-history-viewer',
    href: '/location-history-viewer/',
    nav: 'Location history',
    footer: 'Location history',
  },
  { id: 'hiking-time-calculator', href: '/hiking-time-calculator/', nav: 'Hiking time', footer: 'Hiking time' },
  {
    id: 'motorcycle-fuel-range-calculator',
    href: '/motorcycle-fuel-range-calculator/',
    nav: 'Fuel range',
    footer: 'Fuel range',
  },
  { id: 'pace-speed-converter', href: '/pace-speed-converter/', nav: 'Pace converter', footer: 'Pace converter' },
  { id: 'daylight-calculator', href: '/daylight-calculator/', nav: 'Daylight', footer: 'Daylight' },
  { id: 'rever-alternative', href: '/rever-alternative/', nav: 'REVER alternative', footer: 'REVER alternative' },
  { id: 'relive-alternative', href: '/relive-alternative/', nav: 'Relive alternative', footer: 'Relive alternative' },
  { id: 'strava-alternative', href: '/strava-alternative/', nav: 'Strava alternative', footer: 'Strava alternative' },
  { id: 'scenic-alternative', href: '/scenic-alternative/', nav: 'Scenic alternative', footer: 'Scenic alternative' },
  {
    id: 'alltrails-alternative',
    href: '/alltrails-alternative/',
    nav: 'AllTrails alternative',
    footer: 'AllTrails alternative',
  },
  {
    id: 'polarsteps-alternative',
    href: '/polarsteps-alternative/',
    nav: 'Polarsteps alternative',
    footer: 'Polarsteps alternative',
  },
  {
    id: 'google-maps-timeline-alternative',
    href: '/google-maps-timeline-alternative/',
    nav: 'Timeline alternative',
    footer: 'Timeline alternative',
  },
  {
    id: 'motorcycle-ride-tracker',
    href: '/motorcycle-ride-tracker/',
    nav: 'Motorcycle rides',
    footer: 'Motorcycle rides',
  },
  { id: 'hiking-journal', href: '/hiking-journal/', nav: 'Hiking', footer: 'Hiking' },
  { id: 'road-trip-tracker', href: '/road-trip-tracker/', nav: 'Road trips', footer: 'Road trips' },
  { id: 'paddling-boating-tracker', href: '/paddling-boating-tracker/', nav: 'On the water', footer: 'On the water' },
  {
    id: 'flight-passenger-trip-tracker',
    href: '/flight-passenger-trip-tracker/',
    nav: 'Flights and passengers',
    footer: 'Flights and passengers',
  },
];

/** The page with this id. Throws for an id missing from PAGES (a build-time mistake). */
export function pageById(id: PageId): (typeof PAGES)[number] {
  const page = PAGES.find((p) => p.id === id);
  if (!page) throw new Error(`No page "${id}" in PAGES`);
  return page;
}

/** The main (hamburger) menu: every page, grouped. Page ids refer to PAGES. */
export const MENU: { heading: string; items: ListedPageId[] }[] = [
  { heading: 'What it does', items: ['about', 'trip-video', 'private-trip-journal', 'blog'] },
  { heading: 'Free tools', items: ['tools', 'gpx-viewer', 'photo-location-remover', 'travel-year-poster'] },
  {
    heading: 'For your trips',
    items: [
      'motorcycle-ride-tracker',
      'hiking-journal',
      'road-trip-tracker',
      'paddling-boating-tracker',
      'flight-passenger-trip-tracker',
    ],
  },
  {
    heading: 'Switching apps',
    items: [
      'strava-alternative',
      'alltrails-alternative',
      'polarsteps-alternative',
      'google-maps-timeline-alternative',
      'relive-alternative',
      'rever-alternative',
      'scenic-alternative',
    ],
  },
  { heading: 'Your data', items: ['privacy'] },
];

/** Menu labels where the nav or footer label reads too short on its own. */
export const MENU_LABELS: Partial<Record<PageId, string>> = {
  about: 'About Traceata',
  blog: 'Blog: trips, how-tos and news',
  'trip-video': 'Trip videos with your photos',
  'private-trip-journal': 'A private trip journal',
  tools: 'All free tools',
  'gpx-viewer': 'GPX viewer and editor',
  'photo-location-remover': 'Remove location from photos',
  'travel-year-poster': 'Your year as a poster',
  'location-history-viewer': 'Location history viewer',
  privacy: 'Privacy policy',
  'rever-alternative': 'Coming from REVER',
  'relive-alternative': 'Coming from Relive',
  'strava-alternative': 'Coming from Strava',
  'motorcycle-ride-tracker': 'Motorcycle rides',
  'hiking-journal': 'Hiking',
  'road-trip-tracker': 'Road trips',
  'paddling-boating-tracker': 'On the water',
  'flight-passenger-trip-tracker': 'Flights and passengers',
  'scenic-alternative': 'Coming from Scenic',
  'alltrails-alternative': 'Coming from AllTrails',
  'polarsteps-alternative': 'Coming from Polarsteps',
  'google-maps-timeline-alternative': 'Coming from Google Maps Timeline',
};

export type ToolGroup = 'gpx' | 'photos' | 'plan' | 'history';

/** The hub's sections, in display order. A group with no tool is not shown. */
export const TOOL_GROUPS: { id: ToolGroup; heading: string; intro: string }[] = [
  { id: 'gpx', heading: 'GPX files', intro: 'View, trim, join, split, clean and convert GPS tracks.' },
  { id: 'photos', heading: 'Photos', intro: 'See where a photo was taken, hide it, or add it from your track.' },
  {
    id: 'history',
    heading: 'Your travel history',
    intro: 'Turn years of tracks and location history into maps and numbers.',
  },
  { id: 'plan', heading: 'Plan a trip', intro: 'Quick sums for hikers, riders and anyone racing the sunset.' },
];

export type Tool = { id: ListedPageId; name: string; summary: string; group: ToolGroup; featured?: true };

/**
 * Every free tool, in hub order. `featured` tools also appear in the menu's Free tools group
 * (at most five); the rest are reached through the hub.
 */
export const TOOLS: Tool[] = [
  {
    id: 'gpx-viewer',
    name: 'GPX viewer and editor',
    summary: 'See a GPX file on a map, trim it and download a clean copy.',
    group: 'gpx',
    featured: true,
  },
  {
    id: 'gpx-trimmer',
    name: 'GPX trimmer',
    summary: 'Cut the start and end of a track and hide where you live.',
    group: 'gpx',
  },
  {
    id: 'merge-gpx-files',
    name: 'Merge GPX files',
    summary: 'Join daily tracks or a ride recorded in parts into one GPX.',
    group: 'gpx',
  },
  {
    id: 'split-gpx-file',
    name: 'Split a GPX file',
    summary: 'Cut one long track into days, stages or equal parts.',
    group: 'gpx',
  },
  {
    id: 'gpx-cleaner',
    name: 'GPX cleaner',
    summary: 'Remove GPS spikes and stop clusters, and reduce the points.',
    group: 'gpx',
  },
  {
    id: 'gpx-converter',
    name: 'GPS file converter',
    summary: 'Convert between GPX, KML, KMZ, GeoJSON, TCX and CSV.',
    group: 'gpx',
  },
  {
    id: 'gpx-to-video',
    name: 'GPX to video',
    summary: 'Turn a track into a video: the route draws itself on the map.',
    group: 'gpx',
  },
  {
    id: 'photo-location-remover',
    name: 'Photo location remover',
    summary: 'See where your photos were taken and remove the location.',
    group: 'photos',
    featured: true,
  },
  {
    id: 'geotag-photos',
    name: 'Geotag photos',
    summary: 'Add the place to camera photos from your GPX track.',
    group: 'photos',
  },
  {
    id: 'travel-year-poster',
    name: 'Travel year poster',
    summary: 'Every route of your year on one poster, with your totals.',
    group: 'history',
    featured: true,
  },
  {
    id: 'location-history-viewer',
    name: 'Location history viewer',
    summary: 'Open your Google Maps Timeline export: trips, places, countries.',
    group: 'history',
  },
  {
    id: 'hiking-time-calculator',
    name: 'Hiking time calculator',
    summary: 'How long a hike takes, from distance and climb or a GPX.',
    group: 'plan',
  },
  {
    id: 'motorcycle-fuel-range-calculator',
    name: 'Fuel range calculator',
    summary: "Your bike's range and where to fill up on a route.",
    group: 'plan',
  },
  {
    id: 'pace-speed-converter',
    name: 'Pace and speed converter',
    summary: 'Convert min/km, min/mi, km/h, mph and knots, and solve for time.',
    group: 'plan',
  },
  {
    id: 'daylight-calculator',
    name: 'Daylight calculator',
    summary: 'Sunrise, sunset and twilight, and back before dark.',
    group: 'plan',
  },
];

/** The tool with this id. Throws for an id missing from TOOLS (a build-time mistake). */
export function toolById(id: PageId): Tool {
  const tool = TOOLS.find((t) => t.id === id);
  if (!tool) throw new Error(`No tool "${id}" in TOOLS`);
  return tool;
}

/** The page address of a tool, or null when no tool has this id yet: a link to a later tool appears when it ships. */
export function toolHrefIfPresent(id: string, tools: readonly Tool[] = TOOLS): string | null {
  const tool = tools.find((t) => t.id === id);
  return tool ? pageById(tool.id).href : null;
}

/** Up to `count` other tools to suggest: the current tool's group first, then the rest, in registry order. */
export function relatedTools(current: PageId, tools: Tool[], count = 3): Tool[] {
  const group = tools.find((t) => t.id === current)?.group;
  const others = tools.filter((t) => t.id !== current);
  return [...others.filter((t) => t.group === group), ...others.filter((t) => t.group !== group)].slice(0, count);
}

/** schema.org WebApplication for a free tool page; `requirements` becomes browserRequirements when given. */
export function toolJsonLd(opts: { name: string; path: string; description: string; requirements?: string }) {
  return {
    '@type': 'WebApplication',
    name: opts.name,
    url: `https://traceata.com${opts.path}`,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any (runs in the browser)',
    ...(opts.requirements ? { browserRequirements: opts.requirements } : {}),
    description: opts.description,
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    publisher: { '@type': 'Organization', name: 'Traceata', url: 'https://traceata.com/' },
  };
}

/**
 * schema.org ItemList of the tools, for the hub page. `localized` gives the hub's language: each tool's
 * name from `names` (its English name where a name is missing) and its address in that language.
 */
export function toolsItemListJsonLd(
  tools: Tool[],
  localized?: { locale: Locale; names: Partial<Record<ListedPageId, { name: string }>> },
) {
  return {
    '@type': 'ItemList',
    itemListElement: tools.map((t, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: localized?.names[t.id]?.name ?? t.name,
      url: `https://traceata.com${localized ? localizedPath(pageById(t.id).href, localized.locale) : pageById(t.id).href}`,
    })),
  };
}

export const FONTS_FULL =
  'https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,600;1,6..72,400&display=swap';
export const FONTS_UPRIGHT =
  'https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,400;6..72,600&display=swap';
