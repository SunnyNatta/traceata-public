// Raw deflate through the browser's DecompressionStream, for the entries of a KMZ. Stops as soon as the output
// passes the entry's declared size, so a small file cannot unpack into memory without limit.
import type { Inflate } from './unzip';

export const inflateRaw: Inflate = async (data, maxBytes) => {
  const stream = new Blob([new Uint8Array(data)]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
  const reader = stream.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > maxBytes) {
      await reader.cancel();
      throw new Error('too-big');
    }
    chunks.push(value);
  }
  const out = new Uint8Array(total);
  let at = 0;
  for (const chunk of chunks) {
    out.set(chunk, at);
    at += chunk.byteLength;
  }
  return out;
};
