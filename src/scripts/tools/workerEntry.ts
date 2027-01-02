// The first thing every worker runs. A worker's code imports the page's words with a top-level `await`
// (src/i18n/ui/*/index.ts), and a message that arrives while a module still waits is dropped: nothing listens yet. So
// the file given to `new Worker` imports only this, listens at once, and loads the code that answers on the side.

export type WorkerHandler<T> = { handle: (event: MessageEvent<T>) => unknown };
export type WorkerScope<T> = { onmessage: ((event: MessageEvent<T>) => void) | null };

/**
 * Answers the worker's messages with the `handle` of the module `load` imports, in the order they came, those sent
 * before it has loaded included. A failure is thrown outside the promise, so the page hears it as the worker's `onerror`.
 */
export function answerWith<T>(scope: WorkerScope<T>, load: () => Promise<WorkerHandler<T>>): void {
  const handler = load();
  // Reported with the first message; this keeps a failed load from also being an unhandled rejection.
  handler.catch(() => undefined);
  scope.onmessage = (event) => {
    handler
      .then((h) => h.handle(event))
      .catch((error: unknown) => {
        setTimeout(() => {
          throw error;
        });
      });
  };
}
