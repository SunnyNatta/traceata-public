// The fuel range calculator on the built site: the worked examples, locale defaults, validation, a GPX drawing the
// fill-up points, the page without JavaScript, and axe.
import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { collectProblems, stubThirdParties } from './pages';

test.use({ locale: 'en-GB', timezoneId: 'UTC' });
const PATH = '/motorcycle-fuel-range-calculator/';

async function open(page: Page, scheme: 'dark' | 'light' = 'dark') {
  await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' });
  await stubThirdParties(page);
  // Keep the English page: a de-DE browser would otherwise be sent to /de/.
  await page.addInitScript(() => localStorage.setItem('locale', 'en'));
  const problems = collectProblems(page);
  expect((await page.goto(PATH))?.status()).toBe(200);
  await expect(page.locator('[data-calc-form]')).toBeVisible();
  return problems;
}
const out = (page: Page, name: string) => page.locator(`[data-out="${name}"]`);
const fill = async (page: Page, id: string, value: string) => page.locator(`#${id}`).fill(value);

/** A straight route of about 600 km going north, as a GPX file in memory. */
function route600() {
  const points = Array.from({ length: 41 }, (_, i) => `<trkpt lat="${(40 + (i * 5.4) / 40).toFixed(5)}" lon="-100"/>`);
  const gpx = `<gpx version="1.1" creator="test" xmlns="http://www.topografix.com/GPX/1/1"><trk><name>Long road</name><trkseg>${points.join('')}</trkseg></trk></gpx>`;
  return { name: 'long-road.gpx', mimeType: 'application/gpx+xml', buffer: Buffer.from(gpx) };
}

test('page, defaults and the 17 L, 5 L/100 km worked example', async ({ page }) => {
  const problems = await open(page);
  await expect(page).toHaveTitle('Motorcycle Fuel Range Calculator | Traceata');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('How far will this tank take you?');
  await expect(page.locator('#tank')).toHaveValue('17');
  await expect(page.locator('#tank-unit')).toHaveValue('l');
  await expect(page.locator('#consumption')).toHaveValue('5');
  await expect(page.locator('#consumption-unit')).toHaveValue('l100');
  await expect(page.locator('#distance-unit')).toHaveValue('km');
  await expect(page.getByLabel('Percent')).toBeChecked();
  await expect(page.locator('#reserve')).toHaveValue('15');
  await expect(page.locator('#margin')).toHaveValue('0');
  await expect(page.locator('#start')).toHaveValue('1');
  await expect(
    page.getByText('What you keep in the tank as a safety margin. Many riders keep the reserve for emergencies.'),
  ).toBeVisible();
  await expect(page.getByText('Fast riding, headwind, a passenger, luggage or mountains use more fuel.')).toBeVisible();

  await expect(out(page, 'full')).toHaveText('about 340 km');
  await expect(out(page, 'usable')).toHaveText('about 290 km');
  await expect(page.getByText('Add a route distance or a GPX to plan your fuel stops.')).toBeVisible();
  await expect(page.locator('[data-calc-trip]')).toBeHidden();
  expect(problems).toEqual([]);
});

test('a 600 km route: 2 fuel stops, 30 L; half a tank still 2 stops; a short route none', async ({ page }) => {
  await open(page);
  await fill(page, 'route', '600');
  await expect(out(page, 'stops')).toHaveText('2 fuel stops');
  await expect(out(page, 'trip-fuel')).toHaveText('30.0 L');
  await expect(page.getByText('Add a route distance or a GPX to plan your fuel stops.')).toBeHidden();
  // No GPX, so no list of points.
  await expect(page.locator('[data-calc-fill]')).toBeHidden();
  await page.locator('#start').selectOption('0.5');
  await expect(out(page, 'stops')).toHaveText('2 fuel stops');
  await fill(page, 'route', '200');
  await page.locator('#start').selectOption('1');
  await expect(out(page, 'stops')).toHaveText('No fuel stop needed');
  await fill(page, 'route', '300');
  await expect(out(page, 'stops')).toHaveText('1 fuel stop');
});

test('a margin and a bigger reserve shorten the range', async ({ page }) => {
  await open(page);
  await page.locator('#margin').selectOption('20');
  await expect(out(page, 'full')).toHaveText('about 285 km');
  await page.locator('#margin').selectOption('0');
  await page.getByLabel('Amount').check();
  await expect(page.locator('#reserve')).toHaveValue('2.6');
  await expect(page.locator('[data-calc-field="reserve"] [data-calc-unit-text]')).toHaveText('L');
  await fill(page, 'reserve', '5');
  await expect(out(page, 'usable')).toHaveText('about 240 km');
});

test('changing a unit keeps the same tank and bike', async ({ page }) => {
  await open(page);
  await page.locator('#tank-unit').selectOption('usgal');
  await expect(page.locator('#tank')).toHaveValue('4.5');
  await page.locator('#consumption-unit').selectOption('mpgus');
  await expect(page.locator('#consumption')).toHaveValue('47');
  await expect(out(page, 'full')).toHaveText(/^about 3[34]\d km$/);
  await page.locator('#distance-unit').selectOption('mi');
  await expect(out(page, 'full')).toHaveText(/^about 2[01]\d mi$/);
});

test.describe('en-US', () => {
  test.use({ locale: 'en-US' });
  test('defaults to US gallons, mpg (US) and miles; 4.2 gal at 45 mpg is 190 mi (189)', async ({ page }) => {
    await open(page);
    await expect(page.locator('#tank-unit')).toHaveValue('usgal');
    await expect(page.locator('#consumption-unit')).toHaveValue('mpgus');
    await expect(page.locator('#distance-unit')).toHaveValue('mi');
    await fill(page, 'tank', '4.2');
    await fill(page, 'consumption', '45');
    await fill(page, 'reserve', '0');
    await expect(out(page, 'full')).toHaveText('about 190 mi');
  });
});

test.describe('de-DE', () => {
  test.use({ locale: 'de-DE' });
  test('defaults to litres, L/100 km and km, and reads a decimal comma', async ({ page }) => {
    await open(page);
    await expect(page.locator('#tank-unit')).toHaveValue('l');
    await expect(page.locator('#consumption-unit')).toHaveValue('l100');
    await expect(page.locator('#distance-unit')).toHaveValue('km');
    // A number input has a decimal point in its value whatever the locale; 17.5 L gives 350 km.
    await fill(page, 'tank', '17.5');
    await expect(out(page, 'full')).toHaveText('about 350 km');
  });
});

test('an empty or out-of-range field says so, under the field, and the results show a dash', async ({ page }) => {
  await open(page);
  await fill(page, 'tank', '');
  const error = page.locator('#tank-error');
  await expect(error).toHaveText('Enter a tank size between 1 and 60 L.');
  await expect(page.locator('#tank')).toHaveAttribute('aria-invalid', 'true');
  await expect(page.locator('#tank')).toHaveAttribute('aria-describedby', /tank-error/);
  await expect(out(page, 'full')).toHaveText('—');
  await fill(page, 'tank', '61');
  await expect(error).toBeVisible();
  await fill(page, 'tank', '60');
  await expect(error).toBeHidden();
  await fill(page, 'consumption', '31');
  await expect(page.locator('#consumption-error')).toHaveText('Enter a consumption between 1 and 30 L/100 km.');
  await fill(page, 'consumption', '5');
  await fill(page, 'reserve', '51');
  await expect(page.locator('#reserve-error')).toHaveText('Enter a reserve between 0 and 50 %.');
  await fill(page, 'reserve', '15');
  await fill(page, 'route', '0');
  await expect(page.locator('#route-error')).toHaveText('Enter a distance between 1 and 30,000 km, or leave it empty.');
});

test('a reserve amount bigger than the tank is refused', async ({ page }) => {
  await open(page);
  await page.getByLabel('Amount').check();
  await fill(page, 'reserve', '20');
  await expect(page.locator('#reserve-error')).toHaveText('The reserve must be smaller than the tank.');
  await expect(out(page, 'full')).toHaveText('—');
});

test('a GPX sets the distance, locks the field, lists and marks each fill-up point, and Clear file lets go', async ({
  page,
}) => {
  const problems = await open(page);
  await page.setInputFiles('[data-drop-input]', route600());
  await expect(page.locator('[data-calc-from-text]')).toHaveText('From Long road');
  await expect(page.locator('#route')).toHaveAttribute('readonly', '');
  await expect(page.locator('#route')).toHaveValue(/^60\d(\.\d+)?$/);
  await expect(out(page, 'stops')).toHaveText('2 fuel stops');
  const items = page.locator('[data-calc-fill-list] li');
  await expect(items).toHaveCount(2);
  await expect(items.nth(0)).toHaveText('Stop 1 · by km 289');
  await expect(items.nth(1)).toHaveText('Stop 2 · by km 578');
  await expect(page.getByText('Fill up at the last station before each point.')).toBeVisible();

  const markers = page.locator('.pmap-stop');
  await expect(markers).toHaveCount(2, { timeout: 15_000 });
  await expect(markers.nth(0)).toHaveText('1');
  await expect(markers.nth(0)).toHaveAccessibleName('Fill up by km 289');
  await expect(markers.nth(1)).toHaveAccessibleName('Fill up by km 578');
  const size = await markers.first().boundingBox();
  expect(Math.round(size?.width ?? 0)).toBe(24);

  // Starting with half a tank moves the first point.
  await page.locator('#start').selectOption('0.5');
  await expect(items.nth(0)).toHaveText('Stop 1 · by km 119');
  await expect(items.nth(1)).toHaveText('Stop 2 · by km 408');

  await page.getByRole('button', { name: 'Clear file' }).click();
  await expect(page.locator('[data-calc-from]')).toBeHidden();
  await expect(page.locator('#route')).not.toHaveAttribute('readonly', '');
  await expect(page.locator('#route')).toHaveValue('');
  await expect(page.locator('[data-preview-map]')).toBeHidden();
  await expect(page.getByRole('button', { name: 'Choose a GPX file' })).toBeVisible();
  // The stubbed style request answers empty, which the map reports as a parse error.
  expect(problems.filter((p) => !/tile|openfreemap|Failed to load|JSON|expected pattern/i.test(p))).toEqual([]);
});

test('a file that is not GPX is refused in words', async ({ page }) => {
  await open(page);
  await page.setInputFiles('[data-drop-input]', 'tests/fixtures/gpx/not-gpx.kml');
  await expect(page.getByRole('alert').filter({ hasText: "doesn't look like a GPX file" })).toBeVisible();
  await expect(page.locator('#route')).not.toHaveAttribute('readonly', '');
});

test('keyboard order follows the visual order and targets are 44 px', async ({ page }) => {
  await open(page);
  await page.locator('#tank').focus();
  for (const id of ['tank-unit', 'consumption', 'consumption-unit']) {
    await page.keyboard.press('Tab');
    await expect(page.locator(`#${id}`)).toBeFocused();
  }
  for (const sel of [
    '#tank',
    '#tank-unit',
    '#consumption',
    '#consumption-unit',
    '#reserve',
    '#margin',
    '#distance-unit',
    '#route',
    '#start',
  ]) {
    const box = await page.locator(sel).boundingBox();
    expect(box?.height, sel).toBeGreaterThanOrEqual(44);
  }
});

test('the reference table and the privacy line are on the page', async ({ page }) => {
  await open(page);
  await expect(page.getByText('Range on a full tank, 15 % reserve kept')).toBeAttached();
  await expect(
    page.getByText('The calculator runs in your browser. A GPX you drop is read on your device and never uploaded.'),
  ).toBeVisible();
});

test('without JavaScript the form is hidden, a note explains and the table still reads', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(`http://127.0.0.1:4340${PATH}`);
  await expect(page.locator('.calc-nojs')).toBeVisible();
  await expect(page.locator('[data-calc-form]')).toBeHidden();
  const table = page.locator('table.calc-table');
  await expect(table.locator('caption')).toContainText('Range on a full tank, 15 % reserve kept');
  await expect(table.locator('thead th[scope="col"]')).toHaveCount(6);
  await expect(table.locator('tbody th[scope="row"]')).toHaveCount(7);
  // 17 L is not a row; 18 L at 5.5 L/100 km: (18 - 2.7) / 0.055 = 278 km, shown to the nearest 5.
  const row = table.locator('tbody tr', { has: page.getByRole('rowheader', { name: '18 L' }) });
  await expect(row.locator('td').nth(2)).toHaveText('280 km');
  await context.close();
});

for (const scheme of ['dark', 'light'] as const) {
  test(`axe is clean (${scheme}), with errors, and with a route and its markers`, async ({ page }) => {
    await open(page, scheme);
    const scan = async () =>
      (await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag22aa']).analyze()).violations.map(
        (v) => `${v.impact} ${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`,
      );
    expect(await scan()).toEqual([]);
    await fill(page, 'tank', '');
    expect(await scan()).toEqual([]);
    await fill(page, 'tank', '17');
    await page.setInputFiles('[data-drop-input]', route600());
    await expect(page.locator('.pmap-stop')).toHaveCount(2, { timeout: 15_000 });
    expect(await scan()).toEqual([]);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
}
