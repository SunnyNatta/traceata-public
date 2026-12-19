// Calculator form wiring shared by every calculator page: reading a field's text, showing or clearing its error, and
// writing results. The markup comes from CalcField; the rules live in lib/calc.
import { need } from '../tools/dom';

export type Field = { input: HTMLInputElement; error: HTMLElement; hintId: string | null };

/** The input and error line of the CalcField (or time field) with this id. */
export function field(root: ParentNode, id: string): Field {
  const input = need<HTMLInputElement>(root, `#${id}`);
  return {
    input,
    error: need<HTMLElement>(root, `#${input.dataset.errorId ?? `${id}-error`}`),
    hintId: input.dataset.hintId ?? null,
  };
}

/** The text in the field, including text the browser calls a bad number (a type=number field then reports ''). */
export function rawValue(input: HTMLInputElement): string {
  return input.validity.badInput ? 'not a number' : input.value;
}

/** Shows `message` under the field, marks it invalid and links it; null clears all three. */
export function showFieldError(f: Field, message: string | null): void {
  const ids = [f.hintId, message ? f.error.id : null].filter((id): id is string => id !== null);
  f.error.textContent = message ?? '';
  f.error.hidden = message === null;
  if (message) f.input.setAttribute('aria-invalid', 'true');
  else f.input.removeAttribute('aria-invalid');
  if (ids.length > 0) f.input.setAttribute('aria-describedby', ids.join(' '));
  else f.input.removeAttribute('aria-describedby');
}

/** Writes a result into its `<output data-out="name">`. */
export function setOutput(root: ParentNode, name: string, text: string): void {
  need<HTMLOutputElement>(root, `[data-out="${name}"]`).textContent = text;
}
