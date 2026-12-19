// The Trim mode: sliders over the track's points, privacy zones, what else to remove, and a live preview on the map.
// Loaded the first time the Trim tab opens. The maths is in gpx/trim.ts; this wires it to the controls.
import type { Units } from '../../gpx/format';
import type { LatLon } from '../../gpx/geo';
import {
  clampRange,
  keepMask,
  offsetCentre,
  sliderText,
  summaryLine,
  trimLabel,
  trimRuns,
  trimStatus,
  trimSummary,
  zoneOffset,
  zoneOptions,
  type TrimRequest,
  type TrimSummary,
  type Zone,
} from '../../gpx/trim';
import { need } from '../../tools/dom';
import type { Overlay, ToolContext, ToolHandle } from '../contract';

const UNCHANGED = 'Move a slider, turn on a zone or remove something to trim.';
const NOTHING_LEFT = 'Nothing left to keep. Move the sliders or make the zones smaller.';
const PAGE_FRACTION = 0.05;

function template(): HTMLTemplateElement {
  return need<HTMLTemplateElement>(document, 'template[data-gpxw-template="trim"]');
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
  };
  let units: Units = ctx.units;

  root.replaceChildren(template().content.cloneNode(true));
  const from = need<HTMLInputElement>(root, '[data-trim-from]');
  const to = need<HTMLInputElement>(root, '[data-trim-to]');
  const fromText = need<HTMLElement>(root, '[data-trim-from-text]');
  const toText = need<HTMLElement>(root, '[data-trim-to-text]');
  const startZone = need<HTMLSelectElement>(root, '[data-trim-start-zone]');
  const endZone = need<HTMLSelectElement>(root, '[data-trim-end-zone]');
  const times = need<HTMLInputElement>(root, '[data-trim-times]');
  const sensor = need<HTMLInputElement>(root, '[data-trim-sensor]');
  const summaryEl = need<HTMLElement>(root, '[data-trim-summary]');

  // Each zone's offset is drawn once per entry, so the gap never points at its centre and never jumps while editing.
  const offsets = [zoneOffset(ctx.random), zoneOffset(ctx.random)] as const;

  let fromIndex = 0;
  let toIndex = Math.max(0, count - 1);
  let frame = 0;
  let last: { summary: TrimSummary; request: TrimRequest } | null = null;

  from.max = String(Math.max(0, count - 1));
  to.max = from.max;

  function fillZones() {
    for (const select of [startZone, endZone]) {
      const index = select.selectedIndex < 0 ? 0 : select.selectedIndex;
      select.replaceChildren(
        ...zoneOptions(units).map((o, i) => {
          const option = document.createElement('option');
          option.value = String(i);
          option.textContent = o.label;
          return option;
        }),
      );
      select.selectedIndex = Math.min(index, select.options.length - 1);
    }
  }
  const radius = (select: HTMLSelectElement) => zoneOptions(units)[select.selectedIndex]?.meters ?? 0;

  function zones(): { start: Zone | null; end: Zone | null } {
    const at = (i: number): LatLon => ({ lat: points.lat[i], lon: points.lon[i] });
    const zone = (r: number, base: number, offset: (typeof offsets)[number]): Zone | null =>
      r > 0 ? { centre: offsetCentre(at(base), r, offset), radiusMeters: r } : null;
    return { start: zone(radius(startZone), fromIndex, offsets[0]), end: zone(radius(endZone), toIndex, offsets[1]) };
  }

  function overlay(mask: Uint8Array, z: ReturnType<typeof zones>): Overlay {
    const runs = trimRuns(points, mask);
    const firstKept = mask.indexOf(1);
    const lastKept = mask.lastIndexOf(1);
    return {
      lines: [
        ...runs.removed.map((coords) => ({ coords, style: 'removed' as const })),
        ...runs.kept.map((coords) => ({ coords, style: 'kept' as const })),
      ],
      circles: [z.start, z.end].flatMap((zone) =>
        zone
          ? [
              {
                centre: [zone.centre.lon, zone.centre.lat] as [number, number],
                radiusMeters: zone.radiusMeters,
                kind: 'zone' as const,
              },
            ]
          : [],
      ),
      points: [],
      markers:
        firstKept >= 0
          ? [
              { coord: [points.lon[firstKept], points.lat[firstKept]], kind: 'start' },
              { coord: [points.lon[lastKept], points.lat[lastKept]], kind: 'finish' },
            ]
          : [],
    };
  }

  function update() {
    frame = 0;
    const z = zones();
    const mask = keepMask({ points, from: fromIndex, to: toIndex, startZone: z.start, endZone: z.end });
    const summary = trimSummary(points, mask);
    const request: TrimRequest = {
      from: fromIndex,
      to: toIndex,
      startZone: z.start,
      endZone: z.end,
      removeTimes: times.checked,
      removeSensorData: sensor.checked,
    };
    last = { summary, request };
    const status = trimStatus(
      summary,
      {
        from: fromIndex,
        to: toIndex,
        startRadius: z.start?.radiusMeters ?? 0,
        endRadius: z.end?.radiusMeters ?? 0,
        removeTimes: request.removeTimes,
        removeSensorData: request.removeSensorData,
      },
      count,
    );
    summaryEl.textContent = status === 'nothing-left' ? NOTHING_LEFT : summaryLine(summary, units);
    ctx.setApplyEnabled(status === 'ok', status === 'unchanged' ? UNCHANGED : undefined);
    ctx.overlay(overlay(mask, z));
  }
  const schedule = () => {
    if (frame === 0) frame = window.requestAnimationFrame(update);
  };

  function writeSliders() {
    from.value = String(fromIndex);
    to.value = String(toIndex);
    const a = sliderText(points, fromIndex, units, file.startOffsetMinutes);
    const b = sliderText(points, toIndex, units, file.startOffsetMinutes);
    from.setAttribute('aria-valuetext', a);
    to.setAttribute('aria-valuetext', b);
    fromText.textContent = a;
    toText.textContent = b;
  }

  function moved(which: 'from' | 'to') {
    [fromIndex, toIndex] = clampRange(Number(from.value), Number(to.value), which, count);
    writeSliders();
    schedule();
  }
  from.addEventListener('input', () => moved('from'));
  to.addEventListener('input', () => moved('to'));
  for (const [slider, which] of [
    [from, 'from'],
    [to, 'to'],
  ] as const) {
    // Page Up and Down move 5 percent of the points; the browser's own step is not that.
    slider.addEventListener('keydown', (e) => {
      if (e.key !== 'PageUp' && e.key !== 'PageDown') return;
      e.preventDefault();
      const step = Math.max(1, Math.round(count * PAGE_FRACTION));
      slider.value = String(Number(slider.value) + (e.key === 'PageUp' ? step : -step));
      moved(which);
    });
  }
  for (const control of [startZone, endZone, times, sensor]) control.addEventListener('change', schedule);

  fillZones();
  writeSliders();
  update();

  return {
    settings: () => last?.request ?? null,
    stepLabel() {
      const l = last;
      if (!l) return 'Trimmed';
      return trimLabel(
        {
          removedPoints: l.summary.removedPoints,
          removedMeters: l.summary.removedMeters,
          removeTimes: l.request.removeTimes,
          removeSensorData: l.request.removeSensorData,
        },
        units,
      );
    },
    setUnits(next) {
      units = next;
      fillZones();
      writeSliders();
      schedule();
    },
    unmount() {
      window.cancelAnimationFrame(frame);
      frame = 0;
    },
  };
}
