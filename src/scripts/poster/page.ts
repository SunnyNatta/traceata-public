// The travel year poster in the browser: reads the chosen GPX files one at a time in a worker, keeps a small summary
// of each, and draws the poster on a canvas (live preview and download). Files never leave the device. File names come
// from the visitor's files, so lines are built with createElement and textContent, never innerHTML.
import type { Country } from '../../data/countries';
import { loadRegions, type Region } from '../../data/regions';
import { defaultUnits, type Units } from '../gpx/format';
import { downloadBlob } from '../tools/download';
import { attachDropZone } from '../tools/dropZone';
import { need } from '../tools/dom';
import { outputFileName } from '../tools/fileName';
import { readBytes } from '../tools/readFile';
import { drawPoster, type PosterModel } from './draw';
import {
  admitFiles,
  failureSummary,
  FAIL_MESSAGES,
  filesLine,
  limitMessage,
  NOTHING_READABLE,
  readingProgress,
  untimedHint,
  type FailReason,
} from './files';
import { chooseFonts, type Fonts } from './fonts';
import { SIZES, type SizeId } from './layout';
import type { LookId } from './palette';
import { visibleRuns, type Run } from './privacy';
import { boundsOf, type Bounds } from './projection';
import type { FileSummary } from './summary';
import {
  clampText,
  countriesVisited,
  defaultTitle,
  deviceZoneOffset,
  filesForYear,
  placesOf,
  posterDescription,
  posterTotals,
  regionsVisited,
  SUBTITLE_MAX,
  TITLE_MAX,
  yearsOf,
  type Selection,
} from './totals';
import type { ReadReply, ReadRequest } from './worker';

const REDRAW_MS = 120;
const SIZE_NOTES: Record<SizeId, string> = {
  square: '2160 × 2160 px.',
  story: '1080 × 1920 px.',
  print: '2339 × 3307 px: A3 portrait at 200 dpi.',
};
const SHARE_FAILED = "The poster couldn't be shared. Download it instead.";
const DRAW_FAILED = "The poster couldn't be drawn in this browser.";

type Failure = { name: string; reason: FailReason };

function el<K extends keyof HTMLElementTagNameMap>(tag: K, text?: string): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  return node;
}

const nextTurn = () => new Promise<void>((resolve) => setTimeout(resolve, 0));

export function initTravelPoster(root: HTMLElement = need(document, '[data-tp]')): void {
  const intro = need<HTMLElement>(root, '[data-tp-intro]');
  const work = need<HTMLElement>(root, '[data-tp-work]');
  const summaryLine = need<HTMLElement>(root, '[data-tp-summary]');
  const addButton = need<HTMLButtonElement>(root, '[data-tp-add]');
  const reading = need<HTMLElement>(root, '[data-tp-reading]');
  const readingText = need<HTMLElement>(root, '[data-tp-reading-text]');
  const progress = need<HTMLElement>(root, '[data-tp-progress]');
  const notes = need<HTMLElement>(root, '[data-tp-notes]');
  const failedBox = need<HTMLDetailsElement>(root, '[data-tp-failed]');
  const failedSummary = need<HTMLElement>(root, '[data-tp-failed-summary]');
  const failedList = need<HTMLElement>(root, '[data-tp-failed-list]');
  const yearSelect = need<HTMLSelectElement>(root, '[data-tp-year]');
  const yearHint = need<HTMLElement>(root, '[data-tp-year-hint]');
  const titleInput = need<HTMLInputElement>(root, '[data-tp-title]');
  const subtitleInput = need<HTMLInputElement>(root, '[data-tp-subtitle]');
  const hideBox = need<HTMLInputElement>(root, '[data-tp-hide]');
  const sizeHint = need<HTMLElement>(root, '[data-tp-size-hint]');
  const download = need<HTMLButtonElement>(root, '[data-tp-download]');
  const share = need<HTMLButtonElement>(root, '[data-tp-share]');
  const status = need<HTMLElement>(root, '[data-tp-status]');
  const canvas = need<HTMLCanvasElement>(root, '[data-tp-canvas]');

  const summaries: FileSummary[] = [];
  const failures: Failure[] = [];
  const seen = new Set<string>();
  let totalBytes = 0;
  let selection: Selection = 'all';
  let titleTouched = false;
  let borders: readonly Country[] = [];
  let bordersRequested = false;
  /** Region shapes by country code, loaded the first time a visited country needs them. */
  const regionShapes = new Map<string, readonly Region[]>();
  let queue: Promise<void> = Promise.resolve();
  let timer = 0;
  let cache: { key: string; files: Run[][]; bounds: Bounds | null; points: number } | null = null;
  let paintToken = 0;
  let fonts: Promise<Fonts> | null = null;

  // ---- the worker ----

  let worker: Worker | null = null;
  let nextId = 1;
  const pending = new Map<number, (reply: ReadReply) => void>();
  function readerWorker(): Worker {
    if (worker) return worker;
    const w = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' });
    w.addEventListener('message', (event: MessageEvent<ReadReply>) => {
      pending.get(event.data.id)?.(event.data);
      pending.delete(event.data.id);
    });
    w.addEventListener('error', () => {
      for (const [id, done] of pending) done({ id, result: { ok: false, reason: 'unreadable' } });
      pending.clear();
      worker = null;
    });
    worker = w;
    return w;
  }
  function summarize(file: File, bytes: ArrayBuffer): Promise<ReadReply['result']> {
    return new Promise((resolve) => {
      const id = nextId++;
      pending.set(id, (reply) => resolve(reply.result));
      const request: ReadRequest = { id, name: file.name, bytes };
      readerWorker().postMessage(request, [bytes]);
    });
  }

  // ---- adding files ----

  const zone = attachDropZone(root, root, {
    multiple: true,
    onFiles: (files) => {
      queue = queue.then(() => addFiles(files));
    },
  });
  addButton.addEventListener('click', () => zone.choose());

  function showReading(done: number, total: number) {
    const text = readingProgress(done, total);
    const fraction = String(total === 0 ? 0 : done / total);
    if (summaries.length === 0) {
      const { drop, reading: card, readingText: cardText, progress: bar, error } = zone.parts;
      drop.dataset.busy = '';
      error.hidden = true;
      card.hidden = false;
      cardText.textContent = text;
      bar.hidden = false;
      bar.style.setProperty('--tool-fraction', fraction);
    } else {
      reading.hidden = false;
      readingText.textContent = text;
      progress.style.setProperty('--tool-fraction', fraction);
    }
  }

  function doneReading() {
    const { drop, reading: card } = zone.parts;
    drop.removeAttribute('data-busy');
    card.hidden = true;
    reading.hidden = true;
  }

  function showCardError(text: string) {
    const { error, errorText } = zone.parts;
    errorText.textContent = text;
    error.hidden = false;
  }

  async function addFiles(chosen: File[]) {
    zone.reset();
    const fresh = chosen.filter((f) => {
      const key = `${f.name}:${f.size}:${f.lastModified}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
    const duplicates = chosen.length - fresh.length;
    const admitted = admitFiles({ count: summaries.length, bytes: totalBytes }, fresh);
    for (const f of admitted.tooBig) failures.push({ name: f.name, reason: 'too-big' });
    const messages: string[] = [];
    const limit = limitMessage(admitted.skipped, admitted.reason);
    if (limit) messages.push(limit);
    if (duplicates > 0) {
      messages.push(duplicates === 1 ? '1 file was already added.' : `${duplicates} files were already added.`);
    }
    notes.replaceChildren(...messages.map((m) => el('li', m)));
    notes.hidden = messages.length === 0;

    const taking = admitted.accepted;
    if (taking.length > 0) {
      const before = summaries.length;
      let done = 0;
      showReading(0, taking.length);
      for (const file of taking) {
        totalBytes += file.size;
        try {
          const result = await summarize(file, await readBytes(file));
          if (result.ok) summaries.push(result.summary);
          else failures.push({ name: file.name, reason: result.reason });
        } catch {
          failures.push({ name: file.name, reason: 'unreadable' });
        }
        showReading(++done, taking.length);
        if (done % 10 === 0) await nextTurn();
      }
      doneReading();
      if (before === 0 && summaries.length > 0) selectDefaultYear();
    }

    renderFailures();
    if (summaries.length === 0) {
      const text = failures.length > 0 || taking.length > 0 ? NOTHING_READABLE : (messages[0] ?? NOTHING_READABLE);
      showCardError(text);
      return;
    }
    zone.parts.error.hidden = true;
    intro.hidden = true;
    work.hidden = false;
    summaryLine.textContent = filesLine(summaries.length);
    renderYears();
    cache = null;
    requestDraw();
    ensureBorders();
  }

  function renderFailures() {
    failedBox.hidden = failures.length === 0;
    failedSummary.textContent = failureSummary(failures.length);
    failedList.replaceChildren(...failures.map(({ name, reason }) => el('li', `${name}: ${FAIL_MESSAGES[reason]}`)));
  }

  // ---- choices ----

  function selectDefaultYear() {
    const { mostFiles } = yearsOf(summaries, deviceZoneOffset);
    selection = mostFiles ?? 'all';
    applyDefaultTitle();
  }

  function applyDefaultTitle() {
    if (!titleTouched) titleInput.value = defaultTitle(selection);
  }

  function renderYears() {
    const { years, untimed } = yearsOf(summaries, deviceZoneOffset);
    if (selection !== 'all' && !years.includes(selection)) selection = years[0] ?? 'all';
    const options = [
      ...years.map((y) => ({ value: String(y), label: String(y) })),
      { value: 'all', label: 'All years' },
    ];
    yearSelect.replaceChildren(
      ...options.map(({ value, label }) => {
        const option = el('option', label);
        option.value = value;
        return option;
      }),
    );
    yearSelect.value = String(selection);
    const hint = untimedHint(untimed);
    yearHint.textContent = hint ?? '';
    yearHint.hidden = hint === null;
    applyDefaultTitle();
  }

  const look = (): LookId =>
    root.querySelector<HTMLInputElement>('input[name="gpxv-tp-look"]:checked')?.value === 'paper' ? 'paper' : 'night';
  const size = (): SizeId => {
    const value = root.querySelector<HTMLInputElement>('input[name="gpxv-tp-size"]:checked')?.value;
    return value === 'story' || value === 'print' ? value : 'square';
  };
  const units = (): Units => {
    const value = root.querySelector<HTMLInputElement>('input[name="gpxv-tp-units"]:checked')?.value;
    return value === 'imperial' || value === 'nautical' ? value : 'metric';
  };

  // Imperial by default where the browser's language says so, as the viewer does.
  const language = navigator.language;
  const startUnits = defaultUnits(language);
  const unitRadio = root.querySelector<HTMLInputElement>(`input[name="gpxv-tp-units"][value="${startUnits}"]`);
  if (unitRadio) unitRadio.checked = true;

  // ---- drawing ----

  function ensureBorders() {
    if (bordersRequested) return;
    bordersRequested = true;
    void import('../../data/countries').then(async ({ toCountries }) => {
      const data = await import('../../data/countries/countries.json');
      borders = toCountries(data.default);
      requestDraw();
    });
  }

  /**
   * Loads the region shapes of the chosen year's countries (each country once), so the preview and the download
   * draw them. A country whose regions fail to load just has none.
   */
  async function ensureRegions(): Promise<void> {
    const codes = countriesVisited(filesForYear(summaries, selection, deviceZoneOffset)).map((c) => c.code);
    const missing = codes.filter((code) => !regionShapes.has(code));
    const loaded = await Promise.all(missing.map((code) => loadRegions(code)));
    missing.forEach((code, i) => regionShapes.set(code, loaded[i]));
  }

  const regionsOfCountries = (codes: readonly string[]): Region[] =>
    codes.flatMap((code) => regionShapes.get(code) ?? []);

  function fontsReady(): Promise<Fonts> {
    fonts ??= chooseFonts(() =>
      Promise.all([document.fonts.load('600 64px Newsreader'), document.fonts.load('500 24px system-ui')]),
    );
    return fonts;
  }

  /** The runs to draw for the chosen year, built a slice of files at a time so a big set never blocks the page. */
  async function ensureRuns(): Promise<NonNullable<typeof cache>> {
    const selected = filesForYear(summaries, selection, deviceZoneOffset);
    const hide = hideBox.checked;
    const key = `${String(selection)}|${hide}|${summaries.length}`;
    if (cache?.key === key) return cache;
    const files: Run[][] = [];
    const lons: number[] = [];
    const lats: number[] = [];
    let points = 0;
    for (const [index, f] of selected.entries()) {
      const runs = f.lines.flatMap((line) => visibleRuns(line, hide));
      for (const run of runs) {
        for (let i = 0; i < run.lon.length; i++) {
          lons.push(run.lon[i]);
          lats.push(run.lat[i]);
        }
        points += run.lon.length;
      }
      files.push(runs);
      if (index % 20 === 19) await nextTurn();
    }
    cache = { key, files, bounds: boundsOf(lons, lats), points };
    return cache;
  }

  function currentModel(built: NonNullable<typeof cache>): PosterModel {
    const selected = filesForYear(summaries, selection, deviceZoneOffset);
    return {
      size: size(),
      look: look(),
      title: titleInput.value,
      subtitle: subtitleInput.value,
      totals: posterTotals(selected, units()),
      places: placesOf(selected).names,
      files: built.files,
      bounds: built.bounds,
      borders,
      regions: regionsOfCountries(countriesVisited(selected).map((c) => c.code)),
      visitedRegions: new Set(regionsVisited(selected).map((r) => r.code)),
      visitedCountries: new Set(countriesVisited(selected).map((c) => c.code)),
    };
  }

  function requestDraw() {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => requestAnimationFrame(() => void paint()), REDRAW_MS);
  }

  /** The preview thins the routes when there are more than this many points; the download never does. */
  const PREVIEW_POINTS = 150_000;

  async function paint() {
    if (work.hidden) return;
    const token = ++paintToken;
    const built = await ensureRuns();
    const chosen = await fontsReady();
    await ensureRegions();
    if (token !== paintToken) return;
    const model = currentModel(built);
    const { width, height } = SIZES[model.size];
    const cssWidth = canvas.clientWidth || canvas.getBoundingClientRect().width || 320;
    const scale = (cssWidth * (window.devicePixelRatio || 1)) / width;
    canvas.style.setProperty('--tp-ratio', String(width / height));
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    drawPoster(ctx, model, chosen, scale, Math.max(1, Math.ceil(built.points / PREVIEW_POINTS)));
    canvas.setAttribute('aria-label', posterDescription(model.title, model.totals, model.places));
    canvas.dataset.drawn = `${model.size}-${model.look}`;
  }

  // ---- controls ----

  yearSelect.addEventListener('change', () => {
    selection = yearSelect.value === 'all' ? 'all' : Number(yearSelect.value);
    applyDefaultTitle();
    requestDraw();
  });
  titleInput.addEventListener('input', () => {
    titleTouched = true;
    titleInput.value = clampText(titleInput.value, TITLE_MAX);
    requestDraw();
  });
  subtitleInput.addEventListener('input', () => {
    subtitleInput.value = clampText(subtitleInput.value, SUBTITLE_MAX);
    requestDraw();
  });
  hideBox.addEventListener('change', requestDraw);
  root.addEventListener('change', (event) => {
    const target = event.target;
    if (!(target instanceof HTMLInputElement) || target.type !== 'radio') return;
    if (target.name === 'gpxv-tp-size') sizeHint.textContent = SIZE_NOTES[size()];
    requestDraw();
  });
  new ResizeObserver(() => {
    if (!work.hidden) requestDraw();
  }).observe(canvas);
  matchMedia('(resolution: 1dppx)').addEventListener('change', requestDraw);

  // ---- download and share ----

  function setStatus(text: string, isError = false) {
    status.textContent = text;
    status.classList.toggle('is-error', isError);
  }

  /** The poster at full size as a PNG: on an OffscreenCanvas where there is one, else on a hidden canvas. */
  async function posterBlob(): Promise<Blob | null> {
    const built = await ensureRuns();
    await ensureRegions();
    const model = currentModel(built);
    const { width, height } = SIZES[model.size];
    const chosen = await fontsReady();
    if (typeof OffscreenCanvas !== 'undefined') {
      const off = new OffscreenCanvas(width, height);
      const ctx = off.getContext('2d');
      if (!ctx) return null;
      drawPoster(ctx, model, chosen, 1);
      return off.convertToBlob({ type: 'image/png' });
    }
    const hidden = document.createElement('canvas');
    hidden.width = width;
    hidden.height = height;
    const ctx = hidden.getContext('2d');
    if (!ctx) return null;
    drawPoster(ctx, model, chosen, 1);
    return new Promise((resolve) => hidden.toBlob(resolve, 'image/png'));
  }

  const posterName = () => outputFileName(`${titleInput.value || 'poster'}.png`, size(), 'png');

  download.addEventListener('click', () => {
    download.disabled = true;
    setStatus('Making the poster…');
    void (async () => {
      try {
        const blob = await posterBlob();
        if (!blob) {
          setStatus(DRAW_FAILED, true);
          return;
        }
        downloadBlob(blob, posterName());
        setStatus(`Saved ${posterName()}.`);
      } catch {
        setStatus(DRAW_FAILED, true);
      } finally {
        download.disabled = false;
      }
    })();
  });

  function canShareFiles(): boolean {
    if (typeof navigator.canShare !== 'function' || typeof navigator.share !== 'function') return false;
    try {
      return navigator.canShare({ files: [new File([], 'poster.png', { type: 'image/png' })] });
    } catch {
      return false;
    }
  }
  share.hidden = !canShareFiles();
  share.addEventListener('click', () => {
    void (async () => {
      try {
        const blob = await posterBlob();
        if (!blob) throw new Error('no poster');
        const file = new File([blob], posterName(), { type: 'image/png' });
        await navigator.share({ files: [file], title: titleInput.value });
      } catch (error) {
        // Closing the share sheet is not a failure.
        if (!(error instanceof DOMException && error.name === 'AbortError')) setStatus(SHARE_FAILED, true);
      }
    })();
  });
}
