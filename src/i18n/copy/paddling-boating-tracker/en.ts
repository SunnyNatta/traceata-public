import type { Faq } from '../../../site';

const faqs: Faq[] = [
  {
    q: 'Can I track a SUP, kayak or canoe trip on my iPhone?',
    a: 'Yes. Pick Stand-Up Paddleboarding, Kayaking or Canoeing in Traceata and tap Record. Your route on the water is saved with distance, time and speed, and the photos you take along the way appear on the map where you took them. No account needed.',
  },
  {
    q: 'Does it work with the phone in a dry bag?',
    a: 'Yes. Traceata records in the background with the screen off, so the phone can stay in a dry bag or a waterproof case for the whole trip. Take it out for photos when you want.',
  },
  {
    q: 'Does it show knots and nautical miles?',
    a: 'Sailing and Yachting show speed in knots and distance in nautical miles. Paddling and other water activities use kilometres or miles, as you prefer.',
    link: { href: '/pace-speed-converter/', label: 'Convert knots to km/h' },
  },
  {
    q: 'Can I record a boat trip as a passenger?',
    a: 'Yes. Record any boat trip, a ferry crossing, a whale-watching tour or a river cruise, and take photos and notes as you go. If no activity fits, create your own, such as "Ferry", with the water type.',
  },
  {
    q: 'Which water activities are there?',
    /** The list is the app's own activity names. */
    a: 'Stand-Up Paddleboarding, Kayaking, Canoeing, Paddle Sports, Rowing, Whitewater Rafting, Sailing, Yachting, Powerboating, Jet-Skiing, Fishing, Windsurfing, Kiteboarding, Surfing, Swimming, Underwater Diving and Water Sports. You can also create as many of your own as you like.',
  },
  {
    q: 'Can I make a video of the trip?',
    a: 'Yes. The route draws itself across the water and your photos pop up where you took them, made on your iPhone.',
  },
  {
    q: 'Is it free?',
    a: 'You can keep up to 5 trips free, forever. One payment unlocks unlimited trips and full videos. No subscription.',
  },
];

const copy = {
  heroAlt:
    'A Traceata trip page for a 5.4 km paddleboard loop on Bonnie Lake, with three photos pinned on the route on the water',
  title: 'SUP, Kayak and Boat Trip Tracker for iPhone | Traceata',
  description:
    'Record SUP, kayak, canoe, sailing and boat trips on iPhone: your route on the water, your photos where you took them, a video to share. No account.',
  og: {
    title: 'A SUP, kayak and boat trip tracker for iPhone',
    description:
      'Your route on the water, with your photos where you took them. Paddling, sailing, boating, or along for the ride. No account.',
  },
  kicker: 'On the water',
  h1: 'Your paddle, sail or boat trip, on the map with your photos.',
  dek: "SUP, kayak, canoe, sailing, a powerboat, or a ferry you're just riding on. Traceata records your route on the water, puts your photos where you took them, and keeps it all on your iPhone. No account.",
  activitiesIntro:
    "Traceata has activities for the water. Pick one on Record; it sets how closely you're followed and which units you see.",
  /** `name` is a group heading; the activity names inside `detail` are the app's own words. */
  activities: [
    {
      name: 'Paddling',
      detail:
        'Stand-Up Paddleboarding (SUP), Kayaking, Canoeing, Rowing, Whitewater Rafting, and Paddle Sports for any other paddle craft.',
    },
    {
      name: 'Under sail and power',
      detail: 'Sailing and Yachting in knots and nautical miles, Powerboating, Jet-Skiing, and Fishing.',
    },
    {
      name: 'On and in the waves',
      detail: 'Windsurfing, Kiteboarding, Surfing, Swimming, Underwater Diving, and Water Sports for anything else.',
    },
    {
      name: 'Your own',
      detail: 'a ferry, a canal boat, a river cruise: create an activity with the water type, as many as you like.',
    },
  ],
  stepsHeading: 'How a trip on the water goes',
  steps: [
    '<b>Pick your activity and tap Record</b> on the shore or at the dock. Set Location to Always.',
    '<b>Put the phone away.</b> A dry bag or a waterproof case is fine: Traceata records with the screen off.',
    '<b>Take photos when you stop.</b> Use any camera app. Add a note to pin the beach, the seal or the lunch spot.',
    '<b>Tap Finish back on land.</b> Your route on the water is saved with distance, time and speed, and your photos where you took them.',
  ],
  faqs,
  related: [
    { href: '/trip-video/', title: 'Trip videos', text: 'Your route and photos as a short film.' },
    { href: '/blog/multi-day-adventure/', title: 'Multi-day trips', text: 'A week of island hopping as one trip.' },
    { href: '/private-trip-journal/', title: 'A private trip journal', text: 'Every trip kept on your phone only.' },
  ],
  activityTypes: {
    /** "Watercraft and Nautical" is the app's own category name. */
    alt: "Traceata's activity picker showing the Watercraft and Nautical activities",
    heading: 'An activity for every way onto the water',
    /** HTML. */
    body: "Each activity sets how closely you're followed and when a stop counts as a pause. Sailing and Yachting count in knots and nautical miles. Can't find yours? Create it, with its own name, icon and colour.",
  },
  shore: {
    /** 1:31:23 is the moving time shown in the screenshot. */
    alt: "The Bonnie Lake paddle in Traceata, scrolled to its photos: the turquoise paddleboard on the water and the pine shore of the lake, above the trip's 5.4 km and 1:31:23 moving time",
    heading: 'Back on the shore, the paddle and its photos',
    /** HTML. "Paddle Sports" is the app's own activity name. */
    body: 'This loop on Bonnie Lake came in from Apple Health as a Paddle Sports workout. Photos from the lake sit on the route, and the trip keeps its distance and moving time. Recording in Traceata itself works the same way, with any water activity.',
  },
  custom: {
    /** "Island ferries" is the name typed in the screenshot. */
    alt: 'Creating an activity in Traceata: the name Island ferries, a description, and the Type menu open on its seven types',
    heading: 'Your own activities, as many as you like',
    /** HTML. "Watercraft &amp; Nautical" is the app's own type name. */
    body: 'Make "Ferry", "Canal boat" or "Dragon boat": give it a name, a description, an icon and a colour, and choose its type, Watercraft &amp; Nautical, so it records like the other water activities. Then turn the trip into a <a href="/trip-video/">video with your photos</a>.',
  },
};

export type PaddlingBoatingTrackerCopy = typeof copy;
export default copy;
