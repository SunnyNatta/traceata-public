// Reads a GPX off the main thread for the daylight calculator: its first point, first date and offset. Nothing is
// kept and nothing leaves the worker but the answer.
import { readGpxStart, type GpxStart, type GpxStartError } from '../../lib/calc/daylightGpx';

export type StartRequest = { bytes: ArrayBuffer; filename: string };
export type StartReply = GpxStart | GpxStartError;

const scope = self as unknown as { onmessage: unknown; postMessage: (message: StartReply) => void };

scope.onmessage = (event: MessageEvent<StartRequest>) => {
  const { bytes, filename } = event.data;
  scope.postMessage(readGpxStart(new TextDecoder().decode(bytes), filename));
};
