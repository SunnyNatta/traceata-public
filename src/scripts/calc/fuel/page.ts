// The fuel range calculator in the browser: reads the form as the visitor types, shows the ranges and stops, and,
// for a dropped GPX, draws the route and the fill-up points on a map that loads only then. Everything it shows comes
// from lib/calc; a dropped file never leaves the device and nothing is stored.
import { pointAtDistance, type ConsumptionUnit, type TankUnit } from '../../../lib/calc/fuel';
import {
  CONSUMPTION_UNITS,
  FILE_MESSAGES,
  MAX_GPX_BYTES,
  TANK_UNITS,
  TANK_UNIT_LABEL,
  convertConsumption,
  convertDistance,
  convertTank,
  defaultsFor,
  fieldMessage,
  fillRouteDistance,
  parseFuelForm,
  planFuel,
  reserveTextFor,
  type DistanceUnit,
  type FieldId,
  type FuelRaw,
  type ReserveMode,
} from '../../../lib/calc/fuelModel';
import { fillByLabel, fillByName, fuelLabel, rangeLabel, stopsLabel } from '../../../lib/calc/fuelLabels';
import type { FuelRoute } from '../../../lib/calc/fuelRoute';
import { displayLocale } from '../../../lib/calc/words';
import { fill as fillIn } from '../../../i18n/copy';
import { ui as calcUi } from '../../../i18n/ui/calc';
import { ui } from '../../../i18n/ui/fuel';
import { attachDropZone } from '../../tools/dropZone';
import { need } from '../../tools/dom';
import { readBytes } from '../../tools/readFile';
import type { PreviewMap } from '../../tools/previewMap';
import { field, rawValue, setOutput, showFieldError } from '../form';
import type { RouteReply, RouteRequest } from '../fuelRouteHandler';

const DASH = '—';
const LIVE_EVERY_MS = 500;

const oneOf = <T extends string>(options: readonly T[], value: string, fallback: T): T =>
  options.find((o) => o === value) ?? fallback;

export function initFuelRange(root: HTMLElement): void {
  // Numbers shown in the page's language (the visitor's regional style of it).
  const locale = displayLocale();
  // A type=number field always holds a dot-decimal value ("17.5"), whatever the visitor's locale writes, so it is
  // read as English.
  const FIELD_LOCALE = 'en';
  const form = need<HTMLFormElement>(root, '[data-calc-form]');
  form.hidden = false;
  form.addEventListener('submit', (e) => e.preventDefault());

  const fields = {
    tank: field(form, 'tank'),
    consumption: field(form, 'consumption'),
    reserve: field(form, 'reserve'),
    route: field(form, 'route'),
  } satisfies Record<FieldId, ReturnType<typeof field>>;
  const select = (id: string) => need<HTMLSelectElement>(form, `#${id}`);
  const tankUnitSelect = select('tank-unit');
  const consumptionUnitSelect = select('consumption-unit');
  const distanceSelect = select('distance-unit');
  const live = need<HTMLOutputElement>(form, '[data-calc-live]');
  const unitText = (id: FieldId) => need<HTMLElement>(form, `[data-calc-field="${id}"] [data-calc-unit-text]`);

  const routeBox = need<HTMLElement>(form, '[data-calc-route]');
  const fromRow = need<HTMLElement>(routeBox, '[data-calc-from]');
  const fromText = need<HTMLElement>(routeBox, '[data-calc-from-text]');
  const clear = need<HTMLButtonElement>(routeBox, '[data-calc-clear]');
  const noRoute = need<HTMLElement>(form, '[data-calc-no-route]');
  const trip = need<HTMLElement>(form, '[data-calc-trip]');
  const fill = need<HTMLElement>(form, '[data-calc-fill]');
  const fillList = need<HTMLElement>(form, '[data-calc-fill-list]');

  const mapBox = need<HTMLElement>(root, '[data-preview-map]');
  const mapCanvas = need<HTMLElement>(mapBox, '[data-preview-map-canvas]');
  const mapNote = need<HTMLElement>(mapBox, '[data-preview-map-note]');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  let route: FuelRoute | null = null;
  let map: PreviewMap | null = null;
  let generation = 0;

  // Units start from the visitor's locale; the values shown follow, so the page opens on a believable bike.
  const defaults = defaultsFor(navigator.language || 'en');
  let tankUnit: TankUnit = defaults.tankUnit;
  let consumptionUnit: ConsumptionUnit = defaults.consumptionUnit;
  let distanceUnit: DistanceUnit = defaults.distanceUnit;
  tankUnitSelect.value = tankUnit;
  consumptionUnitSelect.value = consumptionUnit;
  distanceSelect.value = distanceUnit;
  fields.tank.input.value = convertTank(fields.tank.input.value, 'l', tankUnit, FIELD_LOCALE);
  fields.consumption.input.value = convertConsumption(
    fields.consumption.input.value,
    'l100',
    consumptionUnit,
    FIELD_LOCALE,
  );

  const reserveMode = (): ReserveMode =>
    form.querySelector<HTMLInputElement>('input[name="gpxv-reserve-mode"]:checked')?.value === 'amount'
      ? 'amount'
      : 'percent';
  const raw = (): FuelRaw => ({
    tank: rawValue(fields.tank.input),
    tankUnit,
    consumption: rawValue(fields.consumption.input),
    consumptionUnit,
    reserveMode: reserveMode(),
    reserve: rawValue(fields.reserve.input),
    margin: select('margin').value,
    distanceUnit,
    route: rawValue(fields.route.input),
    start: select('start').value,
  });

  // ---- results ----

  let liveTimer: number | null = null;
  let livePending = '';
  /** At most one announcement every 500 ms: the newest text goes out when the wait is over. */
  function announce(text: string) {
    livePending = text;
    if (liveTimer !== null) return;
    live.textContent = text;
    liveTimer = window.setTimeout(() => {
      liveTimer = null;
      if (livePending !== live.textContent) announce(livePending);
    }, LIVE_EVERY_MS);
  }

  function showEmpty() {
    for (const name of ['full', 'usable', 'stops', 'trip-fuel']) setOutput(form, name, DASH);
    noRoute.hidden = false;
    trip.hidden = true;
    fill.hidden = true;
    clearStops();
  }

  function update() {
    const current = raw();
    const parsed = parseFuelForm(current, FIELD_LOCALE);
    const context = {
      tankUnit,
      consumptionUnit,
      distanceUnit,
      reserveMode: current.reserveMode,
    };
    for (const id of Object.keys(fields) as FieldId[]) {
      const error = parsed.ok ? undefined : parsed.errors[id];
      showFieldError(fields[id], error ? fieldMessage(id, error, context, locale) : null);
    }
    if (!parsed.ok) {
      showEmpty();
      announce(ui.live.invalid);
      return;
    }
    const plan = planFuel(parsed.input);
    setOutput(form, 'full', rangeLabel(plan.fullRange, plan.rangeUnit, locale));
    setOutput(form, 'usable', rangeLabel(plan.beforeReserve, plan.rangeUnit, locale));
    const summary = [
      fillIn(ui.live.full, { range: rangeLabel(plan.fullRange, plan.rangeUnit, locale) }),
      fillIn(ui.live.usable, { range: rangeLabel(plan.beforeReserve, plan.rangeUnit, locale) }),
    ];
    noRoute.hidden = plan.route !== null;
    trip.hidden = plan.route === null;
    fill.hidden = true;
    clearStops();
    if (plan.route) {
      const stops = stopsLabel(plan.route.stops, locale);
      setOutput(form, 'stops', stops);
      setOutput(form, 'trip-fuel', fuelLabel(plan.route.fuelForTrip, tankUnit, locale));
      summary.push(fillIn(ui.live.stops, { stops }));
      if (route && plan.route.stops > 0) {
        fillList.replaceChildren(
          ...plan.route.fillBy.map((value, i) => {
            const li = document.createElement('li');
            li.textContent = fillByLabel(i + 1, value, plan.rangeUnit, locale);
            return li;
          }),
        );
        fill.hidden = false;
        showStops(plan.route.fillByKm, plan.route.fillBy, plan.rangeUnit);
      }
    }
    announce(summary.join(' '));
  }

  // ---- fields ----

  function units() {
    unitText('route').textContent = distanceUnit;
    unitText('reserve').textContent = reserveMode() === 'percent' ? '%' : TANK_UNIT_LABEL[tankUnit];
  }

  form.addEventListener('input', () => update());
  form.addEventListener('change', (event) => {
    const target = event.target;
    if (target === tankUnitSelect) {
      const next = oneOf(TANK_UNITS, tankUnitSelect.value, tankUnit);
      fields.tank.input.value = convertTank(fields.tank.input.value, tankUnit, next, FIELD_LOCALE);
      if (reserveMode() === 'amount')
        fields.reserve.input.value = convertTank(fields.reserve.input.value, tankUnit, next, FIELD_LOCALE);
      tankUnit = next;
    } else if (target === consumptionUnitSelect) {
      const next = oneOf(CONSUMPTION_UNITS, consumptionUnitSelect.value, consumptionUnit);
      fields.consumption.input.value = convertConsumption(
        fields.consumption.input.value,
        consumptionUnit,
        next,
        FIELD_LOCALE,
      );
      consumptionUnit = next;
    } else if (target === distanceSelect) {
      const next: DistanceUnit = distanceSelect.value === 'mi' ? 'mi' : 'km';
      if (route) fields.route.input.value = fillRouteDistance(route.distanceMeters, next);
      else fields.route.input.value = convertDistance(fields.route.input.value, distanceUnit, next, FIELD_LOCALE);
      distanceUnit = next;
    } else if (target instanceof HTMLInputElement && target.name === 'gpxv-reserve-mode') {
      fields.reserve.input.value = reserveTextFor(reserveMode(), fields.tank.input.value, FIELD_LOCALE);
    }
    units();
    update();
  });

  // ---- the map (after a GPX is dropped) ----

  function clearStops() {
    map?.setStops([]);
  }

  function showStops(fillByKm: readonly number[], shown: readonly number[], unit: DistanceUnit) {
    const shownRoute = route;
    if (!map || !shownRoute) return;
    const stops = fillByKm.flatMap((km, i) => {
      const at = pointAtDistance(shownRoute.cumulative, shownRoute.lon, shownRoute.lat, km);
      return at ? [{ ...at, number: i + 1, label: fillByName(shown[i], unit, locale) }] : [];
    });
    map.setStops(stops);
  }

  async function openMap(shownRoute: FuelRoute) {
    mapBox.hidden = false;
    mapNote.hidden = true;
    const { createPreviewMap } = await import('../../tools/previewMap');
    const created = await createPreviewMap(mapCanvas, { reducedMotion: reducedMotion.matches });
    if (shownRoute !== route) {
      created?.destroy();
      return;
    }
    if (!created) {
      mapNote.hidden = false;
      return;
    }
    map = created;
    created.setLines([{ coordinates: shownRoute.line }]);
    const first = shownRoute.line[0];
    const last = shownRoute.line[shownRoute.line.length - 1];
    created.setMarkers(first ?? null, last ?? null);
    const lons = shownRoute.line.map((p) => p[0]);
    const lats = shownRoute.line.map((p) => p[1]);
    created.fit([Math.min(...lons), Math.min(...lats), Math.max(...lons), Math.max(...lats)]);
    update();
  }

  function closeMap() {
    map?.destroy();
    map = null;
    mapBox.hidden = true;
    mapNote.hidden = true;
  }

  // ---- the GPX card ----

  const zone = attachDropZone(routeBox, routeBox, { onFiles: (files) => void openFile(files[0]) });
  const { parts } = zone;

  function failed(message: string) {
    parts.reading.hidden = true;
    parts.drop.removeAttribute('data-busy');
    parts.errorText.textContent = message;
    parts.error.hidden = false;
    zone.reset();
  }

  let worker: Worker | null = null;
  function readRoute(bytes: ArrayBuffer, filename: string): Promise<RouteReply> {
    worker?.terminate();
    const w = new Worker(new URL('../fuelRouteWorker.ts', import.meta.url), { type: 'module' });
    worker = w;
    return new Promise((resolve) => {
      w.addEventListener('message', (e: MessageEvent<RouteReply>) => resolve(e.data), { once: true });
      w.addEventListener('error', () => resolve({ ok: false, reason: 'unreadable' }), { once: true });
      w.postMessage({ bytes, filename } satisfies RouteRequest, [bytes]);
    });
  }

  async function openFile(file: File | undefined) {
    if (!file) return;
    const mine = ++generation;
    parts.error.hidden = true;
    if (file.size > MAX_GPX_BYTES) return failed(FILE_MESSAGES['too-big']);
    parts.drop.setAttribute('data-busy', '');
    parts.reading.hidden = false;
    parts.readingText.textContent = fillIn(calcUi.file.reading, { name: file.name });
    let reply: RouteReply;
    try {
      reply = await readRoute(await readBytes(file), file.name);
    } catch {
      reply = { ok: false, reason: 'unreadable' };
    }
    if (mine !== generation) return;
    if (!reply.ok) return failed(FILE_MESSAGES[reply.reason]);

    parts.reading.hidden = true;
    parts.drop.removeAttribute('data-busy');
    parts.drop.hidden = true;
    route = reply;
    fields.route.input.value = fillRouteDistance(reply.distanceMeters, distanceUnit);
    fields.route.input.readOnly = true;
    fromText.textContent = fillIn(calcUi.file.from, { title: reply.title });

    fromRow.hidden = false;
    update();
    void openMap(reply);
  }

  clear.addEventListener('click', () => {
    generation++;
    route = null;
    fields.route.input.readOnly = false;
    fields.route.input.value = '';
    fromRow.hidden = true;
    parts.drop.hidden = false;
    zone.reset();
    closeMap();
    update();
    parts.pick.focus();
  });

  units();
  update();
}
