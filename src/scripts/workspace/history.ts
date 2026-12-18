// The edit history of one open file: versions with a label each, Undo, and whether the current one was downloaded.
// Generic over the version type so the worker can keep documents and the tests can keep strings.

export type Undone<T> = { version: T; label: string };

export type History<T> = {
  /** The version on show. */
  readonly current: T;
  readonly canUndo: boolean;
  /** Steps applied to the opened file, including any whose versions were dropped. */
  readonly steps: number;
  /** The label of the step that made the current version, or null at the opened file. */
  readonly lastLabel: string | null;
  /** True when the current version has not been downloaded (or is not the one that was). */
  readonly unsaved: boolean;
  push(version: T, label: string): void;
  /** Goes back one step; returns the version now showing and the label of the step undone, or null at the oldest. */
  undo(): Undone<T> | null;
  markSaved(): void;
};

type Entry<T> = { version: T; label: string | null; id: number };

/** Keeps the opened version and at most `limit` newer ones; older versions are dropped. */
export function createHistory<T>(initial: T, limit = 10): History<T> {
  let nextId = 1;
  const stack: Entry<T>[] = [{ version: initial, label: null, id: 0 }];
  let savedId = 0;
  let steps = 0;
  const top = () => stack[stack.length - 1];
  return {
    get current() {
      return top().version;
    },
    get canUndo() {
      return stack.length > 1;
    },
    get steps() {
      return steps;
    },
    get lastLabel() {
      return top().label;
    },
    get unsaved() {
      return top().id !== savedId;
    },
    push(version, label) {
      stack.push({ version, label, id: nextId++ });
      steps++;
      if (stack.length > limit + 1) stack.shift();
    },
    undo() {
      if (stack.length <= 1) return null;
      const undone = stack.pop();
      steps--;
      return { version: top().version, label: undone?.label ?? '' };
    },
    markSaved() {
      savedId = top().id;
    },
  };
}
