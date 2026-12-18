import { expect, test } from '@playwright/test';
import { stubThirdParties } from './pages';
import { TOOLS, TOOL_GROUPS, pageById } from '../src/site';

test.describe('/tools/', () => {
  test.beforeEach(async ({ page }) => {
    await stubThirdParties(page);
  });

  test('shows one card per tool, linking to its page', async ({ page }) => {
    await page.goto('/tools/');
    const cards = page.locator('main .tool-card');
    await expect(cards).toHaveCount(TOOLS.length);
    for (const tool of TOOLS) {
      const card = page.locator(`main .tool-card[href="${pageById(tool.id).href}"]`);
      await expect(card).toHaveAccessibleName(`${tool.name} ${tool.summary}`);
    }
  });

  test('renders only the groups that have tools', async ({ page }) => {
    await page.goto('/tools/');
    const wanted = TOOL_GROUPS.filter((g) => TOOLS.some((t) => t.group === g.id)).map((g) => g.heading);
    const headings = await page.locator('main section h2').allTextContents();
    expect(headings).toEqual([...wanted, 'Private by design']);
  });

  test('ships no script of its own', async ({ page }) => {
    const scripts: string[] = [];
    page.on('request', (r) => {
      if (r.resourceType() === 'script' && new URL(r.url()).hostname === '127.0.0.1') scripts.push(r.url());
    });
    await page.goto('/tools/');
    await page.waitForLoadState('networkidle');
    expect(scripts.filter((s) => !/\/_astro\//.test(s))).toEqual([]);
  });

  test('lists All free tools first in the menu group', async ({ page }) => {
    await page.goto('/tools/');
    await page.getByRole('button', { name: 'Menu' }).click();
    const group = page.locator('.menu-group', { has: page.getByText('Free tools', { exact: true }) });
    await expect(group.locator('a').first()).toHaveText('All free tools');
  });
});

test('/gpx-viewer/ ends with the related tools block', async ({ page }) => {
  await stubThirdParties(page);
  await page.goto('/gpx-viewer/');
  await expect(page.getByRole('heading', { level: 2, name: 'More free tools' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'See all free tools' })).toHaveAttribute('href', '/tools/');
});
