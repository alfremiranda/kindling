---
title: Phase 3 — Motion library decision (verified)
kindling_doc: P3-motion
status: proposed — awaiting designer confirmation of D1–D3
last_reviewed: 2026-09-08
---

# Phase 3 — motion library decision · verification

09-motion-guide §6 already chose **Motion** (motion.dev) with GSAP as a documented swap. Phase 3 starts by re-testing that call against fresh, *measured* evidence rather than restating it: versions and licences from the npm registry today, bundle sizes from an actual esbuild build (minified + gzip, ESM, tree-shaken), and behaviour read from the shipped source — not from marketing pages.

## 1. What was measured (2026-09-08)

| Candidate | Version | Licence (registry) | Import | min | gzip |
|---|---|---|---|---|---|
| Motion | 13.2.0 | MIT | `animate` from `motion/mini` (WAAPI-only) | 7.8 kB | **3.1 kB** |
| Motion | 13.2.0 | MIT | `animate` from `motion/mini` + `spring` from `motion` | 11.3 kB | **4.6 kB** |
| Motion | 13.2.0 | MIT | `animate` from `motion` (hybrid engine) | 63.9 kB | **23.0 kB** |
| Motion | 13.2.0 | MIT | `animate, stagger, spring, inView, scroll` from `motion` | 71.7 kB | 25.8 kB |
| GSAP | 3.15.0 | Webflow "Standard 'no charge' license" — free incl. commercial, **not** OSI open source, forbids use in no-code animation builders competing with Webflow | `gsap` core | 70.7 kB | 27.6 kB |
| anime.js | 4.5.0 | MIT | — (not re-measured; no React layer, so it never led) | | |
| `@formkit/auto-animate` | 0.10.0 | MIT | — (candidate inside `layout()` only) | | |
| Native (CSS transitions + WAAPI + `linear()`) | — | — | 0 | 0 | 0 |

Two numbers in 09 §6 were wrong and are corrected there: Motion's full `animate` is ~23 kB gzip, not "≈ 18 kB"; the mini build is 3.1 kB gzip in a real bundle (the 2.3 kB on motion.dev is a best-case figure). GSAP's ≈ 23 kB was close (27.6 kB measured).

## 2. Findings that change the implementation (not the choice)

**F1 — Springs compile to CSS.** Motion's `spring()` generator has a `toString()` that emits a duration plus a CSS `linear()` easing — `spring({ duration: 400, bounce: 0.25 })` → `400ms linear(0, 0.2044, 0.5399, 0.8012, …)` (13 points). `linear()` is Baseline "widely available" since December 2023 (MDN). So the build can pre-compute both spring tokens into `motion.css` as `--ds-spring-gentle-duration` + `--ds-spring-gentle-easing`, and plain CSS transitions get real springs — which 09 M7 said was impossible ("CSS has no spring"). The nearest-cubic-bezier fallback (05 F38d) is no longer needed except for browsers without `linear()`.

**F2 — Figma's spring model maps 1:1.** Figma stores a spring as a preset plus `bounce` (0–1). Motion accepts exactly `{ duration, bounce }` (its "perceptual duration" form) as an alternative to stiffness/damping. The sync therefore no longer has to invent stiffness/damping equivalents (currently `stiffness 120 / damping 14` in `motion.json`, which are guesses); it records `bounce` verbatim and the token gains a paired duration. What Figma does **not** carry on the variable is a duration — springs there take the duration of the transition they are applied to. See D1.

**F3 — The mini build is enough for every preset except two.** With `motion/mini` + `spring`, the presets `state · enter · exit · overlay · expand/collapse · indicator · emphasis · sequence · skeleton` are all WAAPI calls at 4.6 kB gzip. Only `layout()` (FLIP with measured boxes) and any future `inView`/`scroll` work need the full 23 kB engine. `@ds/motion` will therefore expose two entry points: `@ds/motion` (mini) and `@ds/motion/layout` (full), so a product that never uses FLIP never pays for it. `page()` stays native (View Transitions API with a cross-fade fallback).

**F4 — Reduced motion is ours to enforce, not the library's.** Motion's vanilla `animate()` does **not** consult `prefers-reduced-motion`; only the React `<MotionConfig reducedMotion="user">` layer does (motion.dev/docs/react-accessibility, and `motion-dom/render/utils/reduced-motion` is wired to `VisualElement` only). 09 M4 already handles this at the token level for CSS (`motion.css` zeroes durations under the media query and `[data-motion="reduced"]`), but JS presets receive spring objects and keyframes, not CSS variables. So every preset must read one function — `reduced()` — that returns true when either `[data-motion="reduced"]` is set on `<html>` or the media query matches, and apply the contract table in 09 §4. This is the reason the presets are tested in both modes (M11), and it is what makes the Storybook Motion toggle honest.

## 3. Decision

**Confirmed: Motion (MIT), wrapped by `@ds/motion`.** Nothing in the measurements favours GSAP for this template: it is larger than Motion's full engine, has no WAAPI path, and its licence — free but proprietary and use-restricted — would be the only non-OSI dependency in an MIT template. GSAP remains the documented swap in 09 §6 for teams that already standardise on it (M20 keeps that a `packages/motion` re-implementation and nothing else).

Refinements adopted from §2: two entry points (mini by default, full for `layout()`), springs compiled to `linear()` at build time, `bounce`-based spring tokens, and an explicit `reduced()` gate in every preset.

## 4. `@ds/motion` API sketch (five exports, no numeric options — M9)

```ts
// @ds/motion — 4.6 kB gzip, WAAPI only
export function reduced(): boolean;                       // data-motion="reduced" || prefers-reduced-motion
export function state(props: string[]): string;           // CSS transition string for static styles: "color 120ms cubic-bezier(…), …"
export function enter(el: Element, opts: { from: Edge }): Promise<void>;
export function exit(el: Element, opts: { to: Edge }): Promise<void>;
export function run(el: Element, preset: 'emphasis' | 'expand' | 'collapse' | 'skeleton' | 'overlay-in' | 'overlay-out', opts?: { indicatorTarget?: Element }): Promise<void>;
export function sequence(els: Element[], opts: { from: Edge }): Promise<void>;   // ≤ 8 items, duration/stagger apart

// @ds/motion/layout — pulls the full engine, opt-in
export function layout(container: Element): () => void;  // FLIP for reorder/add/remove; returns a disconnect()
```

Every function reads tokens through `@ds/tokens` (`tokens.ts` `cssVar()` for CSS-side values, `springs` for the bounce/duration pairs), returns a promise that resolves on `finish`, cancels a running animation on re-trigger, and clears inline styles afterwards (M10). `Edge = 'top' | 'bottom' | 'left' | 'right' | 'center'`.

## 5. Designer decisions needed before step 2 (flag, don't guess)

- **D1 — Spring durations.** Figma springs have no duration on the variable. Proposal: pair `spring/gentle` with `duration/slow` (320 ms) and `spring/snappy` with `duration/base` (200 ms), recorded as `$extensions.kindling.spring.duration` referencing the duration token so it stays one source of truth. Alternative: add `duration/spring-gentle` / `duration/spring-snappy` Timing variables in Figma so the designer owns the number. My recommendation: the pairing — it adds no tokens and matches the uses in 09 §2 (gentle = drag release/toggles, snappy = menus/popovers).
- **D2 — Drop stiffness/damping from the token.** They were derived, not designed; `bounce` + duration is what both Figma and Motion actually use. The sync stops writing them, `tokens.ts` `springs` exports `{ bounce, duration }`.
- **D3 — Spring tokens in CSS.** Emit `--ds-spring-<name>-duration` and `--ds-spring-<name>-easing` (the `linear()` string) and keep `--ds-spring-<name>` as the bezier fallback for one more release, or replace it outright. Recommendation: replace — no component uses it yet, and two names for one token invites drift.

## 6. Verify (00 §4 Phase 3, unchanged)

A `Foundations/Motion` story plays every token and every preset with the reduced toggle; a `Foundations/Responsive` story shows the three device modes; the Storybook viewport addon is configured for them. Step 2 (`@ds/motion`) starts once D1–D3 are answered.

## Sources

- npm registry metadata, 2026-09-08: `motion@13.2.0` (MIT), `gsap@3.15.0`, `animejs@4.5.0` (MIT), `@formkit/auto-animate@0.10.0` (MIT).
- Bundle sizes: esbuild 0.25, `--bundle --minify --format=esm`, gzip -6, from the imports listed in §1.
- Motion quick start (mini build, hardware acceleration): https://motion.dev/docs/quick-start
- Motion reduced-motion handling (React only): https://motion.dev/docs/react-accessibility
- Motion source: `motion-dom/dist/es/animation/waapi/utils/linear.mjs` (spring → `linear()`), `motion-dom/dist/es/render/utils/reduced-motion/index.mjs` (media query wired to `VisualElement`).
- GSAP Standard License: https://gsap.com/standard-license/
- CSS `linear()` easing, Baseline widely available since Dec 2023: https://developer.mozilla.org/en-US/docs/Web/CSS/easing-function/linear
- Web Animations API: https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API
- WCAG 2.2 SC 2.3.3 Animation from Interactions: https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html
