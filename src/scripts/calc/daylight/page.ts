// The daylight calculator in the browser: reads the place, day and zone as the visitor types, shows the sun times, a
// day bar, the "back before dark" answer and the year view. The place can also come from the device's location (only
// when the button is pressed), a press on a map (loaded only when it is opened) or the start of a dropped GPX. The
// rules and words come from lib/calc; nothing typed or located leaves the page, and nothing is stored.
import {
  FALLBACK_ZONES,
  backCheck,
  coordinateText,
  dayBar,
  geoFailure,
  offsetLabel,
  parseDaylightForm,
  todayIso,
  yearRows,
  zoneGroups,
  zoneWarning,
  type DaylightInput,
} from '../../../lib/calc/daylightModel';
import {
  FIELD_MESSAGES,
  FILE_MESSAGES,
  GEO_MESSAGES,
  backMessage,
  daylightView,
  yearCaption as yearCaptionText,
  yearRowLabels,
  type DaylightView,
} from '../../../lib/calc/daylightLabels';
import { displayLocale } from '../../../lib/calc/words';
import { fill } from '../../../i18n/copy';
import { ui as calcUi } from '../../../i18n/ui/calc';
import { ui } from '../../../i18n/ui/daylight';
import { MAX_GPX_BYTES } from '../../../lib/calc/hikingModel';
import { dayTimes, fixedOffsetMinutes } from '../../../lib/calc/sun';
import { attachDropZone } from '../../tools/dropZone';
import { need } from '../../tools/dom';
import { readBytes } from '../../tools/readFile';
import type { PreviewMap } from '../../tools/previewMap';
import { field, setOutput, showFieldError } from '../form';
import type { StartReply, StartRequest } from '../daylightGpxHandler';

const SVG = 'http://www.w3.org/2000/svg';
const GEO_OPTIONS: PositionOptions = { enableHighAccuracy: false, timeout: 10_000, maximumAge: 600_000 };
const MAP_START_ZOOM = 9;

function listZones(): readonly string[] {
  try {
    const list = Intl.supportedValuesOf('timeZone');
    return list.length > 0 ? list : FALLBACK_ZONES;
  } catch {
    return FALLBACK_ZONES;
  }
}

const OUTPUTS: Record<string, (view: DaylightView) => string> = {
  civil: (v) => v.civil,
  sunrise: (v) => v.sunrise,
  sunset: (v) => v.sunset,
  length: (v) => v.dayLength,
  noon: (v) => v.solarNoon,
  golden: (v) => v.golden,
  blue: (v) => v.blue,
  nautical: (v) => v.nautical,
  astronomical: (v) => v.astronomical,
};

export function initDaylight(root: HTMLElement): void {
  // Times and dates in the page's language (the visitor's regional style of it, such as a 24-hour clock).
  const locale = displayLocale();
  const form = need<HTMLFormElement>(root, '[data-dl-form]');
  form.hidden = false;
  form.addEventListener('submit', (e) => e.preventDefault());

  const fields = {
    lat: field(form, 'lat'),
    lon: field(form, 'lon'),
    date: field(form, 'date'),
    start: field(form, 'start'),
    duration: field(form, 'duration'),
  };
  const zoneSelect = need<HTMLSelectElement>(form, '#zone');
  const waiting = need<HTMLElement>(form, '[data-dl-waiting]');
  const dayBox = need<HTMLElement>(form, '[data-dl-day]');
  const polar = need<HTMLElement>(form, '[data-dl-polar]');
  const bar = form.querySelector<SVGSVGElement>('[data-dl-bar]');
  const zoneWarningText = need<HTMLElement>(form, '[data-dl-zone-warning]');
  const backAnswer = need<HTMLElement>(form, '[data-dl-back]');
  const live = need<HTMLOutputElement>(form, '[data-dl-live]');
  const yearBox = need<HTMLDetailsElement>(form, '[data-dl-year]');
  const yearBody = need<HTMLElement>(form, '[data-dl-year-body]');
  const yearCaption = need<HTMLElement>(form, '[data-dl-year-caption]');

  // ---- the zone list ----

  const deviceZone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  const fileOption = document.createElement('option');
  fileOption.hidden = true;
  fileOption.disabled = true;
  function buildZones() {
    const device = document.createElement('option');
    device.value = deviceZone;
    device.textContent = fill(ui.zones.device, { zone: deviceZone });
    zoneSelect.append(device, fileOption);
    for (const group of zoneGroups(listZones())) {
      const optgroup = document.createElement('optgroup');
      optgroup.label = group.label;
      for (const zone of group.zones) {
        if (zone === deviceZone) continue;
        const option = document.createElement('option');
        option.value = zone;
        option.textContent = zone.replaceAll('_', ' ');
        optgroup.append(option);
      }
      zoneSelect.append(optgroup);
    }
    const utc = document.createElement('option');
    utc.value = 'UTC';
    utc.textContent = 'UTC';
    zoneSelect.append(utc);
    zoneSelect.value = deviceZone;
  }
  buildZones();

  /** Offers the file's offset as a zone ("From the file (UTC+02:00)") and picks it; null takes the option away. */
  function setFileZone(zone: string | null) {
    const minutes = zone === null ? null : fixedOffsetMinutes(zone);
    if (zone === null || minutes === null) {
      if (zoneSelect.value === fileOption.value) zoneSelect.value = deviceZone;
      fileOption.hidden = true;
      fileOption.disabled = true;
      fileOption.value = '';
      return;
    }
    fileOption.value = zone;
    fileOption.textContent = fill(ui.zones.file, { offset: offsetLabel(minutes) });
    fileOption.hidden = false;
    fileOption.disabled = false;
    zoneSelect.value = zone;
  }

  fields.date.input.value = todayIso(new Date());

  // ---- results ----

  function renderBar(day: ReturnType<typeof dayTimes>, input: DaylightInput) {
    if (!bar) return;
    const rects = dayBar(day, input.lat, input.lon).map((s) => {
      const rect = document.createElementNS(SVG, 'rect');
      rect.setAttribute('x', String(Math.round(s.from * 1000)));
      rect.setAttribute('y', '0');
      rect.setAttribute('width', String(Math.max(1, Math.round((s.to - s.from) * 1000))));
      rect.setAttribute('height', '48');
      rect.setAttribute('class', `dl-bar-${s.kind}`);
      return rect;
    });
    bar.replaceChildren(...rects);
  }

  function renderYear(input: DaylightInput) {
    const year = Number(input.dateIso.slice(0, 4));
    const label = zoneSelect.selectedOptions[0]?.textContent ?? input.zone;
    yearCaption.textContent = yearCaptionText(year, label);
    yearBody.replaceChildren(
      ...yearRows(year, input.lat, input.lon, input.zone).map((row) => {
        const labels = yearRowLabels(row, input.zone, locale);
        const tr = document.createElement('tr');
        const th = document.createElement('th');
        th.scope = 'row';
        th.textContent = labels.date;
        tr.append(th);
        for (const text of [labels.sunrise, labels.sunset, labels.length]) {
          const td = document.createElement('td');
          td.textContent = text;
          tr.append(td);
        }
        return tr;
      }),
    );
  }

  let current: DaylightInput | null = null;

  function showWaiting(empty: boolean) {
    current = null;
    waiting.hidden = false;
    waiting.textContent = empty ? ui.waiting : ui.fixFields;
    dayBox.hidden = true;
    zoneWarningText.hidden = true;
    backAnswer.textContent = ui.back.noPlace;
    backAnswer.dataset.tone = 'info';
    yearBody.replaceChildren();
    yearCaption.textContent = '';
    live.textContent = '';
  }

  function update() {
    const parsed = parseDaylightForm({
      lat: fields.lat.input.value,
      lon: fields.lon.input.value,
      date: fields.date.input.value,
      zone: zoneSelect.value,
    });
    for (const id of ['lat', 'lon', 'date'] as const) {
      const error = parsed.ok ? undefined : parsed.errors[id];
      showFieldError(fields[id], error ? FIELD_MESSAGES[id][error] : null);
    }
    if (!parsed.ok) {
      showWaiting(parsed.empty);
      map?.setPlace(null, '');
      return;
    }
    const { input } = parsed;
    current = input;
    const day = dayTimes(input.dateIso, input.lat, input.lon, input.zone);
    const view = daylightView(day, input.zone, locale);
    waiting.hidden = true;
    dayBox.hidden = false;
    polar.hidden = view.polarNote === null;
    polar.textContent = view.polarNote ?? '';
    for (const [name, pick] of Object.entries(OUTPUTS)) setOutput(form, name, pick(view));
    renderBar(day, input);
    zoneWarningText.hidden = !zoneWarning(input);

    const back = backMessage(
      backCheck(day, input, fields.start.input.value, fields.duration.input.value),
      day,
      input.zone,
      locale,
    );
    backAnswer.textContent = back.text;
    backAnswer.dataset.tone = back.tone;
    // A bad start or duration is shown under its own field too only through the answer line, which is a live region.
    if (yearBox.open) renderYear(input);

    const civil = fill(ui.live.civil, { times: view.civil });
    const parts = [fill(ui.live.sunrise, { time: view.sunrise }), fill(ui.live.sunset, { time: view.sunset }), civil];
    live.textContent = view.polarNote ? [view.polarNote, civil].join(' ') : parts.join(' ');
    map?.setPlace([input.lon, input.lat], ui.chosenPlace);
  }

  form.addEventListener('input', () => update());
  form.addEventListener('change', () => update());
  yearBox.addEventListener('toggle', () => {
    if (yearBox.open && current) renderYear(current);
  });

  // ---- use my location ----

  const geoButton = need<HTMLButtonElement>(form, '[data-dl-geo]');
  const geoError = need<HTMLElement>(form, '[data-dl-geo-error]');
  const geolocation: Geolocation | undefined = navigator.geolocation;
  if (geolocation) {
    geoButton.hidden = false;
    geoButton.addEventListener('click', () => {
      geoError.hidden = true;
      geoButton.setAttribute('aria-busy', 'true');
      geolocation.getCurrentPosition(
        (position) => {
          geoButton.removeAttribute('aria-busy');
          fields.lat.input.value = coordinateText(position.coords.latitude);
          fields.lon.input.value = coordinateText(position.coords.longitude);
          zoneSelect.value = deviceZone;
          update();
        },
        (error) => {
          geoButton.removeAttribute('aria-busy');
          geoError.textContent = GEO_MESSAGES[geoFailure(error.code)];
          geoError.hidden = false;
        },
        GEO_OPTIONS,
      );
    });
  }

  // ---- pick on a map ----

  const mapOpen = need<HTMLButtonElement>(form, '[data-dl-map-open]');
  const mapSection = need<HTMLElement>(root, '[data-dl-map]');
  const mapDone = need<HTMLButtonElement>(mapSection, '[data-dl-map-done]');
  const mapBox = need<HTMLElement>(mapSection, '[data-preview-map]');
  const mapCanvas = need<HTMLElement>(mapBox, '[data-preview-map-canvas]');
  const mapNote = need<HTMLElement>(mapBox, '[data-preview-map-note]');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let map: PreviewMap | null = null;
  let mapRun = 0;

  async function openMap() {
    const run = ++mapRun;
    mapSection.hidden = false;
    mapBox.hidden = false;
    mapNote.hidden = true;
    mapOpen.setAttribute('aria-expanded', 'true');
    mapDone.focus();
    const { createPreviewMap } = await import('../../tools/previewMap');
    const created = await createPreviewMap(mapCanvas, { reducedMotion: reducedMotion.matches });
    if (run !== mapRun) {
      created?.destroy();
      return;
    }
    if (!created) {
      mapNote.hidden = false;
      return;
    }
    map = created;
    if (current) {
      created.jumpTo(current.lon, current.lat, MAP_START_ZOOM);
      created.setPlace([current.lon, current.lat], ui.chosenPlace);
    }
    created.onMapPress((lon, lat) => {
      fields.lat.input.value = coordinateText(lat);
      fields.lon.input.value = coordinateText(lon);
      update();
    });
  }

  function closeMap() {
    mapRun++;
    map?.destroy();
    map = null;
    mapBox.hidden = true;
    mapNote.hidden = true;
    mapSection.hidden = true;
    mapOpen.setAttribute('aria-expanded', 'false');
    mapOpen.focus();
  }

  mapOpen.addEventListener('click', () => {
    if (mapSection.hidden) void openMap();
    else closeMap();
  });
  mapDone.addEventListener('click', closeMap);
  mapSection.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMap();
  });

  // ---- the GPX card ----

  const placeBox = need<HTMLElement>(form, '[data-dl-place]');
  const fromRow = need<HTMLElement>(placeBox, '[data-dl-from]');
  const fromText = need<HTMLElement>(placeBox, '[data-dl-from-text]');
  const clear = need<HTMLButtonElement>(placeBox, '[data-dl-clear]');
  const zone = attachDropZone(placeBox, placeBox, { onFiles: (files) => void openFile(files[0]) });
  const { parts } = zone;
  let generation = 0;
  let worker: Worker | null = null;

  function failed(message: string) {
    parts.reading.hidden = true;
    parts.drop.removeAttribute('data-busy');
    parts.errorText.textContent = message;
    parts.error.hidden = false;
    zone.reset();
  }

  function readStart(bytes: ArrayBuffer, filename: string): Promise<StartReply> {
    worker?.terminate();
    const w = new Worker(new URL('../daylightGpxWorker.ts', import.meta.url), { type: 'module' });
    worker = w;
    return new Promise((resolve) => {
      w.addEventListener('message', (e: MessageEvent<StartReply>) => resolve(e.data), { once: true });
      w.addEventListener('error', () => resolve({ ok: false, reason: 'unreadable' }), { once: true });
      w.postMessage({ bytes, filename } satisfies StartRequest, [bytes]);
    });
  }

  async function openFile(file: File | undefined) {
    if (!file) return;
    const mine = ++generation;
    parts.error.hidden = true;
    if (file.size > MAX_GPX_BYTES) return failed(FILE_MESSAGES['too-big']);
    parts.drop.setAttribute('data-busy', '');
    parts.reading.hidden = false;
    parts.readingText.textContent = fill(calcUi.file.reading, { name: file.name });
    let reply: StartReply;
    try {
      reply = await readStart(await readBytes(file), file.name);
    } catch {
      reply = { ok: false, reason: 'unreadable' };
    }
    if (mine !== generation) return;
    if (!reply.ok) return failed(FILE_MESSAGES[reply.reason]);

    parts.reading.hidden = true;
    parts.drop.removeAttribute('data-busy');
    parts.drop.hidden = true;
    fields.lat.input.value = coordinateText(reply.lat);
    fields.lon.input.value = coordinateText(reply.lon);
    if (reply.dateIso) fields.date.input.value = reply.dateIso;
    setFileZone(reply.zone);
    const details = [ui.fromFile.start];
    if (reply.dateIso) details.push(fill(ui.fromFile.date, { date: reply.dateIso }));
    if (reply.offsetMinutes !== null)
      details.push(fill(ui.fromFile.offset, { offset: offsetLabel(reply.offsetMinutes) }));
    fromText.textContent = fill(ui.fromFile.line, {
      from: fill(calcUi.file.from, { title: reply.title }),
      details: details.join(ui.fromFile.separator),
    });

    fromRow.hidden = false;
    update();
  }

  clear.addEventListener('click', () => {
    generation++;
    setFileZone(null);
    fromRow.hidden = true;
    parts.drop.hidden = false;
    zone.reset();
    update();
    parts.pick.focus();
  });

  update();
}
