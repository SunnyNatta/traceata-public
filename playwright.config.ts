import { defineConfig, devices } from '@playwright/test';

const PORT = 4340;

/**
 * Checks run against the built site in dist/, served as plain static files like GitHub Pages
 * serves them (e2e/serve.mjs). `npm run test:e2e` builds first. (Not `astro preview`: Astro allows one preview
 * server per project, and a developer's own may already be running.)
 */
export default defineConfig({
  testDir: 'e2e',
  // Story checks live in e2e/scratch and run with playwright.scratch.config.ts.
  testIgnore: 'scratch/**',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: { baseURL: `http://127.0.0.1:${PORT}` },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 800 } } },
    { name: 'mobile', use: { ...devices['iPhone 15'] } },
  ],
  webServer: {
    command: `node e2e/serve.mjs ${PORT}`,
    url: `http://127.0.0.1:${PORT}/`,
    reuseExistingServer: false,
    timeout: 30_000,
  },
});
