import { describe, expect, it } from 'vitest';
import { outputFileName } from '../../src/scripts/tools/fileName';

describe('outputFileName', () => {
  it('replaces unsafe characters and adds the suffix', () => {
    expect(outputFileName('Ride: 5/12.gpx', 'edited', 'gpx')).toBe('Ride- 5-12-edited.gpx');
  });
  it('strips only the last extension', () => {
    expect(outputFileName('a.b.gpx', 'edited', 'gpx')).toBe('a.b-edited.gpx');
  });
  it('leaves out the dash for an empty suffix', () => {
    expect(outputFileName('walk.gpx', '', 'gpx')).toBe('walk.gpx');
  });
  it('collapses repeated replacements', () => {
    expect(outputFileName('a<<>>b', 'x', 'gpx')).toBe('a-b-x.gpx');
  });
  it('replaces control characters', () => {
    expect(outputFileName('a\u0001\u0002b', 'x', 'gpx')).toBe('a-b-x.gpx');
  });
  it('falls back to track when nothing is left', () => {
    expect(outputFileName('.gpx', 'edited', 'gpx')).toBe('track-edited.gpx');
    expect(outputFileName('', '', 'gpx')).toBe('track.gpx');
  });
  it('limits the base to 120 characters', () => {
    const name = outputFileName(`${'a'.repeat(300)}.gpx`, 'edited', 'gpx');
    expect(name).toBe(`${'a'.repeat(120)}-edited.gpx`);
  });
  it('never leaves markup or path characters in a hostile name', () => {
    expect(outputFileName('<b>x</b>.gpx', 'e', 'gpx')).not.toMatch(/[<>/]/);
  });
});
