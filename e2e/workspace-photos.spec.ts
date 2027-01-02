// The GPX workspace's Photos mode, on the built site: adding photos, the summary, pins that move with the zone and the
// correction, "taken here" with the slider, the popup, Add as waypoints with Undo and Download, photo files that are
// never downloaded, JPEGs dropped on an empty workspace, and axe in both themes. Fixtures: tests/fixtures/gpx/
// photo-walk.gpx (local time UTC+02:00, 10:00 to 10:10 and 10:30 to 10:40) and tests/fixtures/photos/.
import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { copyFileSync, mkdtempSync, readFileSync, rmSync, truncateSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { parseGpxDocument } from '../src/scripts/gpx/document';
import { photoInfo } from '../src/scripts/photos/exif';
import { readZip } from '../tests/tools/readZip';
import { collectProblems, fileNameVariants, stubThirdParties } from './pages';

test.use({ locale: 'en-GB' });
const GPX = 'tests/fixtures/gpx/';
const PHOTOS = 'tests/fixtures/photos/';
const FOUR = ['camera-no-gps-be.jpg', 'camera-offset.jpg', 'phone-gps.jpg', 'no-time.jpg'].map((n) => PHOTOS + n);

async function open(page: Page, scheme: 'dark' | 'light' = 'dark') {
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
  expect((await page.goto('/gpx-viewer/'))?.status()).toBe(200);
  return problems;
}
const stage = (page: Page) => page.locator('[data-gpxv-stage]');
async function load(page: Page, name = 'photo-walk.gpx') {
  await page.setInputFiles('[data-drop-input]', GPX + name);
  await expect(stage(page)).toHaveAttribute('data-state', 'loaded', { timeout: 30_000 });
  await expect(page.locator('[data-gpxv-panel]')).toBeVisible();
}
const tab = (page: Page, name: string) => page.getByRole('tab', { name });
const mode = (page: Page) => page.getByRole('tabpanel', { name: 'Photos' });
const status = (page: Page) => mode(page).locator('[data-photos-status]');
const rowOf = (page: Page, name: string) => mode(page).locator('.gpxw-photo-row').filter({ hasText: name });
const pinOf = (page: Page, name: string) => page.locator(`.gpxw-photo-pin[aria-label^="${name}"]`);

async function openPhotos(page: Page, files: string[] = FOUR) {
  const problems = await open(page);
  await load(page);
  await tab(page, 'Photos').click();
  await expect(mode(page).getByRole('button', { name: 'Add photos' })).toBeVisible();
  if (files.length > 0) {
    await mode(page).locator('[data-photos-input]').setInputFiles(files);
    await expect(status(page)).toContainText('on the track');
  }
  return problems;
}
/** The index of the track point a row says its photo was placed at. */
const at = (page: Page, name: string) => rowOf(page, name).getAttribute('data-at');

test.describe('the tab', () => {
  test('is off for a track without times, and says why', async ({ page }) => {
    await open(page);
    await load(page, 'no-times.gpx');
    const photos = tab(page, 'Photos');
    await expect(photos).toBeDisabled();
    await expect(photos).toHaveAttribute('title', 'Needs times in the track to place photos');
    await expect(tab(page, 'Trim')).toBeEnabled();
  });

  test('opens from #photos', async ({ page }) => {
    await open(page);
    await page.goto('/gpx-viewer/?from=hash#photos');
    await load(page);
    await expect(tab(page, 'Photos')).toHaveAttribute('aria-selected', 'true');
    await expect(page).toHaveURL(/#photos$/);
  });

  test('falls back to View with a note when #photos meets a track without times', async ({ page }) => {
    await open(page);
    await page.goto('/gpx-viewer/?from=hash#photos');
    await load(page, 'no-times.gpx');
    await expect(tab(page, 'View')).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('[data-gpxv-toast]')).toContainText('Needs times in the track to place photos');
  });
});

test.describe('adding photos', () => {
  test('lists each photo with its time, and says who has no time, an offset of their own or a location', async ({
    page,
  }) => {
    const problems = await openPhotos(page);
    await expect(status(page)).toHaveText('2 photos on the track · 1 with their own location · 1 without a time');
    await expect(rowOf(page, 'no-time.jpg')).toContainText('No time taken in this photo');
    await expect(rowOf(page, 'no-time.jpg')).toHaveAttribute('data-placed', 'none');
    await expect(rowOf(page, 'camera-offset.jpg')).toContainText('(from the photo)');
    await expect(rowOf(page, 'camera-no-gps-be.jpg')).not.toContainText('(from the photo)');
    await expect(rowOf(page, 'phone-gps.jpg')).toContainText('Has its own location');
    await expect(rowOf(page, 'camera-no-gps-be.jpg')).toContainText('Placed at');
    expect(problems).toEqual([]);
  });

  test('places a camera photo by its time, and one with an offset by that offset', async ({ page }) => {
    await openPhotos(page);
    // 10:03:20 on a +02:00 clock is between the 10:03 and 10:04 points.
    expect(await at(page, 'camera-no-gps-be.jpg')).toBe('3');
    // 10:35:30.250 is a quarter of a second past the middle of the 10:35 and 10:36 points, in the second segment.
    expect(await at(page, 'camera-offset.jpg')).toBe('17');
    expect(await at(page, 'phone-gps.jpg')).toBe('7');
  });

  test('puts a pin on the map for each placed photo, with its own ring for a photo with its own location', async ({
    page,
  }) => {
    await openPhotos(page);
    await expect(pinOf(page, 'camera-no-gps-be.jpg')).toHaveAccessibleName(
      /^camera-no-gps-be\.jpg, taken 3 Jun 2026.*10:03$/,
    );
    await expect(pinOf(page, 'camera-offset.jpg')).toBeVisible();
    await expect(pinOf(page, 'phone-gps.jpg')).toHaveClass(/gpxw-photo-own/);
    await expect(pinOf(page, 'camera-no-gps-be.jpg')).not.toHaveClass(/gpxw-photo-own/);
    await expect(page.locator('.gpxw-photo-pin[aria-label^="no-time.jpg"]')).toHaveCount(0);
  });

  test('keeps the list while moving between tabs, and keeps the track gold in Photos', async ({ page }) => {
    await openPhotos(page);
    await tab(page, 'View').click();
    await expect(page.locator('.gpxw-photo-pin')).toHaveCount(0);
    await tab(page, 'Photos').click();
    await expect(status(page)).toContainText('2 photos on the track');
    await expect(rowOf(page, 'phone-gps.jpg')).toBeVisible();
    await expect(page.locator('.gpxw-photo-pin')).toHaveCount(3);
  });

  test('adding photos does not count as an unsaved change', async ({ page }) => {
    await openPhotos(page);
    await expect(page.locator('[data-gpxv-undo]')).toBeDisabled();
    const guard = await page.evaluate(() => {
      const event = new Event('beforeunload', { cancelable: true });
      window.dispatchEvent(event);
      return event.defaultPrevented;
    });
    expect(guard).toBe(false);
  });

  test('drops of JPEGs on the stage enter Photos with them', async ({ page }) => {
    await open(page);
    await load(page);
    await page.setInputFiles('[data-drop-input]', FOUR);
    await expect(tab(page, 'Photos')).toHaveAttribute('aria-selected', 'true');
    await expect(status(page)).toContainText('2 photos on the track');
  });

  test('a drop of JPEGs on the empty workspace opens nothing and says what to do', async ({ page }) => {
    await open(page);
    await page.setInputFiles('[data-drop-input]', FOUR);
    await expect(page.locator('[data-drop-error-text]')).toHaveText('Open the GPX track first, then add the photos.');
    await expect(stage(page)).toHaveAttribute('data-state', 'empty');
  });

  test('says what a HEIC or other picture needs, and still places the others', async ({ page }) => {
    await openPhotos(page, [PHOTOS + 'photo.heic', PHOTOS + 'photo.png', PHOTOS + 'camera-no-gps-be.jpg']);
    await expect(rowOf(page, 'photo.heic')).toContainText("HEIC photos can't be read yet");
    await expect(rowOf(page, 'photo.png')).toContainText('Only JPEG photos are supported for now.');
    await expect(status(page)).toHaveText('1 photo on the track');
  });

  test('closing the workspace clears the photos', async ({ page }) => {
    await openPhotos(page);
    await page
      .locator('[data-gpxv-action="close"]')
      .first()
      .evaluate((el) => (el as HTMLElement).click());
    await load(page);
    await tab(page, 'Photos').click();
    await expect(status(page)).toHaveText('No photos added yet.');
    await expect(mode(page).locator('.gpxw-photo-row')).toHaveCount(0);
  });
});

test.describe('lining up the clocks', () => {
  test('starts the zone at the track offset (+02:00)', async ({ page }) => {
    await openPhotos(page, []);
    await expect(mode(page).getByLabel("The camera's clock was set to")).toHaveValue('120');
  });

  test('changing the zone moves a photo with no offset of its own, and not one that has one', async ({ page }) => {
    await openPhotos(page);
    const zone = mode(page).getByLabel("The camera's clock was set to");
    const before = await pinOf(page, 'camera-no-gps-be.jpg').boundingBox();
    // UTC+01:00: the same clock reading is an hour later in UTC, 23 minutes past the track's end (near enough for no note).
    await zone.selectOption('60');
    await expect.poll(() => at(page, 'camera-no-gps-be.jpg')).toBe('21');
    await expect(rowOf(page, 'camera-no-gps-be.jpg')).not.toContainText('after the track ends');
    expect(await at(page, 'camera-offset.jpg')).toBe('17');
    const after = await pinOf(page, 'camera-no-gps-be.jpg').boundingBox();
    expect(after).not.toEqual(before);
  });

  test('the correction moves photos, and 90 seconds reads as 1 minute 30', async ({ page }) => {
    await openPhotos(page);
    const minutes = mode(page).getByLabel('minutes');
    const seconds = mode(page).getByLabel('seconds');
    const direction = mode(page).getByLabel('Ahead or behind');
    await minutes.fill('2');
    await direction.selectOption('ahead');
    // A clock 2 minutes ahead showed 10:03:20 when it was 10:01:20.
    await expect.poll(() => at(page, 'camera-no-gps-be.jpg')).toBe('1');
    await direction.selectOption('behind');
    await expect.poll(() => at(page, 'camera-no-gps-be.jpg')).toBe('5');
    await minutes.fill('0');
    await seconds.fill('90');
    await seconds.blur();
    await expect(minutes).toHaveValue('1');
    await expect(seconds).toHaveValue('30');
    await expect(
      mode(page).getByText("If the camera's clock was 2 minutes fast, choose 2 minutes ahead."),
    ).toBeVisible();
  });

  test('a photo far from the track in time is placed, and its row says how far', async ({ page }) => {
    await openPhotos(page);
    const minutes = mode(page).getByLabel('minutes');
    await minutes.fill('90');
    await mode(page).getByLabel('Ahead or behind').selectOption('behind');
    // 10:03:20 plus 90 minutes is 11:33 local: 53 minutes after the 10:40 end.
    await expect(rowOf(page, 'camera-no-gps-be.jpg')).toContainText(/Taken 53 mins? after the track ends/);
    expect(await at(page, 'camera-no-gps-be.jpg')).toBe('21');
    await expect(rowOf(page, 'camera-no-gps-be.jpg')).toHaveAttribute('data-placed', 'time');
  });
});

test.describe('this photo was taken here', () => {
  test('the slider and Set work out the correction, and Escape cancels', async ({ page }) => {
    await openPhotos(page);
    const row = rowOf(page, 'camera-no-gps-be.jpg');
    await row.getByRole('button', { name: /This photo was taken here/ }).click();
    const pick = mode(page).locator('[data-photos-pick]');
    await expect(pick).toBeVisible();
    await expect(pick).toContainText('Press the place on the track where camera-no-gps-be.jpg was taken.');
    await page.keyboard.press('Escape');
    await expect(pick).toBeHidden();
    await expect(tab(page, 'Photos')).toHaveAttribute('aria-selected', 'true');
    await expect(row.getByRole('button', { name: /This photo was taken here/ })).toBeFocused();

    await row.getByRole('button', { name: /This photo was taken here/ }).click();
    const slider = mode(page).getByLabel('Place on the track');
    await slider.fill('5');
    await expect(mode(page).locator('[data-photos-place-text]')).toContainText('10:05');
    await mode(page).locator('[data-photos-set]').click();
    await expect(pick).toBeHidden();
    // The camera said 10:03:20 where it was 10:05:00: 100 seconds behind.
    await expect(mode(page).getByLabel('minutes')).toHaveValue('1');
    await expect(mode(page).getByLabel('seconds')).toHaveValue('40');
    await expect(mode(page).getByLabel('Ahead or behind')).toHaveValue('behind');
    await expect.poll(() => at(page, 'camera-no-gps-be.jpg')).toBe('5');
  });

  test('works with the keyboard alone', async ({ page }) => {
    await openPhotos(page);
    const here = rowOf(page, 'camera-no-gps-be.jpg').getByRole('button', { name: /This photo was taken here/ });
    await here.focus();
    await page.keyboard.press('Enter');
    await expect(mode(page).getByLabel('Place on the track')).toBeFocused();
    await page.keyboard.press('Home');
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowRight');
    await mode(page).locator('[data-photos-set]').focus();
    await page.keyboard.press('Enter');
    await expect.poll(() => at(page, 'camera-no-gps-be.jpg')).toBe('2');
  });
});

test.describe('the pins and their popup', () => {
  test('pressing a pin opens a popup and marks its row, and a row opens its pin', async ({ page }) => {
    await openPhotos(page);
    await pinOf(page, 'camera-offset.jpg').click({ force: true });
    const popup = page.locator('.gpxw-photo-popup');
    await expect(popup).toBeVisible();
    await expect(popup.locator('b')).toHaveText('camera-offset.jpg');
    await expect(popup.getByRole('img')).toHaveAttribute('src', /^blob:/);
    await expect(popup).toContainText('·');
    await expect(rowOf(page, 'camera-offset.jpg')).toHaveAttribute('data-active', '');

    await rowOf(page, 'phone-gps.jpg')
      .getByRole('button', { name: /Show on map/ })
      .click();
    await expect(popup.locator('b')).toHaveText('phone-gps.jpg');
    await expect(rowOf(page, 'phone-gps.jpg')).toHaveAttribute('data-active', '');
    await expect(rowOf(page, 'camera-offset.jpg')).not.toHaveAttribute('data-active', '');
  });
});

test.describe('Add as waypoints', () => {
  async function download(page: Page) {
    const wait = page.waitForEvent('download');
    await page
      .locator('[data-gpxv-action="download"]')
      .first()
      .evaluate((el) => (el as HTMLElement).click());
    const file = await wait;
    const parsed = parseGpxDocument(readFileSync(await file.path(), 'utf8'), file.suggestedFilename());
    if (!parsed.ok) throw new Error('not GPX');
    return parsed.doc;
  }

  test('adds one waypoint per placed photo with a time, Undo removes them, and no photo file is ever downloaded', async ({
    page,
  }) => {
    await openPhotos(page);
    const downloads: string[] = [];
    page.on('download', (d) => downloads.push(d.suggestedFilename()));
    await page.getByRole('button', { name: 'Add as waypoints' }).click();
    await expect(page.locator('[data-gpxv-toast]')).toContainText('Added 3 photo waypoints.');
    await expect(tab(page, 'View')).toHaveAttribute('aria-selected', 'true');

    const doc = await download(page);
    expect(doc.waypoints.map((w) => w.name).toSorted()).toEqual([
      'camera-no-gps-be.jpg',
      'camera-offset.jpg',
      'phone-gps.jpg',
    ]);
    const camera = doc.waypoints.find((w) => w.name === 'camera-no-gps-be.jpg');
    expect(camera?.time).toBe(Date.UTC(2026, 5, 3, 8, 3, 20));
    // The elevation is the track point's: 1200 plus 5 for each minute.
    expect(camera?.ele).toBe(1215);
    expect(doc.tracks[0]?.segments).toHaveLength(2);

    await page.locator('[data-gpxv-undo]').click();
    expect((await download(page)).waypoints).toHaveLength(0);
    // The photos are still in the list after the step and its Undo.
    await tab(page, 'Photos').click();
    await expect(status(page)).toContainText('2 photos on the track');
    expect(downloads.every((name) => name.endsWith('.gpx'))).toBe(true);
  });

  test('is off with no photo that has a time, and says why', async ({ page }) => {
    await openPhotos(page, [PHOTOS + 'no-time.jpg']);
    await expect(page.getByRole('button', { name: 'Add as waypoints' })).toBeDisabled();
    await expect(page.locator('#gpxv-msg-photos')).toContainText('Add photos that have a time');
  });
});

test.describe('Geotagged copies', () => {
  const download = (page: Page) => mode(page).getByRole('button', { name: /^Download .*geotagged/ });
  const includeOf = (page: Page, name: string) =>
    rowOf(page, name).getByRole('checkbox', { name: new RegExp(`Include ${name}`) });

  async function saved(page: Page) {
    const wait = page.waitForEvent('download');
    await download(page).click();
    const file = await wait;
    return { name: file.suggestedFilename(), bytes: new Uint8Array(readFileSync(await file.path())) };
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

  const track = () => {
    const parsed = parseGpxDocument(readFileSync(GPX + 'photo-walk.gpx', 'utf8'), 'photo-walk.gpx');
    if (!parsed.ok) throw new Error('not GPX');
    return parsed.doc.tracks.flatMap((t) => t.segments.flatMap((s) => s.points));
  };

  test('offers Include on the photos placed by time only, and counts them in the button', async ({ page }) => {
    await openPhotos(page);
    await expect(download(page)).toHaveText('Download 2 geotagged photos');
    await expect(includeOf(page, 'camera-no-gps-be.jpg')).toBeChecked();
    await expect(includeOf(page, 'camera-offset.jpg')).toBeChecked();
    await expect(includeOf(page, 'phone-gps.jpg')).toBeHidden();
    await expect(includeOf(page, 'no-time.jpg')).toBeHidden();
    await includeOf(page, 'camera-offset.jpg').uncheck();
    await expect(download(page)).toHaveText('Download 1 geotagged photo');
    await mode(page).getByLabel('Replace existing locations').check();
    await expect(includeOf(page, 'phone-gps.jpg')).toBeVisible();
    await expect(download(page)).toHaveText('Download 2 geotagged photos');
  });

  test('is off with no photo to geotag', async ({ page }) => {
    await openPhotos(page, [PHOTOS + 'phone-gps.jpg', PHOTOS + 'no-time.jpg']);
    await expect(download(page)).toBeDisabled();
    await expect(download(page)).toHaveText('Download geotagged photos');
  });

  test('one photo downloads under its own name with the track point written in and the picture untouched', async ({
    page,
  }) => {
    await openPhotos(page);
    await includeOf(page, 'camera-offset.jpg').uncheck();
    const file = await saved(page);
    expect(file.name).toBe('camera-no-gps-be.jpg');
    const info = photoInfo(file.bytes);
    const point = track()[3];
    if (!info.ok || !info.location || !point) throw new Error('no location');
    expect(Math.abs(info.location.lat - point.lat)).toBeLessThan(1e-6);
    expect(Math.abs(info.location.lon - point.lon)).toBeLessThan(1e-6);
    expect(Math.abs((info.location.altitude ?? NaN) - (point.ele ?? NaN))).toBeLessThan(0.01);
    expect(info.taken?.text).toBe('2026:06:03 10:03:20');
    const original = new Uint8Array(readFileSync(PHOTOS + 'camera-no-gps-be.jpg'));
    expect(await samePixels(page, original, file.bytes)).toBe(true);
    await expect(mode(page).locator('[data-photos-geotag-status]')).toHaveText(
      "1 geotagged copy made. Your original photos aren't changed.",
    );
  });

  test('several photos download as a ZIP with each position read back and the pixels identical', async ({ page }) => {
    await openPhotos(page);
    const file = await saved(page);
    expect(fileNameVariants('Photo walk-geotagged-photos.zip')).toContain(file.name);
    const entries = await readZip(new Blob([file.bytes]));
    expect(entries.map((e) => e.name).toSorted()).toEqual(['camera-no-gps-be.jpg', 'camera-offset.jpg']);
    const points = track();
    for (const [name, index] of [
      ['camera-no-gps-be.jpg', 3],
      ['camera-offset.jpg', 17],
    ] as const) {
      const entry = entries.find((e) => e.name === name);
      const point = points[index];
      if (!entry || !point) throw new Error(name);
      const info = photoInfo(entry.bytes);
      if (!info.ok || !info.location) throw new Error(`${name}: no location`);
      expect(Math.abs(info.location.lat - point.lat)).toBeLessThan(1e-6);
      expect(Math.abs(info.location.lon - point.lon)).toBeLessThan(1e-6);
      expect(Math.abs((info.location.altitude ?? NaN) - (point.ele ?? NaN))).toBeLessThan(0.01);
      const original = new Uint8Array(readFileSync(PHOTOS + name));
      expect(await samePixels(page, original, entry.bytes)).toBe(true);
    }
  });

  test("Replace existing locations writes the track position over the photo's own", async ({ page }) => {
    await openPhotos(page);
    await mode(page).getByLabel('Replace existing locations').check();
    await includeOf(page, 'camera-no-gps-be.jpg').uncheck();
    await includeOf(page, 'camera-offset.jpg').uncheck();
    const file = await saved(page);
    expect(file.name).toBe('phone-gps.jpg');
    const info = photoInfo(file.bytes);
    const point = track()[7];
    if (!info.ok || !info.location || !point) throw new Error('no location');
    expect(info.location.lat).toBeCloseTo(point.lat, 6);
    expect(info.location.lon).toBeCloseTo(point.lon, 6);
  });

  test('lists a photo that has too much data and still downloads the others', async ({ page }) => {
    const folder = mkdtempSync(join(tmpdir(), 'geotag-'));
    const big = join(folder, 'big.jpg');
    const original = new Uint8Array(readFileSync(PHOTOS + 'camera-no-gps-be.jpg'));
    // A DateTime value of 65,408 bytes makes an APP1 that is valid on its own and too big once a GPS block is added.
    const exif = new Uint8Array(6 + 26 + 65_408);
    // Exif, big-endian TIFF header, IFD0 with the one DateTime entry (ASCII, 65,408 bytes at offset 26).
    exif.set([
      0x45, 0x78, 0x69, 0x66, 0, 0, 0x4d, 0x4d, 0, 42, 0, 0, 0, 8, 0, 1, 0x01, 0x32, 0, 2, 0, 0, 0xff, 0x80, 0, 0, 0,
      26,
    ]);
    exif.fill(0x78, 32, exif.length - 1);
    exif.set(new TextEncoder().encode('2026:06:03 10:03:20\0'), 32);
    const segment = new Uint8Array(4 + exif.length);
    segment.set([0xff, 0xe1, (exif.length + 2) >> 8, (exif.length + 2) & 255]);
    segment.set(exif, 4);
    const scan = original.subarray(original.findIndex((v, i) => v === 0xff && original[i + 1] === 0xdb));
    writeFileSync(big, Buffer.concat([Buffer.from([0xff, 0xd8]), segment, scan]));
    try {
      await openPhotos(page, [PHOTOS + 'camera-offset.jpg', big]);
      await expect(download(page)).toHaveText('Download 2 geotagged photos');
      const file = await saved(page);
      expect(file.name).toBe('camera-offset.jpg');
      await expect(mode(page).locator('[data-photos-geotag-notes]')).toContainText(
        'big.jpg has too much data to add a location to.',
      );
    } finally {
      rmSync(folder, { recursive: true, force: true });
    }
  });
});

test.describe('the landing page', () => {
  test('opens the workspace in Photos with Add photos focused once the track is open', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await stubThirdParties(page);
    const problems = collectProblems(page);
    expect((await page.goto('/geotag-photos/'))?.status()).toBe(200);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Put your camera photos on the map.');
    await expect(page.getByText('Drop your GPX track first')).toBeVisible();
    await page.setInputFiles('[data-drop-input]', GPX + 'photo-walk.gpx');
    await expect(stage(page)).toHaveAttribute('data-state', 'loaded', { timeout: 30_000 });
    await expect(tab(page, 'Photos')).toHaveAttribute('aria-selected', 'true');
    await expect(mode(page).getByRole('button', { name: 'Add photos' })).toBeFocused();
    expect(problems).toEqual([]);
  });
});

test.describe('quality', () => {
  for (const scheme of ['dark', 'light'] as const) {
    test(`has no axe violations with photos listed and the picker open (${scheme})`, async ({ page }) => {
      await open(page, scheme);
      await load(page);
      await tab(page, 'Photos').click();
      await mode(page).locator('[data-photos-input]').setInputFiles(FOUR);
      await expect(status(page)).toContainText('on the track');
      await rowOf(page, 'camera-no-gps-be.jpg')
        .getByRole('button', { name: /This photo was taken here/ })
        .click();
      await pinOf(page, 'camera-offset.jpg').click({ force: true });
      const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag22aa']).analyze();
      expect(
        axe.violations.map((v) => `${v.impact} ${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`),
      ).toEqual([]);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }

  test('its controls and buttons are at least 44 px high', async ({ page }) => {
    await openPhotos(page);
    const targets = [
      mode(page).getByRole('button', { name: 'Add photos' }),
      mode(page).getByLabel("The camera's clock was set to"),
      mode(page).getByLabel('minutes'),
      mode(page).getByLabel('seconds'),
      mode(page).getByLabel('Ahead or behind'),
      rowOf(page, 'camera-offset.jpg').getByRole('button', { name: /Show on map/ }),
      rowOf(page, 'camera-offset.jpg').getByRole('button', { name: /This photo was taken here/ }),
      rowOf(page, 'camera-offset.jpg').locator('label.gpxw-photo-include'),
      mode(page).locator('label.gpxw-check').filter({ hasText: 'Replace existing locations' }),
      mode(page).getByRole('button', { name: /^Download .*geotagged/ }),
    ];
    for (const target of targets) {
      await target.scrollIntoViewIfNeeded();
      const box = await target.boundingBox();
      expect(box?.height ?? 0).toBeGreaterThanOrEqual(43.5);
    }
  });

  test('300 photos of 5 MB are listed and placed in under 4 s with no long task over 200 ms', async ({
    page,
  }, info) => {
    test.skip(info.project.name !== 'desktop', 'long tasks are measured in Chromium on the desktop project');
    const dir = mkdtempSync(join(tmpdir(), 'traceata-photos-'));
    const paths = Array.from({ length: 300 }, (_, i) => {
      const path = join(dir, `photo-${String(i).padStart(3, '0')}.jpg`);
      copyFileSync(FOUR[i % 3], path);
      // The rest of a 5 MB file after the JPEG's end is never read: only the first 256 KB is.
      truncateSync(path, 5 * 1024 * 1024);
      return path;
    });
    test.info().attach('photos-dir', { body: dir });
    await open(page);
    await page.addInitScript(() => {
      const long: number[] = [];
      Object.assign(window, { __long: long });
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) long.push(entry.duration);
      }).observe({ type: 'longtask', buffered: true });
    });
    await load(page);
    await tab(page, 'Photos').click();
    await page.evaluate(() => Object.assign(window, { __long: [] }));
    const started = Date.now();
    await mode(page).locator('[data-photos-input]').setInputFiles(paths);
    await expect(status(page)).toContainText('200 photos on the track · 100 with their own location', {
      timeout: 10_000,
    });
    const elapsed = Date.now() - started;
    expect(elapsed).toBeLessThan(4000);
    const longest = await page.evaluate(() =>
      Math.max(0, ...((window as unknown as { __long: number[] }).__long ?? [])),
    );
    expect(longest).toBeLessThan(200);
    // Moving the zone moves every pin in the next frame. Wall-clock time on a shared CI runner
    // swings by more than 100 ms, so the bound only guards against a redraw that blocks the page.
    const moved = await page.evaluate(
      () =>
        new Promise<number>((resolve) => {
          const select = document.querySelector<HTMLSelectElement>('[data-photos-zone]');
          const start = performance.now();
          if (select) {
            select.value = '60';
            select.dispatchEvent(new Event('change', { bubbles: true }));
          }
          requestAnimationFrame(() => requestAnimationFrame(() => resolve(performance.now() - start)));
        }),
    );
    expect(moved).toBeLessThan(300);
    rmSync(dir, { recursive: true, force: true });
  });
});
