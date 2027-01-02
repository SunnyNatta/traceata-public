---
name: typescript-coding-standards
description: TypeScript and JavaScript coding standards for traceata.com — TS strict, modern ES and DOM APIs, no any or non-null assertions, typed results and errors, Intl formatting, Astro frontmatter and script conventions. Use whenever writing, editing, or reviewing any .ts, .mjs, or .astro frontmatter/script code in this repository.
---

# TypeScript coding standards

Write TypeScript a strict reviewer would merge without comments: typed end to end, modern, small, and boring.

## Language

- **Strict mode** (`astro/tsconfigs/strict`). Fix type errors; never silence them with `// @ts-ignore`, `@ts-expect-error` without a reason, or `any`.
- **No `any`.** Use `unknown` at trust boundaries (JSON, `postMessage`, file contents) and narrow with type guards or a validator (zod in content collections, a hand-written guard like `toRoute` elsewhere).
- **No non-null assertions (`!`)** and no `as` casts that claim more than is known. Query, check, return early:
  ```ts
  // BAD
  const img = root.querySelector<HTMLImageElement>('[data-photo]')!;
  // GOOD
  const img = root.querySelector<HTMLImageElement>('[data-photo]');
  if (!img) return;
  ```
- `const` by default, `let` when reassigned, never `var`. ES modules only. Named exports for functions and types; default exports only where a tool expects one.
- **`type` aliases** for data shapes and unions; Astro's `interface Props` is the one exception (Astro convention).
- **Discriminated unions** for results and errors instead of throwing across boundaries a caller must handle: `{ ok: true; value } | { ok: false; reason: 'too-big' | 'not-gpx' }`. Throw only for programmer errors (a bad build-time config).
- Exhaustive `switch` over unions with a `never` check in `default`.
- Prefer `readonly` arrays and tuples for constants; `as const` for literal tables; `satisfies` to check a literal against a type without widening it.
- Optional chaining and `??`, never `||` for defaults that may be `0` or `''`.
- Small pure functions with injected effects (file system, clock, `fetch`, DOM) so they are testable — see `sourceFileFor(url, exists)`.

## Formatting and text

- Numbers, units, dates: **`Intl.NumberFormat`, `Intl.DateTimeFormat`, `Intl.RelativeTimeFormat`, `Intl.ListFormat`** with an explicit locale (`'en'`). Never concatenate units or hand-pad numbers.
- Strings: template literals; `replaceAll`, `at(-1)`, `structuredClone`, `Object.groupBy`, `Array.prototype.toSorted`/`toSpliced` over mutate-then-copy.
- No user-visible copy built inside logic modules: return codes, let the page own the words (skill `i18n`).

## Browser code (`<script>` in components, `src/scripts/`)

- Astro bundles `<script>` as modules: no globals, no inline `onclick`.
- `document.querySelector<T>()` with a guard; `addEventListener` with an `AbortController` signal when listeners must be removed.
- `IntersectionObserver` for lazy work, `matchMedia` (and its `change` event) for `prefers-reduced-motion` / `prefers-color-scheme`, `requestAnimationFrame` for visual updates.
- Heavy work (parsing large files, geometry) in a **Web Worker** (`new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' })`) with typed messages. The `worker.ts` entry only calls `answerWith(self, () => import('./workerHandler'))` (`src/scripts/tools/workerEntry.ts`): code that imports the page's words waits for them, and a message sent meanwhile would be lost.
- **Never** `innerHTML` / `insertAdjacentHTML` with data from a file, URL or user. Use `textContent` and `createElement`. `set:html` in Astro only for trusted, build-time content (JSON-LD, Markdown we wrote).
- No `localStorage`/cookies for anything about the visitor (product law); `sessionStorage` only for UI state that must survive a reload and holds nothing personal.
- Feature-detect, don't browser-sniff.

## Astro frontmatter

- Keep it short: read props, call `src/lib` / `src/site.ts`, shape data for the template. No business rules here — extract them to Tier 1 (skill `testing-standards`).
- `const { a, b = default } = Astro.props;` with a typed `interface Props`.
- Build-time only code (`node:fs`, `git`) stays in frontmatter or config, never in a client `<script>`.

## Node scripts (`scripts/`, `e2e/serve.mjs`, config)

- ESM `.mjs` with `// @ts-check` where useful, `node:` import prefix, no dependencies beyond what's installed. Exit non-zero with a clear message on failure.

## Naming and docs

- `camelCase` functions and variables, `PascalCase` types and components, `SCREAMING_SNAKE_CASE` for true constants. File names: `kebab-case.ts`; components `PascalCase.astro`.
- Names say what, not how: `publishedPosts`, `sourceFileFor`, `pageById`.
- `/** */` on non-obvious exports (what it returns, edge cases, why it exists). No comments that restate the code.

## Dependencies

- **Ask before adding any package**, runtime or dev. Prefer the platform (`Intl`, `URL`, `DOMParser`, `CompressionStream`, `fetch`) and a few lines of our own code.

## Review checklist

- [ ] `npm run check` and `npm run lint` clean; no new `any`, `!`, lying `as`, or ts-ignores.
- [ ] Logic is in a pure module with tests; frontmatter and scripts only wire.
- [ ] Errors are typed results or guarded; nothing silently swallowed.
- [ ] No untrusted data reaches `innerHTML`.
- [ ] No new dependency without the owner's OK.
