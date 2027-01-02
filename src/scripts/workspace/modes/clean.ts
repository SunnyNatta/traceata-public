// The Clean mode: the rules, what they would remove, the Before / After numbers and the preview on the map. Loaded
// the first time the Clean tab opens. The rules are in gpx/clean.ts and run in the worker; this wires the controls to
// it and draws what comes back. Nothing here changes the open file until Apply.
import {
  cleanLabel,
  cleanedRuns,
  differenceText,
  differs,
  DEFAULT_STOP_RADIUS,
  figureText,
  POINT_BUDGETS,
  ruleCounts,
  spikeDescriptions,
  STOP_RADII,
  toCleanSettings,
  toleranceText,
  type CleanSettings,
  type FigureKind,
} from '../../gpx/clean';
import { fill } from '../../../i18n/copy';
import { ui } from '../../../i18n/ui/workspace';
import { number, plural, type Units } from '../../gpx/format';
import { need } from '../../tools/dom';
import type { CleanPreview } from '../protocol';
import type { Overlay, ToolContext, ToolHandle } from '../contract';

const NOTHING = ui.clean.nothing;
const UPDATING = ui.clean.updating;
const FAILED = ui.clean.failed;
const SLOW_MS = 150;
/** More buttons than this make the map hard to use by keyboard; the dots are all still drawn. */
const MAX_PINS = 200;
const DEFAULT_BUDGET = 2000;

const template = () => need<HTMLTemplateElement>(document, 'template[data-gpxw-template="clean"]');

export function mount(ctx: ToolContext): ToolHandle {
  const { file, root } = ctx;
  const track = file.track;
  let units: Units = ctx.units;
  let disposed = false;

  root.replaceChildren(template().content.cloneNode(true));
  const spikes = need<HTMLInputElement>(root, '[data-clean-spikes]');
  const activity = need<HTMLSelectElement>(root, '[data-clean-activity]');
  const stops = need<HTMLInputElement>(root, '[data-clean-stops]');
  const radius = need<HTMLSelectElement>(root, '[data-clean-radius]');
  const duplicates = need<HTMLInputElement>(root, '[data-clean-duplicates]');
  const reduce = need<HTMLInputElement>(root, '[data-clean-reduce]');
  const budget = need<HTMLSelectElement>(root, '[data-clean-budget]');
  const tolerance = need<HTMLElement>(root, '[data-clean-tolerance]');
  const show = need<HTMLInputElement>(root, '[data-clean-show]');
  const summary = need<HTMLElement>(root, '[data-clean-summary]');
  const countOf = (name: string) => need<HTMLElement>(root, `[data-clean-count="${name}"]`);

  radius.replaceChildren(
    ...STOP_RADII.map((r) => {
      const option = document.createElement('option');
      option.value = String(r);
      option.textContent = `${number(r, 0)} m`;
      option.selected = r === DEFAULT_STOP_RADIUS;
      return option;
    }),
  );
  budget.replaceChildren(
    ...POINT_BUDGETS.map((b) => {
      const option = document.createElement('option');
      option.value = String(b);
      option.textContent = number(b, 0);
      option.selected = b === DEFAULT_BUDGET;
      return option;
    }),
  );
  activity.value = file.guessedScale;
  spikes.checked = true;
  duplicates.checked = true;

  let sequence = 0;
  let slow = 0;
  let last: { preview: CleanPreview; settings: CleanSettings } | null = null;

  function settings(): CleanSettings | null {
    return toCleanSettings({
      spikes: spikes.checked,
      activity: activity.value,
      stops: stops.checked,
      stopRadius: Number(radius.value),
      duplicates: duplicates.checked,
      budget: reduce.checked ? Number(budget.value) : null,
    });
  }

  function syncDisabled() {
    activity.disabled = !spikes.checked;
    radius.disabled = !stops.checked;
    budget.disabled = !reduce.checked;
  }

  function fillTable(preview: CleanPreview) {
    const { figures } = preview;
    const rows: [FigureKind, { before: number | null; after: number | null }][] = [
      ['points', figures.points],
      ['distance', figures.distance],
      ['maxSpeed', figures.maxSpeed],
      ['climb', figures.climb],
    ];
    for (const [kind, { before, after }] of rows) {
      const cells = root.querySelectorAll<HTMLElement>(`[data-clean-row="${kind}"] td`);
      const [beforeCell, afterCell] = [cells[0], cells[1]];
      if (!beforeCell || !afterCell) continue;
      beforeCell.textContent = figureText(kind, before, units);
      afterCell.replaceChildren(document.createTextNode(figureText(kind, after, units)));
      afterCell.classList.toggle('gpxw-changed', differs(before, after));
      if (differs(before, after)) {
        const change = document.createElement('small');
        change.textContent = differenceText(kind, before, after, units);
        afterCell.append(change);
      }
    }
  }

  function overlay(preview: CleanPreview): Overlay {
    const lines = cleanedRuns(
      {
        count: track.lon.length,
        lon: track.lon,
        lat: track.lat,
        time: track.time,
        segmentStarts: track.segmentStarts,
      },
      preview.mask,
    );
    const first = preview.mask.indexOf(1);
    const lastKept = preview.mask.lastIndexOf(1);
    const showing = show.checked;
    const spikeList = showing ? preview.spikes : [];
    const described = spikeDescriptions(spikeList.slice(0, MAX_PINS), track, units, file.startOffsetMinutes);
    return {
      lines: lines.map((coords) => ({ coords, style: 'kept' as const })),
      circles: [],
      points: [
        ...spikeList.map((s) => ({
          coord: [track.lon[s.index], track.lat[s.index]] as [number, number],
          kind: 'removed' as const,
        })),
        ...(showing
          ? preview.stops.map((s) => ({
              coord: [track.lon[s.first], track.lat[s.first]] as [number, number],
              kind: 'stop' as const,
            }))
          : []),
      ],
      pins: described.map((d) => ({
        coord: [track.lon[d.index], track.lat[d.index]] as [number, number],
        name: d.name,
        popup: d.popup,
      })),
      markers:
        first >= 0
          ? [
              { coord: [track.lon[first], track.lat[first]], kind: 'start' },
              { coord: [track.lon[lastKept], track.lat[lastKept]], kind: 'finish' },
            ]
          : [],
    };
  }

  function render(preview: CleanPreview, current: CleanSettings) {
    last = { preview, settings: current };
    const words = ruleCounts(preview.counts);
    countOf('spikes').textContent = current.spikes ? words.spikes : '';
    countOf('stops').textContent = current.stops ? words.stops : '';
    countOf('duplicates').textContent = current.duplicates ? words.duplicates : '';
    countOf('reduce').textContent = current.budget !== null ? words.reduce : '';
    tolerance.textContent =
      current.budget !== null && preview.tolerance !== null ? toleranceText(preview.tolerance, units) : '';
    fillTable(preview);
    const removed = preview.counts.removed;
    summary.textContent =
      removed > 0
        ? fill(ui.clean.removes, { removed: number(removed, 0), total: plural(ui.clean.points, track.lon.length) })
        : NOTHING;
    ctx.setApplyEnabled(removed > 0, removed > 0 ? undefined : NOTHING);
    ctx.overlay(overlay(preview));
  }

  async function refresh() {
    const current = settings();
    syncDisabled();
    if (!current || disposed) return;
    const mine = ++sequence;
    window.clearTimeout(slow);
    slow = window.setTimeout(() => {
      if (mine === sequence) summary.textContent = UPDATING;
    }, SLOW_MS);
    let reply;
    try {
      reply = await ctx.request({ type: 'clean', settings: current });
    } catch {
      reply = null;
    }
    if (mine !== sequence || disposed) return;
    window.clearTimeout(slow);
    if (reply?.type !== 'clean') {
      last = null;
      summary.textContent = FAILED;
      ctx.setApplyEnabled(false, FAILED);
      return;
    }
    render(reply.preview, current);
  }

  root.addEventListener('change', () => void refresh());
  ctx.setApplyEnabled(false);
  void refresh();

  return {
    settings: () => last?.settings ?? settings(),
    stepLabel: () => (last ? cleanLabel(last.preview.counts) : ui.clean.cleaned),
    setUnits(next) {
      units = next;
      if (last) render(last.preview, last.settings);
    },
    unmount() {
      disposed = true;
      sequence++;
      window.clearTimeout(slow);
    },
  };
}
