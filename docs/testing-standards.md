# Testing standards — traceata.com

**Every documented rule, boundary and failure path has a test. Code that only wires or renders does not need a unit test.**

No feature, bugfix or refactor is done until tests for the changed behaviour ship in the same change, `npm run verify` is green, and Tier 1 line coverage is at least 90 % and not below `scripts/coverage/baseline.json` (a drop needs a stated reason in the commit, then `node scripts/coverage/check.mjs --update-baseline`).

## Tiers

| Tier        | What                                                                                                                                                       | How                                                                              | Bar                                                                                                      |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 1 Logic     | Pure TypeScript: `src/site.ts`, `src/lib/**`, `src/data/**/index.ts`, `src/scripts/**` logic (parsers, stats, simplification), JSON-LD builders, URL rules | Vitest unit tests in `tests/`                                                    | Exhaustive named tests; **≥ 90 %** lines across `scripts/coverage/tier1-files.txt`; no silent regression |
| 2 Behaviour | What a visitor sees and does: pages load, menus open and close, players fall back, tools accept and reject files, links and redirects resolve              | Playwright in `e2e/` against the built site, desktop and mobile, Night and Paper | Happy path + every visitor-triggerable failure; the smoke suite covers every published page              |
| 3 Shell     | `.astro` markup, CSS, content Markdown, `public/` assets                                                                                                   | Not unit-tested                                                                  | Extract any decision, maths or formatting into Tier 1 first                                              |

## Rules

- **Vitest** (`describe` / `it` / `expect`); `it.each` for tables; boundaries as their own named tests; test names state the rule.
- One behaviour per test. If you can delete the assertion and the test still passes, it is not a test.
- Logic that needs the file system, the clock or the DOM takes it as a parameter (see `sourceFileFor(url, exists)`), so the test needs no mocks.
- A new Tier 1 file goes into `scripts/coverage/tier1-files.txt` in the same change. When the GPX viewer merges, its `src/scripts/gpx/*.ts` logic modules join the list.
- Browser checks never touch the network: `stubThirdParties` answers every off-site request, so tests never count as visits.
- The smoke suite (`e2e/smoke.spec.ts`) checks every page: HTTP 200, one `h1`, title, description, canonical, no sideways scroll at 375 px, axe WCAG A/AA with no serious or critical violations, no script errors or failed same-origin requests.
- Story-specific checks (skill `browser-verify`) run as throwaway specs in `e2e/scratch/`; promote a check into a committed spec only when it guards a regression worth keeping.

## Definition of done

1. Every acceptance criterion is proven by a unit test or a browser check (or marked unverifiable with a reason).
2. `npm run verify` is green: format, lint, astro check, unit tests + coverage gate, build, e2e.
3. Status, index and `site-map.md` updated in the same change.
