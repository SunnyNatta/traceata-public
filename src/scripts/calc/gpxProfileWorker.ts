// Reads a GPX off the main thread for the calculators: its totals and elevation profile. Nothing is kept and
// nothing leaves the worker but the answer.
import { readRouteProfile, type RouteProfile, type RouteProfileError } from '../../lib/calc/gpxProfile';

export type ProfileRequest = { bytes: ArrayBuffer; filename: string };
export type ProfileReply = RouteProfile | RouteProfileError;

const scope = self as unknown as {
  onmessage: unknown;
  postMessage: (message: ProfileReply, transfer?: Transferable[]) => void;
};

scope.onmessage = (event: MessageEvent<ProfileRequest>) => {
  const { bytes, filename } = event.data;
  const reply = readRouteProfile(new TextDecoder().decode(bytes), filename);
  scope.postMessage(reply, reply.ok ? [reply.distance.buffer, reply.ele.buffer] : []);
};
