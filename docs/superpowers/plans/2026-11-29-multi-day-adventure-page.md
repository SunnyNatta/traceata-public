# Multi-day adventure page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a Multi-day adventure feature page, a home page card and links, and a privacy policy section to the static Traceata site.

**Architecture:** Plain static HTML with inline CSS per page, as today. The new page is a copy of `trip-memories.html`'s shell (tokens, nav, footer, beacon) with new content. No build step.

**Tech Stack:** HTML, inline CSS, inline SVG, `sips` for image conversion.

**Spec:** `docs/superpowers/specs/2026-11-29-multi-day-adventure-page-design.md`

## Global Constraints

- No new dependencies, scripts or build step; external assets only Google Fonts (already used) and the existing Cloudflare beacon.
- Every claim maps to shipped app stories US-278 to US-285; battery figures worded "built to use about 5% a day" / "about 2% an hour".
- No competitor names.
- Both themes (Night dark, Paper light) via the existing `:root` tokens; no hard-coded colours outside them.
- Images: JPG, 591 px wide, `?v=20261129`, explicit `width`/`height`, meaningful `alt`, `loading="lazy"` below the fold.
- No commits unless the owner asks.

## Review Focus

- 320 px wide phone: nav with an extra link must not overflow or wrap badly. Check at 320.
- Light theme: the hero SVG and stat tiles must use tokens so they read on Paper. Check light.
- Cropped card image: aspect ratio in CSS must match the crop, not the 591/1280 phone ratio. Check it isn't stretched.
- Links: every new `href` resolves (page, anchors, images). Check with a grep + file test.
- Privacy page effective date updated, and the new section doesn't contradict "We collect nothing".

---

### Task 1: Images

**Files:** Create `images/adventure/always-needed.jpg`, `images/adventure/trip-card.jpg`

- [ ] Convert `US-278-always-needed.png` (1170×2532) to JPG at 591×1280.
- [ ] Crop `US-282-card.png` to the top card (source px approx x 60–1110, y 945–1785), save as JPG at 591 px wide.
- [ ] Verify: `sips -g pixelWidth -g pixelHeight images/adventure/*.jpg` shows 591 wide; open both to eyeball the crop.

### Task 2: `multi-day-adventure.html`

**Files:** Create `multi-day-adventure.html`

**Produces:** URL `multi-day-adventure.html` linked by Tasks 3 and 4.

- [ ] Copy head/shell from `trip-memories.html`; new title, description, canonical, OG/Twitter (og:image = `images/adventure/trip-card.jpg`), no JSON-LD.
- [ ] Nav: Home, Adventure (current page marked `aria-current="page"`), Trip story, Privacy.
- [ ] Hero inline SVG (contours + gold route through 5 town dots, start ring, coral flag; town dots hollow), `role="img"` with an aria-label.
- [ ] Sections 1–7 from the spec; section 2 has a two-up stat tile grid (`.stats`); section 3 shows `trip-card.jpg` in a `.card-shot` figure with its own aspect ratio; section 5 shows `always-needed.jpg` in `.phones.solo` plus a `.note` on location staying on the iPhone; section 7 is the `.cta`.
- [ ] Footer: Adventure · Trip story · Privacy Policy · Support.

### Task 3: Home page

**Files:** Modify `index.html` (nav, "Record anything" card, new card after it, footer)

- [ ] New `.card` after "Record anything" with a globe `.tile` SVG, spec copy, link "How the multi-day adventure works →".
- [ ] "Record anything" gains the two-week trip line with a link.
- [ ] Nav and footer gain "Adventure" before "Trip story". Trip story page nav and footer get it too.

### Task 4: Privacy policy

**Files:** Modify `privacy.html`

- [ ] New `<h2>Location, motion and notifications</h2>` after "What stays on your iPhone" with the four spec points.
- [ ] Effective date → November 29, 2026.

### Task 5: Verify

- [ ] Every local `href`/`src` in the three changed pages resolves to a file or anchor.
- [ ] Browser: new page, home and privacy at 320, 390 and desktop widths, dark and light. No horizontal scroll, nav fits, images not stretched.
