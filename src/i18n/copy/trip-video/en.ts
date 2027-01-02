// The trip video page. Strings with tags (<b>, <a>) are HTML: keep the tags around the words they mark.
import type { Faq } from '../../../site';

const faqs: Faq[] = [
  {
    q: 'How do I turn my trip into a video with my photos?',
    a: 'Record the trip in Traceata, or import it, then open it and create a trip video. Traceata picks photos from that trip for you. Choose the look, the shape and the length, and the video is made on your iPhone.',
  },
  {
    q: 'Do I need an account, or do I have to upload my trip?',
    a: "No. Traceata has no account and no servers. Your route and photos are read on your iPhone and the video is rendered there, with no upload and no queue. Your trip isn't uploaded unless you share it. Map images come from Apple Maps.",
  },
  {
    q: 'How does it know where my photos go?',
    a: 'Traceata looks at when and where each photo in your library was taken and places it on the route. No tagging and no dragging. It picks photos for the video, and you can choose which ones to show. Your photos stay in your Photos library; Traceata never copies or uploads them.',
  },
  {
    q: 'Can I make a video of a trip I did years ago?',
    a: 'Yes. Import the old track as a GPX, KML or FIT file. If the file has times, photos from your library join the trip by time, and the trip can become a video like any other.',
  },
  {
    q: 'Can I turn an Apple Health or Apple Watch workout into a trip video?',
    a: 'Yes. Traceata saves Apple Health workouts that have a GPS route, such as a hike, ride or paddle, as trips, and any trip can become a video. Apple Health import is free.',
  },
  {
    q: 'What shapes and lengths can the video be?',
    a: 'Free: tall for stories, 15 seconds, 1080p, with up to 3 photos and 3 notes. With the one-time unlock: tall, square or widescreen, 15, 30 or 60 seconds, up to 4K or 60 fps, satellite maps and up to 20 photos.',
  },
  {
    q: 'Can I make a video of a multi-day trip?',
    a: 'Yes. A Multi-day adventure records a trip of days or weeks as one trip, with the photos you took along the way on the map, so the whole journey can become one video.',
  },
  {
    q: 'What does it cost?',
    a: 'Traceata is free to download and you can keep up to 5 trips free, forever. Unlimited trips and full trip videos and photo sets come with one payment; the App Store shows the price in your currency. No subscription.',
  },
];

const copy = {
  title: 'Trip Video with Your Photos on the Map, Made on iPhone | Traceata',
  description:
    'Turn a hike, ride or road trip into a video: the route draws itself and your photos pop up where you took them. Made on your iPhone. No account.',
  faqs,
  /** The example clip's name and description for search engines (JSON-LD). */
  video: {
    name: 'Salar de Uyuni by Land Cruiser: a Traceata trip video',
    description:
      'A 160 km day across the Salar de Uyuni in Bolivia, played back as a video: the route draws itself on a satellite map and the photos from the trip pop up where they were taken. Made on iPhone with Traceata.',
  },
  og: {
    title: 'Your trip as a video, with your photos where you took them',
    description:
      'The route draws itself across the map and your photos pop up along it. Made on your iPhone, with no account and no upload.',
  },
  kicker: 'Trip videos',
  heading: 'Your trip as a video, with your photos where you took them.',
  dek: "Pick a trip and Traceata turns it into a short film. The route draws itself across the map, and your photos and notes pop up at the spots where they happened. It's all made on your iPhone, with nothing to upload.",
  /** Under the App Store badge. */
  fine: 'Keep up to 5 trips free.',
  example: {
    heading: 'An example: a day on the Salar de Uyuni',
    body: '160 km across the salt flat in a Land Cruiser, from the train cemetery to sunset, made into a video in Traceata. Watch the photos pop up where they were taken as the route draws itself.',
  },
  how: {
    heading: 'How to turn a trip into a video',
    /** Each step: a bold first sentence (`title`), then the rest (`body`). */
    steps: [
      {
        title: 'Record the trip, or bring it in.',
        body: 'Press Record and put the phone away, or import an old track from a GPX, KML or FIT file or an Apple Health workout.',
      },
      {
        title: 'Take photos as you normally would.',
        body: 'Any camera app works. Traceata finds them later by when and where you took them.',
      },
      {
        title: 'Open the trip and create a video.',
        body: 'Traceata picks the photos for you. A free video is tall and 15 seconds; the unlock adds square and widescreen, 30 and 60 seconds, and satellite maps.',
      },
      {
        title: 'Preview it, then render it on your phone.',
        body: 'No upload and no queue, in 1080p, or up to 4K with the unlock. Then share it, or keep it to yourself.',
      },
    ],
    note: 'Have a GPX file and no iPhone at hand? <a href="/gpx-to-video/">Make a simple trip video in your browser</a>.',
  },
  shape: {
    heading: 'The photos are picked for you',
    body: 'No timeline to edit and no clips to trim. Traceata picks photos from the trip and pins each one to the place you took it, so the video follows the day as it happened: the start, the view at the top, the café on the way home. Each photo and note pauses the ride for a moment, so it gets seen. Swap the photos if you like, pick the look and the length, and it does the rest.',
    more: 'See a real trip, ten years later →',
    /** The hint's words are what the screenshot shows. */
    alt: 'Selected photos, picked for you: railway tracks across the desert, a rusty train, salt in a hand, a cactus and a row of flags, with the hint Tap to remove, touch and hold to view',
  },
  any: {
    heading: 'For a hike, a ride, a road trip or a whole journey',
    body: 'Anything you record or import can become a video: a morning hike, a motorcycle ride, a paddle, a sailing day or a drive across a country. A <a href="/blog/multi-day-adventure/">Multi-day adventure</a> keeps a trip of days or weeks as one, so the whole journey becomes one film. Old tracks work too: bring them in from <a href="/blog/import-gpx-fit-apple-health/">GPX, FIT or Apple Health</a> and the photos from that day find their place.',
    alt: 'Video settings: format 9:16, 1:1 or 16:9, length 15, 30 or 60 seconds, quality 1080p30, 1080p60 or 4K30, and a line reading 5 pauses, 6.0 s of your 30 s video, above Preview and Render buttons',
  },
  private: {
    heading: "Made on your iPhone, not on someone's server",
    intro:
      'Many route-video tools work online: you sign up, upload your track and photos, and wait for the video to come back. Traceata does it the other way round.',
    table: {
      online: 'Online video makers',
      traceata: 'Traceata',
      rows: [
        { label: 'Account', online: 'Usually needed', traceata: 'None, ever' },
        { label: 'Your track and photos', online: 'Uploaded to be rendered', traceata: 'Stay on your iPhone' },
        { label: 'Rendering', online: 'On their servers, sometimes in a queue', traceata: 'On your phone, right away' },
        { label: 'Price', online: 'Often a subscription', traceata: '5 trips free, or pay once for unlimited' },
      ],
    },
    servers:
      'Traceata has no servers at all, so there is nowhere for your trips to go. <a href="/private-trip-journal/">Why private matters for a trip journal →</a>',
    compare:
      'Coming from another app? See how Traceata compares with <a href="/relive-alternative/">Relive</a>, <a href="/strava-alternative/">Strava</a>, <a href="/rever-alternative/">REVER</a> and <a href="/scenic-alternative/">Scenic</a>.',
  },
  faqHeading: 'Questions',
  more: {
    heading: 'More from Traceata',
    links: [
      {
        href: '/private-trip-journal/',
        title: 'A private trip journal',
        text: 'Every trip kept as a page, on your phone only.',
      },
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

export type TripVideoCopy = typeof copy;
export default copy;
