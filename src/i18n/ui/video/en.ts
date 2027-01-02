// The Video mode's words (scripts/video/messages.ts reads them for scripts/workspace/modes/video.ts), including the
// words drawn into the video frame itself. `{width} × {height}` is the frame size in pixels, `{seconds}` the length.
import type { PluralForms } from '../../../lib/calc/words';

/** Widens a plural set to every form a language may need. */
const forms = (set: PluralForms): PluralForms => set;

const ui = {
  panel: {
    title: 'Title',
    shape: 'Shape',
    length: 'Length',
    quality: 'Quality',
    map: 'Map',
    show: 'Show',
    makeVideo: 'Make video',
    makingVideo: 'Making video…',
    downloadMp4: 'Download MP4',
    share: 'Share',
    changeSettings: 'Change settings and make another',
    tooShort: 'This track is too short to draw.',
  },
  shapes: { tall: 'Tall 9:16', square: 'Square', wide: 'Wide 16:9' },
  /** The length buttons: `{n}` seconds. */
  lengthLabel: '{n} s',
  /** The map looks, named as in the app. */
  maps: { night: 'Night', paper: 'Paper' },
  switches: {
    title: { label: 'Title', hint: 'The title and date at the top' },
    stats: { hint: 'Count up as the route draws' },
    elevation: { label: 'Elevation profile', hint: 'Fills in along the bottom' },
    photos: { label: 'Photos' },
  },
  notes: {
    noTimes: 'This track has no times, so time is left out',
    noElevation: 'This track has no elevation',
    addPhotos: 'Add photos in the Photos tab',
    photosNeedTimes: 'Needs times in the track to place photos',
  },
  /** The stats switch's name, with only what the track has. */
  stats: {
    all: 'Distance, time and climb',
    time: 'Distance and time',
    climb: 'Distance and climb',
    distance: 'Distance',
  },
  photosHint: forms({ one: '{n} photo placed in the Photos tab', other: '{n} photos placed in the Photos tab' }),
  make: {
    underAMinute: 'Less than a minute to make',
    minutes: forms({ one: 'About {n} minute to make', other: 'About {n} minutes to make' }),
  },
  /** `{make}` is one of the `make` lines; `{size}` is like `30 MB`. */
  summary: '{width} × {height}, {seconds} s. {make}, about {size}.',
  preview: {
    heading: 'Preview',
    play: 'Play preview',
    pause: 'Pause preview',
    position: 'Preview position',
    updating: 'Updating the map…',
    /** The map's licence credit, also drawn into the video. */
    credit: '© OpenMapTiles © OpenStreetMap contributors',
    note: 'The preview is the real renderer at a small size. Map © OpenMapTiles © OpenStreetMap contributors, also written into the video.',
    /** `{fps}` frames a second. */
    size: '{width} × {height} · {fps} fps',
    canvasLabel: 'A preview of the video',
  },
  making: {
    heading: 'Making your video',
    mapLoaded: 'Map loaded',
    drawing: 'Drawing frames',
    saving: 'Saving the MP4',
    keepOpen:
      "Keep this tab open. It's fastest while the tab is in front; in the background the browser slows it down.",
    cancel: 'Cancel',
    noUpload: 'Nothing is uploaded. The video is made on this device.',
    workingOut: 'Working out the time left…',
    /** `{map}` is a map look's name (Night, Paper). */
    line: '{width} × {height}, {seconds} s, {map} map',
    secondsLeft: 'About {n} s left',
    minutesLeft: 'About {n} min left',
  },
  ready: {
    heading: 'Your video is ready',
    appTitle: 'Your photos, picked for you.',
    /** Follows `appTitle` in the same paragraph, so it starts with a space. */
    appBody:
      ' The Traceata app makes this video on iPhone with satellite maps, notes and up to 20 photos, found by when and where you took them.',
    appLink: { label: 'See trip videos', href: '/trip-video/' },
    /** `{duration}` is like `1 min 12 s`. */
    madeIn: 'Made in {duration} on this device.',
    /** `{size}` is the file's size, like `28 MB`. */
    file: 'MP4 · {width} × {height} · {seconds} s · {size}',
    videoLabel: 'Your finished video',
    /** Part of the MP4's file name, after the track's name: lower case, words joined by dashes. */
    fileSuffix: 'video',
    /** The step's name in the workspace's list of changes. */
    stepLabel: 'Made a video',
  },
  /** Words drawn into the video frame. */
  frame: {
    distance: 'Distance',
    time: 'Time',
    climb: 'Climb',
    madeWith: 'Made with Traceata · traceata.com',
    /** The end card's totals: `{value} {unit}` per stat, the climb with its own words. */
    total: '{value} {unit}',
    climbTotal: '{value} {unit} climb',
    separator: ' · ',
    /** The time stat's units: `5:12 h` from an hour, else `42:10 min`. */
    hours: 'h',
    minutes: 'min',
  },
  noEncoder: {
    title: "This browser can't make videos",
    body: "It can show the preview, but it can't save an MP4. A recent Chrome, Edge, Safari or Firefox can.",
  },
  no1080: { title: "This browser can't make a 1080p video.", body: 'Choose 720p.' },
  backToSettings: 'Back to settings',
  tryAgain: 'Try again',
  tryAt720: 'Try again at 720p',
  failures: {
    mapTitle: "The map didn't load",
    mapBody: 'The video needs the map background. Check your connection, then try again.',
    finishTitle: "The video couldn't be finished",
    memory1080: 'The browser ran out of memory at 1080p. Try 720p, or a shorter video.',
    memory: 'The browser ran out of memory. Try a shorter video.',
    other: 'Something went wrong while making the video. Try again.',
  },
};

export type VideoUi = typeof ui;
export default ui;
