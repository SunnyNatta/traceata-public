import type { Faq } from '../../../site';

const faqs: Faq[] = [
  {
    q: 'Can I record my flight path as a passenger on iPhone?',
    a: 'Yes. Pick Air Travel in Traceata, made for flights as a passenger from gate to gate, and tap Record. Your route is saved on a map, with the photos you take from the window where you took them, and any notes you add.',
  },
  {
    q: 'Can I record a train or bus journey?',
    a: 'Yes. Pick Train Touring or Bus Touring. You sit back, take photos out of the window and add notes; Traceata draws the journey and puts them on the map.',
  },
  {
    q: 'Which flying activities are there?',
    /** The list is the app's own activity names. */
    a: 'Air Travel for flights as a passenger, Hot Air Ballooning, Paragliding, Hang Gliding, Paramotoring (PPG), Parachuting / Skydiving and General Aviation. The flying ones show speed in knots and altitude in feet.',
  },
  {
    q: 'Can I record a hot air balloon ride?',
    a: 'Yes. Pick Hot Air Ballooning and tap Record before you lift off. The drift of the flight is drawn on the map, with altitude in feet, and your photos from the basket appear where you took them.',
  },
  {
    q: "What if my kind of trip isn't there?",
    a: 'Create your own activity, as many as you like: a cable car, a helicopter tour, a tram ride. Give it a name, a description, an icon and a colour, and choose its type so it records the right way.',
  },
  {
    q: 'Can I turn the journey into a video?',
    a: 'Yes. The route draws itself across the map and your photos pop up where you took them, made on your iPhone.',
  },
  {
    q: 'Is it free?',
    a: 'You can keep up to 5 trips free, forever. One payment unlocks unlimited trips and full videos. No subscription.',
  },
];

const copy = {
  heroAlt:
    'A Traceata trip page for a 1,207 km flight to Bratislava recorded from the window seat, zoomed in on the last stretch from Lublin to the finish at Kraków, with a photo of the wing at sunset pinned on the line',
  title: 'Record a Flight, Train or Balloon Ride on iPhone | Traceata',
  description:
    'Record a flight, a train journey or a hot air balloon ride as a passenger on iPhone, with your photos and notes on the map. No account, no upload.',
  og: {
    title: 'Record a flight, a train journey or a balloon ride, as a passenger',
    description:
      'Sit back, take photos out of the window, and get the journey back on a map with your photos where you took them.',
  },
  kicker: 'In the air, and along for the ride',
  h1: "Record the journey, even when you're not the one driving.",
  dek: "A flight, a train across the mountains, a hot air balloon at sunrise. You don't have to steer to keep the trip: press Record, take photos out of the window, add a note, and Traceata puts it all on the map. No account, and no upload.",
  activitiesIntro: 'Traceata has activities for flying and for travelling as a passenger. Pick one on Record.',
  /** `name` is a group heading; the activity names inside `detail` are the app's own words. */
  activities: [
    { name: 'As a passenger', detail: 'Air Travel for flights from gate to gate, Train Touring and Bus Touring.' },
    {
      name: 'Up in the air',
      detail:
        'Hot Air Ballooning, Paragliding, Hang Gliding, Paramotoring (PPG), Parachuting / Skydiving and General Aviation, in knots and feet.',
    },
    { name: 'Your own', detail: 'a cable car, a helicopter tour, a ferry: create an activity, as many as you like.' },
  ],
  stepsHeading: 'How a journey goes',
  steps: [
    '<b>Pick your activity and tap Record</b> before you set off. Set Location to Always.',
    '<b>Sit back.</b> Traceata records in the background, so the phone can sleep in your pocket or your bag between photos.',
    '<b>Take photos out of the window.</b> Use any camera app. Add a note for the mountain you flew over or the town the train passed.',
    '<b>Tap Finish when you arrive.</b> The journey is on the map, with your photos and notes where they happened.',
    '<b>Make it a video.</b> The route draws itself and your photos pop up along it.',
  ],
  faqs,
  related: [
    { href: '/blog/multi-day-adventure/', title: 'Multi-day trips', text: 'Flights, trains and towns, as one trip.' },
    { href: '/trip-video/', title: 'Trip videos', text: 'Your route and photos as a short film.' },
    { href: '/blog/how-to-record-a-trip/', title: 'Record a trip', text: 'The five steps, for any kind of trip.' },
  ],
  activityTypes: {
    /** "Aerial and Aviation" is the app's own category name. */
    alt: "Traceata's activity picker showing the Aerial and Aviation activities, from Air Travel to Hot Air Ballooning",
    heading: 'From the window seat to the balloon basket',
    /** HTML. */
    body: 'Air Travel is made for flying as a passenger. The flying activities, from a hot air balloon to a small plane, count speed in knots and altitude in feet. On a long trip with flights, trains and towns in between, a <a href="/blog/multi-day-adventure/">Multi-day adventure</a> keeps the whole journey as one trip, with each flight a straight line between airports.',
  },
  custom: {
    /** "Island ferries" is the name typed in the screenshot. */
    alt: 'Creating an activity in Traceata: the name Island ferries, a description, and the Type menu open on its seven types',
    heading: 'Make your own activities',
    /** HTML. "Aerial &amp; Aviation" is the app's own type name. */
    body: 'A cable car up the mountain, a helicopter tour, the night ferry: create an activity for it, with a name, a description, an icon and a colour. Its type, such as Aerial &amp; Aviation, sets how it records. Make as many as you like.',
  },
};

export type FlightPassengerTripTrackerCopy = typeof copy;
export default copy;
