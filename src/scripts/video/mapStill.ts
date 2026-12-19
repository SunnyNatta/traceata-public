// The map behind the route, rendered once off screen: one still image and every track point in its pixels. The route
// and everything else are drawn over it by draw.ts, never by MapLibre. One still per preview and one per render.
import type { Map as MlMap } from 'maplibre-gl';
import { loadMapLibre, STYLE_DARK, STYLE_LIGHT } from '../map/maplibre';
import { MapUnavailableError } from './messages';
import { boundsOfPoints } from './scene';
import { PUSH, stillPixelRatio, type MapLook } from './spec';

/** The map behind the route, and every track point in its pixels. */
export type Still = { bitmap: ImageBitmap; xs: Float32Array; ys: Float32Array; width: number; height: number };

export const MAP_TIMEOUT_MS = 20_000;
/** A route a few metres long would otherwise zoom into nothing. */
const MAX_ZOOM = 17;

type Padding = { top: number; right: number; bottom: number; left: number };

/** Resolves on `idle` once the tiles are in; rejects on a timeout or error with tiles missing, and on abort. */
function idleWithin(map: MlMap, ms: number, signal: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    let failed = false;
    const timer = window.setTimeout(() => finish(new MapUnavailableError('The map took too long')), ms);
    const finish = (error?: unknown) => {
      window.clearTimeout(timer);
      signal.removeEventListener('abort', onAbort);
      map.off('idle', onIdle);
      map.off('error', onError);
      if (error) reject(error);
      else resolve();
    };
    const onAbort = () => finish(signal.reason ?? new DOMException('Cancelled', 'AbortError'));
    // A tile, glyph or style request that failed leaves a hole in the map, even though MapLibre then counts its tiles
    // as loaded. A 404 is a tile the server doesn't have, which MapLibre treats as empty.
    const onError = (event: { error?: unknown }) => {
      const status = (event.error as { status?: unknown } | undefined)?.status;
      if (status !== 404) failed = true;
    };
    const onIdle = () => {
      if (failed) finish(new MapUnavailableError('A map request failed'));
      else if (map.areTilesLoaded() && map.isStyleLoaded()) finish();
    };
    if (signal.aborted) return onAbort();
    signal.addEventListener('abort', onAbort, { once: true });
    map.on('error', onError);
    map.on('idle', onIdle);
  });
}

export async function makeStill(opts: {
  look: MapLook;
  /** Output frame pixels. */
  width: number;
  height: number;
  /** The track, longitudes unwrapped across the antimeridian. */
  lon: Float64Array;
  lat: Float64Array;
  /** `stillPadding()`, in CSS pixels of the still. */
  padding: Padding;
  signal: AbortSignal;
}): Promise<Still> {
  const bounds = boundsOfPoints(opts.lon, opts.lat);
  if (!bounds) throw new MapUnavailableError('No track to frame');
  const [maplibregl, { default: workerUrl }] = await loadMapLibre();
  opts.signal.throwIfAborted();
  maplibregl.setWorkerUrl(workerUrl);
  const ratio = stillPixelRatio(opts.width, opts.height);
  const host = document.createElement('div');
  // Off screen but laid out: display:none would give a 0x0 canvas.
  host.style.cssText =
    `position:fixed;left:-100000px;top:0;pointer-events:none;` +
    `width:${(opts.width * PUSH) / ratio}px;height:${(opts.height * PUSH) / ratio}px`;
  host.setAttribute('aria-hidden', 'true');
  document.body.append(host);
  let map: MlMap | null = null;
  try {
    map = new maplibregl.Map({
      container: host,
      style: opts.look === 'night' ? STYLE_DARK : STYLE_LIGHT,
      pixelRatio: ratio,
      interactive: false,
      attributionControl: false, // the frame draws the credit itself
      fadeDuration: 0,
      canvasContextAttributes: { preserveDrawingBuffer: true },
      bounds,
      fitBoundsOptions: { padding: opts.padding, animate: false, maxZoom: MAX_ZOOM },
    });
    await idleWithin(map, MAP_TIMEOUT_MS, opts.signal);
    const bitmap = await createImageBitmap(map.getCanvas());
    const xs = new Float32Array(opts.lon.length);
    const ys = new Float32Array(opts.lon.length);
    for (let i = 0; i < xs.length; i++) {
      const p = map.project([opts.lon[i], opts.lat[i]]);
      xs[i] = p.x * ratio;
      ys[i] = p.y * ratio;
    }
    return { bitmap, xs, ys, width: bitmap.width, height: bitmap.height };
  } finally {
    // No MapLibre map outlives the call: at most the workspace map plus this one exist at a time.
    map?.remove();
    host.remove();
  }
}
