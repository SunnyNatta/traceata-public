// Writes positions into photos in the photo worker, one photo at a time, and lets the page stop it. The bytes are
// transferred to the worker and back; nothing leaves the device.
import { workerOptions } from '../../../i18n/ui';
import type { GpsPosition } from '../../photos/writeGps';
import type { WriteGpsReply, WriteGpsRequest } from './workerHandler';

export type GeotagWriter = {
  write(bytes: ArrayBuffer, position: GpsPosition): Promise<WriteGpsReply>;
  /** Stops the worker; a write still waiting answers `damaged`. */
  dispose(): void;
};

export function createGeotagWriter(): GeotagWriter {
  let worker: Worker | null = null;
  let jobs = 0;
  const waiting = new Map<number, (reply: WriteGpsReply) => void>();
  return {
    write(bytes, position) {
      if (!worker) {
        worker = new Worker(new URL('./worker.ts', import.meta.url), { ...workerOptions(), type: 'module' });
        worker.addEventListener('message', (event: MessageEvent<WriteGpsReply>) => {
          waiting.get(event.data.id)?.(event.data);
          waiting.delete(event.data.id);
        });
      }
      const id = ++jobs;
      const request: WriteGpsRequest = { id, type: 'write-gps', bytes, position };
      return new Promise((resolve) => {
        waiting.set(id, resolve);
        worker?.postMessage(request, [bytes]);
      });
    },
    dispose() {
      worker?.terminate();
      worker = null;
      for (const [id, resolve] of waiting) resolve({ id, ok: false, reason: 'damaged' });
      waiting.clear();
    },
  };
}
