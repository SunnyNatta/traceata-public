// The GPX workspace's Video mode on /gpx-to-video/: the controls and their defaults, the live preview, a real 15 s
// render read back as an MP4 (H.264, 450 frames), the failure states, and axe in both themes. The map background is a
// stubbed style so no tiles are fetched. Fixtures: tests/fixtures/gpx/.
import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { ALL_FORMATS, BufferSource, Input } from 'mediabunny';
import { collectProblems, stubThirdParties } from './pages';

const GPX = 'tests/fixtures/gpx/';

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
        layers: [{ id: 'bg', type: 'background', paint: { 'background-color': '#16203a' } }],
      }),
    }),
  );
  const problems = collectProblems(page);
  expect((await page.goto('/gpx-to-video/'))?.status()).toBe(200);
  return problems;
}
const panel = (page: Page) => page.getByRole('tabpanel', { name: 'Video' });
const make = (page: Page) => panel(page).locator('[data-gpxv-apply]');
const title = (page: Page) => panel(page).getByLabel('Title', { exact: true });
const choose = (page: Page, legend: string, label: string) =>
  panel(page).getByRole('group', { name: legend }).getByRole('button', { name: label, exact: true }).click();

async function load(page: Page, name = 'day-hike.gpx') {
  await page.setInputFiles('[data-drop-input]', GPX + name);
  await expect(page.locator('[data-gpxv-stage]')).toHaveAttribute('data-state', 'loaded', { timeout: 30_000 });
  await expect(panel(page)).toBeVisible();
}
const axeClean = async (page: Page) => {
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag22aa']).analyze();
  expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)).toEqual([]);
};

test('opens in Video mode with the documented controls and defaults', async ({ page }) => {
  const problems = await open(page);
  await load(page);
  await expect(page.getByRole('tab', { name: 'Video' })).toHaveAttribute('aria-selected', 'true');
  await expect(title(page)).toHaveValue('Morning hike');
  await expect(
    panel(page).getByRole('group', { name: 'Shape' }).getByRole('button', { name: 'Tall 9:16' }),
  ).toHaveAttribute('aria-pressed', 'true');
  await expect(
    panel(page).getByRole('group', { name: 'Length' }).getByRole('button', { name: '30 s' }),
  ).toHaveAttribute('aria-pressed', 'true');
  await expect(panel(page).getByRole('checkbox', { name: /Photos/ })).toBeDisabled();
  await expect(make(page)).toHaveText('Make video');
  await choose(page, 'Quality', '720p');
  await choose(page, 'Shape', 'Wide 16:9');
  await expect(panel(page)).toContainText('1280 × 720, 30 s.');
  expect(problems).toEqual([]);
});

test('the preview draws and follows the scrubber', async ({ page }) => {
  await open(page);
  await load(page);
  const canvas = page.locator('canvas.gpxv-vstage-canvas');
  const snap = () => canvas.evaluate((c: HTMLCanvasElement) => c.toDataURL());
  await expect(canvas).toBeVisible();
  const first = await snap();
  await page.getByRole('slider', { name: 'Preview position' }).fill('600');
  await expect(page.locator('.gpxv-vstage-clock')).toHaveText('0:20 / 0:30');
  await expect.poll(snap).not.toBe(first);
});

test('renders a 15 s 720p MP4 with 450 H.264 frames and offers it for download', async ({ page }) => {
  test.setTimeout(120_000);
  const hasEncoder = await open(page).then(() => page.evaluate(() => typeof VideoEncoder === 'function'));
  test.skip(!hasEncoder, 'This browser has no WebCodecs VideoEncoder');
  await load(page);
  await choose(page, 'Length', '15 s');
  await choose(page, 'Quality', '720p');
  await make(page).click();
  await expect(panel(page).getByRole('heading', { name: 'Making your video' })).toBeFocused();
  await expect(panel(page).getByRole('heading', { name: 'Your video is ready' })).toBeVisible({ timeout: 90_000 });
  await expect(panel(page)).toContainText('MP4 · 720 × 1280 · 15 s');
  const [download] = await Promise.all([page.waitForEvent('download'), make(page).click()]);
  const bytes = readFileSync(await download.path());
  expect(bytes.subarray(4, 8).toString('latin1')).toBe('ftyp');
  const input = new Input({ source: new BufferSource(new Uint8Array(bytes)), formats: ALL_FORMATS });
  const track = await input.getPrimaryVideoTrack();
  expect(await track?.getCodecParameterString()).toMatch(/^avc1/);
  expect((await track?.computePacketStats())?.packetCount).toBe(450);
});

test('a browser without an encoder still previews, and Make video is off', async ({ page }) => {
  await page.addInitScript(() => {
    delete (window as unknown as { VideoEncoder?: unknown }).VideoEncoder;
  });
  await open(page);
  await load(page);
  await expect(panel(page)).toContainText("This browser can't make videos");
  await expect(make(page)).toBeDisabled();
  await expect(page.locator('canvas.gpxv-vstage-canvas')).toBeVisible();
});

test('a track with one point is too short to draw', async ({ page }) => {
  await open(page);
  await load(page, 'single-point.gpx');
  await expect(panel(page)).toContainText('This track is too short to draw.');
  await expect(make(page)).toBeDisabled();
});

test('a failed render offers Try again and Back to settings', async ({ page }) => {
  test.setTimeout(60_000);
  await page.addInitScript(() => {
    const Real = window.VideoEncoder;
    if (typeof Real !== 'function') return;
    class Broken extends Real {
      encode(): void {
        throw new Error('boom');
      }
    }
    (window as unknown as { VideoEncoder: unknown }).VideoEncoder = Broken;
  });
  await open(page);
  const hasEncoder = await page.evaluate(() => typeof VideoEncoder === 'function');
  test.skip(!hasEncoder, 'This browser has no WebCodecs VideoEncoder');
  await load(page);
  await choose(page, 'Length', '15 s');
  await choose(page, 'Quality', '720p');
  await make(page).click();
  const alert = panel(page).getByRole('alert');
  await expect(alert).toBeVisible({ timeout: 40_000 });
  await expect(alert.getByRole('heading')).toBeFocused();
  await expect(alert.getByRole('button', { name: 'Try again' })).toBeVisible();
  await alert.getByRole('button', { name: 'Back to settings' }).click();
  await expect(title(page)).toBeVisible();
});

for (const scheme of ['dark', 'light'] as const)
  test(`the settings have no axe violations, ${scheme}`, async ({ page }) => {
    await open(page, scheme);
    await load(page);
    await expect(title(page)).toBeVisible();
    await axeClean(page);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
  });
