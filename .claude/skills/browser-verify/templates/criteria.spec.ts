// Copy to e2e/scratch/WEB-NNN.spec.ts (gitignored). Fill testCriteria first; run testShowcase
// only once every criterion passes. Screenshots: e2e/scratch/shots/ (showcase) and
// e2e/scratch/shots/checks/ (working captures, never the deliverable).
import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { collectProblems, stubThirdParties } from '../pages';

const STORY = 'WEB-NNN';
const PATH = '/the-page/';
const SHOTS = 'e2e/scratch/shots';
mkdirSync(`${SHOTS}/checks`, { recursive: true });

type Scheme = 'dark' | 'light';
const THEME: Record<Scheme, string> = { dark: 'night', light: 'paper' };

async function open(page: Page, scheme: Scheme = 'dark') {
  await page.emulateMedia({ colorScheme: scheme });
  await stubThirdParties(page);
  const problems = collectProblems(page);
  const response = await page.goto(PATH);
  expect(response?.status()).toBe(200);
  return problems;
}

/** Loads every lazy image and hides video, so full-page captures are complete and stable. */
async function settle(page: Page) {
  await page.addStyleTag({ content: 'video{visibility:hidden!important}' });
  await page.evaluate(async () => {
    for (const img of document.images) img.loading = 'eager';
    await Promise.all([...document.images].map((img) => img.decode().catch(() => undefined)));
  });
}

/** A working capture to read with the Read tool when an assertion can't see it (colour, shape). */
async function check(page: Page, name: string) {
  await settle(page);
  await page.screenshot({ path: `${SHOTS}/checks/${test.info().project.name}-${name}.png`, fullPage: true });
}

for (const scheme of ['dark', 'light'] as const) {
  test(`${STORY} criteria (${THEME[scheme]})`, async ({ page }) => {
    const problems = await open(page, scheme);

    // AC 1: <criterion text> → <how this proves it>
    // await expect(page.getByRole('heading', { level: 1 })).toHaveText('…');

    // AC 2: target size ≥ 44 px
    // const box = await page.getByRole('button', { name: '…' }).boundingBox();
    // expect(box?.height).toBeGreaterThanOrEqual(44);

    // AC 3: order and placement — A above B
    // const a = await page.locator('…').boundingBox(); const b = await page.locator('…').boundingBox();
    // expect(a!.y + a!.height).toBeLessThanOrEqual(b!.y);

    // AC 4: keyboard path
    // await page.keyboard.press('Tab'); await expect(page.locator('…')).toBeFocused();

    // AC 5: behaviour, e.g. a file tool
    // await page.setInputFiles('input[type=file]', 'e2e/fixtures/…');
    // await expect(page.getByRole('status')).toContainText('…');

    await check(page, `${THEME[scheme]}-overview`);

    const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag22aa']).analyze();
    expect(
      axe.violations.map((v) => `${v.impact} ${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`),
    ).toEqual([]);
    expect(problems).toEqual([]);
  });
}

test(`${STORY} criteria (reduced motion, 200% text)`, async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await open(page);
  await page.addStyleTag({ content: 'html{font-size:200%}' });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
  await check(page, 'large-text');
});

// Phase 2 — only after every criterion passes. 3–6 shots that tell the story.
test(`${STORY} showcase`, async ({ page }, info) => {
  for (const scheme of ['dark', 'light'] as const) {
    await open(page, scheme);
    await settle(page);
    await page.screenshot({ path: `${SHOTS}/${STORY}-${info.project.name}-${THEME[scheme]}.png`, fullPage: true });
  }
});
