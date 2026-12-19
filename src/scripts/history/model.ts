// The one shape every export is read into, and the builder that validates records on the way in. Pure.
import { validPosition } from '../gpx/xml';

export type MoveType =
  'driving' | 'walking' | 'cycling' | 'bus' | 'rail' | 'flying' | 'boat' | 'running' | 'motorcycle' | 'other';

export type Visit = {
  start: number;
  end: number;
  lat: number;
  lon: number;
  placeId: string | null;
  /** The export's semantic type ("HOME", "WORK", …), if any. */
  kind: string | null;
};
export type Move = {
  start: number;
  end: number;
  type: MoveType;
  meters: number | null;
  fromLat: number;
  fromLon: number;
  toLat: number;
  toLon: number;
};
export type HistoryData = {
  /** Sorted by time. Float32 is about 1 m precise at these magnitudes: enough here, and 2 million points stay under 40 MB. */
  points: { t: Float64Array; lat: Float32Array; lon: Float32Array };
  visits: Visit[];
  moves: Move[];
  /** Records dropped for an impossible position or time. */
  skipped: number;
};

/** Times before this (2005-01-01 UTC) are not location history: the first phones that recorded it came later. */
export const EARLIEST = Date.UTC(2005, 0, 1);

const MOVE_TYPES: Record<string, MoveType> = {
  IN_PASSENGER_VEHICLE: 'driving',
  WALKING: 'walking',
  CYCLING: 'cycling',
  IN_BUS: 'bus',
  IN_TRAIN: 'rail',
  IN_SUBWAY: 'rail',
  IN_TRAM: 'rail',
  FLYING: 'flying',
  IN_FERRY: 'boat',
  SAILING: 'boat',
  RUNNING: 'running',
  MOTORCYCLING: 'motorcycle',
};

export function moveTypeOf(raw: string | undefined | null): MoveType {
  return (raw !== undefined && raw !== null ? MOVE_TYPES[raw] : undefined) ?? 'other';
}

/** Collects records, drops (and counts) the impossible ones, and sorts by time at the end. */
export class HistoryBuilder {
  private t: number[] = [];
  private lat: number[] = [];
  private lon: number[] = [];
  private visits: Visit[] = [];
  private moves: Move[] = [];
  private skipped = 0;

  constructor(private readonly now: number) {}

  private validTime(t: number) {
    return Number.isFinite(t) && t >= EARLIEST && t <= this.now;
  }
  private validAt(lat: number, lon: number) {
    return Number.isFinite(lat) && Number.isFinite(lon) && validPosition(lat, lon) && !(lat === 0 && lon === 0);
  }

  get recordCount(): number {
    return this.t.length + this.visits.length + this.moves.length;
  }

  skip(): void {
    this.skipped++;
  }

  addPoint(t: number, lat: number, lon: number): void {
    if (!this.validTime(t) || !this.validAt(lat, lon)) {
      this.skipped++;
      return;
    }
    this.t.push(t);
    this.lat.push(lat);
    this.lon.push(lon);
  }

  addVisit(v: Visit): void {
    if (!this.validTime(v.start) || !this.validTime(v.end) || v.end < v.start || !this.validAt(v.lat, v.lon)) {
      this.skipped++;
      return;
    }
    this.visits.push(v);
  }

  addMove(m: {
    start: number;
    end: number;
    type: MoveType;
    meters: number | null;
    from: LatLonLike;
    to: LatLonLike;
  }): void {
    const { from, to } = m;
    if (
      !this.validTime(m.start) ||
      !this.validTime(m.end) ||
      m.end < m.start ||
      !this.validAt(from.lat, from.lon) ||
      !this.validAt(to.lat, to.lon)
    ) {
      this.skipped++;
      return;
    }
    this.moves.push({
      start: m.start,
      end: m.end,
      type: m.type,
      meters: m.meters !== null && Number.isFinite(m.meters) && m.meters >= 0 ? m.meters : null,
      fromLat: from.lat,
      fromLon: from.lon,
      toLat: to.lat,
      toLon: to.lon,
    });
  }

  finish(): HistoryData {
    const n = this.t.length;
    let sorted = true;
    for (let i = 1; i < n; i++) {
      if (this.t[i] < this.t[i - 1]) {
        sorted = false;
        break;
      }
    }
    const t = Float64Array.from(this.t);
    const lat = Float32Array.from(this.lat);
    const lon = Float32Array.from(this.lon);
    let points = { t, lat, lon };
    if (!sorted) {
      const order = Uint32Array.from({ length: n }, (_, i) => i).sort((a, b) => t[a] - t[b]);
      points = {
        t: Float64Array.from(order, (i) => t[i]),
        lat: Float32Array.from(order, (i) => lat[i]),
        lon: Float32Array.from(order, (i) => lon[i]),
      };
    }
    return {
      points,
      visits: this.visits.toSorted((a, b) => a.start - b.start),
      moves: this.moves.toSorted((a, b) => a.start - b.start),
      skipped: this.skipped,
    };
  }
}

type LatLonLike = { lat: number; lon: number };
