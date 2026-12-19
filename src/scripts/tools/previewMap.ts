// A small map for tools outside the GPX workspace: lines, photo pins that cluster, start and finish markers, one
// popup. MapLibre loads here, on demand, so a page that never opens its map never fetches it (or a tile). The
// workspace has its own map (gpx/ui/map.ts); the two share the loader, the styles and the palette.
import type { GeoJSONSource, Map as MlMap, Marker, Popup } from 'maplibre-gl';
import { clusterPoints } from '../photos/cluster';
import { readPalette } from '../gpx/ui/palette';
import { loadMapLibre, STYLE_DARK, STYLE_LIGHT, webglWorks } from '../map/maplibre';

export type PreviewPin = {
  id: string;
  lon: number;
  lat: number;
  /** The pin button's accessible name. */
  label: string;
  /** A picture for the pin; without one it is a plain gold dot. `transform` is a CSS transform (a photo's rotation). */
  image?: { src: string; transform: string };
};
/** A numbered point on a route (a fuel stop): a coral marker with its number, not clustered. */
export type PreviewStop = { lon: number; lat: number; number: number; label: string };
export type PreviewLine = { coordinates: readonly (readonly [number, number])[]; color?: string };
export type Bounds = readonly [west: number, south: number, east: number, north: number];

export type PreviewMap = {
  setLines(lines: readonly PreviewLine[]): void;
  setPins(pins: readonly PreviewPin[]): void;
  setMarkers(start: readonly [number, number] | null, finish: readonly [number, number] | null): void;
  setStops(stops: readonly PreviewStop[]): void;
  /** A gold pin at the chosen place (or none), for tools that ask the visitor to point at a spot. */
  setPlace(place: readonly [number, number] | null, label: string): void;
  /** Called with the longitude and latitude when the empty map is pressed. */
  onMapPress(handler: (lon: number, lat: number) => void): void;
  /** Moves the view to a point at a zoom level, without animation. */
  jumpTo(lon: number, lat: number, zoom: number): void;
  /** Called with a pin's id when it is pressed. */
  onPress(handler: (id: string) => void): void;
  fit(bounds: Bounds): void;
  /** Opens `content` in a popup at the pin. */
  showPopup(id: string, content: HTMLElement): void;
  closePopup(): void;
  destroy(): void;
};

/** Pins closer than this many pixels join one bubble. */
const CLUSTER_RADIUS = 24;
/** Past this zoom pins stay apart, so photos taken at one spot remain reachable. */
const NO_CLUSTER_ZOOM = 17;
const FIT_PADDING = 56;
const SOURCE = 'preview-lines';

/**
 * Starts a map in `container`, or gives null when the browser has no WebGL or MapLibre can't load (the caller shows
 * its note).
 */
export async function createPreviewMap(
  container: HTMLElement,
  options: { reducedMotion: boolean },
): Promise<PreviewMap | null> {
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
      'CooperativeGesturesHandler.MacHelpText': 'Use ⌘ + scroll to zoom the map',
      'CooperativeGesturesHandler.MobileHelpText': 'Use two fingers to move the map',
    },
  });
  map.touchZoomRotate.disableRotation();
  const resizer = new ResizeObserver(() => map.resize());
  resizer.observe(container);
  const popup: Popup = new maplibregl.Popup({ closeButton: true, closeOnClick: false, maxWidth: '280px', offset: 26 });

  let lines: readonly PreviewLine[] = [];
  let pins: readonly PreviewPin[] = [];
  let ends: [readonly [number, number] | null, readonly [number, number] | null] = [null, null];
  let pressHandler: (id: string) => void = () => undefined;
  let pinMarkers: Marker[] = [];
  let endMarkers: Marker[] = [];
  let stopMarkers: Marker[] = [];
  let placeMarker: Marker | null = null;
  let mapPressHandler: (lon: number, lat: number) => void = () => undefined;

  const duration = options.reducedMotion ? 0 : 600;

  function drawLines() {
    const palette = readPalette();
    const data = {
      type: 'FeatureCollection' as const,
      features: lines.map((line) => ({
        type: 'Feature' as const,
        properties: { color: line.color ?? palette.route },
        geometry: { type: 'LineString' as const, coordinates: line.coordinates.map((c) => [...c]) },
      })),
    };
    const source = map.getSource<GeoJSONSource>(SOURCE);
    if (source) {
      source.setData(data);
      return;
    }
    if (!map.isStyleLoaded()) return;
    map.addSource(SOURCE, { type: 'geojson', data });
    map.addLayer({
      id: `${SOURCE}-casing`,
      type: 'line',
      source: SOURCE,
      layout: { 'line-join': 'round', 'line-cap': 'round' },
      paint: { 'line-color': palette.routeCasing, 'line-width': 9.5 },
    });
    map.addLayer({
      id: `${SOURCE}-line`,
      type: 'line',
      source: SOURCE,
      layout: { 'line-join': 'round', 'line-cap': 'round' },
      paint: { 'line-color': ['get', 'color'], 'line-width': 5.5 },
    });
  }

  function pinButton(pin: PreviewPin): HTMLButtonElement {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'pmap-pin';
    button.setAttribute('aria-label', pin.label);
    if (pin.image) {
      const img = document.createElement('img');
      img.alt = '';
      img.width = 32;
      img.height = 32;
      img.src = pin.image.src;
      if (pin.image.transform !== 'none') img.style.transform = pin.image.transform;
      button.append(img);
    }
    button.addEventListener('click', () => pressHandler(pin.id));
    return button;
  }

  function clusterButton(ids: string[], members: PreviewPin[]): HTMLButtonElement {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'pmap-cluster';
    button.textContent = String(ids.length);
    button.setAttribute('aria-label', `${ids.length} photos here. Zoom in.`);
    button.addEventListener('click', () => {
      const lons = members.map((m) => m.lon);
      const lats = members.map((m) => m.lat);
      map.fitBounds(
        [
          [Math.min(...lons), Math.min(...lats)],
          [Math.max(...lons), Math.max(...lats)],
        ],
        { padding: FIT_PADDING, maxZoom: NO_CLUSTER_ZOOM + 1, duration },
      );
    });
    return button;
  }

  function drawPins() {
    for (const marker of pinMarkers) marker.remove();
    pinMarkers = [];
    const byId = new Map(pins.map((p) => [p.id, p]));
    const points = pins.map((pin) => {
      const { x, y } = map.project([pin.lon, pin.lat]);
      return { id: pin.id, x, y };
    });
    const radius = map.getZoom() >= NO_CLUSTER_ZOOM ? 0 : CLUSTER_RADIUS;
    for (const cluster of clusterPoints(points, radius)) {
      const members = cluster.ids.flatMap((id) => byId.get(id) ?? []);
      const first = members[0];
      if (!first) continue;
      const element = members.length === 1 ? pinButton(first) : clusterButton(cluster.ids, members);
      const at =
        members.length === 1
          ? ([first.lon, first.lat] as [number, number])
          : (() => {
              const lngLat = map.unproject([cluster.x, cluster.y]);
              return [lngLat.lng, lngLat.lat] as [number, number];
            })();
      pinMarkers.push(new maplibregl.Marker({ element, anchor: 'center' }).setLngLat(at).addTo(map));
    }
  }

  function drawEnds() {
    for (const marker of endMarkers) marker.remove();
    endMarkers = [];
    const [start, finish] = ends;
    for (const [point, kind] of [
      [start, 'start'],
      [finish, 'finish'],
    ] as const) {
      if (!point) continue;
      const element = document.createElement('span');
      element.className = `pmap-end pmap-${kind}`;
      element.setAttribute('role', 'img');
      element.setAttribute('aria-label', kind === 'start' ? 'Start' : 'Finish');
      endMarkers.push(new maplibregl.Marker({ element, anchor: 'center' }).setLngLat([...point]).addTo(map));
    }
  }

  function drawStops(stops: readonly PreviewStop[]) {
    for (const marker of stopMarkers) marker.remove();
    stopMarkers = stops.map((stop) => {
      const element = document.createElement('span');
      element.className = 'pmap-stop';
      element.setAttribute('role', 'img');
      element.setAttribute('aria-label', stop.label);
      element.textContent = String(stop.number);
      return new maplibregl.Marker({ element, anchor: 'center' }).setLngLat([stop.lon, stop.lat]).addTo(map);
    });
  }

  // A press on the empty map closes the popup; a press on a pin opens another, so those are left alone.
  map.on('click', (event) => {
    const target = event.originalEvent.target;
    const onControl = target instanceof Element && target.closest('.pmap-pin, .pmap-cluster, .maplibregl-popup');
    if (!onControl) {
      popup.remove();
      mapPressHandler(event.lngLat.lng, event.lngLat.lat);
    }
  });
  container.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') popup.remove();
  });
  map.on('moveend', drawPins);
  map.on('zoomend', drawPins);
  // A new style (the system theme changed) drops our sources and layers, so draw them again.
  map.on('style.load', drawLines);
  // The style may still be settling when style.load fires; the first idle is when sources can be added for sure.
  map.once('idle', drawLines);
  dark.addEventListener('change', () => map.setStyle(dark.matches ? STYLE_DARK : STYLE_LIGHT));

  return {
    setLines(next) {
      lines = next;
      drawLines();
    },
    setPins(next) {
      pins = next;
      drawPins();
    },
    setMarkers(start, finish) {
      ends = [start, finish];
      drawEnds();
    },
    setStops(stops) {
      drawStops(stops);
    },
    setPlace(place, label) {
      placeMarker?.remove();
      placeMarker = null;
      if (!place) return;
      const element = document.createElement('span');
      element.className = 'pmap-place';
      element.setAttribute('role', 'img');
      element.setAttribute('aria-label', label);
      placeMarker = new maplibregl.Marker({ element, anchor: 'center' }).setLngLat([...place]).addTo(map);
    },
    onMapPress(handler) {
      mapPressHandler = handler;
    },
    jumpTo(lon, lat, zoom) {
      map.jumpTo({ center: [lon, lat], zoom });
    },
    onPress(handler) {
      pressHandler = handler;
    },
    fit(bounds) {
      const [west, south, east, north] = bounds;
      map.fitBounds(
        [
          [west, south],
          [east, north],
        ],
        { padding: FIT_PADDING, maxZoom: 15, duration },
      );
    },
    showPopup(id, content) {
      const pin = pins.find((p) => p.id === id);
      if (!pin) return;
      popup.setLngLat([pin.lon, pin.lat]).setDOMContent(content).addTo(map);
      map.easeTo({ center: [pin.lon, pin.lat], duration });
    },
    closePopup() {
      popup.remove();
    },
    destroy() {
      resizer.disconnect();
      popup.remove();
      map.remove();
    },
  };
}
