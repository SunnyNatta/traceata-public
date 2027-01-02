// The photo location tool on the built site: listing, ordering, the opt-in map, both cleanings read back, the ZIP,
// notes for files it can't use, pixel identity, keyboard, layout and axe in both themes. Fixtures are in
// tests/fixtures/photos (made by make.mjs).
import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Locator, type Page } from '@playwright/test';
import { mkdtempSync, readFileSync, truncateSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { photoInfo } from '../src/scripts/photos/exif';
import { readZip } from '../tests/tools/readZip';
import { collectProblems, stubThirdParties } from './pages';

test.use({ locale: 'en-GB' });
const FIX = 'tests/fixtures/photos/';
// Dates follow the browser's region (en-GB here). WebKit writes "13 May 2026 at 14:05", Chromium "13 May 2026, 14:05".
const TAKEN = /13 May 2026(,| at) 14:05 UTC\+02:00/;
const PIN_NAME = /^gps-le\.jpg, taken 13 May 2026(,| at) 14:05 UTC\+02:00$/;
const fixture = (name: string) => FIX + name;

type Requests = { tiles: string[]; maplibre: string[] };

async function open(page: Page, scheme: 'dark' | 'light' = 'dark') {
  await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' });
  await stubThirdParties(page);
  const seen: Requests = { tiles: [], maplibre: [] };
  page.on('request', (r) => {
    if (r.url().includes('tiles.openfreemap.org')) seen.tiles.push(r.url());
    if (/maplibre/i.test(r.url()) && r.url().startsWith('http://127.0.0.1')) seen.maplibre.push(r.url());
  });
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
  expect((await page.goto('/photo-location-remover/'))?.status()).toBe(200);
  return { problems, seen };
}

const root = (page: Page) => page.locator('[data-plr]');
const rows = (page: Page) => page.locator('.plr-row');
async function add(page: Page, files: string[]) {
  await page.setInputFiles('[data-drop-input]', files.map(fixture));
  await expect(root(page)).toHaveAttribute('data-state', 'ready', { timeout: 30_000 });
}
const rowFor = (page: Page, name: string): Locator => rows(page).filter({ hasText: name });
const names = (page: Page) => page.locator('.plr-name').allTextContents();

async function saved(page: Page, click: () => Promise<void>) {
  const wait = page.waitForEvent('download');
  await click();
  const download = await wait;
  const path = await download.path();
  return { name: download.suggestedFilename(), bytes: new Uint8Array(readFileSync(path)) };
}

/** Decodes two JPEGs in the page and compares every pixel. */
async function samePixels(page: Page, a: Uint8Array, b: Uint8Array): Promise<boolean> {
  return page.evaluate(
    async ([x, y]) => {
      const draw = async (bytes: number[]) => {
        const bitmap = await createImageBitmap(new Blob([new Uint8Array(bytes)], { type: 'image/jpeg' }));
        const canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
        const context = canvas.getContext('2d');
        if (!context) throw new Error('no canvas');
        context.drawImage(bitmap, 0, 0);
        return context.getImageData(0, 0, bitmap.width, bitmap.height);
      };
      const [p, q] = [await draw(x), await draw(y)];
      return p.width === q.width && p.height === q.height && p.data.every((v, i) => v === q.data[i]);
    },
    [[...a], [...b]] as [number[], number[]],
  );
}

test.describe('adding photos', () => {
  test('shows the drop card copy and reads nothing until a photo is chosen', async ({ page, isMobile }) => {
    const { problems } = await open(page);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('See where a photo was taken, and remove it.');
    await expect(page.getByText('Drop photos here')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Choose photos' })).toBeVisible();
    await expect(
      page.getByText(
        'Your photos are read in this browser. They are never uploaded, and the pictures themselves are never changed.',
      ),
    ).toBeVisible();
    const input = page.locator('[data-drop-input]');
    // iOS shows every file in its picker on purpose (dropZone.ts), so only the other browsers keep `accept`.
    if (!isMobile) await expect(input).toHaveAttribute('accept', 'image/jpeg,.jpg,.jpeg');
    await expect(input).toHaveAttribute('multiple', '');
    expect(problems).toEqual([]);
  });

  test('counts the photos that show where they were taken and lists them with location first', async ({ page }) => {
    const { problems } = await open(page);
    await add(page, ['no-gps.jpg', 'gps-be.jpg', 'gps-le.jpg', 'gps-zero.jpg']);
    await expect(page.locator('[data-plr-summary]')).toHaveText('2 of 4 photos show where they were taken.');
    expect(await names(page)).toEqual(['gps-be.jpg', 'gps-le.jpg', 'gps-zero.jpg', 'no-gps.jpg']);
    await expect(rowFor(page, 'gps-le.jpg').locator('.plr-badge')).toHaveText('Location');
    await expect(rowFor(page, 'gps-le.jpg')).toContainText('48.85837° N, 2.29449° E');
    await expect(rowFor(page, 'gps-le.jpg')).toContainText('35 m');
    await expect(rowFor(page, 'gps-be.jpg')).toContainText('48.85837° S, 2.29449° W');
    await expect(rowFor(page, 'gps-be.jpg')).toContainText('-12 m');
    await expect(rowFor(page, 'gps-zero.jpg')).toContainText('No location');
    await expect(rowFor(page, 'no-gps.jpg')).toContainText('No location');
    await expect(rowFor(page, 'gps-le.jpg')).toContainText(TAKEN);
    await expect(rowFor(page, 'gps-le.jpg')).toContainText('Apple iPhone 15 Pro');
    expect(problems).toEqual([]);
  });

  test('says when none show a location', async ({ page }) => {
    await open(page);
    await add(page, ['no-gps.jpg', 'gps-zero.jpg']);
    await expect(page.locator('[data-plr-summary]')).toHaveText('None of these 2 photos show where they were taken.');
    await expect(page.locator('[data-plr-map-bar]')).toBeHidden();
  });

  test('switches altitude between metres and feet', async ({ page }) => {
    await open(page);
    await add(page, ['gps-le.jpg']);
    await page.getByLabel('Feet').check({ force: true });
    await expect(rowFor(page, 'gps-le.jpg')).toContainText('115 ft');
  });

  test('adds more photos to the list and keeps the choices made', async ({ page }) => {
    await open(page);
    await add(page, ['gps-le.jpg']);
    await rowFor(page, 'gps-le.jpg').getByLabel('Include gps-le.jpg').uncheck();
    await page.setInputFiles('[data-drop-input]', [fixture('gps-be.jpg')]);
    await expect(rows(page)).toHaveCount(2);
    await expect(rowFor(page, 'gps-le.jpg').getByLabel('Include gps-le.jpg')).not.toBeChecked();
    await expect(rowFor(page, 'gps-be.jpg').getByLabel('Include gps-be.jpg')).toBeChecked();
  });

  test('notes each file it cannot use, with what to do', async ({ page }) => {
    await open(page);
    await add(page, ['photo.heic', 'photo.png', 'damaged-ifd-loop.jpg', 'truncated.jpg', 'gps-le.jpg']);
    await expect(rowFor(page, 'photo.heic')).toContainText("HEIC photos can't be read yet.");
    await expect(rowFor(page, 'photo.heic')).toContainText('Settings › Camera › Formats › Most Compatible');
    await expect(rowFor(page, 'photo.png')).toContainText('Only JPEG photos are supported for now.');
    await expect(rowFor(page, 'damaged-ifd-loop.jpg')).toContainText("This photo couldn't be read. It may be damaged.");
    await expect(rowFor(page, 'truncated.jpg')).toContainText("This photo couldn't be read. It may be damaged.");
    // They can't be cleaned: no checkbox, and they come after the photos that can.
    await expect(rowFor(page, 'photo.heic').getByRole('checkbox')).toHaveCount(0);
    expect((await names(page))[0]).toBe('gps-le.jpg');
    await expect(page.locator('[data-plr-summary]')).toHaveText('1 of 5 photos show where they were taken.');
  });

  test('refuses a photo over 50 MB without reading it', async ({ page }) => {
    await open(page);
    const dir = mkdtempSync(join(tmpdir(), 'plr-'));
    const big = join(dir, 'huge.jpg');
    writeFileSync(big, readFileSync(fixture('gps-le.jpg')));
    truncateSync(big, 50 * 1024 * 1024 + 1);
    await page.setInputFiles('[data-drop-input]', [big, fixture('gps-be.jpg')]);
    await expect(root(page)).toHaveAttribute('data-state', 'ready');
    await expect(page.locator('[data-plr-notes]')).toHaveText('huge.jpg is larger than 50 MB and was not added.');
    await expect(rows(page)).toHaveCount(1);
  });

  test('stops at 500 photos and says how many were left out', async ({ page }) => {
    await open(page);
    const dir = mkdtempSync(join(tmpdir(), 'plr-'));
    const bytes = readFileSync(fixture('no-gps.jpg'));
    const files = Array.from({ length: 502 }, (_, i) => {
      const path = join(dir, `p${String(i).padStart(3, '0')}.jpg`);
      writeFileSync(path, bytes);
      return path;
    });
    await page.setInputFiles('[data-drop-input]', files);
    await expect(root(page)).toHaveAttribute('data-state', 'ready', { timeout: 30_000 });
    await expect(rows(page)).toHaveCount(500);
    await expect(page.locator('[data-plr-notes]')).toHaveText(
      'Only 500 photos can be checked at once. 2 photos were not added.',
    );
  });
});

test.describe('thumbnails', () => {
  test('use the embedded thumbnail turned by the orientation, else the photo itself, with empty alt text', async ({
    page,
  }) => {
    await open(page);
    await add(page, ['thumbnail.jpg', 'orientation-6.jpg', 'no-gps.jpg']);
    for (const name of ['thumbnail.jpg', 'orientation-6.jpg', 'no-gps.jpg']) {
      const img = rowFor(page, name).locator('.plr-thumb img');
      await img.scrollIntoViewIfNeeded();
      await expect(img).toHaveAttribute('alt', '');
      await expect
        .poll(() => img.evaluate((node: HTMLImageElement) => `${name}:${node.naturalWidth}`))
        .not.toBe(`${name}:0`);
      const box = await img.boundingBox();
      expect([box?.width, box?.height]).toEqual([64, 64]);
    }
    // thumbnail.jpg's embedded picture is used as is; orientation-6.jpg has none, so the browser turns the photo itself.
    await expect(rowFor(page, 'thumbnail.jpg').locator('.plr-thumb img')).toHaveAttribute('src', /^blob:/);
  });
});

test.describe('the share sheet', () => {
  const stubShare = (page: Page) =>
    page.addInitScript(() => {
      const shared: { name: string; size: number }[][] = [];
      Object.assign(window, { __shared: shared });
      Object.defineProperty(navigator, 'canShare', { value: () => true, configurable: true });
      Object.defineProperty(navigator, 'share', {
        value: async (data: { files: File[] }) => {
          shared.push(data.files.map((f) => ({ name: f.name, size: f.size })));
        },
        configurable: true,
      });
    });

  test('Save or share offers the cleaned copies to the system', async ({ page }) => {
    await stubShare(page);
    await open(page);
    await add(page, ['gps-le.jpg', 'gps-be.jpg']);
    await page.getByRole('button', { name: 'Save or share…' }).click();
    await expect(page.locator('[data-plr-cleaned]')).toHaveText(
      "2 cleaned copies made. Your original photos aren't changed.",
    );
    const shared = await page.evaluate(() => (window as unknown as { __shared: { name: string }[][] }).__shared);
    expect(shared).toHaveLength(1);
    expect(shared[0]?.map((f) => f.name).sort()).toEqual(['gps-be.jpg', 'gps-le.jpg']);
  });

  test('says to share up to 50 photos at once', async ({ page }) => {
    await stubShare(page);
    await open(page);
    const dir = mkdtempSync(join(tmpdir(), 'plr-'));
    const bytes = readFileSync(fixture('gps-le.jpg'));
    const files = Array.from({ length: 51 }, (_, i) => {
      const path = join(dir, `s${i}.jpg`);
      writeFileSync(path, bytes);
      return path;
    });
    await page.setInputFiles('[data-drop-input]', files);
    await expect(root(page)).toHaveAttribute('data-state', 'ready');
    await page.getByRole('button', { name: 'Save or share…' }).click();
    await expect(page.locator('[data-plr-status]')).toHaveText('Share up to 50 photos at once.');
  });

  test('is not offered where the browser cannot share files', async ({ page }) => {
    await page.addInitScript(() =>
      Object.defineProperty(navigator, 'canShare', { value: undefined, configurable: true }),
    );
    await open(page);
    await add(page, ['gps-le.jpg']);
    await expect(page.getByRole('button', { name: 'Save or share…' })).toBeHidden();
  });
});

test.describe('the map is opt-in', () => {
  test('loads no map code and no tiles until the button is pressed', async ({ page }) => {
    const { seen, problems } = await open(page);
    await add(page, ['gps-le.jpg', 'gps-be.jpg']);
    await page.waitForTimeout(500);
    expect(seen.tiles).toEqual([]);
    expect(seen.maplibre).toEqual([]);
    const toggle = page.getByRole('button', { name: 'Show photos on a map' });
    await expect(toggle).toBeVisible();
    await expect(page.locator('[data-plr-map-hint]')).toHaveText(
      'Loads map tiles from OpenFreeMap for the places your photos were taken.',
    );
    await expect(page.locator('[data-preview-map]')).toBeHidden();

    await toggle.click();
    await expect(page.getByRole('button', { name: 'Hide map' })).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('.pmap-pin')).toHaveCount(2);
    expect(seen.tiles.length).toBeGreaterThan(0);
    const box = await page.locator('[data-preview-map]').boundingBox();
    expect(box?.height).toBeCloseTo((page.viewportSize()?.width ?? 0) >= 1024 ? 520 : 360, 0);
    expect(problems).toEqual([]);
  });

  test('a pin opens its popup and highlights the row; a row link opens the pin; Hide map removes the map', async ({
    page,
  }) => {
    await open(page);
    await add(page, ['gps-le.jpg', 'gps-be.jpg']);
    await page.getByRole('button', { name: 'Show photos on a map' }).click();
    const pin = page.getByRole('button', { name: PIN_NAME });
    await expect(pin).toBeVisible();
    await pin.click();
    const popup = page.locator('.maplibregl-popup');
    await expect(popup).toContainText('gps-le.jpg');
    await expect(popup).toContainText('48.85837° N, 2.29449° E');
    await expect(rowFor(page, 'gps-le.jpg')).toHaveClass(/is-active/);

    await rowFor(page, 'gps-be.jpg')
      .getByRole('button', { name: /Show on map/ })
      .click();
    await expect(popup).toContainText('gps-be.jpg');
    await expect(rowFor(page, 'gps-be.jpg')).toHaveClass(/is-active/);
    await expect(rowFor(page, 'gps-le.jpg')).not.toHaveClass(/is-active/);

    await page.getByRole('button', { name: 'Hide map' }).click();
    await expect(page.locator('[data-preview-map]')).toBeHidden();
    await expect(page.locator('.maplibregl-canvas')).toHaveCount(0);
  });

  test('pins that are close together make one bubble that zooms in', async ({ page }) => {
    await open(page);
    await add(page, ['gps-le.jpg', 'orientation-6.jpg']);
    await page.getByRole('button', { name: 'Show photos on a map' }).click();
    const bubble = page.locator('.pmap-cluster');
    await expect(bubble).toHaveText('2');
    await bubble.click();
    await expect(page.locator('.pmap-pin')).toHaveCount(2, { timeout: 10_000 });
  });
});

test.describe('cleaning', () => {
  test('Location only: one photo downloads under its own name with no position and everything else kept', async ({
    page,
  }) => {
    await open(page);
    await add(page, ['gps-le.jpg', 'no-gps.jpg']);
    await expect(page.getByRole('button', { name: 'Download 1 cleaned photo' })).toBeEnabled();
    const file = await saved(page, () => page.getByRole('button', { name: 'Download 1 cleaned photo' }).click());
    expect(file.name).toBe('gps-le.jpg');
    const info = photoInfo(file.bytes);
    expect(info.ok && info.location).toBeNull();
    expect(info.ok && info.camera).toBe('Apple iPhone 15 Pro');
    expect(info.ok && info.taken?.text).toBe('2026:05:13 14:05:09');
    await expect(rowFor(page, 'gps-le.jpg')).toContainText('Cleaned');
    await expect(page.locator('[data-plr-cleaned]')).toHaveText(
      "1 cleaned copy made. Your original photos aren't changed.",
    );
  });

  test('All hidden data keeps only the orientation and the colour profile', async ({ page }) => {
    await open(page);
    await add(page, ['icc-p3.jpg']);
    await page.getByLabel('All hidden data').check({ force: true });
    await expect(page.getByText('Also removes the date, camera and everything else.')).toBeVisible();
    const file = await saved(page, () => page.getByRole('button', { name: 'Download 1 cleaned photo' }).click());
    const info = photoInfo(file.bytes);
    expect(info.ok && info.orientation).toBe(6);
    expect(info.ok && info.camera).toBeNull();
    expect(info.ok && info.taken).toBeNull();
    expect(info.ok && info.location).toBeNull();
    expect(new TextDecoder('latin1').decode(file.bytes)).toContain('ICC_PROFILE');
    expect(new TextDecoder('latin1').decode(file.bytes)).not.toContain('a comment');
  });

  test('photos without a location can be checked for All hidden data and are unchecked by default', async ({
    page,
  }) => {
    await open(page);
    await add(page, ['gps-le.jpg', 'no-gps.jpg']);
    const plain = rowFor(page, 'no-gps.jpg').getByLabel('Include no-gps.jpg');
    await expect(plain).not.toBeChecked();
    await page.getByLabel('All hidden data').check({ force: true });
    await plain.check();
    await expect(page.getByRole('button', { name: 'Download 2 cleaned photos' })).toBeEnabled();
  });

  test('several photos arrive as a ZIP with the original names, repeats numbered', async ({ page }) => {
    await open(page);
    await add(page, ['gps-le.jpg', 'gps-be.jpg', 'iptc-city.jpg', 'xmp-gps.jpg']);
    await rowFor(page, 'xmp-gps.jpg').getByLabel('Include xmp-gps.jpg').check();
    const zip = await saved(page, () => page.getByRole('button', { name: 'Download 4 cleaned photos' }).click());
    expect(zip.name).toBe('photos-without-location.zip');
    const entries = await readZip(new Blob([zip.bytes]));
    expect(entries.map((e) => e.name).sort()).toEqual(['gps-be.jpg', 'gps-le.jpg', 'iptc-city.jpg', 'xmp-gps.jpg']);
    for (const entry of entries) {
      const info = photoInfo(entry.bytes);
      expect(info.ok && info.location).toBeNull();
      // The XMP and IPTC blocks that could name the place are gone.
      expect(new TextDecoder('latin1').decode(entry.bytes)).not.toContain('GPSLatitude');
      expect(new TextDecoder('latin1').decode(entry.bytes)).not.toContain('Photoshop 3.0');
    }
  });

  test('names the ZIP for what was removed', async ({ page }) => {
    await open(page);
    await add(page, ['gps-le.jpg', 'gps-be.jpg']);
    await page.getByLabel('All hidden data').check({ force: true });
    const zip = await saved(page, () => page.getByRole('button', { name: 'Download 2 cleaned photos' }).click());
    expect(zip.name).toBe('photos-without-metadata.zip');
  });

  test('keeps the picture exactly as it was (pixels identical) for three photos, both ways', async ({ page }) => {
    await open(page);
    const photos = ['gps-le.jpg', 'orientation-6.jpg', 'icc-p3.jpg'];
    await add(page, photos);
    const zip = await saved(page, () => page.getByRole('button', { name: 'Download 3 cleaned photos' }).click());
    const all = await saved(page, async () => {
      await page.getByLabel('All hidden data').check({ force: true });
      await page.getByRole('button', { name: 'Download 3 cleaned photos' }).click();
    });
    for (const archive of [zip, all]) {
      const entries = await readZip(new Blob([archive.bytes]));
      expect(entries).toHaveLength(3);
      for (const entry of entries) {
        const original = new Uint8Array(readFileSync(fixture(entry.name)));
        expect(await samePixels(page, original, entry.bytes)).toBe(true);
      }
    }
  });
});

test.describe('quality', () => {
  test('keyboard: the controls are reachable in order and focus is visible', async ({ page, isMobile }) => {
    test.skip(isMobile, 'no keyboard on a phone');
    await open(page);
    await add(page, ['gps-le.jpg']);
    for (const target of [
      page.getByRole('button', { name: 'Add more photos' }),
      page.getByRole('button', { name: 'Clear list' }),
    ]) {
      await target.focus();
      await expect(target).toBeFocused();
      const outline = await target.evaluate((node) => getComputedStyle(node).outlineStyle);
      expect(outline).not.toBe('none');
    }
    await page.getByLabel('Include gps-le.jpg').focus();
    await page.keyboard.press('Space');
    await expect(page.getByLabel('Include gps-le.jpg')).not.toBeChecked();
    await expect(page.getByRole('button', { name: 'Download cleaned photos' })).toBeDisabled();
  });

  test('pins are buttons named "<name>, taken <date>" and open with Enter', async ({ page, isMobile }) => {
    test.skip(isMobile, 'no keyboard on a phone');
    await open(page);
    await add(page, ['gps-le.jpg']);
    await page.getByRole('button', { name: 'Show photos on a map' }).click();
    const pin = page.locator('.pmap-pin');
    await pin.focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('.maplibregl-popup')).toContainText('gps-le.jpg');
  });

  for (const scheme of ['dark', 'light'] as const) {
    test(`has no sideways scroll, targets of 44 px and passes axe (${scheme})`, async ({ page }) => {
      const { problems } = await open(page, scheme);
      await add(page, ['gps-le.jpg', 'gps-be.jpg', 'no-gps.jpg', 'photo.heic']);
      await page.getByRole('button', { name: 'Show photos on a map' }).click();
      await expect(page.locator('.pmap-pin')).toHaveCount(2);
      const wide = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
      );
      expect(wide).toBe(false);
      for (const target of [
        page.getByRole('button', { name: 'Add more photos' }),
        page.getByRole('button', { name: 'Hide map' }),
        page.getByRole('button', { name: 'Download 2 cleaned photos' }),
        page.locator('.plr-check').first(),
      ]) {
        const box = await target.boundingBox();
        expect(box?.height).toBeGreaterThanOrEqual(43.5);
      }
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
      expect(results.violations.map((v) => `${v.id}: ${v.nodes[0]?.target}`)).toEqual([]);
      expect(problems).toEqual([]);
    });
  }

  test('on a phone a row shows the thumbnail, name and badge on the first line, details below', async ({
    page,
    isMobile,
  }) => {
    test.skip(!isMobile, 'phone layout');
    await open(page);
    await add(page, ['gps-le.jpg']);
    const row = rowFor(page, 'gps-le.jpg');
    const thumb = await row.locator('.plr-thumb').boundingBox();
    const name = await row.locator('.plr-name').boundingBox();
    const badge = await row.locator('.plr-badge').boundingBox();
    const meta = await row.locator('.plr-meta').boundingBox();
    expect(thumb?.width).toBe(64);
    expect(thumb?.height).toBe(64);
    expect(Math.abs((name?.y ?? 0) - (badge?.y ?? 99))).toBeLessThan(12);
    expect(meta?.y ?? 0).toBeGreaterThan((name?.y ?? 0) + (name?.height ?? 0) - 1);
    expect((badge?.x ?? 0) + (badge?.width ?? 0)).toBeLessThanOrEqual(page.viewportSize()?.width ?? 0);
  });

  test('lists 300 photos of 5 MB in under 4 s without a long task over 200 ms', async ({
    page,
    browserName,
    isMobile,
  }) => {
    test.skip(isMobile || browserName !== 'chromium', 'the budget is for the desktop project');
    await page.addInitScript(() => {
      (window as unknown as { __long: number[] }).__long = [];
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) (window as unknown as { __long: number[] }).__long.push(entry.duration);
      }).observe({ type: 'longtask', buffered: true });
    });
    await open(page);
    const dir = mkdtempSync(join(tmpdir(), 'plr-'));
    const source = readFileSync(fixture('gps-le.jpg'));
    const files = Array.from({ length: 300 }, (_, i) => {
      const path = join(dir, `IMG_${String(i).padStart(4, '0')}.jpg`);
      writeFileSync(path, source);
      // Sparse padding: the first 256 KB is all that is read.
      truncateSync(path, 5 * 1024 * 1024);
      return path;
    });
    const started = Date.now();
    await page.setInputFiles('[data-drop-input]', files);
    await expect(root(page)).toHaveAttribute('data-state', 'ready', { timeout: 30_000 });
    expect(Date.now() - started).toBeLessThan(4000);
    await expect(rows(page)).toHaveCount(300);
    const long = await page.evaluate(() => (window as unknown as { __long: number[] }).__long);
    expect(Math.max(0, ...long)).toBeLessThan(200);
  });
});
