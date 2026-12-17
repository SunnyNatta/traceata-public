import { describe, expect, it } from 'vitest';
import {
  chromeValues,
  contentDragMovesPanel,
  cycled,
  framingDetent,
  heights,
  lowered,
  mapControlsLift,
  raised,
  settle,
  showsHeaderDivider,
  showsMapControls,
  type Detent,
} from '../../src/scripts/gpx/panelDetents';

describe('heights', () => {
  it('is half of the room, at least the collapsed bar', () => {
    expect(heights(800, 90)).toEqual({ collapsed: 90, half: 400, full: 800 });
  });
  it('raises a tiny collapsed bar to the 44 px grab target', () => {
    expect(heights(800, 10).collapsed).toBe(44);
    expect(heights(800, NaN).collapsed).toBe(44);
  });
  it('never lets half drop under collapsed', () => {
    expect(heights(200, 150)).toEqual({ collapsed: 150, half: 150, full: 200 });
  });
  it('shrinks everything on a tiny stage and survives a negative or non-finite one', () => {
    expect(heights(30, 90)).toEqual({ collapsed: 30, half: 30, full: 30 });
    expect(heights(-5, 90)).toEqual({ collapsed: 0, half: 0, full: 0 });
    expect(heights(NaN, 90).full).toBe(0);
  });
  it('rounds half to a whole pixel', () => {
    expect(heights(801, 90).half).toBe(401);
  });
});

describe('settle', () => {
  const h = { collapsed: 60, half: 300, full: 600 };
  it('settles to the nearest height when not moving', () => {
    expect(settle(h, 70, 0)).toBe('collapsed');
    expect(settle(h, 280, 0)).toBe('half');
    expect(settle(h, 590, 0)).toBe('full');
  });
  it('lets a quick flick up from collapsed reach full', () => {
    expect(settle(h, 60, 2000)).toBe('full');
  });
  it('lets a flick down from full reach collapsed', () => {
    expect(settle(h, 600, -4000)).toBe('collapsed');
  });
  it('projects 0.2 s of velocity', () => {
    // 200 + 0.2 * 300 = 260: closer to half (40) than collapsed (200)
    expect(settle(h, 200, 300)).toBe('half');
    // the same position without the flick is nearer collapsed? 200 is 140 from 60, 100 from 300
    expect(settle(h, 200, 0)).toBe('half');
    expect(settle(h, 170, 0)).toBe('collapsed');
  });
  it('breaks a tie the way the drag was moving', () => {
    // 180 is 120 from collapsed and 120 from half
    expect(settle(h, 180, 0.0001)).toBe('half');
    expect(settle(h, 180, -0.0001)).toBe('collapsed');
  });
  it('goes to the larger panel on a tie with no velocity', () => {
    expect(settle(h, 180, 0)).toBe('half');
  });
  it('clamps a drag past either end', () => {
    expect(settle(h, 5000, 0)).toBe('full');
    expect(settle(h, -50, 0)).toBe('collapsed');
  });
  it('stays collapsed when there is only one height', () => {
    expect(settle({ collapsed: 0, half: 0, full: 0 }, 0, 100)).toBe('collapsed');
  });
});

describe('steps', () => {
  it('raises one step and stops at full', () => {
    expect([raised('collapsed'), raised('half'), raised('full')]).toEqual(['half', 'full', 'full']);
  });
  it('lowers one step and stops at collapsed', () => {
    expect([lowered('full'), lowered('half'), lowered('collapsed')]).toEqual(['half', 'collapsed', 'collapsed']);
  });
  it('cycles collapsed, half, full, collapsed', () => {
    expect([cycled('collapsed'), cycled('half'), cycled('full')]).toEqual(['half', 'full', 'collapsed']);
  });
});

describe('chromeValues', () => {
  const h = { collapsed: 60, half: 300, full: 600 };
  it('is the floating card at half and below', () => {
    expect(chromeValues(300, h)).toEqual({ inset: 8, topRadius: 28, bottomRadius: 28 });
    expect(chromeValues(60, h)).toEqual({ inset: 8, topRadius: 28, bottomRadius: 28 });
  });
  it('is edge to edge at full', () => {
    expect(chromeValues(600, h)).toEqual({ inset: 0, topRadius: 12, bottomRadius: 0 });
  });
  it('interpolates between half and full', () => {
    expect(chromeValues(450, h)).toEqual({ inset: 4, topRadius: 20, bottomRadius: 14 });
  });
  it('is edge to edge when half and full are one height', () => {
    expect(chromeValues(100, { collapsed: 50, half: 100, full: 100 }).inset).toBe(0);
  });
  it('copes with a non-finite height', () => {
    expect(chromeValues(Infinity, h).inset).toBe(0);
    expect(chromeValues(-Infinity, h).inset).toBe(8);
  });
});

describe('content drag', () => {
  it.each<[Detent, boolean, number, boolean]>([
    ['collapsed', false, -10, true],
    ['collapsed', true, 10, true],
    ['half', true, 10, true],
    ['half', true, -10, false],
    ['half', false, 10, false],
    ['full', true, 10, true],
    ['full', false, 10, false],
  ])('%s, at top %s, dy %s moves the panel: %s', (detent, atTop, dy, expected) => {
    expect(contentDragMovesPanel(detent, atTop, dy)).toBe(expected);
  });
});

describe('chrome rules', () => {
  it('shows the header divider only at full while scrolled', () => {
    expect(showsHeaderDivider('full', false)).toBe(true);
    expect(showsHeaderDivider('full', true)).toBe(false);
    expect(showsHeaderDivider('half', false)).toBe(false);
  });
  it('hides the map controls at full', () => {
    expect(showsMapControls('full')).toBe(false);
    expect(showsMapControls('half')).toBe(true);
  });
  it('keeps the previous framing at full', () => {
    expect(framingDetent('full', 'half')).toBe('half');
    expect(framingDetent('collapsed', 'half')).toBe('collapsed');
  });
});

describe('mapControlsLift', () => {
  it('lifts by the covered height', () => {
    expect(mapControlsLift(300, 800)).toBe(300);
  });
  it('is capped so the controls stay on the map', () => {
    expect(mapControlsLift(790, 800)).toBeLessThan(790);
    expect(mapControlsLift(790, 800)).toBe(800 - (24 + 8 + 144 + 16));
  });
  it('is 0 on a map too short for the controls or with bad numbers', () => {
    expect(mapControlsLift(100, 100)).toBe(0);
    expect(mapControlsLift(NaN, 800)).toBe(0);
    expect(mapControlsLift(-20, 800)).toBe(0);
  });
});
