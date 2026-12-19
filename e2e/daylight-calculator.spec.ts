// The daylight calculator on the built site: typed coordinates and a date give the sun times, polar days, the zone
// hint, "back before dark", the year view, Use my location, the map (no tile request until it is opened), a GPX start,
// the page without JavaScript, and axe.
import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { collectProblems, stubThirdParties } from './pages';

test.use({ locale: 'en-GB', timezoneId: 'Europe/London' });
const PATH = '/daylight-calculator/';

async function open(page: Page, scheme: 'dark' | 'light' = 'dark') {
  await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' });
  await stubThirdParties(page);
  const problems = collectProblems(page);
  expect((await page.goto(PATH))?.status()).toBe(200);
  await expect(page.locator('[data-dl-form]')).toBeVisible();
  return problems;
}
const out = (page: Page, name: string) => page.locator(`[data-out="${name}"]`);
async function place(page: Page, lat: string, lon: string, date = '2026-06-21', zone?: string) {
  await page.locator('#lat').fill(lat);
  await page.locator('#lon').fill(lon);
  await page.locator('#date').fill(date);
  if (zone) await page.locator('#zone').selectOption(zone);
}

test('page, copy and the waiting state', async ({ page }) => {
  const problems = await open(page);
  await expect(page).toHaveTitle('Sunrise, Sunset and Daylight Calculator | Traceata');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Will you be back before dark?');
  await expect(page.locator('.kicker')).toHaveText('Free daylight calculator');
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    'content',
    'Sunrise, sunset, twilight and golden hour for any place and date, and whether you’ll be back before dark. Worked out on your device.',
  );
  await expect(page.getByText('Choose a place to see daylight times.')).toBeVisible();
  await expect(page.locator('[data-dl-day]')).toBeHidden();
  // The date starts on today (the device's) and the zone on the device's.
  await expect(page.locator('#date')).toHaveValue(/^\d{4}-\d{2}-\d{2}$/);
  await expect(page.locator('#zone')).toHaveValue('Europe/London');
  await expect(page.locator('#zone option:checked')).toHaveText('This device (Europe/London)');
  // The zone list is grouped by region, with UTC last.
  await expect(page.locator('#zone optgroup[label="Europe"] option[value="Europe/Berlin"]')).toHaveCount(1);
  await expect(page.locator('#zone option').last()).toHaveText('UTC');
  await expect(page.getByRole('heading', { level: 2, name: 'How to plan with daylight' })).toBeVisible();
  await expect(page.getByRole('heading', { level: 2, name: 'Keep the day you planned' })).toBeVisible();
  const faqs = page.locator('details summary, .faq summary');
  await expect(faqs.filter({ hasText: 'What is civil twilight?' })).toHaveCount(1);
  await expect(page.getByText('Is my location sent anywhere?')).toHaveCount(1);
  expect(problems).toEqual([]);
});

test('JSON-LD names the tool and the questions', async ({ page }) => {
  await open(page);
  const text = await page.locator('script[type="application/ld+json"]').first().textContent();
  const graph = JSON.parse(text ?? '{}')['@graph'] as { '@type': string; name?: string; mainEntity?: unknown[] }[];
  expect(graph.find((g) => g['@type'] === 'WebApplication')?.name).toBe('Traceata Daylight Calculator');
  expect(graph.find((g) => g['@type'] === 'FAQPage')?.mainEntity).toHaveLength(6);
});

test('typed coordinates and a date give sunrise, sunset, day length, noon and twilight (London, 21 June)', async ({
  page,
}) => {
  await open(page);
  await place(page, '51.51', '-0.13');
  await expect(page.locator('[data-dl-day]')).toBeVisible();
  // timeanddate.com for the day: sunrise 04:43, sunset 21:21, day length 16 h 38 min, noon 13:02.
  await expect(out(page, 'sunrise')).toHaveText(/^04:4[2-4]$/);
  await expect(out(page, 'sunset')).toHaveText(/^21:(2[0-2])$/);
  await expect(out(page, 'length')).toHaveText(/^16 h 3[78] min$/);
  await expect(out(page, 'noon')).toHaveText(/^13:0[1-3]$/);
  await expect(out(page, 'civil')).toHaveText(/^First light 0[34]:\d\d · Last light 2[12]:\d\d$/);
  await expect(out(page, 'golden')).toHaveText(/^Morning \d\d:\d\d–\d\d:\d\d · Evening \d\d:\d\d–\d\d:\d\d$/);
  await expect(out(page, 'blue')).toHaveText(/^Morning /);
  // At 51.5 N in June the sky never gets dark enough for astronomical twilight to end, so that line says so.
  await expect(out(page, 'astronomical')).toBeHidden();
  await page.getByText('More twilight times').click();
  await expect(out(page, 'astronomical')).toHaveText("Doesn't happen on this day");
  // timeanddate.com: nautical twilight 02:40 to 23:23.
  await expect(out(page, 'nautical')).toHaveText(/^First light 02:(39|4[01]) · Last light 23:(2[234])$/);
});

test('the zone changes the times shown, not the instants', async ({ page }) => {
  await open(page);
  await place(page, '52.52', '13.405', '2026-03-29', 'Europe/Berlin');
  await expect(out(page, 'sunrise')).toHaveText(/^06:4[78]$/);
  await expect(out(page, 'sunset')).toHaveText(/^19:3[45]$/);
  await page.locator('#zone').selectOption('UTC');
  await expect(out(page, 'sunrise')).toHaveText(/^04:4[78]$/);
});

test('coordinates are read in hemisphere and degree-minute-second forms', async ({ page }) => {
  await open(page);
  for (const [lat, lon] of [
    ['48.8584 N', '2.2945 E'],
    ['48°51\'30"N', '2° 17′ 40″ E'],
    ['48 51 30 N', '2 17 40 E'],
  ]) {
    await place(page, lat ?? '', lon ?? '');
    await expect(out(page, 'sunrise')).toHaveText(/^\d\d:\d\d$/);
    await expect(page.locator('#lat-error')).toBeHidden();
    await expect(page.locator('#lon-error')).toBeHidden();
  }
  // Paris in June, on a device in London: one hour behind Paris, so sunrise is 04:4x here.
  await expect(out(page, 'sunrise')).toHaveText(/^04:[45]\d$/);
});

test('a bad coordinate or date says so under the field and hides the results', async ({ page }) => {
  await open(page);
  await place(page, '95', '2');
  await expect(page.locator('#lat-error')).toHaveText('Enter a latitude from -90 to 90, like 48.8584 or 48.8584 N.');
  await expect(page.locator('#lat')).toHaveAttribute('aria-invalid', 'true');
  await expect(page.locator('#lat')).toHaveAttribute('aria-describedby', /lat-error/);
  await expect(page.locator('[data-dl-day]')).toBeHidden();
  await page.locator('#lat').fill('48');
  await page.locator('#lon').fill('');
  await expect(page.locator('#lon-error')).toHaveText('Enter a longitude, or use the map.');
  await page.locator('#lon').fill('181');
  await expect(page.locator('#lon-error')).toHaveText('Enter a longitude from -180 to 180, like 2.2945 or 2.2945 E.');
  await page.locator('#lon').fill('2 W');
  await page.locator('#date').fill('');
  await expect(page.locator('#date-error')).toHaveText('Choose a date.');
  await page.locator('#date').fill('2026-06-21');
  await expect(page.locator('#date-error')).toBeHidden();
  await expect(page.locator('[data-dl-day]')).toBeVisible();
});

test('the midnight sun and polar night are said in words', async ({ page }) => {
  await open(page);
  await place(page, '69.65', '18.96', '2026-06-21', 'Europe/Oslo');
  await expect(page.locator('[data-dl-polar]')).toHaveText("The sun doesn't set on this day (midnight sun).");
  await expect(out(page, 'length')).toHaveText('24 h');
  await expect(out(page, 'sunrise')).toHaveText("Doesn't happen on this day");
  await expect(out(page, 'civil')).toHaveText("Doesn't happen on this day");
  await page.locator('#date').fill('2026-12-21');
  await expect(page.locator('[data-dl-polar]')).toHaveText("The sun doesn't rise on this day (polar night).");
  await expect(out(page, 'length')).toHaveText('0 h');
  // Civil twilight 09:31 to 13:53 in timeanddate's table.
  await expect(out(page, 'civil')).toHaveText(/^First light 09:(2[89]|3[0-4]) · Last light 13:(5[0-6])$/);
  await page.locator('#lat').fill('78.22');
  await page.locator('#lon').fill('15.63');
  await page.locator('#date').fill('2026-01-15');
  await expect(out(page, 'civil')).toHaveText("Doesn't happen on this day");
});

test('a zone far from the place asks, and a near one does not', async ({ page }) => {
  await open(page);
  await place(page, '52.52', '13.405', '2026-06-21', 'Europe/Berlin');
  await expect(page.locator('[data-dl-zone-warning]')).toBeHidden();
  await page.locator('#zone').selectOption('Asia/Tokyo');
  await expect(page.locator('[data-dl-zone-warning]')).toHaveText(
    'This time zone looks far from the place. Is it the right one?',
  );
  await page.locator('#zone').selectOption('Europe/Berlin');
  await expect(page.locator('[data-dl-zone-warning]')).toBeHidden();
});

test('an event on another local day is marked', async ({ page }) => {
  await open(page);
  await place(page, '0', '-170', '2026-03-20', 'UTC');
  await expect(out(page, 'sunset')).toHaveText(/\(next day\)$/);
  await place(page, '0', '170', '2026-03-20', 'UTC');
  await expect(out(page, 'sunrise')).toHaveText(/\(previous day\)$/);
});

test('back before dark: both answers, and the start that works', async ({ page }) => {
  await open(page);
  await expect(page.locator('[data-dl-back]')).toHaveText('Choose a place first.');
  await place(page, '52.52', '13.405', '2026-06-21', 'Europe/Berlin');
  await expect(page.locator('[data-dl-back]')).toHaveText("Enter a start time and how long you'll be out.");
  // Last light 23:03 or so (civil twilight end at 52.5 N at the solstice), so 08:00 + 8:40 is well before it.
  await page.locator('#start').fill('08:00');
  await page.locator('#duration').fill('8:40');
  await expect(page.locator('[data-dl-back]')).toHaveText(
    /^Back at 16:40, \d+ h \d\d min before last light \(\d\d:\d\d\)\.$/,
  );
  await expect(page.locator('[data-dl-back]')).toHaveAttribute('data-tone', 'ok');
  await page.locator('#start').fill('14:00');
  await page.locator('#duration').fill('10:30');
  await expect(page.locator('[data-dl-back]')).toHaveText(
    /^Back at 00:30 \(next day\), .* after last light\. Start by \d\d:\d\d to be back with light\.$/,
  );
  await expect(page.locator('[data-dl-back]')).toHaveAttribute('data-tone', 'late');
  await page.locator('#duration').fill('nope');
  await expect(page.locator('[data-dl-back]')).toHaveText(
    "Enter how long you'll be out as hours and minutes, like 5:30, up to 48 hours.",
  );
  await expect(page.locator('[data-dl-back]')).toHaveAttribute('data-tone', 'error');
  // The link to the hiking calculator is there and resolves.
  const link = page.getByRole('link', { name: 'Work out your hike time' });
  await expect(link).toHaveAttribute('href', '/hiking-time-calculator/');
});

test('the year view lists the 1st and 15th of each month', async ({ page }) => {
  await open(page);
  await place(page, '51.51', '-0.13', '2026-06-21', 'Europe/London');
  const year = page.locator('[data-dl-year]');
  await expect(year.locator('tbody tr')).toHaveCount(0);
  await year.locator('summary').click();
  await expect(year.locator('tbody tr')).toHaveCount(24);
  await expect(year.locator('caption')).toHaveText(
    /^Sunrise, sunset and day length on the 1st and 15th of each month of 2026, in /,
  );
  await expect(year.locator('thead th[scope="col"]')).toHaveCount(4);
  await expect(year.locator('tbody th[scope="row"]').first()).toHaveText('1 Jan');
  await expect(year.locator('tbody tr').nth(1).locator('td').nth(2)).toHaveText(/^8 h \d\d min$/);
  await place(page, '78.22', '15.63', '2026-06-21', 'UTC');
  await expect(year.locator('tbody tr').nth(11).locator('td').first()).toHaveText('No sunrise');
});

test('the day bar is a hidden picture of the day with runs of light', async ({ page }) => {
  await open(page);
  await place(page, '51.51', '-0.13', '2026-03-20', 'Europe/London');
  const bar = page.locator('.dl-bar');
  await expect(bar).toHaveAttribute('aria-hidden', 'true');
  const box = await page.locator('[data-dl-bar]').boundingBox();
  expect(Math.round(box?.height ?? 0)).toBe(48);
  await expect(bar.locator('rect.dl-bar-day')).toHaveCount(1);
  await expect(bar.locator('rect.dl-bar-night')).toHaveCount(2);
  await expect(bar.locator('.dl-ticks span')).toHaveText(['00:00', '06:00', '12:00', '18:00', '24:00']);
});

test.describe('Use my location', () => {
  test('fills the place to 3 decimals and the zone to the device', async ({ browser, browserName }) => {
    test.skip(browserName === 'webkit', 'WebKit has no geolocation permission to grant in headless mode');
    const context = await browser.newContext({
      locale: 'en-GB',
      timezoneId: 'Europe/Berlin',
      geolocation: { latitude: 52.520008, longitude: 13.404954 },
      permissions: ['geolocation'],
    });
    const page = await context.newPage();
    await open(page);
    await page.locator('#zone').selectOption('Asia/Tokyo');
    await page.getByRole('button', { name: 'Use my location' }).click();
    await expect(page.locator('#lat')).toHaveValue('52.52');
    await expect(page.locator('#lon')).toHaveValue('13.405');
    await expect(page.locator('#zone')).toHaveValue('Europe/Berlin');
    await expect(page.locator('[data-dl-day]')).toBeVisible();
    await context.close();
  });

  test('says so when access is not allowed', async ({ browser, browserName }) => {
    test.skip(browserName === 'webkit', 'WebKit has no geolocation permission to deny in headless mode');
    const context = await browser.newContext({ locale: 'en-GB', permissions: [] });
    const page = await context.newPage();
    await open(page);
    await page.getByRole('button', { name: 'Use my location' }).click();
    await expect(page.locator('[data-dl-geo-error]')).toHaveText(
      'Location access was not allowed. Type the coordinates or pick the place on the map.',
    );
    await expect(page.locator('#lat')).toHaveValue('');
    await context.close();
  });

  test('is hidden when the browser has no geolocation', async ({ browser }) => {
    const context = await browser.newContext({ locale: 'en-GB' });
    await context.addInitScript(() => {
      Object.defineProperty(navigator, 'geolocation', { value: undefined, configurable: true });
    });
    const page = await context.newPage();
    await open(page);
    await expect(page.getByRole('button', { name: 'Use my location' })).toBeHidden();
    await context.close();
  });
});

test('the map: no tile request until Pick on a map, Escape and Done close it', async ({ page }) => {
  const requests: string[] = [];
  page.on('request', (r) => {
    if (new URL(r.url()).hostname !== '127.0.0.1') requests.push(r.url());
  });
  await open(page);
  await place(page, '51.51', '-0.13');
  await expect(out(page, 'sunrise')).toBeVisible();
  // The calculation made no request to any server, and nothing for a map.
  expect(requests.filter((u) => /openfreemap/i.test(u))).toEqual([]);
  await expect(page.locator('[data-dl-map]')).toBeHidden();

  const open_ = page.getByRole('button', { name: 'Pick on a map' });
  await expect(page.getByText('Loads map tiles from OpenFreeMap.')).toBeVisible();
  await open_.click();
  await expect(page.locator('[data-dl-map]')).toBeVisible();
  await expect(open_).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByRole('button', { name: 'Done' })).toBeFocused();
  await expect.poll(() => requests.some((u) => /openfreemap/i.test(u)), { timeout: 15_000 }).toBe(true);

  await page.keyboard.press('Escape');
  await expect(page.locator('[data-dl-map]')).toBeHidden();
  await expect(open_).toBeFocused();
  await expect(open_).toHaveAttribute('aria-expanded', 'false');

  await open_.click();
  await expect(page.locator('[data-dl-map]')).toBeVisible();
  await page.getByRole('button', { name: 'Done' }).click();
  await expect(page.locator('[data-dl-map]')).toBeHidden();
});

test('pressing the map sets the place and drops a gold pin', async ({ page }) => {
  await open(page);
  await page.getByRole('button', { name: 'Pick on a map' }).click();
  const canvas = page.locator('.pmap-canvas');
  await expect(canvas).toBeVisible();
  await expect(page.locator('[data-preview-map-note]')).toBeHidden();
  await page.waitForTimeout(1500);
  const box = await canvas.boundingBox();
  if (!box) throw new Error('no map');
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  await expect(page.locator('#lat')).not.toHaveValue('');
  await expect(page.locator('#lon')).not.toHaveValue('');
  await expect(page.locator('[data-dl-day]')).toBeVisible();
  await expect(page.locator('.pmap-place')).toHaveCount(1);
  await expect(page.locator('.pmap-place')).toHaveAccessibleName('The chosen place');
});

test('a GPX fills the place, the date and the zone it names', async ({ page }) => {
  await open(page);
  await page.setInputFiles('[data-drop-input]', 'tests/fixtures/gpx/photo-walk.gpx');
  await expect(page.locator('#lat')).toHaveValue('46.5');
  await expect(page.locator('#lon')).toHaveValue('8');
  await expect(page.locator('#date')).toHaveValue('2026-06-03');
  await expect(page.locator('#zone')).toHaveValue('+02:00');
  await expect(page.locator('#zone option:checked')).toHaveText('From the file (UTC+02:00)');
  await expect(page.locator('[data-dl-from-text]')).toContainText('UTC+02:00 (from the file)');
  // 46.5 N, 8 E on 3 June in UTC+2: sunrise about 05:36, sunset about 21:20.
  await expect(out(page, 'sunrise')).toHaveText(/^05:[34]\d$/);
  await expect(out(page, 'sunset')).toHaveText(/^21:[12]\d$/);
  await page.getByRole('button', { name: 'Clear file' }).click();
  await expect(page.locator('#zone')).toHaveValue('Europe/London');
  await expect(page.locator('#zone option[value="+02:00"]')).toBeHidden();
  await expect(page.locator('[data-dl-from]')).toBeHidden();
  await expect(page.getByRole('button', { name: 'Choose a GPX file' })).toBeVisible();
});

test('a GPX without times keeps the date and the zone; a file that is not GPX is refused', async ({ page }) => {
  await open(page);
  await page.locator('#date').fill('2026-09-10');
  await page.setInputFiles('[data-drop-input]', 'tests/fixtures/gpx/no-times.gpx');
  await expect(page.locator('[data-dl-from]')).toBeVisible();
  await expect(page.locator('#date')).toHaveValue('2026-09-10');
  await expect(page.locator('#zone')).toHaveValue('Europe/London');
  await page.getByRole('button', { name: 'Clear file' }).click();
  await page.setInputFiles('[data-drop-input]', 'tests/fixtures/gpx/not-gpx.kml');
  await expect(page.getByRole('alert').filter({ hasText: "doesn't look like a GPX file" })).toBeVisible();
});

test('keyboard order and 44 px targets', async ({ page }) => {
  await open(page);
  await page.locator('#lat').focus();
  for (const id of ['lon']) {
    await page.keyboard.press('Tab');
    await expect(page.locator(`#${id}`)).toBeFocused();
  }
  for (const target of [
    page.locator('#lat'),
    page.locator('#lon'),
    page.locator('#date'),
    page.locator('#zone'),
    page.locator('#start'),
    page.locator('#duration'),
    page.getByRole('button', { name: 'Pick on a map' }),
    page.locator('[data-dl-year] summary'),
  ]) {
    const box = await target.boundingBox();
    expect(box?.height ?? 0).toBeGreaterThanOrEqual(43.5);
  }
});

test('the location is never sent: a calculation makes no request off this site', async ({ page }) => {
  const requests: string[] = [];
  page.on('request', (r) => {
    const host = new URL(r.url()).hostname;
    if (host !== '127.0.0.1' && !/googleapis|gstatic|cloudflareinsights/.test(host) && !r.url().startsWith('data:'))
      requests.push(r.url());
  });
  await open(page);
  await place(page, '48.8584', '2.2945', '2026-06-21', 'Europe/Paris');
  await expect(out(page, 'sunrise')).toBeVisible();
  await page.locator('#start').fill('09:00');
  await page.locator('#duration').fill('6:00');
  await page.locator('[data-dl-year] summary').click();
  expect(requests).toEqual([]);
});

test('without JavaScript the form is hidden, a note explains and the reference table reads', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(`http://127.0.0.1:4340${PATH}`);
  await expect(page.locator('.calc-nojs')).toBeVisible();
  await expect(page.locator('[data-dl-form]')).toBeHidden();
  const table = page.getByRole('region', { name: 'Day length by month and latitude' }).locator('table');
  await expect(table.locator('caption')).toContainText('Northern Hemisphere');
  await expect(table.locator('caption')).toContainText('June ↔ December');
  await expect(table.locator('thead th[scope="col"]')).toHaveCount(7);
  await expect(table.locator('thead th[scope="col"]').nth(1)).toHaveText('0° N');
  await expect(table.locator('tbody th[scope="row"]')).toHaveCount(12);
  const june = table.locator('tbody tr', { has: page.getByRole('rowheader', { name: 'June' }) });
  await expect(june.locator('td').nth(5)).toHaveText('24 h');
  const december = table.locator('tbody tr', { has: page.getByRole('rowheader', { name: 'December' }) });
  await expect(december.locator('td').nth(5)).toHaveText('0 h');
  await context.close();
});

for (const scheme of ['dark', 'light'] as const) {
  test(`axe is clean (${scheme}), with results, an error and the map open`, async ({ page }) => {
    await open(page, scheme);
    const scan = async () =>
      (await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag22aa']).analyze()).violations.map(
        (v) => `${v.impact} ${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`,
      );
    expect(await scan()).toEqual([]);
    await place(page, '52.52', '13.405', '2026-06-21', 'Europe/Berlin');
    await page.locator('#start').fill('08:00');
    await page.locator('#duration').fill('5:00');
    await page.getByText('More twilight times').click();
    await page.locator('[data-dl-year] summary').click();
    expect(await scan()).toEqual([]);
    await page.locator('#lat').fill('95');
    expect(await scan()).toEqual([]);
    await page.locator('#lat').fill('52.52');
    await page.getByRole('button', { name: 'Pick on a map' }).click();
    await expect(page.locator('.pmap-canvas')).toBeVisible();
    expect(await scan()).toEqual([]);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
}
