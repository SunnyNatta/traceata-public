import { describe, expect, it } from 'vitest';
import {
  fitSize,
  fitText,
  posterLayout,
  SIZE_IDS,
  SIZES,
  type PosterLayout,
  type Rect,
} from '../../src/scripts/poster/layout';

const bottom = (r: Rect) => r.y + r.height;
const right = (r: Rect) => r.x + r.width;
/** Every rectangle the layout hands out, top to bottom, ignoring empty ones. */
function stack(l: PosterLayout): { name: string; rect: Rect }[] {
  const parts = [
    { name: 'map', rect: l.map },
    { name: 'title', rect: l.title.rect },
    { name: 'subtitle', rect: l.subtitle.rect },
    ...l.totals.cells.map((rect, i) => ({ name: `total ${i}`, rect })),
    { name: 'countries', rect: l.countries.rect },
    { name: 'footer', rect: l.footer.rect },
  ];
  return parts.filter((p) => p.rect.height > 0);
}

describe('sizes', () => {
  it('are the exact pixel sizes of the story', () => {
    expect(SIZES).toEqual({
      square: { width: 2160, height: 2160 },
      story: { width: 1080, height: 1920 },
      print: { width: 2339, height: 3307 },
    });
  });
});

describe.each(SIZE_IDS)('posterLayout %s', (size) => {
  const { width, height } = SIZES[size];

  it('leaves a margin of 6 % of the shorter side', () => {
    const l = posterLayout(size, 6, 5);
    expect(l.margin).toBeCloseTo(0.06 * Math.min(width, height), 6);
    expect(l.map.x).toBeCloseTo(l.margin, 6);
    expect(l.map.y).toBeCloseTo(l.margin, 6);
    expect(right(l.map)).toBeCloseTo(width - l.margin, 6);
  });

  it('gives the map the top 66 % (62 % on Story) of the poster', () => {
    const l = posterLayout(size, 6, 5);
    expect(bottom(l.map) / height).toBeCloseTo(size === 'story' ? 0.62 : 0.66, 6);
  });

  it.each([0, 1, 3, 4, 6])('keeps every part inside the margins and apart, with %i totals', (count) => {
    for (const countries of [0, 1, 12]) {
      const l = posterLayout(size, count, countries);
      const parts = stack(l);
      for (const { name, rect } of parts) {
        expect(rect.x, name).toBeGreaterThanOrEqual(l.margin - 1e-6);
        expect(right(rect), name).toBeLessThanOrEqual(width - l.margin + 1e-6);
        expect(rect.y, name).toBeGreaterThanOrEqual(l.margin - 1e-6);
        expect(bottom(rect), name).toBeLessThanOrEqual(height - l.margin + 1e-6);
      }
      // Rows of totals share a line, so order by top edge and check each part ends above the next row's start.
      const sorted = [...parts].sort((a, b) => a.rect.y - b.rect.y);
      sorted.forEach((p, i) => {
        const next = sorted.slice(i + 1).find((q) => q.rect.y >= bottom(p.rect) - 1e-6 || q.rect.y > p.rect.y + 1e-6);
        if (next && next.rect.y < bottom(p.rect) - 1e-6) throw new Error(`${p.name} overlaps ${next.name}`);
      });
    }
  });

  it('puts the footer in the bottom corner, below the text block', () => {
    const l = posterLayout(size, 6, 5);
    expect(bottom(l.footer.rect)).toBeLessThanOrEqual(height - l.margin + 1e-6);
    expect(l.footer.fontSize).toBeCloseTo(0.015 * Math.min(width, height), 6);
    expect(bottom(l.countries.rect)).toBeLessThanOrEqual(l.footer.rect.y + 1e-6);
  });

  it('draws title, subtitle, totals and countries in that order', () => {
    const l = posterLayout(size, 6, 5);
    expect(l.title.rect.y).toBeGreaterThan(bottom(l.map));
    expect(l.subtitle.rect.y).toBeGreaterThanOrEqual(bottom(l.title.rect));
    expect(l.totals.cells[0].y).toBeGreaterThanOrEqual(bottom(l.subtitle.rect));
    expect(l.countries.rect.y).toBeGreaterThanOrEqual(bottom(l.totals.cells[0]));
  });

  it('has no totals cells when there are none, and no country box without countries', () => {
    const l = posterLayout(size, 0, 0);
    expect(l.totals.cells).toEqual([]);
    expect(l.countries.rect.height).toBe(0);
  });
});

describe('totals rows', () => {
  it('puts six totals on one row on Square and Print', () => {
    for (const size of ['square', 'print'] as const) {
      const l = posterLayout(size, 6, 3);
      expect(l.totals.rows).toBe(1);
      expect(new Set(l.totals.cells.map((c) => c.y)).size).toBe(1);
    }
  });

  it('wraps to two rows of three on Story', () => {
    const l = posterLayout('story', 6, 3);
    expect(l.totals.rows).toBe(2);
    expect(new Set(l.totals.cells.map((c) => c.y)).size).toBe(2);
    expect(l.totals.cells.filter((c) => c.y === l.totals.cells[0].y)).toHaveLength(3);
  });

  it('keeps Story to one row for three totals or fewer', () => {
    expect(posterLayout('story', 3, 3).totals.rows).toBe(1);
    expect(posterLayout('story', 4, 3).totals.rows).toBe(2);
  });

  it.each([
    ['square', 7, [4, 3]],
    ['print', 7, [4, 3]],
    ['story', 7, [3, 2, 2]],
    ['story', 4, [2, 2]],
    ['story', 5, [3, 2]],
  ] as const)('balances %s rows for %i totals', (size, count, perRowCounts) => {
    const l = posterLayout(size, count, 3);
    const rowYs = [...new Set(l.totals.cells.map((c) => c.y))];
    expect(rowYs.map((y) => l.totals.cells.filter((c) => c.y === y).length)).toEqual(perRowCounts);
    expect(l.totals.cells[0].width).toBeCloseTo((SIZES[size].width - 2 * l.margin) / perRowCounts[0], 6);
  });

  it('spreads fewer totals over the full width', () => {
    const l = posterLayout('square', 3, 0);
    expect(l.totals.cells[0].width).toBeCloseTo((SIZES.square.width - 2 * l.margin) / 3, 6);
  });
});

describe('fitText', () => {
  const measure = (text: string) => text.length * 10;

  it('joins names with a middle dot on one line when they fit', () => {
    expect(fitText(['Germany', 'Austria'], 500, 2, measure)).toEqual(['Germany · Austria']);
  });

  it('wraps onto a second line', () => {
    const lines = fitText(['Germany', 'Austria', 'Italy', 'Slovenia'], 170, 2, measure);
    expect(lines).toEqual(['Germany · Austria', 'Italy · Slovenia']);
  });

  it('cuts with "+ k more" when the names do not fit in two lines', () => {
    const names = ['Germany', 'Austria', 'Italy', 'Switzerland', 'Slovenia', 'Croatia'];
    const lines = fitText(names, 170, 2, measure);
    expect(lines).toHaveLength(2);
    expect(lines[1].endsWith('more')).toBe(true);
    expect(lines.every((l) => measure(l) <= 170)).toBe(true);
    const shown = lines
      .join(' · ')
      .split(' · ')
      .filter((s) => !s.startsWith('+')).length;
    const more = Number(/\+ (\d+) more/.exec(lines[1])?.[1]);
    expect(shown + more).toBe(names.length);
  });

  it('counts the hidden names exactly', () => {
    // "A · B · C · + 2 more" is 20 characters: the widest line that fits 200.
    expect(fitText(['A', 'B', 'C', 'D', 'E'], 200, 1, measure)).toEqual(['A · B · C · + 2 more']);
    expect(fitText(['A', 'B', 'C', 'D', 'E'], 160, 1, measure)).toEqual(['A · B · + 3 more']);
  });

  it('returns nothing for no names', () => {
    expect(fitText([], 100, 2, measure)).toEqual([]);
  });

  it('keeps a single name wider than the line rather than dropping it', () => {
    expect(fitText(['Democratic Republic of the Congo'], 50, 2, measure)).toEqual(['Democratic Republic of the Congo']);
  });
});

describe('fitSize', () => {
  const measure = (text: string, size: number) => text.length * size * 0.5;

  it('keeps the size when the text fits', () => {
    expect(fitSize('abcd', 100, 40, measure)).toBe(40);
  });

  it('shrinks the size in proportion when it does not', () => {
    expect(fitSize('abcdefgh', 80, 40, measure)).toBeCloseTo(20, 6);
  });

  it('keeps the size for empty text', () => {
    expect(fitSize('', 100, 40, measure)).toBe(40);
  });
});
