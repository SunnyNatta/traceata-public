// The pace and speed converter in the browser: typing in any pace or speed field fills the others, quick picks set
// them all, and the solver works out time, distance or pace. The rules and numbers come from lib/calc; nothing typed
// leaves the page or is stored.
import {
  CONVERTER_FIELDS,
  DISTANCE_PRESETS,
  DISTANCE_UNITS,
  PACE_BASES,
  QUICK_PICKS,
  convertDistanceText,
  convertFrom,
  convertMessage,
  convertPaceText,
  pickedMessage,
  presetFor,
  solveForm,
  solveMessage,
  splitRows,
  type ConverterField,
  type DistanceUnit,
  type PaceBasis,
  type SolveTarget,
} from '../../../lib/calc/paceModel';
import { displayLocale } from '../../../lib/calc/words';
import { need } from '../../tools/dom';
import { field, rawValue, setOutput, showFieldError } from '../form';

const DASH = '—';
const TARGETS = ['time', 'distance', 'pace'] as const satisfies readonly SolveTarget[];

const oneOf = <T extends string>(options: readonly T[], value: string, fallback: T): T =>
  options.find((o) => o === value) ?? fallback;

export function initPaceSpeed(root: HTMLElement): void {
  // Numbers shown in the page's language (the visitor's regional style of it); what is typed is read the same way
  // in every language (paceModel).
  const locale = displayLocale();
  need<HTMLElement>(root, '[data-pace-tool]').hidden = false;
  initConverter(need<HTMLFormElement>(root, '[data-pace-converter]'), root, locale);
  initSolver(need<HTMLFormElement>(root, '[data-pace-solver]'), locale);
}

function initConverter(form: HTMLFormElement, root: HTMLElement, locale: string): void {
  form.addEventListener('submit', (e) => e.preventDefault());
  const fields = Object.fromEntries(CONVERTER_FIELDS.map((id) => [id, field(form, id)])) as Record<
    ConverterField,
    ReturnType<typeof field>
  >;
  const note = need<HTMLElement>(root, '[data-pace-note]');
  const live = need<HTMLOutputElement>(form, '[data-pace-live]');
  const idOf = (el: EventTarget | null) => CONVERTER_FIELDS.find((id) => fields[id].input === el);

  /** Fills the fields from `source`; `all` also rewrites the source itself (not while it has focus). */
  function apply(source: ConverterField, text: string, all: boolean) {
    const result = convertFrom(source, text, locale);
    for (const id of CONVERTER_FIELDS) showFieldError(fields[id], null);
    note.hidden = true;
    note.textContent = '';
    if (result.ok) {
      for (const id of CONVERTER_FIELDS) if (id !== source || all) fields[id].input.value = result.values[id];
      return;
    }
    const fill = result.reason === 'slow' || result.reason === 'fast' ? DASH : '';
    for (const id of CONVERTER_FIELDS) if (id !== source) fields[id].input.value = fill;
    const message = convertMessage(result.reason, source);
    if (result.reason === 'invalid') showFieldError(fields[source], message);
    else if (message) {
      note.textContent = message;
      note.hidden = false;
    }
  }

  form.addEventListener('input', (event) => {
    const id = idOf(event.target);
    if (id) apply(id, fields[id].input.value, false);
  });
  // On leaving the field, show its own value the way the others are shown ("5.5" becomes "5:30").
  form.addEventListener('change', (event) => {
    const id = idOf(event.target);
    if (id) apply(id, fields[id].input.value, true);
  });

  for (const pick of QUICK_PICKS) {
    need<HTMLButtonElement>(form, `[data-pick="${pick.id}"]`).addEventListener('click', () => {
      fields[pick.field].input.value = pick.value;
      apply(pick.field, pick.value, true);
      live.textContent = pickedMessage(pick.name);
    });
  }

  const start = QUICK_PICKS.find((p) => p.id === 'run');
  if (start) {
    fields[start.field].input.value = start.value;
    apply(start.field, start.value, true);
  }
}

function initSolver(form: HTMLFormElement, locale: string): void {
  form.addEventListener('submit', (e) => e.preventDefault());
  const fields = {
    distance: field(form, 'solve-distance'),
    time: field(form, 'solve-time'),
    pace: field(form, 'solve-pace'),
  } satisfies Record<SolveTarget, ReturnType<typeof field>>;
  const distanceUnit = need<HTMLSelectElement>(form, '#solve-distance-unit');
  const paceUnit = need<HTMLSelectElement>(form, '#solve-pace-unit');
  const preset = need<HTMLSelectElement>(form, '#solve-preset');
  const body = need<HTMLElement>(form, '[data-splits-body]');
  const table = need<HTMLElement>(form, '[data-splits-table]');
  const splitsNote = need<HTMLElement>(form, '[data-splits-note]');

  let lastDistanceUnit = oneOf(DISTANCE_UNITS, distanceUnit.value, 'km');
  let lastPaceUnit = oneOf(PACE_BASES, paceUnit.value, 'km');

  const target = (): SolveTarget =>
    oneOf(TARGETS, form.querySelector<HTMLInputElement>('input[name="gpxv-pace-target"]:checked')?.value ?? '', 'time');
  const currentDistanceUnit = (): DistanceUnit => oneOf(DISTANCE_UNITS, distanceUnit.value, 'km');
  const currentPaceUnit = (): PaceBasis => oneOf(PACE_BASES, paceUnit.value, 'km');

  function showSplits(rows: { label: string; time: string }[] | null) {
    body.replaceChildren();
    table.hidden = rows === null;
    splitsNote.hidden = rows !== null;
    for (const row of rows ?? []) {
      const tr = document.createElement('tr');
      const th = document.createElement('th');
      th.scope = 'row';
      th.textContent = row.label;
      const td = document.createElement('td');
      td.textContent = row.time;
      tr.append(th, td);
      body.append(tr);
    }
  }

  function update() {
    const which = target();
    for (const id of TARGETS) fields[id].input.readOnly = id === which;
    preset.disabled = which === 'distance';
    const result = solveForm(
      {
        target: which,
        distance: rawValue(fields.distance.input),
        distanceUnit: currentDistanceUnit(),
        time: fields.time.input.value,
        pace: fields.pace.input.value,
        paceUnit: currentPaceUnit(),
      },
      locale,
    );
    for (const id of TARGETS) {
      const error = result.ok ? undefined : result.errors[id];
      showFieldError(fields[id], error && error !== 'empty' ? solveMessage(id, error) : null);
    }
    if (!result.ok) {
      fields[which].input.value = '';
      setOutput(form, 'summary', DASH);
      showSplits([]);
      return;
    }
    fields[which].input.value = result.fieldText;
    setOutput(form, 'summary', result.summary);
    if (which === 'distance') preset.value = presetFor(result.fieldText, currentDistanceUnit());
    showSplits(splitRows(result, locale));
  }

  form.addEventListener('input', (event) => {
    if (event.target === fields.distance.input && target() !== 'distance')
      preset.value = presetFor(fields.distance.input.value, currentDistanceUnit());
    update();
  });
  form.addEventListener('change', (event) => {
    if (event.target === preset) {
      const chosen = DISTANCE_PRESETS.find((p) => p.id === preset.value);
      if (chosen?.km != null) {
        distanceUnit.value = 'km';
        lastDistanceUnit = 'km';
        fields.distance.input.value = String(chosen.km);
      }
    }
    if (event.target === distanceUnit) {
      const next = currentDistanceUnit();
      if (target() !== 'distance')
        fields.distance.input.value = convertDistanceText(fields.distance.input.value, lastDistanceUnit, next);
      lastDistanceUnit = next;
      preset.value = presetFor(fields.distance.input.value, next);
    }
    if (event.target === paceUnit) {
      const next = currentPaceUnit();
      if (target() !== 'pace') fields.pace.input.value = convertPaceText(fields.pace.input.value, lastPaceUnit, next);
      lastPaceUnit = next;
    }
    update();
  });

  update();
}
