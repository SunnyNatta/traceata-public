// The words that shared components and templates own (not the pages that use them). Keyed by
// component. HTML strings are trusted build-time copy and may hold links and <b>.
const copy = {
  faq: { heading: 'Questions' },
  appStoreBadge: { alt: 'Download on the App Store' },
  privacyBadges: {
    label: 'Private by default',
    /** Each badge: the bold word, then the rest. */
    items: [
      { bold: 'No', rest: 'account, ever' },
      { bold: 'No', rest: 'cloud, no feed' },
      { bold: '100%', rest: 'on your iPhone' },
      { bold: 'No', rest: 'subscription' },
    ],
  },
  relatedTools: { heading: 'More free tools', seeAll: 'See all free tools' },
  toolPage: {
    privateHeading: 'Private by design',
    /** HTML. */
    privacyPolicy: 'See the <a href="/privacy/">privacy policy</a>.',
    getApp: 'Get Traceata on the App Store',
  },
  tripVideoHook: {
    videoLabel:
      'A Traceata trip video: the route draws itself across the map while photos pop up where they were taken',
    stillLabel: 'A Traceata trip page: the route across a salt flat with photos pinned where they were taken',
    videoCaption: 'The route draws itself, and your photos pop up where you took them.',
    stillCaption:
      'Your route, with each photo pinned where you took it. In the video, they pop up as the route draws itself.',
  },
  routeMap: {
    label: 'Route and photos',
    hint: 'Tap a pin to see the photo taken there. Start is the white dot, end is the orange one.',
  },
  /** Shared by the activity and alternative page templates. */
  landing: {
    freeTrips: 'Keep up to 5 trips free.',
    ctaNote: 'Free on the App Store. Keep up to 5 trips free, forever.',
    more: 'More from Traceata',
    videoName: 'A Traceata trip video',
    videoDescription: 'A trip played back as a video: the route draws itself and photos pop up where they were taken.',
  },
  activityPage: {
    activitiesHeading: 'Pick your activity',
    activitiesMore:
      "Traceata has 68 activities, on foot, on wheels, on the water, on snow and in the air. Don't see yours? Create your own, with a name, an icon and a colour, and choose its type so it records the right way. Make as many as you like.",
  },
  alternativePage: {
    /** `{other}` is the other app's name, `{checked}` the month its pages were read. */
    moveHeading: 'Bring your {other} history with you',
    compareHeading: '{other} and Traceata, side by side',
    compareNote:
      "Checked against {other}'s own pages in {checked}. Apps change, so check the details that matter to you.",
    strongerHeading: 'Where {other} does more',
    strongerIntro:
      'Traceata is a private journal, not a community or a full navigation suite. Stay with {other} if you rely on:',
    related: [
      { href: '/trip-video/', title: 'Trip videos', text: 'Your route and photos as a short film.' },
      {
        href: '/private-trip-journal/',
        title: 'A private trip journal',
        text: 'Every trip kept as a page, on your phone only.',
      },
      { href: '/blog/import-gpx-fit-apple-health/', title: 'Bring old trips', text: 'GPX, KML, FIT and Apple Health.' },
    ],
    sourcesHeading: 'Sources',
    sourcesNote:
      'What this page says about {other} comes from these pages, read in {checked}. {other} is a trademark of its owner; Traceata is not affiliated with it.',
  },
};

export type ComponentsCopy = typeof copy;
export default copy;
