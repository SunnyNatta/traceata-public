import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  DEFAULT_LOCALE,
  LOCALES,
  LOCALE_NAMES,
  OPEN_GRAPH_LOCALES,
  isLocale,
  localeFromSegment,
  localeSegment,
  localizedPath,
  matchBrowserLocale,
  regionalTag,
  splitLocalePath,
  type Locale,
} from '../src/i18n/locales';
import { LOCALE_REDIRECT_SCRIPT } from '../src/i18n/redirect';
import { fill, localizeDeep, localizeLinks, pickCopy } from '../src/i18n/copy';
import { alternates, localeFromParam, localeOfPath, localeStaticPaths, pickerLinks } from '../src/i18n/page';
import { intlTag } from '../src/i18n/ui';
import { longDate, monthYear } from '../src/i18n/format';
import { PAGES } from '../src/site';
import { siteCopy } from '../src/i18n/copy/site';

describe('locales', () => {
  it('are the app’s languages, English first and the default', () => {
    expect(LOCALES).toEqual(['en', 'de', 'es', 'es-419', 'fr', 'it', 'pt-BR', 'ja', 'ko', 'pl', 'cs']);
    expect(DEFAULT_LOCALE).toBe('en');
    for (const l of LOCALES) {
      expect(LOCALE_NAMES[l]).toBeTruthy();
      expect(OPEN_GRAPH_LOCALES[l]).toMatch(/^[a-z]{2}_[A-Z0-9]{2,3}$/);
    }
  });

  it('map to lower-case address segments and back, in any case', () => {
    expect(localeSegment('pt-BR')).toBe('pt-br');
    expect(localeFromSegment('PT-br')).toBe('pt-BR');
    expect(localeFromSegment('es-419')).toBe('es-419');
    expect(localeFromSegment('nl')).toBeNull();
    expect(localeFromSegment(undefined)).toBeNull();
    expect(isLocale('ja')).toBe(true);
    expect(isLocale('jp')).toBe(false);
  });

  it('split an address into its language and the rest', () => {
    expect(splitLocalePath('/de/blog/walk-a-city/')).toEqual({ locale: 'de', path: '/blog/walk-a-city/' });
    expect(splitLocalePath('/ja/')).toEqual({ locale: 'ja', path: '/' });
    expect(splitLocalePath('/blog/')).toEqual({ locale: 'en', path: '/blog/' });
    expect(splitLocalePath('/en/blog/')).toEqual({ locale: 'en', path: '/en/blog/' });
    expect(splitLocalePath('tools/')).toEqual({ locale: 'en', path: '/tools/' });
  });

  it('give each page its address in a language, keeping the query and fragment', () => {
    expect(localizedPath('/tools/', 'de')).toBe('/de/tools/');
    expect(localizedPath('/', 'pt-BR')).toBe('/pt-br/');
    expect(localizedPath('/de/tools/', 'fr')).toBe('/fr/tools/');
    expect(localizedPath('/ko/tools/?a=1#faq', 'en')).toBe('/tools/?a=1#faq');
    expect(localizedPath('#faq', 'de')).toBe('#faq');
    expect(localizedPath('https://apps.apple.com/', 'de')).toBe('https://apps.apple.com/');
    expect(localizedPath('//cdn.example/x', 'de')).toBe('//cdn.example/x');
  });
});

describe('matchBrowserLocale', () => {
  it.each([
    [['de-CH', 'en'], 'de'],
    [['fr-BE'], 'fr'],
    [['ja-JP'], 'ja'],
    [['ko'], 'ko'],
    [['pl-PL'], 'pl'],
    [['cs_CZ'], 'cs'],
    [['pt-PT'], 'pt-BR'],
    [['es'], 'es'],
    [['es-ES'], 'es'],
    [['es-MX'], 'es-419'],
    [['es-419'], 'es-419'],
    [['nl', 'it-IT'], 'it'],
    [['en-GB', 'de'], 'en'],
  ] as const)('picks %j → %s', (languages, locale) => {
    expect(matchBrowserLocale(languages)).toBe(locale);
  });

  it('is null when the browser asks for none of them', () => {
    expect(matchBrowserLocale(['nl', 'sv'])).toBeNull();
    expect(matchBrowserLocale(['', '  '])).toBeNull();
  });
});

type Visit = {
  pathname: string;
  search?: string;
  hash?: string;
  saved?: string | null;
  languages?: string[];
  storageThrows?: boolean;
};

/** Runs the head script against a made-up page and returns where it sent the visitor, or null. */
function run(visit: Visit): string | null {
  const replace = vi.fn();
  const location = { pathname: visit.pathname, search: visit.search ?? '', hash: visit.hash ?? '', replace };
  const storage = {
    getItem: () => {
      if (visit.storageThrows) throw new Error('blocked');
      return visit.saved ?? null;
    },
  };
  const languages = visit.languages ?? ['en-US'];
  new Function('location', 'localStorage', 'navigator', LOCALE_REDIRECT_SCRIPT)(location, storage, {
    languages,
    language: languages[0],
  });
  const target: unknown = replace.mock.calls[0]?.[0];
  return typeof target === 'string' ? target : null;
}

describe('LOCALE_REDIRECT_SCRIPT', () => {
  it('leaves an English visitor, and a search engine, on the English page', () => {
    expect(run({ pathname: '/blog/', languages: ['en-US', 'en'] })).toBeNull();
    expect(run({ pathname: '/tools/', languages: ['nl'] })).toBeNull();
  });

  it('opens an English page in the browser’s language when nothing is saved', () => {
    expect(run({ pathname: '/blog/walk-a-city/', languages: ['de-DE', 'en'] })).toBe('/de/blog/walk-a-city/');
    expect(run({ pathname: '/', languages: ['pt-PT'] })).toBe('/pt-br/');
    expect(run({ pathname: '/', languages: ['es-MX'] })).toBe('/es-419/');
    expect(run({ pathname: '/gpx-viewer/', languages: ['ja'] })).toBe('/ja/gpx-viewer/');
  });

  it('keeps a page in another language when nothing is saved, so a shared link opens as sent', () => {
    expect(run({ pathname: '/fr/blog/', languages: ['de-DE'] })).toBeNull();
  });

  it('follows the saved choice over the browser and the address', () => {
    expect(run({ pathname: '/blog/', saved: 'it', languages: ['de'] })).toBe('/it/blog/');
    expect(run({ pathname: '/de/tools/', saved: 'en', languages: ['de'] })).toBe('/tools/');
    expect(run({ pathname: '/de/tools/', saved: 'pt-BR' })).toBe('/pt-br/tools/');
    expect(run({ pathname: '/de/', saved: 'de' })).toBeNull();
  });

  it('ignores an unknown saved value and storage that is switched off', () => {
    expect(run({ pathname: '/blog/', saved: 'nl', languages: ['fr'] })).toBe('/fr/blog/');
    expect(run({ pathname: '/blog/', storageThrows: true, languages: ['ko'] })).toBe('/ko/blog/');
  });

  it('keeps the query and the fragment', () => {
    expect(run({ pathname: '/gpx-viewer/', search: '?a=1', hash: '#faq', languages: ['cs'] })).toBe(
      '/cs/gpx-viewer/?a=1#faq',
    );
  });

  it('agrees with matchBrowserLocale and localizedPath for every language', () => {
    for (const locale of LOCALES) {
      const expected = locale === 'en' ? null : localizedPath('/tools/', locale);
      expect(run({ pathname: '/tools/', languages: [locale] }), locale).toBe(expected);
      expect(matchBrowserLocale([locale])).toBe(locale);
    }
  });
});

describe('copy helpers', () => {
  const modules = { './en.ts': { a: 'Hello', href: '/tools/' }, './de.ts': { a: 'Hallo', href: '/tools/' } };

  it('pick the language’s file, English when it has none, and move its links', () => {
    expect(pickCopy(modules, 'de')).toEqual({ a: 'Hallo', href: '/de/tools/' });
    expect(pickCopy(modules, 'fr')).toEqual({ a: 'Hello', href: '/fr/tools/' });
    expect(pickCopy(modules, 'en')).toBe(modules['./en.ts']);
  });

  it('refuse a folder with no English file', () => {
    expect(() => pickCopy({ './de.ts': {} }, 'de')).toThrow(/en\.ts/);
  });

  it('fill placeholders and leave unknown ones as written', () => {
    expect(fill('{n} min read, {x}', { n: 5 })).toBe('5 min read, {x}');
  });

  it('move page links in HTML, not files, outside addresses or links already moved', () => {
    const html =
      '<a href="/privacy/">p</a> <a href="/images/a.jpg">i</a> <a href="https://openfreemap.org/">o</a> <a href="/de/tools/">t</a> <a href="/">h</a>';
    expect(localizeLinks(html, 'de')).toBe(
      '<a href="/de/privacy/">p</a> <a href="/images/a.jpg">i</a> <a href="https://openfreemap.org/">o</a> <a href="/de/tools/">t</a> <a href="/de/">h</a>',
    );
    expect(localizeLinks(html, 'en')).toBe(html);
  });

  it('move links deep inside copy and keep functions', () => {
    const fn = (n: number) => `${n}`;
    const copy = { list: [{ href: '/blog/', src: '/images/x.jpg', text: 'See <a href="/tools/">tools</a>' }], fn };
    const moved = localizeDeep(copy, 'ja');
    expect(moved.list[0]).toEqual({
      href: '/ja/blog/',
      src: '/images/x.jpg',
      text: 'See <a href="/ja/tools/">tools</a>',
    });
    expect(moved.fn).toBe(fn);
  });

  it('keep dates and other class instances as they are', () => {
    const date = new Date('2026-12-27T00:00:00Z');
    expect(localizeDeep({ date, html: '<a href="/blog/">b</a>' }, 'de')).toEqual({
      date,
      html: '<a href="/de/blog/">b</a>',
    });
    expect(localizeDeep({ date }, 'de').date).toBeInstanceOf(Date);
  });
});

describe('page helpers', () => {
  it('build every page once per language, English without a segment', () => {
    const paths = localeStaticPaths().map((p) => p.params.lang);
    expect(paths).toEqual([undefined, 'de', 'es', 'es-419', 'fr', 'it', 'pt-br', 'ja', 'ko', 'pl', 'cs']);
    expect(paths.map((p) => localeFromParam(p))).toEqual([...LOCALES]);
  });

  it('refuse an unknown or English segment', () => {
    expect(() => localeFromParam('nl')).toThrow();
    expect(() => localeFromParam('en')).toThrow();
  });

  it('tell a page’s language and its other languages from its address', () => {
    expect(localeOfPath('/ko/tools/')).toBe('ko');
    expect(localeOfPath('/tools/')).toBe('en');
    const all = alternates('/de/tools/');
    expect(all).toHaveLength(LOCALES.length);
    expect(all[0]).toEqual({ locale: 'en', href: '/tools/' });
    expect(all.find((a) => a.locale === 'cs')).toEqual({ locale: 'cs', href: '/cs/tools/' });
  });
});

describe('pickerLinks', () => {
  it('link to the page in every language', () => {
    expect(pickerLinks('tools', '/de/tools/')).toEqual(alternates('/tools/'));
  });

  it('link to each home page from the 404 page, which has no other languages', () => {
    expect(pickerLinks('not-found', '/404/')).toEqual(alternates('/'));
  });
});

describe('regional formats', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it.each([
    ['en', ['en-GB', 'en'], 'en-GB'],
    ['en', ['de-DE', 'en-AU'], 'en-AU'],
    ['de', ['de-AT'], 'de-AT'],
    ['de', ['en-GB'], 'de'],
    ['pt-BR', ['pt-PT'], 'pt-BR'],
    ['es-419', ['es-MX'], 'es-419'],
    ['ja', [], 'ja'],
  ])('a %s page in a browser set to %j uses %s', (page, browser, tag) => {
    expect(regionalTag(page, browser)).toBe(tag);
  });

  it('intlTag follows the page, with the region of the browser', () => {
    vi.stubGlobal('document', { documentElement: { lang: 'en' } });
    vi.stubGlobal('navigator', { languages: ['en-GB', 'en'] });
    expect(intlTag()).toBe('en-GB');
    vi.stubGlobal('document', { documentElement: { lang: 'fr' } });
    expect(intlTag()).toBe('fr');
  });

  it('intlTag follows the page in a worker too', () => {
    vi.stubGlobal('self', { name: 'de' });
    vi.stubGlobal('navigator', { languages: ['de-CH'] });
    expect(intlTag()).toBe('de-CH');
  });

  it('intlTag is plain English in Node, whatever the machine is set to', () => {
    vi.stubGlobal('navigator', { languages: ['en-GB'] });
    expect(intlTag()).toBe('en');
  });
});

describe('dates', () => {
  const d = new Date('2026-12-27T00:00:00Z');
  it('are written in the page’s language', () => {
    expect(longDate(d, 'en')).toBe('December 27, 2026');
    expect(longDate(d, 'de')).toBe('27. Dezember 2026');
    expect(monthYear(d, 'en')).toBe('December 2026');
  });
});

describe('site copy', () => {
  it('labels every page in every language', () => {
    for (const locale of LOCALES) {
      const t = siteCopy(locale);
      for (const p of PAGES) {
        expect(t.pages[p.id]?.nav, `${locale} ${p.id}`).toBeTruthy();
        expect(t.pages[p.id]?.footer, `${locale} ${p.id}`).toBeTruthy();
      }
    }
  });
});

/**
 * Every copy folder under src/i18n/copy and ui folder under src/i18n/ui has an English file and one file per other
 * language. The 404 page's words stay English: GitHub Pages serves one 404 page for every address.
 */
describe('translations are complete', () => {
  const others = LOCALES.filter((l): l is Exclude<Locale, 'en'> => l !== 'en');
  const folders = ['src/i18n/copy', 'src/i18n/ui'].flatMap((root) =>
    readdirSync(root, { withFileTypes: true })
      .filter((d) => d.isDirectory() && !(root === 'src/i18n/copy' && d.name === 'not-found'))
      .map((d) => `${root}/${d.name}`),
  );
  it.each(folders)('%s', (folder) => {
    expect(existsSync(`${folder}/en.ts`)).toBe(true);
    const missing = others.filter((l) => !existsSync(`${folder}/${localeSegment(l)}.ts`));
    expect(missing).toEqual([]);
  });

  it('translated posts link to pages in their own language', () => {
    for (const l of others) {
      const dir = `src/content/blog/${localeSegment(l)}`;
      if (!existsSync(dir)) continue;
      for (const f of readdirSync(dir).filter((n) => n.endsWith('.md'))) {
        const text = readFileSync(`${dir}/${f}`, 'utf8');
        // Markdown links [..](/x/) and HTML href="/x/" to pages (not files) must carry the language's prefix.
        const links = [...text.matchAll(/\]\((\/[^)\s]*)\)|href="(\/[^"]*)"/g)].map((m) => m[1] ?? m[2] ?? '');
        const wrong = links.filter((h) => !/\.[a-z0-9]+([?#].*)?$/i.test(h) && !h.startsWith(`/${localeSegment(l)}/`));
        expect(wrong, `${dir}/${f}`).toEqual([]);
      }
    }
  });

  it('no words hide in CSS, where they cannot be translated', () => {
    const files = readdirSync('src', { recursive: true, encoding: 'utf8' }).filter((f) => /\.(astro|css)$/.test(f));
    const wrong = files.filter((f) => /\bcontent:\s*(['"])[^'"]*[A-Za-z]{2}/.test(readFileSync(`src/${f}`, 'utf8')));
    expect(wrong).toEqual([]);
  });

  it('translated posts write decimals with a comma where the language does', () => {
    for (const l of ['de', 'es', 'fr', 'it', 'pt-br', 'pl', 'cs']) {
      const dir = `src/content/blog/${l}`;
      for (const f of readdirSync(dir)) {
        const wrong = readFileSync(`${dir}/${f}`, 'utf8')
          .split('\n')
          // A postcard's alt text quotes the English words printed on it, its date and distance included.
          .filter((line) => !line.includes('April 1, 2016'))
          .filter((line) => /\d\.\d{1,2} ?(km|m|mi)\b/.test(line) || (l === 'de' && /\d,\d{3} m\b/.test(line)));
        expect(wrong, `${dir}/${f}`).toEqual([]);
      }
    }
  });

  it('every English blog post has a translation in every language', () => {
    const posts = readdirSync('src/content/blog').filter((f) => f.endsWith('.md'));
    for (const l of others) {
      const missing = posts.filter((f) => !existsSync(`src/content/blog/${localeSegment(l)}/${f}`));
      expect(missing, l).toEqual([]);
    }
  });
});
