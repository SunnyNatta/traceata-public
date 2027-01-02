// The Video mode: turns the open track into a short MP4 where the route draws itself across the map while the
// distance, time and climb count up. Loaded the first time the Video tab opens. The preview and the render share
// one painter (video/draw.ts); the map is fetched once as a still (video/mapStill.ts); frames go through WebCodecs
// into an MP4 written by Mediabunny (video/encode.ts). The track, the photos and the video stay on the device.
// Titles and file names come from the visitor, so every node is built with createElement and textContent.
import { intlTag } from '../../../i18n/ui';
import { kickerDate, type Units } from '../../gpx/format';
import { chooseFonts, type Fonts } from '../../poster/fonts';
import { need } from '../../tools/dom';
import { downloadBlob } from '../../tools/download';
import { outputFileName } from '../../tools/fileName';
import { canShareFiles } from '../../tools/share';
import { drawFrame, measureTitle, type Ctx2D, type Scene, type ScenePhoto } from '../../video/draw';
import { encodable, encode, loadMediabunny } from '../../video/encode';
import { frameLayout, previewSize, stillPadding } from '../../video/layout';
import { makeStill, type Still } from '../../video/mapStill';
import {
  ANNOUNCE,
  BACK_TO_SETTINGS,
  clock,
  failureFrom,
  fileLine,
  framesProgress,
  LENGTH_LABELS,
  MAKING,
  makingLine,
  MAP_LABELS,
  madeIn,
  NO_1080,
  NO_ENCODER,
  NOTES,
  PANEL,
  percent,
  photosHint,
  PREVIEW,
  previewSizeLine,
  QUALITY_LABELS,
  READY,
  SHAPE_LABELS,
  statsLabel,
  summaryLine,
  SWITCHES,
  timeLeftLine,
  totalsLine,
  TRY_AGAIN,
  TRY_AT_720,
  type Failure,
} from '../../video/messages';
import { photoPoints, type PhotoPoint } from '../../video/photoPoints';
import {
  buildRoute,
  distanceFraction,
  fractionOfPoint,
  plateFlags,
  profile as buildProfile,
  statsAt,
  tooShort,
  unwrapLongitudes,
  type Profile,
  type Route,
} from '../../video/scene';
import { buildSeries } from '../../video/series';
import {
  BITRATE,
  frameCount,
  frameSize,
  FPS,
  LENGTHS,
  QUALITIES,
  SHAPES,
  TITLE_MAX,
  type LengthSeconds,
  type Quality,
  type Shape,
  type VideoSettings,
} from '../../video/spec';
import { maxPhotos, pickPhotos, timeline, type FrameState } from '../../video/timeline';
import { timeLeft } from '../../video/estimate';
import type { ToolContext, ToolHandle } from '../contract';
import { placedPhotoSources } from './photos';

const LOCALE = intlTag();
const STILL_DEBOUNCE_MS = 250;
const PREVIEW_EVERY = 6;
const TIME_LEFT_EVERY_MS = 1000;
/** The tallest a desktop preview is, per shape, and the widest for Wide. */
const PREVIEW_MAX = { tall: 600, square: 520, wideWidth: 720 } as const;

type Phase = 'settings' | 'making' | 'ready' | 'failed';

/** The settings for the open file, kept while the visitor is on other tabs and let go when another file opens. */
let kept: VideoSettings | null = null;

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className?: string,
  text?: string,
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

/** The 2D context of either kind of canvas, or null when the browser has none. */
function context2d(canvas: HTMLCanvasElement | OffscreenCanvas): Ctx2D | null {
  return canvas instanceof HTMLCanvasElement ? canvas.getContext('2d') : canvas.getContext('2d');
}
const stem = (name: string) => name.replace(/\.[^.]*$/, '');

/** The photo bitmaps of a render, made once and closed with it. */
type Bitmaps = { photos: Map<string, ScenePhoto>; close(): void };

function bitmapsOf(photos: Map<string, ScenePhoto>): Bitmaps {
  return {
    photos,
    close() {
      for (const p of photos.values()) p.bitmap.close();
      photos.clear();
    },
  };
}

async function decodePhotos(files: ReadonlyMap<string, File>, width: number): Promise<Bitmaps> {
  const photos = new Map<string, ScenePhoto>();
  for (const [id, file] of files) {
    try {
      const bitmap = await createImageBitmap(file, {
        imageOrientation: 'from-image',
        resizeWidth: width,
        resizeQuality: 'high',
      });
      photos.set(id, { bitmap, portrait: bitmap.height > bitmap.width });
    } catch {
      // A photo that can't be decoded is left out of the video; the others still play.
    }
  }
  return bitmapsOf(photos);
}

export function mount(ctx: ToolContext): ToolHandle {
  const { file, root } = ctx;
  const track = file.track;
  const series = buildSeries(track);
  const lon = unwrapLongitudes(track.lon);
  const lat = track.lat;
  const short = tooShort(track.cumulative);
  const coarse = matchMedia('(pointer: coarse)').matches;
  const defaultTitle = file.title.trim() || stem(file.name);
  const date = track.hasTimes && Number.isFinite(track.time[0]) ? kickerDate(track.time[0], LOCALE) : null;
  const live = need<HTMLElement>(document, '[data-gpxv-live]');
  let units: Units = ctx.units;
  let disposed = false;
  let phase: Phase = 'settings';

  kept ??= {
    title: defaultTitle.slice(0, TITLE_MAX),
    shape: 'tall',
    length: 30,
    quality: coarse ? 720 : 1080,
    map: matchMedia('(prefers-color-scheme: dark)').matches ? 'night' : 'paper',
    showTitle: true,
    showStats: true,
    showElevation: true,
    showPhotos: true,
  };
  const settings = kept;
  ctx.onFileEnd(() => {
    kept = null;
  });

  // ---- What the Photos tab has placed ------------------------------------------------------------------------------

  const sources = placedPhotoSources();
  const photoFiles = new Map((sources?.files ?? []).map((f) => [f.id, f.file]));
  const placed: PhotoPoint[] = sources
    ? photoPoints(
        sources.files,
        { zone: sources.zone, correction: sources.correction },
        { lon: track.lon, lat: track.lat, time: track.time, ele: track.ele, cumulative: track.cumulative },
        track.hasTimes,
      )
    : [];
  const placedByFraction = placed
    .map((p) => ({ id: p.id, fraction: fractionOfPoint(series, p.index), index: p.index }))
    .sort((a, b) => a.fraction - b.fraction);

  /** The settings as they apply to this track: a switch for what the track lacks is off. */
  const effective = (): VideoSettings => ({
    ...settings,
    showElevation: settings.showElevation && track.hasElevation,
    showPhotos: settings.showPhotos && track.hasTimes && placed.length > 0,
  });

  // ---- The scene -----------------------------------------------------------------------------------------------------

  let fonts: Fonts | null = null;
  const fontsReady = chooseFonts(() =>
    Promise.all([document.fonts.load('600 64px Newsreader'), document.fonts.load('500 24px system-ui')]),
  ).then((f) => {
    fonts = f;
    return f;
  });
  const routes = new WeakMap<Still, Route>();
  const profileOnce: { value: Profile | null } = {
    value: track.hasElevation ? buildProfile(series.distance, track.ele) : null,
  };

  function compose(
    c: Ctx2D,
    width: number,
    height: number,
    still: Still,
    photos: ReadonlyMap<string, ScenePhoto>,
  ): Scene {
    const eff = effective();
    const flags = plateFlags(eff, track);
    const shownDate = flags.date ? date : null;
    const text = measureTitle(c, fonts ?? chooseSystem(), width, height, eff.title, shownDate);
    const layout = frameLayout(width, height, flags, { titleWidth: text.width });
    let route = routes.get(still);
    if (!route) {
      route = buildRoute(still.xs, still.ys, series.pace, track.segmentStarts);
      routes.set(still, route);
    }
    return {
      width,
      height,
      look: eff.map,
      still: still.bitmap,
      route,
      layout,
      title: eff.title,
      cardTitle: eff.title.trim() || defaultTitle,
      date: shownDate,
      statsAt: flags.stats ? (f) => statsAt(series, f, units) : () => [],
      profile: flags.elevation ? profileOnce.value : null,
      cursorAt: (f) => distanceFraction(series, f),
      totals: totalsLine(statsAt(series, 1, units)),
      photos,
    };
  }
  const chooseSystem = (): Fonts => ({
    serif: "ui-serif, 'New York', Georgia, serif",
    sans: '-apple-system, BlinkMacSystemFont, system-ui, sans-serif',
  });

  /** The photos that play at this length, in route order. */
  function shownPhotos(length: LengthSeconds, usable: ReadonlySet<string>) {
    return pickPhotos(
      placedByFraction.filter((p) => usable.has(p.id)),
      maxPhotos(length),
    );
  }

  /** The padding and the key that tell when the map still must be made again (the safe area moved, or the size). */
  function stillSpec(width: number, height: number) {
    const eff = effective();
    const flags = plateFlags(eff, track);
    const layout = frameLayout(width, height, flags, { titleWidth: 0 });
    return {
      key: `${eff.map}|${width}x${height}|${JSON.stringify(flags)}`,
      padding: stillPadding(layout, width, height),
    };
  }

  // ---- The panel: settings -------------------------------------------------------------------------------------------

  const panel = el('div', 'gpxw-video');
  root.replaceChildren(panel);
  let capability: { checked: boolean; ok: Record<Quality, boolean> } = {
    checked: false,
    ok: { 720: true, 1080: true },
  };
  const capabilityFor = new Map<Shape, { 720: boolean; 1080: boolean }>();
  const refreshers: (() => void)[] = [];
  const refreshAll = () => {
    for (const refresh of refreshers) refresh();
  };

  function segmented<T extends string | number>(
    legend: string,
    options: readonly { value: T; label: string }[],
    get: () => T,
    set: (value: T) => void,
  ): HTMLFieldSetElement {
    const set$ = el('fieldset', 'gpxw-group gpxw-vseg');
    set$.append(el('legend', 'gpxv-overline', legend));
    const row = el('div', 'gpxw-vseg-row');
    const buttons = options.map((o) => {
      const button = el('button', 'gpxw-vseg-btn', o.label);
      button.type = 'button';
      button.addEventListener('click', () => {
        set(o.value);
        refreshAll();
      });
      row.append(button);
      return { button, value: o.value };
    });
    set$.append(row);
    refreshers.push(() => {
      for (const b of buttons) b.button.setAttribute('aria-pressed', String(b.value === get()));
    });
    return set$;
  }

  function switchRow(label: string, hint: string, get: () => boolean, set: (on: boolean) => void) {
    const wrap = el('label', 'gpxw-check');
    const input = el('input');
    input.type = 'checkbox';
    const text = el('span');
    const name = el('span', 'gpxw-vname', label);
    const note = el('small', undefined, hint);
    text.append(name, note);
    wrap.append(input, text);
    input.addEventListener('change', () => {
      set(input.checked);
      onSettingsChanged();
    });
    return {
      wrap,
      show(state: { label: string; note: string; checked: boolean; disabled: boolean }) {
        name.textContent = state.label;
        note.textContent = state.note;
        input.checked = state.checked;
        input.disabled = state.disabled;
      },
      input,
      get,
    };
  }

  const titleField = el('div', 'gpxw-group');
  const titleLabel = el('label', 'gpxv-overline', PANEL.title);
  titleLabel.htmlFor = 'gpxw-video-title';
  const titleInput = el('input', 'gpxw-text');
  titleInput.id = 'gpxw-video-title';
  titleInput.type = 'text';
  titleInput.maxLength = TITLE_MAX;
  titleInput.autocomplete = 'off';
  titleInput.value = settings.title;
  titleInput.addEventListener('input', () => {
    settings.title = titleInput.value;
    onSettingsChanged();
  });
  titleField.append(titleLabel, titleInput);

  const shapeSeg = segmented(
    PANEL.shape,
    SHAPES.map((s) => ({ value: s, label: SHAPE_LABELS[s] })),
    () => settings.shape,
    (v) => {
      settings.shape = v;
      void checkEncoders();
      onSettingsChanged(true);
    },
  );
  const lengthSeg = segmented(
    PANEL.length,
    LENGTHS.map((l) => ({ value: l, label: LENGTH_LABELS[l] })),
    () => settings.length,
    (v) => {
      settings.length = v;
      onSettingsChanged();
    },
  );
  const qualitySeg = segmented(
    PANEL.quality,
    QUALITIES.map((q) => ({ value: q, label: QUALITY_LABELS[q] })),
    () => settings.quality,
    (v) => {
      settings.quality = v;
      onSettingsChanged();
    },
  );
  const mapSeg = segmented(
    PANEL.map,
    (['night', 'paper'] as const).map((m) => ({ value: m, label: MAP_LABELS[m] })),
    () => settings.map,
    (v) => {
      settings.map = v;
      onSettingsChanged(true);
    },
  );

  const showGroup = el('fieldset', 'gpxw-group');
  showGroup.append(el('legend', 'gpxv-overline', PANEL.show));
  const titleSwitch = switchRow(
    SWITCHES.title.label,
    SWITCHES.title.hint,
    () => settings.showTitle,
    (on) => (settings.showTitle = on),
  );
  const statsSwitch = switchRow(
    statsLabel({ time: track.hasTimes, climb: track.hasElevation }),
    SWITCHES.stats.hint,
    () => settings.showStats,
    (on) => (settings.showStats = on),
  );
  const elevationSwitch = switchRow(
    SWITCHES.elevation.label,
    SWITCHES.elevation.hint,
    () => settings.showElevation,
    (on) => (settings.showElevation = on),
  );
  const photosSwitch = switchRow(
    SWITCHES.photos.label,
    photosHint(placed.length),
    () => settings.showPhotos,
    (on) => (settings.showPhotos = on),
  );
  showGroup.append(titleSwitch.wrap, statsSwitch.wrap, elevationSwitch.wrap, photosSwitch.wrap);

  const summary = el('p', 'gpxw-summary');
  const notice = el('div', 'gpxw-notice');
  notice.setAttribute('role', 'status');

  refreshers.push(() => {
    titleSwitch.show({
      label: SWITCHES.title.label,
      note: SWITCHES.title.hint,
      checked: settings.showTitle,
      disabled: false,
    });
    statsSwitch.show({
      label: statsLabel({ time: track.hasTimes, climb: track.hasElevation }),
      note: track.hasTimes ? SWITCHES.stats.hint : NOTES.noTimes,
      checked: settings.showStats,
      disabled: false,
    });
    elevationSwitch.show({
      label: SWITCHES.elevation.label,
      note: track.hasElevation ? SWITCHES.elevation.hint : NOTES.noElevation,
      checked: settings.showElevation && track.hasElevation,
      disabled: !track.hasElevation,
    });
    const photosOff = !track.hasTimes || placed.length === 0;
    photosSwitch.show({
      label: SWITCHES.photos.label,
      note: !track.hasTimes ? NOTES.photosNeedTimes : placed.length === 0 ? NOTES.addPhotos : photosHint(placed.length),
      checked: settings.showPhotos && !photosOff,
      disabled: photosOff,
    });
    summary.textContent = summaryLine(settings, coarse);
    const q = capability.ok;
    notice.replaceChildren();
    if (short) {
      notice.append(el('p', 'gpxw-hint', PANEL.tooShort));
    } else if (capability.checked && !q[720] && !q[1080]) {
      notice.append(el('b', undefined, NO_ENCODER.title), el('p', 'gpxw-hint', NO_ENCODER.body));
    } else if (capability.checked && !q[1080]) {
      notice.append(el('b', undefined, NO_1080.title), el('p', 'gpxw-hint', NO_1080.body));
    }
    refreshAction();
  });

  const settingsView = el('div', 'gpxw-group');
  settingsView.append(titleField, shapeSeg, lengthSeg, qualitySeg, mapSeg, showGroup, summary, notice);

  // ---- Can this browser encode ---------------------------------------------------------------------------------------

  async function checkEncoders() {
    const known = capabilityFor.get(settings.shape);
    if (known) {
      capability = { checked: true, ok: known };
      refreshAll();
      return;
    }
    const shape = settings.shape;
    const entries = await Promise.all(
      QUALITIES.map(async (q) => {
        const { width, height } = frameSize(shape, q);
        return [q, await encodable(width, height, BITRATE[q])] as const;
      }),
    );
    if (disposed) return;
    const ok = { 720: entries[0][1], 1080: entries[1][1] };
    capabilityFor.set(shape, ok);
    if (settings.shape === shape) {
      capability = { checked: true, ok };
      refreshAll();
    }
  }

  const canMake = () => phase === 'settings' && !short && capability.checked && capability.ok[settings.quality];

  function refreshAction() {
    if (phase === 'settings') ctx.setPrimaryAction({ label: PANEL.makeVideo, run: startRender, enabled: canMake() });
  }

  // ---- The preview stage ---------------------------------------------------------------------------------------------

  const stage = el('div', 'gpxv-vstage');
  const head = el('div', 'gpxv-vstage-head');
  const headTitle = el('span', 'gpxv-vstage-title', PREVIEW.heading);
  const headSize = el('span', 'gpxv-vstage-size');
  head.append(headTitle, headSize);
  const host = el('div', 'gpxv-vstage-host');
  const canvas = el('canvas', 'gpxv-vstage-canvas');
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', PREVIEW.canvasLabel);
  host.append(canvas);
  const bar = el('div', 'gpxv-vstage-bar');
  const play = el('button', 'gpxv-pill-btn gpxv-vstage-play', PREVIEW.play);
  play.type = 'button';
  const scrub = el('input', 'gpxv-vstage-scrub');
  scrub.type = 'range';
  scrub.min = '0';
  scrub.value = '0';
  scrub.step = '1';
  scrub.setAttribute('aria-label', PREVIEW.position);
  const clockEl = el('output', 'gpxv-vstage-clock');
  bar.append(play, scrub, clockEl);
  const status = el('p', 'gpxv-vstage-status');
  status.setAttribute('role', 'status');
  const note = el('p', 'gpxv-vstage-note', PREVIEW.note);
  stage.append(head, host, bar, status, note);

  const previewCtx = canvas.getContext('2d');
  let box = { width: 0, height: 0 };
  let size = { width: 0, height: 0 };
  let ratio = 1;
  let still: Still | null = null;
  let stillKey = '';
  let stillRebuild: { controller: AbortController; timer: number } | null = null;
  let scene: Scene | null = null;
  let frame = 0;
  let playing: number | null = null;
  let redraw = 0;
  const previewPhotos = bitmapsOf(new Map());
  let videoUrl: string | null = null;

  const frames = () => frameCount(settings.length);

  function stateAt(index: number): FrameState {
    const usable = new Set(previewPhotos.photos.keys());
    const photos = effective().showPhotos ? shownPhotos(settings.length, usable) : [];
    return timeline(settings.length, photos)(index);
  }

  function paint() {
    redraw = 0;
    if (!previewCtx || !still || phase === 'ready' || size.width === 0) return;
    scene ??= compose(previewCtx, size.width, size.height, still, previewPhotos.photos);
    drawFrame(previewCtx, scene, stateAt(frame), fonts ?? chooseSystem());
  }
  /** Redraws on the next animation frame: a burst of changes draws once. */
  function schedulePaint() {
    if (redraw === 0) redraw = requestAnimationFrame(paint);
  }
  function refreshClock() {
    scrub.max = String(frames() - 1);
    scrub.value = String(frame);
    const text = clock(frame / FPS, settings.length);
    clockEl.textContent = text;
    scrub.setAttribute('aria-valuetext', text);
  }

  function measureBox() {
    const width = Math.max(0, host.clientWidth);
    const height = Math.max(0, host.clientHeight);
    const cappedHeight =
      settings.shape === 'tall' ? PREVIEW_MAX.tall : settings.shape === 'square' ? PREVIEW_MAX.square : Infinity;
    const cappedWidth = settings.shape === 'wide' ? PREVIEW_MAX.wideWidth : Infinity;
    return { width: Math.min(width, cappedWidth), height: Math.min(height, cappedHeight) };
  }

  function layoutCanvas() {
    box = measureBox();
    const css = previewSize(settings.shape, box);
    ratio = Math.min(window.devicePixelRatio || 1, 2);
    const next = { width: Math.round(css.width * ratio), height: Math.round(css.height * ratio) };
    canvas.style.inlineSize = `${css.width}px`;
    canvas.style.blockSize = `${css.height}px`;
    if (next.width !== size.width || next.height !== size.height) {
      size = next;
      canvas.width = next.width;
      canvas.height = next.height;
      scene = null;
      return true;
    }
    return false;
  }

  async function ensurePreviewPhotos() {
    const eff = effective();
    if (!eff.showPhotos || size.width === 0) return;
    const want = shownPhotos(settings.length, new Set(photoFiles.keys())).filter(
      (p) => !previewPhotos.photos.has(p.id),
    );
    if (want.length === 0) return;
    const unit = Math.min(size.width, size.height) / 24;
    const width = Math.max(64, Math.ceil(8.4 * unit * 2));
    const files = new Map(
      want.map((p) => [p.id, photoFiles.get(p.id)] as const).filter((e): e is [string, File] => !!e[1]),
    );
    const more = await decodePhotos(files, width);
    if (disposed) {
      more.close();
      return;
    }
    for (const [id, p] of more.photos) previewPhotos.photos.set(id, p);
    scene = null;
    schedulePaint();
  }

  function setStatus(text: string) {
    status.textContent = text;
  }

  /** Makes a new map still for the preview when the shape, map, size or safe area changed; the old frame stays meanwhile. */
  function rebuildStill(immediately = false) {
    if (size.width === 0 || short) return;
    const spec = stillSpec(size.width, size.height);
    if (spec.key === stillKey && still) return;
    stillRebuild?.controller.abort();
    window.clearTimeout(stillRebuild?.timer);
    const controller = new AbortController();
    const run = async () => {
      setStatus(PREVIEW.updating);
      try {
        const made = await makeStill({
          look: settings.map,
          width: size.width,
          height: size.height,
          lon,
          lat,
          padding: spec.padding,
          signal: controller.signal,
        });
        if (disposed || controller.signal.aborted) {
          made.bitmap.close();
          return;
        }
        still?.bitmap.close();
        still = made;
        stillKey = spec.key;
        scene = null;
        setStatus('');
        schedulePaint();
      } catch (error) {
        if (controller.signal.aborted || disposed) return;
        setStatus(failureFrom(error, settings.quality).title);
      }
    };
    stillRebuild = {
      controller,
      timer: immediately ? 0 : window.setTimeout(() => void run(), STILL_DEBOUNCE_MS),
    };
    if (immediately) void run();
  }

  /** A setting changed: redraw at once, and make the map again if what it depends on changed. */
  function onSettingsChanged(mapAffected = false) {
    scene = null;
    if (frame > frames() - 1) frame = frames() - 1;
    refreshAll();
    refreshClock();
    headSize.textContent = previewSizeLine(...sizeParts());
    if (mapAffected || stillSpecChanged()) {
      if (mapAffected && layoutCanvas()) scene = null;
      rebuildStill();
    }
    schedulePaint();
    void ensurePreviewPhotos();
  }
  const sizeParts = (): [number, number] => {
    const { width, height } = frameSize(settings.shape, settings.quality);
    return [width, height];
  };
  const stillSpecChanged = () => size.width > 0 && stillSpec(size.width, size.height).key !== stillKey;

  // Playback is always the visitor's choice, so reduced motion changes nothing here.
  function stopPlaying() {
    if (playing !== null) cancelAnimationFrame(playing);
    playing = null;
    play.textContent = PREVIEW.play;
  }
  play.addEventListener('click', () => {
    if (playing !== null) {
      stopPlaying();
      return;
    }
    if (frame >= frames() - 1) frame = 0;
    const startFrame = frame;
    const startedAt = performance.now();
    play.textContent = PREVIEW.pause;
    const step = (now: number) => {
      frame = Math.min(frames() - 1, startFrame + Math.floor(((now - startedAt) / 1000) * FPS));
      refreshClock();
      paint();
      if (frame >= frames() - 1) stopPlaying();
      else playing = requestAnimationFrame(step);
    };
    playing = requestAnimationFrame(step);
  });
  scrub.addEventListener('input', () => {
    stopPlaying();
    frame = Number(scrub.value);
    refreshClock();
    schedulePaint();
  });

  const resizer = new ResizeObserver(() => {
    if (phase === 'ready' || disposed) return;
    if (layoutCanvas()) {
      rebuildStill();
      void ensurePreviewPhotos();
    }
    schedulePaint();
  });

  // ---- The panel: making, ready, failed -----------------------------------------------------------------------------------

  function announce(text: string) {
    live.textContent = text;
  }

  function show(view: HTMLElement, focusSelector: string) {
    panel.replaceChildren(view);
    view.querySelector<HTMLElement>(focusSelector)?.focus();
  }

  function heading(text: string): HTMLHeadingElement {
    const h = el('h3', 'gpxw-vheading', text);
    h.tabIndex = -1;
    return h;
  }

  const leaveGuard = (e: BeforeUnloadEvent) => e.preventDefault();
  let render: AbortController | null = null;

  function renderSettings() {
    phase = 'settings';
    stopPlaying();
    if (videoUrl) URL.revokeObjectURL(videoUrl);
    videoUrl = null;
    restoreStageCanvas();
    panel.replaceChildren(settingsView);
    refreshAll();
    refreshClock();
    paint();
  }

  function restoreStageCanvas() {
    host.replaceChildren(canvas);
    bar.hidden = false;
    note.hidden = false;
    head.hidden = false;
    headSize.textContent = previewSizeLine(...sizeParts());
    status.textContent = '';
    layoutCanvas();
    rebuildStill();
  }

  async function startRender(): Promise<void> {
    if (!canMake() || render) return;
    phase = 'making';
    stopPlaying();
    const quality = settings.quality;
    const eff = effective();
    const { width, height } = frameSize(settings.shape, quality);
    const total = frames();
    const controller = new AbortController();
    render = controller;
    window.addEventListener('beforeunload', leaveGuard);
    ctx.setPrimaryAction({ label: PANEL.makingVideo, run: () => {}, enabled: false });

    const view = el('div', 'gpxw-group gpxw-making');
    const h = heading(MAKING.heading);
    const line = el('p', 'gpxw-hint', makingLine(settings));
    const bars = el('div', 'gpxw-vprogress');
    bars.setAttribute('role', 'progressbar');
    bars.setAttribute('aria-label', MAKING.heading);
    bars.setAttribute('aria-valuemin', '0');
    bars.setAttribute('aria-valuemax', '100');
    bars.setAttribute('aria-valuenow', '0');
    const fill = el('div', 'gpxw-vprogress-fill');
    bars.append(fill);
    const figures = el('div', 'gpxw-vfigures');
    const percentEl = el('span', undefined, percent(0));
    const leftEl = el('span', undefined, timeLeftLine({ kind: 'working-out' }));
    figures.append(percentEl, leftEl);
    const rows = el('ul', 'gpxw-vsteps');
    const mapRow = el('li', undefined, MAKING.mapLoaded);
    const drawRow = el('li', undefined, MAKING.drawing);
    const drawCount = el('span', undefined, framesProgress(0, total));
    drawRow.append(' ', drawCount);
    const saveRow = el('li', undefined, MAKING.saving);
    for (const r of [mapRow, drawRow, saveRow]) r.dataset.state = 'todo';
    rows.append(mapRow, drawRow, saveRow);
    const keepOpen = el('p', 'gpxw-hint', MAKING.keepOpen);
    const cancel = el('button', 'gpxv-pill-btn', MAKING.cancel);
    cancel.type = 'button';
    cancel.addEventListener('click', () => {
      controller.abort();
      finishRender();
      // Back to the settings with no message.
      renderSettings();
      refreshAction();
    });
    const noUpload = el('p', 'gpxw-hint', MAKING.noUpload);
    view.append(h, line, bars, figures, rows, keepOpen, cancel, noUpload);
    show(view, 'h3');
    announce(ANNOUNCE.making);
    head.hidden = false;
    bar.hidden = true;

    const startedAt = performance.now();
    let lastLeft = 0;
    let mapLoaded: Still | null = null;
    let bitmaps: Bitmaps = bitmapsOf(new Map());
    try {
      const usedFonts = await fontsReady;
      const flags = plateFlags(eff, track);
      const layoutForMap = frameLayout(width, height, flags, { titleWidth: 0 });
      mapLoaded = await makeStill({
        look: eff.map,
        width,
        height,
        lon,
        lat,
        padding: stillPadding(layoutForMap, width, height),
        signal: controller.signal,
      });
      mapRow.dataset.state = 'done';
      const unit = Math.min(width, height) / 24;
      const picked = eff.showPhotos ? shownPhotos(eff.length, new Set(photoFiles.keys())) : [];
      bitmaps = await decodePhotos(
        new Map(picked.flatMap((p) => (photoFiles.get(p.id) ? [[p.id, photoFiles.get(p.id) as File] as const] : []))),
        Math.ceil(8.4 * unit * 2),
      );
      controller.signal.throwIfAborted();
      const canvasOut: HTMLCanvasElement | OffscreenCanvas =
        typeof OffscreenCanvas !== 'undefined' ? new OffscreenCanvas(width, height) : el('canvas');
      canvasOut.width = width;
      canvasOut.height = height;
      const out = context2d(canvasOut);
      if (!out) throw new Error('No 2D canvas');
      const full = compose(out, width, height, mapLoaded, bitmaps.photos);
      const at = timeline(
        eff.length,
        picked.filter((p) => bitmaps.photos.has(p.id)),
      );
      drawRow.dataset.state = 'doing';
      const blob = await encode({
        canvas: canvasOut,
        frames: total,
        bitrate: BITRATE[quality],
        draw(i) {
          drawFrame(out, full, at(i), usedFonts);
          if (i % PREVIEW_EVERY === 0 && previewCtx && canvas.width > 0) {
            previewCtx.drawImage(canvasOut as CanvasImageSource, 0, 0, canvas.width, canvas.height);
          }
        },
        onProgress(done) {
          const frameDone = Math.round(done * total);
          drawCount.textContent = framesProgress(frameDone, total);
          fill.style.inlineSize = percent(done);
          bars.setAttribute('aria-valuenow', String(Math.floor(done * 100)));
          percentEl.textContent = percent(done);
          const now = performance.now();
          if (now - lastLeft >= TIME_LEFT_EVERY_MS) {
            lastLeft = now;
            leftEl.textContent = timeLeftLine(timeLeft((now - startedAt) / 1000, done));
          }
        },
        onSaving() {
          drawRow.dataset.state = 'done';
          saveRow.dataset.state = 'doing';
        },
        signal: controller.signal,
      });
      if (controller.signal.aborted || disposed) return;
      saveRow.dataset.state = 'done';
      finishRender();
      renderReady(blob, (performance.now() - startedAt) / 1000);
    } catch (error) {
      if (controller.signal.aborted || disposed) return;
      finishRender();
      renderFailed(failureFrom(error, quality));
    } finally {
      mapLoaded?.bitmap.close();
      bitmaps.close();
      if (render === controller) finishRender();
    }
  }

  function finishRender() {
    window.removeEventListener('beforeunload', leaveGuard);
    render = null;
  }

  function renderReady(blob: Blob, seconds: number) {
    phase = 'ready';
    const name = outputFileName(file.name, READY.fileSuffix, 'mp4');
    const view = el('div', 'gpxw-group gpxw-ready');
    view.append(heading(READY.heading), el('p', 'gpxw-hint', madeIn(seconds)));
    const fileRow = el('div', 'gpxw-vfile');
    fileRow.append(el('code', 'gpxw-vfile-name', name), el('span', 'gpxw-hint', fileLine(settings, blob.size)));
    view.append(fileRow);
    const actions = el('div', 'gpxw-vactions');
    if (canShareFiles('video/mp4')) {
      const share = el('button', 'gpxv-pill-btn', PANEL.share);
      share.type = 'button';
      share.addEventListener('click', () => {
        const data = {
          files: [new File([blob], name, { type: 'video/mp4' })],
          title: settings.title.trim() || defaultTitle,
        };
        void navigator.share(data).catch(() => {});
      });
      actions.append(share);
    }
    const again = el('button', 'gpxw-vlink', PANEL.changeSettings);
    again.type = 'button';
    again.addEventListener('click', () => {
      renderSettings();
      refreshAction();
    });
    actions.append(again);
    view.append(actions);
    const app = el('p', 'gpxw-vapp');
    const strong = el('b', undefined, READY.appTitle);
    const link = el('a', undefined, READY.appLink);
    link.href = READY.appHref;
    app.append(strong, READY.appBody, ' ', link);
    view.append(app);
    show(view, 'h3');
    announce(ANNOUNCE.ready);

    // The stage plays the result.
    if (videoUrl) URL.revokeObjectURL(videoUrl);
    videoUrl = URL.createObjectURL(blob);
    const video = el('video', 'gpxv-vstage-canvas');
    video.controls = true;
    video.playsInline = true;
    video.src = videoUrl;
    video.setAttribute('aria-label', READY.videoLabel);
    video.style.inlineSize = canvas.style.inlineSize;
    video.style.blockSize = canvas.style.blockSize;
    host.replaceChildren(video);
    bar.hidden = true;
    note.hidden = true;
    head.hidden = true;
    ctx.setPrimaryAction({
      label: PANEL.downloadMp4,
      run: () => downloadBlob(blob, name),
      enabled: true,
    });
  }

  function renderFailed(failure: Failure) {
    phase = 'failed';
    const view = el('div', 'gpxw-group gpxw-failed');
    view.setAttribute('role', 'alert');
    view.append(heading(failure.title), el('p', 'gpxw-hint', failure.body));
    const actions = el('div', 'gpxw-vactions');
    const retry = el('button', 'btn gpxw-vretry', failure.retry === '720p' ? TRY_AT_720 : TRY_AGAIN);
    retry.type = 'button';
    retry.addEventListener('click', () => {
      if (failure.retry === '720p') settings.quality = 720;
      renderSettings();
      void checkEncoders().then(() => void startRender());
    });
    const back = el('button', 'gpxv-pill-btn', BACK_TO_SETTINGS);
    back.type = 'button';
    back.addEventListener('click', () => {
      renderSettings();
      refreshAction();
    });
    actions.append(retry, back);
    view.append(actions);
    show(view, 'h3');
    announce(failure.title);
    restoreStageCanvas();
    ctx.setPrimaryAction({ label: PANEL.makeVideo, run: () => {}, enabled: false });
  }

  // ---- Start ---------------------------------------------------------------------------------------------------------------

  ctx.setApplyEnabled(false);
  ctx.overlay(null);
  ctx.stage(stage);
  panel.replaceChildren(settingsView);
  headSize.textContent = previewSizeLine(...sizeParts());
  refreshAll();
  refreshClock();
  resizer.observe(host);
  void (async () => {
    // Mediabunny is loaded on demand, only now that the Video tab is open.
    await loadMediabunny().catch(() => {});
    await checkEncoders();
    await fontsReady;
    if (disposed) return;
    layoutCanvas();
    rebuildStill(true);
    void ensurePreviewPhotos();
  })();

  return {
    settings: () => null,
    stepLabel: () => READY.stepLabel,
    setUnits(next) {
      units = next;
      scene = null;
      schedulePaint();
    },
    unmount() {
      disposed = true;
      render?.abort();
      finishRender();
      stopPlaying();
      resizer.disconnect();
      stillRebuild?.controller.abort();
      window.clearTimeout(stillRebuild?.timer);
      cancelAnimationFrame(redraw);
      still?.bitmap.close();
      still = null;
      previewPhotos.close();
      if (videoUrl) URL.revokeObjectURL(videoUrl);
      videoUrl = null;
    },
  };
}
