// Makes the cleaned copy of one photo off the main thread, so a 50 MB file doesn't freeze the page. The bytes come in
// and go out as transferred buffers; nothing is sent anywhere else.
import { stripAll, stripGps } from '../../photos/exif';
import type { RemoveMode } from '../../photos/rows';

export type CleanRequest = { id: number; mode: RemoveMode; bytes: ArrayBuffer };
export type CleanReply =
  { id: number; ok: true; bytes: ArrayBuffer } | { id: number; ok: false; reason: 'not-jpeg' | 'damaged' };

const scope = self as unknown as {
  onmessage: unknown;
  postMessage: (message: CleanReply, transfer?: Transferable[]) => void;
};

scope.onmessage = (event: MessageEvent<CleanRequest>) => {
  const { id, mode, bytes } = event.data;
  const result = (mode === 'location' ? stripGps : stripAll)(new Uint8Array(bytes));
  if (!result.ok) return scope.postMessage({ id, ok: false, reason: result.reason });
  scope.postMessage({ id, ok: true, bytes: result.bytes.buffer }, [result.bytes.buffer]);
};
