import { describe, expect, it } from 'vitest';
import { EXAMPLE_VIDEO, MENU, MENU_LABELS, PAGES, faqJsonLd, pageById, tripVideoJsonLd, type Video } from '../src/site';

describe('faqJsonLd', () => {
  it('builds a FAQPage with one Question per entry, in order', () => {
    const ld = faqJsonLd([
      { q: 'Is it free?', a: 'Five trips are free.' },
      { q: 'Is there an account?', a: 'No.' },
    ]);
    expect(ld).toEqual({
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Is it free?',
          acceptedAnswer: { '@type': 'Answer', text: 'Five trips are free.' },
        },
        { '@type': 'Question', name: 'Is there an account?', acceptedAnswer: { '@type': 'Answer', text: 'No.' } },
      ],
    });
  });

  it('builds an empty FAQPage for no questions', () => {
    expect(faqJsonLd([]).mainEntity).toEqual([]);
  });
});

describe('tripVideoJsonLd', () => {
  const clip: Video = {
    src: '/videos/a.mp4',
    poster: '/videos/a.jpg',
    uploadDate: '2026-12-13T00:00:00+00:00',
    duration: 'PT31S',
  };

  it('returns null when there is no clip', () => {
    expect(tripVideoJsonLd('Name', 'Description', null)).toBeNull();
  });

  it('describes the clip as a VideoObject with absolute URLs', () => {
    expect(tripVideoJsonLd('Name', 'Description', clip)).toEqual({
      '@type': 'VideoObject',
      name: 'Name',
      description: 'Description',
      thumbnailUrl: 'https://traceata.com/videos/a.jpg',
      contentUrl: 'https://traceata.com/videos/a.mp4',
      uploadDate: '2026-12-13T00:00:00+00:00',
      duration: 'PT31S',
    });
  });

  it('defaults to the hook clip, which is unset', () => {
    expect(tripVideoJsonLd('Name', 'Description')).toBeNull();
  });

  it('gives the example video an upload time with a timezone (Google rejects a bare date)', () => {
    expect(EXAMPLE_VIDEO.uploadDate).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}[+-]\d{2}:\d{2}$/);
  });
});

describe('PAGES and MENU', () => {
  it('gives every page a unique id and href', () => {
    expect(new Set(PAGES.map((p) => p.id)).size).toBe(PAGES.length);
    expect(new Set(PAGES.map((p) => p.href)).size).toBe(PAGES.length);
  });

  it.each(PAGES.map((p) => [p.id, p.href]))('gives %s a root-relative href with a trailing slash', (_id, href) => {
    expect(href).toMatch(/^\/[a-z0-9-]+\/$/);
  });

  it('keeps the header row to four pages at most', () => {
    expect(PAGES.filter((p) => p.inNav).length).toBeLessThanOrEqual(4);
  });

  it('puts every page in the menu exactly once', () => {
    const items = MENU.flatMap((group) => group.items);
    expect(new Set(items).size).toBe(items.length);
    expect([...items].sort()).toEqual(PAGES.map((p) => p.id).sort());
  });

  it('finds a page by id', () => {
    expect(pageById('about').href).toBe('/about/');
  });

  it('throws for an id missing from PAGES', () => {
    expect(() => pageById('not-found')).toThrow('No page "not-found" in PAGES');
  });

  it('only gives menu labels to pages that exist', () => {
    const ids = new Set<string>(PAGES.map((p) => p.id));
    for (const id of Object.keys(MENU_LABELS)) expect(ids.has(id)).toBe(true);
  });
});
