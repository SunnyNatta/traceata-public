// What does not carry over between formats, in words the Export tab and the "Read as" toast show. These sentences
// are copy; they live here, with the rules that decide them, so one test covers both.
import type { GpxDoc } from '../gpx/document';
import { FORMAT_NAMES, type FormatId } from './types';

export const NOTHING_LOST = 'Everything in the file carries over.';

/** What each non-GPX format's reader does not keep, starting lower case so it reads after the format's name. */
const NOT_READ: Record<Exclude<FormatId, 'gpx'>, string> = {
  kml: "styles and folders aren't kept.",
  kmz: "styles, folders and images aren't kept.",
  geojson: "properties other than names, descriptions and times aren't kept.",
  tcx: "calories and other summary data aren't kept.",
  csv: "columns other than position, elevation, time and names aren't kept.",
};

const capitalise = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/** The toast after a non-GPX file opens; null for GPX. */
export function readNotice(format: FormatId, skippedPoints: number): string | null {
  if (format === 'gpx') return null;
  const skipped =
    skippedPoints > 0
      ? ` ${new Intl.NumberFormat('en').format(skippedPoints)} ${skippedPoints === 1 ? 'point without a position was' : 'points without a position were'} skipped.`
      : '';
  return `Read as ${FORMAT_NAMES[format]}. ${capitalise(NOT_READ[format])}${skipped}`;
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
  const notes: string[] = [];
  if (source !== 'gpx') notes.push(`${FORMAT_NAMES[source]} ${NOT_READ[source]}`);
  const name = FORMAT_NAMES[target];
  const has = features(doc);
  if (target !== 'gpx') {
    if (has.sensors && SENSOR_TARGETS.includes(target)) {
      notes.push(`Heart rate, cadence and other sensor data aren't kept in ${name}.`);
    }
    if ((has.sensors || has.otherExtensions) && target === 'csv') notes.push("Extensions aren't kept in CSV.");
    if (has.waypointsOrRoutes && target === 'tcx') notes.push("Waypoints and routes aren't kept in TCX.");
    if (has.partialTimes && TIME_TARGETS.includes(target)) {
      notes.push(`Times aren't kept in ${name} unless every point has one.`);
    }
  }
  return notes.length > 0 ? notes : [NOTHING_LOST];
}
