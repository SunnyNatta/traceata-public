// The workspace's worker: parses the opened file twice (once for the viewer, once as an editable document), keeps the
// history of documents, applies tools and writes GPX. The file never leaves the browser.
import { readAny, type ReadAnyResult } from '../formats/convert';
import { detectFormat } from '../formats/detect';
import type { FormatId } from '../formats/types';
import { OPEN_ID } from '../gpx/merge';
import { MAX_BYTES, transferablesOf } from '../gpx/read';
import { inflateRaw } from '../tools/inflate';
import { createEngine, type EngineResult } from './engine';
import type { Envelope, Reply, Request, Snapshot } from './protocol';
import type { ReadFailure } from './messages';

const engine = createEngine();

const scope = self as unknown as {
  onmessage: unknown;
  postMessage: (m: Envelope<Reply>, transfer?: Transferable[]) => void;
};

function buffersOf(s: Snapshot): ArrayBuffer[] {
  const out = transferablesOf(s.viewer);
  for (const a of [s.track.lon, s.track.lat, s.track.time, s.track.ele, s.track.cumulative]) {
    if (a.buffer instanceof ArrayBuffer) out.push(a.buffer);
  }
  return out;
}

function reply(id: number, body: Reply, transfer: Transferable[] = []) {
  scope.postMessage({ id, body }, transfer);
}

function snapshotReply(id: number, result: EngineResult<Snapshot>, undone?: string, notice?: string | null) {
  if (!result.ok) return reply(id, { type: 'error', reason: result.reason });
  const opened = notice === undefined ? undefined : { notice };
  reply(id, { type: 'snapshot', snapshot: result.value, undone, opened }, buffersOf(result.value));
}

/** The reason code a failed read goes to the page with; the page owns the words. */
function failure(read: Extract<ReadAnyResult, { ok: false }>): { reason: ReadFailure; format?: FormatId } {
  switch (read.reason) {
    case 'unknown':
      return { reason: 'not-gpx' };
    case 'damaged':
      return { reason: 'unreadable', format: read.format };
    case 'empty':
      return { reason: 'empty', format: read.format };
    default:
      return { reason: read.reason };
  }
}

/** A file's bytes as a document: GPX goes the way it always has (its own text), everything else is read by format. */
async function readFile(
  name: string,
  buffer: ArrayBuffer,
): Promise<{ kind: 'gpx'; text: string } | { kind: 'doc'; read: ReadAnyResult }> {
  const bytes = new Uint8Array(buffer);
  if (detectFormat(bytes) === 'gpx') return { kind: 'gpx', text: new TextDecoder().decode(bytes) };
  return { kind: 'doc', read: await readAny(bytes, name, inflateRaw) };
}

scope.onmessage = async (event: MessageEvent<Envelope<Request>>) => {
  const { id, body } = event.data;
  switch (body.type) {
    case 'open': {
      if (body.bytes.byteLength > MAX_BYTES) return reply(id, { type: 'error', reason: 'too-big' });
      const file = await readFile(body.name, body.bytes).catch(() => null);
      if (!file) return reply(id, { type: 'error', reason: 'unreadable' });
      if (file.kind === 'gpx')
        return snapshotReply(id, engine.open(body.name, file.text, body.bytes.byteLength), undefined, null);
      if (!file.read.ok) return reply(id, { type: 'error', ...failure(file.read) });
      const { doc, format, notice } = file.read;
      return snapshotReply(id, engine.openDoc(body.name, doc, body.bytes.byteLength, format), undefined, notice);
    }
    case 'addSource': {
      if (body.bytes.byteLength > MAX_BYTES) return reply(id, { type: 'error', reason: 'too-big' });
      const file = await readFile(body.name, body.bytes).catch(() => null);
      if (!file) return reply(id, { type: 'error', reason: 'unreadable' });
      let result;
      if (file.kind === 'gpx') result = engine.addSource(body.id, body.name, file.text, body.bytes.byteLength);
      else if (file.read.ok) {
        result = engine.addSourceDoc(body.id, body.name, file.read.doc, body.bytes.byteLength, file.read.format);
      } else return reply(id, { type: 'error', ...failure(file.read) });
      if (!result.ok) return reply(id, { type: 'error', reason: result.reason });
      return reply(id, { type: 'source', id: body.id, summary: result.value });
    }
    case 'describeOpen': {
      const result = engine.openSummary();
      if (!result.ok) return reply(id, { type: 'error', reason: result.reason });
      return reply(id, { type: 'source', id: OPEN_ID, summary: result.value });
    }
    case 'removeSource':
      engine.removeSource(body.id);
      return reply(id, { type: 'done' });
    case 'clearSources':
      engine.clearSources();
      return reply(id, { type: 'done' });
    case 'promote':
      return snapshotReply(id, engine.promote(body.id));
    case 'apply':
      return snapshotReply(id, engine.apply(body.tool, body.settings, body.label));
    case 'undo': {
      const result = engine.undo();
      if (!result.ok) return reply(id, { type: 'error', reason: result.reason });
      return snapshotReply(id, { ok: true, value: result.value.snapshot }, result.value.undone);
    }
    case 'splitFiles': {
      const result = engine.splitFiles(body.settings, body.only);
      if (!result.ok) return reply(id, { type: 'error', reason: result.reason });
      return reply(id, { type: 'files', files: result.value });
    }
    case 'clean': {
      const result = engine.cleanPreview(body.settings);
      if (!result.ok) return reply(id, { type: 'error', reason: result.reason });
      return reply(id, { type: 'clean', preview: result.value }, [result.value.mask.buffer]);
    }
    case 'exportPlan': {
      const result = engine.exportPlan();
      if (!result.ok) return reply(id, { type: 'error', reason: result.reason });
      return reply(id, { type: 'plan', plan: result.value });
    }
    case 'export': {
      const result = await engine.exportAs(body.format);
      if (!result.ok) return reply(id, { type: 'error', reason: result.reason });
      const { written, status } = result.value;
      if ('text' in written) return reply(id, { type: 'exported', data: { text: written.text }, status });
      // A fresh copy, so the buffer sent is exactly the file (and always an ArrayBuffer).
      const bytes = new Uint8Array(written.bytes).buffer;
      return reply(id, { type: 'exported', data: { bytes }, status });
    }
    case 'download': {
      const result = engine.download();
      if (!result.ok) return reply(id, { type: 'error', reason: result.reason });
      return reply(id, { type: 'text', text: result.value.text, status: result.value.status });
    }
    case 'close':
      engine.close();
      return reply(id, { type: 'closed' });
  }
};
