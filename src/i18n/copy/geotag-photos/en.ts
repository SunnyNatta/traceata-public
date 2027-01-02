const copy = {
  title: 'Geotag Photos From a GPX Track, Free | Traceata',
  description:
    'Add GPS locations to camera photos by matching their time to your GPX track. Free and private: photos and track stay in your browser.',
  faqs: [
    {
      q: 'Are my photos uploaded?',
      a: 'No. The photos and the track are read in your browser, on your own device. They are never uploaded, stored or sent anywhere, and nothing is kept once you close the page. The only thing the page downloads is the map background, from OpenFreeMap.',
    },
    {
      q: "My camera's clock was wrong. What do I do?",
      a: "Pick the time zone the camera's clock was set to. If it ran fast or slow, enter by how many minutes and seconds, or press This photo was taken here on a photo and choose its place on the track: the correction follows from it, and every photo moves with it.",
    },
    {
      q: 'Why are some photos far from the track?',
      a: "Each photo goes to the track point closest to its time. A photo taken before the track started, after it ended or during a gap in the recording lands at the nearest point, and its row says how far off it is. Check the camera's time zone and clock first.",
    },
    {
      q: 'Does it work with RAW or HEIC photos?',
      a: 'Not yet. Only JPEG photos are supported for now. On iPhone, Settings › Camera › Formats › Most Compatible makes new photos JPEG, and sharing from Photos can export a JPEG.',
    },
    {
      q: 'Will Lightroom and Google Photos see the location?',
      a: 'The location is written as standard EXIF GPS data, the same place other cameras and phones put it, so apps that read a photo’s location read it. Only the location is added: the picture is copied exactly, and your own date and time fields are left as they were.',
    },
    {
      q: 'Do I need this if I use Traceata?',
      a: 'No. Traceata, our iPhone app, places the photos you took on the route of each trip by time, even photos without a location, and keeps them on your phone.',
    },
  ],
  og: {
    title: 'Geotag photos from a GPX track, in your browser',
    description:
      'Match camera photos to your GPX track by time and download copies with the place written in. Nothing is uploaded.',
  },
  tool: {
    name: 'Traceata Photo Geotagger',
    requirements: 'Requires a browser with WebGL for the map',
  },
  steps: [
    { title: 'Open the track.', body: 'Drop a .gpx file above, or choose one.' },
    { title: 'Add the photos.', body: 'Choose JPEG photos from your camera.' },
    {
      title: 'Line up the clocks.',
      body: "Pick the camera's time zone, or press a photo's place on the track to set the correction.",
    },
    { title: 'Download.', body: "Copies with the location written in; your originals aren't changed." },
  ],
  privacy: [
    'Your photos and track are read in your browser and never uploaded.',
    'Pictures are copied exactly: nothing is re-compressed.',
    'To draw the map, your browser loads map tiles from <a href="https://openfreemap.org/">OpenFreeMap</a>. The tile server sees which area you\'re looking at, never your files.',
  ],
  app: {
    heading: 'Photos on the route, automatically',
    body: 'Traceata, our iPhone app, places your photos on the route of each trip by time, even photos without a location, and keeps them on your phone. No account.',
  },
  kicker: 'Free photo geotagger',
  heading: 'Put your camera photos on the map.',
  dek: 'Your camera knows when each photo was taken; your GPX track knows where you were. Match them, and write the place into copies of your photos. Everything happens here in your browser.',
  toolLabel: 'Photo geotagger',
  howToHeading: 'How to geotag photos from a GPX file',
  dropTitle: 'Drop your GPX track first',
  dropButton: 'Choose a GPX file',
};

export type GeotagPhotosCopy = typeof copy;
export default copy;
