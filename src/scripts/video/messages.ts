// Every visible string of the Video mode, and how an error becomes one of its failure notes. The mode and the drawing
// code own no words; they ask here. Pure.
import { duration } from '../gpx/format';
import { estimateBytes, estimateSeconds, makeEstimate, megabytes, type MakeEstimate, type TimeLeft } from './estimate';
import { FPS, frameSize, type LengthSeconds, type MapLook, type Quality, type Shape, type VideoSettings } from './spec';

const LOCALE = 'en';
const plural = new Intl.PluralRules(LOCALE);
const count = new Intl.NumberFormat(LOCALE);
const megabyteFormat = new Intl.NumberFormat(LOCALE, { style: 'unit', unit: 'megabyte', maximumFractionDigits: 0 });

// ---- The settings panel -----------------------------------------------------------------------------------------

export const PANEL = {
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
} as const;

export const SHAPE_LABELS: Record<Shape, string> = { tall: 'Tall 9:16', square: 'Square', wide: 'Wide 16:9' };
export const LENGTH_LABELS: Record<LengthSeconds, string> = { 15: '15 s', 30: '30 s', 60: '60 s' };
export const QUALITY_LABELS: Record<Quality, string> = { 720: '720p', 1080: '1080p' };
export const MAP_LABELS: Record<MapLook, string> = { night: 'Night', paper: 'Paper' };

export const SWITCHES = {
  title: { label: 'Title', hint: 'The title and date at the top' },
  stats: { hint: 'Count up as the route draws' },
  elevation: { label: 'Elevation profile', hint: 'Fills in along the bottom' },
  photos: { label: 'Photos' },
} as const;

export const NOTES = {
  noTimes: 'This track has no times, so time is left out',
  noElevation: 'This track has no elevation',
  addPhotos: 'Add photos in the Photos tab',
  photosNeedTimes: 'Needs times in the track to place photos',
} as const;

/** The stats switch's name, with only what the track has. */
export function statsLabel(has: { time: boolean; climb: boolean }): string {
  if (has.time && has.climb) return 'Distance, time and climb';
  if (has.time) return 'Distance and time';
  if (has.climb) return 'Distance and climb';
  return 'Distance';
}

/** "<k> photos placed in the Photos tab". */
export function photosHint(placed: number): string {
  return `${count.format(placed)} ${plural.select(placed) === 'one' ? 'photo' : 'photos'} placed in the Photos tab`;
}

export const sizeLine = (w: number, h: number): string => `${count.format(w).replaceAll(',', '')} × ${h}`;

/** "Less than a minute to make" or "About 2 minutes to make". */
export function makeWords(estimate: MakeEstimate): string {
  if (estimate.kind === 'under-a-minute') return 'Less than a minute to make';
  return `About ${estimate.minutes} ${estimate.minutes === 1 ? 'minute' : 'minutes'} to make`;
}

/** "1080 × 1920, 30 s. About 2 minutes to make, about 30 MB." */
export function summaryLine(settings: Pick<VideoSettings, 'shape' | 'quality' | 'length'>, coarse: boolean): string {
  const { width, height } = frameSize(settings.shape, settings.quality);
  const make = makeWords(makeEstimate(estimateSeconds(settings.quality, settings.length, coarse)));
  const size = megabyteFormat.format(megabytes(estimateBytes(settings.quality, settings.length)));
  return `${width} × ${height}, ${settings.length} s. ${make}, about ${size}.`;
}

// ---- The preview ------------------------------------------------------------------------------------------------

export const PREVIEW = {
  heading: 'Preview',
  play: 'Play preview',
  pause: 'Pause preview',
  position: 'Preview position',
  updating: 'Updating the map…',
  credit: '© OpenMapTiles © OpenStreetMap contributors',
  note: 'The preview is the real renderer at a small size. Map © OpenMapTiles © OpenStreetMap contributors, also written into the video.',
} as const;

export const previewSizeLine = (width: number, height: number): string => `${width} × ${height} · ${FPS} fps`;

/** "0:13 / 0:30". */
export function clock(seconds: number, total: number): string {
  const part = (s: number) => {
    const whole = Math.max(0, Math.floor(s));
    return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
  };
  return `${part(seconds)} / ${part(total)}`;
}

// ---- Making and ready -------------------------------------------------------------------------------------------

export const MAKING = {
  heading: 'Making your video',
  mapLoaded: 'Map loaded',
  drawing: 'Drawing frames',
  saving: 'Saving the MP4',
  keepOpen: "Keep this tab open. It's fastest while the tab is in front; in the background the browser slows it down.",
  cancel: 'Cancel',
  noUpload: 'Nothing is uploaded. The video is made on this device.',
  workingOut: 'Working out the time left…',
} as const;

/** "1080 × 1920, 30 s, Night map". */
export function makingLine(settings: Pick<VideoSettings, 'shape' | 'quality' | 'length' | 'map'>): string {
  const { width, height } = frameSize(settings.shape, settings.quality);
  return `${width} × ${height}, ${settings.length} s, ${MAP_LABELS[settings.map]} map`;
}

export const framesProgress = (done: number, total: number): string => `${done} / ${total}`;
export const percent = (fraction: number): string => `${Math.min(100, Math.max(0, Math.floor(fraction * 100)))}%`;

export function timeLeftLine(left: TimeLeft): string {
  if (left.kind === 'working-out') return MAKING.workingOut;
  return left.kind === 'seconds' ? `About ${left.seconds} s left` : `About ${left.minutes} min left`;
}

export const READY = {
  heading: 'Your video is ready',
  appTitle: 'Your photos, picked for you.',
  appBody:
    ' The Traceata app makes this video on iPhone with satellite maps, notes and up to 20 photos, found by when and where you took them.',
  appLink: 'See trip videos',
} as const;

export const madeIn = (seconds: number): string => `Made in ${duration(seconds, LOCALE)} on this device.`;

/** "MP4 · 1080 × 1920 · 30 s · 28 MB", from the real file size. */
export function fileLine(settings: Pick<VideoSettings, 'shape' | 'quality' | 'length'>, bytes: number): string {
  const { width, height } = frameSize(settings.shape, settings.quality);
  return `MP4 · ${width} × ${height} · ${settings.length} s · ${megabyteFormat.format(megabytes(bytes))}`;
}

// ---- The frame --------------------------------------------------------------------------------------------------

export const FRAME = {
  distance: 'Distance',
  time: 'Time',
  climb: 'Climb',
  site: 'traceata.com',
  credit: PREVIEW.credit,
  madeWith: 'Made with Traceata · traceata.com',
} as const;

export type StatId = 'distance' | 'time' | 'climb';

/** "18.4 km · 5:12 h · 600 m climb" for the end card. */
export function totalsLine(cells: readonly { id: StatId; value: string; unit: string }[]): string {
  return cells.map((c) => (c.id === 'climb' ? `${c.value} ${c.unit} climb` : `${c.value} ${c.unit}`)).join(' · ');
}

// ---- When it can't be made ---------------------------------------------------------------------------------------

export const NO_ENCODER = {
  title: "This browser can't make videos",
  body: "It can show the preview, but it can't save an MP4. A recent Chrome, Edge, Safari or Firefox can.",
} as const;
export const NO_1080 = { title: "This browser can't make a 1080p video.", body: 'Choose 720p.' } as const;

export type Failure = {
  title: string;
  body: string;
  /** What the primary button offers: the same settings again, or 720p. */
  retry: 'again' | '720p';
};

export const BACK_TO_SETTINGS = 'Back to settings';
export const TRY_AGAIN = 'Try again';
export const TRY_AT_720 = 'Try again at 720p';

/** The map still did not arrive in time, or a style or tile request failed. */
export class MapUnavailableError extends Error {
  constructor(message = 'The map did not load') {
    super(message);
    this.name = 'MapUnavailableError';
  }
}

export const MAP_FAILED: Failure = {
  title: "The map didn't load",
  body: 'The video needs the map background. Check your connection, then try again.',
  retry: 'again',
};

const FINISH_FAILED = "The video couldn't be finished";

function ranOutOfMemory(error: unknown): boolean {
  if (error instanceof RangeError) return true;
  if (typeof DOMException !== 'undefined' && error instanceof DOMException && error.name === 'QuotaExceededError')
    return true;
  const named = error instanceof Error ? `${error.name} ${error.message}` : '';
  return error instanceof Error && (error.name === 'QuotaExceededError' || /memory/i.test(named));
}

/** The note for an error: the map, running out of memory (at 1080p or at 720p), or anything else. */
export function failureFrom(error: unknown, quality: Quality): Failure {
  if (error instanceof MapUnavailableError) return MAP_FAILED;
  if (ranOutOfMemory(error)) {
    return quality === 1080
      ? {
          title: FINISH_FAILED,
          body: 'The browser ran out of memory at 1080p. Try 720p, or a shorter video.',
          retry: '720p',
        }
      : { title: FINISH_FAILED, body: 'The browser ran out of memory. Try a shorter video.', retry: 'again' };
  }
  return { title: FINISH_FAILED, body: 'Something went wrong while making the video. Try again.', retry: 'again' };
}

/** Announced through the workspace's live region as the state changes. */
export const ANNOUNCE = { making: MAKING.heading, ready: READY.heading } as const;
