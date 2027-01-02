// Every visible string of the Video mode, and how an error becomes one of its failure notes. The mode and the drawing
// code own no words; they ask here, and this module reads them from src/i18n/ui/video/. Pure.
import { fill } from '../../i18n/copy';
import { intlTag } from '../../i18n/ui';
import { ui } from '../../i18n/ui/video';
import { plural } from '../../lib/calc/words';
import { duration } from '../gpx/format';
import { estimateBytes, estimateSeconds, makeEstimate, megabytes, type MakeEstimate, type TimeLeft } from './estimate';
import { FPS, frameSize, type LengthSeconds, type MapLook, type Quality, type Shape, type VideoSettings } from './spec';

const LOCALE = intlTag();
const count = new Intl.NumberFormat(LOCALE);
const plainNumber = new Intl.NumberFormat(LOCALE, { useGrouping: false });
const megabyteFormat = new Intl.NumberFormat(LOCALE, { style: 'unit', unit: 'megabyte', maximumFractionDigits: 0 });
const percentFormat = new Intl.NumberFormat(LOCALE, { style: 'percent', maximumFractionDigits: 0 });

// ---- The settings panel -----------------------------------------------------------------------------------------

export const PANEL = ui.panel;

export const SHAPE_LABELS: Record<Shape, string> = ui.shapes;
export const LENGTH_LABELS: Record<LengthSeconds, string> = {
  15: fill(ui.lengthLabel, { n: 15 }),
  30: fill(ui.lengthLabel, { n: 30 }),
  60: fill(ui.lengthLabel, { n: 60 }),
};
export const QUALITY_LABELS: Record<Quality, string> = { 720: '720p', 1080: '1080p' };
export const MAP_LABELS: Record<MapLook, string> = ui.maps;

export const SWITCHES = ui.switches;

export const NOTES = ui.notes;

/** The stats switch's name, with only what the track has. */
export function statsLabel(has: { time: boolean; climb: boolean }): string {
  if (has.time && has.climb) return ui.stats.all;
  if (has.time) return ui.stats.time;
  if (has.climb) return ui.stats.climb;
  return ui.stats.distance;
}

/** "<k> photos placed in the Photos tab". */
export function photosHint(placed: number): string {
  return fill(plural(ui.photosHint, placed, LOCALE), { n: count.format(placed) });
}

export const sizeLine = (w: number, h: number): string => `${plainNumber.format(w)} × ${h}`;

/** "Less than a minute to make" or "About 2 minutes to make". */
export function makeWords(estimate: MakeEstimate): string {
  if (estimate.kind === 'under-a-minute') return ui.make.underAMinute;
  return fill(plural(ui.make.minutes, estimate.minutes, LOCALE), { n: count.format(estimate.minutes) });
}

/** "1080 × 1920, 30 s. About 2 minutes to make, about 30 MB." */
export function summaryLine(settings: Pick<VideoSettings, 'shape' | 'quality' | 'length'>, coarse: boolean): string {
  const { width, height } = frameSize(settings.shape, settings.quality);
  const make = makeWords(makeEstimate(estimateSeconds(settings.quality, settings.length, coarse)));
  const size = megabyteFormat.format(megabytes(estimateBytes(settings.quality, settings.length)));
  return fill(ui.summary, { width, height, seconds: settings.length, make, size });
}

// ---- The preview ------------------------------------------------------------------------------------------------

export const PREVIEW = ui.preview;

export const previewSizeLine = (width: number, height: number): string =>
  fill(ui.preview.size, { width, height, fps: FPS });

/** "0:13 / 0:30". */
export function clock(seconds: number, total: number): string {
  const part = (s: number) => {
    const whole = Math.max(0, Math.floor(s));
    return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
  };
  return `${part(seconds)} / ${part(total)}`;
}

// ---- Making and ready -------------------------------------------------------------------------------------------

export const MAKING = ui.making;

/** "1080 × 1920, 30 s, Night map". */
export function makingLine(settings: Pick<VideoSettings, 'shape' | 'quality' | 'length' | 'map'>): string {
  const { width, height } = frameSize(settings.shape, settings.quality);
  return fill(ui.making.line, { width, height, seconds: settings.length, map: MAP_LABELS[settings.map] });
}

export const framesProgress = (done: number, total: number): string => `${done} / ${total}`;
export const percent = (fraction: number): string =>
  percentFormat.format(Math.min(100, Math.max(0, Math.floor(fraction * 100))) / 100);

export function timeLeftLine(left: TimeLeft): string {
  if (left.kind === 'working-out') return MAKING.workingOut;
  return left.kind === 'seconds'
    ? fill(ui.making.secondsLeft, { n: left.seconds })
    : fill(ui.making.minutesLeft, { n: left.minutes });
}

export const READY = {
  heading: ui.ready.heading,
  appTitle: ui.ready.appTitle,
  appBody: ui.ready.appBody,
  appLink: ui.ready.appLink.label,
  /** The app's trip video page, in the page's language. */
  appHref: ui.ready.appLink.href,
  videoLabel: ui.ready.videoLabel,
  fileSuffix: ui.ready.fileSuffix,
  stepLabel: ui.ready.stepLabel,
};

export const madeIn = (seconds: number): string => fill(ui.ready.madeIn, { duration: duration(seconds, LOCALE) });

/** "MP4 · 1080 × 1920 · 30 s · 28 MB", from the real file size. */
export function fileLine(settings: Pick<VideoSettings, 'shape' | 'quality' | 'length'>, bytes: number): string {
  const { width, height } = frameSize(settings.shape, settings.quality);
  return fill(ui.ready.file, {
    width,
    height,
    seconds: settings.length,
    size: megabyteFormat.format(megabytes(bytes)),
  });
}

// ---- The frame --------------------------------------------------------------------------------------------------

export const FRAME = {
  distance: ui.frame.distance,
  time: ui.frame.time,
  climb: ui.frame.climb,
  site: 'traceata.com',
  credit: PREVIEW.credit,
  madeWith: ui.frame.madeWith,
};

export type StatId = 'distance' | 'time' | 'climb';

/** "18.4 km · 5:12 h · 600 m climb" for the end card. */
export function totalsLine(cells: readonly { id: StatId; value: string; unit: string }[]): string {
  return cells
    .map((c) => fill(c.id === 'climb' ? ui.frame.climbTotal : ui.frame.total, { value: c.value, unit: c.unit }))
    .join(ui.frame.separator);
}

// ---- When it can't be made ---------------------------------------------------------------------------------------

export const NO_ENCODER = ui.noEncoder;
export const NO_1080 = ui.no1080;

export type Failure = {
  title: string;
  body: string;
  /** What the primary button offers: the same settings again, or 720p. */
  retry: 'again' | '720p';
};

export const BACK_TO_SETTINGS = ui.backToSettings;
export const TRY_AGAIN = ui.tryAgain;
export const TRY_AT_720 = ui.tryAt720;

/** The map still did not arrive in time, or a style or tile request failed. */
export class MapUnavailableError extends Error {
  constructor(message = 'The map did not load') {
    super(message);
    this.name = 'MapUnavailableError';
  }
}

export const MAP_FAILED: Failure = {
  title: ui.failures.mapTitle,
  body: ui.failures.mapBody,
  retry: 'again',
};

const FINISH_FAILED = ui.failures.finishTitle;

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
      ? { title: FINISH_FAILED, body: ui.failures.memory1080, retry: '720p' }
      : { title: FINISH_FAILED, body: ui.failures.memory, retry: 'again' };
  }
  return { title: FINISH_FAILED, body: ui.failures.other, retry: 'again' };
}

/** Announced through the workspace's live region as the state changes. */
export const ANNOUNCE = { making: MAKING.heading, ready: READY.heading } as const;
