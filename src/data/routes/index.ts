// Recorded routes for the blog's route maps, drawn in a 520x400 box. Add a file and list it here.
import mexico from './mexico.json';

export type Point = [number, number];
export type Route = { viewBox: Point; path: string; start: Point; end: Point };

/** JSON arrays arrive as number[]; this checks each is a pair and gives back a typed Route. */
export function toRoute(raw: { viewBox: number[]; path: string; start: number[]; end: number[] }): Route {
  const pair = (name: string, xs: number[]): Point => {
    const [x, y] = xs;
    if (xs.length !== 2 || x === undefined || y === undefined) throw new Error(`Route ${name} must be [x, y]`);
    return [x, y];
  };
  if (!raw.path.trim()) throw new Error('Route path is empty');
  return {
    viewBox: pair('viewBox', raw.viewBox),
    path: raw.path,
    start: pair('start', raw.start),
    end: pair('end', raw.end),
  };
}

const routes: Record<string, Route> = { mexico: toRoute(mexico) };
export default routes;
