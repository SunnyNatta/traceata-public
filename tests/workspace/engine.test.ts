import { describe, expect, it } from 'vitest';
import { parseGpxDocument } from '../../src/scripts/gpx/document';
import { MAX_BYTES, readGpx } from '../../src/scripts/gpx/read';
import { createEngine, type EngineResult } from '../../src/scripts/workspace/engine';
import type { Snapshot } from '../../src/scripts/workspace/protocol';
import { fixture, GPX_FIXTURES } from '../gpx/fixtures';

function open(name: string) {
  const engine = createEngine();
  const text = fixture(name);
  return { engine, text, result: engine.open(name, text, text.length) };
}
function value<T>(r: EngineResult<T>): T {
  if (!r.ok) throw new Error(r.reason);
  return r.value;
}
const trimAll = (count: number) => ({
  from: 0,
  to: count - 1,
  startZone: null,
  endZone: null,
  removeTimes: false,
  removeSensorData: false,
});

describe('engine open', () => {
  it('shows the opened file exactly as the viewer reads it', () => {
    const { result, text } = open('home-loop.gpx');
    expect(value(result).viewer).toEqual(readGpx(text, 'home-loop.gpx'));
  });
  it('reports the track and a clean status', () => {
    const s = value(open('home-loop.gpx').result);
    expect(s.hasTrack).toBe(true);
    expect(s.track.lon.length).toBe(58);
    expect(s.status).toEqual({ steps: 0, canUndo: false, unsaved: false, lastLabel: null });
  });
  it('says there is no track for a waypoints-only file', () => {
    expect(value(open('waypoints-only.gpx').result).hasTrack).toBe(false);
  });
  it.each([
    ['not-gpx.kml', 'not-gpx'],
    ['broken.gpx', 'unreadable'],
  ])('fails %s as %s', (name, reason) => {
    expect(open(name).result).toEqual({ ok: false, reason });
  });
  it('refuses a file over the limit', () => {
    expect(createEngine().open('x.gpx', '<gpx/>', MAX_BYTES + 1)).toEqual({ ok: false, reason: 'too-big' });
  });
});

describe('engine apply, undo and download', () => {
  it('trims, and the panel numbers are those of the written file', () => {
    const { engine } = open('home-loop.gpx');
    const s = value(engine.apply('trim', { ...trimAll(58), from: 10, to: 30 }, 'Trimmed 1 km'));
    expect(s.track.lon.length).toBe(21);
    expect(s.status).toMatchObject({ steps: 1, canUndo: true, unsaved: true, lastLabel: 'Trimmed 1 km' });
    const text = value(engine.download()).text;
    expect(s.viewer).toEqual(readGpx(text, 'home-loop.gpx'));
  });
  it('undoes back to the opened numbers', () => {
    const { engine, text } = open('home-loop.gpx');
    value(engine.apply('trim', { ...trimAll(58), from: 10, to: 30 }, 'Trimmed'));
    const u = value(engine.undo());
    expect(u.undone).toBe('Trimmed');
    expect(u.snapshot.track.lon.length).toBe(58);
    expect(u.snapshot.viewer.stats.pointCount).toBe(58);
    expect(u.snapshot.status.unsaved).toBe(false);
    expect(text.length).toBeGreaterThan(0);
  });
  it('after a no-op trim the panel shows what the downloaded file shows, for every fixture', () => {
    for (const name of [...GPX_FIXTURES, 'with-extensions.gpx', 'gpx10.gpx', 'home-loop.gpx']) {
      const { engine, result } = open(name);
      if (!result.ok) continue;
      const count = (result as { value: Snapshot }).value.track.lon.length;
      if (count < 2) continue;
      const after = value(engine.apply('trim', { ...trimAll(count), removeTimes: false }, 'x'));
      const written = value(engine.download()).text;
      expect(after.viewer).toEqual(readGpx(written, name));
    }
  });
  it('marks the download as saved', () => {
    const { engine } = open('home-loop.gpx');
    value(engine.apply('trim', { ...trimAll(58), from: 1 }, 'x'));
    const d = value(engine.download());
    expect(d.status.unsaved).toBe(false);
    expect(d.text).toContain('creator="Traceata GPX workspace (traceata.com)"');
    expect(parseGpxDocument(d.text, 'x.gpx').ok).toBe(true);
  });
  it('downloads GPX 1.1 even before any step', () => {
    const { engine } = open('gpx10.gpx');
    expect(value(engine.download()).text).toContain('<gpx version="1.1"');
  });
  it('rejects settings that do not fit, an unknown tool, and calls before a file is open', () => {
    const { engine } = open('home-loop.gpx');
    expect(engine.apply('trim', { nonsense: true }, 'x')).toEqual({ ok: false, reason: 'rejected' });
    expect(engine.apply('trim', { ...trimAll(58), from: 5, to: 5 }, 'x')).toEqual({ ok: false, reason: 'rejected' });
    expect(engine.apply('merge', {}, 'x')).toEqual({ ok: false, reason: 'rejected' });
    const fresh = createEngine();
    expect(fresh.apply('trim', trimAll(5), 'x')).toEqual({ ok: false, reason: 'rejected' });
    expect(fresh.undo()).toEqual({ ok: false, reason: 'rejected' });
    expect(fresh.download()).toEqual({ ok: false, reason: 'rejected' });
  });
  it('rejects a trim that leaves nothing', () => {
    const { engine } = open('home-loop.gpx');
    const zone = { centre: { lat: 46.5, lon: 8 }, radiusMeters: 100000 };
    expect(engine.apply('trim', { ...trimAll(58), startZone: zone }, 'x')).toEqual({ ok: false, reason: 'rejected' });
  });
  it('forgets the file on close', () => {
    const { engine } = open('home-loop.gpx');
    engine.close();
    expect(engine.download()).toEqual({ ok: false, reason: 'rejected' });
  });
});
