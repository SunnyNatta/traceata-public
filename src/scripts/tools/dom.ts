// Small DOM helpers for the tool scripts.

/** The element with this selector inside `root`, or a thrown error naming it: the markup is ours, so a miss is a bug. */
export function need<T extends Element>(root: ParentNode, selector: string): T {
  const el = root.querySelector<T>(selector);
  if (!el) throw new Error(`Tool markup is missing ${selector}`);
  return el;
}
