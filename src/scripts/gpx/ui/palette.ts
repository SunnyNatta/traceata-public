// MapLibre paint properties can't read CSS variables, so the colours the map needs are read once from
// the page's tokens, and again when the system theme changes.
import { parseHex, type Rgb } from '../elevationColor';
import type { SpeedBand } from '../speedBands';

export type Palette = {
  route: string;
  routeStart: string;
  routeFinish: string;
  routeCasing: string;
  navy: string;
  surfaceRaised: string;
  surfaceSunken: string;
  gold: string;
  goldInk: string;
  ink: string;
  inkFaint: string;
  coral: string;
  speed: Record<SpeedBand, string>;
  elevLow: Rgb;
  elevHigh: Rgb;
};

/** Night values, used only when a token can't be read. */
const FALLBACK = {
  '--route': '#f0c26b',
  '--route-start': '#faf7f0',
  '--route-finish': '#ee6b4d',
  '--route-casing': '#0c1220',
  '--navy': '#1b263d',
  '--surface-raised': '#24324e',
  '--surface-sunken': '#0c1220',
  '--gold': '#f0c26b',
  '--gold-ink': '#f0c26b',
  '--ink': '#faf7f0',
  '--ink-faint': '#8f9ab0',
  '--coral': '#ee6b4d',
  '--speed-fast': '#7fd6ad',
  '--speed-cruise': '#f0c26b',
  '--speed-slow': '#ee6b4d',
  '--speed-crawl': '#c4485a',
  '--speed-stopped': '#7d89a3',
  '--elev-low': '#3fb6b2',
  '--elev-high': '#f0c26b',
} as const;

/** More than one line: gold first, then the Okabe-Ito colours, which stay apart for colour-blind eyes. */
export const MULTI_TRACK_COLORS = [
  '#f0c26b',
  '#56b4e9',
  '#009e73',
  '#cc79a7',
  '#e69f00',
  '#0072b2',
  '#d55e00',
] as const;

export function readPalette(root: Element = document.documentElement): Palette {
  const style = getComputedStyle(root);
  const token = (name: keyof typeof FALLBACK): string => style.getPropertyValue(name).trim() || FALLBACK[name];
  const rgb = (name: '--elev-low' | '--elev-high'): Rgb =>
    parseHex(token(name)) ?? parseHex(FALLBACK[name]) ?? [0, 0, 0];
  return {
    route: token('--route'),
    routeStart: token('--route-start'),
    routeFinish: token('--route-finish'),
    routeCasing: token('--route-casing'),
    navy: token('--navy'),
    surfaceRaised: token('--surface-raised'),
    surfaceSunken: token('--surface-sunken'),
    gold: token('--gold'),
    goldInk: token('--gold-ink'),
    ink: token('--ink'),
    inkFaint: token('--ink-faint'),
    coral: token('--coral'),
    speed: {
      fast: token('--speed-fast'),
      cruise: token('--speed-cruise'),
      slow: token('--speed-slow'),
      crawl: token('--speed-crawl'),
      stopped: token('--speed-stopped'),
    },
    elevLow: rgb('--elev-low'),
    elevHigh: rgb('--elev-high'),
  };
}

/** The colour of line `index` when a file has several: gold first. A single line uses the route colour. */
export function lineColor(index: number, lineCount: number, palette: Palette): string {
  return lineCount <= 1 ? palette.route : (MULTI_TRACK_COLORS[index % MULTI_TRACK_COLORS.length] ?? palette.route);
}
