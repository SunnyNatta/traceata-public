// The history map (MapLibre, loaded on demand after "Show on a map"): a heatmap of the selection that turns into
// small dots from zoom 13, and an overlay for one day or trip. Changing the selection swaps the heatmap's data
// without rebuilding the map. Tile requests start only when this module creates a map.
import type { GeoJSONSource, Map as MlMap } from 'maplibre-gl';
import { loadMapLibre, STYLE_DARK, STYLE_LIGHT, webglWorks } from '../map/maplibre';
import type { Box } from './bounds';

export type HistoryMap = {
  /** Replaces the heatmap's points. */
  setHeat(lon: Float32Array, lat: Float32Array): void;
  /** Draws paths and visit dots over the heatmap, or clears them with `null`. */
  setFocus(focus: { paths: [number, number][][]; visits: { lon: number; lat: number }[] } | null): void;
  fit(box: Box): void;
  destroy(): void;
};

const HEAT = 'history-heat';
const FOCUS = 'history-focus';
const VISITS = 'history-visits';
const FIT_PADDING = 48;

const token = (name: string, fallback: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;

export async function createHistoryMap(
  container: HTMLElement,
  options: { reducedMotion: boolean },
): Promise<HistoryMap | null> {
  if (!webglWorks()) return null;
  let loaded: Awaited<ReturnType<typeof loadMapLibre>>;
  try {
    loaded = await loadMapLibre();
  } catch {
    return null;
  }
  const [maplibregl, { default: workerUrl }] = loaded;
  maplibregl.setWorkerUrl(workerUrl);
  const dark = matchMedia('(prefers-color-scheme: dark)');
  const map: MlMap = new maplibregl.Map({
    container,
    style: dark.matches ? STYLE_DARK : STYLE_LIGHT,
    bounds: [-180, -60, 180, 75],
    attributionControl: { compact: true },
    cooperativeGestures: true,
    dragRotate: false,
    pitchWithRotate: false,
    fadeDuration: options.reducedMotion ? 0 : 300,
    locale: {
      'CooperativeGesturesHandler.WindowsHelpText': 'Use Ctrl + scroll to zoom the map',
      'CooperativeGesturesHandler.MacHelpText': 'Use \u2318 + scroll to zoom the map',
      'CooperativeGesturesHandler.MobileHelpText': 'Use two fingers to move the map',
    },
  });
  map.touchZoomRotate.disableRotation();
  const resizer = new ResizeObserver(() => map.resize());
  resizer.observe(container);
  const duration = options.reducedMotion ? 0 : 600;

  let heat: { type: 'Feature'; properties: object; geometry: { type: 'MultiPoint'; coordinates: number[][] } } = {
    type: 'Feature',
    properties: {},
    geometry: { type: 'MultiPoint', coordinates: [] },
  };
  let focus: Parameters<HistoryMap['setFocus']>[0] = null;

  function focusData() {
    return {
      type: 'FeatureCollection' as const,
      features: (focus?.paths ?? []).map((path) => ({
        type: 'Feature' as const,
        properties: {},
        geometry: { type: 'LineString' as const, coordinates: path },
      })),
    };
  }
  function visitData() {
    return {
      type: 'FeatureCollection' as const,
      features: (focus?.visits ?? []).map((v) => ({
        type: 'Feature' as const,
        properties: {},
        geometry: { type: 'Point' as const, coordinates: [v.lon, v.lat] },
      })),
    };
  }

  function draw() {
    if (!map.isStyleLoaded()) return;
    const heatSource = map.getSource<GeoJSONSource>(HEAT);
    if (heatSource) {
      heatSource.setData(heat);
      map.getSource<GeoJSONSource>(FOCUS)?.setData(focusData());
      map.getSource<GeoJSONSource>(VISITS)?.setData(visitData());
      return;
    }
    const soft = token('--gold-soft', '#3a3426');
    const gold = token('--gold', '#f0c26b');
    const cream = token('--cream', '#faf7f0');
    const casing = token('--route-casing', '#0c1220');
    map.addSource(HEAT, { type: 'geojson', data: heat });
    map.addLayer({
      id: `${HEAT}-heat`,
      type: 'heatmap',
      source: HEAT,
      maxzoom: 13,
      paint: {
        'heatmap-weight': 1,
        'heatmap-intensity': ['interpolate', ['linear'], ['zoom'], 0, 0.6, 12, 2],
        'heatmap-radius': ['interpolate', ['linear'], ['zoom'], 0, 3, 8, 8, 12, 14],
        'heatmap-opacity': ['interpolate', ['linear'], ['zoom'], 11, 0.9, 13, 0],
        'heatmap-color': [
          'interpolate',
          ['linear'],
          ['heatmap-density'],
          0,
          'rgba(0,0,0,0)',
          0.15,
          soft,
          0.5,
          gold,
          1,
          cream,
        ],
      },
    });
    map.addLayer({
      id: `${HEAT}-dots`,
      type: 'circle',
      source: HEAT,
      minzoom: 13,
      paint: { 'circle-radius': 2.5, 'circle-color': gold, 'circle-opacity': 0.85 },
    });
    map.addSource(FOCUS, { type: 'geojson', data: focusData() });
    map.addLayer({
      id: `${FOCUS}-casing`,
      type: 'line',
      source: FOCUS,
      layout: { 'line-join': 'round', 'line-cap': 'round' },
      paint: { 'line-color': casing, 'line-width': 8 },
    });
    map.addLayer({
      id: `${FOCUS}-line`,
      type: 'line',
      source: FOCUS,
      layout: { 'line-join': 'round', 'line-cap': 'round' },
      paint: { 'line-color': gold, 'line-width': 4.5 },
    });
    map.addSource(VISITS, { type: 'geojson', data: visitData() });
    map.addLayer({
      id: `${VISITS}-dots`,
      type: 'circle',
      source: VISITS,
      paint: { 'circle-radius': 6, 'circle-color': cream, 'circle-stroke-color': casing, 'circle-stroke-width': 2 },
    });
  }

  // The first draw waits for the style; later theme changes drop our layers, so draw them again.
  map.on('style.load', () => {
    draw();
    container.dataset.mapState = 'ready';
  });
  map.on('idle', () => {
    if (container.dataset.mapState === 'ready') container.dataset.mapState = 'idle';
  });
  dark.addEventListener('change', () => map.setStyle(dark.matches ? STYLE_DARK : STYLE_LIGHT));

  return {
    setHeat(lon, lat) {
      const coordinates: number[][] = new Array<number[]>(lon.length);
      for (let i = 0; i < lon.length; i++) coordinates[i] = [lon[i], lat[i]];
      heat = { type: 'Feature', properties: {}, geometry: { type: 'MultiPoint', coordinates } };
      draw();
    },
    setFocus(next) {
      focus = next;
      draw();
    },
    fit([west, south, east, north]) {
      map.fitBounds(
        [
          [west, south],
          [east, north],
        ],
        { padding: FIT_PADDING, maxZoom: 15, duration },
      );
    },
    destroy() {
      resizer.disconnect();
      map.remove();
    },
  };
}
