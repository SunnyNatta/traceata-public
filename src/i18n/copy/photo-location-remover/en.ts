const copy = {
  title: 'Remove Location From Photos, Free and Private | Traceata',
  description:
    'See which photos show where they were taken and remove the GPS location before you share them. In your browser: photos are never uploaded.',
  faqs: [
    {
      q: 'Are my photos uploaded?',
      a: 'No. The tool reads your photos in your browser, on your own device. They are never uploaded, stored or sent anywhere, and nothing is kept once you close the page. The only thing the page can download is the map background, and only if you open the map.',
    },
    {
      q: 'Does removing the location lower the quality?',
      a: 'No. The picture is copied exactly as it is, byte for byte. Nothing is decoded or compressed again, so the cleaned copy looks the same as the original. Only the hidden data around the picture is removed.',
    },
    {
      q: 'Do Instagram, WhatsApp and others remove the location anyway?',
      a: "Some do and some don't, and it can change. Photos sent as files or documents, by email, or as a link to a cloud folder usually keep their location. If you are not sure, make a copy here first.",
    },
    {
      q: 'Do photos I pick on iPhone still have their location?',
      a: "It depends on your iPhone and iOS version, and on whether you pick from the Photos library or from Files. Add one photo and look at the list: if it shows the Location badge, the photo still carries its place. If the tool says HEIC photos can't be read, export the photo as JPEG first (Settings › Camera › Formats › Most Compatible).",
    },
    {
      q: 'Can it read HEIC photos?',
      a: 'Not yet. Only JPEG photos are supported for now. On iPhone, Settings › Camera › Formats › Most Compatible makes new photos JPEG, and sharing from Photos can export a JPEG.',
    },
    {
      q: "What else is in a photo's hidden data?",
      a: 'The date and time, the camera and lens, the exposure settings, and often a small preview picture. Some apps add a description, the name of a city or a place, and a note about the software. Choose All hidden data to remove all of it; the picture, its colour profile and its orientation are kept.',
    },
  ],
  og: {
    title: 'See where your photos were taken, and remove it',
    description:
      'Check your photos for a hidden location and make copies without it. It all happens in your browser: the photos never leave your device.',
  },
  tool: {
    name: 'Traceata Photo Location Remover',
  },
  steps: [
    { title: 'Add the photos.', body: 'Drop JPEG photos above, or choose them.' },
    {
      title: 'See which ones give you away.',
      body: 'Photos with a location are listed first. Open the map to see the places.',
    },
    {
      title: 'Choose what to remove.',
      body: 'Location only keeps the date and camera; All hidden data removes everything.',
    },
    {
      title: 'Download the copies.',
      body: "Your originals aren't changed. On iPhone, Save or share puts the copies back in Photos.",
    },
  ],
  privacy: [
    'Your photos are read in your browser. They are never uploaded, stored or sent anywhere.',
    "The pictures are copied exactly: nothing is re-compressed, so there's no loss of quality.",
    'The map is off until you open it. When you do, your browser loads map tiles from <a href="https://openfreemap.org/">OpenFreeMap</a> for the places your photos were taken. The tile server sees those areas, never your photos.',
  ],
  app: {
    heading: 'Photos on the route, kept private',
    body: 'Traceata, our iPhone app, puts the photos you took on the route of each trip, and keeps them on your phone. Nothing is uploaded, and you decide what to share.',
  },
  kicker: 'Free photo location remover',
  heading: 'See where a photo was taken, and remove it.',
  dek: 'Phones write the place into every photo. Check your photos before you post or send them, and make copies without the location. Your photos are read here in your browser and never leave your device.',
  toolLabel: 'Photo location remover',
  howToHeading: 'How to remove location from photos',
  /** The line under the tool; the link goes to the photo geotagger. */
  reference: 'Want to add a location instead? <a href="/geotag-photos/">Geotag photos from a GPX track</a>.',
};

export type PhotoLocationRemoverCopy = typeof copy;
export default copy;
