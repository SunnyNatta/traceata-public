// The page's side of the worker: one worker for the whole visit, requests answered in order by id.
import { workerOptions } from '../../i18n/ui';
import type { Envelope, Reply, Request } from './protocol';

export type Session = {
  request(body: Request, transfer?: Transferable[]): Promise<Reply>;
};

type Pending = { resolve(reply: Reply): void; reject(error: Error): void };

export function createSession(): Session {
  let worker: Worker | null = null;
  let nextId = 1;
  const pending = new Map<number, Pending>();

  function start(): Worker {
    const w = new Worker(new URL('./worker.ts', import.meta.url), { ...workerOptions(), type: 'module' });
    w.onmessage = (event: MessageEvent<Envelope<Reply>>) => {
      const waiting = pending.get(event.data.id);
      pending.delete(event.data.id);
      waiting?.resolve(event.data.body);
    };
    w.onerror = () => {
      const failed = [...pending.values()];
      pending.clear();
      worker = null;
      w.terminate();
      for (const p of failed) p.reject(new Error('worker'));
    };
    return w;
  }

  return {
    request(body, transfer = []) {
      worker ??= start();
      const id = nextId++;
      const w = worker;
      return new Promise<Reply>((resolve, reject) => {
        pending.set(id, { resolve, reject });
        w.postMessage({ id, body } satisfies Envelope<Request>, transfer);
      });
    },
  };
}
