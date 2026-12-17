import { defineConfig } from '@playwright/test';
import base from './playwright.config';

/**
 * Throwaway story checks (skill browser-verify): specs in e2e/scratch/, gitignored.
 * `npx astro build && npx playwright test -c playwright.scratch.config.ts`
 */
export default defineConfig({
  ...base,
  testDir: 'e2e/scratch',
  testIgnore: undefined,
  outputDir: 'e2e/scratch/test-results',
  retries: 0,
});
