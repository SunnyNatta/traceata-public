---
name: i18n
description: traceata.com copy law — the site is English only for now; every piece of visible copy, alt text, meta text and accessibility string has one home, lang and og:locale are right, claims match the shipped app, and the structure stays ready for locales. Always apply when adding or changing any visible text, page title or description, alt text, aria label, or error message in this repository.
---

# Copy law (English, locale-ready)

The site is **English only** (`<html lang="en">`, `og:locale` `en_US`). Adding a language is an **owner decision**; until then, keep copy organised so a locale could be added without hunting through markup. The app ships seven languages; the site does not mirror that unless the owner asks.

## One home per piece of copy

- **Navigation, menu and footer labels** → `PAGES`, `MENU`, `MENU_LABELS` in `src/site.ts`. Never retype a page's label in a component.
- **Blog posts** → the post's Markdown file and frontmatter (`src/content/blog/`). The template holds no post copy.
- **Shared section copy** (privacy badges, App Store wording, FAQ entries reused across pages) → the component that renders it, or a constant in `site.ts` when two components need it.
- **Page copy** → the page file that owns it, passed into templates as props. Don't scatter the same sentence across pages; if two pages say the same thing, it belongs in a component.
- **Logic modules return codes, not sentences.** A parser returns `{ ok: false, reason: 'too-big' }`; the page maps `'too-big'` to words. This keeps logic testable and the copy in one place.

```ts
// BAD — copy inside logic
throw new Error('This file is over 100 MB');
// GOOD — typed reason, page owns the words
return { ok: false, reason: 'too-big' };
// page: const MESSAGES: Record<ViewerError['reason'], string> = { 'too-big': 'This file is over 100 MB…', … };
```

## Text that is easy to forget

- `<title>` and meta description on every page (unique; descriptions about 150 characters).
- Open Graph title, description and image alt context.
- `alt` on every content image: what it shows and why it's there; `alt=""` for decoration.
- `aria-label` on icon-only buttons and links; `aria-live` status text in tools.
- Captions under screenshots and clips; video titles in JSON-LD.
- Error, empty and loading states in tools.

## Voice and truth

- Plain, warm, concrete English. Short sentences. Product words as the app uses them: **trip**, **trip journal**, **trip video**, **photo set**, **Night / Paper**, **record**.
- Brand name **Traceata**; the app's working name (Roamable) never appears on the site.
- **Claims match the shipped app**: features, free tier (five trips), one-time unlock, no subscription, privacy promises. If you don't know whether something shipped, ask — don't write it.
- Claims about other apps (alternative pages) come from their own pages, listed as sources with the month checked.
- No dark patterns: no fake urgency, no hidden conditions.

## Formatting

- Numbers, distances, durations and dates via `Intl` with locale `'en'` (skill `typescript-coding-standards`); don't hand-format.
- Units as the app shows them; spell out on first use where it helps (km, mi, m).

## Locale-ready structure (no locales yet)

- No string building that assumes English grammar inside logic (pluralisation via `Intl.PluralRules` when logic must pick a form).
- Dates in `<time datetime="…">` with a machine-readable value.
- Don't hardcode `lang="en"` outside `Base.astro`.
