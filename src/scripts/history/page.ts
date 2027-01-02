// The location history viewer in the browser: reads the chosen file, hands the bytes to the worker, and draws what it
// answers (years, numbers, ways of moving, countries, trips, a day). The map loads only after "Show on a map". All
// text from the file goes in with textContent. Nothing is stored.
import { fill } from '../../i18n/copy';
import { intlTag, workerOptions } from '../../i18n/ui';
import { plural, ui } from '../../i18n/ui/history';
import { defaultUnits, type Units } from '../gpx/format';
import { downloadBlob } from '../tools/download';
import { attachDropZone } from '../tools/dropZone';
import { need } from '../tools/dom';
import { readBytes } from '../tools/readFile';
import { activityBars, distanceText, yearBars } from './charts';
import type { Box } from './bounds';
import type { HistoryMap } from './map';
import {
  FAILURE_MESSAGES,
  MAX_FILE_BYTES,
  monthName,
  monthShort,
  monthYear,
  parsingLine,
  rangeLabel,
  readingLine,
  selectionAnnouncement,
  skippedLine,
  tripDates,
  type OpenFailure,
} from './messages';
import type { Opened, Reply, Request } from './protocol';
import type { GpxRequest, Overview, TripRow } from './session';
import { dateKey, dayNumber, deviceZone, type Selection } from './zone';

type Distribute<T> = T extends { id: number } ? Omit<T, 'id'> : never;
type Answer<K extends Reply['type']> = Extract<Reply, { type: K }>;

const SVG = 'http://www.w3.org/2000/svg';

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  text?: string,
  className?: string,
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
}

export function initLocationHistory(root: HTMLElement = need(document, '[data-lh]')): void {
  const intro = need<HTMLElement>(root, '[data-lh-intro]');
  const work = need<HTMLElement>(root, '[data-lh-work]');
  const summary = need<HTMLElement>(root, '[data-lh-summary]');
  const again = need<HTMLButtonElement>(root, '[data-lh-again]');
  const skippedNote = need<HTMLElement>(root, '[data-lh-skipped]');
  const live = need<HTMLElement>(root, '[data-lh-live]');
  const yearsBox = need<HTMLElement>(root, '[data-lh-years]');
  const monthsBox = need<HTMLElement>(root, '[data-lh-months]');
  const waysBox = need<HTMLElement>(root, '[data-lh-ways]');
  const waysEmpty = need<HTMLElement>(root, '[data-lh-ways-empty]');
  const waysBody = need<HTMLElement>(root, '[data-lh-ways-table] tbody');
  const countriesList = need<HTMLElement>(root, '[data-lh-countries]');
  const countriesEmpty = need<HTMLElement>(root, '[data-lh-countries-empty]');
  const mapAsk = need<HTMLElement>(root, '[data-lh-map-ask]');
  const mapShow = need<HTMLButtonElement>(root, '[data-lh-map-show]');
  const mapWrap = need<HTMLElement>(root, '[data-lh-map-wrap]');
  const mapFrame = need<HTMLElement>(root, '[data-preview-map]');
  const mapCanvas = need<HTMLElement>(root, '[data-preview-map-canvas]');
  const mapNote = need<HTMLElement>(root, '[data-preview-map-note]');
  const fit = need<HTMLButtonElement>(root, '[data-lh-fit]');
  const tripsList = need<HTMLElement>(root, '[data-lh-trips]');
  const tripsEmpty = need<HTMLElement>(root, '[data-lh-trips-empty]');
  const dateInput = need<HTMLInputElement>(root, '[data-lh-date]');
  const dayList = need<HTMLElement>(root, '[data-lh-day-list]');
  const dayEmpty = need<HTMLElement>(root, '[data-lh-day-empty]');
  const daySave = need<HTMLButtonElement>(root, '[data-lh-day-save]');
  const hideBox = need<HTMLInputElement>(root, '[data-lh-hide]');
  const status = need<HTMLElement>(root, '[data-lh-status]');
  const stat = (name: string) => need<HTMLElement>(root, `[data-lh-stat="${name}"]`);

  let opened: Opened | null = null;
  let selection: Selection = {};
  let overview: Overview | null = null;
  let trips: TripRow[] = [];
  let units: Units = defaultUnits(navigator.language);
  let map: HistoryMap | null = null;
  let mapStarting = false;
  let mapBox: Box | null = null;
  let dayKey: string | null = null;
  let generation = 0;

  // ---- the worker ----

  let worker: Worker | null = null;
  let nextId = 1;
  const pending = new Map<number, { resolve: (reply: Reply) => void; progress?: (reply: Reply) => void }>();

  function failAll() {
    for (const [id, p] of pending) p.resolve({ id, type: 'failed', reason: 'out-of-memory' });
    pending.clear();
    worker = null;
  }
  function startWorker(): Worker {
    if (worker) return worker;
    const w = new Worker(new URL('./worker.ts', import.meta.url), { ...workerOptions(), type: 'module' });
    w.addEventListener('message', (event: MessageEvent<Reply>) => {
      const p = pending.get(event.data.id);
      if (!p) return;
      if (event.data.type === 'progress') {
        p.progress?.(event.data);
        return;
      }
      pending.delete(event.data.id);
      p.resolve(event.data);
    });
    w.addEventListener('error', failAll);
    worker = w;
    return w;
  }
  function ask(
    message: Distribute<Request>,
    progress?: (reply: Reply) => void,
    transfer: Transferable[] = [],
  ): Promise<Reply> {
    return new Promise((resolve) => {
      const id = nextId++;
      pending.set(id, { resolve, progress });
      startWorker().postMessage({ ...message, id } satisfies Request, transfer);
    });
  }
  const isReply = <K extends Reply['type']>(reply: Reply, type: K): reply is Answer<K> => reply.type === type;

  // ---- opening ----

  const zone = attachDropZone(root, root, { onFiles: (files) => void openFile(files[0]) });
  again.addEventListener('click', () => {
    worker?.terminate();
    worker = null;
    pending.clear();
    generation++;
    map?.destroy();
    map = null;
    mapFrame.hidden = true;
    mapWrap.hidden = true;
    mapAsk.hidden = false;
    opened = null;
    overview = null;
    work.hidden = true;
    intro.hidden = false;
    zone.reset();
    zone.parts.pick.focus();
  });

  function cardError(reason: OpenFailure) {
    const { drop, reading, error, errorText } = zone.parts;
    drop.removeAttribute('data-busy');
    reading.hidden = true;
    errorText.textContent = FAILURE_MESSAGES[reason];
    error.hidden = false;
  }

  async function openFile(file: File | undefined) {
    if (!file) return;
    zone.reset();
    const { drop, reading, readingText, progress, error } = zone.parts;
    error.hidden = true;
    if (file.size > MAX_FILE_BYTES) {
      cardError('too-big');
      return;
    }
    drop.dataset.busy = '';
    reading.hidden = false;
    progress.hidden = false;
    readingText.textContent = readingLine(file.name, 0);
    let bytes: ArrayBuffer;
    try {
      bytes = await readBytes(file, (fraction) => {
        readingText.textContent = readingLine(file.name, fraction);
        progress.style.setProperty('--tool-fraction', String(fraction));
      });
    } catch {
      cardError('out-of-memory');
      return;
    }
    progress.hidden = true;
    readingText.textContent = parsingLine(0);
    const reply = await ask(
      { type: 'open', name: file.name, bytes },
      (p) => {
        if (p.type === 'progress') readingText.textContent = parsingLine(p.records);
      },
      [bytes],
    );
    if (!isReply(reply, 'opened')) {
      worker?.terminate();
      worker = null;
      cardError(reply.type === 'failed' ? reply.reason : 'unknown-shape');
      return;
    }
    drop.removeAttribute('data-busy');
    reading.hidden = true;
    opened = reply.opened;
    show(file.name, reply.opened);
  }

  function show(name: string, o: Opened) {
    intro.hidden = true;
    work.hidden = false;
    selection = {};
    summary.textContent = fill(ui.summary, { name, range: rangeLabel(o.span.from, o.span.to, deviceZone) });
    const skipped = skippedLine(o.skipped);
    skippedNote.textContent = skipped ?? '';
    skippedNote.hidden = skipped === null;
    const day = (t: number) => dateKey(dayNumber(t, deviceZone));
    dateInput.min = day(o.span.from);
    dateInput.max = day(o.span.to);
    dateInput.value = '';
    dayKey = null;
    dayList.replaceChildren();
    dayEmpty.hidden = true;
    daySave.hidden = true;
    const unitRadio = root.querySelector<HTMLInputElement>(`input[name="gpxv-lh-units"][value="${units}"]`);
    if (unitRadio) unitRadio.checked = true;
    renderYears();
    void refresh(true);
  }

  // ---- the selection ----

  function selectionLabel(): string {
    const { year, month } = selection;
    if (year === undefined) return ui.everything;
    return month === undefined ? String(year) : monthYear(year, month);
  }

  function renderYears() {
    if (!opened) return;
    const bars = yearBars(opened.years);
    const make = (label: string, year: number | null) => {
      const button = el('button', undefined, 'lh-year');
      button.type = 'button';
      button.dataset.year = year === null ? 'all' : String(year);
      button.setAttribute(
        'aria-pressed',
        String(year === null ? selection.year === undefined : selection.year === year),
      );
      if (year !== null) {
        const bar = el('span', undefined, 'lh-year-bar');
        bar.setAttribute('aria-hidden', 'true');
        bar.style.setProperty('--lh-fraction', String(bars.find((b) => b.year === year)?.fraction ?? 0.06));
        button.append(bar);
      }
      button.append(el('span', label, 'lh-year-label'));
      return button;
    };
    yearsBox.replaceChildren(make(ui.allYears, null), ...opened.years.map((y) => make(String(y.year), y.year)));
    renderMonths();
  }

  function renderMonths() {
    const year = selection.year;
    const available = year !== undefined && opened ? (opened.months[year] ?? []) : [];
    monthsBox.hidden = year === undefined;
    if (year === undefined) return;
    monthsBox.replaceChildren(
      ...Array.from({ length: 12 }, (_, i) => {
        const month = i + 1;
        const button = el('button', monthShort(month), 'lh-month');
        button.type = 'button';
        button.dataset.month = String(month);
        button.disabled = !available.includes(month);
        button.setAttribute('aria-pressed', String(selection.month === month));
        button.setAttribute('aria-label', monthName(month));
        return button;
      }),
    );
  }

  yearsBox.addEventListener('click', (event) => {
    const button = event.target instanceof Element ? event.target.closest<HTMLButtonElement>('[data-year]') : null;
    if (!button) return;
    const value = button.dataset.year;
    const year = value === 'all' ? undefined : Number(value);
    selection = year === undefined || year === selection.year ? {} : { year };
    renderYears();
    void refresh(false, 'years');
  });
  monthsBox.addEventListener('click', (event) => {
    const button = event.target instanceof Element ? event.target.closest<HTMLButtonElement>('[data-month]') : null;
    if (!button || selection.year === undefined) return;
    const month = Number(button.dataset.month);
    selection = selection.month === month ? { year: selection.year } : { year: selection.year, month };
    renderMonths();
    void refresh(false, 'months');
  });

  /** Asks for everything that depends on the selection and draws it. */
  async function refresh(first: boolean, focusAfter?: 'years' | 'months') {
    const mine = ++generation;
    const [o, t] = await Promise.all([ask({ type: 'overview', selection }), ask({ type: 'trips', selection })]);
    if (mine !== generation) return;
    if (!isReply(o, 'overview') || !isReply(t, 'trips')) return;
    overview = o.overview;
    trips = t.trips;
    renderOverview();
    renderTrips();
    if (map) void sendHeat(false);
    live.textContent = selectionAnnouncement(
      selectionLabel(),
      distanceText(o.overview.distanceMeters, units),
      o.overview.countries.length,
    );
    if (focusAfter && !first) restoreFocus(focusAfter);
  }

  function restoreFocus(which: 'years' | 'months') {
    const box = which === 'years' ? yearsBox : monthsBox;
    box.querySelector<HTMLButtonElement>('[aria-pressed="true"]')?.focus();
  }

  // ---- drawing the numbers ----

  const count = new Intl.NumberFormat(intlTag());
  const dateFormat = new Intl.DateTimeFormat(intlTag(), { day: 'numeric', month: 'short', year: 'numeric' });

  function renderOverview() {
    if (!overview) return;
    stat('distance').textContent = distanceText(overview.distanceMeters, units);
    stat('places').textContent = count.format(overview.places);
    stat('countries').textContent = count.format(overview.countries.length);
    stat('days').textContent = count.format(overview.days);

    const bars = activityBars(overview.activities, units);
    waysEmpty.hidden = bars.length > 0;
    waysBox.replaceChildren();
    waysBody.replaceChildren(
      ...bars.map((b) => {
        const row = el('tr');
        row.append(el('th', b.label), el('td', b.distance), el('td', b.percent));
        row.firstElementChild?.setAttribute('scope', 'row');
        return row;
      }),
    );
    if (bars.length > 0) waysBox.append(waysChart(bars));

    countriesEmpty.hidden = overview.countries.length > 0;
    countriesList.replaceChildren(
      ...overview.countries.map((c) => {
        const li = el('li');
        li.append(el('span', c.name));
        if (c.firstTime !== null) {
          const time = el('time', dateFormat.format(c.firstTime));
          time.dateTime = dateKey(dayNumber(c.firstTime, deviceZone));
          li.append(time);
        }
        return li;
      }),
    );
  }

  function waysChart(bars: ReturnType<typeof activityBars>): SVGSVGElement {
    const rowHeight = 40;
    const width = 560;
    const labelWidth = 150;
    const valueWidth = 150;
    const trackWidth = width - labelWidth - valueWidth;
    const svg = document.createElementNS(SVG, 'svg');
    svg.setAttribute('viewBox', `0 0 ${width} ${bars.length * rowHeight}`);
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    bars.forEach((b, i) => {
      const y = i * rowHeight;
      const text = (x: number, content: string, cls: string, anchor: 'start' | 'end') => {
        const t = document.createElementNS(SVG, 'text');
        t.setAttribute('x', String(x));
        t.setAttribute('y', String(y + rowHeight / 2 + 5));
        t.setAttribute('text-anchor', anchor);
        t.setAttribute('class', cls);
        t.textContent = content;
        return t;
      };
      const rect = (w: number, cls: string) => {
        const r = document.createElementNS(SVG, 'rect');
        r.setAttribute('x', String(labelWidth));
        r.setAttribute('y', String(y + 10));
        r.setAttribute('width', String(Math.max(2, w)));
        r.setAttribute('height', '20');
        r.setAttribute('rx', '4');
        r.setAttribute('class', cls);
        return r;
      };
      svg.append(
        text(0, b.label, 'lh-way-label', 'start'),
        rect(trackWidth, 'lh-way-track'),
        rect(trackWidth * b.fraction, 'lh-way-bar'),
        text(width, fill(ui.wayValue, { distance: b.distance, percent: b.percent }), 'lh-way-value', 'end'),
      );
    });
    return svg;
  }

  // ---- units ----

  root.addEventListener('change', (event) => {
    const target = event.target;
    if (!(target instanceof HTMLInputElement) || target.name !== 'gpxv-lh-units') return;
    units = target.value === 'imperial' || target.value === 'nautical' ? target.value : 'metric';
    renderOverview();
    renderTrips();
    if (dayKey) void showDay(dayKey);
  });

  // ---- trips ----

  function renderTrips() {
    tripsEmpty.hidden = trips.length > 0;
    tripsList.replaceChildren(
      ...trips.map((trip) => {
        const dates = tripDates(trip.from, trip.to);
        const li = el('li', undefined, 'lh-trip');
        li.append(el('p', dates, 'lh-trip-dates'));
        const night = fill(plural(ui.nights, trip.nights), { n: count.format(trip.nights) });
        const facts = [night, distanceText(trip.distanceMeters, units), trip.countries.join(ui.listSeparator)].filter(
          (x) => x !== '',
        );
        li.append(el('p', facts.join(ui.factSeparator), 'lh-trip-facts'));
        const actions = el('div', undefined, 'lh-trip-actions');
        const showBtn = el('button', ui.show, 'lh-btn lh-btn-outline');
        showBtn.type = 'button';
        showBtn.dataset.lhTripShow = '';
        showBtn.disabled = map === null;
        showBtn.setAttribute('aria-label', fill(ui.showLabel, { dates }));
        showBtn.addEventListener('click', () => void showTrip(trip));
        const save = el('button', ui.save, 'lh-btn lh-btn-outline');
        save.type = 'button';
        save.setAttribute('aria-label', fill(ui.saveLabel, { dates }));
        save.addEventListener(
          'click',
          () => void saveGpx({ kind: 'trip', startDay: trip.startDay, endDay: trip.endDay }, save),
        );
        actions.append(showBtn, save);
        li.append(actions);
        return li;
      }),
    );
  }

  async function showTrip(trip: TripRow) {
    if (!map) return;
    const reply = await ask({ type: 'focus', startDay: trip.startDay, endDay: trip.endDay });
    if (!isReply(reply, 'focus')) return;
    map.setFocus({ paths: reply.focus.paths, visits: reply.focus.visits });
    if (reply.focus.bounds) map.fit(reply.focus.bounds);
    mapFrame.scrollIntoView({ block: 'nearest' });
  }

  // ---- a day ----

  async function showDay(key: string) {
    const reply = await ask({ type: 'day', key, units });
    if (!isReply(reply, 'day') || key !== dayKey) return;
    const day = reply.day;
    dayList.replaceChildren(...(day?.lines ?? []).map((line) => el('li', line)));
    const nothing = !day || (day.lines.length === 0 && day.pointCount === 0);
    dayEmpty.hidden = !nothing;
    daySave.hidden = nothing;
    if (map && day) {
      map.setFocus(nothing ? null : { paths: day.paths, visits: day.visits });
      if (day.bounds) map.fit(day.bounds);
    }
  }
  dateInput.addEventListener('change', () => {
    dayKey = dateInput.value === '' ? null : dateInput.value;
    if (!dayKey) {
      dayList.replaceChildren();
      dayEmpty.hidden = true;
      daySave.hidden = true;
      map?.setFocus(null);
      return;
    }
    void showDay(dayKey);
  });
  daySave.addEventListener('click', () => {
    if (dayKey) void saveGpx({ kind: 'day', key: dayKey }, daySave);
  });

  // ---- saving ----

  function setStatus(text: string, isError = false) {
    status.textContent = text;
    status.classList.toggle('is-error', isError);
  }
  async function saveGpx(request: GpxRequest, button: HTMLButtonElement) {
    button.disabled = true;
    setStatus(ui.making);
    try {
      const reply = await ask({ type: 'gpx', request, hideHome: hideBox.checked });
      if (!isReply(reply, 'gpx') || !reply.result.ok) {
        setStatus(ui.gpxFailed, true);
        return;
      }
      downloadBlob(new Blob([reply.result.text], { type: 'application/gpx+xml' }), reply.result.fileName);
      setStatus(fill(ui.saved, { name: reply.result.fileName }));
    } finally {
      button.disabled = false;
    }
  }

  // ---- the map (only after the visitor asks) ----

  async function sendHeat(frame: boolean) {
    if (!map) return;
    const reply = await ask({ type: 'points', selection });
    if (!isReply(reply, 'points') || !map) return;
    map.setHeat(reply.points.lon, reply.points.lat);
    mapBox = reply.points.bounds;
    if (frame && mapBox) map.fit(mapBox);
  }

  mapShow.addEventListener('click', () => {
    if (map || mapStarting) return;
    mapStarting = true;
    mapShow.disabled = true;
    mapWrap.hidden = false;
    mapFrame.hidden = false;
    void (async () => {
      const { createHistoryMap } = await import('./map');
      const started = await createHistoryMap(mapCanvas, {
        reducedMotion: matchMedia('(prefers-reduced-motion: reduce)').matches,
      });
      mapStarting = false;
      if (!started) {
        mapNote.hidden = false;
        mapShow.disabled = false;
        return;
      }
      map = started;
      mapAsk.hidden = true;
      for (const button of root.querySelectorAll<HTMLButtonElement>('[data-lh-trip-show]')) button.disabled = false;
      await sendHeat(true);
      if (dayKey) void showDay(dayKey);
    })();
  });
  fit.addEventListener('click', () => {
    map?.setFocus(null);
    if (mapBox) map?.fit(mapBox);
  });
}
