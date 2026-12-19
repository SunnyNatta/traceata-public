// Greedy clustering of positions by distance: a position joins the first cluster whose centre is within the radius,
// else starts one. Fine for the hundreds of places a person has; not a general clusterer. Pure.
import { haversineMeters } from '../gpx/geo';

export type Cluster = { lat: number; lon: number; count: number };

export class Clusters {
  readonly list: Cluster[] = [];
  constructor(private readonly radiusMeters: number) {}

  add(lat: number, lon: number, weight = 1): Cluster {
    const near = this.nearest(lat, lon);
    if (near) {
      near.count += weight;
      return near;
    }
    const fresh = { lat, lon, count: weight };
    this.list.push(fresh);
    return fresh;
  }

  private nearest(lat: number, lon: number): Cluster | null {
    // 1 degree of latitude is about 111 km: skip the haversine for clusters clearly out of reach.
    const dLat = this.radiusMeters / 111_000;
    for (const c of this.list) {
      if (Math.abs(c.lat - lat) > dLat) continue;
      if (haversineMeters(c, { lat, lon }) <= this.radiusMeters) return c;
    }
    return null;
  }
}
