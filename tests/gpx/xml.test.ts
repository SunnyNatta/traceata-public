import { describe, expect, it } from 'vitest';
import {
  attributes,
  decode,
  escapeAttr,
  escapeText,
  local,
  number,
  parseTime,
  timeOffsetMinutes,
  TOKEN,
} from '../../src/scripts/gpx/xml';

describe('xml helpers', () => {
  it('escapes text so markup in a name stays text', () => {
    expect(escapeText('<b>A & B</b>')).toBe('&lt;b&gt;A &amp; B&lt;/b&gt;');
  });
  it('escapes attribute values, quotes included', () => {
    expect(escapeAttr('a"b\'c<&>')).toBe('a&quot;b&apos;c&lt;&amp;&gt;');
  });
  it('round-trips escaped text through decode', () => {
    const raw = `<x a="1"> & 'q'`;
    expect(decode(escapeText(raw))).toBe(raw);
  });
  it('takes the local name of a prefixed tag', () => {
    expect(local('gpxtpx:hr')).toBe('hr');
    expect(local('trkpt')).toBe('trkpt');
  });
  it('reads attributes by local name', () => {
    expect(attributes(' lat="1.5" xsi:schemaLocation=\'a b\'')).toEqual({ lat: '1.5', schemaLocation: 'a b' });
  });
  it('reads plain numbers only', () => {
    expect(number(' 12.5 ')).toBe(12.5);
    expect(number('1,5')).toBeNull();
    expect(number(undefined)).toBeNull();
  });
  it('parses zoned times and their offsets', () => {
    expect(parseTime('2026-06-03T08:00:00Z')).toBe(Date.UTC(2026, 5, 3, 8));
    expect(timeOffsetMinutes('2026-06-03T08:00:00+02:00')).toBe(120);
    expect(timeOffsetMinutes('2026-06-03T08:00:00')).toBeNull();
  });
  it('tokenises tags with a shared pattern', () => {
    TOKEN.lastIndex = 0;
    const m = TOKEN.exec('<trkpt lat="1" lon="2">');
    expect(m?.[3]).toBe('trkpt');
  });
});
