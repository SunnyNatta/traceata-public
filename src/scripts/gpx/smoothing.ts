// The speed chart's smoothing (SpeedChartPolicy.smoothedSpeeds): a centred moving average over time,
// never reaching across a gap between segments.

/** Width of the centred window that keeps GPS jitter out of the line. */
export const SMOOTHING_WINDOW_SECONDS = 15;

export type SpeedInput = {
  /** Milliseconds, one per sample. */
  time: ArrayLike<number>;
  /** Metres from the start, one per sample. */
  distance: ArrayLike<number>;
  /** Samples with the same segment number belong to one gap-free run (a track segment or route). */
  segment: ArrayLike<number>;
};

/**
 * Metres per second at every sample. Each sample first gets the speed of the step that led to it
 * (the first sample of a segment takes the step after it), then the values within +/- 7.5 s are averaged.
 * A sample with no step at all (a one-point segment, or equal times) is NaN.
 */
export function smoothedSpeeds(input: SpeedInput): Float32Array {
  const n = input.time.length;
  const raw = new Float64Array(n).fill(NaN);
  for (let i = 0; i < n; i++) {
    const j = i > 0 && input.segment[i - 1] === input.segment[i] ? i - 1 : i + 1;
    if (j >= n || input.segment[j] !== input.segment[i]) continue;
    const seconds = Math.abs(input.time[i] - input.time[j]) / 1000;
    const meters = Math.abs(input.distance[i] - input.distance[j]);
    if (seconds > 0) raw[i] = meters / seconds;
  }
  const out = new Float32Array(n).fill(NaN);
  const half = (SMOOTHING_WINDOW_SECONDS / 2) * 1000;
  for (let i = 0; i < n; i++) {
    let sum = 0;
    let count = 0;
    for (let k = i; k >= 0 && input.segment[k] === input.segment[i] && input.time[i] - input.time[k] <= half; k--) {
      if (!Number.isNaN(raw[k])) {
        sum += raw[k];
        count++;
      }
    }
    for (let k = i + 1; k < n && input.segment[k] === input.segment[i] && input.time[k] - input.time[i] <= half; k++) {
      if (!Number.isNaN(raw[k])) {
        sum += raw[k];
        count++;
      }
    }
    if (count > 0) out[i] = sum / count;
  }
  return out;
}
