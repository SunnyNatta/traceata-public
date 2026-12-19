import { describe, expect, it } from 'vitest';
import { readAny, writeAs } from '../../src/scripts/formats/convert';
import { FORMATS } from '../../src/scripts/formats/types';
import { formatFixture } from './helpers';

const noInflate = async () => new Uint8Array();

describe('hostile names', () => {
  it.each(['hostile.kml', 'hostile.geojson', 'hostile.csv'])(
    '%s reads as text and is escaped in every output',
    async (name) => {
      const result = await readAny(new TextEncoder().encode(formatFixture(name)), name, noInflate);
      if (!result.ok) throw new Error(result.reason);
      const names = [
        ...result.doc.tracks.map((t) => t.name),
        ...result.doc.waypoints.map((w) => w.name),
        result.doc.title,
      ];
      expect(names.some((n) => n?.includes('<script>'))).toBe(true);
      for (const format of FORMATS) {
        const out = await writeAs(result.doc, format, 'Test');
        if (!('text' in out)) continue;
        const markup = format === 'kml' || format === 'gpx' || format === 'tcx';
        if (markup) {
          expect(out.text, format).not.toMatch(/<script|<img/i);
          if (format !== 'tcx') expect(out.text, format).toContain('&lt;script&gt;');
        } else if (format === 'geojson') {
          expect(() => JSON.parse(out.text)).not.toThrow();
        } else if (format === 'csv') {
          expect(out.text, format).not.toMatch(/(^|,|\n)"?[=+@]/);
        }
      }
    },
  );
});
