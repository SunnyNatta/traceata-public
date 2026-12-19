// Map projections for the poster and fitting them to a box. Pure. Web Mercator for trips that sit in one part of the
// world; Equal Earth (Savric et al. 2018) when the tracks are too spread out for Mercator to look right.

export type Bounds = { west: number; south: number; east: number; north: number };
export type Box = { x: number; y: number; width: number; height: number };
export type ProjectionName = 'mercator' | 'equal-earth';
export type Fit = {
  projection: ProjectionName;
  /** Longitude and latitude to a pixel in the box. */
  project: (lon: number, lat: number) => [number, number];
  /**
   * Like `project`, for the points of one closed ring. A ring is moved as a whole (never point by point) so one that
   * runs up to the date line, like Russia's, stays in one piece instead of being torn across the map.
   */
  projectRing: (lon: number, lat: number, shift: number) => [number, number];
  /** The multiple of 360 degrees that puts a ring centred on `centreLon` nearest the view, for `projectRing`. */
  ringShift: (centreLon: number) => number;
  /** Pixels per unit of the projection. */
  scale: number;
  /** Whether a line jumping more than 180 degrees of longitude crosses the date line and must be broken there. */
  breaksAtDateLine: boolean;
  /** The part of the world the box shows, in degrees: used to pick the borders worth drawing. */
  visible: Bounds;
};

export const WORLD_BOUNDS: Bounds = { west: -180, south: -90, east: 180, north: 90 };

const RAD = Math.PI / 180;
const MAX_MERCATOR_LAT = 85.0511;
/** The smallest span, in degrees, a fit will zoom in to: one track point or a short walk still gets a sensible frame. */
const MIN_SPAN = 0.02;

export function mercator(lon: number, lat: number): [number, number] {
  const clamped = Math.max(-MAX_MERCATOR_LAT, Math.min(MAX_MERCATOR_LAT, lat));
  return [lon * RAD, Math.log(Math.tan(Math.PI / 4 + (clamped * RAD) / 2))];
}

const A1 = 1.340264;
const A2 = -0.081106;
const A3 = 0.000893;
const A4 = 0.003796;
const SQRT3 = Math.sqrt(3);

/** Equal Earth: x to the east, y to the north, centred on the equator and the prime meridian. */
export function equalEarth(lon: number, lat: number): [number, number] {
  const theta = Math.asin((SQRT3 / 2) * Math.sin(lat * RAD));
  const t2 = theta * theta;
  const t6 = t2 * t2 * t2;
  const x = (2 * SQRT3 * lon * RAD * Math.cos(theta)) / (3 * (A1 + 3 * A2 * t2 + t6 * (7 * A3 + 9 * A4 * t2)));
  const y = theta * (A1 + A2 * t2 + t6 * (A3 + A4 * t2));
  return [x, y];
}

/** Longitude buckets for finding the widest empty stretch: a tenth of a degree is plenty for framing a poster. */
const BUCKETS = 3600;

/**
 * The smallest box around the points, the short way round the globe: the widest empty stretch of longitude is the
 * gap, and the rest is the span. East is above 180 when the span crosses the date line. Null without points.
 * Takes flat arrays so a thousand files' worth of points needs no objects.
 */
export function boundsOf(lons: ArrayLike<number>, lats: ArrayLike<number>): Bounds | null {
  const n = Math.min(lons.length, lats.length);
  if (n === 0) return null;
  let south = Infinity;
  let north = -Infinity;
  const occupied = new Uint8Array(BUCKETS);
  for (let i = 0; i < n; i++) {
    south = Math.min(south, lats[i]);
    north = Math.max(north, lats[i]);
    occupied[Math.min(BUCKETS - 1, Math.max(0, Math.floor((lons[i] + 180) * (BUCKETS / 360))))] = 1;
  }
  // The longest run of empty buckets, going round the circle from an occupied one.
  const first = occupied.indexOf(1);
  let widest = 0;
  let westBucket = first;
  let run = 0;
  for (let step = 1; step <= BUCKETS; step++) {
    const bucket = (first + step) % BUCKETS;
    if (occupied[bucket] === 0) run++;
    else {
      if (run > widest) {
        widest = run;
        westBucket = bucket;
      }
      run = 0;
    }
  }
  const cut = westBucket / (BUCKETS / 360) - 180;
  let west = Infinity;
  let east = -Infinity;
  for (let i = 0; i < n; i++) {
    const u = lons[i] < cut ? lons[i] + 360 : lons[i];
    west = Math.min(west, u);
    east = Math.max(east, u);
  }
  return { west, south, east, north };
}

function extent(bounds: Bounds, projection: ProjectionName): { x0: number; x1: number; y0: number; y1: number } {
  const project = projection === 'mercator' ? mercator : equalEarth;
  const corners: [number, number][] = [
    [bounds.west, bounds.south],
    [bounds.west, bounds.north],
    [bounds.east, bounds.south],
    [bounds.east, bounds.north],
  ];
  // Equal Earth is widest at the equator, which is not a corner when the bounds straddle it.
  if (bounds.south < 0 && bounds.north > 0) corners.push([bounds.west, 0], [bounds.east, 0]);
  const projected = corners.map(([lon, lat]) => project(lon, lat));
  const xs = projected.map(([x]) => x);
  const ys = projected.map(([, y]) => y);
  return { x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) };
}

/** Grows a degenerate span so the fit never divides by zero. */
function withMinimumSpan(bounds: Bounds): Bounds {
  const lonGrow = Math.max(0, MIN_SPAN - (bounds.east - bounds.west)) / 2;
  const latGrow = Math.max(0, MIN_SPAN - (bounds.north - bounds.south)) / 2;
  return {
    west: bounds.west - lonGrow,
    east: bounds.east + lonGrow,
    south: bounds.south - latGrow,
    north: bounds.north + latGrow,
  };
}

function padded(box: Box, padding: number): Box {
  const pad = padding * Math.min(box.width, box.height);
  return { x: box.x + pad, y: box.y + pad, width: box.width - 2 * pad, height: box.height - 2 * pad };
}

/** Pixels per projection unit that fits `bounds` into the padded box. */
function scaleFor(bounds: Bounds, box: Box, padding: number, projection: ProjectionName): number {
  const { x0, x1, y0, y1 } = extent(withMinimumSpan(bounds), projection);
  const inner = padded(box, padding);
  return Math.min(inner.width / Math.abs(x1 - x0), inner.height / Math.abs(y1 - y0));
}

/**
 * Mercator unless the tracks span more than 180 degrees of longitude, or the Mercator fit would leave the world
 * narrower than the map area (a tall spread zooms out until the whole world is smaller than the box).
 */
export function chooseProjection(bounds: Bounds, box: Box, padding = 0.06): ProjectionName {
  if (bounds.east - bounds.west > 180) return 'equal-earth';
  const scale = scaleFor(bounds, box, padding, 'mercator');
  return 2 * Math.PI * scale < box.width ? 'equal-earth' : 'mercator';
}

/** A projection fitted to `bounds` inside `box` with `padding` (a fraction of the box's shorter side), centred. */
export function fit(bounds: Bounds, box: Box, padding: number, projection: ProjectionName): Fit {
  const inner = padded(box, padding);
  const view = projection === 'mercator' ? withMinimumSpan(bounds) : bounds;
  const { x0, x1, y0, y1 } = extent(view, projection);
  const scale = Math.min(inner.width / Math.abs(x1 - x0), inner.height / Math.abs(y1 - y0));
  const project = projection === 'mercator' ? mercator : equalEarth;
  // The centre of the extent lands at the centre of the box.
  const cx = (x0 + x1) / 2;
  const cy = (y0 + y1) / 2;
  const ox = box.x + box.width / 2;
  const oy = box.y + box.height / 2;
  const centreLon = (view.west + view.east) / 2;
  const placeAt = (u: number, lat: number): [number, number] => {
    const [x, y] = project(u, lat);
    return [ox + (x - cx) * scale, oy - (y - cy) * scale];
  };
  const place = (lon: number, lat: number): [number, number] => {
    // Each longitude is taken on the side of the view's centre that is within half a turn, so a track over the date
    // line stays whole.
    const u = lon < centreLon - 180 ? lon + 360 : lon > centreLon + 180 ? lon - 360 : lon;
    return placeAt(u, lat);
  };
  // Equal Earth shows the whole world around 0, where the point-by-point way is right and the date-line breaks apply.
  const wholeRings = projection === 'mercator';
  const ringShift = (ringCentre: number): number => (wholeRings ? 360 * Math.round((centreLon - ringCentre) / 360) : 0);
  const projectRing = (lon: number, lat: number, shift: number): [number, number] =>
    wholeRings ? placeAt(lon + shift, lat) : place(lon, lat);
  let visible: Bounds = WORLD_BOUNDS;
  if (projection === 'mercator') {
    const halfW = box.width / 2 / scale;
    const halfH = box.height / 2 / scale;
    const lonOf = (x: number) => x / RAD;
    const latOf = (y: number) => (2 * Math.atan(Math.exp(y)) - Math.PI / 2) / RAD;
    visible = { west: lonOf(cx - halfW), east: lonOf(cx + halfW), south: latOf(cy - halfH), north: latOf(cy + halfH) };
  }
  return {
    projection,
    project: place,
    projectRing,
    ringShift,
    scale,
    breaksAtDateLine: projection === 'equal-earth',
    visible,
  };
}

/** Chooses the projection and fits it: the whole world in Equal Earth when the tracks are too spread out. */
export function viewFor(bounds: Bounds, box: Box, padding: number): Fit {
  const projection = chooseProjection(bounds, box, padding);
  return fit(projection === 'mercator' ? bounds : WORLD_BOUNDS, box, padding, projection);
}
