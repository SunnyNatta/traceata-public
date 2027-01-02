import { afterEach, describe, expect, it, vi } from 'vitest';

// The viewer's sentences on a German page: the words fall back to English until a German file exists, but dates and
// numbers follow the page's language.
describe('messages in another language', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.resetModules();
  });

  it('writes trip dates and numbers with the page’s language', async () => {
    vi.stubGlobal('document', { documentElement: { lang: 'de' } });
    vi.resetModules();
    const m = await import('../../src/scripts/history/messages');
    const d = (year: number, month: number, day: number) => ({ year, month, day });
    expect(m.tripDates(d(2024, 5, 12), d(2024, 5, 19))).toBe(
      new Intl.DateTimeFormat('de', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).formatRange(
        Date.UTC(2024, 4, 12),
        Date.UTC(2024, 4, 19),
      ),
    );
    expect(m.parsingLine(1234567)).toContain('1.234.567');
    expect(m.monthName(5)).toBe('Mai');
  });
});
