// The pace and speed converter on the built site: typing in each field fills the others, the focused field is left
// alone, quick picks, the solver in each mode, splits, the page without JavaScript, and axe.
import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { collectProblems, stubThirdParties } from './pages';

test.use({ locale: 'en-GB', timezoneId: 'UTC' });
const PATH = '/pace-speed-converter/';

async function open(page: Page, scheme: 'dark' | 'light' = 'dark') {
  await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' });
  await stubThirdParties(page);
  const problems = collectProblems(page);
  expect((await page.goto(PATH))?.status()).toBe(200);
  await expect(page.locator('[data-pace-tool]')).toBeVisible();
  return problems;
}
const box = (page: Page, id: string) => page.locator(`#${id}`);
const type = async (page: Page, id: string, text: string) => {
  await box(page, id).fill(text);
};

test('page, copy and the first values', async ({ page }) => {
  const problems = await open(page);
  await expect(page).toHaveTitle('Pace to km/h Converter: min/km, km/h and mph | Traceata');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Convert pace to km/h, mph and min/km.');
  await expect(page.locator('.kicker')).toHaveText('Free pace converter');
  await expect(page.getByRole('group', { name: 'Pace', exact: true })).toBeVisible();
  await expect(page.getByRole('group', { name: 'Speed', exact: true })).toBeVisible();
  // The page opens on an easy run: 6:00/km.
  await expect(box(page, 'pace-km')).toHaveValue('6:00');
  await expect(box(page, 'pace-mi')).toHaveValue('9:39');
  await expect(box(page, 'speed-kmh')).toHaveValue('10.0');
  await expect(box(page, 'speed-mph')).toHaveValue('6.2');
  // m/s is inside a closed disclosure.
  await expect(page.locator('.pace-more')).not.toHaveAttribute('open', '');
  await expect(box(page, 'speed-mps')).toBeHidden();
  await page.getByText('More units').click();
  await expect(box(page, 'speed-mps')).toHaveValue('2.78');
  expect(problems).toEqual([]);
});

test('typing in each field fills the others and leaves the typed field alone', async ({ page }) => {
  await open(page);
  await page.getByText('More units').click();
  const cases: [string, string, Record<string, string>][] = [
    ['pace-km', '5:00', { 'pace-mi': '8:03', 'pace-500m': '2:30', 'speed-kmh': '12.0', 'speed-mph': '7.5' }],
    ['pace-mi', '8:00', { 'pace-km': '4:58', 'speed-kmh': '12.1', 'speed-mph': '7.5' }],
    ['pace-500m', '2:00', { 'speed-kmh': '15.0', 'pace-km': '4:00' }],
    ['speed-kmh', '12', { 'pace-km': '5:00', 'speed-mps': '3.33' }],
    ['speed-mph', '6', { 'pace-mi': '10:00', 'speed-kmh': '9.7' }],
    ['speed-knots', '10', { 'speed-kmh': '18.5', 'pace-km': '3:14' }],
    ['speed-mps', '3', { 'speed-kmh': '10.8', 'pace-km': '5:33' }],
  ];
  for (const [id, text, expected] of cases) {
    await box(page, id).focus();
    await box(page, id).fill(text);
    for (const [other, value] of Object.entries(expected)) await expect(box(page, other)).toHaveValue(value);
    // Not rewritten while it has focus: what was typed is what is there.
    await expect(box(page, id)).toHaveValue(text);
  }
});

test('on leaving a field it is normalised', async ({ page }) => {
  await open(page);
  await type(page, 'pace-km', '5.5');
  await expect(box(page, 'pace-km')).toHaveValue('5.5');
  await expect(box(page, 'speed-kmh')).toHaveValue('10.9');
  await box(page, 'pace-km').blur();
  await expect(box(page, 'pace-km')).toHaveValue('5:30');
  await type(page, 'speed-kmh', '12,50');
  await box(page, 'speed-kmh').blur();
  await expect(box(page, 'speed-kmh')).toHaveValue('12.5');
  await expect(box(page, 'pace-km')).toHaveValue('4:48');
});

test('a bad value is explained, too slow and too fast get the notes', async ({ page }) => {
  await open(page);
  await type(page, 'pace-km', '5:60');
  await expect(page.locator('#pace-km-error')).toHaveText('Enter a pace like 5:30.');
  await expect(box(page, 'pace-km')).toHaveAttribute('aria-invalid', 'true');
  await expect(box(page, 'speed-kmh')).toHaveValue('');
  await type(page, 'speed-kmh', 'fast');
  await expect(page.locator('#speed-kmh-error')).toHaveText('Enter a speed like 12.5.');
  await type(page, 'speed-kmh', '0');
  await expect(page.locator('[data-pace-note]')).toHaveText('Too slow to convert.');
  await expect(box(page, 'pace-km')).toHaveValue('—');
  await type(page, 'pace-km', '100:00');
  await expect(page.locator('[data-pace-note]')).toHaveText('Too slow to convert.');
  await type(page, 'speed-kmh', '1200');
  await expect(page.locator('[data-pace-note]')).toHaveText('Over 1,000 km/h: that’s faster than a passenger plane.');
  await type(page, 'speed-kmh', '10');
  await expect(page.locator('[data-pace-note]')).toBeHidden();
  await expect(box(page, 'pace-km')).toHaveValue('6:00');
});

test('quick picks set every field and announce politely', async ({ page }) => {
  await open(page);
  const picks: [string, string, string][] = [
    ['Walking 5 km/h', '12:00', 'Walking'],
    ['Brisk walk 6 km/h', '10:00', 'Brisk walk'],
    ['Easy run 6:00/km', '6:00', 'Easy run'],
    ['Cycling 20 km/h', '3:00', 'Cycling'],
    ['Paddling 6 km/h', '10:00', 'Paddling'],
    ['Motorway 120 km/h', '0:30', 'Motorway'],
  ];
  for (const [label, pace, name] of picks) {
    const button = page.getByRole('button', { name: label });
    await button.click();
    await expect(box(page, 'pace-km')).toHaveValue(pace);
    await expect(page.locator('[data-pace-live]')).toHaveText(`Set to ${name}.`);
  }
  await expect(page.locator('[data-pace-live]')).toHaveAttribute('aria-live', 'polite');
});

test('in a locale with a decimal comma a dot-decimal value is read as typed', async ({ browser }) => {
  const context = await browser.newContext({ locale: 'de-DE' });
  const page = await context.newPage();
  await stubThirdParties(page);
  // A de-DE browser opens the German page, which writes numbers with a decimal comma.
  await page.goto(PATH);
  await expect(page).toHaveURL(/\/de\/pace-speed-converter\/$/);
  await type(page, 'speed-kmh', '10.5');
  await expect(box(page, 'pace-km')).toHaveValue('5:43');
  await expect(box(page, 'speed-mph')).toHaveValue('6,5');
  await type(page, 'solve-distance', '10.5');
  await expect(page.locator('#solve-distance-error')).toBeHidden();
  await context.close();
});

test('the solver: 21.0975 km at 5:00/km is 1:45:29 at 12.0 km/h', async ({ page }) => {
  await open(page);
  await expect(box(page, 'solve-time')).toHaveValue('1:00:00');
  await page.locator('#solve-preset').selectOption('half');
  await expect(box(page, 'solve-distance')).toHaveValue('21.0975');
  await type(page, 'solve-pace', '5:00');
  await expect(box(page, 'solve-time')).toHaveValue('1:45:29');
  await expect(box(page, 'solve-time')).toHaveJSProperty('readOnly', true);
  await expect(page.locator('[data-out="summary"]')).toHaveText('1:45:29 · 12.0 km/h');
  await page.locator('#solve-preset').selectOption('marathon');
  await expect(box(page, 'solve-time')).toHaveValue('3:30:59');
});

test('the solver: work out pace and distance', async ({ page }) => {
  await open(page);
  await page.locator('.gpxv-seg-option', { hasText: 'Pace' }).click();
  await type(page, 'solve-distance', '5');
  await expect(page.locator('#solve-preset')).toHaveValue('5k');
  await type(page, 'solve-time', '25:00');
  await expect(box(page, 'solve-pace')).toHaveValue('5:00');
  await expect(box(page, 'solve-pace')).toHaveJSProperty('readOnly', true);
  await expect(page.locator('[data-out="summary"]')).toHaveText('5:00 /km · 12.0 km/h');
  await page.locator('.gpxv-seg-option', { hasText: 'Distance' }).click();
  await type(page, 'solve-pace', '5:00');
  await expect(box(page, 'solve-distance')).toHaveValue('5');
  await expect(page.locator('[data-out="summary"]')).toHaveText('5 km · 12.0 km/h');
  await expect(page.locator('#solve-preset')).toBeDisabled();
});

test('the solver: units and presets', async ({ page }) => {
  await open(page);
  await page.locator('#solve-distance-unit').selectOption('mi');
  await expect(box(page, 'solve-distance')).toHaveValue('6.2137');
  await expect(page.locator('#solve-preset')).toHaveValue('custom');
  await page.locator('#solve-preset').selectOption('10k');
  await expect(page.locator('#solve-distance-unit')).toHaveValue('km');
  await page.locator('#solve-pace-unit').selectOption('mi');
  await expect(box(page, 'solve-pace')).toHaveValue('9:39');
  // 10 km at 9:39 per mile (rounded to the second) is 59:58.
  await expect(box(page, 'solve-time')).toHaveValue('59:58');
  await expect(page.locator('[data-out="summary"]')).toContainText('mph');
  await type(page, 'solve-distance', '');
  await expect(page.locator('#solve-distance-error')).toBeHidden();
  await type(page, 'solve-distance', '0');
  await expect(page.locator('#solve-distance-error')).toHaveText('Enter a distance from 0.01 to 10,000.');
  await expect(page.locator('[data-out="summary"]')).toHaveText('—');
});

test('splits: a table at every km and the end, up to 200', async ({ page }) => {
  await open(page);
  await page.locator('#solve-preset').selectOption('half');
  const details = page.locator('[data-splits]');
  await expect(details).not.toHaveAttribute('open', '');
  await details.getByText('Show splits').click();
  const table = details.locator('table');
  await expect(table.locator('caption')).toHaveText('Splits at an even pace');
  await expect(table.locator('thead th[scope="col"]')).toHaveCount(2);
  await expect(table.locator('tbody th[scope="row"]')).toHaveCount(22);
  await expect(table.locator('tbody tr').first()).toHaveText('1 km6:00');
  await expect(table.locator('tbody tr').last()).toHaveText('21.1 km2:06:35');
  await type(page, 'solve-distance', '250');
  await expect(page.locator('[data-splits-note]')).toBeVisible();
  await expect(page.locator('[data-splits-table]')).toBeHidden();
});

test('without JavaScript the tool is hidden, a note explains and the table reads', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(`http://127.0.0.1:4340${PATH}`);
  await expect(page.locator('.calc-nojs')).toHaveText(
    'The converter needs JavaScript. The tables below convert common paces between min/km, min/mi, km/h and mph.',
  );
  await expect(page.locator('[data-pace-tool]')).toBeHidden();
  const table = page.locator('section[aria-labelledby="reference"] table');
  await expect(table.locator('thead th[scope="col"]')).toHaveText(['min/km', 'min/mi', 'km/h', 'mph']);
  await expect(table.locator('tbody th[scope="row"]')).toHaveCount(19);
  const row = table.locator('tbody tr', { has: page.getByRole('rowheader', { name: '6:00', exact: true }) });
  await expect(row.locator('td')).toHaveText(['9:39', '10.0', '6.2']);
  const bySpeed = (id: string, speed: string) =>
    page
      .locator(`section[aria-labelledby="${id}"] tbody tr`, {
        has: page.getByRole('rowheader', { name: speed, exact: true }),
      })
      .locator('td');
  await expect(bySpeed('kmh-to-pace', '12.0')).toHaveText(['5:00', '8:03', '7.5']);
  await expect(bySpeed('mph-to-pace', '10.0')).toHaveText(['3:44', '6:00', '16.1']);
  await context.close();
});

test('copy: how-to, privacy line, FAQ and app', async ({ page }) => {
  await open(page);
  await expect(page.getByRole('heading', { name: 'How pace and speed relate' })).toBeVisible();
  await expect(page.getByText('One knot is 1.852 km/h.')).toBeVisible();
  await expect(page.getByText('The converter runs in your browser. Nothing you type is sent anywhere.')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'See your real pace on every trip' })).toBeVisible();
  for (const q of [
    'How do I convert min/km to km/h?',
    'What is a good walking pace?',
    'What is a knot?',
    'How fast is 10 km/h in min/mi?',
    'What’s a 500 m split?',
  ])
    await expect(page.getByText(q)).toBeVisible();
  const ld = await page.locator('script[type="application/ld+json"]').first().textContent();
  expect(ld).toContain('Traceata Pace and Speed Converter');
  expect(ld).toContain('FAQPage');
});

for (const scheme of ['dark', 'light'] as const) {
  test(`axe is clean (${scheme}) and targets are 44 px`, async ({ page }) => {
    await open(page, scheme);
    const scan = async () =>
      (await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag22aa']).analyze()).violations.map(
        (v) => `${v.impact} ${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`,
      );
    expect(await scan()).toEqual([]);
    await type(page, 'pace-km', '5:60');
    await page.locator('[data-splits] summary').click();
    expect(await scan()).toEqual([]);
    for (const loc of [
      page.getByRole('button', { name: 'Walking 5 km/h' }),
      page.locator('#pace-km'),
      page.locator('#solve-preset'),
      page.locator('[data-splits] summary'),
      page.locator('.pace-more summary'),
    ]) {
      const b = await loc.boundingBox();
      expect(b?.height).toBeGreaterThanOrEqual(44);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
  });
}
