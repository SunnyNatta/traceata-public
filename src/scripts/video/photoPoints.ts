// Which of the photos the visitor added land on the route, and at which track point. Pure; the Photos mode owns the
// list and the clock, this only reads them.
import type { PhotoInfo } from '../photos/exif';
import { buildTimeIndex, placePhoto, type PlacementTrack } from '../photos/match';

export type PhotoPoint = { id: string; index: number };

/**
 * Photos placed by time (`kind: 'time'`), and photos with a position of their own that also have a time on the track
 * (`kind: 'own'` with a placement). The point is the track point the photo's time falls on, which is where the video
 * stops to show it. A track without times places none.
 */
export function photoPoints(
  entries: readonly { id: string; info: PhotoInfo }[],
  clock: { zone: number; correction: number },
  track: PlacementTrack,
  hasTimes: boolean,
): PhotoPoint[] {
  if (!hasTimes) return [];
  const index = buildTimeIndex(track.time);
  const points: PhotoPoint[] = [];
  for (const { id, info } of entries) {
    if (!info.ok) continue;
    const placed = placePhoto(
      { taken: info.taken, location: info.location },
      { zoneMinutes: clock.zone, correctionSeconds: clock.correction },
      track,
      index,
    );
    if (placed.kind === 'time') points.push({ id, index: placed.placement.index });
    else if (placed.kind === 'own' && placed.placement) points.push({ id, index: placed.placement.index });
  }
  return points;
}
