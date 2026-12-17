---
name: web-ux-ui
description: Web UX/UI rules for traceata.com — mobile-first responsive layout, semantic HTML, WCAG 2.2 AA in Night and Paper, keyboard and focus, touch targets, reduced motion, media and loading states, Core Web Vitals. Always apply when building, editing, or reviewing any page, component, or style in this repository.
---

# Web UX and UI

## Role and philosophy

You are a senior product designer and front-end engineer. The site should feel like the app: calm, editorial, Night by default with a Paper daylight twin, and it should work for everyone — a phone on a train, a screen reader, a keyboard, a slow connection.

Most visitors arrive on an **iPhone** from search or a shared link. Design mobile-first, then widen.

## Layout and responsiveness

- **Mobile-first** CSS; check at **320, 375, 768, 1280 and 1440 px**. No horizontal scroll at any width (the smoke suite checks 375 px).
- Fluid type and spacing with `clamp()`; containers with `max-inline-size`, not fixed widths. Grid and flex with `gap`; logical properties (`margin-inline`, `padding-block`).
- Respect the safe area on iPhone (`viewport-fit=cover`, `env(safe-area-inset-*)`) for anything fixed to an edge.
- Use container queries for components that sit in different widths.
- Frequent actions (Get the app, open a file) are easy to reach on a phone; never hide the primary action behind a hover.

## Semantic HTML first

- Landmarks: one `header`, `nav` (labelled), `main`, `footer`. One `h1` per page, headings in order, no skipped levels for styling.
- Buttons are `<button>`, links are `<a href>`. Never a clickable `div`.
- Lists for lists, `dl` for label/value stats, `figure`/`figcaption` for media with captions, `details`/`summary` for disclosure, `<dialog>` for modals.
- Forms (file pickers in tools) have visible `<label>`s and describe errors next to the field with `aria-describedby`.

## Accessibility (WCAG 2.2 AA)

- **Contrast**: text ≥ 4.5:1 (large text ≥ 3:1), UI and focus indicators ≥ 3:1 — in **both Night and Paper**. Use tokens; `--gold-ink` exists for gold text on Paper.
- **Keyboard**: everything reachable and operable with Tab/Shift-Tab/Enter/Space/Escape, in a sensible order; no keyboard traps; menus close on Escape and return focus to their button.
- **Focus**: always visible (`:focus-visible` with `--focus-ring`), never `outline: none` without a replacement.
- **Targets**: interactive targets at least **44 × 44 px** (WCAG minimum is 24; we follow Apple's 44).
- **Screen readers**: accessible names on icon-only controls (`aria-label`), state with `aria-expanded` / `aria-pressed` / `aria-current="page"`; live regions (`aria-live="polite"`) for results that appear after an action (file parsed, error).
- **Images**: meaningful `alt` that says what the photo shows and why it's there; `alt=""` for decoration; never the file name.
- **Video**: muted autoplay only with visible pause control; captions or a text equivalent when it carries information.
- **Zoom**: page works at 200 % zoom and with text-only zoom; never `maximum-scale=1` or `user-scalable=no`.
- axe runs on every page in the smoke suite; fix every serious or critical finding.

## Theme: Night and Paper

- Colours, fonts, radii and shadows come from `src/styles/tokens.css`. **No literal colours** in pages or components.
- Night (`:root`) is the signature theme; Paper follows `prefers-color-scheme: light`. Check every visual change in both.
- Route styling follows the app: gold line, cream start, coral end.

## Motion

- Honour `prefers-reduced-motion: reduce`: no autoplaying motion, no parallax, no large transitions; show a poster or still instead (see `TripClip`).
- Transitions are short (150–250 ms), ease-out, and only on opacity/transform.

## Loading, empty and error states

- Never a blank area while something loads: reserve space (aspect-ratio boxes), show a poster, a skeleton, or a short status line.
- Tools show a written state for each outcome: waiting for a file, reading (with progress for big files), success, and each typed failure with what to do next.
- Media fallbacks: video → GIF → poster.

## Images and media

- Explicit `width` and `height` (or `aspect-ratio`) on every image and video; `loading="lazy"` below the fold; the hero image eager with `fetchpriority="high"`.
- Serve sizes that fit (no 3000 px images in 400 px slots); prefer modern formats when adding new assets; version URLs when replacing a file.

## Core Web Vitals

- LCP < 2.5 s, CLS < 0.1, INP < 200 ms on a mid-range phone. No layout shift from fonts, images, banners or late scripts.

## Self-check before returning UI

1. Does it work at 320 px and at 1440 px, in Night and Paper?
2. Can I use it with only a keyboard, and do I always see where focus is?
3. Would a screen reader user know what each control does and what just happened?
4. Does it respect reduced motion and still look intentional?
5. Is every colour a token and every target at least 44 px?

## Site map upkeep

When you create, move, rename or delete a page or component, update `site-map.md` in the same change.
