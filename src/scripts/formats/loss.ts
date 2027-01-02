// What does not carry over between formats, in words the Export tab and the "Read as" toast show. The rules live
// here, the sentences in src/i18n/ui/gpx/, so one test covers both.
import { fill } from '../../i18n/copy';
import { ui } from '../../i18n/ui/gpx';
import type { GpxDoc } from '../gpx/document';
import { plural } from '../gpx/format';
import { FORMAT_NAMES, type FormatId } from './types';

export const NOTHING_LOST = ui.formats.nothingLost;

/** The toast after a non-GPX file opens; null for GPX. */
export function readNotice(format: FormatId, skippedPoints: number): string | null {
  if (format === 'gpx') return null;
  const words = ui.formats;
  const values = { format: FORMAT_NAMES[format], lost: words.readLost[format] };
  return skippedPoints > 0
    ? fill(words.readAsSkipped, { ...values, skipped: plural(words.skipped, skippedPoints) })
    : fill(words.readAs, values);
}

const SENSOR_TARGETS: readonly FormatId[] = ['kml', 'kmz', 'geojson'];
const TIME_TARGETS: readonly FormatId[] = ['kml', 'kmz', 'geojson'];

function features(doc: GpxDoc) {
  const trackPoints = doc.tracks.flatMap((t) => t.segments.flatMap((s) => s.points));
  const timed = trackPoints.filter((p) => p.time !== null).length;
  return {
    sensors: [...trackPoints, ...doc.routes.flatMap((r) => r.points), ...doc.waypoints].some((p) => p.extra !== ''),
    otherExtensions:
      doc.extra !== '' ||
      doc.tracks.some((t) => t.extra !== '' || t.segments.some((s) => s.extra !== '')) ||
      doc.routes.some((r) => r.extra !== ''),
    waypointsOrRoutes: doc.waypoints.length > 0 || doc.routes.length > 0,
    partialTimes: timed > 0 && timed < trackPoints.length,
  };
}

/** What is lost writing `doc` (opened as `source`) as `target`; `[NOTHING_LOST]` when nothing is. */
export function lossNotes(source: FormatId, target: FormatId, doc: GpxDoc): string[] {
  const words = ui.formats;
  const notes: string[] = [];
  if (source !== 'gpx') notes.push(words.sourceLost[source]);
  const format = FORMAT_NAMES[target];
  const has = features(doc);
  if (target !== 'gpx') {
    if (has.sensors && SENSOR_TARGETS.includes(target)) {
      notes.push(fill(words.sensorsLost, { format }));
    }
    if ((has.sensors || has.otherExtensions) && target === 'csv') notes.push(words.extensionsLostCsv);
    if (has.waypointsOrRoutes && target === 'tcx') notes.push(words.waypointsLostTcx);
    if (has.partialTimes && TIME_TARGETS.includes(target)) {
      notes.push(fill(words.partialTimesLost, { format }));
    }
  }
  return notes.length > 0 ? notes : [NOTHING_LOST];
}
