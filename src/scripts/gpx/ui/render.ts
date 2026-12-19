// Fills the panel's static markup from the file: header, stat card, wall-clock rows, summaries, the Map overlay.
// Text from the file only ever goes in with textContent.
import {
  clockTime,
  distanceMeasure,
  heightMeasure,
  joinMeasure,
  kickerLine,
  number,
  speedMeasure,
  visitorOffset,
  wallClock,
  type Units,
} from '../format';
import type { ViewerResult } from '../read';
import { statRows, STAT_LABELS } from '../statTiles';
import { need, type Mode, type State } from './state';

const el = (tag: string, className?: string, text?: string): HTMLElement => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
};

export function renderHeader(
  panel: HTMLElement,
  file: ViewerResult,
  fileName: string,
  steps = 0,
  formatName = 'GPX',
): void {
  need(panel, '[data-gpxv-title]').textContent = file.title || fileName;
  need(panel, '[data-gpxv-kicker]').textContent = kickerLine(file.stats.startMs, steps, undefined, formatName);
}

export function renderStats(panel: HTMLElement, file: ViewerResult, units: Units): void {
  const list = need(panel, '[data-gpxv-stat-list]');
  const tiles: HTMLElement[] = [];
  for (const row of statRows(file.stats, units)) {
    for (const cell of row) {
      if (cell === null) {
        const filler = el('div', 'gpxv-tile gpxv-tile-filler');
        filler.setAttribute('aria-hidden', 'true');
        tiles.push(filler);
        continue;
      }
      const tile = el('div', 'gpxv-tile');
      const dd = el('dd');
      tile.append(el('dt', undefined, STAT_LABELS[cell.key]), dd);
      switch (cell.kind) {
        case 'text':
          dd.textContent = cell.value;
          break;
        case 'measurement':
          dd.append(cell.value, el('span', 'gpxv-unit', cell.unit));
          break;
        case 'none':
          dd.textContent = '—';
          break;
        case 'timeless':
          dd.append('—', el('span', 'gpxv-tile-note', 'No time data'));
          break;
      }
      tiles.push(tile);
    }
  }
  list.replaceChildren(...tiles);
}

/** Started, Finished and Points in the sunken well. Started and Finished need times. */
export function renderWell(panel: HTMLElement, file: ViewerResult): void {
  const well = need<HTMLElement>(panel, '[data-gpxv-well]');
  const list = need(panel, '[data-gpxv-well-list]');
  const s = file.stats;
  const rows: [string, string][] = [];
  if (s.hasTime && s.startMs !== null && s.endMs !== null) {
    rows.push(['Started', wallClock(s.startMs, file.startOffsetMinutes, visitorOffset(s.startMs))]);
    rows.push(['Finished', wallClock(s.endMs, file.endOffsetMinutes, visitorOffset(s.endMs))]);
  }
  rows.push(['Points', number(s.pointCount, 0)]);
  list.replaceChildren(
    ...rows.map(([label, value]) => {
      const row = el('div', 'gpxv-well-row');
      row.append(el('dt', undefined, label), el('dd', undefined, value));
      return row;
    }),
  );
  well.hidden = false;
}

/** What the file's lines are called in a sentence. */
function lineWords(file: ViewerResult): string {
  return file.lines.length === 1 ? file.lines[0].name : `${file.lines.length} tracks and routes`;
}

/** The label of the map region. */
export function mapLabel(file: ViewerResult, units: Units): string {
  if (file.lines.length === 0) return `Map of ${file.waypoints.length} waypoints`;
  return `Map of ${lineWords(file)}, ${joinMeasure(distanceMeasure(file.stats.distanceMeters, units))} in all`;
}

/** The polite announcement when a file opens. */
export function openedMessage(file: ViewerResult, fileName: string, units: Units): string {
  const parts = [`Opened ${file.title || fileName}`];
  if (file.lines.length > 0) parts.push(joinMeasure(distanceMeasure(file.stats.distanceMeters, units)));
  if (file.stats.hasElevation)
    parts.push(`climbs ${joinMeasure(heightMeasure(file.stats.elevationGainMeters, units))}`);
  return `${parts[0]}: ${parts.slice(1).join(', ')}.`.replace(': .', '.');
}

/** The visually hidden one-line summary under each chart. */
export function chartSummary(kind: 'speed' | 'elevation', file: ViewerResult, units: Units): string {
  const s = file.stats;
  if (kind === 'elevation') {
    return `Climbs ${joinMeasure(heightMeasure(s.elevationGainMeters, units))}, highest point ${joinMeasure(heightMeasure(s.highestMeters ?? 0, units))}`;
  }
  return `Average speed ${joinMeasure(speedMeasure(s.averageSpeedMetersPerSecond, units))}, top speed ${joinMeasure(speedMeasure(s.maxSpeedMetersPerSecond, units))}`;
}

/** The clock time of a chart sample for the callout, or null without times. */
export function sampleClock(timeMs: number, file: ViewerResult): string | null {
  return Number.isFinite(timeMs) ? clockTime(timeMs, file.startOffsetMinutes) : null;
}

/** Enables or disables the overlay options, shows the legend for the mode and the speed scale. */
export function renderColoring(panel: HTMLElement, state: State): void {
  const file = state.file;
  if (!file) return;
  const hasTimes = file.speedChart !== null || file.lines.some((l) => l.vertices.speed.some((v) => Number.isFinite(v)));
  const hasElevation = file.elevationRange !== null;
  const radios = new Map<string, HTMLInputElement>();
  for (const input of panel.querySelectorAll<HTMLInputElement>('input[name="gpxv-overlay"]'))
    radios.set(input.value, input);
  const disable = (value: Mode, disabled: boolean, hintId: string) => {
    const input = radios.get(value);
    if (input) input.disabled = disabled;
    need<HTMLElement>(panel, `#${hintId}`).hidden = !disabled;
  };
  disable('speed', !hasTimes, 'gpxv-hint-speed');
  disable('elevation', !hasElevation, 'gpxv-hint-elevation');
  for (const [value, input] of radios) input.checked = value === state.mode;
  for (const legend of panel.querySelectorAll<HTMLElement>('[data-gpxv-legend]')) {
    legend.hidden = legend.dataset.gpxvLegend !== state.mode;
  }
  need<HTMLElement>(panel, '[data-gpxv-scale]').hidden = state.mode !== 'speed';
  need<HTMLSelectElement>(panel, '[data-gpxv-scale-select]').value = state.scale;
}

export function renderUnits(panel: HTMLElement, units: Units): void {
  for (const input of panel.querySelectorAll<HTMLInputElement>('input[name="gpxv-units"]'))
    input.checked = input.value === units;
}
