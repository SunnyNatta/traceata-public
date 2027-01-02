// The privacy policy. It is legal text: translate it with care, keep every fact, link and date, and keep the
// tags (<b>, <a>) around the words they mark. Strings are HTML except headings (`text`).

/** One block of the policy, in page order: a heading (with an optional anchor id), a paragraph or a list. */
export type PolicyBlock =
  | { kind: 'h2'; text: string; id?: string }
  | { kind: 'p'; html: string; id?: string }
  | { kind: 'ul'; items: string[] };

const blocks: PolicyBlock[] = [
  { kind: 'h2', text: 'We collect nothing' },
  {
    kind: 'p',
    html: "The Traceata app has no accounts, no servers, no analytics, and no advertising. We do not receive, store, or process any of your app data. There is nothing to breach, sell, or subpoena. We simply don't have it.",
  },
  { kind: 'h2', text: 'What stays on your iPhone' },
  {
    kind: 'p',
    html: "Your recorded tracks, trip notes and titles, saved places, trips imported from Apple Health, and your app settings are stored only on your device, inside the app's private storage.",
  },
  {
    kind: 'p',
    html: "Traceata doesn't copy, import or store your photos and videos. With your permission, it uses Apple's Photos framework to show the photos and videos taken during a trip's time frame, and to search your library for past trips. Captions you type in Traceata are written to those photos. They stay in your Photos library: Traceata reads them on your device and never uploads them. It may download an item from your own iCloud Photos to show it.",
  },
  {
    kind: 'p',
    html: "If you back up your iPhone, to iCloud or to your computer, the app's data is included in that backup like any other app's data. That backup is yours, encrypted, between you and Apple. We never see it.",
  },
  { kind: 'h2', text: 'Location, motion and notifications' },
  {
    kind: 'p',
    html: '<b>Location.</b> Traceata uses your location to record your trips and to show where you are on the map. While a trip is recording, it keeps recording in the background. If you set Location to Always, recording carries on more reliably with the app closed, and a Multi-day adventure needs it, because it records for days. Your trips are stored only on your iPhone and are never sent to us. Some features send locations to Apple or to OpenStreetMap: see <a href="#what-leaves">What leaves your iPhone</a>.',
  },
  {
    kind: 'p',
    html: '<b>Motion &amp; Fitness.</b> Traceata uses motion data to notice when you are standing still, so a Multi-day adventure can stop using location and save battery, and reads the barometer to record altitude. Motion data stays on your iPhone and is never sent anywhere.',
  },
  {
    kind: 'p',
    html: '<b>Notifications.</b> Reminders, such as the evening check-in during a Multi-day adventure, are scheduled by the app on your iPhone. There is no push server, and nothing about your trip leaves your device to send them.',
  },
  { kind: 'h2', text: 'What leaves your iPhone', id: 'what-leaves' },
  {
    kind: 'p',
    html: 'Traceata has no servers, so none of this comes to us. These requests go straight from your iPhone to the service named, which also sees your IP address, as any server does.',
  },
  {
    kind: 'ul',
    items: [
      '<b>Place names.</b> To name your trips and the places on them, including trips you import from files or Apple Health, Traceata sends a coordinate to <a href="https://www.apple.com/legal/privacy/">Apple</a>. This happens for trip titles, the trip story and Journal, PDFs, journeys, postcards and plans.',
      '<b>Trips from your photos.</b> From version 1.5.0, Traceata can find past trips from when and where your photos were taken. The search runs on your iPhone. To name a trip it found and its places, it sends their coordinates to <a href="https://www.apple.com/legal/privacy/">Apple</a>. Your photos are not sent.',
      '<b>Planning, search and rerouting.</b> Building a route sends its points to <a href="https://www.apple.com/legal/privacy/">Apple Maps</a>. Searching for a place sends your search words and the map area. If you leave a route you are following and a new way back is made, your position and a point on the route are sent too.',
      '<b>Stop signs.</b> When you follow a road or cycling route, Traceata asks <a href="https://osmfoundation.org/wiki/Privacy_Policy">OpenStreetMap</a>, through overpass-api.de, for the stop signs in the map squares (about 2 km) that the route crosses. It does not send your position, your route or your trips, but the squares show roughly where the route runs. The service also sees the app\'s version. The squares are kept on your iPhone for 30 days. Stop sign data © OpenStreetMap contributors.',
      '<b>Maps.</b> Showing a map, or drawing one into a video, picture or PDF, loads map images from <a href="https://www.apple.com/legal/privacy/">Apple Maps</a>, so Apple sees the area.',
    ],
  },
  { kind: 'h2', text: 'Photos' },
  {
    kind: 'p',
    html: "With your permission, Traceata reads photos in your Photo Library on your iPhone: to match them to a trip's time window, and to search the library for past trips from when and where they were taken. When you type a caption, Traceata writes it to that photo. To show an item kept in iCloud Photos, it may download it from your own iCloud. Photos are not copied into the app and are never uploaded by Traceata.",
  },
  { kind: 'h2', text: 'Apple Health' },
  {
    kind: 'p',
    html: "If you choose to import from Apple Health, Traceata asks for read-only access to your workouts and their GPS routes. It reads each workout's type, date, duration, distance and route so you can list your workouts and save the ones that have a route as trips. Workouts without a GPS route are not saved. Traceata never writes anything to Apple Health.",
  },
  {
    kind: 'p',
    html: 'A trip saved from a workout is stored only on your iPhone, like any other trip. Your Health data is never sent to us, sold or used for advertising. Like any trip, a trip saved from a workout may have a coordinate sent to Apple to name it. Traceata has no servers.',
  },
  {
    kind: 'p',
    html: 'Automatic import is optional and off until you turn it on, one workout type at a time. Past workouts are imported only if you choose so when you turn a type on. Once on, iOS can wake Traceata in the background when a new workout is recorded, so the app can check for it and save it as a trip. It only checks while automatic import is on and only for the workout types you selected. Turning a type off stops this for that type and keeps the trips you already have.',
  },
  {
    kind: 'p',
    html: 'You can change or withdraw access at any time in the Health app (your profile, then Apps) or in iOS Settings, then Health, then Data Access &amp; Devices. Deleting a trip in Traceata never changes or deletes anything in Apple Health.',
  },
  { kind: 'h2', text: 'Maps' },
  {
    kind: 'p',
    html: 'Map imagery is loaded from Apple Maps and is subject to <a href="https://www.apple.com/legal/privacy/">Apple\'s Privacy Policy</a>. Traceata does not upload your recorded tracks.',
  },
  { kind: 'h2', text: 'Dictation, diagnostics and purchases' },
  {
    kind: 'p',
    html: 'Dictating a note uses speech recognition on your iPhone. A diagnostics file, with no locations or trip content, leaves your iPhone only if you send it. Purchases are handled by Apple; we receive no payment details.',
  },
  { kind: 'h2', text: 'Sharing' },
  {
    kind: 'p',
    html: 'Exports and the iOS share sheet happen only when you tap them. Once you share something, that copy is governed by wherever you sent it.',
  },
  { kind: 'h2', text: 'This website' },
  {
    kind: 'p',
    html: 'This website (not the app) uses Cloudflare Web Analytics to count visits in aggregate: which pages are viewed, the referring site, and the country, browser and device type. The analytics use no cookies, store nothing on your device, and do not track individual visitors or follow you across sites. The Traceata app contains no analytics of any kind.',
  },
  {
    kind: 'p',
    html: 'If you pick a language on this website, we save that choice in your browser’s local storage, so that pages open in it next time. It stays on your device and is never sent to us. You can remove it by clearing this website’s data in your browser.',
  },
  {
    kind: 'p',
    html: 'Links from this website to the App Store say which kind of page they are on, such as a tool or the blog, or on a translated page, its language. They say nothing about you. Apple shows us only totals: how many downloads started from each kind of page or language.',
  },
  {
    kind: 'p',
    html: 'The <a href="/tools/">free tools</a> on this website read your files in your browser. Files are never uploaded, stored or sent to us or anyone else, and nothing is kept once you close the page. To draw a map, your browser loads map tiles from OpenFreeMap, which is delivered through Cloudflare. Those requests show your IP address and the area of the map you are viewing, but not your files. The photo location tool loads map tiles only when you open its map. The GPX to video tool draws the map into the video from the same tiles; the video is made on your device and is never uploaded. The travel poster draws its map itself from borders built into the page, so it loads no map tiles. The location history viewer works out where you live on your device to find trips; it never shows it or puts it in files. Its map loads tiles only when you press Show on a map. The daylight calculator can use your device’s location if you ask it to; the location stays on your device. Its map loads tiles only when you press Pick on a map.',
    id: 'map-tiles',
  },
  { kind: 'h2', text: 'Children' },
  {
    kind: 'p',
    html: 'The Traceata app does not knowingly collect data from anyone, including children under 13, because it does not collect data from anyone at all.',
  },
  { kind: 'h2', text: 'Changes' },
  {
    kind: 'p',
    html: "If this policy ever changes, the updated version will be posted here with a new effective date. Given the app's design, any change would be to describe something we started doing, which would also be described in the app itself.",
  },
  { kind: 'h2', text: 'Contact' },
  { kind: 'p', html: 'Questions about this policy: <a href="mailto:support@traceata.com">support@traceata.com</a>' },
];

const copy = {
  title: 'Privacy Policy — Traceata',
  description: 'Traceata collects nothing. The full privacy policy for the Traceata iOS app.',
  heading: 'Traceata Privacy Policy',
  /** `{date}` is the policy's effective date, written out by the page (`December 31, 2026`). */
  effective: '<b>Effective date:</b> {date}',
  summary:
    'Traceata is a private trip journal that keeps your trips on your device. We have no servers and receive nothing. Some features need Apple Maps or OpenStreetMap, and this page says exactly what they are sent.',
  blocks,
};

export type PrivacyCopy = typeof copy;
export default copy;
