import { describe, expect, it } from 'vitest';
import { plural } from '../../src/i18n/ui/poster';

describe('plural', () => {
  const set = { one: 'one', few: 'few', many: 'many', other: 'other' };
  it('picks the form the language needs', () => {
    expect(plural(set, 1, 'en')).toBe('one');
    expect(plural(set, 3, 'en')).toBe('other');
    expect(plural(set, 3, 'pl')).toBe('few');
    expect(plural(set, 5, 'pl')).toBe('many');
  });
  it('falls back to other when a form is missing', () => expect(plural({ other: 'x' }, 1, 'en')).toBe('x'));
});
