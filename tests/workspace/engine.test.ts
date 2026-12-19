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

describe('engine sources and merge', () => {
  const read = (name: string) => fixture(name);
  function withSources(first: string, others: string[]) {
    const { engine } = open(first);
    others.forEach((name, i) => value(engine.addSource(`s${i}`, name, read(name), read(name).length)));
    return engine;
  }
  const order = ['open', 's0', 's1'];

  it('describes the open file as the first row', () => {
    const { engine } = open('day-1.gpx');
    const s = value(engine.openSummary());
    expect(s.title).toBe('Day 1');
    expect(s.points).toBe(6);
  });
  it('reads an added file into a summary', () => {
    const { engine } = open('day-1.gpx');
    const s = value(engine.addSource('s0', 'day-2.gpx', read('day-2.gpx'), 100));
    expect(s.title).toBe('Day 2');
    expect(s.start).toBe(Date.UTC(2026, 5, 4, 8));
  });
  it.each([
    ['not-gpx.kml', 'not-gpx'],
    ['broken.gpx', 'unreadable'],
  ])('fails an added %s as %s', (name, reason) => {
    const { engine } = open('day-1.gpx');
    expect(engine.addSource('s0', name, read(name), 10)).toEqual({ ok: false, reason });
  });
  it('refuses an added file over the size limit', () => {
    const { engine } = open('day-1.gpx');
    expect(engine.addSource('s0', 'x.gpx', '<gpx/>', MAX_BYTES + 1)).toEqual({ ok: false, reason: 'too-big' });
  });
  it('merges the open file with the sources, in the order given, into one undoable step', () => {
    const engine = withSources('day-2.gpx', ['day-1.gpx', 'day-3.gpx']);
    const s = value(
      engine.apply('merge', { order: ['s0', 'open', 's1'], mode: 'one-track', name: 'Alps trip' }, 'Merged 3 files'),
    );
    expect(s.viewer.title).toBe('Alps trip');
    expect(s.viewer.stats.pointCount).toBe(18);
    expect(s.track.segmentStarts).toEqual([0, 6, 12]);
    expect(s.track.time[0]).toBe(Date.UTC(2026, 5, 3, 8));
    expect(s.status).toMatchObject({ steps: 1, canUndo: true, unsaved: true, lastLabel: 'Merged 3 files' });
  });
  it('keeps the workspace title as the merged name for separate tracks too', () => {
    const engine = withSources('day-1.gpx', ['day-2.gpx']);
    const s = value(engine.apply('merge', { order: ['open', 's0'], mode: 'separate', name: 'Both days' }, 'x'));
    expect(s.viewer.title).toBe('Both days');
    expect(s.viewer.lines).toHaveLength(2);
  });
  it('downloads a file with one track, three segments and every extension', () => {
    const engine = withSources('day-1.gpx', ['day-2.gpx', 'day-3.gpx']);
    value(engine.apply('merge', { order, mode: 'one-track', name: 'T' }, 'x'));
    const text = value(engine.download()).text;
    const doc = parseGpxDocument(text, 't.gpx');
    expect(doc.ok && doc.doc.tracks).toHaveLength(1);
    expect(doc.ok && doc.doc.tracks[0].segments).toHaveLength(3);
    expect(text).toContain('<gpxtpx2:hr>120</gpxtpx2:hr>');
  });
  it('undoes back to the file as it was before merging', () => {
    const engine = withSources('day-1.gpx', ['day-2.gpx']);
    value(engine.apply('merge', { order: ['open', 's0'], mode: 'one-line', name: 'T' }, 'x'));
    const u = value(engine.undo());
    expect(u.snapshot.viewer.title).toBe('Day 1');
    expect(u.snapshot.viewer.stats.pointCount).toBe(6);
  });
  it('forgets the sources after Apply', () => {
    const engine = withSources('day-1.gpx', ['day-2.gpx']);
    value(engine.apply('merge', { order: ['open', 's0'], mode: 'one-line', name: 'T' }, 'x'));
    expect(engine.apply('merge', { order: ['open', 's0'], mode: 'one-line', name: 'T' }, 'x')).toEqual({
      ok: false,
      reason: 'rejected',
    });
  });
  it('rejects a merge of fewer than two files, an unknown id, bad settings or no open file', () => {
    const engine = withSources('day-1.gpx', ['day-2.gpx']);
    expect(engine.apply('merge', { order: ['open'], mode: 'one-line', name: 'T' }, 'x').ok).toBe(false);
    expect(engine.apply('merge', { order: ['open', 'nope'], mode: 'one-line', name: 'T' }, 'x').ok).toBe(false);
    expect(engine.apply('merge', { order: ['open', 's0'], mode: 'wrong', name: 'T' }, 'x').ok).toBe(false);
    expect(createEngine().apply('merge', { order: ['open', 's0'], mode: 'one-line', name: 'T' }, 'x').ok).toBe(false);
  });
  it('removes a source and clears them all', () => {
    const engine = withSources('day-1.gpx', ['day-2.gpx', 'day-3.gpx']);
    engine.removeSource('s0');
    expect(engine.apply('merge', { order: ['open', 's0'], mode: 'one-line', name: 'T' }, 'x').ok).toBe(false);
    expect(engine.apply('merge', { order: ['open', 's1'], mode: 'one-line', name: 'T' }, 'x').ok).toBe(true);
    engine.clearSources();
    expect(engine.apply('merge', { order: ['open', 's1'], mode: 'one-line', name: 'T' }, 'x').ok).toBe(false);
  });
  it('promotes a source to the open file, as when several files are dropped on an empty workspace', () => {
    const engine = createEngine();
    value(engine.addSource('a', 'day-2.gpx', read('day-2.gpx'), 10));
    value(engine.addSource('b', 'day-1.gpx', read('day-1.gpx'), 10));
    const s = value(engine.promote('b'));
    expect(s.viewer.title).toBe('Day 1');
    expect(s.status.steps).toBe(0);
    expect(engine.apply('merge', { order: ['open', 'a'], mode: 'one-track', name: 'T' }, 'x').ok).toBe(true);
  });
  it('cannot promote an unknown source', () => {
    expect(createEngine().promote('nope')).toEqual({ ok: false, reason: 'rejected' });
  });
  it('cannot describe the open file when none is open', () => {
    expect(createEngine().openSummary()).toEqual({ ok: false, reason: 'rejected' });
  });
  it('drops the sources when another file is opened or the file is closed', () => {
    const engine = withSources('day-1.gpx', ['day-2.gpx']);
    value(engine.open('day-3.gpx', read('day-3.gpx'), 10));
    expect(engine.apply('merge', { order: ['open', 's0'], mode: 'one-line', name: 'T' }, 'x').ok).toBe(false);
  });
  it('merges a waypoint-only file with a track file', () => {
    const engine = withSources('waypoints-only.gpx', ['day-1.gpx']);
    const s = value(engine.apply('merge', { order: ['open', 's0'], mode: 'one-track', name: 'T' }, 'x'));
    expect(s.hasTrack).toBe(true);
  });
});

describe('engine split', () => {
  const byDay = {
    by: 'day',
    zone: { kind: 'offset', minutes: 120 },
    gapMs: 3_600_000,
    parts: 2,
    cuts: [],
    copyWaypoints: false,
  };
  it('writes the parts as files, named by day, without touching the history', () => {
    const { engine } = open('three-days.gpx');
    value(engine.apply('trim', trimAll(40), 'Trimmed'));
    const files = value(engine.splitFiles(byDay));
    expect(files.map((f) => f.name)).toEqual([
      'Alps week-day-2026-05-13.gpx',
      'Alps week-day-2026-05-14.gpx',
      'Alps week-day-2026-05-15.gpx',
    ]);
    const undone = value(engine.undo());
    expect(undone.undone).toBe('Trimmed');
    expect(undone.snapshot.status.steps).toBe(0);
  });
  it('writes one part when asked for one', () => {
    const { engine } = open('three-days.gpx');
    expect(value(engine.splitFiles(byDay, 2)).map((f) => f.name)).toEqual(['Alps week-day-2026-05-15.gpx']);
  });
  it('rejects settings that are not Split settings and splits that make one part', () => {
    const { engine } = open('three-days.gpx');
    expect(engine.splitFiles({ by: 'nope' })).toEqual({ ok: false, reason: 'rejected' });
    expect(engine.splitFiles({ ...byDay, by: 'points' })).toEqual({ ok: false, reason: 'rejected' });
    expect(engine.splitFiles(byDay, 9)).toEqual({ ok: false, reason: 'rejected' });
  });
  it('has nothing to split before a file is open', () => {
    expect(createEngine().splitFiles(byDay)).toEqual({ ok: false, reason: 'rejected' });
  });
  it('keeps one part as a step that Undo takes back', () => {
    const { engine } = open('three-days.gpx');
    const kept = value(engine.apply('split', { settings: byDay, keep: 1 }, 'Kept part 2 of 3'));
    expect(kept.track.lon.length).toBe(9);
    expect(kept.viewer.title).toBe('Alps week – Thu, 14 May 2026');
    expect(kept.status).toMatchObject({ steps: 1, canUndo: true, unsaved: true, lastLabel: 'Kept part 2 of 3' });
    expect(value(engine.undo()).snapshot.track.lon.length).toBe(40);
  });
  it('refuses to keep a part that is not there', () => {
    const { engine } = open('three-days.gpx');
    expect(engine.apply('split', { settings: byDay, keep: 5 }, 'x')).toEqual({ ok: false, reason: 'rejected' });
  });
});

describe('engine clean', () => {
  const settings = {
    spikes: true,
    activity: 'cycling',
    stops: false,
    stopRadius: 10,
    duplicates: true,
    budget: null,
  };
  it('previews counts, the mask and both sets of numbers without touching the history', () => {
    const { engine } = open('city-spikes.gpx');
    const preview = value(engine.cleanPreview(settings));
    expect(preview.counts).toMatchObject({ spikes: 6, duplicates: 3, removed: 9 });
    expect(preview.mask.length).toBe(489);
    expect(preview.figures.points).toEqual({ before: 489, after: 480 });
    expect(preview.figures.distance.before).toBeGreaterThan(preview.figures.distance.after ?? 0);
    expect(preview.spikes).toHaveLength(6);
    expect(value(engine.download()).status.steps).toBe(0);
  });
  it('previews again after a step, from the current version', () => {
    const { engine } = open('city-spikes.gpx');
    value(engine.apply('clean', settings, 'Removed 6 spikes, 3 duplicates'));
    expect(value(engine.cleanPreview(settings)).counts.removed).toBe(0);
  });
  it('applies as a step: fewer points, the written file read again, Undo back', () => {
    const { engine } = open('city-spikes.gpx');
    const s = value(engine.apply('clean', settings, 'Removed 6 spikes, 3 duplicates'));
    expect(s.track.lon.length).toBe(480);
    expect(s.status).toMatchObject({ steps: 1, unsaved: true, lastLabel: 'Removed 6 spikes, 3 duplicates' });
    expect(s.viewer).toEqual(readGpx(value(engine.download()).text, 'city-spikes.gpx'));
    expect(value(engine.undo()).snapshot.track.lon.length).toBe(489);
  });
  it('rejects settings that are not Clean settings, and a clean that changes nothing', () => {
    const { engine } = open('home-loop.gpx');
    expect(engine.cleanPreview({ nope: true })).toEqual({ ok: false, reason: 'rejected' });
    expect(engine.apply('clean', { nope: true }, 'x')).toEqual({ ok: false, reason: 'rejected' });
    expect(engine.apply('clean', { ...settings, spikes: false, duplicates: false }, 'x')).toEqual({
      ok: false,
      reason: 'rejected',
    });
  });
  it('has nothing to preview before a file is open', () => {
    expect(createEngine().cleanPreview(settings)).toEqual({ ok: false, reason: 'rejected' });
  });
  it('reduces the points and reports the tolerance', () => {
    const { engine } = open('long-stop.gpx');
    const preview = value(engine.cleanPreview({ ...settings, spikes: false, duplicates: false, budget: 500 }));
    expect(preview.counts.reduceTo).toBeLessThanOrEqual(500);
    expect(preview.tolerance).not.toBeNull();
  });
});

describe('engine photos step', () => {
  const START = Date.UTC(2026, 5, 3, 8, 0, 0);
  const waypoints = [
    { name: 'a.jpg', time: START + 3 * 60_000 + 20_000, lon: 8.0021, lat: 46.5015, ele: 1215 },
    { name: 'b & c.jpg', time: START + 7 * 60_000, lon: 8.0035, lat: 46.5025, ele: null },
  ];

  it('reports the elevation of each point beside its time', () => {
    const s = value(open('photo-walk.gpx').result);
    expect(s.track.ele.length).toBe(22);
    expect(s.track.ele[3]).toBe(1215);
    expect(s.track.hasTimes).toBe(true);
  });
  it('adds one waypoint per photo, named by file, timed in UTC, and leaves the track alone', () => {
    const { engine } = open('photo-walk.gpx');
    const s = value(engine.apply('photos', { waypoints }, 'Added 2 photo waypoints'));
    expect(s.track.lon.length).toBe(22);
    expect(s.viewer.waypoints.map((w) => w.name)).toEqual(['a.jpg', 'b & c.jpg']);
    expect(s.status).toMatchObject({ steps: 1, canUndo: true, unsaved: true, lastLabel: 'Added 2 photo waypoints' });
    const text = value(engine.download()).text;
    expect(text).toContain('<name>a.jpg</name>');
    expect(text).toContain('<name>b &amp; c.jpg</name>');
    expect(text).toContain('<time>2026-06-03T08:03:20.000Z</time>');
    expect(text).toContain('<ele>1215.00</ele>');
  });
  it('keeps the file’s own waypoints and puts the photos after them', () => {
    const { engine, result } = open('home-loop.gpx');
    const own = value(result).viewer.waypoints.map((w) => w.name);
    expect(own.length).toBeGreaterThan(0);
    const names = value(engine.apply('photos', { waypoints }, 'Added')).viewer.waypoints.map((w) => w.name);
    expect(names).toEqual([...own, 'a.jpg', 'b & c.jpg']);
  });
  it('undoes back to no photo waypoints', () => {
    const { engine } = open('photo-walk.gpx');
    engine.apply('photos', { waypoints }, 'Added 2 photo waypoints');
    const undone = value(engine.undo());
    expect(undone.snapshot.viewer.waypoints).toEqual([]);
    expect(undone.undone).toBe('Added 2 photo waypoints');
  });
  it.each([[null], [{}], [{ waypoints: [] }], [{ waypoints: [{ name: 1 }] }]])('rejects settings %j', (settings) => {
    const { engine } = open('photo-walk.gpx');
    expect(engine.apply('photos', settings, 'x')).toEqual({ ok: false, reason: 'rejected' });
  });
});
