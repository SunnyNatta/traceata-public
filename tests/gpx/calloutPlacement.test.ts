import { describe, expect, it } from 'vitest';
import { placeCallout } from '../../src/scripts/gpx/calloutPlacement';

const chart = { x: 12, y: 12, width: 300, height: 140 };
const plot = { x: 12, y: 12, width: 260, height: 140 };
const size = { width: 100, height: 44 };

describe('placeCallout', () => {
  it('sits above the sample, centred on it', () => {
    const p = placeCallout({ x: 150, y: 110 }, size, plot, chart);
    expect(p.below).toBe(false);
    expect(p.x).toBe(100);
    expect(p.y).toBe(110 - 11 - 44);
    expect(p.tailX).toBe(50);
  });

  it('flips below when it would rise more than 10 px above the plot', () => {
    const p = placeCallout({ x: 150, y: 20 }, size, plot, chart);
    expect(p.below).toBe(true);
    expect(p.y).toBe(31);
  });

  it('stays above, held inside the plate, when there is no room below either', () => {
    const p = placeCallout({ x: 150, y: 2 }, size, plot, { ...chart, height: 20 });
    expect(p.below).toBe(false);
    expect(p.y).toBeGreaterThanOrEqual(0);
  });

  it('is pushed inside the plate on the left and the tail keeps pointing at the sample', () => {
    const p = placeCallout({ x: 20, y: 110 }, size, plot, chart);
    expect(p.x).toBe(0);
    expect(p.tailX).toBe(20);
  });

  it('is pushed inside the plate on the right', () => {
    const p = placeCallout({ x: 310, y: 110 }, size, plot, chart);
    expect(p.x + size.width).toBe(324);
    expect(p.tailX).toBe(86);
  });

  it('keeps the tail off the rounded corner', () => {
    expect(placeCallout({ x: 0, y: 110 }, size, plot, chart).tailX).toBe(9);
  });
});
