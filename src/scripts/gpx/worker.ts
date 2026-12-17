// Parses a GPX file off the main thread. The file never leaves the browser.
import { MAX_BYTES, readGpx, transferablesOf, type ViewerError, type WorkerMessage } from './read';

/** What the page sends: the file's bytes (transferred) and its name. */
export type WorkerRequest = { name: string; bytes: ArrayBuffer };

const scope = self as unknown as {
  onmessage: unknown;
  postMessage: (m: WorkerMessage, transfer?: Transferable[]) => void;
};

function fail(reason: ViewerError['reason']) {
  scope.postMessage({ type: 'result', response: { ok: false, reason } });
}

scope.onmessage = (event: MessageEvent<WorkerRequest>) => {
  const { name, bytes } = event.data;
  if (bytes.byteLength > MAX_BYTES) return fail('too-big');
  let text: string;
  try {
    text = new TextDecoder().decode(bytes);
  } catch {
    return fail('unreadable');
  }
  const response = readGpx(text, name);
  scope.postMessage({ type: 'result', response }, response.ok ? transferablesOf(response) : []);
};
