---
name: browser-verify
description: traceata.com's implement → browser-check → fix → screenshot loop. Use after implementing a story or fix whose acceptance criteria are visible on the site (pages, layout, menus, video, tools, SEO tags), or when asked to check, verify, or screenshot a page. Drives the built site with a throwaway Playwright spec, checks every acceptance criterion with assertions at phone and desktop widths in Night and Paper, fixes what fails and reruns until clean, then takes a few screenshots that illustrate the story.
---

# Browser verification loop

Unit tests prove the rules. This loop proves the **page** matches the story and its design. Run it after the code and unit tests are green (skill `testing-standards`); it never replaces unit tests.

Two phases: **verify** with assertions until nothing is wrong, then take a **few showcase screenshots**. Check captures are working files, not the deliverable.

## Phase 1 — verify until clean

1. **Criteria table.** Before running anything, list every acceptance criterion (or every requirement of a fix) as a row: _criterion → how a browser check proves it_. Mark rows no browser can prove (copy accuracy against the app, real-device video autoplay, search ranking) as **unit-test only** or **manual** now, with the reason.
2. **Implement and unit-test** first.
3. **Write the checks** in `e2e/scratch/WEB-NNN.spec.ts`, copied from `.claude/skills/browser-verify/templates/criteria.spec.ts`. Prefer real assertions over eyeballing:
   - content: exact headings, button text, `<title>`, meta description, canonical, JSON-LD (`page.locator('script[type="application/ld+json"]')`, parse and compare);
   - structure: one `h1`, landmarks, heading order, `alt` present and meaningful;
   - placement and size from `boundingBox()` (A above B, inside the viewport, targets ≥ 44 px, no sideways scroll);
   - behaviour: click/tap → state changes (`aria-expanded`, `hidden`), Escape closes and returns focus, links resolve (status 200 after redirects), tools accept good files and show each failure message for bad ones;
   - keyboard: Tab order reaches every control, focus is visible;
   - axe with WCAG 2.2 AA tags: zero violations on the story's page;
   - **both projects** (desktop 1280 px, mobile iPhone) and **Night and Paper** (`emulateMedia({ colorScheme })`), plus reduced motion and 200 % text where motion or text size is in scope.
     What an assertion can't see (colour, shape, alignment, visual balance) gets a `check(page, 'name')` capture: **read it with the Read tool** against the design or AC.
4. **Run** (scratch specs have their own config so `npm run test:e2e` never picks them up):
   ```bash
   npx astro build && npx playwright test -c playwright.scratch.config.ts -g "criteria"
   ```
   Classify every failure:
   - **Site bug** → fix the code, add or adjust the unit test that should have caught it, rerun the unit tests.
   - **Check bug** (wrong locator, wrong expectation of timing) → fix the spec only.
   - **Fixture bug** (a test file that isn't what you think) → fix it and prove it with a unit test on the parser or a probe.
5. **Repeat 3–4** until every row is met or marked with a stated reason. Never mark a row met because a check didn't run.

## Phase 2 — illustrate

6. **Only after Phase 1 is clean**, run the showcase: `-g "showcase"`. Keep 3–6 shots that tell the story: the new page or state at phone and desktop width, Night and Paper where colour matters, a before/after when it changes an existing page. Read each one to make sure it shows what its name says.
7. **Copy** the showcase PNGs to `~/Documents/WEB-NNN-screenshots/` (not the `checks/` captures).
8. **Report** the criteria table: what the browser proved, what only unit tests prove, what needs a manual check and why, the fixes the loop made, the screenshot folder. Commit only when asked. Never commit `e2e/scratch/`.

## Before/after comparisons

To prove a refactor changes nothing visible, build before and after into two folders and serve each with `node e2e/serve.mjs <port> <dir>`; screenshot every page in both (hide `video`, disable animation, eager-load images) and compare the buffers. Differences get cropped and read before you accept them.

## Traps

- **Port in use**: Astro allows one `astro preview` per project and the owner may be running one on 4321. The checks serve `dist/` with `e2e/serve.mjs` on 4340 instead; don't stop someone else's server.
- **Third parties**: always `stubThirdParties(page)` before `goto`, so fonts and analytics never load and the test never counts as a visit. Fallback fonts make text slightly narrower than production; leave room in width assertions.
- **Lazy media**: images below the fold load on scroll; scroll into view or set `loading='eager'` before full-page captures. Videos: wait for `loadeddata` or hide them for stable screenshots.
- **Animations and video frames** make captures differ run to run: emulate reduced motion and hide `video` when comparing.
- **Trailing slashes**: `/about` 301s to `/about/`; assert on the final URL.
- **WebKit noise**: media controls log "Button failed to load" errors; `collectProblems` already ignores them.
- **Maps (canvas)**: assert on state the page exposes (`data-*` attributes, status text), not on canvas pixels; wait for the map's load event before a capture.
- **Drafts**: draft posts are not in the built site; check them with `npm run dev` only.
