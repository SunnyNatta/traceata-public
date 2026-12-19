// Builds a GpxDoc from what a non-GPX reader found, so every reader ends the same way (title, empty check).
import { titleFromFilename } from '../gpx/parse';
import type { DocPoint, DocRoute, DocTrack, GpxDoc } from '../gpx/document';
import type { ReadOutcome } from './types';

export type DocParts = {
  tracks: DocTrack[];
  routes: DocRoute[];
  waypoints: DocPoint[];
  /** The file's own name (a KML Document name), used for the title when no track has one. */
  name: string | null;
  filename: string;
  rootAttributes?: [string, string][];
  skipped?: number;
};

export function buildDoc(parts: DocParts): ReadOutcome {
  const tracks = parts.tracks
    .map((t) => ({ ...t, segments: t.segments.filter((s) => s.points.length > 0) }))
    .filter((t) => t.segments.length > 0);
  const routes = parts.routes.filter((r) => r.points.length > 0);
  if (tracks.length === 0 && routes.length === 0 && parts.waypoints.length === 0) return { ok: false, reason: 'empty' };
  const doc: GpxDoc = {
    version: '1.1',
    rootAttributes: parts.rootAttributes ?? [],
    metadata: { raw: null, time: null, name: parts.name, hasBounds: false },
    waypoints: parts.waypoints,
    routes,
    tracks,
    extra: '',
    title: tracks.find((t) => t.name)?.name ?? parts.name ?? titleFromFilename(parts.filename),
  };
  return { ok: true, doc, skipped: parts.skipped ?? 0 };
}

export const emptyTrack = (name: string | null): DocTrack => ({
  name,
  desc: null,
  type: null,
  segments: [],
  extra: '',
});
