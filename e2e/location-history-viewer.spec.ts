// The location history viewer on the built site: each export shape opens, the overview numbers, year and month
// filters, trips, a day, GPX downloads (home never written), the written errors, an opt-in map, layout and axe.
import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { collectProblems, stubThirdParties } from './pages';

test.use({ timezoneId: 'UTC', locale: 'en-GB' });
const PATH = '/location-history-viewer/';
const TMP = mkdtempSync(join(tmpdir(), 'lh-'));
const FX = 'tests/fixtures/history';
type Scheme = 'dark' | 'light';

async function open(page: Page, scheme: Scheme = 'dark') {
  await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' });
  await stubThirdParties(page);
  const problems = collectProblems(page);
  expect((await page.goto(PATH))?.status()).toBe(200);
  return problems;
}
async function load(page: Page, file: string) {
  await page.setInputFiles('[data-drop-input]', file.includes('/') ? file : `${FX}/${file}`);
  await expect(page.locator('[data-lh-work]')).toBeVisible({ timeout: 60_000 });
}
const stat = (page: Page, n: string) => page.locator(`[data-lh-stat="${n}"]`);

test('page, drop card, three shapes, overview', async ({ page }, info) => {
  const problems = await open(page);
  await expect(page).toHaveTitle('Google Location History Viewer, Private | Traceata');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'See your location history without handing it over.',
  );
  await expect(page.getByText('Drop your location history file here')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Choose the file' })).toBeVisible();
  await expect(
    page.getByText(
      'Your location history is read in this browser. It is never uploaded and nothing is kept, not even after a reload.',
    ),
  ).toBeVisible();
  if (info.project.name === 'desktop')
    await expect(page.locator('[data-drop-input]')).toHaveAttribute('accept', '.json,application/json');
  else await expect(page.locator('[data-drop-input]')).not.toHaveAttribute('accept', /./);
  await expect(page.getByRole('link', { name: "Google's help page" })).toHaveAttribute(
    'href',
    /support\.google\.com\/maps\/answer\/6258979/,
  );
  const tiles: string[] = [];
  page.on('request', (r) => {
    if (/openfreemap|maplibre/i.test(r.url())) tiles.push(r.url());
  });

  for (const file of ['semantic-object.json', 'semantic-array.json']) {
    await page.reload();
    await load(page, file);
    await expect(stat(page, 'distance')).toContainText('753.0');
    await expect(stat(page, 'places')).toHaveText('4');
    await expect(stat(page, 'countries')).toHaveText('3');
    await expect(stat(page, 'days')).toHaveText('26');
    await expect(page.locator('[data-lh-summary]')).toContainText('April 2024 \u2013 May 2024');
    await expect(page.locator('[data-lh-countries] li')).toHaveCount(3);
    await expect(page.locator('[data-lh-ways] svg')).toHaveCount(1);
    await expect(page.locator('[data-lh-ways-table] tbody tr')).toHaveCount(3);
    await expect(page.locator('[data-lh-skipped]')).toContainText(/unusable record/);
  }
  await page.reload();
  await load(page, 'records.json');
  await expect(page.locator('[data-lh-summary]')).toContainText('March 2014 \u2013 June 2015');
  await expect(page.locator('[data-lh-skipped]')).toHaveText('3 unusable records were skipped.');
  expect(tiles).toEqual([]);
  expect(problems).toEqual([]);
});

test('year and month filters, announcements, keyboard', async ({ page }) => {
  await open(page);
  await load(page, 'records.json');
  const years = page.locator('[data-lh-years] button');
  await expect(years).toHaveText(['All', '2014', '2015']);
  await expect(years.nth(0)).toHaveAttribute('aria-pressed', 'true');
  await years.nth(2).click();
  await expect(years.nth(2)).toHaveAttribute('aria-pressed', 'true');
  await expect(years.nth(0)).toHaveAttribute('aria-pressed', 'false');
  await expect(page.locator('[data-lh-live]')).toHaveText(/^Showing 2015: .*, 1 country\.$/);
  const months = page.locator('[data-lh-months] button');
  await expect(months).toHaveCount(12);
  await expect(months.nth(5)).toBeEnabled();
  await expect(months.nth(0)).toBeDisabled();
  await months.nth(5).click();
  await expect(months.nth(5)).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('[data-lh-live]')).toHaveText(/^Showing June 2015/);
  await months.nth(5).click();
  await expect(months.nth(5)).toHaveAttribute('aria-pressed', 'false');
  await years.nth(2).click(); // pressing the pressed year goes back to All
  await expect(years.nth(0)).toHaveAttribute('aria-pressed', 'true');
  // keyboard: focus a year button and press Enter
  await years.nth(1).focus();
  await page.keyboard.press('Enter');
  await expect(years.nth(1)).toHaveAttribute('aria-pressed', 'true');
  await expect(years.nth(1)).toBeFocused();
  for (const b of await years.all()) expect((await b.boundingBox())?.height).toBeGreaterThanOrEqual(44);
  for (const b of await months.all()) expect((await b.boundingBox())?.height).toBeGreaterThanOrEqual(44);
});

test('a filter keeps focus at once and never pulls it back later', async ({ page }) => {
  await open(page);
  await load(page, 'records.json');
  const live = page.locator('[data-lh-live]');
  const focused = () => page.evaluate(() => (document.activeElement as HTMLElement | null)?.dataset.year);
  // Press 2015, then move on to 2014 before the numbers for 2015 have arrived.
  const atOnce = await page.evaluate(() => {
    const year = (y: string) => document.querySelector<HTMLButtonElement>(`[data-lh-years] [data-year="${y}"]`);
    year('2015')?.focus();
    year('2015')?.click();
    const now = (document.activeElement as HTMLElement | null)?.dataset.year;
    year('2014')?.focus();
    return now;
  });
  expect(atOnce).toBe('2015');
  await expect(live).toHaveText(/^Showing 2015/);
  expect(await focused()).toBe('2014');
  // Pressing a pressed month or year again clears it and keeps focus where it was.
  await page.locator('[data-lh-months] [data-month="6"]').click();
  await page.locator('[data-lh-months] [data-month="6"]').click();
  await expect(page.locator('[data-lh-months] [data-month="6"]')).toBeFocused();
  await page.locator('[data-lh-years] [data-year="2015"]').click();
  await expect(page.locator('[data-lh-years] [data-year="2015"]')).toBeFocused();
});

test('trips, a day, GPX downloads, hide home', async ({ page }) => {
  await open(page);
  await load(page, 'semantic-object.json');
  const trip = page.locator('[data-lh-trips] li');
  await expect(trip).toHaveCount(1);
  await expect(trip).toContainText('12\u201319 May 2024');
  await expect(trip).toContainText('7 nights');
  await expect(trip).toContainText('Austria, Italy');
  const saveTrip = trip.getByRole('button', { name: /Save .* as GPX/ });
  const dl1 = page.waitForEvent('download');
  await saveTrip.click();
  const d1 = await dl1;
  expect(d1.suggestedFilename()).toBe('2024-05-12-2024-05-19-location-history.gpx');
  const path1 = join(TMP, 'trip.gpx');
  await d1.saveAs(path1);
  const text = readFileSync(path1, 'utf8');
  expect(text).toContain('<trk>');
  expect(text).not.toContain('48.1371');
  expect(text).not.toContain('11.5754');

  await page.locator('[data-lh-date]').fill('2024-05-14');
  await expect(page.locator('[data-lh-day-list] li').first()).toContainText('Visit');
  const dl2 = page.waitForEvent('download');
  await page.locator('[data-lh-day-save]').click();
  const d2 = await dl2;
  expect(d2.suggestedFilename()).toBe('2024-05-14-location-history.gpx');
  await d2.saveAs(join(TMP, 'day.gpx'));
  expect(readFileSync(join(TMP, 'day.gpx'), 'utf8')).toMatch(/Tuesday,? 14 May 2024/);

  await page.locator('[data-lh-date]').fill('2020-01-01');
  await expect(page.locator('[data-lh-day-empty]')).toBeVisible();
  await expect(page.locator('[data-lh-day-save]')).toBeHidden();
  await expect(page.locator('[data-lh-hide]')).toBeChecked();
  // Home is nowhere in the page text.
  expect(await page.locator('[data-lh-work]').innerText()).not.toMatch(/48\.137|11\.575/);
});

test('errors', async ({ page }) => {
  await open(page);
  writeFileSync(join(TMP, 'notjson.json'), '<gpx/>');
  writeFileSync(join(TMP, 'other.json'), '{"a":1}');
  await page.setInputFiles('[data-drop-input]', join(TMP, 'notjson.json'));
  await expect(page.locator('[data-drop-error-text]')).toHaveText(
    "This file isn't a location history export (it isn't JSON).",
  );
  await page.setInputFiles('[data-drop-input]', join(TMP, 'other.json'));
  await expect(page.locator('[data-drop-error-text]')).toContainText('Records.json from Google Takeout.');
  await expect(page.locator('[data-lh-work]')).toBeHidden();
});

test('map is opt-in', async ({ page }) => {
  await open(page);
  const requests: string[] = [];
  page.on('request', (r) => {
    if (/openfreemap|maplibre/i.test(r.url())) requests.push(r.url());
  });
  await load(page, 'semantic-object.json');
  await expect(
    page.getByText(
      'Loads map tiles from OpenFreeMap for the areas you look at. The tile server sees those areas, never your file.',
    ),
  ).toBeVisible();
  expect(requests).toEqual([]);
  await page.getByRole('button', { name: 'Show on a map' }).click();
  await expect.poll(() => requests.length, { timeout: 20_000 }).toBeGreaterThan(0);
  await expect(page.locator('[data-lh-map-wrap]')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Fit everything' })).toBeVisible();
});

for (const scheme of ['dark', 'light'] as const) {
  test(`layout and axe (${scheme})`, async ({ page }) => {
    const problems = await open(page, scheme);
    for (const state of ['drop', 'work'] as const) {
      if (state === 'work') await load(page, 'semantic-object.json');
      const scroll = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(scroll).toBeLessThanOrEqual(0);
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag22aa']).analyze();
      expect(results.violations.map((v) => `${v.id}: ${v.nodes[0]?.html}`)).toEqual([]);
      for (const b of await page.locator('.lh-work button:visible').all()) {
        const box = await b.boundingBox();
        expect(box?.height ?? 44).toBeGreaterThanOrEqual(43);
      }
    }
    expect(problems).toEqual([]);
  });
}
