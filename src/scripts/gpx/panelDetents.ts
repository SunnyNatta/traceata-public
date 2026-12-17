// Resting heights, settling and chrome of the phone info panel (TripInfoPanelDetent(s) and
// TripInfoPanelChrome in the app). Heights are CSS pixels; dragging is positive upward here
// (velocity in px/s, positive raises the panel), unlike the app's downward-positive finger.

export type Detent = 'collapsed' | 'half' | 'full';
export const DETENTS = ['collapsed', 'half', 'full'] as const satisfies readonly Detent[];

export type PanelHeights = { collapsed: number; half: number; full: number };
export type ChromeValues = { inset: number; topRadius: number; bottomRadius: number };

/** The collapsed bar is at least a grab target. */
export const MIN_COLLAPSED = 44;
/** Seconds of fling added to the drag. */
export const PROJECTION_SECONDS = 0.2;
export const CARD_INSET = 8;
export const CARD_RADIUS = 28;
export const FULL_TOP_RADIUS = 12;
/** Gap kept above the panel at full. */
export const TOP_GAP = 8;

export const MAP_CONTROLS_PADDING = 12;
export const MAP_CONTROLS_SPACING = 8;
export const MAP_CONTROL_SIDE = 48;
const MAP_CONTROL_COUNT = 3;
const MAP_CONTROLS_RESERVE =
  MAP_CONTROLS_PADDING * 2 +
  MAP_CONTROLS_SPACING +
  MAP_CONTROL_SIDE * MAP_CONTROL_COUNT +
  MAP_CONTROLS_SPACING * (MAP_CONTROL_COUNT - 1);

const finite = (n: number, fallback = 0) => (Number.isFinite(n) ? n : fallback);

/** `available` is the stage height minus the top gap; `collapsed` is the measured grabber plus header height. */
export function heights(available: number, collapsed: number): PanelHeights {
  const room = Math.max(0, finite(available));
  const requested = Number.isFinite(collapsed) ? Math.max(MIN_COLLAPSED, collapsed) : MIN_COLLAPSED;
  const c = Math.min(requested, room);
  return { collapsed: c, half: Math.min(room, Math.max(c, Math.round(room * 0.5))), full: room };
}

export function heightOf(h: PanelHeights, detent: Detent): number {
  return h[detent];
}

/**
 * The detent nearest to where the finger's flick would carry the panel. `velocity` is px/s, positive upward.
 * A tie goes the way the drag was moving; with no velocity it goes to the larger panel.
 */
export function settle(h: PanelHeights, height: number, velocity: number): Detent {
  if (!(h.collapsed < h.full)) return 'collapsed';
  const v = finite(velocity);
  const projected = Math.min(Math.max(height + v * PROJECTION_SECONDS, h.collapsed), h.full);
  const candidates: [Detent, number][] = [
    ['collapsed', h.collapsed],
    ['half', h.half],
    ['full', h.full],
  ];
  const distances = candidates.map(([, px]) => Math.abs(px - projected));
  const best = Math.min(...distances);
  const ties = candidates.filter((_, i) => Math.abs(distances[i] - best) < 0.001).sort((a, b) => a[1] - b[1]);
  if (ties.length === 1) return ties[0][0];
  return v < 0 ? ties[0][0] : ties[ties.length - 1][0];
}

/** One step toward full. */
export function raised(d: Detent): Detent {
  return d === 'collapsed' ? 'half' : 'full';
}
/** One step toward collapsed. */
export function lowered(d: Detent): Detent {
  return d === 'full' ? 'half' : 'collapsed';
}
/** The grabber button: collapsed, half, full, then back to collapsed. */
export function cycled(d: Detent): Detent {
  return d === 'collapsed' ? 'half' : d === 'half' ? 'full' : 'collapsed';
}
/** Content scrolls at half and full; collapsed shows only the header. */
export function scrollsContent(d: Detent): boolean {
  return d !== 'collapsed';
}

/** The words VoiceOver and screen readers hear for the grabber. */
export const DETENT_WORDS: Readonly<Record<Detent, string>> = {
  collapsed: 'Collapsed',
  half: 'Half height',
  full: 'Full height',
};

/** Inset and corner radii: the card at half and below, edge to edge at full, interpolated between. */
export function chromeValues(height: number, h: PanelHeights): ChromeValues {
  const span = h.full - h.half;
  let progress = 1;
  if (span > 0 && Number.isFinite(span)) {
    progress = Number.isFinite(height) ? Math.min(Math.max((height - h.half) / span, 0), 1) : height > 0 ? 1 : 0;
  }
  return {
    inset: CARD_INSET * (1 - progress),
    topRadius: CARD_RADIUS + (FULL_TOP_RADIUS - CARD_RADIUS) * progress,
    bottomRadius: CARD_RADIUS * (1 - progress),
  };
}

/** Whether a vertical drag on the content moves the panel instead of scrolling it. `dy` is positive downward. */
export function contentDragMovesPanel(detent: Detent, scrollAtTop: boolean, dy: number): boolean {
  if (!scrollsContent(detent)) return true;
  return scrollAtTop && dy > 0;
}

/** The divider under the header shows at full once the content is scrolled away from its top. */
export function showsHeaderDivider(detent: Detent, scrollAtTop: boolean): boolean {
  return detent === 'full' && !scrollAtTop;
}

/** Map controls hide at full, where no map is visible. */
export function showsMapControls(detent: Detent): boolean {
  return detent !== 'full';
}

/** Bottom lift that keeps the controls above the panel, capped so they never leave the map. */
export function mapControlsLift(covered: number, mapHeight: number): number {
  if (!Number.isFinite(covered) || !Number.isFinite(mapHeight) || mapHeight <= MAP_CONTROLS_RESERVE) return 0;
  return Math.min(Math.max(0, covered), mapHeight - MAP_CONTROLS_RESERVE);
}

/** The detent the route is framed against. Full keeps the previous framing, so it never re-frames. */
export function framingDetent(settled: Detent, previous: Detent): Detent {
  return settled === 'full' ? previous : settled;
}
