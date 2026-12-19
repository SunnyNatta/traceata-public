import { describe, expect, it } from 'vitest';
import { readAny } from '../../src/scripts/formats/convert';
import { readKml } from '../../src/scripts/formats/kml';
import { readCsv } from '../../src/scripts/formats/csv';
import { MAX_BYTES, readGpx } from '../../src/scripts/gpx/read';
import { createEngine, type EngineResult } from '../../src/scripts/workspace/engine';
import { fixture } from '../gpx/fixtures';
import { docOf, formatFixture } from '../formats/helpers';

function value<T>(r: EngineResult<T>): T {
  if (!r.ok) throw new Error(r.reason);
  return r.value;
}
const kmlDoc = (name = 'gx-track.kml') => docOf(readKml(formatFixture(name), name));

describe('engine with documents from other formats', () => {
  it('opens a KML document and shows it as the GPX written from it, naming its format', () => {
    const engine = createEngine();
    const s = value(engine.openDoc('gx-track.kml', kmlDoc(), 1000, 'kml'));
    expect(s.format).toBe('kml');
    expect(s.hasTrack).toBe(true);
    expect(s.status).toEqual({ steps: 0, canUndo: false, unsaved: false, lastLabel: null });
    expect(s.viewer.title).toBe('Evening ride');
    expect(s.track.lon.length).toBe(6);
  });
  it('opens a GPX as gpx', () => {
    const engine = createEngine();
    const text = fixture('home-loop.gpx');
    expect(value(engine.open('home-loop.gpx', text, text.length)).format).toBe('gpx');
  });
  it('lets a tool work on a document that was not GPX, and Download GPX writes it', () => {
    const engine = createEngine();
    value(engine.openDoc('gx-track.kml', kmlDoc(), 1000, 'kml'));
    const s = value(
      engine.apply(
        'trim',
        { from: 1, to: 2, startZone: null, endZone: null, removeTimes: false, removeSensorData: false },
        'Trimmed',
      ),
    );
    expect(s.track.lon.length).toBe(2);
    expect(s.format).toBe('kml');
    expect(readGpx(value(engine.download()).text, 'x.gpx').ok).toBe(true);
  });
  it('refuses a document over the size limit', () => {
    expect(createEngine().openDoc('x.kml', kmlDoc(), MAX_BYTES + 1, 'kml')).toEqual({ ok: false, reason: 'too-big' });
    expect(createEngine().addSourceDoc('a', 'x.kml', kmlDoc(), MAX_BYTES + 1, 'kml')).toEqual({
      ok: false,
      reason: 'too-big',
    });
  });
  it('merges a GPX with a document from another format, and keeps the format of the open file', () => {
    const engine = createEngine();
    const text = fixture('day-1.gpx');
    value(engine.open('day-1.gpx', text, text.length));
    const added = value(engine.addSourceDoc('b', 'gx.kml', kmlDoc(), 1000, 'kml'));
    expect(added.lines.length).toBeGreaterThan(0);
    const s = value(
      engine.apply(
        'merge',
        { order: ['open', 'b'], mode: 'one-track', name: 'Both', dropDuplicates: false },
        'Merged 2 files',
      ),
    );
    expect(s.status.steps).toBe(1);
    expect(s.format).toBe('gpx');
  });
  it('promotes an added document and takes its format', () => {
    const engine = createEngine();
    const text = fixture('day-1.gpx');
    value(engine.open('day-1.gpx', text, text.length));
    value(engine.addSourceDoc('b', 'gx.kml', kmlDoc(), 1000, 'kml'));
    expect(value(engine.promote('b')).format).toBe('kml');
  });
});

describe('engine export', () => {
  it('plans every format, with TCX off for a file without times', () => {
    const engine = createEngine();
    const text = fixture('no-times.gpx');
    value(engine.open('no-times.gpx', text, text.length));
    const plan = value(engine.exportPlan());
    expect(plan.tcx.available).toBe(false);
    expect(plan.kml.available).toBe(true);
  });
  it('has no plan without a file', () => {
    expect(createEngine().exportPlan()).toEqual({ ok: false, reason: 'rejected' });
  });
  it('writes the current version in a format and marks it saved, without a history step', async () => {
    const engine = createEngine();
    const text = fixture('home-loop.gpx');
    value(engine.open('home-loop.gpx', text, text.length));
    value(
      engine.apply(
        'trim',
        { from: 10, to: 30, startZone: null, endZone: null, removeTimes: false, removeSensorData: false },
        'Trimmed',
      ),
    );
    const out = value(await engine.exportAs('csv'));
    expect(out.status).toMatchObject({ steps: 1, canUndo: true, unsaved: false });
    const written = out.written;
    if (!('text' in written)) throw new Error('text');
    const back = docOf(readCsv(written.text, 'x.csv'));
    expect(back.tracks[0].segments[0].points).toHaveLength(21);
    expect(value(engine.undo()).snapshot.status.steps).toBe(0);
  });
  it('writes KMZ as bytes', async () => {
    const engine = createEngine();
    const text = fixture('home-loop.gpx');
    value(engine.open('home-loop.gpx', text, text.length));
    const { written } = value(await engine.exportAs('kmz'));
    expect('bytes' in written).toBe(true);
    if ('bytes' in written) {
      const read = await readAny(written.bytes, 'x.kmz', async (d, max) =>
        (await import('node:zlib')).inflateRawSync(d, { maxOutputLength: max }),
      );
      expect(read.ok && read.format).toBe('kmz');
    }
  });
  it('refuses TCX for a file without times, and any export without a file', async () => {
    const engine = createEngine();
    expect(await engine.exportAs('kml')).toEqual({ ok: false, reason: 'rejected' });
    const text = fixture('no-times.gpx');
    value(engine.open('no-times.gpx', text, text.length));
    expect(await engine.exportAs('tcx')).toEqual({ ok: false, reason: 'rejected' });
  });
});
