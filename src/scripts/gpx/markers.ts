// Start and finish markers and the trail-mark glyph (TrackRouteMarkers and TrailMarkGeometry in the app).
import { haversineMeters } from './stats';

/** A start and finish this close (or closer) show the flag only. */
export const MERGE_METERS = 10;

export type LonLat = readonly [lon: number, lat: number];
export type Pins = { start: LonLat | null; finish: LonLat | null };

/** The first point is the start, the last the finish. One point is a start only; a loop within 10 m is a finish only. */
export function pins(points: readonly LonLat[]): Pins {
  const first = points[0];
  if (!first) return { start: null, finish: null };
  const last = points[points.length - 1];
  if (points.length < 2) return { start: first, finish: null };
  const apart = haversineMeters({ lon: first[0], lat: first[1] }, { lon: last[0], lat: last[1] }) > MERGE_METERS;
  return { start: apart ? first : null, finish: last };
}

// ---- Geometry in the 1024-point icon square, divided by 1024 (TrailMarkGeometry) ------------------

const CANVAS = 1024;
const SHIFT_X = -26;
const trailPoint = (x: number, y: number): Point => ({ x: (x + SHIFT_X) / CANVAS, y: y / CANVAS });

type Point = { x: number; y: number };

const START = trailPoint(512, 838);
const JUNCTION = trailPoint(512, 340);
const STEM_C1 = trailPoint(512, 700);
const STEM_C2 = trailPoint(540, 520);
const RIDGE_LEFT = trailPoint(205, 372);
const RIDGE_RIGHT = trailPoint(790, 372);
const RIDGE_CONTROL = trailPoint(498, 308);
const FINISH = trailPoint(772, 368);

export const POLE_WIDTH = 16 / CANVAS;
export const POLE_HEIGHT = 210 / CANVAS;
export const TRAIL_WIDTH = 80 / CANVAS;
export const TRAIL_EDGE_WIDTH = 96 / CANVAS;
export const RING_OUTER_RADIUS = 60 / CANVAS;
export const RING_INNER_RADIUS = 28 / CANVAS;

const lerp = (a: Point, b: Point, t: number): Point => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
const quadPoint = (a: Point, c: Point, b: Point, t: number): Point => {
  const u = 1 - t;
  return { x: u * u * a.x + 2 * u * t * c.x + t * t * b.x, y: u * u * a.y + 2 * u * t * c.y + t * t * b.y };
};

/** The ridge curve parameter where it crosses the junction's x. */
function ridgeJunctionParameter(): number {
  let low = 0;
  let high = 1;
  for (let i = 0; i < 40; i++) {
    const mid = (low + high) / 2;
    if (quadPoint(RIDGE_LEFT, RIDGE_CONTROL, RIDGE_RIGHT, mid).x < JUNCTION.x) low = mid;
    else high = mid;
  }
  return (low + high) / 2;
}

const n = (v: number) => String(Math.round(v * 100) / 100);

/** Path data for a square of `side` px with its top-left corner at `origin`. */
function scaler(side: number, origin: Point) {
  const pt = (p: Point) => `${n(origin.x + p.x * side)} ${n(origin.y + p.y * side)}`;
  return pt;
}

export type TrailMarkPaths = { stem: string; leftArm: string; rightArm: string };

/** The trail: the climb from the start up to the junction, and the ridge split into two arms. */
export function trailMarkPaths(side: number, origin: Point = { x: 0, y: 0 }): TrailMarkPaths {
  const pt = scaler(side, origin);
  const t = ridgeJunctionParameter();
  const ac = lerp(RIDGE_LEFT, RIDGE_CONTROL, t);
  const cb = lerp(RIDGE_CONTROL, RIDGE_RIGHT, t);
  const mid = lerp(ac, cb, t);
  return {
    stem: `M${pt(START)}C${pt(STEM_C1)} ${pt(STEM_C2)} ${pt(JUNCTION)}`,
    leftArm: `M${pt(mid)}Q${pt(ac)} ${pt(RIDGE_LEFT)}`,
    rightArm: `M${pt(mid)}Q${pt(cb)} ${pt(RIDGE_RIGHT)}`,
  };
}

export type RingGeometry = { cx: number; cy: number; outer: number; inner: number };

/** The start ring of the trail mark in a square of `side` px. */
export function trailMarkRing(side: number, origin: Point = { x: 0, y: 0 }): RingGeometry {
  return {
    cx: origin.x + START.x * side,
    cy: origin.y + START.y * side,
    outer: RING_OUTER_RADIUS * side,
    inner: RING_INNER_RADIUS * side,
  };
}

export type FlagGeometry = {
  pole: { x: number; y: number; width: number; height: number };
  cloth: string;
};

/** The finish flag in a square of `side` px with its top-left corner at `origin`; `wave` swings the free edge. */
export function flagGeometry(side: number, origin: Point = { x: 0, y: 0 }, wave = 0): FlagGeometry {
  const base = { x: origin.x + FINISH.x * side, y: origin.y + FINISH.y * side };
  const width = POLE_WIDTH * side;
  const height = POLE_HEIGHT * side;
  const poleX = FINISH.x - 8 / CANVAS;
  const top = FINISH.y - POLE_HEIGHT;
  const inner = poleX + 16 / CANVAS;
  const outer = poleX + 170 / CANVAS;
  const swing = wave * (18 / CANVAS);
  const p = (x: number, y: number) => `${n(origin.x + x * side)} ${n(origin.y + y * side)}`;
  const cloth =
    `M${p(inner, top)}` +
    `C${p(poleX + 66 / CANVAS, top - 26 / CANVAS - swing)} ${p(poleX + 114 / CANVAS, top + 34 / CANVAS + swing)} ${p(outer, top + 10 / CANVAS + swing)}` +
    `L${p(outer, top + 102 / CANVAS + swing)}` +
    `C${p(poleX + 114 / CANVAS, top + 126 / CANVAS + swing)} ${p(poleX + 66 / CANVAS, top + 68 / CANVAS - swing)} ${p(inner, top + 92 / CANVAS)}Z`;
  return { pole: { x: base.x - width / 2, y: base.y - height, width, height }, cloth };
}

/** The finish marker: the icon's flag scaled so the pole is `poleHeight` px tall, its foot at (0, 0), y down. */
export function finishMarker(poleHeight = 30): FlagGeometry & { side: number } {
  const side = poleHeight / POLE_HEIGHT;
  return { side, ...flagGeometry(side, { x: -FINISH.x * side, y: -FINISH.y * side }) };
}
