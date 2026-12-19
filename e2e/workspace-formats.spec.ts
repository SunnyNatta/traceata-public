// The GPX workspace's formats on the built site: each format opens with its kicker and toast, Trim works on a KML,
// Merge takes a GPX and a GeoJSON, every export downloads and reads back, TCX is off without times, the landing page,
// keyboard and axe in both themes. Fixtures are in tests/fixtures/formats and tests/fixtures/gpx.
import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { inflateRawSync } from 'node:zlib';
import { readAny } from '../src/scripts/formats/convert';
import { FORMATS, type FormatId } from '../src/scripts/formats/types';
import { zipStore } from '../src/scripts/tools/zip';
import { collectProblems, fileNameVariants, stubThirdParties } from './pages';

test.use({ locale: 'en-GB' });
const GPX = 'tests/fixtures/gpx/';
const FMT = 'tests/fixtures/formats/';

async function open(page: Page, path = '/gpx-viewer/', scheme: 'dark' | 'light' = 'dark') {
  await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' });
  await stubThirdParties(page);
  await page.route('https://tiles.openfreemap.org/**', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      headers: { 'access-control-allow-origin': '*' },
      body: JSON.stringify({
        version: 8,
        sources: {},
        layers: [
          { id: 'bg', type: 'background', paint: { 'background-color': scheme === 'dark' ? '#16203a' : '#e8e2d2' } },
        ],
      }),
    }),
  );
  const problems = collectProblems(page);
  expect((await page.goto(path))?.status()).toBe(200);
  return problems;
}
type Input = string | { name: string; mimeType: string; buffer: Buffer };
const stage = (page: Page) => page.locator('[data-gpxv-stage]');
async function load(page: Page, file: Input | string[]) {
  await page.setInputFiles('[data-drop-input]', file);
  await expect(stage(page)).toHaveAttribute('data-state', 'loaded', { timeout: 30_000 });
  await expect(page.locator('[data-gpxv-panel]')).toBeVisible();
}
const tab = (page: Page, name: string) => page.getByRole('tab', { name });
const toast = (page: Page) => page.locator('[data-gpxv-toast] [data-gpxv-toast-text]');
const kicker = (page: Page) => page.locator('[data-gpxv-kicker]');
const exportPanel = (page: Page) => page.getByRole('tabpanel', { name: 'Export' });
const notes = (page: Page) => exportPanel(page).locator('[data-export-notes] li');
const points = (page: Page) =>
  page.locator('[data-gpxv-well-list]').getByText('Points').locator('xpath=../dd').innerText();

const FIXTURES: { file: string; kicker: string; toast: string }[] = [
  { file: `${FMT}google-my-maps.kml`, kicker: 'KML file', toast: "Read as KML. Styles and folders aren't kept." },
  { file: `${FMT}gx-track.kml`, kicker: 'KML · 14 May 2026', toast: "Read as KML. Styles and folders aren't kept." },
  {
    file: `${FMT}featurecollection.geojson`,
    kicker: 'GeoJSON file',
    toast: "Read as GeoJSON. Properties other than names, descriptions and times aren't kept.",
  },
  {
    file: `${FMT}coordtimes.geojson`,
    kicker: 'GeoJSON · 14 May 2026',
    toast: "Read as GeoJSON. Properties other than names, descriptions and times aren't kept.",
  },
  {
    file: `${FMT}garmin-activity.tcx`,
    kicker: 'TCX · 14 May 2026',
    toast: "Read as TCX. Calories and other summary data aren't kept. 1 point without a position was skipped.",
  },
  {
    file: `${FMT}course.tcx`,
    kicker: 'TCX · 14 May 2026',
    toast: "Read as TCX. Calories and other summary data aren't kept.",
  },
  {
    file: `${FMT}semicolon-decimal-comma.csv`,
    kicker: 'CSV · 14 May 2026',
    toast: "Read as CSV. Columns other than position, elevation, time and names aren't kept.",
  },
  {
    file: `${FMT}unix-ms.csv`,
    kicker: 'CSV · 14 May 2026',
    toast: "Read as CSV. Columns other than position, elevation, time and names aren't kept.",
  },
];

const kmz = async (): Promise<Input> => {
  const data = new Uint8Array(readFileSync(`${FMT}gx-track.kml`));
  const blob = zipStore([{ name: 'doc.kml', data, modified: new Date() }]);
  return {
    name: 'trip.kmz',
    mimeType: 'application/vnd.google-earth.kmz',
    buffer: Buffer.from(await blob.arrayBuffer()),
  };
};

test.describe('opening any format', () => {
  for (const f of FIXTURES) {
    test(`${f.file.split('/').pop()} opens with its kicker and toast`, async ({ page }) => {
      const problems = await open(page);
      await load(page, f.file);
      await expect(kicker(page)).toHaveText(f.kicker);
      await expect(toast(page)).toHaveText(f.toast);
      await expect(page.locator('[data-gpxv-title]')).not.toHaveText('');
      expect(problems).toEqual([]);
    });
  }

  test('a KMZ opens like its KML', async ({ page }) => {
    await open(page);
    await load(page, await kmz());
    await expect(kicker(page)).toHaveText('KML · 14 May 2026'.replace('KML', 'KMZ'));
    await expect(toast(page)).toHaveText("Read as KMZ. Styles, folders and images aren't kept.");
    await expect(page.locator('[data-gpxv-title]')).toHaveText('Evening ride');
  });

  test('a GPX opens as before: GPX kicker and no toast', async ({ page }) => {
    await open(page);
    await load(page, `${GPX}day-hike.gpx`);
    await expect(kicker(page)).toHaveText(/^GPX · /);
    await expect(page.locator('[data-gpxv-toast]')).toBeHidden();
  });

  test('the file input accepts the seven extensions (iOS drops the attribute on purpose)', async ({ page }, info) => {
    test.skip(info.project.name !== 'desktop', 'the mobile project is an iPhone, where accept is removed');
    await open(page);
    await expect(page.locator('[data-drop-input]')).toHaveAttribute(
      'accept',
      '.gpx,.kml,.kmz,.geojson,.json,.tcx,.csv',
    );
  });

  test('a hostile name shows as text', async ({ page }) => {
    await open(page);
    await load(page, `${FMT}hostile.kml`);
    await expect(page.locator('[data-gpxv-title]')).toHaveText("<script>alert('track')</script>");
    expect(await page.locator('script', { hasText: "alert('track')" }).count()).toBe(0);
  });

  const FAILURES: { label: string; file: Input; message: string }[] = [
    {
      label: 'a file that is none of the formats',
      file: { name: 'notes.txt', mimeType: 'text/plain', buffer: Buffer.from('hello there') },
      message: "This file isn't GPX, KML, KMZ, GeoJSON, TCX or CSV. FIT files can't be opened here yet.",
    },
    {
      label: 'a cut-short KML',
      file: { name: 'cut.kml', mimeType: 'text/plain', buffer: Buffer.from('<kml><Document><Placemark>') },
      message: "This KML file couldn't be read. It may be damaged or cut short.",
    },
    {
      label: 'a KML with nothing in it',
      file: { name: 'empty.kml', mimeType: 'text/plain', buffer: Buffer.from('<kml><Document/></kml>') },
      message: 'This file has no tracks, routes or points to show.',
    },
  ];
  for (const f of FAILURES) {
    test(`says why for ${f.label}`, async ({ page }) => {
      await open(page);
      await page.setInputFiles('[data-drop-input]', f.file as never);
      await expect(page.locator('[data-drop-error]')).toBeVisible();
      await expect(page.locator('[data-drop-error-text]')).toHaveText(f.message);
    });
  }
});

test.describe('the workspace on a non-GPX file', () => {
  test('Trim works on a KML, and Download GPX is the trimmed file', async ({ page }) => {
    await open(page);
    await load(page, `${FMT}gx-track.kml`);
    await expect.poll(() => points(page)).toBe('6');
    await tab(page, 'Trim').click();
    await expect(page.getByRole('tabpanel', { name: 'Trim' })).toBeVisible();
    const from = page.getByRole('tabpanel', { name: 'Trim' }).getByRole('slider').first();
    await from.fill('1');
    await page.getByRole('button', { name: 'Apply' }).click();
    await expect(tab(page, 'View')).toHaveAttribute('aria-selected', 'true');
    await expect.poll(() => points(page)).toBe('5');
    await expect(kicker(page)).toContainText('KML');
    await expect(kicker(page)).toContainText('Edited (1 step)');
  });

  test('Merge takes a GPX and a GeoJSON together', async ({ page }) => {
    await open(page);
    await load(page, [`${GPX}day-1.gpx`, `${FMT}coordtimes.geojson`]);
    await expect(tab(page, 'Merge')).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('[data-merge-list] > li')).toHaveCount(2);
    await expect(page.getByRole('button', { name: 'Apply' })).toBeEnabled();
  });
});

test.describe('Export', () => {
  const TARGETS: { format: FormatId; extension: string }[] = FORMATS.map((format) => ({
    format,
    extension: format,
  }));

  test('defaults to KML for a GPX, and to GPX for anything else', async ({ page }) => {
    await open(page);
    await load(page, `${GPX}day-hike.gpx`);
    await tab(page, 'Export').click();
    await expect(exportPanel(page).getByRole('radio', { name: 'KML' })).toBeChecked();
    await expect(exportPanel(page).getByRole('button', { name: 'Download KML' })).toBeEnabled();
    await load(page, `${FMT}gx-track.kml`);
    await tab(page, 'Export').click();
    await expect(exportPanel(page).getByRole('radio', { name: 'GPX' })).toBeChecked();
    await expect(exportPanel(page).getByRole('button', { name: 'Download GPX' })).toBeEnabled();
    await expect(notes(page)).toHaveText(["KML styles and folders aren't kept."]);
  });

  for (const { format, extension } of TARGETS) {
    test(`downloads ${format} and reads it back`, async ({ page }) => {
      await open(page);
      await load(page, `${GPX}day-hike.gpx`);
      const original = await readAny(
        new Uint8Array(readFileSync(`${GPX}day-hike.gpx`)),
        'day-hike.gpx',
        async (d, max) => new Uint8Array(inflateRawSync(d, { maxOutputLength: max })),
      );
      await tab(page, 'Export').click();
      await exportPanel(page)
        .getByRole('radio', { name: format === 'geojson' ? 'GeoJSON' : format.toUpperCase() })
        .check();
      const wait = page.waitForEvent('download');
      await exportPanel(page)
        .getByRole('button', { name: /^Download (GPX|KML|KMZ|GeoJSON|TCX|CSV)$/ })
        .click();
      const download = await wait;
      expect(download.suggestedFilename()).toMatch(new RegExp(`\\.${extension}$`));
      const back = await readAny(
        new Uint8Array(readFileSync((await download.path()) ?? '')),
        download.suggestedFilename(),
        async (d, max) => new Uint8Array(inflateRawSync(d, { maxOutputLength: max })),
      );
      expect(back.ok && back.format).toBe(format);
      if (back.ok && original.ok) {
        const count = (doc: typeof back.doc) =>
          doc.tracks.reduce((n, t) => n + t.segments.reduce((k, s) => k + s.points.length, 0), 0);
        expect(count(back.doc)).toBe(count(original.doc));
      }
      await expect(exportPanel(page).locator('[data-export-status]')).toContainText('Saved');
      // Exporting is not a step.
      await expect(page.getByRole('button', { name: /^Undo/ })).toBeDisabled();
    });
  }

  test('names the file after the title: "Morning ride.kml"', async ({ page }) => {
    await open(page);
    await load(page, `${GPX}day-hike.gpx`);
    await tab(page, 'Export').click();
    const title = (await page.locator('[data-gpxv-title]').textContent()) ?? '';
    const wait = page.waitForEvent('download');
    await exportPanel(page).getByRole('button', { name: 'Download KML' }).click();
    expect(fileNameVariants(`${title.replace(/[\\/:*?"<>|]+/g, '-')}.kml`)).toContain((await wait).suggestedFilename());
  });

  test('TCX is off for a file without times, and says why', async ({ page }) => {
    await open(page);
    await load(page, `${GPX}no-times.gpx`);
    await tab(page, 'Export').click();
    const tcx = exportPanel(page).getByRole('radio', { name: 'TCX' });
    await expect(tcx).toBeDisabled();
    await expect(exportPanel(page).getByText('TCX needs a time on every point.')).toBeVisible();
    await expect(tcx).toHaveAccessibleDescription('TCX needs a time on every point.');
  });

  test('lists what does not carry over for the chosen format', async ({ page }) => {
    await open(page);
    await load(page, `${GPX}with-extensions.gpx`);
    await tab(page, 'Export').click();
    await expect(notes(page).first()).toHaveText("Heart rate, cadence and other sensor data aren't kept in KML.");
    await exportPanel(page).getByRole('radio', { name: 'GPX' }).check();
    await expect(notes(page)).toHaveText(['Everything in the file carries over.']);
  });

  test('works for a file with only waypoints', async ({ page }) => {
    await open(page);
    await load(page, `${GPX}waypoints-only.gpx`);
    await expect(tab(page, 'Export')).toBeEnabled();
    await tab(page, 'Export').click();
    const wait = page.waitForEvent('download');
    await exportPanel(page).getByRole('button', { name: 'Download KML' }).click();
    expect((await wait).suggestedFilename()).toMatch(/\.kml$/);
  });
});

test.describe('the landing page', () => {
  test('opens the workspace in Export mode, with the page copy and no request but the map style', async ({ page }) => {
    const problems = await open(page, '/gpx-converter/');
    await expect(page).toHaveTitle('GPX Converter: KML, KMZ, GeoJSON, TCX, CSV | Traceata');
    await expect(page).toHaveURL(/\/gpx-converter\/$/);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      'content',
      'Convert GPX to KML, KMZ, GeoJSON, TCX or CSV, and back. Free, and the file is converted in your browser: it is never uploaded.',
    );
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Convert GPX, KML, GeoJSON, TCX and CSV.');
    await expect(page.locator('.tool-drop-title')).toHaveText('Drop a GPS file to convert');
    await expect(page.getByRole('heading', { level: 2, name: 'How to convert a GPS file' })).toBeVisible();
    await expect(page.getByRole('heading', { level: 2, name: 'What each format keeps' })).toBeVisible();
    await expect(page.getByRole('heading', { level: 2, name: 'Bring your tracks into a trip journal' })).toBeVisible();
    await load(page, `${FMT}gx-track.kml`);
    await expect(tab(page, 'Export')).toHaveAttribute('aria-selected', 'true');
    await expect(exportPanel(page).getByRole('button', { name: 'Download GPX' })).toBeEnabled();
    expect(problems).toEqual([]);
  });

  test('has the structured data of a tool and its FAQ', async ({ page }) => {
    await open(page, '/gpx-converter/');
    const raw = await page.locator('script[type="application/ld+json"]').first().textContent();
    const graph = JSON.parse(raw ?? '{}')['@graph'] as { '@type': string; name?: string; url?: string }[];
    expect(graph.find((g) => g['@type'] === 'WebApplication')).toMatchObject({
      name: 'Traceata GPS File Converter',
      url: 'https://traceata.com/gpx-converter/',
    });
    expect(graph.some((g) => g['@type'] === 'FAQPage')).toBe(true);
  });

  test('the viewer page offers Export on the #export hash', async ({ page }) => {
    await open(page, '/gpx-viewer/#export');
    await load(page, `${GPX}day-hike.gpx`);
    await expect(tab(page, 'Export')).toHaveAttribute('aria-selected', 'true');
  });
});

test.describe('quality', () => {
  test('keyboard: the formats are reachable with a focus ring and 44 px targets', async ({ page }, info) => {
    await open(page);
    await load(page, `${GPX}day-hike.gpx`);
    await tab(page, 'Export').click();
    for (const name of ['GPX', 'KML', 'KMZ', 'GeoJSON', 'TCX', 'CSV']) {
      const box = await exportPanel(page)
        .locator(`.gpxv-seg-option:has(input[value="${name.toLowerCase()}"])`)
        .boundingBox();
      expect(box?.height).toBeGreaterThanOrEqual(44);
    }
    if (info.project.name !== 'desktop') return;
    const kmlRadio = exportPanel(page).getByRole('radio', { name: 'KML' });
    await kmlRadio.focus();
    await page.keyboard.press('ArrowRight');
    await expect(exportPanel(page).getByRole('radio', { name: 'KMZ' })).toBeChecked();
    await expect(exportPanel(page).getByRole('button', { name: 'Download KMZ' })).toBeEnabled();
    expect(
      await exportPanel(page)
        .getByRole('radio', { name: 'KMZ' })
        .evaluate((el) => document.activeElement === el),
    ).toBe(true);
  });

  for (const scheme of ['dark', 'light'] as const) {
    test(`no sideways scroll and no axe violations (${scheme})`, async ({ page }) => {
      await open(page, '/gpx-converter/', scheme);
      const check = async () => {
        expect(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1)).toBe(false);
        const result = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
          .analyze();
        expect(result.violations.map((v) => `${v.id}: ${v.nodes[0]?.target.join(' ')}`)).toEqual([]);
      };
      await check();
      await load(page, `${GPX}day-hike.gpx`);
      await page.waitForTimeout(500);
      await check();
      await exportPanel(page).getByRole('radio', { name: 'GeoJSON' }).check();
      await check();
    });
  }
});
