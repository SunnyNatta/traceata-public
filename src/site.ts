// The site's pages, in the order they appear in the nav and footer.
export type PageId = 'home' | 'about' | 'adventure' | 'imports' | 'trip-memories' | 'privacy';

export const SUPPORT_EMAIL = 'support@traceata.com';

export const APP_STORE_ID = '6839419490';
export const APP_STORE_URL = `https://apps.apple.com/app/id${APP_STORE_ID}`;

/** Share-card image for pages that don't pass their own `og`. */
export const DEFAULT_OG_IMAGE = '/images/screenshots/01-recording-live-map.jpg?v=20261213';

export const PAGES: { id: Exclude<PageId, 'home'>; href: string; nav: string; footer: string }[] = [
  { id: 'about', href: '/about/', nav: 'About', footer: 'About' },
  { id: 'adventure', href: '/multi-day-adventure/', nav: 'Adventure', footer: 'Adventure' },
  { id: 'imports', href: '/imports/', nav: 'Imports', footer: 'Imports' },
  { id: 'trip-memories', href: '/trip-memories/', nav: 'Trip story', footer: 'Trip story' },
  { id: 'privacy', href: '/privacy/', nav: 'Privacy', footer: 'Privacy Policy' },
];

export const FONTS_FULL =
  'https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,600;1,6..72,400&display=swap';
export const FONTS_UPRIGHT =
  'https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,400;6..72,600&display=swap';
