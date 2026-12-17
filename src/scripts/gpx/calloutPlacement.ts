// Where a chart's scrub callout sits (ChartCalloutPlacement in the app): above the sample, flipped below
// near the top of the plot, and pushed inside the plate with the tail sliding to keep pointing at the sample.

export const CALLOUT_GAP = 11;
export const CALLOUT_FLIP_ALLOWANCE = 10;
export const CALLOUT_TAIL_INSET = 9;
export const PLATE_PADDING = 12;

export type Rect = { x: number; y: number; width: number; height: number };
export type CalloutPlacement = { x: number; y: number; below: boolean; tailX: number };

export function placeCallout(
  point: { x: number; y: number },
  size: { width: number; height: number },
  plot: Rect,
  chart: Rect,
  plateInset = PLATE_PADDING,
): CalloutPlacement {
  const plate = {
    left: chart.x - plateInset,
    right: chart.x + chart.width + plateInset,
    top: chart.y - plateInset,
    bottom: chart.y + chart.height + plateInset,
  };
  const maxX = Math.max(plate.left, plate.right - size.width);
  const x = Math.min(Math.max(point.x - size.width / 2, plate.left), maxX);
  const tailX = Math.min(
    Math.max(point.x - x, CALLOUT_TAIL_INSET),
    Math.max(CALLOUT_TAIL_INSET, size.width - CALLOUT_TAIL_INSET),
  );

  const above = point.y - CALLOUT_GAP - size.height;
  const tooHigh = above < plot.y - CALLOUT_FLIP_ALLOWANCE;
  const belowY = point.y + CALLOUT_GAP;
  if (tooHigh && belowY + size.height <= plate.bottom) return { x, y: belowY, below: true, tailX };
  return { x, y: tooHigh ? Math.max(above, plate.top) : above, below: false, tailX };
}
