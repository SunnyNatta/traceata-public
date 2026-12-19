// Makes the cleaned copy of one photo, or a copy with a location written into it, off the main thread, so a 50 MB
// file doesn't freeze the page. The bytes come in and go out as transferred buffers; nothing is sent anywhere else.
import { stripAll, stripGps } from '../../photos/exif';
import type { RemoveMode } from '../../photos/rows';
import { writeGps, type GpsPosition } from '../../photos/writeGps';

export type CleanRequest = { id: number; mode: RemoveMode; bytes: ArrayBuffer };
export type CleanReply =
  { id: number; ok: true; bytes: ArrayBuffer } | { id: number; ok: false; reason: 'not-jpeg' | 'damaged' };

/** Write a position into the photo's EXIF (the geotag download). */
export type WriteGpsRequest = { id: number; type: 'write-gps'; bytes: ArrayBuffer; position: GpsPosition };
export type WriteGpsReply =
  { id: number; ok: true; bytes: ArrayBuffer } | { id: number; ok: false; reason: 'too-big' | 'damaged' | 'not-jpeg' };

type Request = CleanRequest | WriteGpsRequest;

const scope = self as unknown as {
  onmessage: unknown;
  postMessage: (message: CleanReply | WriteGpsReply, transfer?: Transferable[]) => void;
};

scope.onmessage = (event: MessageEvent<Request>) => {
  const request = event.data;
  const result =
    'type' in request
      ? writeGps(new Uint8Array(request.bytes), request.position)
      : (request.mode === 'location' ? stripGps : stripAll)(new Uint8Array(request.bytes));
  const { id } = request;
  if (!result.ok) return scope.postMessage({ id, ok: false, reason: result.reason });
  scope.postMessage({ id, ok: true, bytes: result.bytes.buffer }, [result.bytes.buffer]);
};
