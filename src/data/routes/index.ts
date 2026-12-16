// Recorded routes for the blog's route maps, drawn in a 520x400 box. Add a file and list it here.
import mexico from './mexico.json';

export type Route = { viewBox: [number, number]; path: string; start: [number, number]; end: [number, number] };

export default { mexico } as Record<string, Route>;
