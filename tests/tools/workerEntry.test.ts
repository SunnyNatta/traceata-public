import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { answerWith, type WorkerScope } from '../../src/scripts/tools/workerEntry';

const message = (data: string) => ({ data }) as MessageEvent<string>;

afterEach(() => {
  vi.useRealTimers();
});

describe('answerWith', () => {
  it('listens at once and answers messages sent before the handler has loaded, in order', async () => {
    const scope: WorkerScope<string> = { onmessage: null };
    const seen: string[] = [];
    let loaded: (m: { handle: (e: MessageEvent<string>) => void }) => void = () => undefined;
    answerWith(scope, () => new Promise((resolve) => (loaded = resolve)));
    expect(scope.onmessage).toBeTypeOf('function');
    scope.onmessage?.(message('first'));
    scope.onmessage?.(message('second'));
    expect(seen).toEqual([]);
    loaded({ handle: (e) => void seen.push(e.data) });
    await vi.waitFor(() => expect(seen).toEqual(['first', 'second']));
    scope.onmessage?.(message('third'));
    await vi.waitFor(() => expect(seen).toEqual(['first', 'second', 'third']));
  });

  it.each([
    ['the handler throws', () => Promise.resolve({ handle: () => Promise.reject(new Error('broken')) })],
    ['the handler cannot be loaded', () => Promise.reject(new Error('broken'))],
  ])('raises an uncaught error, which the page hears as onerror, when %s', async (_, load) => {
    vi.useFakeTimers();
    const scope: WorkerScope<string> = { onmessage: null };
    answerWith(scope, load);
    scope.onmessage?.(message('x'));
    await vi.advanceTimersByTimeAsync(0).then(
      () => expect.unreachable('no error was raised'),
      (e: unknown) => expect(e).toEqual(new Error('broken')),
    );
  });
});

/**
 * A worker file that imports its words (or anything that does) waits for them before it runs, and a message that
 * arrives meanwhile is lost. So the file given to `new Worker` imports nothing but `answerWith`.
 */
describe('worker entry files', () => {
  const scripts = readdirSync('src/scripts', { recursive: true, encoding: 'utf8' })
    .filter((f) => f.endsWith('.ts'))
    .map((f) => join('src/scripts', f));
  const entries = new Set(
    scripts.flatMap((file) =>
      [...readFileSync(file, 'utf8').matchAll(/new Worker\(new URL\('([^']+)'/g)].map((m) =>
        join(file, '..', m[1] ?? ''),
      ),
    ),
  );

  it('are found', () => {
    expect(entries.size).toBe(7);
  });

  it.each([...entries])('%s listens before it loads anything else', (entry) => {
    const text = readFileSync(entry, 'utf8');
    const imports = [...text.matchAll(/^import (?!type)[^;]*from '([^']+)'/gm)].map((m) => m[1]);
    expect(imports).toHaveLength(1);
    expect(imports[0]).toMatch(/\/workerEntry$/);
  });
});
