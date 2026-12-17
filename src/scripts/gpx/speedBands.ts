// The app's speed colouring (TrackSpeedBand.swift), so the map, the speed chart and the legend agree.

export type SpeedScale = 'foot' | 'cycling' | 'driving' | 'water-snow-air';
export type SpeedBand = 'fast' | 'cruise' | 'slow' | 'crawl' | 'stopped';

export const SPEED_SCALES = ['foot', 'cycling', 'driving', 'water-snow-air'] as const satisfies readonly SpeedScale[];
export const SPEED_BANDS = ['fast', 'cruise', 'slow', 'crawl', 'stopped'] as const satisfies readonly SpeedBand[];

type Thresholds = { fastAbove: number; cruiseFrom: number; slowFrom: number };

/** Kilometres per hour, from TrackSpeedBandColoring.thresholds. */
export const THRESHOLDS: Readonly<Record<SpeedScale, Thresholds>> = {
  foot: { fastAbove: 8, cruiseFrom: 5, slowFrom: 3 },
  cycling: { fastAbove: 25, cruiseFrom: 15, slowFrom: 10 },
  driving: { fastAbove: 90, cruiseFrom: 60, slowFrom: 40 },
  'water-snow-air': { fastAbove: 30, cruiseFrom: 20, slowFrom: 10 },
};

/** Speed 0, negative, not finite (or between two points with the same time) is Stopped. */
export function band(scale: SpeedScale, kmh: number): SpeedBand {
  if (!Number.isFinite(kmh) || kmh <= 0) return 'stopped';
  const t = THRESHOLDS[scale];
  if (kmh > t.fastAbove) return 'fast';
  if (kmh >= t.cruiseFrom) return 'cruise';
  if (kmh >= t.slowFrom) return 'slow';
  return 'crawl';
}

/** The CSS custom property that holds a band's colour. */
export function bandToken(b: SpeedBand): string {
  return `--speed-${b}`;
}

/** Highest point above this, with an average above {@link FLIGHT_KMH}, is a flight. */
const FLIGHT_METERS = 2000;
const FLIGHT_KMH = 150;

/** A starting scale from the file's average moving speed; the visitor's choice wins afterwards. */
export function guessScale(averageKmh: number, highestMeters: number | null): SpeedScale {
  if (highestMeters !== null && highestMeters > FLIGHT_METERS && averageKmh > FLIGHT_KMH) return 'water-snow-air';
  if (averageKmh < 7) return 'foot';
  if (averageKmh < 30) return 'cycling';
  return 'driving';
}
