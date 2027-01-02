// Words of the "Polarsteps alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';

const faqs: Faq[] = [
  {
    q: 'Is there a Polarsteps alternative without an account?',
    a: 'Traceata keeps a travel journal with no account at all. It has no servers, followers or public profile: your trips, photos and notes stay on your iPhone unless you send them to someone.',
  },
  {
    q: 'Can I export a Polarsteps trip as GPX?',
    a: "Polarsteps' help centre doesn't list GPX. Its data download contains your photos and JSON files, including your locations and the text of your steps.",
  },
  {
    q: 'Can I move my Polarsteps trips to Traceata?',
    a: 'Not directly. Traceata opens GPX, KML and FIT files, and Polarsteps gives you JSON. If you also recorded the trip with a watch or another app, import that track instead, and photos from your library join it by the time they were taken.',
  },
  {
    q: 'Can family follow my trip live in Traceata?',
    a: 'No. Traceata has no live sharing. You can send a video, postcards or a photo set along the way with any app. If people at home want to follow your map as you go, Polarsteps does that well.',
  },
  {
    q: 'Can Traceata record a trip of several weeks?',
    a: 'Yes. Choose Multi-day adventure and tap Record on the first day. It records the whole trip as one, and is built to use about 5% battery a day when you are mostly staying put. It counts as one trip.',
  },
  {
    q: 'Can I make a book of my trip?',
    a: 'As a PDF, yes. Put the trips from one holiday into a journey, read it as a book in the app and share it as a PDF in one of five looks, free. Traceata does not print or ship books. Polarsteps sells printed Travel Books.',
  },
  {
    q: 'Does Traceata cost money?',
    a: 'Traceata is free to download and you can keep up to 5 trips free, forever. One payment unlocks unlimited trips and full videos. There is no subscription, and it is for iPhone only.',
  },
];

const copy = {
  title: 'Polarsteps Alternative: Private Travel Journal | Traceata',
  description:
    'Looking for a private Polarsteps alternative? Traceata keeps your travel journal on your iPhone: route, photos, notes and PDF books. No account, no followers.',
  og: {
    title: 'A private Polarsteps alternative: your travels, kept on your iPhone',
    description:
      'A travel journal with no account and no followers. Your route, your photos and your notes, on your phone.',
  },
  kicker: 'Polarsteps alternative',
  h1: 'A private Polarsteps alternative for travels you keep to yourself.',
  dek: "Traceata records your trip and turns it into a journal: the route, your photos where you took them, and your notes. There's no account, no followers and no profile, and it all stays on your iPhone.",
  /** The month the claims about Polarsteps were last checked; shown in the template's sentences. */
  checked: 'December 2026',
  /** What Polarsteps does that Traceata doesn't. */
  strengths: [
    'Friends and family following your trip as it happens, even without an account.',
    'Printed, hardcover Travel Books, delivered to you.',
    'Travelling together: several people adding to one trip.',
    'Planning: an itinerary planner and ideas from other travellers.',
    'An Android app and a website, with your trips on both.',
  ],
  /** The comparison table: row label, then Polarsteps's cell and Traceata's cell. */
  rows: [
    {
      label: 'Account',
      other: 'A Polarsteps account; your trips are kept by Polarsteps',
      traceata: 'None, ever',
    },
    {
      label: 'Who sees your trips',
      other: 'Only me, Followers or Everyone, per trip. New trips start as Followers, and you approve who follows you',
      traceata: 'Only you. Nothing is shared unless you send it',
    },
    {
      label: 'Public profile',
      other: 'Your name, picture, home city and country can be found by others; a pseudonym is allowed',
      traceata: 'None',
    },
    {
      label: 'Data linked to you (App Store privacy details)',
      other:
        'Purchases, financial info, location, contact info, contacts, photos and videos, search history, identifiers, usage and diagnostics',
      traceata: 'None: Traceata has no servers and collects nothing',
    },
    {
      label: 'Data used to track you (App Store privacy details)',
      other: 'Purchases, identifiers and usage data',
      traceata: 'None',
    },
    {
      label: 'How the route is recorded',
      other: 'On iPhone, mostly from Wi-Fi and mobile signals, using about 4% battery a day',
      traceata:
        'Full GPS for a hike, ride or drive; a lighter, rougher route on a Multi-day adventure, about 5% a day when mostly staying put',
    },
    {
      label: 'Export',
      other: 'Your photos and JSON files, by email link',
      traceata: 'GPX, KML or FIT from the app, and a full backup to a file you keep',
    },
    {
      label: 'Books',
      other: 'Printed Travel Books, sold per book',
      traceata: 'PDF books in five looks, free',
    },
    {
      label: 'Price',
      other: 'Free, with an optional Plus subscription for 3D maps, extra statistics and more',
      traceata: 'Keep 5 trips free, or pay once',
    },
  ],
  moveHeading: 'What you can bring from Polarsteps',
  /** HTML. */
  moveSteps: [
    '<b>Save a copy of your data first.</b> In Polarsteps, open Settings, then Account, and tap Download my data. You get an email with a link to your photos, your locations and the text of your steps. It is worth having whatever you decide.',
    "<b>Know the limit.</b> The locations are in a JSON file, and Traceata doesn't open JSON. It imports GPX, KML and FIT, so a Polarsteps trip can't come straight across.",
    '<b>Use another track if you have one.</b> A watch, a bike computer or another app may have recorded the same days. Import that file, or the workout from Apple Health, and photos you took at the time join it on the map. <a href="/blog/import-gpx-fit-apple-health/">More on imports</a>.',
    '<b>Or start with the next trip.</b> Leave the old ones where they are and record the next one in Traceata. <a href="/blog/multi-day-adventure/">How to record a trip of several days</a>.',
  ],
  faqs,
  /** Where the claims about Polarsteps come from. Keep each url as it is. */
  sources: [
    {
      label: 'Polarsteps help: export a copy of my data',
      url: 'https://support.polarsteps.com/hc/en-us/articles/24266264821138-How-can-I-export-a-copy-of-my-data',
    },
    {
      label: 'Polarsteps help: who can see my location',
      url: 'https://support.polarsteps.com/hc/en-us/articles/38644843536018-Who-can-see-my-location-on-Polarsteps',
    },
    {
      label: 'Polarsteps help: which parts of my profile are public',
      url: 'https://support.polarsteps.com/hc/en-us/articles/38224904688786-Which-parts-of-my-profile-can-other-people-see-publicly',
    },
    {
      label: 'Polarsteps help: how the Travel Tracker works',
      url: 'https://support.polarsteps.com/hc/en-us/articles/24266585115026-How-does-the-Travel-Tracker-work-Does-it-use-GPS',
    },
    {
      label: 'Polarsteps help: how much battery the app uses',
      url: 'https://support.polarsteps.com/hc/en-us/articles/24268094419474-How-much-battery-does-the-app-use',
    },
    {
      label: 'Polarsteps help: is Polarsteps free',
      url: 'https://support.polarsteps.com/hc/en-us/articles/29003435822866-Is-Polarsteps-free',
    },
    {
      label: 'Polarsteps on the App Store, including App Privacy',
      url: 'https://apps.apple.com/us/app/polarsteps/id947925763',
    },
  ],
  /** The page's own feature sections, keyed by section. alt describes the screenshot; paragraphs and more are HTML. */
  features: {
    journal: {
      alt: 'A trip page read like a diary: a chapter with two people with raised arms on a salt flat and 14 more photos',
      heading: 'Written for you, not for followers',
      paragraphs: [
        'Each trip is a page you can reread years later: the route on a map, the photos placed where you took them, and your notes. Your photos stay in your Photos library; Traceata reads them there and never uploads them.',
      ],
      more: '<a href="/private-trip-journal/">What private means in Traceata →</a>',
    },
    book: {
      alt: 'A page of a journey PDF in the Photo Book look: a large photo running to the edges of the page above a chapter and a small map',
      heading: 'A book of the whole journey',
      paragraphs: [
        'Put the trips that belong together into a journey and read it as one book, with a cover, a map and a part for each trip. Share it as a PDF in five looks: photo book, storybook, magazine, atlas or scrapbook. All five are free. <a href="/blog/traceata-1-4-journeys-pdf-looks-postcards/">See the five looks →</a>',
      ],
    },
  },
};

export type PolarstepsAlternativeCopy = typeof copy;
export default copy;
