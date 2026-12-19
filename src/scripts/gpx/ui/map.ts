// The map: MapLibre with OpenFreeMap tiles, the route drawn the way the app draws it (casing under a line,
// start ring, finish flag), waypoint pins, and colouring by speed or elevation. MapLibre loads only here,
// after a file has been chosen.
import type { Feature, FeatureCollection } from 'geojson';
import type {
  ExpressionSpecification,
  GeoJSONSource,
  LngLatBoundsLike,
  Map as MlMap,
  Marker,
  Popup,
} from 'maplibre-gl';
import { mix, normalizedBetween, toHex } from '../elevationColor';
import { heightMeasure, joinMeasure, type Units } from '../format';
import { elevationGradient, speedGradient, type Expression } from '../gradientStops';
import type { Insets } from '../mapPadding';
import { loadMapLibre, STYLE_DARK, STYLE_LIGHT } from '../../map/maplibre';
import { finishMarker } from '../markers';
import type { ViewerResult } from '../read';
import { destination } from '../geo';
import type { Overlay, PhotoPin } from '../../workspace/contract';
import { clusterPoints } from '../../photos/cluster';
import { band, type SpeedScale } from '../speedBands';
import { lineColor, readPalette, type Palette } from './palette';
import type { Mode } from './state';

const SVG = 'http://www.w3.org/2000/svg';
const LINE_WIDTH = 5.5;
const CASING_WIDTH = 9.5;
const POPUP_DESCRIPTION_LIMIT = 400;
const PIN_ID = 'gpxv-pin';
/**
 * Photo pins closer than this many pixels join one bubble; past this zoom they stay apart. The pins are 36 px, so two
 * that stayed separate never overlap (an overlap leaves less than a 24 px target to press).
 */
const PHOTO_CLUSTER_RADIUS = 36;
const PHOTO_NO_CLUSTER_ZOOM = 17;

export type MapPaint = { mode: Mode; scale: SpeedScale; units: Units };

export type MapView = {
  /** Draws a file: sources, layers, markers. Replaces the previous file. */
  setFile(file: ViewerResult, paint: MapPaint): void;
  /** Recolours the tracks (and nothing else) for a new mode or scale. */
  repaint(paint: MapPaint): void;
  fit(padding: Insets, animate: boolean): void;
  fitLine(index: number, padding: Insets, animate: boolean): void;
  /** Frames a box (west, south, east, north), for a mode whose overlay is wider than the file. */
  fitBox(box: [number, number, number, number], padding: Insets, animate: boolean): void;
  /** Opens a waypoint's popup; with `fly` the map first moves to it (zoom at least 14). */
  openWaypoint(index: number, padding: Insets, animate: boolean, fly: boolean): void;
  setScrub(point: readonly [number, number] | null): void;
  /** Draws a mode's overlay (lines, zone circles, points, markers) over the map; null clears it. */
  setOverlay(overlay: Overlay | null): void;
  /** Shows or hides the route layers while a mode draws its own overlay. */
  setRouteVisible(visible: boolean): void;
  /** Reports each press on the map (longitude, latitude) to a mode; null stops. */
  setPressHandler(handler: ((lon: number, lat: number) => void) | null): void;
  /** Draws photo pins (thumbnails that cluster); an empty list clears them. */
  setPhotoPins(pins: readonly PhotoPin[]): void;
  /** Reports a press on a photo pin (its id); null stops. */
  setPhotoPress(handler: ((id: string) => void) | null): void;
  /** Moves the map to a photo pin (clear of the panel) and opens `content` in a popup there. */
  showPhoto(id: string, content: HTMLElement, padding: Insets, animate: boolean): void;
  closePhotoPopup(): void;
  zoom(delta: 1 | -1): void;
  resize(): void;
  closePopup(): void;
};

export type MapHooks = {
  onTilesFailed(): void;
  onWaypoint(index: number): void;
  onIdle(): void;
};

const svgEl = (tag: string, attrs: Record<string, string | number>) => {
  const node = document.createElementNS(SVG, tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
  return node;
};

function startMarker(): HTMLElement {
  const svg = svgEl('svg', {
    viewBox: '0 0 18 18',
    width: 18,
    height: 18,
    class: 'gpxv-marker',
    role: 'img',
    'aria-label': 'Start',
  });
  svg.append(
    svgEl('circle', {
      cx: 9,
      cy: 9,
      r: 8.25,
      fill: 'var(--route-start)',
      stroke: 'var(--route-casing)',
      'stroke-width': 1.5,
    }),
    svgEl('circle', { cx: 9, cy: 9, r: 3.75, fill: 'var(--navy)' }),
  );
  return svg as unknown as HTMLElement;
}

/** The icon's flag, its pole 30 px tall with the foot on the point. Returns the element and where the foot is in it. */
function finishFlag(): { element: HTMLElement; footX: number; footY: number } {
  const f = finishMarker(30);
  const pad = 3;
  const minX = f.pole.x - 1;
  const minY = -30 - 8;
  const width = 24 + pad * 2 + 2;
  const height = 30 + 8 + pad;
  const svg = svgEl('svg', {
    viewBox: `${minX - pad} ${minY} ${width} ${height}`,
    width,
    height,
    class: 'gpxv-marker',
    role: 'img',
    'aria-label': 'Finish',
  });
  svg.append(
    svgEl('rect', {
      x: f.pole.x,
      y: f.pole.y,
      width: f.pole.width,
      height: f.pole.height,
      fill: 'var(--route-start)',
      stroke: 'var(--route-casing)',
      'stroke-width': 1,
    }),
    svgEl('path', {
      d: f.cloth,
      fill: 'var(--route-finish)',
      stroke: 'var(--route-casing)',
      'stroke-width': 1,
      'stroke-linejoin': 'round',
    }),
  );
  return { element: svg as unknown as HTMLElement, footX: -(minX - pad), footY: -minY };
}

/** The waypoint pin as an image MapLibre can draw: a raised disc with a casing ring and a gold map pin. */
async function pinImage(p: Palette): Promise<HTMLImageElement> {
  const svg =
    `<svg xmlns="${SVG}" width="52" height="52" viewBox="0 0 26 26">` +
    `<circle cx="13" cy="13" r="11" fill="${p.surfaceRaised}" stroke="${p.routeCasing}" stroke-width="2"/>` +
    `<path d="M13 19.2s-4.4-4.2-4.4-7.4a4.4 4.4 0 0 1 8.8 0c0 3.2-4.4 7.4-4.4 7.4Z" fill="${p.goldInk}"/>` +
    `<circle cx="13" cy="11.8" r="1.6" fill="${p.surfaceRaised}"/></svg>`;
  const img = new Image(52, 52);
  img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  await img.decode();
  return img;
}

function boundsOfLine(lon: Float64Array, lat: Float64Array): [number, number, number, number] {
  let w = Infinity;
  let s = Infinity;
  let e = -Infinity;
  let n = -Infinity;
  for (let i = 0; i < lon.length; i++) {
    w = Math.min(w, lon[i]);
    e = Math.max(e, lon[i]);
    s = Math.min(s, lat[i]);
    n = Math.max(n, lat[i]);
  }
  return [w, s, e, n];
}

const FLAG_HEADROOM = 30;

export async function createMapView(container: HTMLElement, hooks: MapHooks): Promise<MapView> {
  const [maplibregl, { default: workerUrl }] = await loadMapLibre();
  maplibregl.setWorkerUrl(workerUrl);
  const dark = matchMedia('(prefers-color-scheme: dark)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const map: MlMap = new maplibregl.Map({
    container,
    style: dark.matches ? STYLE_DARK : STYLE_LIGHT,
    bounds: [-180, -60, 180, 75],
    attributionControl: { compact: true },
    cooperativeGestures: true,
    dragRotate: false,
    pitchWithRotate: false,
    fadeDuration: reduced.matches ? 0 : 300,
    locale: {
      'CooperativeGesturesHandler.WindowsHelpText': 'Use Ctrl + scroll to zoom the map',
      'CooperativeGesturesHandler.MacHelpText': 'Use ⌘ + scroll to zoom the map',
      'CooperativeGesturesHandler.MobileHelpText': 'Use two fingers to move the map',
    },
  });
  map.touchZoomRotate.disableRotation();
  // The container is hidden until a file opens and changes size with the layout; MapLibre only follows window resizes.
  new ResizeObserver(() => map.resize()).observe(container);
  const popup: Popup = new maplibregl.Popup({ closeButton: true, closeOnClick: true, maxWidth: '260px', offset: 18 });

  let file: ViewerResult | null = null;
  let paint: MapPaint = { mode: 'solid', scale: 'foot', units: 'metric' };
  let palette = readPalette();
  let markers: Marker[] = [];
  let scrub: readonly [number, number] | null = null;
  let tilesFailedShown = false;
  let overlay: Overlay | null = null;
  let routeVisible = true;
  let overlayMarkers: Marker[] = [];
  let pressHandler: ((lon: number, lat: number) => void) | null = null;
  let photoPins: readonly PhotoPin[] = [];
  let photoPress: ((id: string) => void) | null = null;
  /** A pin's button is made once and moved, so a change of zone doesn't rebuild 500 thumbnails. */
  const photoMarkers = new Map<string, Marker>();
  let clusterMarkers: Marker[] = [];
  const photoPopup: Popup = new maplibregl.Popup({
    closeButton: true,
    closeOnClick: true,
    maxWidth: '280px',
    offset: 26,
    // Always above the pin: below it, a phone's sheet would cover the popup.
    anchor: 'bottom',
    className: 'gpxw-photo-popup',
  });

  const duration = (animate: boolean) => (animate && !reduced.matches ? 800 : 0);
  const source = <T extends GeoJSONSource>(id: string) => map.getSource(id) as T | undefined;
  const collection = (features: Feature[]): FeatureCollection => ({ type: 'FeatureCollection', features });

  function linesData(f: ViewerResult): FeatureCollection {
    return collection(
      f.lines.flatMap((line, i) => {
        const v = line.vertices;
        if (v.lon.length < 2) return [];
        const coordinates = Array.from(v.lon, (lon, k) => [lon, v.lat[k]]);
        return [
          {
            type: 'Feature' as const,
            properties: { color: lineColor(i, f.lines.length, palette), kind: line.kind, index: i },
            geometry: { type: 'LineString' as const, coordinates },
          },
        ];
      }),
    );
  }

  function waypointsData(f: ViewerResult): FeatureCollection {
    return collection(
      f.waypoints.map((w, i) => ({
        type: 'Feature' as const,
        properties: { i },
        geometry: { type: 'Point' as const, coordinates: [w.lon, w.lat] },
      })),
    );
  }

  const cursorData = (): FeatureCollection =>
    collection(
      scrub ? [{ type: 'Feature', properties: {}, geometry: { type: 'Point', coordinates: [...scrub] } }] : [],
    );

  /** The track's colour expression for the current mode, or null for Solid. */
  function gradientFor(line: ViewerResult['lines'][number], f: ViewerResult): Expression | null {
    const v = line.vertices;
    if (paint.mode === 'speed') {
      const bands = Array.from(v.speed, (s) => band(paint.scale, s * 3.6));
      return speedGradient(v.progress, bands, palette.speed);
    }
    if (paint.mode === 'elevation' && f.elevationRange) {
      const [low, high] = f.elevationRange;
      return elevationGradient(v.progress, normalizedBetween(v.ele, low, high), (t) =>
        toHex(mix(palette.elevLow, palette.elevHigh, t)),
      );
    }
    return null;
  }

  function repaintTracks() {
    if (!file || !map.getLayer('gpxv-tracks')) return;
    const f = file;
    const solid = paint.mode === 'solid' || (paint.mode === 'elevation' && !f.elevationRange);
    const shown = (visible: boolean) => (visible && routeVisible ? 'visible' : 'none');
    for (const id of ['gpxv-casing', 'gpxv-routes'])
      if (map.getLayer(id)) map.setLayoutProperty(id, 'visibility', shown(true));
    map.setLayoutProperty('gpxv-tracks', 'visibility', shown(solid));
    f.lines.forEach((line, i) => {
      const id = `gpxv-track-${i}`;
      if (!map.getLayer(id)) return;
      const expression = solid ? null : gradientFor(line, f);
      map.setLayoutProperty(id, 'visibility', shown(expression !== null));
      if (expression)
        // Our expressions are built by gradientStops from known-good pieces.
        if (expression) map.setPaintProperty(id, 'line-gradient', expression as ExpressionSpecification);
    });
  }

  /** Adds the image, sources and layers for the current file. Runs again after a style change. */
  async function install() {
    if (!file) return;
    const f = file;
    palette = readPalette();
    try {
      if (map.hasImage(PIN_ID)) map.removeImage(PIN_ID);
      map.addImage(PIN_ID, await pinImage(palette), { pixelRatio: 2 });
    } catch {
      // Without the pin image the waypoints fall back to plain discs below.
    }
    if (file !== f) return;
    const existing = source('gpxv-lines');
    if (existing) {
      existing.setData(linesData(f));
      source('gpxv-wpts')?.setData(waypointsData(f));
      source('gpxv-cursor')?.setData(cursorData());
    } else {
      map.addSource('gpxv-lines', { type: 'geojson', data: linesData(f), lineMetrics: true });
      map.addSource('gpxv-wpts', { type: 'geojson', data: waypointsData(f) });
      map.addSource('gpxv-cursor', { type: 'geojson', data: cursorData() });
    }
    // Widths follow the app: a 5.5 px line over a 9.5 px casing, thinner when zoomed far out.
    const lineWidth = ['interpolate', ['linear'], ['zoom'], 5, 3.5, 6, LINE_WIDTH] as never;
    const casingWidth = ['interpolate', ['linear'], ['zoom'], 5, 6, 6, CASING_WIDTH] as never;
    for (const id of ['gpxv-casing', 'gpxv-routes', 'gpxv-tracks', 'gpxv-wpts', 'gpxv-cursor'])
      if (map.getLayer(id)) map.removeLayer(id);
    for (let i = 0; i < 1000 && map.getLayer(`gpxv-track-${i}`); i++) map.removeLayer(`gpxv-track-${i}`);
    map.addLayer({
      id: 'gpxv-casing',
      type: 'line',
      source: 'gpxv-lines',
      layout: { 'line-join': 'round', 'line-cap': 'round' },
      paint: { 'line-color': palette.routeCasing, 'line-width': casingWidth, 'line-opacity': 1 },
    });
    map.addLayer({
      id: 'gpxv-routes',
      type: 'line',
      source: 'gpxv-lines',
      filter: ['==', ['get', 'kind'], 'route'],
      layout: { 'line-join': 'round', 'line-cap': 'butt' },
      paint: { 'line-color': ['get', 'color'], 'line-width': lineWidth, 'line-dasharray': [2, 1.5] },
    });
    map.addLayer({
      id: 'gpxv-tracks',
      type: 'line',
      source: 'gpxv-lines',
      filter: ['==', ['get', 'kind'], 'track'],
      layout: { 'line-join': 'round', 'line-cap': 'round' },
      paint: { 'line-color': ['get', 'color'], 'line-width': lineWidth },
    });
    // line-gradient can't be data-driven, so each track that gets one has its own layer.
    f.lines.forEach((line, i) => {
      if (line.kind !== 'track' || line.vertices.lon.length < 2) return;
      map.addLayer({
        id: `gpxv-track-${i}`,
        type: 'line',
        source: 'gpxv-lines',
        filter: ['==', ['get', 'index'], i],
        layout: { 'line-join': 'round', 'line-cap': 'round', visibility: 'none' },
        paint: { 'line-width': lineWidth, 'line-gradient': ['to-color', palette.route] },
      });
    });
    map.addLayer(
      map.hasImage(PIN_ID)
        ? {
            id: 'gpxv-wpts',
            type: 'symbol',
            source: 'gpxv-wpts',
            layout: { 'icon-image': PIN_ID, 'icon-allow-overlap': true, 'icon-anchor': 'center' },
          }
        : {
            id: 'gpxv-wpts',
            type: 'circle',
            source: 'gpxv-wpts',
            paint: {
              'circle-radius': 8,
              'circle-color': palette.surfaceRaised,
              'circle-stroke-color': palette.routeCasing,
              'circle-stroke-width': 2,
            },
          },
    );
    map.addLayer({
      id: 'gpxv-cursor',
      type: 'circle',
      source: 'gpxv-cursor',
      paint: {
        'circle-radius': 7,
        'circle-color': palette.gold,
        'circle-stroke-color': palette.routeCasing,
        'circle-stroke-width': 3,
        'circle-pitch-alignment': 'map',
      },
    });
    repaintTracks();
    installOverlay();
  }

  // ---- A mode's overlay (ids start with gpxw-) ----------------------------------------------------

  const OVERLAY_LAYERS = [
    'gpxw-zone-fill',
    'gpxw-zone-edge',
    'gpxw-removed',
    'gpxw-parts',
    'gpxw-parts-dashed',
    'gpxw-kept-casing',
    'gpxw-kept',
    'gpxw-points',
  ];

  /** A circle of a real radius as a polygon of 64 corners. */
  function circlePolygon(centre: [number, number], radiusMeters: number): [number, number][] {
    const ring: [number, number][] = [];
    for (let i = 0; i <= 64; i++) {
      const p = destination({ lat: centre[1], lon: centre[0] }, (i / 64) * 360, radiusMeters);
      ring.push([p.lon, p.lat]);
    }
    return ring;
  }

  function overlayData(o: Overlay | null) {
    const lines = collection(
      (o?.lines ?? []).map((l) => ({
        type: 'Feature' as const,
        properties: { style: l.style, color: l.color ?? palette.gold, dashed: l.dashed === true },
        geometry: { type: 'LineString' as const, coordinates: l.coords },
      })),
    );
    const circles = collection(
      (o?.circles ?? []).map((c) => ({
        type: 'Feature' as const,
        properties: {},
        geometry: { type: 'Polygon' as const, coordinates: [circlePolygon(c.centre, c.radiusMeters)] },
      })),
    );
    const points = collection(
      (o?.points ?? []).map((p) => ({
        type: 'Feature' as const,
        properties: { kind: p.kind, label: p.label ?? '' },
        geometry: { type: 'Point' as const, coordinates: p.coord },
      })),
    );
    return { lines, circles, points };
  }

  function installOverlay() {
    const data = overlayData(overlay);
    if (source('gpxw-lines')) {
      source('gpxw-lines')?.setData(data.lines);
      source('gpxw-circles')?.setData(data.circles);
      source('gpxw-points')?.setData(data.points);
    } else {
      map.addSource('gpxw-lines', { type: 'geojson', data: data.lines });
      map.addSource('gpxw-circles', { type: 'geojson', data: data.circles });
      map.addSource('gpxw-points', { type: 'geojson', data: data.points });
    }
    for (const id of OVERLAY_LAYERS) if (map.getLayer(id)) map.removeLayer(id);
    const width = ['interpolate', ['linear'], ['zoom'], 5, 3.5, 6, LINE_WIDTH] as never;
    const casing = ['interpolate', ['linear'], ['zoom'], 5, 6, 6, CASING_WIDTH] as never;
    map.addLayer({
      id: 'gpxw-zone-fill',
      type: 'fill',
      source: 'gpxw-circles',
      paint: { 'fill-color': palette.coral, 'fill-opacity': 0.18 },
    });
    map.addLayer({
      id: 'gpxw-zone-edge',
      type: 'line',
      source: 'gpxw-circles',
      paint: { 'line-color': palette.coral, 'line-width': 1.5 },
    });
    map.addLayer({
      id: 'gpxw-removed',
      type: 'line',
      source: 'gpxw-lines',
      filter: ['==', ['get', 'style'], 'removed'],
      layout: { 'line-join': 'round' },
      paint: { 'line-color': palette.inkFaint, 'line-width': 1.5, 'line-dasharray': [2, 2] },
    });
    map.addLayer({
      id: 'gpxw-parts',
      type: 'line',
      source: 'gpxw-lines',
      filter: ['all', ['==', ['get', 'style'], 'part'], ['!=', ['get', 'dashed'], true]],
      layout: { 'line-join': 'round', 'line-cap': 'round' },
      paint: { 'line-color': ['get', 'color'], 'line-width': width },
    });
    // Planned routes: the same colour, dashed (a dash array can't depend on the feature).
    map.addLayer({
      id: 'gpxw-parts-dashed',
      type: 'line',
      source: 'gpxw-lines',
      filter: ['all', ['==', ['get', 'style'], 'part'], ['==', ['get', 'dashed'], true]],
      layout: { 'line-join': 'round' },
      paint: { 'line-color': ['get', 'color'], 'line-width': width, 'line-dasharray': [2, 2] },
    });
    map.addLayer({
      id: 'gpxw-kept-casing',
      type: 'line',
      source: 'gpxw-lines',
      filter: ['==', ['get', 'style'], 'kept'],
      layout: { 'line-join': 'round', 'line-cap': 'round' },
      paint: { 'line-color': palette.routeCasing, 'line-width': casing },
    });
    map.addLayer({
      id: 'gpxw-kept',
      type: 'line',
      source: 'gpxw-lines',
      filter: ['==', ['get', 'style'], 'kept'],
      layout: { 'line-join': 'round', 'line-cap': 'round' },
      paint: { 'line-color': palette.gold, 'line-width': width },
    });
    map.addLayer({
      id: 'gpxw-points',
      type: 'circle',
      source: 'gpxw-points',
      paint: {
        // A cut is a coral ring; a stop (the point a slider is on, a merged stop cluster) is a larger gold one; a
        // removed point is a small coral dot inside a casing ring.
        'circle-radius': ['match', ['get', 'kind'], 'stop', 7, 'removed', 3, 5],
        'circle-color': ['match', ['get', 'kind'], 'removed', palette.coral, palette.surfaceRaised],
        'circle-stroke-color': [
          'match',
          ['get', 'kind'],
          'stop',
          palette.gold,
          'removed',
          palette.routeCasing,
          palette.coral,
        ],
        'circle-stroke-width': 2,
      },
    });
  }

  function placeOverlayMarkers() {
    for (const m of overlayMarkers) m.remove();
    overlayMarkers = [];
    for (const badge of overlay?.numbers ?? []) {
      const element = document.createElement('span');
      element.className = 'gpxw-number';
      element.setAttribute('aria-hidden', 'true');
      element.textContent = badge.label;
      overlayMarkers.push(new maplibregl.Marker({ element, anchor: 'center' }).setLngLat(badge.coord).addTo(map));
    }
    for (const pin of overlay?.pins ?? []) {
      // The dot itself is drawn on the canvas; this is the 44 px button over it.
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'gpxw-pin';
      button.setAttribute('aria-label', pin.name);
      button.addEventListener('click', (e) => {
        // The map would take this press as one on empty ground and close the popup it is about to open.
        e.stopPropagation();
        describeText(pin.coord, pin.popup);
      });
      overlayMarkers.push(new maplibregl.Marker({ element: button, anchor: 'center' }).setLngLat(pin.coord).addTo(map));
    }
    for (const marker of overlay?.markers ?? []) {
      if (marker.kind === 'start') {
        overlayMarkers.push(
          new maplibregl.Marker({ element: startMarker(), anchor: 'center' }).setLngLat(marker.coord).addTo(map),
        );
      } else {
        const flag = finishFlag();
        overlayMarkers.push(
          new maplibregl.Marker({ element: flag.element, anchor: 'top-left', offset: [-flag.footX, -flag.footY] })
            .setLngLat(marker.coord)
            .addTo(map),
        );
      }
    }
  }

  function placeMarkers(f: ViewerResult) {
    for (const m of markers) m.remove();
    markers = [];
    if (f.pins.start)
      markers.push(
        new maplibregl.Marker({ element: startMarker(), anchor: 'center' }).setLngLat([...f.pins.start]).addTo(map),
      );
    if (f.pins.finish) {
      const flag = finishFlag();
      markers.push(
        new maplibregl.Marker({ element: flag.element, anchor: 'top-left', offset: [-flag.footX, -flag.footY] })
          .setLngLat([...f.pins.finish])
          .addTo(map),
      );
    }
  }

  /** A popup with one line of text at a place (the text is never read as HTML). */
  function describeText(coord: [number, number], text: string) {
    const box = document.createElement('div');
    box.className = 'gpxv-popup';
    const line = document.createElement('b');
    line.textContent = text;
    box.append(line);
    popup.setLngLat(coord).setDOMContent(box).addTo(map);
  }

  function describePopup(i: number, units: Units) {
    const w = file?.waypoints[i];
    if (!w) return;
    // Text from the file goes in as text only, never as HTML.
    const box = document.createElement('div');
    box.className = 'gpxv-popup';
    const name = document.createElement('b');
    name.textContent = w.name || `Waypoint ${i + 1}`;
    box.append(name);
    if (w.desc) {
      const p = document.createElement('p');
      p.textContent = w.desc.length > POPUP_DESCRIPTION_LIMIT ? `${w.desc.slice(0, POPUP_DESCRIPTION_LIMIT)}…` : w.desc;
      box.append(p);
    }
    if (w.ele !== null) {
      const p = document.createElement('p');
      p.className = 'gpxv-popup-ele';
      p.textContent = joinMeasure(heightMeasure(w.ele, units));
      box.append(p);
    }
    popup.setLngLat([w.lon, w.lat]).setDOMContent(box).addTo(map);
  }

  // ---- Photo pins ---------------------------------------------------------------------------------------------

  function photoButton(pin: PhotoPin): HTMLButtonElement {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = pin.own ? 'gpxw-photo-pin gpxw-photo-own' : 'gpxw-photo-pin';
    button.setAttribute('aria-label', pin.label);
    button.dataset.photoId = pin.id;
    if (pin.image) {
      const img = document.createElement('img');
      img.alt = '';
      img.width = 32;
      img.height = 32;
      img.src = pin.image.src;
      if (pin.image.transform !== 'none') img.style.transform = pin.image.transform;
      button.append(img);
    }
    button.addEventListener('click', (e) => {
      // The map would take this press as one on empty ground and close the popup it is about to open.
      e.stopPropagation();
      photoPress?.(pin.id);
    });
    return button;
  }

  function clusterButton(members: readonly PhotoPin[]): HTMLButtonElement {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'gpxw-photo-cluster';
    button.textContent = String(members.length);
    button.setAttribute('aria-label', `${members.length} photos here. Zoom in.`);
    button.addEventListener('click', (e) => {
      e.stopPropagation();
      const lons = members.map((m) => m.lon);
      const lats = members.map((m) => m.lat);
      map.fitBounds(
        [
          [Math.min(...lons), Math.min(...lats)],
          [Math.max(...lons), Math.max(...lats)],
        ],
        { padding: 64, maxZoom: PHOTO_NO_CLUSTER_ZOOM + 1, duration: duration(true) },
      );
    });
    return button;
  }

  function drawPhotoPins() {
    for (const marker of clusterMarkers) marker.remove();
    clusterMarkers = [];
    const byId = new Map(photoPins.map((p) => [p.id, p]));
    const points = photoPins.map((pin) => {
      const { x, y } = map.project([pin.lon, pin.lat]);
      return { id: pin.id, x, y };
    });
    const radius = map.getZoom() >= PHOTO_NO_CLUSTER_ZOOM ? 0 : PHOTO_CLUSTER_RADIUS;
    const single = new Set<string>();
    for (const cluster of clusterPoints(points, radius)) {
      const members = cluster.ids.flatMap((id) => byId.get(id) ?? []);
      const first = members[0];
      if (!first) continue;
      if (members.length === 1) {
        single.add(first.id);
        let marker = photoMarkers.get(first.id);
        if (!marker) {
          marker = new maplibregl.Marker({ element: photoButton(first), anchor: 'center' });
          photoMarkers.set(first.id, marker);
        }
        marker.setLngLat([first.lon, first.lat]).addTo(map);
      } else {
        const at = map.unproject([cluster.x, cluster.y]);
        clusterMarkers.push(
          new maplibregl.Marker({ element: clusterButton(members), anchor: 'center' })
            .setLngLat([at.lng, at.lat])
            .addTo(map),
        );
      }
    }
    for (const [id, marker] of photoMarkers) if (!single.has(id)) marker.remove();
  }
  map.on('moveend', () => {
    if (photoPins.length > 0) drawPhotoPins();
  });

  /** The finish flag stands above its point, so the route gets that much extra room at the top, when the map has it. */
  const cameraPadding = (p: Insets) => {
    const roomy = container.clientHeight - p.top - p.bottom - FLAG_HEADROOM >= 32;
    return { top: p.top + (roomy ? FLAG_HEADROOM : 0), right: p.right, bottom: p.bottom, left: p.left };
  };

  map.on('error', (e) => {
    const sourceId = (e as { sourceId?: string }).sourceId;
    const text = String(e.error?.message ?? '');
    if (tilesFailedShown) return;
    if ((sourceId && !sourceId.startsWith('gpxv-')) || /style|Failed to fetch/i.test(text)) {
      tilesFailedShown = true;
      hooks.onTilesFailed();
    }
  });
  map.on('idle', () => hooks.onIdle());
  map.on('style.load', () => void install());

  // A tap on a pin opens its popup. The hit area is 44 px, wider than the 26 px pin.
  map.on('click', (e) => {
    pressHandler?.(e.lngLat.lng, e.lngLat.lat);
    if (!map.getLayer('gpxv-wpts')) return;
    const { x, y } = e.point;
    const hits = map.queryRenderedFeatures(
      [
        [x - 22, y - 22],
        [x + 22, y + 22],
      ],
      { layers: ['gpxv-wpts'] },
    );
    const i = hits[0]?.properties?.i;
    if (typeof i === 'number') hooks.onWaypoint(i);
  });
  map.on('mousemove', (e) => {
    if (!map.getLayer('gpxv-wpts')) return;
    const { x, y } = e.point;
    const over =
      map.queryRenderedFeatures(
        [
          [x - 13, y - 13],
          [x + 13, y + 13],
        ],
        { layers: ['gpxv-wpts'] },
      ).length > 0;
    map.getCanvas().style.cursor = over ? 'pointer' : '';
  });

  // Follow the system's light or dark setting.
  dark.addEventListener('change', () => {
    map.setStyle(dark.matches ? STYLE_DARK : STYLE_LIGHT, { diff: false });
  });

  return {
    setFile(next, nextPaint) {
      file = next;
      paint = nextPaint;
      scrub = null;
      popup.remove();
      placeMarkers(next);
      // isStyleLoaded() is briefly false while a source is updating (a mode's overlay was just cleared), and
      // no style.load follows then; the file's own source existing means the style is there.
      if (map.isStyleLoaded() || map.getSource('gpxv-lines')) void install();
      // otherwise style.load installs it
    },
    repaint(next) {
      paint = next;
      repaintTracks();
    },
    fit(padding, animate) {
      if (!file?.bounds) return;
      const [w, s, e, n] = file.bounds;
      if (w === e && s === n) {
        map.easeTo({ center: [w, s], zoom: 14, padding: cameraPadding(padding), duration: duration(animate) });
        return;
      }
      map.fitBounds(
        [
          [w, s],
          [e, n],
        ] as LngLatBoundsLike,
        { padding: cameraPadding(padding), maxZoom: 16, duration: duration(animate) },
      );
    },
    fitBox([w, s, e, n], padding, animate) {
      if (w === e && s === n) {
        map.easeTo({ center: [w, s], zoom: 14, padding: cameraPadding(padding), duration: duration(animate) });
        return;
      }
      map.fitBounds(
        [
          [w, s],
          [e, n],
        ],
        { padding: cameraPadding(padding), maxZoom: 16, duration: duration(animate) },
      );
    },
    fitLine(index, padding, animate) {
      const v = file?.lines[index]?.vertices;
      if (!v || v.lon.length === 0) return;
      const [w, s, e, n] = boundsOfLine(v.lon, v.lat);
      map.fitBounds(
        [
          [w, s],
          [e, n],
        ],
        { padding: cameraPadding(padding), maxZoom: 16, duration: duration(animate) },
      );
    },
    openWaypoint(index, padding, animate, fly) {
      const w = file?.waypoints[index];
      if (!w) return;
      if (fly)
        map.easeTo({
          center: [w.lon, w.lat],
          zoom: Math.max(map.getZoom(), 14),
          padding: cameraPadding(padding),
          duration: duration(animate),
        });
      describePopup(index, paint.units);
    },
    setOverlay(next) {
      overlay = next;
      placeOverlayMarkers();
      // Before the file's sources exist, install() adds the overlay with them.
      if (!map.getSource('gpxv-lines')) return;
      // The layers stay once added; a new overlay only replaces their data.
      if (map.getLayer('gpxw-kept')) {
        const data = overlayData(overlay);
        source('gpxw-lines')?.setData(data.lines);
        source('gpxw-circles')?.setData(data.circles);
        source('gpxw-points')?.setData(data.points);
      } else installOverlay();
    },
    setPressHandler(handler) {
      pressHandler = handler;
    },
    setPhotoPins(pins) {
      const ids = new Set(pins.map((p) => p.id));
      for (const [id, marker] of photoMarkers) {
        if (!ids.has(id)) {
          marker.remove();
          photoMarkers.delete(id);
        }
      }
      photoPins = pins;
      drawPhotoPins();
    },
    setPhotoPress(handler) {
      photoPress = handler;
    },
    showPhoto(id, content, padding, animate) {
      const pin = photoPins.find((p) => p.id === id);
      if (!pin) return;
      // A pin inside a bubble can't be pressed: zoom in far enough to tell it apart.
      const apart = photoMarkers.get(id)?.getElement().isConnected === true;
      // The popup stands above the pin and is about 260 px with its pin: put the pin low enough in the free area to leave it room.
      const free = container.clientHeight - padding.top - padding.bottom;
      map.easeTo({
        center: [pin.lon, pin.lat],
        zoom: apart ? Math.max(map.getZoom(), 14) : PHOTO_NO_CLUSTER_ZOOM,
        padding: cameraPadding(padding),
        offset: [0, Math.max(0, Math.round(262 - free / 2))],
        duration: duration(animate),
      });
      photoPopup.setLngLat([pin.lon, pin.lat]).setDOMContent(content).addTo(map);
    },
    closePhotoPopup: () => photoPopup.remove(),
    setRouteVisible(visible) {
      routeVisible = visible;
      for (const m of markers) m.getElement().style.display = visible ? '' : 'none';
      repaintTracks();
    },
    setScrub(point) {
      scrub = point;
      source('gpxv-cursor')?.setData(cursorData());
    },
    zoom: (delta) => (delta > 0 ? map.zoomIn() : map.zoomOut()),
    resize: () => map.resize(),
    closePopup: () => popup.remove(),
  };
}
