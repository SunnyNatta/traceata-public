// The Speed and Elevation charts: hand-drawn SVG, one shared distance axis, one shared scrub.
import { fill } from '../../../i18n/copy';
import { ui } from '../../../i18n/ui/workspace';
import { distanceTicks, elevationAxis, speedAxis, type AxisScale } from '../axis';
import { placeCallout } from '../calloutPlacement';
import {
  distanceAxisUnit,
  distanceMeasure,
  heightIn,
  heightUnit,
  joinMeasure,
  number,
  speedIn,
  speedUnit,
} from '../format';
import type { ChartSeries } from '../read';
import { band } from '../speedBands';
import { speedRuns } from '../speedRuns';
import { chartSummary, sampleClock } from './render';
import { need, type Scrub, type State, type Store } from './state';

const SVG = 'http://www.w3.org/2000/svg';
const PLOT_H = 140;
const TOP = 18;
const BOTTOM = 26;
const LABEL_W = 48;
const HEIGHT = TOP + PLOT_H + BOTTOM;
const PLATE = 12;
const PRESS_MS = 150;

type Kind = 'speed' | 'elevation';

const svgEl = (tag: string, attrs: Record<string, string | number> = {}): SVGElement => {
  const node = document.createElementNS(SVG, tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
  return node;
};

/** Index of the sample whose distance is nearest `d`. */
export function nearestIndex(distance: ArrayLike<number>, d: number): number {
  let lo = 0;
  let hi = distance.length - 1;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (distance[mid] < d) lo = mid;
    else hi = mid;
  }
  return d - distance[lo] < distance[hi] - d ? lo : hi;
}

type Chart = {
  kind: Kind;
  figure: HTMLElement;
  svg: SVGSVGElement;
  callout: HTMLElement;
  series: ChartSeries | null;
  /** Filled while drawn. */
  plotW: number;
  x: (meters: number) => number;
  y: (value: number) => number;
  scrub: SVGGElement | null;
};

export type Charts = {
  /** Draws both charts for the file, units and speed scale in the store. */
  draw(): void;
  /** Moves the cursor, dots and callouts to the scrub (or hides them). */
  showScrub(scrub: Scrub | null): void;
};

export function createCharts(root: HTMLElement, store: Store): Charts {
  const section = need<HTMLElement>(root, '[data-gpxv-charts]');
  const charts: Chart[] = (['speed', 'elevation'] as const).map((kind) => {
    const figure = need<HTMLElement>(section, `[data-gpxv-chart="${kind}"]`);
    return {
      kind,
      figure,
      svg: need<SVGSVGElement>(figure, '.gpxv-plot'),
      callout: need<HTMLElement>(figure, '.gpxv-callout'),
      series: null,
      plotW: 0,
      x: () => 0,
      y: () => 0,
      scrub: null,
    };
  });
  const byKind = (kind: Kind) => charts.find((c) => c.kind === kind) ?? charts[0];

  const setScrub = (scrub: Scrub | null) => store.set({ scrub });

  function valueText(chart: Chart, value: number, state: State): string {
    return chart.kind === 'elevation'
      ? `${number(heightIn(value, state.units), 0)} ${heightUnit(state.units)}`
      : `${number(speedIn(value, state.units), 1)} ${speedUnit(state.units)}`;
  }

  function lineColorAt(chart: Chart, value: number, state: State): string {
    return chart.kind === 'elevation'
      ? 'var(--elev-high)'
      : `var(--speed-${band(state.scale, speedIn(value, 'metric'))})`;
  }

  function drawChart(chart: Chart, state: State, total: number) {
    const { svg, series } = chart;
    chart.series = series;
    svg.replaceChildren();
    chart.scrub = null;
    const width = Math.floor(svg.parentElement?.clientWidth ? svg.parentElement.clientWidth - PLATE * 2 : 0);
    if (!series || width < LABEL_W + 40) return;
    const plotW = width - LABEL_W;
    chart.plotW = plotW;
    svg.setAttribute('viewBox', `0 0 ${width} ${HEIGHT}`);
    svg.setAttribute('width', String(width));
    svg.setAttribute('height', String(HEIGHT));
    const unit = distanceAxisUnit(state.units);
    const totalUnits = total / unit.meters;
    chart.x = (meters) => (total > 0 ? (meters / total) * plotW : 0);

    const values = Array.from(series.value, (v) => (Number.isFinite(v) ? v : 0));
    let axis: AxisScale;
    let toDisplay: (v: number) => number;
    if (chart.kind === 'elevation') {
      toDisplay = (v) => heightIn(v, state.units);
      const shown = values.map(toDisplay);
      axis = elevationAxis(Math.min(...shown), Math.max(...shown));
    } else {
      toDisplay = (v) => speedIn(v, state.units);
      axis = speedAxis(Math.max(...values.map(toDisplay)));
    }
    const [d0, d1] = axis.domain;
    const span = d1 - d0 || 1;
    chart.y = (v) => TOP + PLOT_H * (1 - (toDisplay(v) - d0) / span);
    const yAt = (display: number) => TOP + PLOT_H * (1 - (display - d0) / span);

    const children: SVGElement[] = [];
    const defs = svgEl('defs');
    const gradId = `gpxv-grad-${chart.kind}`;
    if (chart.kind === 'elevation') {
      const g = svgEl('linearGradient', { id: gradId, x1: 0, y1: 1, x2: 0, y2: 0 });
      g.append(
        svgEl('stop', { offset: 0, style: 'stop-color:var(--elev-low);stop-opacity:.05' }),
        svgEl('stop', { offset: 1, style: 'stop-color:var(--elev-high);stop-opacity:.45' }),
      );
      defs.append(g);
      children.push(defs);
    }

    for (const t of axis.ticks) {
      const y = yAt(t);
      if (y < TOP - 0.5 || y > TOP + PLOT_H + 0.5) continue;
      children.push(svgEl('line', { class: 'gpxv-grid', x1: 0, x2: plotW, y1: y, y2: y }));
      const label = svgEl('text', { x: plotW + 8, y: y + 4 });
      label.textContent = number(t, 0, undefined);
      children.push(label);
    }
    const yUnit = svgEl('text', { x: width, y: 11, 'text-anchor': 'end' });
    yUnit.textContent = chart.kind === 'elevation' ? heightUnit(state.units) : speedUnit(state.units);
    children.push(yUnit);

    distanceTicks(totalUnits).forEach((t, i, all) => {
      const x = (t / (totalUnits || 1)) * plotW;
      const label = svgEl('text', {
        x,
        y: TOP + PLOT_H + 17,
        'text-anchor': i === 0 ? 'start' : i === all.length - 1 && x > plotW - 14 ? 'end' : 'middle',
      });
      label.textContent = number(t, t % 1 ? 1 : 0);
      children.push(label);
    });
    const xUnit = svgEl('text', { x: width, y: TOP + PLOT_H + 17, 'text-anchor': 'end' });
    xUnit.textContent = unit.unit;
    children.push(xUnit);

    const points = Array.from(
      series.distance,
      // `values` has no NaN: a point with no speed (the lone point of a segment) draws at zero, not as NaN in the path.
      (d, i) => `${chart.x(d).toFixed(1)},${chart.y(values[i] ?? 0).toFixed(1)}`,
    );
    if (chart.kind === 'elevation') {
      const line = `M${points.join('L')}`;
      children.push(
        svgEl('path', {
          d: `${line}L${plotW},${TOP + PLOT_H}L0,${TOP + PLOT_H}Z`,
          fill: `url(#${gradId})`,
          stroke: 'none',
        }),
        svgEl('path', { class: 'gpxv-elev-line', d: line }),
      );
      let peak = 0;
      values.forEach((v, i) => {
        if (v > values[peak]) peak = i;
      });
      children.push(
        svgEl('circle', { class: 'gpxv-peak', cx: chart.x(series.distance[peak]), cy: chart.y(values[peak]), r: 4 }),
      );
    } else {
      const bands = values.map((v) => band(state.scale, speedIn(v, 'metric')));
      for (const run of speedRuns(bands)) {
        const d = `M${points.slice(run.from, run.to + 1).join('L')}`;
        children.push(svgEl('path', { class: 'gpxv-speed-line', d, style: `stroke:var(--speed-${run.band})` }));
      }
    }
    const scrub = svgEl('g', { class: 'gpxv-scrub', visibility: 'hidden' }) as SVGGElement;
    scrub.append(
      svgEl('line', { class: 'gpxv-cursor', y1: TOP, y2: TOP + PLOT_H }),
      svgEl('circle', { class: 'gpxv-sel', r: 5 }),
    );
    children.push(scrub);
    chart.scrub = scrub;
    svg.append(...children);
    svg.setAttribute('aria-valuemax', String(Math.max(0, series.distance.length - 1)));
  }

  function draw() {
    const state = store.get();
    const file = state.file;
    if (!file) return;
    const total = file.stats.distanceMeters;
    charts[0].series = file.speedChart;
    charts[1].series = file.elevationChart;
    section.hidden = !file.speedChart && !file.elevationChart;
    for (const chart of charts) {
      chart.figure.hidden = !chart.series;
      need(chart.figure, '[data-gpxv-chart-summary]').textContent = chart.series
        ? chartSummary(chart.kind, file, state.units)
        : '';
      drawChart(chart, state, total);
    }
    showScrub(state.scrub);
  }

  function showScrub(scrub: Scrub | null) {
    const state = store.get();
    const file = state.file;
    const source = scrub ? byKind(scrub.source).series : null;
    const at = scrub && source ? Math.min(Math.max(scrub.index, 0), source.distance.length - 1) : -1;
    const distance = at >= 0 && source ? source.distance[at] : 0;
    for (const chart of charts) {
      const { series, scrub: group } = chart;
      if (!group || !series || !file || at < 0 || chart.plotW === 0) {
        group?.setAttribute('visibility', 'hidden');
        chart.callout.hidden = true;
        continue;
      }
      const i = scrub?.source === chart.kind ? at : nearestIndex(series.distance, distance);
      const x = chart.x(series.distance[i]);
      const value = series.value[i] ?? 0;
      const y = chart.y(value);
      const cursor = group.querySelector('.gpxv-cursor');
      const dot = group.querySelector<SVGElement>('.gpxv-sel');
      cursor?.setAttribute('x1', String(x));
      cursor?.setAttribute('x2', String(x));
      dot?.setAttribute('cx', String(x));
      dot?.setAttribute('cy', String(y));
      dot?.setAttribute('style', `fill:${lineColorAt(chart, value, state)}`);
      group.setAttribute('visibility', 'visible');

      const clock = sampleClock(series.time[i], file);
      const from = joinMeasure(distanceMeasure(series.distance[i], state.units));
      const text = valueText(chart, value, state);
      need(chart.callout, '.gpxv-callout-value').textContent = text;
      need(chart.callout, '.gpxv-callout-sub').textContent = clock
        ? fill(ui.charts.atTime, { distance: from, time: clock })
        : fill(ui.charts.at, { distance: from });
      chart.callout.hidden = false;
      const size = { width: chart.callout.offsetWidth, height: chart.callout.offsetHeight };
      const width = chart.plotW + LABEL_W;
      const placed = placeCallout(
        { x: x + PLATE, y: y + PLATE },
        size,
        { x: PLATE, y: PLATE + TOP, width: chart.plotW, height: PLOT_H },
        { x: PLATE, y: PLATE, width, height: HEIGHT },
      );
      chart.callout.style.insetInlineStart = `${placed.x}px`;
      chart.callout.style.insetBlockStart = `${placed.y}px`;
      if (placed.below) chart.callout.dataset.below = '';
      else delete chart.callout.dataset.below;
      need<HTMLElement>(chart.callout, '.gpxv-callout-tail').style.insetInlineStart = `${placed.tailX}px`;
      chart.svg.setAttribute('aria-valuenow', String(i));
      chart.svg.setAttribute('aria-valuetext', fill(ui.charts.valueText, { distance: from, value: text }));
    }
  }

  // ---- Pointer and keyboard scrubbing ----------------------------------------------------------

  function indexAt(chart: Chart, clientX: number): number {
    const series = chart.series;
    if (!series || chart.plotW === 0) return -1;
    const rect = chart.svg.getBoundingClientRect();
    const total = series.distance[series.distance.length - 1] || 1;
    const d = Math.min(1, Math.max(0, (clientX - rect.left) / chart.plotW)) * total;
    return nearestIndex(series.distance, d);
  }

  for (const chart of charts) {
    const { svg } = chart;
    let press: { x: number; y: number; timer: number; active: boolean } | null = null;
    const scrubTo = (clientX: number) => {
      const index = indexAt(chart, clientX);
      if (index >= 0) setScrub({ source: chart.kind, index });
    };
    svg.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse') {
        scrubTo(e.clientX);
        return;
      }
      const start = { x: e.clientX, y: e.clientY, active: false, timer: 0 };
      start.timer = window.setTimeout(() => {
        start.active = true;
        scrubTo(start.x);
      }, PRESS_MS);
      press = start;
    });
    svg.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'mouse') {
        scrubTo(e.clientX);
        return;
      }
      if (!press) return;
      if (
        !press.active &&
        Math.abs(e.clientX - press.x) > 6 &&
        Math.abs(e.clientX - press.x) > Math.abs(e.clientY - press.y)
      ) {
        window.clearTimeout(press.timer);
        press.active = true;
      }
      if (press.active) scrubTo(e.clientX);
    });
    const end = () => {
      if (press) window.clearTimeout(press.timer);
      press = null;
    };
    svg.addEventListener('pointerup', end);
    svg.addEventListener('pointercancel', end);
    svg.addEventListener('pointerleave', (e) => {
      if (e.pointerType === 'mouse') setScrub(null);
    });
    svg.addEventListener('blur', () => setScrub(null));
    svg.addEventListener('keydown', (e) => {
      const series = chart.series;
      if (!series) return;
      const last = series.distance.length - 1;
      const big = e.shiftKey || e.key === 'PageUp' || e.key === 'PageDown';
      const step = Math.max(1, Math.round(last * (big ? 0.1 : 0.01)));
      const now = store.get().scrub?.source === chart.kind ? (store.get().scrub?.index ?? 0) : 0;
      let next = now;
      if (e.key === 'ArrowRight' || e.key === 'ArrowUp' || e.key === 'PageUp') next += step;
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown' || e.key === 'PageDown') next -= step;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = last;
      else if (e.key === 'Escape') {
        setScrub(null);
        return;
      } else return;
      e.preventDefault();
      setScrub({ source: chart.kind, index: Math.min(last, Math.max(0, next)) });
    });
  }

  // A tap outside the charts clears the selection.
  document.addEventListener('pointerdown', (e) => {
    if (store.get().scrub && e.target instanceof Node && !section.contains(e.target)) setScrub(null);
  });

  new ResizeObserver(() => {
    if (!section.hidden) draw();
  }).observe(section);

  return { draw, showScrub };
}
