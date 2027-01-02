// The hiking time calculator in the browser: reads the form as the visitor types, shows both methods, and fills the
// route fields from a GPX read in a worker. Everything it shows comes from lib/calc; a dropped file never leaves the
// device and nothing is stored.
import {
  FILE_MESSAGES,
  MAX_GPX_BYTES,
  NO_ELEVATION_NOTE,
  defaultDistanceUnit,
  estimate,
  fieldMessage,
  fillFromRoute,
  parseForm,
  type DistanceUnit,
  type FieldId,
  type MethodPlan,
  type Profile,
  type RawForm,
} from '../../../lib/calc/hikingModel';
import { clockLabel, durationLabel } from '../../../lib/calc/format';
import { displayLocale } from '../../../lib/calc/words';
import { fill as fillIn } from '../../../i18n/copy';
import { ui as calcUi } from '../../../i18n/ui/calc';
import { ui } from '../../../i18n/ui/hiking';
import type { RouteProfile } from '../../../lib/calc/gpxProfile';
import { attachDropZone } from '../../tools/dropZone';
import { need } from '../../tools/dom';
import { readBytes } from '../../tools/readFile';
import { field, rawValue, setOutput, showFieldError } from '../form';
import type { ProfileReply, ProfileRequest } from '../gpxProfileHandler';

const DASH = '—';
const LIVE_EVERY_MS = 500;
const METHODS = ['naismith', 'tobler'] as const;

type Route = Pick<RouteProfile, 'title' | 'distanceMeters' | 'climbMeters' | 'descentMeters'>;

export function initHikingTime(root: HTMLElement): void {
  // Numbers and times shown in the page's language (the visitor's regional style of it).
  const locale = displayLocale();
  // A type=number field always holds a dot-decimal value ("10.5"), whatever the visitor's locale writes, so it is
  // read as English.
  const FIELD_LOCALE = 'en';
  const form = need<HTMLFormElement>(root, '[data-calc-form]');
  form.hidden = false;
  form.addEventListener('submit', (e) => e.preventDefault());

  const fields = {
    distance: field(form, 'distance'),
    climb: field(form, 'climb'),
    descent: field(form, 'descent'),
    start: field(form, 'start'),
  } satisfies Record<FieldId, ReturnType<typeof field>>;
  const unitSelect = need<HTMLSelectElement>(form, '#distance-unit');
  const unitTexts = form.querySelectorAll<HTMLElement>('[data-calc-unit-text]');
  const select = (id: string) => need<HTMLSelectElement>(form, `#${id}`);
  const live = need<HTMLOutputElement>(form, '[data-calc-live]');

  const routeBox = need<HTMLElement>(form, '[data-calc-route]');
  const fromRow = need<HTMLElement>(routeBox, '[data-calc-from]');
  const fromText = need<HTMLElement>(routeBox, '[data-calc-from-text]');
  const fileNote = need<HTMLElement>(routeBox, '[data-calc-file-note]');
  const clear = need<HTMLButtonElement>(routeBox, '[data-calc-clear]');

  let route: Route | null = null;
  let profile: Profile | null = null;
  let descentTouched = false;
  let generation = 0;

  // Miles and feet for the regions that use them, from the browser's own language and region.
  unitSelect.value = defaultDistanceUnit(navigator.language || 'en');

  const unit = (): DistanceUnit => (unitSelect.value === 'mi' ? 'mi' : 'km');
  const pace = () => form.querySelector<HTMLInputElement>('input[name="gpxv-pace"]:checked')?.value ?? 'average';
  const raw = (): RawForm => ({
    distance: rawValue(fields.distance.input),
    climb: rawValue(fields.climb.input),
    descent: rawValue(fields.descent.input),
    unit: unit(),
    steepness: select('steepness').value,
    pace: pace(),
    breakEvery: select('breaks').value,
    lunch: select('lunch').value,
    start: fields.start.input.value,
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

  function show(name: (typeof METHODS)[number], plan: MethodPlan | null) {
    setOutput(form, `${name}-moving`, plan ? durationLabel(plan.movingHours, locale) : DASH);
    setOutput(form, `${name}-total`, plan ? durationLabel(plan.totalHours, locale) : DASH);
    setOutput(form, `${name}-back`, plan ? clockLabel(plan.back, locale) : DASH);
  }

  function update() {
    const parsed = parseForm(raw(), FIELD_LOCALE);
    for (const id of Object.keys(fields) as FieldId[]) {
      const error = parsed.ok ? undefined : parsed.errors[id];
      showFieldError(fields[id], error ? fieldMessage(id, unit(), locale) : null);
    }
    if (!parsed.ok) {
      for (const name of METHODS) show(name, null);
      announce(ui.live.invalid);
      return;
    }
    const result = estimate(parsed.input, profile);
    for (const name of METHODS) show(name, result[name]);
    announce(
      fillIn(ui.live.result, {
        moving: durationLabel(result.naismith.movingHours, locale),
        total: durationLabel(result.naismith.totalHours, locale),
        back: clockLabel(result.naismith.back, locale),
      }),
    );
  }

  // ---- fields ----

  function heightUnit() {
    for (const el of unitTexts) el.textContent = unit() === 'mi' ? 'ft' : 'm';
  }

  form.addEventListener('input', (event) => {
    const target = event.target;
    if (target === fields.climb.input && !descentTouched && !fields.descent.input.readOnly)
      fields.descent.input.value = fields.climb.input.value;
    if (target === fields.descent.input) descentTouched = true;
    update();
  });
  form.addEventListener('change', (event) => {
    if (event.target === unitSelect) {
      heightUnit();
      if (route) fill(route);
    }
    update();
  });

  // ---- the GPX card ----

  const zone = attachDropZone(routeBox, routeBox, { onFiles: (files) => void openFile(files[0]) });
  const { parts } = zone;

  function readOnly(on: boolean, ids: readonly (keyof typeof fields)[]) {
    for (const id of ids) fields[id].input.readOnly = on;
  }

  function fill(from: Route) {
    const values = fillFromRoute(from, unit());
    fields.distance.input.value = values.distance;
    fields.climb.input.value = values.climb ?? '';
    fields.descent.input.value = values.descent ?? '';
  }

  function failed(message: string) {
    parts.reading.hidden = true;
    parts.drop.removeAttribute('data-busy');
    parts.errorText.textContent = message;
    parts.error.hidden = false;
    zone.reset();
  }

  let worker: Worker | null = null;
  function readProfile(bytes: ArrayBuffer, filename: string): Promise<ProfileReply> {
    worker?.terminate();
    const w = new Worker(new URL('../gpxProfileWorker.ts', import.meta.url), { type: 'module' });
    worker = w;
    return new Promise((resolve) => {
      w.addEventListener('message', (e: MessageEvent<ProfileReply>) => resolve(e.data), { once: true });
      w.addEventListener('error', () => resolve({ ok: false, reason: 'unreadable' }), { once: true });
      w.postMessage({ bytes, filename } satisfies ProfileRequest, [bytes]);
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
    let reply: ProfileReply;
    try {
      reply = await readProfile(await readBytes(file), file.name);
    } catch {
      reply = { ok: false, reason: 'unreadable' };
    }
    if (mine !== generation) return;
    if (!reply.ok) return failed(FILE_MESSAGES[reply.reason]);

    parts.reading.hidden = true;
    parts.drop.removeAttribute('data-busy');
    parts.drop.hidden = true;
    route = reply;
    const hasElevation = reply.climbMeters !== null;
    profile = hasElevation ? { distance: reply.distance, ele: reply.ele } : null;
    fill(reply);
    descentTouched = false;
    readOnly(true, hasElevation ? ['distance', 'climb', 'descent'] : ['distance']);
    readOnly(false, hasElevation ? [] : ['climb', 'descent']);
    fromText.textContent = fillIn(calcUi.file.from, { title: reply.title });
    fromRow.hidden = false;
    fileNote.textContent = hasElevation ? '' : NO_ELEVATION_NOTE;
    fileNote.hidden = hasElevation;
    update();
  }

  clear.addEventListener('click', () => {
    generation++;
    route = null;
    profile = null;
    readOnly(false, ['distance', 'climb', 'descent']);
    descentTouched = true;
    fromRow.hidden = true;
    fileNote.hidden = true;
    parts.drop.hidden = false;
    zone.reset();
    update();
    parts.pick.focus();
  });

  heightUnit();
  update();
}
