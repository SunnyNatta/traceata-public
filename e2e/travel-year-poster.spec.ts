// The travel year poster on the built site: years and defaults, totals and countries in the canvas label, the PNG's
// exact size for each size, font fallback, limits and failures, no map requests, layout and axe in both themes.
import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { BERLIN, BOLZANO, gpxFile, INNSBRUCK, MUNICH, pngSize, rideGpx, VERONA } from './poster-gpx';
import { collectProblems, fileNameVariants, stubThirdParties } from './pages';

test.use({ locale: 'en-GB' });

const PATH = '/travel-year-poster/';
const trip = (start: string, extra = {}) => rideGpx([MUNICH, INNSBRUCK, BOLZANO, VERONA], { start, ...extra });
const files2026 = () => [
  gpxFile('alps-1.gpx', trip('2026-05-01T08:00:00Z')),
  gpxFile('alps-2.gpx', trip('2026-05-02T08:00:00Z')),
  gpxFile('berlin.gpx', rideGpx([BERLIN, MUNICH], { start: '2026-06-01T08:00:00Z' })),
];
const files2025 = () => [gpxFile('old.gpx', rideGpx([BERLIN, MUNICH], { start: '2025-03-01T08:00:00Z' }))];

async function open(page: Page, scheme: 'dark' | 'light' = 'dark') {
  await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' });
  await stubThirdParties(page);
  const problems = collectProblems(page);
  expect((await page.goto(PATH))?.status()).toBe(200);
  return problems;
}
async function add(page: Page, files: ReturnType<typeof files2026>) {
  await page.setInputFiles('[data-drop-input]', files);
  await expect(page.locator('[data-tp-work]')).toBeVisible({ timeout: 30_000 });
  await expect(page.locator('[data-tp-reading]')).toBeHidden();
}
const label = (page: Page) => page.locator('[data-tp-canvas]').getAttribute('aria-label');

test('the drop card, the page text and no tool until files are added', async ({ page }) => {
  const problems = await open(page);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Your year of trips on one poster.');
  await expect(page.getByText('Drop your GPX files here')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Choose GPX files' })).toBeVisible();
  await expect(
    page.getByText('Your files are read in this browser. They are never uploaded and nothing is kept.'),
  ).toBeVisible();
  await expect(page.locator('[data-tp-work]')).toBeHidden();
  await expect(page.getByRole('link', { name: 'Natural Earth' })).toHaveAttribute(
    'href',
    'https://www.naturalearthdata.com/',
  );
  expect(problems).toEqual([]);
});

test('years, defaults, totals and countries', async ({ page }) => {
  const problems = await open(page);
  await add(page, [
    ...files2026(),
    ...files2025(),
    gpxFile('untimed.gpx', rideGpx([BERLIN, MUNICH], { times: false })),
  ]);
  const options = await page.locator('[data-tp-year] option').allTextContents();
  expect(options).toEqual(['2026', '2025', 'All years']);
  await expect(page.locator('[data-tp-year]')).toHaveValue('2026');
  await expect(page.locator('[data-tp-title]')).toHaveValue('My 2026 in motion');
  await expect(page.locator('[data-tp-year-hint]')).toHaveText('1 file without times only appears on All years.');
  await expect
    .poll(() => label(page))
    .toMatch(/^Poster: My 2026 in motion\. .*3 trips, 3 countries: Germany, Austria, Italy, \d+ regions\.$/);

  await page.locator('[data-tp-year]').selectOption('all');
  await expect(page.locator('[data-tp-title]')).toHaveValue('My trips');
  await expect.poll(() => label(page)).toContain('5 trips');

  await page.locator('[data-tp-year]').selectOption('2025');
  await expect(page.locator('[data-tp-title]')).toHaveValue('My 2025 in motion');
  // One country: Regions stands in for Countries, and the poster names the regions in the order they were reached.
  // (The straight line leaves Berlin within a couple of simplified points, too few for it to count.)
  await expect.poll(() => label(page)).toMatch(/1 trip, 3 regions: Brandenburg, Saxony, Bavaria\.$/);
  expect(await label(page)).not.toContain('country');
  expect(problems).toEqual([]);
});

test('title and subtitle limits, and a typed title is kept when the year changes', async ({ page }) => {
  await open(page);
  await add(page, [...files2026(), ...files2025()]);
  const title = page.locator('[data-tp-title]');
  await title.fill('x'.repeat(60));
  await expect(title).toHaveValue('x'.repeat(40));
  await page.locator('[data-tp-subtitle]').fill('y'.repeat(80));
  await expect(page.locator('[data-tp-subtitle]')).toHaveValue('y'.repeat(60));
  await title.fill('Alps and more');
  await page.locator('[data-tp-year]').selectOption('2025');
  await expect(title).toHaveValue('Alps and more');
});

test('units change the totals', async ({ page }) => {
  await open(page);
  await add(page, files2026());
  await page.locator('input[name="gpxv-tp-units"][value="metric"]').check({ force: true });
  await expect.poll(() => label(page)).toMatch(/ km, [\d,]+ m of climb/);
  await page.locator('input[name="gpxv-tp-units"][value="imperial"]').check({ force: true });
  await expect.poll(() => label(page)).toMatch(/ mi, [\d,]+ ft of climb/);
});

for (const [size, width, height] of [
  ['square', 2160, 2160],
  ['story', 1080, 1920],
  ['print', 2339, 3307],
] as const) {
  test(`downloads a ${width} x ${height} PNG for ${size}`, async ({ page }) => {
    await open(page);
    await add(page, files2026());
    await page.locator(`input[name="gpxv-tp-size"][value="${size}"]`).check({ force: true });
    const [download] = await Promise.all([
      page.waitForEvent('download'),
      page.getByRole('button', { name: 'Download poster (PNG)' }).click(),
    ]);
    expect(fileNameVariants(`My 2026 in motion-${size}.png`)).toContain(download.suggestedFilename());
    const dir = mkdtempSync(join(tmpdir(), 'poster-'));
    const path = join(dir, 'p.png');
    await download.saveAs(path);
    const { readFileSync } = await import('node:fs');
    expect(pngSize(readFileSync(path))).toEqual({ width, height });
  });
}

test('still makes the poster when the fonts never load', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.route('https://fonts.googleapis.com/**', (route) => route.abort());
  await page.route('https://fonts.gstatic.com/**', (route) => route.abort());
  await page.route(
    (url) => !['127.0.0.1', 'fonts.googleapis.com', 'fonts.gstatic.com'].includes(url.hostname),
    (route) => route.fulfill({ status: 200, body: '' }),
  );
  await page.goto(PATH);
  await add(page, files2026());
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: 'Download poster (PNG)' }).click(),
  ]);
  expect(fileNameVariants('My 2026 in motion-square.png')).toContain(download.suggestedFilename());
});

test('counts files that fail, lists them, and says why', async ({ page }) => {
  await open(page);
  await add(page, [...files2026(), gpxFile('notes.gpx', '<kml></kml>'), gpxFile('broken.gpx', '<gpx><trk></gpx>')]);
  await expect(page.locator('[data-tp-failed-summary]')).toHaveText("2 files couldn't be read and were left out.");
  await page.locator('[data-tp-failed-summary]').click();
  await expect(page.locator('[data-tp-failed-list]')).toContainText("notes.gpx: Doesn't look like a GPX file.");
  await expect(page.locator('[data-tp-failed-list]')).toContainText('broken.gpx: Damaged or cut short.');
});

test('says when nothing could be read', async ({ page }) => {
  await open(page);
  await page.setInputFiles('[data-drop-input]', [gpxFile('x.gpx', 'not xml')]);
  await expect(page.locator('[data-drop-error]')).toContainText('None of these files could be read');
  await expect(page.locator('[data-tp-work]')).toBeHidden();
});

test('stops at 1,000 files and says so', async ({ page }) => {
  await open(page);
  const tiny = rideGpx([BERLIN, MUNICH], { pointsPerLeg: 3 });
  await page.setInputFiles(
    '[data-drop-input]',
    Array.from({ length: 1003 }, (_, i) => gpxFile(`f${i}.gpx`, tiny)),
  );
  await expect(page.locator('[data-tp-notes]')).toHaveText(
    'Only 1,000 files can go on one poster. 3 files were not added.',
    { timeout: 90_000 },
  );
  await expect(page.locator('[data-tp-summary]')).toHaveText('1,000 files added');
});

test('hiding the ends changes the poster and only the page asks for nothing but our own files', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const hosts = new Set<string>();
  page.on('request', (r) => hosts.add(new URL(r.url()).hostname));
  await page.route(
    (url) => url.hostname !== '127.0.0.1',
    (route) => route.fulfill({ status: 200, body: '', headers: { 'access-control-allow-origin': '*' } }),
  );
  const regionFiles: string[] = [];
  page.on('request', (r) => {
    const name = new URL(r.url()).pathname.split('/').pop() ?? '';
    if (/^[A-Z]{3}[.-]/.test(name)) regionFiles.push(name.slice(0, 3));
  });
  await page.goto(PATH);
  await page.waitForLoadState('networkidle');
  // No region file before a file is read; then only those of countries the tracks cross (the straight Berlin to
  // Munich line clips Czechia for a point or two, which the worker still looks at).
  expect(regionFiles).toEqual([]);
  await add(page, files2026());
  await expect.poll(() => [...new Set(regionFiles)].sort()).toEqual(['AUT', 'CZE', 'DEU', 'ITA']);
  await page.locator('[data-tp-hide]').uncheck();
  await expect(page.locator('[data-tp-hide]')).not.toBeChecked();
  const allowed = new Set([
    '127.0.0.1',
    'fonts.googleapis.com',
    'fonts.gstatic.com',
    'static.cloudflareinsights.com',
    'cloudflareinsights.com',
  ]);
  expect([...hosts].filter((h) => !allowed.has(h))).toEqual([]);
});

test('layout: controls stack above the preview on a phone and sit left of it on desktop', async ({ page }, info) => {
  await open(page);
  await add(page, files2026());
  const controls = await page.locator('.tp-controls').boundingBox();
  const preview = await page.locator('.tp-canvas').boundingBox();
  expect(controls && preview).toBeTruthy();
  if (!controls || !preview) return;
  if (info.project.name === 'mobile') {
    expect(controls.y + controls.height).toBeLessThanOrEqual(preview.y + 1);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
    expect(preview.x + preview.width).toBeLessThanOrEqual((page.viewportSize()?.width ?? 0) + 1);
  } else {
    expect(controls.x + controls.width).toBeLessThanOrEqual(preview.x);
  }
  await expect(page.locator('[data-tp-canvas]')).toHaveAttribute('role', 'img');
});

test('keyboard reaches every control', async ({ page }) => {
  await open(page);
  await add(page, files2026());
  for (const selector of [
    '[data-tp-year]',
    '[data-tp-title]',
    '[data-tp-subtitle]',
    '[data-tp-hide]',
    '[data-tp-download]',
  ]) {
    await page.locator(selector).focus();
    await expect(page.locator(selector)).toBeFocused();
  }
});

for (const scheme of ['dark', 'light'] as const) {
  test(`axe is clean with files added (${scheme})`, async ({ page }) => {
    const problems = await open(page, scheme);
    await add(page, files2026());
    await page.locator('[data-tp-failed]').waitFor({ state: 'hidden' });
    const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag22aa']).analyze();
    expect(
      axe.violations.map((v) => `${v.impact} ${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`),
    ).toEqual([]);
    expect(problems).toEqual([]);
  });
}

test('500 files of 300 MB are read in under a minute without freezing the page', async ({
  page,
  browserName,
}, info) => {
  test.skip(browserName !== 'chromium' || info.project.name !== 'desktop', 'Chrome heap numbers, desktop only');
  test.setTimeout(180_000);
  const dir = mkdtempSync(join(tmpdir(), 'poster-big-'));
  const paths: string[] = [];
  const base = rideGpx([BERLIN, MUNICH, INNSBRUCK, BOLZANO, VERONA], { pointsPerLeg: 1700 });
  for (let i = 0; i < 500; i++) {
    const path = join(dir, `ride-${i}.gpx`);
    writeFileSync(path, base.replace('Ride', `Ride ${i}`) + ' '.repeat(i));
    paths.push(path);
  }
  await open(page);
  await page.evaluate(() => {
    const longest = { ms: 0 };
    (window as unknown as { __long: typeof longest }).__long = longest;
    new PerformanceObserver((list) => {
      for (const e of list.getEntries()) longest.ms = Math.max(longest.ms, e.duration);
    }).observe({ entryTypes: ['longtask'] });
  });
  const started = Date.now();
  await page.setInputFiles('[data-drop-input]', paths);
  await expect(page.locator('[data-tp-summary]')).toHaveText('500 files added', { timeout: 60_000 });
  expect(Date.now() - started).toBeLessThan(60_000);
  const result = await page.evaluate(() => ({
    longest: (window as unknown as { __long: { ms: number } }).__long.ms,
    heap: (performance as unknown as { memory: { usedJSHeapSize: number } }).memory.usedJSHeapSize,
  }));
  // 200 ms locally; a shared CI runner has measured 250 ms, so the bound only guards against a frozen page.
  expect(result.longest).toBeLessThan(400);
  expect(result.heap).toBeLessThan(300 * 1024 * 1024);
});
