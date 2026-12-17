import { describe, expect, it } from 'vitest';
import { CONTROLS_COLUMN, phoneInsets, sideInsets } from '../../src/scripts/gpx/mapPadding';

describe('phoneInsets', () => {
  it('keeps a 24 px gutter and clears the panel', () => {
    expect(phoneInsets({ width: 375, height: 812 }, 400)).toEqual({ top: 24, right: 24, bottom: 424, left: 24 });
  });
  it('treats a negative or non-finite cover as nothing', () => {
    expect(phoneInsets({ width: 375, height: 812 }, -5).bottom).toBe(24);
    expect(phoneInsets({ width: 375, height: 812 }, NaN).bottom).toBe(24);
  });
  it('leaves at least 32 px of map between top and bottom', () => {
    const i = phoneInsets({ width: 375, height: 300 }, 5000);
    expect(300 - i.top - i.bottom).toBeGreaterThanOrEqual(32);
  });
  it('shrinks the sides on a very narrow map', () => {
    const i = phoneInsets({ width: 50, height: 800 }, 0);
    expect(50 - i.left - i.right).toBeGreaterThanOrEqual(32);
  });
});

describe('sideInsets', () => {
  const map = { width: 1280, height: 800 };
  it('clears a leading panel and the controls on the trailing side', () => {
    expect(sideInsets(map, { panelWidth: 400, panelSide: 'leading' })).toEqual({
      top: 24,
      bottom: 24,
      left: 400 + 12 + 24,
      right: 24 + CONTROLS_COLUMN,
    });
  });
  it('clears a trailing panel and the controls on the leading side', () => {
    expect(sideInsets({ width: 900, height: 700 }, { panelWidth: 360, panelSide: 'trailing' })).toEqual({
      top: 24,
      bottom: 24,
      left: 24 + CONTROLS_COLUMN,
      right: 360 + 12 + 24,
    });
  });
  it('adds the notch inset on a phone in landscape', () => {
    const i = sideInsets(
      { width: 844, height: 390 },
      { panelWidth: 320, panelSide: 'trailing', safeLeft: 47, safeRight: 47 },
    );
    expect(i.left).toBe(47 + 24 + CONTROLS_COLUMN);
    expect(i.right).toBe(47 + 320 + 12 + 24);
  });
  it('shrinks the larger inset first when the map is too small', () => {
    const i = sideInsets({ width: 500, height: 800 }, { panelWidth: 400, panelSide: 'leading' });
    expect(500 - i.left - i.right).toBeGreaterThanOrEqual(32);
    expect(i.left).toBeLessThan(436);
  });
  it('shrinks both evenly when even that is not enough', () => {
    const i = sideInsets({ width: 100, height: 800 }, { panelWidth: 400, panelSide: 'leading' });
    expect(i.left).toBe(i.right);
    expect(100 - i.left - i.right).toBeGreaterThanOrEqual(32);
  });
  it('clears a collapsed panel card from above', () => {
    const i = sideInsets(
      { width: 1280, height: 800 },
      { panelWidth: 0, panelSide: 'leading', collapsedCardHeight: 90 },
    );
    expect(i.top).toBe(24 + 12 + 90);
    expect(i.left).toBe(12 + 24);
  });
  it('shrinks the vertical gutters on a very short map', () => {
    const i = sideInsets({ width: 1200, height: 60 }, { panelWidth: 400, panelSide: 'leading' });
    expect(60 - i.top - i.bottom).toBeGreaterThanOrEqual(0);
  });
});
