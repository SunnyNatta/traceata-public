// TCX (Garmin Training Center): read into a GpxDoc, write from one. Heart rate and cadence travel as the Garmin
// TrackPointExtension a GPX carries, so they survive a trip through the workspace. Pure; runs in the worker.
import { blankPoint, type DocPoint, type DocSegment, type DocTrack, type GpxDoc } from '../gpx/document';
import { haversineMeters } from '../gpx/stats';
import { number, parseTime, validPosition } from '../gpx/xml';
import { buildDoc, emptyTrack } from './build';
import { coord7, ele2, isoTime, xmlText } from './text';
import type { ReadOutcome } from './types';
import { kid, kids, parseXml, textOf, type XmlNode } from './xmltree';

export const GARMIN_NS = 'http://www.garmin.com/xmlschemas/TrackPointExtension/v1';
const TCX_NS = 'http://www.garmin.com/xmlschemas/TrainingCenterDatabase/v2';

/** Heart rate and cadence out of a point's `extra` (source text of its extensions); null where absent. */
export function garminExtensions(extra: string): { hr: number | null; cad: number | null } {
  const value = (tag: string) => {
    const m = new RegExp(`<(?:[\\w.-]+:)?${tag}>\\s*([^<]*?)\\s*</(?:[\\w.-]+:)?${tag}>`).exec(extra);
    const n = number(m?.[1]);
    return n === null ? null : n;
  };
  return { hr: value('hr'), cad: value('cad') };
}

function extensionOf(hr: number | null, cad: number | null): string {
  if (hr === null && cad === null) return '';
  const inner = [
    hr === null ? '' : `<gpxtpx:hr>${hr}</gpxtpx:hr>`,
    cad === null ? '' : `<gpxtpx:cad>${cad}</gpxtpx:cad>`,
  ];
  return `<extensions><gpxtpx:TrackPointExtension>${inner.join('')}</gpxtpx:TrackPointExtension></extensions>`;
}

type Counter = { skipped: number; sensors: boolean };

function trackpoints(track: XmlNode, counter: Counter): DocPoint[] {
  const points: DocPoint[] = [];
  for (const tp of kids(track, 'Trackpoint')) {
    const position = kid(tp, 'Position');
    const lat = position ? number(textOf(position, 'LatitudeDegrees') ?? undefined) : null;
    const lon = position ? number(textOf(position, 'LongitudeDegrees') ?? undefined) : null;
    if (lat === null || lon === null || !validPosition(lat, lon)) {
      counter.skipped++;
      continue;
    }
    const p = blankPoint(lat, lon);
    p.ele = number(textOf(tp, 'AltitudeMeters') ?? undefined);
    const time = textOf(tp, 'Time');
    p.time = time === null ? null : parseTime(time);
    const bpm = kid(tp, 'HeartRateBpm');
    const hr = bpm ? number(textOf(bpm, 'Value') ?? undefined) : null;
    const cad = number(textOf(tp, 'Cadence') ?? undefined);
    p.extra = extensionOf(hr, cad);
    if (p.extra) counter.sensors = true;
    points.push(p);
  }
  return points;
}

export function readTcx(source: string, filename: string): ReadOutcome {
  const root = parseXml(source);
  if (!root || root.name !== 'TrainingCenterDatabase') return { ok: false, reason: 'damaged' };
  const counter: Counter = { skipped: 0, sensors: false };
  const tracks: DocTrack[] = [];
  const waypoints: DocPoint[] = [];
  for (const activity of kids(kid(root, 'Activities') ?? root, 'Activity')) {
    const name = [activity.attrs.Sport, textOf(activity, 'Id')].filter(Boolean).join(' ');
    const track = emptyTrack(name || null);
    for (const lap of kids(activity, 'Lap')) {
      const segment: DocSegment = { points: [], extra: '' };
      for (const t of kids(lap, 'Track')) segment.points.push(...trackpoints(t, counter));
      track.segments.push(segment);
    }
    tracks.push(track);
  }
  for (const course of kids(kid(root, 'Courses') ?? root, 'Course')) {
    const track = emptyTrack(textOf(course, 'Name'));
    track.segments = [{ points: kids(course, 'Track').flatMap((t) => trackpoints(t, counter)), extra: '' }];
    tracks.push(track);
    for (const cp of kids(course, 'CoursePoint')) {
      const position = kid(cp, 'Position');
      const lat = position ? number(textOf(position, 'LatitudeDegrees') ?? undefined) : null;
      const lon = position ? number(textOf(position, 'LongitudeDegrees') ?? undefined) : null;
      if (lat === null || lon === null || !validPosition(lat, lon)) continue;
      const w = blankPoint(lat, lon);
      w.name = textOf(cp, 'Name');
      w.desc = textOf(cp, 'Notes') ?? textOf(cp, 'PointType');
      const time = textOf(cp, 'Time');
      w.time = time === null ? null : parseTime(time);
      waypoints.push(w);
    }
  }
  return buildDoc({
    tracks,
    routes: [],
    waypoints,
    name: null,
    filename,
    skipped: counter.skipped,
    rootAttributes: counter.sensors ? [['xmlns:gpxtpx', GARMIN_NS]] : [],
  });
}

// ---- Writing --------------------------------------------------------------------------------------------------

/** TCX needs at least one track point and a time on every one. */
export function tcxAvailable(doc: GpxDoc): boolean {
  const points = doc.tracks.flatMap((t) => t.segments.flatMap((s) => s.points));
  return points.length > 0 && points.every((p) => p.time !== null);
}

const seconds = (ms: number) => Number((ms / 1000).toFixed(3)).toString();

function lapXml(segment: DocSegment, travelled: { meters: number }): string {
  const { points } = segment;
  const first = points[0].time ?? 0;
  const last = points[points.length - 1].time ?? first;
  const start = travelled.meters;
  const trackpoints = points.map((p, i) => {
    if (i > 0) travelled.meters += haversineMeters(points[i - 1], p);
    const { hr, cad } = garminExtensions(p.extra);
    return [
      '          <Trackpoint>',
      `            <Time>${isoTime(p.time ?? first)}</Time>`,
      `            <Position><LatitudeDegrees>${coord7(p.lat)}</LatitudeDegrees><LongitudeDegrees>${coord7(p.lon)}</LongitudeDegrees></Position>`,
      ...(p.ele === null ? [] : [`            <AltitudeMeters>${ele2(p.ele)}</AltitudeMeters>`]),
      `            <DistanceMeters>${Number(travelled.meters.toFixed(1)).toString()}</DistanceMeters>`,
      ...(hr === null ? [] : [`            <HeartRateBpm><Value>${Math.round(hr)}</Value></HeartRateBpm>`]),
      ...(cad === null ? [] : [`            <Cadence>${Math.round(cad)}</Cadence>`]),
      '          </Trackpoint>',
    ].join('\n');
  });
  return [
    `      <Lap StartTime="${isoTime(first)}">`,
    `        <TotalTimeSeconds>${seconds(last - first)}</TotalTimeSeconds>`,
    `        <DistanceMeters>${Number((travelled.meters - start).toFixed(1)).toString()}</DistanceMeters>`,
    '        <Intensity>Active</Intensity>',
    '        <TriggerMethod>Manual</TriggerMethod>',
    '        <Track>',
    ...trackpoints,
    '        </Track>',
    '      </Lap>',
  ].join('\n');
}

/** One Activity per track, one Lap per segment. Call only when `tcxAvailable(doc)`; waypoints and routes are left out. */
export function writeTcx(doc: GpxDoc): string {
  const activities = doc.tracks.flatMap((track) => {
    const segments = track.segments.filter((s) => s.points.length > 0);
    if (segments.length === 0) return [];
    const travelled = { meters: 0 };
    return [
      [
        '    <Activity Sport="Other">',
        `      <Id>${xmlText(isoTime(segments[0].points[0].time ?? 0))}</Id>`,
        ...segments.map((s) => lapXml(s, travelled)),
        '    </Activity>',
      ].join('\n'),
    ];
  });
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    `<TrainingCenterDatabase xmlns="${TCX_NS}">`,
    '  <Activities>',
    ...activities,
    '  </Activities>',
    '</TrainingCenterDatabase>',
    '',
  ].join('\n');
}
