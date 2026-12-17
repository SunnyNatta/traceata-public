// Reads a chosen file into memory on the main thread, reporting progress for big ones. The bytes are then handed
// to the worker without copying. (Reading inside the worker works in most browsers, but not in every WebKit build,
// and the reading is asynchronous either way, so the page stays responsive.)

const CHUNK_PROGRESS_MS = 100;

/** The file's bytes; `onProgress` gets 0..1 at most every 100 ms while reading. */
export async function readBytes(file: Blob, onProgress?: (fraction: number) => void): Promise<ArrayBuffer> {
  if (!onProgress) return file.arrayBuffer();
  const out = new Uint8Array(file.size);
  const reader = file.stream().getReader();
  let offset = 0;
  let last = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    out.set(value, offset);
    offset += value.byteLength;
    const now = performance.now();
    if (now - last >= CHUNK_PROGRESS_MS) {
      last = now;
      onProgress(Math.min(1, offset / file.size));
    }
  }
  onProgress(1);
  return out.buffer;
}
