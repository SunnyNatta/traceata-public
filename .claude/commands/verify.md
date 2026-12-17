---
description: Run every quality gate (format, lint, types, unit tests + coverage, build, browser checks) and report
argument-hint: '[optional: fix]'
---

Run the site's full gate and report the result of each step. Do not fix anything unless the arguments say so: `$ARGUMENTS` (e.g. `fix` = fix what fails, then rerun).

1. If `node_modules` is missing, run `npm ci`. If Playwright browsers are missing, run `npx playwright install chromium webkit`.
2. Run each gate in order and keep going after a failure so the report is complete (the e2e step builds the site first; allow a few minutes):
   - `npm run format:check`
   - `npm run lint`
   - `npm run check`
   - `npm run test:coverage` then `npm run coverage:gate`
   - `npm run test:e2e`
3. Report a table: gate → pass/fail → the first useful lines of each failure (file:line, test name). Include the Tier 1 coverage percentage and the baseline.
4. If `fix` was asked: fix the causes (never by disabling a rule, skipping a test or lowering the baseline without a stated reason), rerun the failed gates, and report again.
