// Reading what a visitor typed into a number field, the way their locale writes numbers.

export type NumberResult = { ok: true; value: number } | { ok: false; reason: 'empty' | 'nan' | 'range' };

function separators(locale: string): { decimal: string; group: string } {
  const parts = new Intl.NumberFormat(locale).formatToParts(11111.1);
  return {
    decimal: parts.find((p) => p.type === 'decimal')?.value ?? '.',
    group: parts.find((p) => p.type === 'group')?.value ?? ',',
  };
}

/**
 * A number from text. A comma is a decimal mark in locales that write "1,5" and a thousands mark in those that
 * write "1,500" (decided by `Intl.NumberFormat`). Spaces are ignored, so "1 500" reads as 1500.
 */
export function parseNumberInput(raw: string, locale: string): NumberResult {
  const text = raw.replace(/[\s\u00a0\u202f]/g, '');
  if (text === '') return { ok: false, reason: 'empty' };
  const { decimal, group } = separators(locale);
  let normal = text;
  normal = normal.split(group).join('');
  if (decimal !== '.') normal = normal.replace(decimal, '.');
  if (!/^-?(\d+\.?\d*|\.\d+)$/.test(normal)) return { ok: false, reason: 'nan' };
  return { ok: true, value: Number(normal) };
}

/** `value` when it lies in min..max (both included), else a `range` failure. */
export function checkRange(value: number, min: number, max: number): NumberResult {
  return value >= min && value <= max ? { ok: true, value } : { ok: false, reason: 'range' };
}
