const copy = {
  title: 'GPX to Video: Animate Your Route, Free, No Upload | Traceata',
  description:
    'Turn a GPX file into a trip video: the route draws itself on the map while distance, time and climb count up. Free, made in your browser.',
  faqs: [
    {
      q: 'Is my GPX file uploaded to make the video?',
      a: 'No. Your browser reads the file and draws every frame on your device. Only the map background is downloaded, from OpenFreeMap.',
    },
    {
      q: 'What do I get?',
      a: 'An MP4 file in 720p or 1080p, tall, square or wide, 15, 30 or 60 seconds long, ready for Instagram, TikTok, YouTube or a message.',
    },
    {
      q: 'Does it work on iPhone and Android?',
      a: 'Yes, in a recent Safari, Chrome, Edge or Firefox. A phone takes a little longer to make the video than a computer.',
    },
    {
      q: 'My file has no times. Can it still be a video?',
      a: 'Yes. The route then draws at an even pace along its length, and the time is left out of the stats.',
    },
    {
      q: 'Why is there a map credit in the corner?',
      a: 'The map is made from OpenStreetMap data, whose licence asks for credit wherever the map is shown, a video included.',
    },
  ],
  og: {
    title: 'GPX to video: animate your route in the browser',
    description:
      'Drop a GPX file and get an MP4 where the route draws itself on the map while distance, time and climb count up. Nothing is uploaded.',
  },
  tool: {
    name: 'Traceata GPX to Video',
    requirements: 'Requires a browser with WebGL and WebCodecs video encoding',
  },
  steps: [
    {
      title: 'Open the track.',
      body: 'Drop a GPX file, or a KML, TCX or GeoJSON. Add photos in the Photos tab if you want them in the video.',
    },
    {
      title: 'Pick the shape and length.',
      body: 'Tall for stories, square for a feed, wide for a screen. 15, 30 or 60 seconds, in 720p or 1080p.',
    },
    {
      title: 'Make it and save the MP4.',
      body: 'Your browser draws every frame and saves an MP4 you can post anywhere. Nothing is uploaded.',
    },
  ],
  privacy: [
    'Your track and photos are read in your browser. The video is made on your device, and none of it is uploaded, stored or sent anywhere.',
    'To draw the map, your browser loads map tiles from <a href="https://openfreemap.org/">OpenFreeMap</a>. The tile server sees which area you are looking at, never your files.',
  ],
  app: {
    heading: 'Want satellite maps and your photos picked for you?',
    body: 'The Traceata app on iPhone records the trip, finds your photos by time and place, and makes the video with satellite maps, notes and up to 4K. Keep up to 5 trips free. <a href="/trip-video/">See trip videos in the app</a>.',
  },
  kicker: 'Free tool',
  heading: 'Turn a GPX file into a trip video',
  dek: "The route draws itself across the map while the distance, time and climb count up. Your photos can pop up where you took them. It's all made in your browser, and nothing is uploaded.",
  toolLabel: 'GPX to video',
  howToHeading: 'How to turn a GPX file into a video',
  dropTitle: 'Drop a GPX file to make a video',
  dropButton: 'Choose a GPX file',
};

export type GpxToVideoCopy = typeof copy;
export default copy;
