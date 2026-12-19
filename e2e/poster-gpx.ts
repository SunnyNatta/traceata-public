// GPX files made on the fly for the travel poster checks: a ride along a few waypoints with a point every two
// minutes, optionally without times or elevation.
export type Waypoint = [lat: number, lon: number];

export type RideOptions = { start?: string; times?: boolean; elevation?: boolean; pointsPerLeg?: number };

/** Places in three countries, so a poster made from them lists Germany, Austria and Italy in that order. */
export const MUNICH: Waypoint = [48.137, 11.575];
export const INNSBRUCK: Waypoint = [47.269, 11.404];
export const BOLZANO: Waypoint = [46.498, 11.354];
export const VERONA: Waypoint = [45.438, 10.992];
export const BERLIN: Waypoint = [52.52, 13.405];

export function rideGpx(waypoints: Waypoint[], options: RideOptions = {}): string {
  const { start = '2026-05-01T08:00:00Z', times = true, elevation = true, pointsPerLeg = 20 } = options;
  const t0 = Date.parse(start);
  const points: string[] = [];
  let n = 0;
  for (let leg = 0; leg + 1 < waypoints.length; leg++) {
    const [lat1, lon1] = waypoints[leg];
    const [lat2, lon2] = waypoints[leg + 1];
    for (let i = leg === 0 ? 0 : 1; i <= pointsPerLeg; i++) {
      const f = i / pointsPerLeg;
      // A wiggle across the line keeps most points through simplification, so each country has several.
      const lat = lat1 + (lat2 - lat1) * f + 0.002 * Math.sin(n * 1.3);
      const lon = lon1 + (lon2 - lon1) * f;
      const ele = elevation ? `<ele>${(500 + 80 * Math.sin(n / 3)).toFixed(1)}</ele>` : '';
      const time = times ? `<time>${new Date(t0 + n * 120_000).toISOString().replace('.000', '')}</time>` : '';
      points.push(`<trkpt lat="${lat.toFixed(6)}" lon="${lon.toFixed(6)}">${ele}${time}</trkpt>`);
      n++;
    }
  }
  return `<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1" creator="poster-test" xmlns="http://www.topografix.com/GPX/1/1"><trk><name>Ride</name><trkseg>${points.join('')}</trkseg></trk></gpx>`;
}

/** A Playwright file payload. */
export function gpxFile(name: string, text: string) {
  return { name, mimeType: 'application/gpx+xml', buffer: Buffer.from(text) };
}

/** Width and height from a PNG's IHDR chunk. */
export function pngSize(png: Buffer): { width: number; height: number } {
  return { width: png.readUInt32BE(16), height: png.readUInt32BE(20) };
}
