// Where everything goes on the poster, in pixels, for each size. Pure: no canvas, so the layout is tested for every
// size; draw.ts only paints what this says.
import { fill } from '../../i18n/copy';
import { intlTag } from '../../i18n/ui';
import { plural, ui } from '../../i18n/ui/poster';
import { number } from '../gpx/format';

export type SizeId = 'square' | 'story' | 'print';
export type Rect = { x: number; y: number; width: number; height: number };

export const SIZES = {
  square: { width: 2160, height: 2160 },
  story: { width: 1080, height: 1920 },
  /** A3 portrait at 200 dpi. */
  print: { width: 2339, height: 3307 },
} as const satisfies Record<SizeId, { width: number; height: number }>;

export const SIZE_IDS = ['square', 'story', 'print'] as const satisfies readonly SizeId[];

/** The map area's share of the poster's height. */
const MAP_SHARE: Record<SizeId, number> = { square: 0.66, print: 0.66, story: 0.62 };
/** At most this many totals per row: six, except Story where three fit the narrow width. Rows are then balanced. */
const TOTALS_PER_ROW: Record<SizeId, number> = { square: 6, print: 6, story: 3 };
const MARGIN = 0.06;
export const MAX_COUNTRY_LINES = 2;

export type PosterLayout = {
  width: number;
  height: number;
  margin: number;
  map: Rect;
  title: { rect: Rect; fontSize: number };
  subtitle: { rect: Rect; fontSize: number };
  totals: { cells: Rect[]; rows: number; perRow: number; valueSize: number; labelSize: number };
  /** The place names (countries, or regions) under the totals. */
  countries: { rect: Rect; fontSize: number; lineHeight: number; maxLines: number };
  footer: { rect: Rect; fontSize: number };
};

/** Sizes as shares of the shorter side, before the text block is scaled down to fit. */
const BASE = {
  gap: 0.012,
  title: 0.058,
  titleLine: 1.15,
  subtitle: 0.027,
  subtitleLine: 1.3,
  value: 0.044,
  label: 0.0145,
  totalsGap: 0.008,
  countries: 0.023,
  countriesLine: 1.4,
  footer: 0.015,
};

/**
 * The poster's rectangles. The map takes the top share; the text block (title, subtitle, totals, place names) flows
 * below it and is scaled down if it would not fit above the footer, so nothing overlaps at any size. Totals that need
 * more than one row are spread evenly over the rows (seven on Square: four and three, not six and one).
 */
export function posterLayout(size: SizeId, totalsCount: number, placeCount: number): PosterLayout {
  const { width, height } = SIZES[size];
  const short = Math.min(width, height);
  const margin = MARGIN * short;
  const contentWidth = width - 2 * margin;
  const mapHeight = MAP_SHARE[size] * height - margin;
  const map: Rect = { x: margin, y: margin, width: contentWidth, height: mapHeight };

  const footerSize = BASE.footer * short;
  const footerRect: Rect = {
    x: margin,
    y: height - margin - footerSize * 1.4,
    width: contentWidth,
    height: footerSize * 1.4,
  };

  const rows = totalsCount === 0 ? 0 : Math.ceil(totalsCount / TOTALS_PER_ROW[size]);
  const perRow = rows === 0 ? TOTALS_PER_ROW[size] : Math.ceil(totalsCount / rows);
  const lines = placeCount === 0 ? 0 : MAX_COUNTRY_LINES;

  const unit = (k: number) => {
    const gap = BASE.gap * short * k;
    const titleSize = BASE.title * short * k;
    const subSize = BASE.subtitle * short * k;
    const valueSize = BASE.value * short * k;
    const labelSize = BASE.label * short * k;
    const countrySize = BASE.countries * short * k;
    const rowHeight = labelSize * 1.3 + BASE.totalsGap * short * k + valueSize * 1.2;
    return {
      gap,
      titleSize,
      titleHeight: titleSize * BASE.titleLine,
      subSize,
      subHeight: subSize * BASE.subtitleLine,
      valueSize,
      labelSize,
      rowHeight,
      countrySize,
      countryLine: countrySize * BASE.countriesLine,
    };
  };
  const heightAt = (k: number) => {
    const u = unit(k);
    let h = u.titleHeight + u.gap + u.subHeight;
    if (rows > 0) h += u.gap * 2 + rows * u.rowHeight + (rows - 1) * u.gap;
    if (lines > 0) h += u.gap * 2 + lines * u.countryLine;
    return h;
  };
  const top = map.y + map.height + BASE.gap * short * 2;
  const available = footerRect.y - top - BASE.gap * short;
  const k = Math.min(1, available / heightAt(1));
  const u = unit(k);

  let y = top;
  const title = { rect: { x: margin, y, width: contentWidth, height: u.titleHeight }, fontSize: u.titleSize };
  y += u.titleHeight + u.gap;
  const subtitle = { rect: { x: margin, y, width: contentWidth, height: u.subHeight }, fontSize: u.subSize };
  y += u.subHeight;

  const cells: Rect[] = [];
  if (rows > 0) {
    y += u.gap * 2;
    for (let r = 0; r < rows; r++) {
      // The first rows take one more when the totals don't divide evenly (seven over three rows: 3, 2, 2).
      const inRow = Math.floor(totalsCount / rows) + (r < totalsCount % rows ? 1 : 0);
      const cellWidth = contentWidth / perRow;
      for (let c = 0; c < inRow; c++) {
        cells.push({ x: margin + c * cellWidth, y, width: cellWidth, height: u.rowHeight });
      }
      y += u.rowHeight + u.gap;
    }
    y -= u.gap;
  }
  let countriesRect: Rect = { x: margin, y, width: contentWidth, height: 0 };
  if (lines > 0) {
    y += u.gap * 2;
    countriesRect = { x: margin, y, width: contentWidth, height: lines * u.countryLine };
  }

  return {
    width,
    height,
    margin,
    map,
    title,
    subtitle,
    totals: { cells, rows, perRow, valueSize: u.valueSize, labelSize: u.labelSize },
    countries: { rect: countriesRect, fontSize: u.countrySize, lineHeight: u.countryLine, maxLines: MAX_COUNTRY_LINES },
    footer: { rect: footerRect, fontSize: footerSize },
  };
}

export type Measure = (text: string) => number;

/** "+ 3 more", in the page's language. */
const moreText = (n: number) => fill(plural(ui.more, n), { n: number(n, 0, intlTag()) });

/**
 * Names joined with " · " that fit in `maxLines` lines of `maxWidth`, cut with "+ k more" when they don't. The
 * measure function is passed in so no canvas is needed. Returns the lines to draw.
 */
export function fitText(names: readonly string[], maxWidth: number, maxLines: number, measure: Measure): string[] {
  const separator = ' · ';
  const lines: string[] = [];
  let index = 0;
  while (index < names.length && lines.length < maxLines) {
    let line = '';
    while (index < names.length) {
      const next = line ? `${line}${separator}${names[index]}` : names[index];
      const last = lines.length === maxLines - 1;
      const rest = names.length - index - 1;
      // On the last line, leave room for "+ k more" when anything would be left over.
      const withMore = last && rest > 0 ? `${next}${separator}${moreText(rest)}` : next;
      if (measure(withMore) > maxWidth && line) break;
      line = next;
      index++;
    }
    lines.push(line);
  }
  if (index < names.length) {
    const hidden = names.length - index;
    const last = lines.length - 1;
    lines[last] = `${lines[last]}${separator}${moreText(hidden)}`;
  }
  return lines;
}

/** The largest font size, at most `size`, at which `text` is no wider than `maxWidth`; `measure` takes the size. */
export function fitSize(
  text: string,
  maxWidth: number,
  size: number,
  measure: (text: string, size: number) => number,
): number {
  const width = measure(text, size);
  return width <= maxWidth || width === 0 ? size : (size * maxWidth) / width;
}
