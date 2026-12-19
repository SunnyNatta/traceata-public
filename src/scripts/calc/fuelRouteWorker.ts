// Reads a GPX off the main thread for the fuel calculator: its length and the points to find a fill-up on. Nothing is
// kept and nothing leaves the worker but the answer.
import { readFuelRoute, type FuelRoute, type FuelRouteError } from '../../lib/calc/fuelRoute';

export type RouteRequest = { bytes: ArrayBuffer; filename: string };
export type RouteReply = FuelRoute | FuelRouteError;

const scope = self as unknown as {
  onmessage: unknown;
  postMessage: (message: RouteReply, transfer?: Transferable[]) => void;
};

scope.onmessage = (event: MessageEvent<RouteRequest>) => {
  const { bytes, filename } = event.data;
  const reply = readFuelRoute(new TextDecoder().decode(bytes), filename);
  scope.postMessage(reply, reply.ok ? [reply.lon.buffer, reply.lat.buffer, reply.cumulative.buffer] : []);
};
