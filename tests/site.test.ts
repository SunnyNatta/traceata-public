import { describe, expect, it } from 'vitest';
import {
  APP_STORE_URL,
  EXAMPLE_VIDEO,
  MENU,
  MENU_LABELS,
  PAGES,
  TOOLS,
  TOOL_GROUPS,
  appStoreUrl,
  campaignForPage,
  faqJsonLd,
  pageById,
  relatedTools,
  toolById,
  toolHrefIfPresent,
  toolJsonLd,
  toolsItemListJsonLd,
  tripVideoJsonLd,
  type Tool,
  type Video,
} from '../src/site';
import { LOCALES } from '../src/i18n/locales';

describe('campaignForPage', () => {
  it('gives the tools hub and every tool site-tools', () => {
    expect(campaignForPage('tools', 'en')).toBe('site-tools');
    for (const t of TOOLS) expect(campaignForPage(t.id, 'en'), t.id).toBe('site-tools');
  });

  it.each([
    ['relive-alternative', 'site-switch'],
    ['strava-alternative', 'site-switch'],
    ['rever-alternative', 'site-switch'],
    ['scenic-alternative', 'site-switch'],
    ['motorcycle-ride-tracker', 'site-activity'],
    ['hiking-journal', 'site-activity'],
    ['road-trip-tracker', 'site-activity'],
    ['paddling-boating-tracker', 'site-activity'],
    ['flight-passenger-trip-tracker', 'site-activity'],
    ['blog', 'site-blog'],
    ['home', 'site-home'],
    ['about', 'site-home'],
    ['privacy', 'site-home'],
    ['trip-video', 'site-home'],
    ['private-trip-journal', 'site-home'],
    ['not-found', 'site-home'],
  ] as const)('gives %s the campaign %s', (id, campaign) => {
    expect(campaignForPage(id, 'en')).toBe(campaign);
  });

  it.each([
    ['de', 'site-de'],
    ['es', 'site-es'],
    ['es-419', 'site-es419'],
    ['fr', 'site-fr'],
    ['it', 'site-it'],
    ['pt-BR', 'site-ptbr'],
    ['ja', 'site-ja'],
    ['ko', 'site-ko'],
    ['pl', 'site-pl'],
    ['cs', 'site-cs'],
  ] as const)('gives every kind of page in %s the one campaign %s', (locale, campaign) => {
    for (const id of ['home', 'about', 'tools', 'gpx-viewer', 'strava-alternative', 'hiking-journal', 'blog'] as const)
      expect(campaignForPage(id, locale), id).toBe(campaign);
  });

  it('stays within what Apple accepts: 30 letters, digits and hyphens, one campaign per language', () => {
    const campaigns = LOCALES.map((locale) => campaignForPage('home', locale));
    for (const campaign of campaigns) expect(campaign).toMatch(/^[a-z0-9-]{1,30}$/);
    expect(new Set(campaigns).size).toBe(LOCALES.length);
  });
});

describe('appStoreUrl', () => {
  it('carries the provider token and the campaign', () => {
    expect(appStoreUrl('site-blog', '123456')).toBe(
      'https://apps.apple.com/app/apple-store/id6839419490?pt=123456&ct=site-blog&mt=8',
    );
  });

  it.each([null, ''])('is the plain address without a token (%j)', (token) => {
    expect(appStoreUrl('site-blog', token)).toBe(APP_STORE_URL);
  });
});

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

  it('puts every page in the menu exactly once, except tools reached through the hub', () => {
    const items = MENU.flatMap((group) => group.items);
    expect(new Set(items).size).toBe(items.length);
    // A tool that is not featured is reached through the hub, not the menu.
    const hubOnly = new Set<string>(TOOLS.filter((tool) => !tool.featured).map((tool) => tool.id));
    expect([...items].sort()).toEqual(
      PAGES.map((p) => p.id)
        .filter((id) => !hubOnly.has(id))
        .sort(),
    );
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

describe('TOOLS registry', () => {
  it('holds only ids that are in PAGES', () => {
    const ids = new Set<string>(PAGES.map((p) => p.id));
    for (const t of TOOLS) expect(ids.has(t.id)).toBe(true);
  });

  it('has no duplicate ids', () => {
    expect(new Set(TOOLS.map((t) => t.id)).size).toBe(TOOLS.length);
  });

  it.each(TOOLS.map((t) => [t.id, t.summary]))(
    'keeps the %s summary short and ending in a full stop',
    (_id, summary) => {
      expect(summary.length).toBeLessThanOrEqual(90);
      expect(summary.endsWith('.')).toBe(true);
    },
  );

  it('uses only known groups', () => {
    const groups = new Set<string>(TOOL_GROUPS.map((g) => g.id));
    for (const t of TOOLS) expect(groups.has(t.group)).toBe(true);
  });

  it('lists the groups in the agreed order', () => {
    expect(TOOL_GROUPS.map((g) => g.id)).toEqual(['gpx', 'photos', 'history', 'plan']);
  });

  it('keeps the menu Free tools group in step with TOOLS', () => {
    const group = MENU.find((g) => g.heading === 'Free tools');
    expect(group).toBeDefined();
    const items = (group?.items ?? []).filter((id) => id !== 'tools');
    expect(items).toEqual(TOOLS.filter((t) => t.featured).map((t) => t.id));
    expect(group?.items[0]).toBe('tools');
    expect(items.length).toBeLessThanOrEqual(5);
  });

  it('puts the hub right before the GPX viewer in PAGES', () => {
    const ids = PAGES.map((p) => p.id);
    expect(ids.indexOf('tools') + 1).toBe(ids.indexOf('gpx-viewer'));
  });

  it('finds a tool by id', () => {
    expect(toolById('gpx-viewer').name).toBe('GPX viewer and editor');
  });

  it('throws for an id missing from TOOLS', () => {
    expect(() => toolById('about')).toThrow('No tool "about" in TOOLS');
  });
});

describe('toolHrefIfPresent', () => {
  it('gives the page address of a registered tool', () => {
    expect(toolHrefIfPresent('hiking-time-calculator')).toBe('/hiking-time-calculator/');
  });

  it('gives the daylight calculator address now that it is registered (the hiking calculator links to it)', () => {
    expect(toolHrefIfPresent('daylight-calculator')).toBe('/daylight-calculator/');
  });

  it('gives null for a tool that is not in the list', () => {
    expect(
      toolHrefIfPresent(
        'daylight-calculator',
        TOOLS.filter((t) => t.id !== 'daylight-calculator'),
      ),
    ).toBeNull();
    expect(toolHrefIfPresent('no-such-tool')).toBeNull();
  });
});

describe('relatedTools', () => {
  const made: Tool[] = [
    { id: 'about', name: 'A', summary: 'A.', group: 'gpx' },
    { id: 'blog', name: 'B', summary: 'B.', group: 'photos' },
    { id: 'privacy', name: 'C', summary: 'C.', group: 'gpx' },
    { id: 'trip-video', name: 'D', summary: 'D.', group: 'plan' },
    { id: 'gpx-viewer', name: 'E', summary: 'E.', group: 'gpx' },
  ];

  it('puts the current tool group first, then the others, in registry order', () => {
    expect(relatedTools('about', made).map((t) => t.id)).toEqual(['privacy', 'gpx-viewer', 'blog']);
  });

  it('never includes the current tool', () => {
    expect(relatedTools('blog', made, 10).map((t) => t.id)).not.toContain('blog');
  });

  it('respects the count', () => {
    expect(relatedTools('about', made, 1).map((t) => t.id)).toEqual(['privacy']);
  });

  it('returns fewer tools when the registry is short', () => {
    expect(relatedTools('gpx-viewer', TOOLS).map((x) => x.id)).toEqual([
      'gpx-trimmer',
      'merge-gpx-files',
      'split-gpx-file',
    ]);
  });
});

describe('toolJsonLd', () => {
  const base = { name: 'N', path: '/n/', description: 'D' };

  it('builds a free WebApplication with an absolute url', () => {
    expect(toolJsonLd({ ...base, requirements: 'R' })).toEqual({
      '@type': 'WebApplication',
      name: 'N',
      url: 'https://traceata.com/n/',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Any (runs in the browser)',
      browserRequirements: 'R',
      description: 'D',
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      publisher: { '@type': 'Organization', name: 'Traceata', url: 'https://traceata.com/' },
    });
  });

  it('leaves browserRequirements out when there are none', () => {
    expect('browserRequirements' in toolJsonLd(base)).toBe(false);
  });

  it('matches the GPX viewer structured data it replaced, byte for byte', () => {
    const description =
      'Open a GPX file and see it on a map with distance, time, speed, climb and an elevation profile. Free, no account, and your file never leaves your browser.';
    const before = {
      '@type': 'WebApplication',
      name: 'Traceata GPX Viewer',
      url: 'https://traceata.com/gpx-viewer/',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Any (runs in the browser)',
      browserRequirements: 'Requires a browser with WebGL for the map',
      description,
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      publisher: { '@type': 'Organization', name: 'Traceata', url: 'https://traceata.com/' },
    };
    const after = toolJsonLd({
      name: 'Traceata GPX Viewer',
      path: '/gpx-viewer/',
      description,
      requirements: 'Requires a browser with WebGL for the map',
    });
    expect(JSON.stringify(after)).toBe(JSON.stringify(before));
  });
});

describe('toolsItemListJsonLd', () => {
  it('uses the given names and addresses of another language, English names where one is missing', () => {
    const [viewer, trimmer] = TOOLS;
    if (!viewer || !trimmer) throw new Error('TOOLS has fewer than two tools');
    const list = toolsItemListJsonLd([viewer, trimmer], {
      locale: 'de',
      names: { [viewer.id]: { name: 'GPX-Viewer' } },
    });
    expect(list.itemListElement).toEqual([
      { '@type': 'ListItem', position: 1, name: 'GPX-Viewer', url: 'https://traceata.com/de/gpx-viewer/' },
      { '@type': 'ListItem', position: 2, name: trimmer.name, url: 'https://traceata.com/de/gpx-trimmer/' },
    ]);
  });

  it('keeps English names and unprefixed addresses for English', () => {
    expect(toolsItemListJsonLd(TOOLS, { locale: 'en', names: {} })).toEqual(toolsItemListJsonLd(TOOLS));
  });

  it('lists each tool with position, name and absolute url', () => {
    expect(toolsItemListJsonLd(TOOLS)).toEqual({
      '@type': 'ItemList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'GPX viewer and editor', url: 'https://traceata.com/gpx-viewer/' },
        { '@type': 'ListItem', position: 2, name: 'GPX trimmer', url: 'https://traceata.com/gpx-trimmer/' },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Merge GPX files',
          url: 'https://traceata.com/merge-gpx-files/',
        },
        { '@type': 'ListItem', position: 4, name: 'Split a GPX file', url: 'https://traceata.com/split-gpx-file/' },
        { '@type': 'ListItem', position: 5, name: 'GPX cleaner', url: 'https://traceata.com/gpx-cleaner/' },
        { '@type': 'ListItem', position: 6, name: 'GPS file converter', url: 'https://traceata.com/gpx-converter/' },
        {
          '@type': 'ListItem',
          position: 7,
          name: 'GPX to video',
          url: 'https://traceata.com/gpx-to-video/',
        },
        {
          '@type': 'ListItem',
          position: 8,
          name: 'Photo location remover',
          url: 'https://traceata.com/photo-location-remover/',
        },
        {
          '@type': 'ListItem',
          position: 9,
          name: 'Geotag photos',
          url: 'https://traceata.com/geotag-photos/',
        },
        {
          '@type': 'ListItem',
          position: 10,
          name: 'Travel year poster',
          url: 'https://traceata.com/travel-year-poster/',
        },
        {
          '@type': 'ListItem',
          position: 11,
          name: 'Location history viewer',
          url: 'https://traceata.com/location-history-viewer/',
        },
        {
          '@type': 'ListItem',
          position: 12,
          name: 'Hiking time calculator',
          url: 'https://traceata.com/hiking-time-calculator/',
        },
        {
          '@type': 'ListItem',
          position: 13,
          name: 'Fuel range calculator',
          url: 'https://traceata.com/motorcycle-fuel-range-calculator/',
        },
        {
          '@type': 'ListItem',
          position: 14,
          name: 'Pace and speed converter',
          url: 'https://traceata.com/pace-speed-converter/',
        },
        {
          '@type': 'ListItem',
          position: 15,
          name: 'Daylight calculator',
          url: 'https://traceata.com/daylight-calculator/',
        },
      ],
    });
  });
});
