// The GPX workspace's Clean mode, on the built site: the rules and their counts, the Before / After table, Show
// removed points, the spike buttons, Apply (View numbers change), Download, Undo, the landing page, keyboard and axe
// in both themes. Fixtures are in tests/fixtures/gpx.
import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { parseGpxDocument } from '../src/scripts/gpx/document';
import { collectProblems, stubThirdParties } from './pages';

test.use({ locale: 'en-GB' });
const FIX = 'tests/fixtures/gpx/';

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
const stage = (page: Page) => page.locator('[data-gpxv-stage]');
async function load(page: Page, name: string) {
  await page.setInputFiles('[data-drop-input]', FIX + name);
  await expect(stage(page)).toHaveAttribute('data-state', 'loaded', { timeout: 30_000 });
  await expect(page.locator('[data-gpxv-panel]')).toBeVisible();
}
const tab = (page: Page, name: string) => page.getByRole('tab', { name });
const mode = (page: Page) => page.getByRole('tabpanel', { name: 'Clean' });
const summary = (page: Page) => mode(page).locator('[data-clean-summary]');
const count = (page: Page, name: string) => mode(page).locator(`[data-clean-count="${name}"]`);
const row = (page: Page, name: string) => mode(page).locator(`[data-clean-row="${name}"] td`);
const apply = (page: Page) => page.getByRole('button', { name: 'Apply' });
async function openClean(page: Page, file = 'city-spikes.gpx') {
  const problems = await open(page);
  await load(page, file);
  await tab(page, 'Clean').click();
  await expect(mode(page).getByText('Remove GPS spikes')).toBeVisible();
  return problems;
}
const points = (page: Page) =>
  page.locator('[data-gpxv-well-list]').getByText('Points').locator('xpath=../dd').innerText();

test.describe('rules and counts', () => {
  test('opens on spikes and duplicates, with the activity guessed from the file, and counts each rule', async ({
    page,
  }) => {
    const problems = await openClean(page);
    await expect(mode(page).getByLabel('Remove GPS spikes')).toBeChecked();
    await expect(mode(page).getByLabel('Remove duplicate points')).toBeChecked();
    await expect(mode(page).getByLabel('Merge stop clusters')).not.toBeChecked();
    await expect(mode(page).getByLabel('Reduce to at most')).not.toBeChecked();
    await expect(mode(page).getByLabel('Activity')).toHaveValue('driving');
    await expect(count(page, 'spikes')).toHaveText('6 spikes');
    await expect(count(page, 'duplicates')).toHaveText('3 duplicates');
    await expect(summary(page)).toHaveText('Removes 9 of 489 points.');
    await expect(apply(page)).toBeEnabled();
    expect(problems).toEqual([]);
  });

  test("Activity starts from the viewer's guess and can be changed to any of the four", async ({ page }) => {
    await openClean(page);
    const activity = mode(page).getByLabel('Activity');
    for (const value of ['foot', 'cycling', 'water-snow-air', 'driving']) {
      await activity.selectOption(value);
      await expect(activity).toHaveValue(value);
      await expect(count(page, 'spikes')).toHaveText('6 spikes');
    }
    await mode(page).getByLabel('Remove GPS spikes').uncheck();
    await expect(activity).toBeDisabled();
    await expect(count(page, 'spikes')).toHaveText('');
  });

  test('Merge stop clusters counts the points in the stops, and its radius is chosen', async ({ page }) => {
    await openClean(page, 'long-stop.gpx');
    await expect(mode(page).getByLabel('Radius')).toBeDisabled();
    await mode(page).getByLabel('Merge stop clusters').check();
    await expect(mode(page).getByLabel('Radius')).toHaveValue('10');
    await expect(count(page, 'stops')).toHaveText('1,198 points in 1 stop');
    await mode(page).getByLabel('Radius').selectOption('5');
    await expect(count(page, 'stops')).toHaveText('1,198 points in 1 stop');
  });

  test('Reduce shows the points before and after, and the tolerance hint', async ({ page }) => {
    await openClean(page, 'long-stop.gpx');
    await mode(page).getByLabel('Remove duplicate points').uncheck();
    await mode(page).getByLabel('Remove GPS spikes').uncheck();
    await expect(summary(page)).toHaveText('Nothing to clean with these settings.');
    await expect(apply(page)).toBeDisabled();
    await mode(page).getByLabel('Reduce to at most').check();
    await mode(page).getByLabel('Points', { exact: true }).selectOption('500');
    await expect(count(page, 'reduce')).toHaveText(/^1,400 → \d+ points$/);
    const to = Number(((await count(page, 'reduce').textContent()) ?? '').match(/→ (\d+)/)?.[1]);
    expect(to).toBeLessThanOrEqual(500);
    await expect(mode(page).locator('[data-clean-tolerance]')).toContainText('Keeps every turn wider than about');
    await expect(apply(page)).toBeEnabled();
  });

  test('with every rule off, Apply is disabled and says why', async ({ page }) => {
    await openClean(page);
    await mode(page).getByLabel('Remove GPS spikes').uncheck();
    await mode(page).getByLabel('Remove duplicate points').uncheck();
    await expect(apply(page)).toBeDisabled();
    await expect(page.locator('#gpxv-msg-clean')).toContainText('Nothing to clean with these settings.');
  });
});

test.describe('Before / After', () => {
  test('shows points, distance, max speed and climb, and marks what changed by more than 1 percent', async ({
    page,
  }) => {
    await openClean(page);
    const table = mode(page).locator('.gpxw-compare');
    await expect(table.getByRole('columnheader', { name: 'Before' })).toBeVisible();
    await expect(table.getByRole('columnheader', { name: 'After' })).toBeVisible();
    await expect(row(page, 'points').nth(0)).toHaveText('489');
    await expect(row(page, 'points').nth(1)).toContainText('480');
    // The spikes added more than 20 percent to the distance.
    await expect(row(page, 'distance').nth(1)).toHaveClass(/gpxw-changed/);
    await expect(row(page, 'distance').nth(1).locator('small')).toHaveText(/^−[\d.]+ km$/);
    await expect(row(page, 'maxSpeed').nth(1)).toContainText('km/h');
    await expect(row(page, 'climb').nth(0)).toContainText('m');
  });
});

test.describe('the map overlay', () => {
  test('spikes are buttons named by time, a press opens a popup, and Show removed points toggles them', async ({
    page,
  }) => {
    await openClean(page);
    const pins = page.getByRole('button', { name: /^Spike removed at / });
    await expect(pins).toHaveCount(6);
    const first = pins.first();
    expect((await first.boundingBox())?.width).toBeGreaterThanOrEqual(44);
    await first.click();
    await expect(page.locator('.maplibregl-popup')).toContainText(
      /^Spike removed · [\d,.]+ (m|km) off the track · \d\d:\d\d/,
    );
    await mode(page).getByLabel('Show removed points').uncheck();
    await expect(pins).toHaveCount(0);
    await mode(page).getByLabel('Show removed points').check();
    await expect(pins).toHaveCount(6);
  });
});

test.describe('Apply', () => {
  test('makes the cleaned version, View shows the new numbers, Download is that file, Undo goes back', async ({
    page,
  }) => {
    await openClean(page);
    await apply(page).click();
    await expect(tab(page, 'View')).toHaveAttribute('aria-selected', 'true');
    await expect.poll(() => points(page)).toBe('480');
    await expect(page.locator('[data-gpxv-toast]')).toContainText('Removed 6 spikes, 3 duplicates.');
    const wait = page.waitForEvent('download');
    await page
      .locator('[data-gpxv-action="download"]')
      .first()
      .evaluate((el) => (el as HTMLElement).click());
    const download = await wait;
    const parsed = parseGpxDocument(readFileSync((await download.path()) ?? '', 'utf8'), 'x.gpx');
    expect(parsed.ok && parsed.doc.tracks[0].segments[0].points).toHaveLength(480);
    await page.getByRole('button', { name: /^Undo Removed 6 spikes/ }).click();
    await expect.poll(() => points(page)).toBe('489');
  });

  test('leaving without applying changes nothing', async ({ page }) => {
    await openClean(page);
    await tab(page, 'View').click();
    await expect.poll(() => points(page)).toBe('489');
    await expect(page.getByRole('button', { name: /^Undo/ })).toBeDisabled();
  });
});

test.describe('the landing page', () => {
  test('opens the workspace in Clean mode, with the page copy and no request but the map style', async ({ page }) => {
    const problems = await open(page, '/gpx-cleaner/');
    await expect(page).toHaveTitle('GPX Cleaner: Fix GPS Spikes, Reduce Points | Traceata');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Clean up a GPX track.');
    await expect(page.locator('.tool-drop-title')).toHaveText('Drop a GPX file to clean');
    await expect(page.getByRole('heading', { level: 2, name: 'How to clean a GPX file' })).toBeVisible();
    await expect(page.getByRole('heading', { level: 2, name: 'What each rule does' })).toBeVisible();
    await load(page, 'city-spikes.gpx');
    await expect(tab(page, 'Clean')).toHaveAttribute('aria-selected', 'true');
    await expect(count(page, 'spikes')).toHaveText('6 spikes');
    expect(problems).toEqual([]);
  });

  test('has the structured data of a tool and its FAQ', async ({ page }) => {
    await open(page, '/gpx-cleaner/');
    const raw = await page.locator('script[type="application/ld+json"]').first().textContent();
    const graph = JSON.parse(raw ?? '{}')['@graph'] as { '@type': string; name?: string; url?: string }[];
    expect(graph.find((g) => g['@type'] === 'WebApplication')).toMatchObject({
      name: 'Traceata GPX Cleaner',
      url: 'https://traceata.com/gpx-cleaner/',
    });
    expect(graph.some((g) => g['@type'] === 'FAQPage')).toBe(true);
  });

  test('the viewer page offers Clean on the #clean hash', async ({ page }) => {
    await open(page, '/gpx-viewer/#clean');
    await load(page, 'city-spikes.gpx');
    await expect(tab(page, 'Clean')).toHaveAttribute('aria-selected', 'true');
  });
});

test.describe('quality', () => {
  test('keyboard: every rule, select and Apply is reachable with a focus ring and 44 px targets', async ({
    page,
  }, info) => {
    await openClean(page);
    const keys = info.project.name === 'desktop';
    for (const label of [
      'Remove GPS spikes',
      'Merge stop clusters',
      'Remove duplicate points',
      'Reduce to at most',
      'Show removed points',
    ]) {
      const box = await mode(page).locator('.gpxw-check', { hasText: label }).boundingBox();
      expect(box?.height).toBeGreaterThanOrEqual(44);
    }
    for (const select of ['Activity', 'Radius', 'Points']) {
      const box = await mode(page).getByLabel(select, { exact: true }).boundingBox();
      expect(box?.height).toBeGreaterThanOrEqual(44);
    }
    if (!keys) return;
    const spikes = mode(page).getByLabel('Remove GPS spikes');
    await tab(page, 'Clean').focus();
    for (let i = 0; i < 20 && !(await spikes.evaluate((el) => el === document.activeElement)); i++)
      await page.keyboard.press('Tab');
    expect(await spikes.evaluate((el) => el === document.activeElement)).toBe(true);
    expect(await spikes.evaluate((el) => getComputedStyle(el).outlineStyle)).not.toBe('none');
    await page.keyboard.press('Space');
    await expect(spikes).not.toBeChecked();
    await page.keyboard.press('Space');
    await expect(spikes).toBeChecked();
    const pin = page.getByRole('button', { name: /^Spike removed at / }).first();
    await pin.focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('.maplibregl-popup')).toBeVisible();
  });

  for (const scheme of ['dark', 'light'] as const) {
    test(`no sideways scroll and no axe violations (${scheme})`, async ({ page }) => {
      await open(page, '/gpx-cleaner/', scheme);
      await load(page, 'city-spikes.gpx');
      await page.waitForTimeout(500);
      for (const step of ['spikes', 'stops', 'reduce']) {
        if (step === 'stops') await mode(page).getByLabel('Merge stop clusters').check();
        if (step === 'reduce') await mode(page).getByLabel('Reduce to at most').check();
        await page.waitForTimeout(200);
        const scrolls = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
        expect(scrolls).toBe(false);
        const result = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
          .analyze();
        expect(result.violations.map((v) => `${v.id}: ${v.nodes[0]?.target.join(' ')}`)).toEqual([]);
      }
    });
  }

  test('a 200,000-point file updates the counts quickly after a change (about 300 ms alone; the bound leaves room for a runner busy with other workers)', async ({
    page,
  }, info) => {
    test.skip(info.project.name !== 'desktop', 'timed on the desktop project only');
    test.setTimeout(120_000);
    const rows: string[] = [];
    for (let i = 0; i < 200_000; i++) {
      const t = new Date(Date.UTC(2026, 4, 1, 6, 0, 0) + i * 1000).toISOString();
      rows.push(
        `<trkpt lat="${(46 + i * 2e-5).toFixed(6)}" lon="${(8 + Math.sin(i / 400) * 0.002).toFixed(6)}"><ele>${(1000 + (i % 50)).toFixed(1)}</ele><time>${t}</time></trkpt>`,
      );
    }
    const text = `<?xml version="1.0"?><gpx version="1.1" creator="t" xmlns="http://www.topografix.com/GPX/1/1"><trk><name>Big</name><trkseg>${rows.join('\n')}</trkseg></trk></gpx>`;
    await open(page);
    await page.setInputFiles('[data-drop-input]', {
      name: 'big.gpx',
      mimeType: 'application/gpx+xml',
      buffer: Buffer.from(text),
    });
    await expect(stage(page)).toHaveAttribute('data-state', 'loaded', { timeout: 90_000 });
    await tab(page, 'Clean').click();
    await expect(count(page, 'spikes')).toHaveText('0 spikes', { timeout: 15_000 });
    const started = Date.now();
    await mode(page).getByLabel('Merge stop clusters').check();
    await expect(count(page, 'stops')).toBeVisible();
    await expect(count(page, 'stops')).not.toHaveText('');
    info.annotations.push({ type: 'update time', description: `${Date.now() - started} ms` });
    // Guards against a blocked main thread (seconds), not the 300 ms figure: with every spec running in parallel it measured 852 ms.
    expect(Date.now() - started).toBeLessThan(1500);
  });
});
