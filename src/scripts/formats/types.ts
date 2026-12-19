// What the format readers and writers share. Types and small tables only.
import type { GpxDoc } from '../gpx/document';

export const FORMATS = ['gpx', 'kml', 'kmz', 'geojson', 'tcx', 'csv'] as const;
export type FormatId = (typeof FORMATS)[number];

/** The name a visitor knows each format by. */
export const FORMAT_NAMES: Record<FormatId, string> = {
  gpx: 'GPX',
  kml: 'KML',
  kmz: 'KMZ',
  geojson: 'GeoJSON',
  tcx: 'TCX',
  csv: 'CSV',
};

export const FORMAT_EXTENSIONS: Record<FormatId, string> = {
  gpx: 'gpx',
  kml: 'kml',
  kmz: 'kmz',
  geojson: 'geojson',
  tcx: 'tcx',
  csv: 'csv',
};

export const FORMAT_MIME: Record<FormatId, string> = {
  gpx: 'application/gpx+xml',
  kml: 'application/vnd.google-earth.kml+xml',
  kmz: 'application/vnd.google-earth.kmz',
  geojson: 'application/geo+json',
  tcx: 'application/vnd.garmin.tcx+xml',
  csv: 'text/csv',
};

/** What a reader gives back: the document and how many points it had to skip, or why it could not read. */
export type ReadOutcome = { ok: true; doc: GpxDoc; skipped: number } | { ok: false; reason: 'damaged' | 'empty' };
