// The hiking time calculator on the built site: the worked examples, validation, units, a GPX filling the fields, the
// page without JavaScript, and axe.
import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { collectProblems, stubThirdParties } from './pages';

test.use({ locale: 'en-GB', timezoneId: 'UTC' });
const PATH = '/hiking-time-calculator/';
const FX = 'tests/fixtures/gpx';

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

test('page, defaults and the 10 km, 600 m worked example', async ({ page }) => {
  const problems = await open(page);
  await expect(page).toHaveTitle('Hiking Time Calculator: Miles or km, With Climb | Traceata');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Hiking time calculator: how long will this hike take?',
  );
  await expect(page.locator('#distance-unit')).toHaveValue('km');
  await expect(page.locator('#climb')).toHaveValue('600');
  await expect(page.locator('#descent')).toHaveValue('600');
  await expect(page.locator('#start')).toHaveValue('08:00');
  await expect(page.locator('#breaks')).toHaveValue('5');
  await expect(page.locator('#lunch')).toHaveValue('30');
  await expect(page.getByLabel('Average')).toBeChecked();
  await expect(
    page.getByText('Same as the climb unless you change it (most hikes end where they start).'),
  ).toBeVisible();
  await expect(page.getByText('Average is Naismith’s 5 km/h on the flat.')).toBeVisible();

  // 10 km / 600 m: Naismith 3 h; two breaks (none after the last hour), no lunch (not over 3 h).
  await expect(out(page, 'naismith-moving')).toHaveText('3 h 00 min');
  await expect(out(page, 'naismith-total')).toHaveText('3 h 10 min');
  await expect(out(page, 'naismith-back')).toHaveText('11:10');
  await expect(out(page, 'tobler-moving')).toHaveText('2 h 35 min');
  await expect(out(page, 'tobler-total')).toHaveText('2 h 45 min');
  await expect(out(page, 'tobler-back')).toHaveText('10:45');
  await expect(page.getByText('Estimates for a fit adult on a good path.')).toBeVisible();
  // The daylight calculator is registered (WEB-015), so the caveat links to it and the link resolves.
  const daylight = page.locator('.hiking-caveat').getByRole('link', { name: 'Check the daylight' });
  await expect(daylight).toHaveAttribute('href', '/daylight-calculator/');
  expect((await page.request.get('/daylight-calculator/')).status()).toBe(200);
  expect(problems).toEqual([]);
});

test('20 km, 1,200 m up and down, gentle descent: 5 h 20 min moving, 6 h 15 min with rests', async ({ page }) => {
  await open(page);
  await fill(page, 'distance', '20');
  await fill(page, 'climb', '1200');
  await expect(page.locator('#descent')).toHaveValue('1200');
  await page.locator('#steepness').selectOption('gentle');
  await expect(out(page, 'naismith-moving')).toHaveText('5 h 20 min');
  await expect(out(page, 'naismith-total')).toHaveText('6 h 15 min');
  await expect(out(page, 'naismith-back')).toHaveText('14:15');
});

test('pace, breaks and start time change the results; past midnight says +1 day', async ({ page }) => {
  await open(page);
  await page.getByRole('radio', { name: 'Relaxed' }).check();
  await expect(out(page, 'naismith-moving')).toHaveText('3 h 45 min');
  await page.getByRole('radio', { name: 'Fit' }).check();
  await expect(out(page, 'naismith-moving')).toHaveText('2 h 33 min');
  await page.getByRole('radio', { name: 'Average' }).check();
  await page.locator('#breaks').selectOption('0');
  await page.locator('#lunch').selectOption('0');
  await expect(out(page, 'naismith-total')).toHaveText('3 h 00 min');
  await page.locator('#start').fill('22:00');
  await expect(out(page, 'naismith-back')).toHaveText('01:00 +1 day');
});

test('the descent follows the climb until the visitor edits it', async ({ page }) => {
  await open(page);
  await fill(page, 'climb', '800');
  await expect(page.locator('#descent')).toHaveValue('800');
  await fill(page, 'descent', '100');
  await fill(page, 'climb', '900');
  await expect(page.locator('#descent')).toHaveValue('100');
});

test('an empty or out-of-range field says so, under the field, and the results show a dash', async ({ page }) => {
  await open(page);
  const distance = page.locator('#distance');
  await fill(page, 'distance', '');
  const error = page.locator('#distance-error');
  await expect(error).toHaveText('Enter a distance between 0.1 and 200 km.');
  await expect(distance).toHaveAttribute('aria-invalid', 'true');
  await expect(distance).toHaveAttribute('aria-describedby', /distance-error/);
  for (const name of ['naismith-moving', 'naismith-total', 'naismith-back', 'tobler-moving'])
    await expect(out(page, name)).toHaveText('—');

  await fill(page, 'distance', '201');
  await expect(error).toBeVisible();
  await fill(page, 'distance', '200');
  await expect(error).toBeHidden();
  await expect(distance).not.toHaveAttribute('aria-invalid', 'true');
  await expect(out(page, 'naismith-moving')).not.toHaveText('—');

  await fill(page, 'climb', '10001');
  await expect(page.locator('#climb-error')).toHaveText('Enter a total climb between 0 and 10,000 m.');
  await fill(page, 'climb', '-5');
  await expect(page.locator('#climb-error')).toBeVisible();
  await fill(page, 'climb', '0');
  await expect(page.locator('#climb-error')).toBeHidden();
  await page.locator('#start').fill('');
  await expect(page.locator('#start-error')).toHaveText('Enter a start time, like 08:00.');
});

test.describe('imperial', () => {
  test.use({ locale: 'en-US' });
  test('defaults to miles and feet and checks the range in miles', async ({ page }) => {
    await open(page);
    await expect(page.locator('#distance-unit')).toHaveValue('mi');
    await expect(page.locator('[data-calc-unit-text]').first()).toHaveText('ft');
    // 10 mi, 600 ft: 16.09 km and 183 m
    await expect(out(page, 'naismith-moving')).toHaveText('3 h 31 min');
    await fill(page, 'distance', '0');
    await expect(page.locator('#distance-error')).toHaveText('Enter a distance between 0.1 and 200 mi.');
    await page.locator('#distance-unit').selectOption('km');
    await expect(page.locator('[data-calc-unit-text]').first()).toHaveText('m');
  });
});

test('a GPX fills the route fields, locks them, and Clear file gives them back', async ({ page }) => {
  const problems = await open(page);
  await page.setInputFiles('[data-drop-input]', `${FX}/day-hike.gpx`);
  await expect(page.locator('[data-calc-from-text]')).toHaveText('From Morning hike');
  await expect(page.locator('#distance')).toHaveValue('6.03');
  await expect(page.locator('#climb')).toHaveValue('795');
  await expect(page.locator('#descent')).toHaveValue('0');
  for (const id of ['distance', 'climb', 'descent'])
    await expect(page.locator(`#${id}`)).toHaveAttribute('readonly', '');
  await expect(out(page, 'naismith-moving')).toHaveText('2 h 32 min');
  await expect(out(page, 'naismith-total')).toHaveText('2 h 42 min');
  await expect(out(page, 'naismith-back')).toHaveText('10:42');
  // Tobler follows the real profile, so it is not the simple-split answer.
  await expect(out(page, 'tobler-moving')).toHaveText(/^\d h \d\d min$/);
  await expect(out(page, 'tobler-moving')).not.toHaveText('1 h 54 min');

  await page.getByRole('button', { name: 'Clear file' }).click();
  await expect(page.locator('[data-calc-from]')).toBeHidden();
  await expect(page.getByRole('button', { name: 'Choose a GPX file' })).toBeVisible();
  for (const id of ['distance', 'climb', 'descent'])
    await expect(page.locator(`#${id}`)).not.toHaveAttribute('readonly', '');
  await fill(page, 'distance', '10');
  await expect(out(page, 'naismith-moving')).not.toHaveText('2 h 32 min');
  expect(problems).toEqual([]);
});

test('a GPX with no elevation fills only the distance and asks for the climb', async ({ page }) => {
  await open(page);
  await page.setInputFiles('[data-drop-input]', `${FX}/no-elevation.gpx`);
  await expect(page.getByText('This file has no elevation, so enter the climb by hand.')).toBeVisible();
  await expect(page.locator('#distance')).toHaveAttribute('readonly', '');
  await expect(page.locator('#climb')).not.toHaveAttribute('readonly', '');
  await expect(page.locator('#climb')).toHaveValue('');
  await fill(page, 'climb', '300');
  await expect(out(page, 'naismith-moving')).not.toHaveText('—');
});

test('a file that is not GPX is refused in words', async ({ page }) => {
  await open(page);
  await page.setInputFiles('[data-drop-input]', `${FX}/not-gpx.kml`);
  await expect(page.getByRole('alert').filter({ hasText: "doesn't look like a GPX file" })).toBeVisible();
  await expect(page.locator('#distance')).not.toHaveAttribute('readonly', '');
});

test('keyboard order follows the visual order and targets are 44 px', async ({ page }) => {
  await open(page);
  const order = ['distance', 'distance-unit', 'climb', 'descent', 'steepness'];
  await page.locator('#distance').focus();
  for (const id of order.slice(1)) {
    await page.keyboard.press('Tab');
    await expect(page.locator(`#${id}`)).toBeFocused();
  }
  for (const sel of [
    '#distance',
    '#climb',
    '#descent',
    '#steepness',
    '#breaks',
    '#lunch',
    '#start',
    '#distance-unit',
  ]) {
    const box = await page.locator(sel).boundingBox();
    expect(box?.height, sel).toBeGreaterThanOrEqual(44);
  }
});

test('the reference table and the privacy line are on the page', async ({ page }) => {
  await open(page);
  await expect(page.getByText('Naismith walking time, average pace, no breaks', { exact: true })).toBeAttached();
  await expect(
    page.getByText(
      'The calculator runs in your browser. A GPX file you drop is read on your device and never uploaded.',
    ),
  ).toBeVisible();
});

test('without JavaScript the form is hidden, a note explains and the table still reads', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(`http://127.0.0.1:4340${PATH}`);
  await expect(page.locator('.calc-nojs')).toBeVisible();
  await expect(page.locator('.calc-nojs')).toHaveText(
    'The calculator needs JavaScript. The tables below show Naismith times for common hikes.',
  );
  await expect(page.locator('[data-calc-form]')).toBeHidden();
  const table = page.locator('section[aria-labelledby="reference"] table');
  await expect(table.locator('caption')).toHaveText('Naismith walking time, average pace, no breaks');
  await expect(table.locator('thead th[scope="col"]')).toHaveCount(6);
  await expect(table.locator('tbody th[scope="row"]')).toHaveCount(5);
  const row10 = table.locator('tbody tr', { has: page.getByRole('rowheader', { name: '10 km' }) });
  await expect(row10.locator('td').first()).toHaveText('2 h 00 min');
  const row25 = table.locator('tbody tr', { has: page.getByRole('rowheader', { name: '25 km' }) });
  await expect(row25.locator('td').last()).toHaveText('7 h 30 min');
  await expect(page.getByText('1 km = 0.62 mi, 100 m = 328 ft.')).toBeVisible();
  const miles = page.locator('section[aria-labelledby="reference-miles"] table');
  await expect(miles.locator('tbody th[scope="row"]')).toHaveCount(11);
  const row5 = miles.locator('tbody tr', { has: page.getByRole('rowheader', { name: '5 mi', exact: true }) });
  await expect(row5.locator('td')).toHaveText(['1 h 37 min', '1 h 52 min', '2 h 07 min', '2 h 38 min', '3 h 08 min']);
  await context.close();
});

for (const scheme of ['dark', 'light'] as const) {
  test(`axe is clean (${scheme}), with and without errors and a file`, async ({ page }) => {
    await open(page, scheme);
    const scan = async () =>
      (await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag22aa']).analyze()).violations.map(
        (v) => `${v.impact} ${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`,
      );
    expect(await scan()).toEqual([]);
    await fill(page, 'distance', '');
    expect(await scan()).toEqual([]);
    await fill(page, 'distance', '10');
    await page.setInputFiles('[data-drop-input]', `${FX}/day-hike.gpx`);
    await expect(page.locator('[data-calc-from]')).toBeVisible();
    expect(await scan()).toEqual([]);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
}

test.describe('in a locale that writes a decimal comma', () => {
  test.use({ locale: 'de-DE' });

  // Regression: a type=number field holds "10.5" in every locale; reading it as de-DE made it 105.
  test('a dot-decimal distance is read as typed, not as 105', async ({ page }) => {
    const problems = await open(page);
    await fill(page, 'distance', '10.5');
    await expect(page.locator('#distance-error')).toBeHidden();
    await expect(page.locator('#distance')).not.toHaveAttribute('aria-invalid', 'true');
    // 10.5 km and 600 m: Naismith 2.1 h + 1 h = 3 h 06 min.
    await expect(out(page, 'naismith-moving')).toContainText('3');
    await expect(out(page, 'naismith-moving')).toContainText('06');
    expect(problems).toEqual([]);
  });
});
