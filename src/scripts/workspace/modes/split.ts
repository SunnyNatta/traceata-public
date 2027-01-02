// The Split mode: how to cut the track, the parts that makes, and downloads. Loaded the first time the Split tab
// opens. The rules are in gpx/split.ts; this wires them to the controls. Nothing here changes the open file except
// "Keep only this part", which is a step like any other.
import { fill } from '../../../i18n/copy';
import { ui as fileWords } from '../../../i18n/ui/format';
import { ui } from '../../../i18n/ui/workspace';
import { distanceMeasure, duration, joinMeasure, plural, type Units } from '../../gpx/format';
import { MULTI_TRACK_COLORS } from '../../gpx/ui/palette';
import {
  defaultSplitBy,
  GAP_OPTIONS,
  keepLabel,
  MAX_CUTS,
  MAX_EQUAL_PARTS,
  MIN_EQUAL_PARTS,
  nearestPointIndex,
  partLabels,
  partLines,
  partName,
  partSummary,
  planSplit,
  SPLIT_BY,
  zoneChoices,
  type PartRange,
  type SplitBy,
  type SplitSettings,
} from '../../gpx/split';
import { sliderText } from '../../gpx/trim';
import { need } from '../../tools/dom';
import { downloadBlob } from '../../tools/download';
import { outputFileName } from '../../tools/fileName';
import { zipStore } from '../../tools/zip';
import type { Overlay, ToolContext, ToolHandle } from '../contract';
import { iconButton } from '../iconButton';

const words = ui.split;
const NOTHING = words.nothing;
const NEEDS_TIMES = words.needsTimes;
const SAVE_FAILED = words.saveFailed;
const PAGE_FRACTION = 0.05;

const tooMany = (count: number) => plural(words.tooMany, count);

function template(): HTMLTemplateElement {
  return need<HTMLTemplateElement>(document, 'template[data-gpxw-template="split"]');
}

export function mount(ctx: ToolContext): ToolHandle {
  const { file, root } = ctx;
  const track = file.track;
  const count = track.lon.length;
  const points = {
    count,
    lon: track.lon,
    lat: track.lat,
    time: track.time,
    cumulative: track.cumulative,
    segmentStarts: track.segmentStarts,
    hasTimes: track.hasTimes,
  };
  let units: Units = ctx.units;
  let disposed = false;

  root.replaceChildren(template().content.cloneNode(true));
  const radios = Array.from(root.querySelectorAll<HTMLInputElement>('input[name="gpxv-split-by"]'));
  const needsTimes = need<HTMLElement>(root, '[data-split-needs-times]');
  const zoneSelect = need<HTMLSelectElement>(root, '[data-split-zone]');
  const gapSelect = need<HTMLSelectElement>(root, '[data-split-gap]');
  const partsInput = need<HTMLInputElement>(root, '[data-split-parts]');
  const cutSlider = need<HTMLInputElement>(root, '[data-split-cut]');
  const cutText = need<HTMLElement>(root, '[data-split-cut-text]');
  const addButton = need<HTMLButtonElement>(root, '[data-split-add]');
  const chips = need<HTMLUListElement>(root, '[data-split-chips]');
  const copyBox = need<HTMLInputElement>(root, '[data-split-copy]');
  const summaryEl = need<HTMLElement>(root, '[data-split-summary]');
  const statusEl = need<HTMLElement>(root, '[data-split-status]');
  const list = need<HTMLOListElement>(root, '[data-split-list]');
  const sections = Array.from(root.querySelectorAll<HTMLElement>('[data-split-opts]'));

  const choices = zoneChoices(file.startOffsetMinutes, Intl.DateTimeFormat().resolvedOptions().timeZone);
  let by: SplitBy = defaultSplitBy(track.hasTimes);
  let cuts: number[] = [];
  let cursor = Math.floor(count / 2);
  let frame = 0;
  let plan = planSplit(points, settings());

  function settings(): SplitSettings {
    const gap = Number(gapSelect.value);
    const parts = Math.round(Number(partsInput.value));
    return {
      by,
      zone: (choices[zoneSelect.selectedIndex] ?? choices[0]).zone,
      gapMs: Number.isFinite(gap) && gap > 0 ? gap : (GAP_OPTIONS.find((g) => g.default)?.ms ?? 3_600_000),
      parts: Number.isFinite(parts) ? Math.min(MAX_EQUAL_PARTS, Math.max(MIN_EQUAL_PARTS, parts)) : MIN_EQUAL_PARTS,
      cuts,
      copyWaypoints: copyBox.checked,
    };
  }

  const at = (index: number) => sliderText(points, index, units, file.startOffsetMinutes);
  const colorOf = (i: number) => MULTI_TRACK_COLORS[i % MULTI_TRACK_COLORS.length];

  // ---- Controls ------------------------------------------------------------------------------------------------------

  for (const [i, choice] of choices.entries()) {
    const option = document.createElement('option');
    option.value = String(i);
    option.textContent = choice.label;
    zoneSelect.append(option);
  }
  for (const radio of radios) {
    radio.checked = radio.value === by;
    if (!track.hasTimes && (radio.value === 'day' || radio.value === 'stops')) radio.disabled = true;
  }
  needsTimes.hidden = track.hasTimes;
  if (!track.hasTimes) needsTimes.textContent = NEEDS_TIMES;
  cutSlider.max = String(Math.max(0, count - 1));

  function showOptions() {
    for (const section of sections) section.hidden = section.dataset.splitOpts !== by;
  }

  function writeSlider() {
    cutSlider.value = String(cursor);
    cutSlider.setAttribute('aria-valuetext', at(cursor));
    cutText.textContent = at(cursor);
    const edge = cursor <= 0 || cursor >= count - 1;
    addButton.disabled = edge || cuts.includes(cursor) || cuts.length >= MAX_CUTS;
  }

  function renderChips(focusAfter?: number) {
    chips.replaceChildren(
      ...cuts.map((cut) => {
        const item = document.createElement('li');
        item.className = 'gpxw-chip';
        item.dataset.cut = String(cut);
        const text = document.createElement('span');
        text.textContent = fill(words.cutAt, { at: at(cut) });
        const remove = iconButton('remove', fill(words.removeCut, { at: at(cut) }));
        item.append(text, remove);
        return item;
      }),
    );
    if (focusAfter !== undefined) {
      const buttons = Array.from(chips.querySelectorAll<HTMLButtonElement>('button'));
      (buttons[focusAfter] ?? addButton).focus();
    }
  }

  // ---- The parts ----------------------------------------------------------------------------------------------------

  function partText(range: PartRange): string {
    const s = partSummary(points, range);
    const length = joinMeasure(distanceMeasure(s.meters, units));
    const time = s.durationMs === null ? words.noTimes : duration(s.durationMs / 1000);
    return fill(words.part, { distance: length, duration: time, points: plural(words.points, s.count) });
  }

  async function filesFor(only?: number) {
    const reply = await ctx.request({ type: 'splitFiles', settings: settings(), only });
    return reply.type === 'files' ? reply.files : null;
  }

  async function downloadPart(index: number) {
    statusEl.textContent = '';
    try {
      const files = await filesFor(index);
      const first = files?.[0];
      if (!first) throw new Error('no file');
      downloadBlob(new Blob([first.text], { type: 'application/gpx+xml' }), first.name);
    } catch {
      if (!disposed) statusEl.textContent = SAVE_FAILED;
    }
  }

  async function downloadAll() {
    statusEl.textContent = '';
    try {
      const files = await filesFor();
      if (!files) throw new Error('no files');
      const encoder = new TextEncoder();
      const modified = new Date();
      const archive = zipStore(files.map((f) => ({ name: f.name, data: encoder.encode(f.text), modified })));
      downloadBlob(archive, outputFileName(file.title, fileWords.fileNames.split, 'zip'));
    } catch {
      if (!disposed) statusEl.textContent = SAVE_FAILED;
    }
  }

  function keepPart(index: number, total: number) {
    statusEl.textContent = '';
    void ctx.applyStep({ settings: settings(), keep: index }, keepLabel(index + 1, total));
  }

  function renderParts(ranges: PartRange[], current: SplitSettings) {
    const labels = partLabels(points, ranges, current);
    list.replaceChildren(
      ...ranges.map((range, i) => {
        const item = document.createElement('li');
        item.className = 'gpxw-row';
        const swatch = document.createElement('span');
        swatch.className = 'gpxw-swatch';
        swatch.style.setProperty('--swatch', colorOf(i));
        swatch.setAttribute('aria-hidden', 'true');
        const main = document.createElement('div');
        main.className = 'gpxw-row-main';
        const name = document.createElement('span');
        name.className = 'gpxw-row-name';
        name.id = `gpxw-split-part-${i}`;
        const label = partName(file.title, labels[i]);
        name.textContent = label;
        const nums = document.createElement('span');
        nums.className = 'gpxw-row-date';
        nums.textContent = partText(range);
        main.append(name, nums);
        const buttons = document.createElement('div');
        buttons.className = 'gpxw-row-buttons';
        const download = document.createElement('button');
        download.type = 'button';
        download.className = 'gpxv-pill-btn';
        download.textContent = words.download;
        download.setAttribute('aria-describedby', name.id);
        download.addEventListener('click', () => void downloadPart(i));
        const keep = document.createElement('button');
        keep.type = 'button';
        keep.className = 'gpxv-pill-btn';
        keep.textContent = words.keepOnly;
        keep.setAttribute('aria-describedby', name.id);
        keep.addEventListener('click', () => keepPart(i, ranges.length));
        buttons.append(download, keep);
        item.append(swatch, main, buttons);
        return item;
      }),
    );
  }

  // ---- The map ------------------------------------------------------------------------------------------------------

  function overlay(ranges: PartRange[]): Overlay {
    const lines: Overlay['lines'] = ranges.flatMap((range, i) =>
      partLines(points, range).map((coords) => ({ coords, style: 'part' as const, color: colorOf(i) })),
    );
    const here = (i: number): [number, number] => [points.lon[i], points.lat[i]];
    const marks: Overlay['points'] = cuts.map((cut) => ({ coord: here(cut), kind: 'cut' as const }));
    if (by === 'points' && count > 0) marks.push({ coord: here(cursor), kind: 'stop' });
    return {
      lines,
      circles: [],
      points: marks,
      markers:
        count > 0
          ? [
              { coord: here(0), kind: 'start' },
              { coord: here(count - 1), kind: 'finish' },
            ]
          : [],
      numbers: ranges.length > 1 ? ranges.map((range, i) => ({ coord: here(range.from), label: String(i + 1) })) : [],
    };
  }

  function update() {
    frame = 0;
    const current = settings();
    plan = planSplit(points, current);
    const whole: PartRange[] = count > 0 ? [{ from: 0, to: count - 1 }] : [];
    if (plan.ok) {
      const whole = partSummary(points, { from: 0, to: count - 1 });
      summaryEl.textContent = fill(words.summary, {
        parts: plural(words.parts, plan.ranges.length),
        distance: joinMeasure(distanceMeasure(whole.meters, units)),
        points: plural(words.pointsInAll, whole.count),
      });
      renderParts(plan.ranges, current);
    } else {
      summaryEl.textContent =
        plan.reason === 'too-many' ? tooMany(plan.count) : plan.reason === 'needs-times' ? NEEDS_TIMES : NOTHING;
      list.replaceChildren();
    }
    ctx.setPrimaryAction({ label: words.downloadAll, run: downloadAll, enabled: plan.ok });
    ctx.overlay(overlay(plan.ok ? plan.ranges : whole));
  }
  const schedule = () => {
    if (frame === 0) frame = window.requestAnimationFrame(update);
  };

  // ---- Wiring ----------------------------------------------------------------------------------------------------------

  for (const radio of radios) {
    radio.addEventListener('change', () => {
      const picked = SPLIT_BY.find((b) => b === radio.value);
      if (!radio.checked || !picked) return;
      by = picked;
      showOptions();
      writeSlider();
      schedule();
    });
  }
  for (const control of [zoneSelect, gapSelect, copyBox]) control.addEventListener('change', schedule);
  partsInput.addEventListener('input', schedule);
  partsInput.addEventListener('change', () => {
    partsInput.value = String(settings().parts);
    schedule();
  });

  cutSlider.addEventListener('input', () => {
    cursor = Number(cutSlider.value);
    writeSlider();
    schedule();
  });
  // Page Up and Down move 5 percent of the points, like Trim's sliders.
  cutSlider.addEventListener('keydown', (e) => {
    if (e.key !== 'PageUp' && e.key !== 'PageDown') return;
    e.preventDefault();
    const step = Math.max(1, Math.round(count * PAGE_FRACTION));
    cursor = Math.min(Math.max(cursor + (e.key === 'PageUp' ? step : -step), 0), count - 1);
    writeSlider();
    schedule();
  });
  addButton.addEventListener('click', () => {
    if (addButton.disabled) return;
    cuts = [...cuts, cursor].toSorted((a, b) => a - b);
    renderChips();
    writeSlider();
    schedule();
  });
  chips.addEventListener('click', (e) => {
    const button = e.target instanceof Element ? e.target.closest<HTMLButtonElement>('button') : null;
    const cut = Number(button?.closest<HTMLElement>('[data-cut]')?.dataset.cut);
    if (!button || !cuts.includes(cut)) return;
    const position = cuts.indexOf(cut);
    cuts = cuts.filter((c) => c !== cut);
    // Focus goes to the next chip's button (which now sits where this one was), else Add cut here.
    writeSlider();
    renderChips(position);
    schedule();
  });
  ctx.onMapPress((lon, lat) => {
    if (by !== 'points') return;
    const nearest = nearestPointIndex(points.lon, points.lat, lon, lat);
    if (nearest < 0) return;
    cursor = nearest;
    writeSlider();
    schedule();
  });

  showOptions();
  writeSlider();
  renderChips();
  update();

  return {
    // Split has no Apply: Keep only this part sends its own settings (applyStep).
    settings: () => settings(),
    stepLabel: () => words.label,
    setUnits(next) {
      units = next;
      writeSlider();
      renderChips();
      schedule();
    },
    unmount() {
      disposed = true;
      window.cancelAnimationFrame(frame);
      frame = 0;
    },
  };
}
