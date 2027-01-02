// The Tracks and routes list and the Waypoints list: app-style rows that frame a line or fly to a waypoint.
import { fill } from '../../../i18n/copy';
import { ui } from '../../../i18n/ui/workspace';
import { ui as gpxUi } from '../../../i18n/ui/gpx';
import { distanceMeasure, heightMeasure, joinMeasure, number, plural, type Units } from '../format';
import type { ViewerResult } from '../read';
import { lineColor, type Palette } from './palette';
import { need } from './state';

const STEP = 200;
const SVG = 'http://www.w3.org/2000/svg';

function pinGlyph(): SVGElement {
  const svg = document.createElementNS(SVG, 'svg');
  svg.setAttribute('viewBox', '0 0 16 16');
  svg.setAttribute('width', '18');
  svg.setAttribute('height', '18');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('class', 'gpxv-pin');
  const path = document.createElementNS(SVG, 'path');
  path.setAttribute(
    'd',
    'M8 14s-4.5-4.2-4.5-7.5a4.5 4.5 0 0 1 9 0C12.5 9.8 8 14 8 14Zm0-5.6a1.6 1.6 0 1 0 0-3.2 1.6 1.6 0 0 0 0 3.2Z',
  );
  path.setAttribute('fill', 'currentColor');
  svg.append(path);
  return svg;
}

const span = (className: string, text: string) => {
  const s = document.createElement('span');
  s.className = className;
  s.textContent = text;
  return s;
};

type Hooks = { onLine(index: number): void; onWaypoint(index: number): void };

export type Lists = {
  render(file: ViewerResult, units: Units, palette: Palette): void;
};

export function createLists(panel: HTMLElement, hooks: Hooks): Lists {
  const linesSec = need<HTMLElement>(panel, '[data-gpxv-sec="lines"]');
  const wptsSec = need<HTMLElement>(panel, '[data-gpxv-sec="waypoints"]');
  const showAll = need<HTMLButtonElement>(wptsSec, '[data-gpxv-show-all]');
  const wptRows = need<HTMLElement>(wptsSec, '[data-gpxv-rows]');
  let shown = STEP;
  let last: { file: ViewerResult; units: Units } | null = null;

  function renderWaypoints(file: ViewerResult, units: Units) {
    const total = file.waypoints.length;
    const rows = file.waypoints.slice(0, shown).map((w, i) => {
      const li = document.createElement('li');
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'gpxv-row';
      const main = document.createElement('span');
      main.className = 'gpxv-row-main';
      main.append(span('gpxv-row-name', w.name || fill(gpxUi.names.waypoint, { n: i + 1 })));
      button.append(pinGlyph(), main);
      if (w.ele !== null) button.append(span('gpxv-row-value', joinMeasure(heightMeasure(w.ele, units))));
      button.addEventListener('click', () => hooks.onWaypoint(i));
      li.append(button);
      return li;
    });
    wptRows.replaceChildren(...rows);
    const remaining = total - rows.length;
    showAll.hidden = remaining <= 0;
    showAll.textContent = shown === STEP ? plural(ui.panel.showAll, total) : plural(ui.panel.showMore, remaining);
  }

  showAll.addEventListener('click', () => {
    if (!last) return;
    shown += STEP;
    renderWaypoints(last.file, last.units);
  });

  return {
    render(file, units, palette) {
      if (last?.file !== file) shown = STEP;
      last = { file, units };
      linesSec.hidden = file.lines.length === 0;
      need(linesSec, '[data-gpxv-sec-title]').textContent =
        file.lines.length > 1 ? plural(ui.panel.linesCount, file.lines.length) : ui.panel.linesTitle;
      need(linesSec, '[data-gpxv-rows]').replaceChildren(
        ...file.lines.map((line, i) => {
          const li = document.createElement('li');
          const button = document.createElement('button');
          button.type = 'button';
          button.className = 'gpxv-row';
          const color = lineColor(i, file.lines.length, palette);
          const swatch = document.createElement('span');
          swatch.className = 'gpxv-swatch';
          swatch.setAttribute('aria-hidden', 'true');
          if (line.kind === 'route') {
            swatch.dataset.dashed = '';
            swatch.style.setProperty('--gpxv-swatch', color);
          } else swatch.style.background = color;
          const main = document.createElement('span');
          main.className = 'gpxv-row-main';
          main.append(span('gpxv-row-name', line.name));
          if (line.kind === 'route') main.append(span('gpxv-row-sub', ui.panel.plannedRoute));
          button.append(swatch, main, span('gpxv-row-value', joinMeasure(distanceMeasure(line.distanceMeters, units))));
          button.addEventListener('click', () => hooks.onLine(i));
          li.append(button);
          return li;
        }),
      );
      wptsSec.hidden = file.waypoints.length === 0;
      need(wptsSec, '[data-gpxv-sec-title]').textContent = fill(ui.panel.waypointsTitle, {
        count: number(file.waypoints.length, 0),
      });
      renderWaypoints(file, units);
    },
  };
}
