// The GPX workspace's words come from src/i18n/ui/: plural forms follow the language's rules, and the landing line
// is built from whichever language's words the page passes.
import { describe, expect, it } from 'vitest';
import workspaceEn from '../../src/i18n/ui/workspace/en';
import { plural } from '../../src/scripts/gpx/format';
import { GAP_OPTIONS } from '../../src/scripts/gpx/split';
import gpxEn from '../../src/i18n/ui/gpx/en';
import { landingLine } from '../../src/scripts/workspace/tools';

describe('plural', () => {
  const forms = { one: '{n} file', few: '{n} pliki', many: '{n} plików', other: '{n} pliku' };
  it('picks the form the language needs and fills in the number in that language', () => {
    expect(plural(forms, 1, 'pl')).toBe('1 file');
    expect(plural(forms, 3, 'pl')).toBe('3 pliki');
    expect(plural(forms, 5, 'pl')).toBe('5 plików');
    expect(plural(forms, 1234, 'en')).toBe('1,234 pliku');
  });
  it('falls back to other when a form is missing', () => {
    expect(plural({ other: '{n} points' }, 1, 'en')).toBe('1 points');
  });
  it('leaves other placeholders for the caller', () => {
    expect(plural({ other: '{first} and {n} more' }, 2, 'en')).toBe('{first} and 2 more');
  });
});

describe('landingLine', () => {
  it('uses the words and the list style it is given', () => {
    const words = {
      ...workspaceEn,
      tools: {
        ...workspaceEn.tools,
        view: { label: 'Ansicht', verb: 'ansehen' },
        clean: { label: 'x', verb: 'bereinigen' },
      },
      landing: { line: '{list} kannst du im {link}.', alone: 'Im {link}.', link: 'Traceata-GPX-Arbeitsbereich' },
    };
    const line = landingLine('trim', words, 'de');
    expect(line.before).toMatch(/^ansehen, bereinigen, .* und make a video of kannst du im $/);
    expect(line.link).toBe('Traceata-GPX-Arbeitsbereich');
    expect(line.after).toBe('.');
  });
});

describe('GAP_OPTIONS', () => {
  it('names every gap with its words by key', () => {
    expect(GAP_OPTIONS.map((g) => gpxEn.split.gaps[g.key])).toEqual(GAP_OPTIONS.map((g) => g.label));
  });
});
