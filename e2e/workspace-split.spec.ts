// The GPX workspace's Split mode, on the built site: ways to split, the parts list, downloads (single file and ZIP),
// Keep only this part, the landing page, keyboard and axe in both themes. Fixtures are in tests/fixtures/gpx.
import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Locator, type Page } from '@playwright/test';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { parseGpxDocument } from '../src/scripts/gpx/document';
import { readZip } from '../tests/tools/readZip';
import { collectProblems, fileNameVariants, stubThirdParties } from './pages';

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
async function load(page: Page, name: string | { name: string; mimeType: string; buffer: Buffer }) {
  await page.setInputFiles('[data-drop-input]', typeof name === 'string' ? FIX + name : name);
  await expect(stage(page)).toHaveAttribute('data-state', 'loaded', { timeout: 30_000 });
  await expect(page.locator('[data-gpxv-panel]')).toBeVisible();
}
const tab = (page: Page, name: string) => page.getByRole('tab', { name });
const mode = (page: Page) => page.getByRole('tabpanel', { name: 'Split' });
const rows = (page: Page) => mode(page).locator('.gpxw-parts > li');
const names = (page: Page) => mode(page).locator('.gpxw-row-name').allTextContents();
const summary = (page: Page) => mode(page).locator('[data-split-summary]');
const splitBy = (page: Page, label: string) => mode(page).getByLabel(label, { exact: true });
async function openSplit(page: Page, file = 'three-days.gpx') {
  await open(page);
  await load(page, file);
  await tab(page, 'Split').click();
  await expect(mode(page).getByText('Split by')).toBeVisible();
}
async function pick(page: Page, label: string) {
  await splitBy(page, label).check({ force: true });
}
async function savedFile(page: Page, click: () => Promise<void>) {
  const wait = page.waitForEvent('download');
  await click();
  const download = await wait;
  return { name: download.suggestedFilename(), path: await download.path() };
}

test.describe('ways to split', () => {
  test('opens on Day for a file with times, in the file zone, with the parts listed', async ({ page }) => {
    const problems = await open(page);
    await load(page, 'three-days.gpx');
    await expect(tab(page, 'Split')).toBeEnabled();
    await tab(page, 'Split').click();
    await expect(splitBy(page, 'Day')).toBeChecked();
    await expect(mode(page).getByLabel('Time zone', { exact: true })).toHaveText(
      /^The file's time zone \(GMT\+2\)\s*This device's time zone \(/,
    );
    expect(await mode(page).getByLabel('Time zone', { exact: true }).inputValue()).toBe('0');
    expect(await names(page)).toEqual([
      'Alps week – Wed, 13 May 2026',
      'Alps week – Thu, 14 May 2026',
      'Alps week – Fri, 15 May 2026',
    ]);
    await expect(rows(page).first().locator('.gpxw-row-date')).toHaveText(/^\d+\.\d+ km · 8 h 00 min · 22 points$/);
    expect(problems).toEqual([]);
  });

  test('a file without times starts on Equal parts and says why Day and Stops are off', async ({ page }) => {
    await openSplit(page, 'no-times.gpx');
    await expect(splitBy(page, 'Day')).toBeDisabled();
    await expect(splitBy(page, 'Stops')).toBeDisabled();
    await expect(splitBy(page, 'Equal parts')).toBeChecked();
    await expect(mode(page).getByText('Needs times in the file')).toBeVisible();
    await expect(rows(page).first().locator('.gpxw-row-date')).toContainText('No times');
  });

  test('the zone select changes where a day ends', async ({ page }) => {
    await openSplit(page, 'night-ride-dst.gpx');
    await mode(page).getByLabel('Time zone', { exact: true }).selectOption({ index: 0 });
    // The file writes Z times, so its zone is UTC: one day ends at 00:00 UTC.
    expect((await names(page)).length).toBe(2);
    await expect(mode(page).getByLabel('Time zone', { exact: true })).toContainText("The file's time zone (GMT)");
  });

  test('Stops: the gap defaults to 1 hour and each longer gap makes fewer parts', async ({ page }) => {
    await openSplit(page);
    await pick(page, 'Stops');
    const gap = mode(page).getByLabel('Gap at least');
    await expect(gap.locator('option')).toHaveText(['15 min', '30 min', '1 hour', '2 hours', '4 hours', '8 hours']);
    expect(await gap.evaluate((el) => (el as HTMLSelectElement).selectedOptions[0].textContent?.trim())).toBe('1 hour');
    await expect(rows(page)).toHaveCount(4);
    await gap.selectOption({ label: '8 hours' });
    await expect(rows(page)).toHaveCount(3);
    await gap.selectOption({ label: '15 min' });
    // Every 15 minute step is a gap of at least 15 minutes, so every point starts a part.
    await expect(rows(page)).toHaveCount(40);
  });

  test('Equal parts: 2 to 20, default 2, parts join up', async ({ page }) => {
    await openSplit(page);
    await pick(page, 'Equal parts');
    const parts = mode(page).getByLabel('Parts', { exact: true });
    await expect(parts).toHaveValue('2');
    await expect(parts).toHaveAttribute('min', '2');
    await expect(parts).toHaveAttribute('max', '20');
    await expect(rows(page)).toHaveCount(2);
    await parts.fill('5');
    await expect(rows(page)).toHaveCount(5);
    await parts.fill('99');
    await parts.blur();
    await expect(parts).toHaveValue('20');
    await expect(rows(page)).toHaveCount(20);
    expect(await names(page)).toContain('Alps week – part 20 of 20');
  });

  test('Points I choose: add, list, remove, never twice at one point, focus moves on', async ({ page }) => {
    await openSplit(page);
    await pick(page, 'Points I choose');
    const slider = mode(page).getByLabel('Cut at', { exact: true });
    const add = mode(page).getByRole('button', { name: 'Add cut here' });
    await expect(mode(page).locator('[data-split-summary]')).toHaveText('Nothing to split with these settings.');
    await slider.fill('10');
    await expect(slider).toHaveAttribute('aria-valuetext', /^\d+(\.\d+)? (km|m) · \d\d:\d\d$/);
    await add.click();
    await expect(add).toBeDisabled();
    await slider.fill('30');
    await add.click();
    const chips = mode(page).locator('.gpxw-chip');
    await expect(chips).toHaveCount(2);
    await expect(chips.first()).toHaveText(/^Cut at .* · \d\d:\d\d$/);
    await expect(rows(page)).toHaveCount(3);
    await mode(page)
      .getByRole('button', { name: /^Remove cut at/ })
      .first()
      .focus();
    await page.keyboard.press('Enter');
    await expect(chips).toHaveCount(1);
    await expect(mode(page).getByRole('button', { name: /^Remove cut at/ })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(chips).toHaveCount(0);
    await expect(add).toBeFocused();
    await expect(rows(page)).toHaveCount(0);
  });

  test('pressing the track on the map moves the slider to the nearest point', async ({ page }) => {
    await openSplit(page);
    await pick(page, 'Points I choose');
    const slider = mode(page).getByLabel('Cut at', { exact: true });
    const before = await slider.inputValue();
    const map = await page.locator('[data-gpxv-map]').boundingBox();
    const panel = await page.locator('[data-gpxv-panel]').boundingBox();
    if (!map || !panel) throw new Error('no map');
    // Press the part of the map the panel does not cover: right of a side panel, above a bottom sheet.
    const beside = panel.width < map.width * 0.8;
    await page.mouse.click(
      beside ? (panel.x + panel.width + map.x + map.width) / 2 : map.x + map.width * 0.8,
      beside ? map.y + map.height * 0.2 : (map.y + panel.y) / 2,
    );
    await expect.poll(() => slider.inputValue()).not.toBe(before);
  });

  test('says why there is nothing to split, and refuses more than 100 parts', async ({ page }) => {
    await openSplit(page);
    await pick(page, 'Points I choose');
    await expect(summary(page)).toHaveText('Nothing to split with these settings.');
    await expect(mode(page).getByRole('button', { name: 'Download all (.zip)' })).toBeDisabled();
    await expect(rows(page)).toHaveCount(0);

    const points = Array.from({ length: 120 }, (_, i) => {
      const day = new Date(Date.UTC(2026, 0, 1 + i, 12)).toISOString();
      return `<trkpt lat="${46 + i * 0.001}" lon="${8 + i * 0.001}"><time>${day}</time></trkpt>`;
    });
    const text = `<?xml version="1.0"?><gpx version="1.1" creator="t" xmlns="http://www.topografix.com/GPX/1/1"><trk><name>Year</name><trkseg>${points.join('')}</trkseg></trk></gpx>`;
    await page.goto('/gpx-viewer/');
    await load(page, { name: 'year.gpx', mimeType: 'application/gpx+xml', buffer: Buffer.from(text) });
    await tab(page, 'Split').click();
    await expect(summary(page)).toHaveText('This would make 120 parts. Choose a bigger gap or fewer cuts.');
    await expect(mode(page).getByRole('button', { name: 'Download all (.zip)' })).toBeDisabled();
    await expect(rows(page)).toHaveCount(0);
  });
});

test.describe('the parts', () => {
  test('rows have a swatch, name, numbers, Download and Keep only this part; the map has numbered badges', async ({
    page,
  }) => {
    await openSplit(page);
    const first = rows(page).first();
    await expect(first.locator('.gpxw-swatch')).toHaveAttribute('aria-hidden', 'true');
    await expect(first.getByRole('button', { name: 'Download' })).toBeVisible();
    await expect(first.getByRole('button', { name: 'Keep only this part' })).toBeVisible();
    const badges = page.locator('.gpxw-number');
    await expect(badges).toHaveText(['1', '2', '3']);
    await expect(badges.first()).toHaveAttribute('aria-hidden', 'true');
    const box = await badges.first().boundingBox();
    expect(box?.width).toBe(24);
    expect(box?.height).toBe(24);
  });

  test('the action bar offers Download all (.zip) and Cancel instead of Apply', async ({ page }) => {
    await openSplit(page);
    await expect(mode(page).getByRole('button', { name: 'Download all (.zip)' })).toBeEnabled();
    await expect(mode(page).getByRole('button', { name: 'Apply' })).toHaveCount(0);
    await expect(mode(page).getByRole('button', { name: 'Cancel' })).toBeVisible();
    await mode(page).getByRole('button', { name: 'Cancel' }).click();
    await tab(page, 'Trim').click();
    await expect(page.getByRole('tabpanel', { name: 'Trim' }).getByRole('button', { name: 'Apply' })).toBeVisible();
  });
});

test.describe('downloads', () => {
  test('one part is a GPX file with the part name, first time, bounds, its tracks and its waypoints', async ({
    page,
  }) => {
    await openSplit(page);
    const saved = await savedFile(page, () => rows(page).nth(1).getByRole('button', { name: 'Download' }).click());
    expect(fileNameVariants('Alps week-day-2026-05-14.gpx')).toContain(saved.name);
    const text = readFileSync(saved.path, 'utf8');
    const parsed = parseGpxDocument(text, saved.name);
    if (!parsed.ok) throw new Error(parsed.reason);
    const doc = parsed.doc;
    expect(doc.title).toBe('Alps week – Thu, 14 May 2026');
    expect(doc.metadata.name).toBe('Alps week – Thu, 14 May 2026');
    expect(doc.tracks.map((t) => t.name)).toEqual(['Alps week – Thu, 14 May 2026']);
    expect(doc.tracks[0].type).toBe('hiking');
    expect(doc.tracks[0].segments[0].points).toHaveLength(9);
    expect(text).toContain('<time>2026-05-14T08:00:00+02:00</time>');
    expect(text).toContain('<bounds ');
    expect(text).toContain('xmlns:gpxtpx=');
    expect(doc.waypoints).toHaveLength(0);
    expect(doc.routes).toHaveLength(0);
  });

  test('Download all makes a ZIP of every part in order, that the system unzip accepts', async ({ page }) => {
    await openSplit(page);
    const saved = await savedFile(page, () => mode(page).getByRole('button', { name: 'Download all (.zip)' }).click());
    expect(fileNameVariants('Alps week-split.zip')).toContain(saved.name);
    const entries = await readZip(new Blob([readFileSync(saved.path)]));
    expect(entries.map((e) => e.name)).toEqual([
      'Alps week-day-2026-05-13.gpx',
      'Alps week-day-2026-05-14.gpx',
      'Alps week-day-2026-05-15.gpx',
    ]);
    const first = parseGpxDocument(new TextDecoder().decode(entries[0].bytes), 'x.gpx');
    expect(first.ok && first.doc.routes).toHaveLength(1);
    expect(first.ok && first.doc.waypoints.map((w) => w.name)).toEqual(['Hut']);
    let unzip = true;
    try {
      execFileSync('unzip', ['-t', saved.path], { stdio: 'pipe' });
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === 'ENOENT') unzip = false;
      else throw error;
    }
    test.info().annotations.push({ type: 'unzip -t', description: unzip ? 'ran' : 'skipped: unzip is not installed' });
  });

  test('Copy waypoints to every part puts them all in each file', async ({ page }) => {
    await openSplit(page);
    await mode(page).getByLabel('Copy waypoints to every part').check();
    const saved = await savedFile(page, () => rows(page).nth(1).getByRole('button', { name: 'Download' }).click());
    const parsed = parseGpxDocument(readFileSync(saved.path, 'utf8'), saved.name);
    expect(parsed.ok && parsed.doc.waypoints.map((w) => w.name)).toEqual(['Hut', 'Pass']);
    await expect(mode(page).getByText('Planned routes in the file are kept in part 1.')).toBeVisible();
  });

  test('downloading changes neither the history nor the unsaved-changes state', async ({ page }) => {
    await openSplit(page);
    await savedFile(page, () => mode(page).getByRole('button', { name: 'Download all (.zip)' }).click());
    await expect(page.getByRole('button', { name: /^Undo/ })).toBeDisabled();
    await expect(page.locator('[data-gpxv-kicker]')).not.toContainText('Edited');
    // Nothing was changed, so closing the file does not ask whether to discard anything.
    await page
      .locator('[data-gpxv-action="close"]')
      .first()
      .evaluate((el) => (el as HTMLElement).click());
    await expect(stage(page)).not.toHaveAttribute('data-state', 'loaded');
    await expect(page.locator('dialog[open]')).toHaveCount(0);
  });

  test('keeps a non-ASCII title in the file names', async ({ page }) => {
    await open(page);
    const gpx = readFileSync(`${FIX}three-days.gpx`, 'utf8').replaceAll('Alps week', "Côte d'Azur");
    await load(page, { name: 'azur.gpx', mimeType: 'application/gpx+xml', buffer: Buffer.from(gpx) });
    await tab(page, 'Split').click();
    const saved = await savedFile(page, () => mode(page).getByRole('button', { name: 'Download all (.zip)' }).click());
    const entries = await readZip(new Blob([readFileSync(saved.path)]));
    expect(entries[0].name).toBe("Côte d'Azur-day-2026-05-13.gpx");
    expect(entries[0].flags & 0x0800).toBe(0x0800);
  });
});

test.describe('Keep only this part', () => {
  test('makes that part the workspace file, returns to View, and Undo restores the whole file', async ({ page }) => {
    await openSplit(page);
    const points = () => page.locator('[data-gpxv-well-list]').getByText('Points').locator('xpath=../dd').innerText();
    await rows(page).nth(1).getByRole('button', { name: 'Keep only this part' }).click();
    await expect(tab(page, 'View')).toHaveAttribute('aria-selected', 'true');
    await expect.poll(points).toBe('9');
    await expect(page.locator('[data-gpxv-toast]')).toContainText('Kept part 2 of 3.');
    await expect(page.getByRole('button', { name: 'Undo Kept part 2 of 3' })).toBeEnabled();
    await page.getByRole('button', { name: 'Undo Kept part 2 of 3' }).click();
    await expect.poll(points).toBe('42');
  });
});

test.describe('the landing page', () => {
  test('opens the workspace in Split mode', async ({ page }) => {
    const problems = await open(page, '/split-gpx-file/');
    await expect(page).toHaveTitle('Split a GPX File by Day or Distance, Free | Traceata');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Split a GPX file into days or stages.');
    await expect(page.locator('.tool-drop-title')).toHaveText('Drop a GPX file to split');
    await load(page, 'three-days.gpx');
    await expect(tab(page, 'Split')).toHaveAttribute('aria-selected', 'true');
    await expect(rows(page)).toHaveCount(3);
    expect(problems).toEqual([]);
  });
});

test.describe('quality', () => {
  test('keyboard: the options, slider, buttons and Download are reachable with a visible focus and 44 px targets', async ({
    page,
  }, info) => {
    await openSplit(page);
    // WebKit (the iPhone project) does not Tab to buttons or show focus rings; the Tab order and rings are checked on desktop.
    const keys = info.project.name === 'desktop';
    const focused = (target: Locator) => target.evaluate((el) => el === document.activeElement);
    const tabTo = async (target: Locator) => {
      if (!keys) return target.focus();
      for (let i = 0; i < 80 && !(await focused(target)); i++) await page.keyboard.press('Tab');
      expect(await focused(target)).toBe(true);
      expect(await target.evaluate((el) => getComputedStyle(el).outlineStyle)).not.toBe('none');
    };
    for (const label of ['Day', 'Stops', 'Equal parts', 'Points I choose']) {
      const box = await mode(page)
        .locator('.gpxv-seg-option', { hasText: new RegExp(`^\\s*${label}\\s*$`) })
        .boundingBox();
      expect(box?.height).toBeGreaterThanOrEqual(44);
    }
    await pick(page, 'Points I choose');
    const slider = mode(page).getByLabel('Cut at', { exact: true });
    const add = mode(page).getByRole('button', { name: 'Add cut here' });
    await tab(page, 'Split').focus();
    await tabTo(slider);
    await page.keyboard.press('ArrowRight');
    await expect(slider).toHaveValue('21');
    await tabTo(add);
    expect((await add.boundingBox())?.height).toBeGreaterThanOrEqual(44);
    await page.keyboard.press('Enter');
    const remove = mode(page).getByRole('button', { name: /^Remove cut at/ });
    await expect(remove).toHaveCount(1);
    await tabTo(remove);
    expect((await remove.boundingBox())?.width).toBeGreaterThanOrEqual(44);
    await pick(page, 'Day');
    const buttons = rows(page).first().getByRole('button');
    await tab(page, 'Split').focus();
    await tabTo(buttons.nth(0));
    await tabTo(buttons.nth(1));
    // Resolve each button again by index and wait for it to be laid out: a row re-renders after Keep/Download,
    // and a button captured by `all()` can be detached or not yet measured when the box is read.
    const count = await buttons.count();
    for (let i = 0; i < count; i++) {
      await expect.poll(async () => (await buttons.nth(i).boundingBox())?.height ?? 0).toBeGreaterThanOrEqual(44);
    }
  });

  for (const scheme of ['dark', 'light'] as const) {
    test(`no sideways scroll and no axe violations (${scheme})`, async ({ page }) => {
      await open(page, '/split-gpx-file/', scheme);
      await load(page, 'three-days.gpx');
      await page.waitForTimeout(500);
      for (const by of ['Day', 'Stops', 'Equal parts', 'Points I choose']) {
        await pick(page, by);
        const scrolls = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
        expect(scrolls).toBe(false);
        const result = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
          .analyze();
        expect(result.violations.map((v) => `${v.id}: ${v.nodes[0]?.target.join(' ')}`)).toEqual([]);
      }
    });
  }

  test('a 50 MB file splits by day in under 3 s and downloads all in under 5 s', async ({ page }, info) => {
    test.skip(info.project.name !== 'desktop', 'timed on the desktop project only');
    test.setTimeout(180_000);
    const days = 20;
    const perDay = 22_000;
    const lines: string[] = [];
    for (let d = 0; d < days; d++) {
      for (let i = 0; i < perDay; i++) {
        const t = Date.UTC(2026, 4, 1 + d, 6, 0, 0) + i * 1000;
        lines.push(
          `<trkpt lat="${(46 + (d * perDay + i) * 1e-6).toFixed(6)}" lon="${(8 + (d * perDay + i) * 1e-6).toFixed(6)}"><ele>${(1000 + (i % 50)).toFixed(1)}</ele><time>${new Date(t).toISOString()}</time><extensions><gpxtpx:TrackPointExtension><gpxtpx:hr>120</gpxtpx:hr></gpxtpx:TrackPointExtension></extensions></trkpt>`,
        );
      }
    }
    const text = `<?xml version="1.0"?><gpx version="1.1" creator="t" xmlns="http://www.topografix.com/GPX/1/1" xmlns:gpxtpx="http://www.garmin.com/xmlschemas/TrackPointExtension/v1"><trk><name>Big</name><trkseg>${lines.join('\n')}</trkseg></trk></gpx>`;
    expect(text.length).toBeGreaterThan(50 * 1024 * 1024);
    await open(page);
    // Playwright refuses an in-memory file over 50 MB, so the file goes to disk first.
    const path = join(mkdtempSync(join(tmpdir(), 'split-')), 'big.gpx');
    writeFileSync(path, text);
    await page.setInputFiles('[data-drop-input]', path);
    await expect(stage(page)).toHaveAttribute('data-state', 'loaded', { timeout: 60_000 });
    const started = Date.now();
    await tab(page, 'Split').click();
    await expect(rows(page)).toHaveCount(days, { timeout: 10_000 });
    expect(Date.now() - started).toBeLessThan(3000);
    const downloadStarted = Date.now();
    await savedFile(page, () => mode(page).getByRole('button', { name: 'Download all (.zip)' }).click());
    expect(Date.now() - downloadStarted).toBeLessThan(5000);
  });
});
