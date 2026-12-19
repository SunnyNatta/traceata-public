// Reads one GPX file at a time off the main thread: turns its bytes into the small summary the poster keeps and drops
// the text. The border data is loaded the first time a file arrives, so a page that never reads a file never fetches it.
import { toCountries, type Country } from '../../data/countries';
import { summarizeGpx, type FileSummary } from './summary';
import { deviceZoneOffset } from './totals';
import type { FailReason } from './files';

export type ReadRequest = { id: number; name: string; bytes: ArrayBuffer };
export type ReadReply = { id: number; result: { ok: true; summary: FileSummary } | { ok: false; reason: FailReason } };

const scope = self as unknown as {
  onmessage: unknown;
  postMessage: (message: ReadReply, transfer?: Transferable[]) => void;
};

let countries: Promise<Country[]> | null = null;
const loadCountries = () =>
  (countries ??= import('../../data/countries/countries.json').then((m) => toCountries(m.default)));

scope.onmessage = async (event: MessageEvent<ReadRequest>) => {
  const { id, name, bytes } = event.data;
  let reply: ReadReply;
  try {
    const borders = await loadCountries();
    const text = new TextDecoder().decode(bytes);
    const result = summarizeGpx(text, name, {
      countries: borders,
      random: Math.random,
      deviceOffset: deviceZoneOffset,
    });
    reply = { id, result };
  } catch {
    reply = { id, result: { ok: false, reason: 'unreadable' } };
  }
  const transfer: Transferable[] = [];
  if (reply.result.ok) {
    for (const line of reply.result.summary.lines) transfer.push(line.lon.buffer, line.lat.buffer);
  }
  scope.postMessage(reply, transfer);
};
