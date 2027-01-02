// The About page. Strings with <a> tags are HTML: keep each link around the words it marks.
const copy = {
  title: 'About Traceata: Private Trip Journal for iPhone',
  description:
    'What Traceata does: a private trip journal for iPhone with trip videos, photo sets and routes you follow turn by turn. No account.',
  og: {
    title: 'About Traceata: a private trip journal that keeps itself',
    description:
      'A private trip journal for iPhone: log any trip, keep your route, photos and notes on one page, make trip videos and photo sets, and follow a route turn by turn. No account.',
  },
  kicker: 'About Traceata',
  heading: 'A private trip journal that keeps itself.',
  dek: 'Traceata is an iPhone app that remembers where you went. Log the trip, then come home to a journal page with your route, photos and notes, a video to share, and a photo set to post. It can guide you on your next trip too. Kept on your phone and nowhere else.',
  journal: {
    heading: 'Your trip, kept as a journal',
    body: "When you finish, the trip turns into a page you'll actually want to reread: the route on a map, coloured by speed, with distance, time and elevation. Your photos and notes sit right where they happened, so the story tells itself. Old trips in other apps? Bring them in from GPX, KML or FIT files, or from Apple Health.",
    more: '<a href="/blog/salar-de-uyuni-ten-years-later/">See a real trip page →</a> &nbsp; <a href="/blog/import-gpx-fit-apple-health/">What you can import →</a>',
    alt: 'A trip page for a Salar de Uyuni road trip: the route across the salt flat with photos pinned where they were taken',
  },
  record: {
    heading: 'Log any trip, hands-free',
    body: 'Hike, paddle, ride, drive, sail, or just sit by a train window: Traceata records it. Press Record and put the phone away. It keeps going in the background, even with your navigation app on screen. Glance down for a big speedometer, a compass or the live map, or check the Lock Screen and Dynamic Island.',
    more: 'Away for two weeks? <a href="/blog/multi-day-adventure/">Record the whole trip as one adventure →</a>',
    /** The turn banner's words are what the screenshot shows (a road name in Norway). */
    alt: 'Recording at night: a 3D map with a turn banner reading Turn right onto Fv63 in 100 m, the arrival time, and Pause and Add note buttons',
  },
  video: {
    heading: 'Relive it as a trip video',
    body: 'Turn any trip into a short film. The route draws itself across the map while your best photos and notes pop up where they happened. Traceata picks the photos for you; you choose the shape (tall for stories, square or widescreen) and the length. It all renders on your iPhone, with no upload and no queue. Prefer stills? Make a photo set.',
    more: 'How trip videos work →',
    alts: [
      'Creating a trip video: map or satellite, and four photos from the trip picked for you',
      'Video options: portrait, square or widescreen, 15 to 60 seconds long, and quality up to 4K',
    ],
  },
  photoset: {
    heading: 'Share it as a photo set',
    body: 'Want something to post or send? Traceata makes a set of slides from your trip: a collage cover with the route map and photos, then your favourite photos with the title, date, distance and a note. Save them to Photos or share them straight from the app.',
    alts: [
      'Share Trip, Photo Set format: a preview strip of slides starting with a collage cover that has a route map and photos, and Share and Save to Photos buttons',
      'Share Trip, Photo Set format with a photo of railway tracks chosen as the cover, carrying the trip title, date, distance and note',
    ],
  },
  plans: {
    heading: 'Plan a route, then follow it',
    body: "Planning a day out? Draw the route on the map, add your stops and save it as a plan. On the day, tap Follow and Traceata guides you turn by turn: the next turn in a clear banner, spoken directions and your arrival time, right up to the Lock Screen. Wander off and it shows you the way back. Prefer another app? Open the route in Apple Maps. You can follow a trip you've done before, too.",
    alt: 'Following a plan in Oslo: a banner reading Bear left onto Strandveien in 300 m, then the next turn, with arrival time, minutes and kilometres left',
  },
  privacy: {
    heading: 'Private, by design',
    body: 'Traceata has no servers, so there\'s nothing to sign up for and nowhere for your trips to leak. Everything stays on your iPhone. We can\'t see your trips, sell them or lose them, because we never have them. <a href="/private-trip-journal/">What private means in Traceata</a> · <a href="/privacy/">Read the privacy policy</a>.',
  },
  cta: { text: 'Free on the App Store. Keep up to 5 trips free, forever.', button: 'How to get Traceata' },
};

export type AboutCopy = typeof copy;
export default copy;
