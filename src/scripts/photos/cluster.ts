// Groups map pins that would overlap on screen. Pure: the map projects the pins to pixels and calls this again
// whenever it moves.

export type PixelPoint = { id: string; x: number; y: number };
export type PixelCluster = { ids: string[]; x: number; y: number };

/**
 * Pins closer than `radius` pixels to the first pin of a cluster join it. Measuring from that first pin (not from
 * the cluster's centre) keeps a long chain of pins from collapsing into one bubble. A cluster sits at the average of
 * its pins; clusters come out in the order of their first pin.
 */
export function clusterPoints(points: readonly PixelPoint[], radius: number): PixelCluster[] {
  const groups: { anchor: PixelPoint; members: PixelPoint[] }[] = [];
  for (const point of points) {
    const group = groups.find((g) => Math.hypot(g.anchor.x - point.x, g.anchor.y - point.y) < radius);
    if (group) group.members.push(point);
    else groups.push({ anchor: point, members: [point] });
  }
  return groups.map(({ members }) => ({
    ids: members.map((m) => m.id),
    x: members.reduce((sum, m) => sum + m.x, 0) / members.length,
    y: members.reduce((sum, m) => sum + m.y, 0) / members.length,
  }));
}
