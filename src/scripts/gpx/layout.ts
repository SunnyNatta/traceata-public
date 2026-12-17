// Which layout the viewer stage wears (TripDetailSplitChrome.resolve in the app, with the web's breakpoints).

export type Layout = 'phone' | 'side-compact' | 'side-wide';

export const COMPACT_MIN_WIDTH = 768;
export const WIDE_MIN_WIDTH = 1100;
/** Below this viewport height a phone is in landscape and gets the side panel. */
export const MIN_PHONE_HEIGHT = 500;

export function layoutFor(stageWidth: number, viewportHeight: number): Layout {
  if (viewportHeight < MIN_PHONE_HEIGHT) return 'side-compact';
  if (stageWidth < COMPACT_MIN_WIDTH) return 'phone';
  return stageWidth < WIDE_MIN_WIDTH ? 'side-compact' : 'side-wide';
}
