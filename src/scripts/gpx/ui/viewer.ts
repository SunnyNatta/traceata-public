// Shows a file: fills the panel, draws the charts, starts the map, keeps the layout and the framing right.
// Loaded on the first file (or when the drop card is hovered), never with the empty page.
import { layoutFor, type Layout } from '../layout';
import { PANEL_INSET, phoneInsets, sideInsets, type Insets } from '../mapPadding';
import { CARD_INSET, framingDetent, type Detent } from '../panelDetents';
import type { ViewerResult } from '../read';
import type { SpeedScale } from '../speedBands';
import { createCharts } from './charts';
import { createLists } from './lists';
import { loadMapLibre, webglWorks } from '../../map/maplibre';
import { createMapView, type MapView } from './map';
import { createPanel } from './panel';
import { readPalette } from './palette';
import { mapLabel, openedMessage, renderColoring, renderHeader, renderStats, renderUnits, renderWell } from './render';
import { createStore, need, type Mode, type State } from './state';
import type { Units } from '../format';
import type { Overlay, PhotoLayer } from '../../workspace/contract';

type Parts = ReturnType<typeof build>;
let parts: Parts | null = null;

const NO_MAP = "This browser can't draw the map, but the stats and charts are from your file.";
const TILES_FAILED = "The map tiles couldn't load right now. Your track is drawn without the background.";

function build() {
  const wrap = need<HTMLElement>(document, '[data-gpxv-wrap]');
  const stage = need<HTMLElement>(wrap, '[data-gpxv-stage]');
  const panelEl = need<HTMLElement>(stage, '[data-gpxv-panel]');
  const mapEl = need<HTMLElement>(stage, '[data-gpxv-map]');
  const controls = need<HTMLElement>(stage, '[data-gpxv-controls]');
  const note = need<HTMLElement>(stage, '[data-gpxv-map-note]');
  const noteText = need<HTMLElement>(note, '[data-gpxv-map-note-text]');
  const noteClose = need<HTMLButtonElement>(note, '[data-gpxv-map-note-close]');
  const live = need<HTMLElement>(wrap, '[data-gpxv-live]');
  const body = need<HTMLElement>(panelEl, '[data-gpxv-body]');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  const store = createStore();
  let view: MapView | null = null;
  let mapStarted: Promise<MapView | null> | null = null;
  let framed: Detent = 'half';
  let afterSettle: (() => void) | null = null;

  /** Where the route may sit on the map: clear of the panel and the controls. */
  function padding(): Insets {
    const state = store.get();
    const size = { width: mapEl.clientWidth || stage.clientWidth, height: mapEl.clientHeight || stage.clientHeight };
    if (state.layout === 'phone') {
      const h = panel.heights();
      return phoneInsets(size, h[framed] + (framed === 'full' ? 0 : CARD_INSET));
    }
    const wide = state.layout === 'side-wide';
    if (wide && state.collapsed) {
      return sideInsets(size, { panelWidth: 0, panelSide: 'leading', collapsedCardHeight: panel.headerHeight() });
    }
    const stageBox = stage.getBoundingClientRect();
    const panelBox = panelEl.getBoundingClientRect();
    const occupied = wide ? panelBox.right - stageBox.left : stageBox.right - panelBox.left;
    return sideInsets(size, {
      panelWidth: Math.max(0, occupied - PANEL_INSET),
      panelSide: wide ? 'leading' : 'trailing',
    });
  }

  const reframe = (animate: boolean) => view?.fit(padding(), animate);

  const panel = createPanel(stage, store, {
    onSettled(detent) {
      framed = framingDetent(detent, framed);
      if (detent !== 'full') reframe(true);
      const pending = afterSettle;
      afterSettle = null;
      pending?.();
    },
    onCollapsed: () => window.requestAnimationFrame(() => reframe(true)),
  });

  const lists = createLists(panelEl, {
    onLine(index) {
      const go = () => view?.fitLine(index, padding(), true);
      lowerToHalf(go);
    },
    onWaypoint(index) {
      lowerToHalf(() => view?.openWaypoint(index, padding(), true, true));
    },
  });

  /** On phones a row press lowers a full panel to half so the map shows; then it runs `then`. */
  function lowerToHalf(then: () => void) {
    const state = store.get();
    if (state.layout === 'phone' && state.detent === 'full') {
      afterSettle = then;
      store.set({ detent: 'half' });
      panel.setDetent('half', true);
      return;
    }
    then();
  }

  const charts = createCharts(panelEl, store);

  // ---- The visitor's choices -------------------------------------------------------------------

  for (const input of panelEl.querySelectorAll<HTMLInputElement>('input[name="gpxv-units"]')) {
    input.addEventListener('change', () => input.checked && store.set({ units: input.value as Units }));
  }
  for (const input of panelEl.querySelectorAll<HTMLInputElement>('input[name="gpxv-overlay"]')) {
    input.addEventListener('change', () => input.checked && store.set({ mode: input.value as Mode }));
  }
  need<HTMLSelectElement>(panelEl, '[data-gpxv-scale-select]').addEventListener('change', (e) => {
    if (e.target instanceof HTMLSelectElement) store.set({ scale: e.target.value as SpeedScale });
  });

  function paintOf(state: State) {
    return { mode: state.mode, scale: state.scale, units: state.units };
  }

  function renderFile(state: State) {
    const file = state.file;
    if (!file) return;
    renderUnits(panelEl, state.units);
    renderStats(panelEl, file, state.units);
    lists.render(file, state.units, readPalette());
    mapEl.setAttribute('aria-label', mapLabel(file, state.units));
    charts.draw();
  }

  store.subscribe((state, changed) => {
    if (!state.file) return;
    if (changed.has('units')) {
      renderFile(state);
      view?.closePopup();
      view?.repaint(paintOf(state));
    }
    if (changed.has('mode') || changed.has('scale') || changed.has('file')) {
      renderColoring(panelEl, state);
      if (!changed.has('file')) view?.repaint(paintOf(state));
      if (changed.has('scale') || changed.has('mode')) charts.draw();
    }
    if (changed.has('scrub')) {
      charts.showScrub(state.scrub);
      const series = state.scrub
        ? state.scrub.source === 'speed'
          ? state.file.speedChart
          : state.file.elevationChart
        : null;
      const i = state.scrub?.index ?? 0;
      view?.setScrub(series && state.scrub ? [series.lon[i], series.lat[i]] : null);
    }
  });

  // ---- Map controls ----------------------------------------------------------------------------

  const fullscreen = need<HTMLButtonElement>(controls, '[data-gpxv-fullscreen]');
  fullscreen.hidden = !document.fullscreenEnabled;
  for (const button of controls.querySelectorAll<HTMLButtonElement>('[data-gpxv-zoom]')) {
    button.addEventListener('click', () => view?.zoom(button.dataset.gpxvZoom === 'in' ? 1 : -1));
  }
  fullscreen.addEventListener('click', () => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void stage.requestFullscreen();
  });
  document.addEventListener('fullscreenchange', () => {
    view?.resize();
    panel.refresh();
    reframe(false);
  });
  noteClose.addEventListener('click', () => (note.hidden = true));

  // ---- Layout ----------------------------------------------------------------------------------

  function applyLayout(): Layout {
    const landscape = window.innerHeight < 500;
    stage.toggleAttribute('data-landscape', landscape);
    const layout = layoutFor(stage.clientWidth, window.innerHeight);
    if (layout !== store.get().layout) {
      store.set({ layout });
      panel.setLayout(layout);
      return layout;
    }
    return layout;
  }

  let lastLayout: Layout | null = null;
  let lastSize = '';
  new ResizeObserver(() => {
    if (!store.get().file || stage.dataset.state !== 'loaded') return;
    const layout = applyLayout();
    const size = `${stage.clientWidth}x${stage.clientHeight}`;
    if (layout !== lastLayout || size !== lastSize) {
      lastLayout = layout;
      lastSize = size;
      panel.refresh();
      view?.resize();
      reframe(false);
    }
  }).observe(stage);

  // ---- The map ---------------------------------------------------------------------------------

  function showNote(text: string, dismissible: boolean) {
    noteText.textContent = text;
    noteClose.hidden = !dismissible;
    note.hidden = false;
  }

  function ensureMap(): Promise<MapView | null> {
    mapStarted ??= createMapView(mapEl, {
      onTilesFailed: () => showNote(TILES_FAILED, true),
      onWaypoint: (i) => view?.openWaypoint(i, padding(), true, false),
      onIdle: () => stage.removeAttribute('data-loading-map'),
    }).then(
      (v) => (view = v),
      () => null,
    );
    return mapStarted;
  }

  async function startMap(file: ViewerResult) {
    if (!webglWorks()) {
      noMap();
      return;
    }
    stage.setAttribute('data-loading-map', '');
    mapEl.hidden = false;
    controls.hidden = false;
    const v = await ensureMap();
    if (!v) {
      stage.removeAttribute('data-loading-map');
      noMap();
      return;
    }
    if (store.get().file !== file) return;
    v.setFile(file, paintOf(store.get()));
    v.resize();
    v.fit(padding(), true);
  }

  function noMap() {
    stage.setAttribute('data-nomap', '');
    mapEl.hidden = true;
    controls.hidden = true;
    showNote(NO_MAP, false);
    body.prepend(note);
    if (store.get().layout === 'phone') {
      store.set({ detent: 'full' });
      panel.setDetent('full', false);
    }
  }

  function resetMapNote() {
    stage.removeAttribute('data-nomap');
    note.hidden = true;
    if (note.parentElement === body) stage.append(note);
  }

  return {
    stage,
    panelEl,
    body,
    mapEl,
    controls,
    live,
    store,
    panel,
    reduced,
    renderFile,
    startMap,
    resetMapNote,
    getView: () => view,
    fitBox: (box: [number, number, number, number]) => view?.fitBox(box, padding(), true),
    showPhoto: (id: string, content: HTMLElement) => view?.showPhoto(id, content, padding(), true),
    setFramed: (d: Detent) => (framed = d),
  };
}

/** Fetches the map code ahead of the first file, when the drop card is hovered or focused. */
export function warmMap(): void {
  if (webglWorks()) void loadMapLibre();
}

export type ShowOptions = {
  /** A redraw after an edit: the panel layout, units, scale and detent stay as the visitor left them. */
  keepView?: boolean;
  /** Steps applied to the file, for the header. */
  steps?: number;
  /** The name of the file's format for the header's kicker ("KML"); GPX when absent. */
  formatName?: string;
};

/** The visitor's units, for a mode's distances. */
export function currentUnits(): Units {
  return parts?.store.get().units ?? 'metric';
}

/** Calls `listener` when the visitor changes units; returns the way to stop. */
export function onUnitsChange(listener: (units: Units) => void): () => void {
  parts ??= build();
  return parts.store.subscribe((state, changed) => {
    if (changed.has('units')) listener(state.units);
  });
}

/** Draws a mode's overlay on the map (null clears it). */
export function setOverlay(overlay: Overlay | null): void {
  parts?.getView()?.setOverlay(overlay);
}

/** Reports each press on the map to a mode (longitude, latitude); null stops. */
export function setMapPress(handler: ((lon: number, lat: number) => void) | null): void {
  parts?.getView()?.setPressHandler(handler);
}

/** Photo pins over the map for the Photos mode; they go with the mode. */
export const photoLayer: PhotoLayer = {
  setPins: (pins) => parts?.getView()?.setPhotoPins(pins),
  onPress: (handler) => parts?.getView()?.setPhotoPress(handler),
  show: (id, content) => parts?.showPhoto(id, content),
  closePopup: () => parts?.getView()?.closePhotoPopup(),
};

/** Frames a box on the map (west, south, east, north), clear of the panel. */
export function fitBox(box: [number, number, number, number]): void {
  parts?.fitBox(box);
}

/** Hides the route while a mode draws its own overlay, and shows it again afterwards. */
export function setRouteVisible(visible: boolean): void {
  parts?.getView()?.setRouteVisible(visible);
}

/** On phones a collapsed panel rises to half, so a mode's controls are in view. */
export function raiseIfCollapsed(): void {
  const p = parts;
  if (!p) return;
  const state = p.store.get();
  if (state.layout === 'phone' && state.detent === 'collapsed') {
    p.store.set({ detent: 'half' });
    p.panel.setDetent('half', true);
  }
}

/** Shows a file, replacing any file already showing: back to Solid, no selection, the phone panel at half. */
export async function show(file: ViewerResult, fileName: string, options: ShowOptions = {}): Promise<void> {
  parts ??= build();
  const p = parts;
  if (options.keepView) {
    p.store.set({ file, fileName, scrub: null });
    renderHeader(p.panelEl, file, fileName, options.steps ?? 0, options.formatName);
    renderWell(p.panelEl, file);
    p.panelEl.toggleAttribute('data-waypoints-first', file.lines.length === 0);
    p.renderFile(p.store.get());
    p.live.textContent = openedMessage(file, fileName, p.store.get().units);
    await p.startMap(file);
    return;
  }
  p.resetMapNote();
  p.panelEl.removeAttribute('data-waypoints-first');
  p.stage.dataset.detent = 'half';
  p.store.set({
    file,
    fileName,
    mode: 'solid',
    scale: file.guessedScale,
    scrub: null,
    detent: 'half',
    collapsed: false,
  });
  const state = p.store.get();

  renderHeader(p.panelEl, file, fileName, options.steps ?? 0, options.formatName);
  renderWell(p.panelEl, file);
  if (file.lines.length === 0) p.panelEl.setAttribute('data-waypoints-first', '');

  // Layout first (the stage is showing), then everything that depends on its size.
  const layout = layoutFor(p.stage.clientWidth, window.innerHeight);
  p.stage.toggleAttribute('data-landscape', window.innerHeight < 500);
  p.store.set({ layout });
  p.panel.setLayout(layout);
  p.setFramed('half');
  p.body.scrollTop = 0;
  p.stage.scrollIntoView({ block: 'start', behavior: p.reduced.matches ? 'auto' : 'smooth' });
  // Without WebGL there is no map to look at, so a phone opens the panel at full.
  p.panel.show(layout === 'phone' && !webglWorks() ? 'full' : 'half');
  p.renderFile(p.store.get());

  p.live.textContent = openedMessage(file, fileName, state.units);
  p.panelEl.querySelector<HTMLElement>('[data-gpxv-title]')?.focus({ preventScroll: true });
  await p.startMap(file);
}

/** Back to the empty state: the file is forgotten, the map instance is kept for the next file. */
export function close(): void {
  const p = parts;
  if (!p) return;
  p.panel.closeMenu();
  p.getView()?.closePopup();
  p.panelEl.hidden = true;
  p.mapEl.hidden = true;
  p.controls.hidden = true;
  p.resetMapNote();
  p.live.textContent = '';
  if (document.fullscreenElement) void document.exitFullscreen();
  p.store.set({ file: null, scrub: null });
}
