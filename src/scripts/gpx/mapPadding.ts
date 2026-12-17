// Where the route may sit on the map: clear of the info panel and the map controls (TrackMapEdgePadding in the app).

export type Insets = { top: number; right: number; bottom: number; left: number };

export const GUTTER = 24;
/** The smallest stretch of map the route is left with on either axis. */
export const MIN_CONTENT = 32;
/** The panel's own gap from the stage edge in the side layouts. */
export const PANEL_INSET = 12;
/** The map controls' column: both paddings and one 48 px control. */
export const CONTROLS_COLUMN = 12 * 2 + 48;

const clean = (n: number) => (Number.isFinite(n) ? Math.max(0, n) : 0);

/** Trims the larger of two insets, then both evenly, until they fit in `available`. */
function shrunk(first: number, second: number, available: number): [number, number] {
  const excess = first + second - available;
  if (excess <= 0) return [first, second];
  const gap = Math.abs(first - second);
  if (excess <= gap) return first > second ? [first - excess, second] : [first, second - excess];
  const each = Math.max(0, available) / 2;
  return [each, each];
}

/** Phone: `covered` is how much of the map's bottom the panel hides. */
export function phoneInsets(map: { width: number; height: number }, covered: number): Insets {
  const maxBottom = Math.max(0, map.height - GUTTER * 2 - MIN_CONTENT);
  const bottom = Math.min(clean(covered) + GUTTER, maxBottom);
  const top = Math.min(GUTTER, Math.max(0, map.height - bottom - MIN_CONTENT));
  const side = Math.min(GUTTER, Math.max(0, (map.width - MIN_CONTENT) / 2));
  return { top, right: side, bottom, left: side };
}

export type SideOptions = {
  panelWidth: number;
  /** Which edge the panel floats on: leading (left) in the wide layout, trailing (right) in the compact one. */
  panelSide: 'leading' | 'trailing';
  /** Extra inset on the notch side of a phone in landscape. */
  safeLeft?: number;
  safeRight?: number;
  /** A collapsed panel card: its height, so the route clears it from above. Then `panelWidth` should be 0. */
  collapsedCardHeight?: number;
};

/** Side layouts: the panel side takes the panel's width plus its gap and a gutter; the controls (always on the other side) add their column to a gutter. */
export function sideInsets(map: { width: number; height: number }, o: SideOptions): Insets {
  const panel = clean(o.panelWidth) + PANEL_INSET + GUTTER;
  const left = clean(o.safeLeft ?? 0) + (o.panelSide === 'leading' ? panel : GUTTER + CONTROLS_COLUMN);
  const right = clean(o.safeRight ?? 0) + (o.panelSide === 'trailing' ? panel : GUTTER + CONTROLS_COLUMN);
  const [l, r] = shrunk(left, right, Math.max(0, map.width - MIN_CONTENT));
  const card = o.collapsedCardHeight === undefined ? 0 : PANEL_INSET + clean(o.collapsedCardHeight);
  const [t, b] = shrunk(GUTTER + card, GUTTER, Math.max(0, map.height - MIN_CONTENT));
  return { top: t, right: r, bottom: b, left: l };
}
