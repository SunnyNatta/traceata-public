// The workspace's worker: parses the opened file twice (once for the viewer, once as an editable document), keeps the
// history of documents, applies tools and writes GPX. The file never leaves the browser.
import { OPEN_ID } from '../gpx/merge';
import { transferablesOf } from '../gpx/read';
import { createEngine, type EngineResult } from './engine';
import type { Envelope, Reply, Request, Snapshot } from './protocol';

const engine = createEngine();

const scope = self as unknown as {
  onmessage: unknown;
  postMessage: (m: Envelope<Reply>, transfer?: Transferable[]) => void;
};

function buffersOf(s: Snapshot): ArrayBuffer[] {
  const out = transferablesOf(s.viewer);
  for (const a of [s.track.lon, s.track.lat, s.track.time, s.track.cumulative]) {
    if (a.buffer instanceof ArrayBuffer) out.push(a.buffer);
  }
  return out;
}

function reply(id: number, body: Reply, transfer: Transferable[] = []) {
  scope.postMessage({ id, body }, transfer);
}

function snapshotReply(id: number, result: EngineResult<Snapshot>, undone?: string) {
  if (!result.ok) return reply(id, { type: 'error', reason: result.reason });
  reply(id, { type: 'snapshot', snapshot: result.value, undone }, buffersOf(result.value));
}

scope.onmessage = (event: MessageEvent<Envelope<Request>>) => {
  const { id, body } = event.data;
  switch (body.type) {
    case 'open': {
      let text: string;
      try {
        text = new TextDecoder().decode(body.bytes);
      } catch {
        return reply(id, { type: 'error', reason: 'unreadable' });
      }
      return snapshotReply(id, engine.open(body.name, text, body.bytes.byteLength));
    }
    case 'addSource': {
      let text: string;
      try {
        text = new TextDecoder().decode(body.bytes);
      } catch {
        return reply(id, { type: 'error', reason: 'unreadable' });
      }
      const result = engine.addSource(body.id, body.name, text, body.bytes.byteLength);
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
