// Reads one more file into the worker for Merge: from the visitor's file to a row's summary. Used by the shell's
// multi-file drop and by the Merge mode. The file is read here and parsed in the worker; it never leaves the browser.
import { MAX_BYTES } from '../gpx/read';
import { readBytes } from '../tools/readFile';
import type { AddedFile } from './contract';
import type { Reply, Request } from './protocol';

type Ask = (body: Request, transfer?: Transferable[]) => Promise<Reply>;

let counter = 0;
/** A fresh id for a file added to a merge. */
export const nextSourceId = (): string => `file-${++counter}`;

/** Sends the file to the worker as a source; resolves with its summary or the reason it failed. */
export async function addSource(ask: Ask, file: File, id = nextSourceId()): Promise<AddedFile> {
  const base = { id, name: file.name, size: file.size };
  if (file.size > MAX_BYTES) return { ...base, result: { ok: false, reason: 'too-big' } };
  try {
    const bytes = await readBytes(file);
    const reply = await ask({ type: 'addSource', id, name: file.name, bytes }, [bytes]);
    if (reply.type === 'source') return { ...base, result: { ok: true, summary: reply.summary } };
    if (reply.type === 'error') return { ...base, result: { ok: false, reason: reply.reason, format: reply.format } };
  } catch {
    // falls through to unreadable
  }
  return { ...base, result: { ok: false, reason: 'unreadable' } };
}
