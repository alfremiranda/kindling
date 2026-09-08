---
title: Motion guide
kindling_doc: 09
status: draft
audience: agents
last_reviewed: 2026-09-02
---

# Motion guide

> **Status: draft — first full version.** Motion in Kindling explains change or confirms an action (01 U15); anything else is decoration and must be removable without loss of meaning. This document sets the tokens, the presets, the reduced-motion contract, and which tool is used for what. The library decision (§6) is made here with sources; Phase 3 implements it.

---

## 1. Principles

- M1. **Native first.** Component state changes (hover, focus, active, checked, open/close of small things) are CSS transitions on token values. Nothing else is needed for 80 % of a design system.
- M2. **One library, for orchestration only.** Sequences across elements, layout/shared-element transitions, spring physics, scroll-linked and in-view effects use `@<prefix>/motion`, a thin layer over the chosen library (§6). Components never import the library directly.
- M3. **Tokens, not numbers.** Every duration, easing and spring is a `duration/*`, `easing/*` or `spring/*` token (05 §10). A literal `200ms` in a component is a rule violation (R2).
- M4. **Reduced motion is a mode, not a media query in every file.** The `Motion` collection has `default` and `reduced`; `motion.css` switches the token values under `prefers-reduced-motion: reduce`. Components just read tokens. Transform-based motion additionally needs the opacity fallback (§4).
- M5. **Motion is specified in Figma where Figma can express it** (Figma Motion — timeline animations, presets and keyframes bound to Timing/Easing variables, read through `get_motion_context`; legacy Smart Animate transitions where nothing else exists), and in the spec block `behavior` where it cannot (choreography, focus return, timing rules). `read-figma-component` fills `spec.motion` from both.
- M6. **Performance budget.** Animate only `transform`, `opacity`, `filter`, `clip-path`, and colors. Never `width/height/top/left/margin` (layout thrash); for size changes use `grid-template-rows: 0fr → 1fr` or the layout preset.

---

## 2. Tokens (from 05 §10)

| Token | Figma type | default | reduced | Use |
|---|---|---|---|---|
| `duration/instant` | Timing | 0 | 0 | press feedback, anything that must feel immediate |
| `duration/fast` | Timing | 120 ms | 0 | hover, focus, small toggles, color changes |
| `duration/base` | Timing | 200 ms | 0 | enter/exit of small elements, expand/collapse, tabs indicator |
| `duration/slow` | Timing | 320 ms | 0 | dialogs, sheets, drawers, page-level |
| `duration/deliberate` | Timing | 480 ms | 0 | onboarding, celebratory, first-run |
| `duration/stagger` | Timing | 30 ms | 0 | gap between staggered children |
| `easing/standard` | Easing (bezier) | cubic-bezier(0.2, 0, 0, 1) | linear | most transitions (state changes, moves) |
| `easing/enter` | Easing (bezier) | cubic-bezier(0, 0, 0, 1) | linear | things appearing (decelerate) |
| `easing/exit` | Easing (bezier) | cubic-bezier(0.3, 0, 1, 1) | linear | things leaving (accelerate) |
| `easing/emphasis` | Easing (bezier) | cubic-bezier(0.2, 0, 0, 1.2) | linear | attention, slight overshoot |
| `spring/gentle` | Easing (spring) | Figma `GENTLE` preset; code: stiffness 120, damping 20 | linear / instant | drag release, toggles |
| `spring/snappy` | Easing (spring) | Figma `QUICK` preset; code: stiffness 300, damping 24 | linear / instant | menus, popovers |

- M7. Springs are real Figma tokens now (Easing variables of spring type). In code they are `{ bounce, duration }` pairs; the build compiles them to a CSS `linear()` easing + duration so plain transitions get real springs, and the same pair drives Motion's `spring()` in presets (P3-motion F1–F2). The sync records Figma's normalized `bounce` next to the code's stiffness/damping so a designer tuning the spring in Figma Motion and an engineer reading the token see the same thing; in `reduced` mode they resolve to an instant change.
- M8. Duration scales with distance for moves: a 40 px move uses `fast`, a full-screen sheet uses `slow`. The preset picks; the component does not compute.

---

## 3. Presets — `@<prefix>/motion`

The package exports named presets that wrap the library. Components and Lumen use presets; they do not compose keyframes by hand.

| Preset | What it does | Tokens | Where |
|---|---|---|---|
| `state()` | CSS transition string for the properties that change between interaction states | `duration/fast`, `easing/standard` | every interactive component, in `static styles` via a CSS helper |
| `enter(el, { from })` | fade + small translate/scale in; `from` = `top · bottom · left · right · center` | `duration/base`, `easing/enter` | toasts, popovers, menus, tooltips |
| `exit(el, { to })` | inverse of enter | `duration/base`, `easing/exit` | same |
| `overlay(el)` | scrim fade + surface enter for dialogs/sheets; handles focus in and focus return | `duration/slow`, `easing/enter`/`exit` | Dialog, Sheet, Drawer |
| `expand(el)` / `collapse(el)` | height via `grid-template-rows` 0fr↔1fr + opacity | `duration/base`, `easing/standard` | Accordion, disclosure, inline errors |
| `indicator(el, target)` | moves one element (underline, thumb) between positions with a single transform | `duration/base`, `easing/standard` | Tabs, Segmented control, Switch |
| `layout(container)` | FLIP transition for reordering/adding/removing children | `duration/base`, `spring/gentle` | lists, cards, filters (Lumen) |
| `emphasis(el)` | short scale/opacity pulse to draw attention once | `duration/fast`, `easing/emphasis` | invalid field shake alternative, "added to cart" |
| `sequence(steps)` | stagger of enter() across children | `duration/base`, `duration/stagger` between items, 8 items max | dashboard cards on first load only |
| `page(from, to)` | View Transitions API when available, else overlay-style cross-fade | `duration/slow` | Lumen route changes |
| `skeleton()` | shimmer on `overlay/skeleton` | `duration/deliberate` looped | loading states; opacity pulse under reduced |

- M9. Every preset accepts no numeric options — only token names and directions. If a designer needs a value outside the tokens, that is a token change, not a preset option.
- M10. Every preset returns a promise that resolves on finish, cancels safely on re-trigger, and cleans up inline styles.
- M11. Every preset has a reduced-motion behaviour defined in its docstring and tested (AC T-b).

---

## 4. Reduced motion contract

`prefers-reduced-motion: reduce` means *less* motion, not none: users still need to see that something changed.

| Motion type | default | reduced |
|---|---|---|
| Color/opacity state change | transition `fast` | instant (duration 0) — still visible |
| Enter/exit translate or scale | move + fade | fade only, `duration/fast` |
| Overlay | scrim fade + surface slide | scrim + surface fade, `fast` |
| Expand/collapse | animated height | instant height, `fast` opacity |
| Indicator move | slides | jumps; new position fades in |
| Layout FLIP | animated | instant |
| Emphasis | pulse | single opacity blink or none |
| Sequence/stagger | staggered | all at once, fade |
| Skeleton shimmer | moving highlight | slow opacity pulse (2.2.2 still applies) |
| Autoplay loops (spinner) | rotate | rotate at half speed is acceptable; static indicator preferred |
| Parallax / scroll-linked | active | disabled entirely |

- M12. Never remove the *result* of a motion under reduced motion (a dialog must still open). Never keep a transform-based motion under reduced motion.
- M13. Storybook has a global toolbar toggle for reduced motion; QA renders every motion story in both (08 K9).

---

## 5. Choreography rules

- M14. Enter is slower than exit (`enter` ≥ `exit` duration by one step): appearing things need to be noticed, disappearing things should get out of the way.
- M15. One thing moves at a time at the page level. Inside a preset, children may stagger (`duration/stagger` apart, ≤ 8 items); beyond that, they appear together.
- M16. Motion has a direction that matches its cause: a sheet from the bottom edge enters from the bottom; a menu enters from its trigger; a toast enters from its edge.
- M17. Nothing animates on initial page load except `sequence()` on a dashboard's first render, once per session. No fade-up-on-scroll (01 A18), no hover scale on cards (01 A19).
- M18. Hover motion is never required to understand state; focus-visible must be readable without any motion.
- M19. Feedback within 100 ms: pressed state is `instant`; the *result* of the action may take longer, with a loading state after 300 ms (01 U8).

---

## 6. Library decision

Requirements: free for commercial use with a licence compatible with an MIT template, works in Lit (vanilla API) and React, uses the Web Animations API / hardware acceleration where possible, supports springs and sequences, actively maintained, small.

| Candidate | Version / date checked | Licence | Vanilla + React | Engine | Springs | Size | Verdict |
|---|---|---|---|---|---|---|---|
| **Motion** (motion.dev, formerly Framer Motion) | 13.x, Sep 2026 | MIT | yes (`animate`, `scroll`, `inView`, sequences) + first-class React | hybrid: WAAPI where hardware-accelerable (`opacity`, `transform`, `filter`), JS elsewhere | yes | `animate()` mini 3.1 kB gzip (4.6 kB with `spring`), full engine 23 kB gzip (measured, P3-motion §1) | **Chosen** |
| GSAP | 3.15, Apr 2026 | Webflow "Standard 'no charge' licence" — free incl. commercial, **not** OSI open source; prohibits use in no-code animation builders competing with Webflow | vanilla; React via `@gsap/react` | JS timeline engine (not WAAPI) | via plugins | 27.6 kB gzip core (measured), plugins extra | Excellent, but a proprietary licence inside an MIT template creates friction for adopters and a use restriction the template can't enforce. Documented as a supported swap. |
| anime.js | 4.5, Jun 2026 | MIT | vanilla; no React layer | JS engine (own scheduler, WAAPI adapter in v4) | yes | ≈ 20 kB | Solid MIT alternative; loses on the React layer and on WAAPI-first. Second choice. |
| Native only (CSS + WAAPI + View Transitions) | — | — | yes | browser | no (CSS `linear()` approximations) | 0 | Used for everything M1 covers; not enough for FLIP, springs, sequences without writing a small engine. |
| `@formkit/auto-animate` | 0.10, Jul 2026 | MIT | yes | mutation observer + WAAPI | no | 3 kB | Nice for `layout()` only; too narrow to be *the* library. May be used inside the `layout()` preset. |

**Decision: Motion**, wrapped by `@<prefix>/motion`, with GSAP as a documented swap for teams that already standardise on it. Reasons: MIT, one library for both the Lit core (vanilla API) and the React layer, WAAPI-based so it composes with the CSS transitions M1 mandates and respects hardware acceleration, springs and sequences built in, small enough to ship in a component library.

Sources: npm registry metadata for `motion`, `gsap`, `animejs`, `@formkit/auto-animate` (versions, licences, dates as above); GSAP Standard License — https://gsap.com/standard-license; Motion quick start — https://motion.dev/docs/quick-start; WAAPI — https://developer.mozilla.org/docs/Web/API/Web_Animations_API; View Transitions — https://developer.mozilla.org/docs/Web/API/View_Transition_API; WCAG 2.3.3 — https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html

- M20. The wrapper is the only place the library is imported. Swapping the library = re-implementing the presets in `packages/motion`, nothing else changes (P2 portability).
- M21. Re-evaluate at each major release of Motion or when the View Transitions API gains cross-document + shared-element support in all evergreen browsers; native may absorb `page()` and `layout()`.

---

## 7. Figma ↔ code for motion

- M22. Figma Motion animations on a component (read through `get_motion_context`), and legacy prototype transitions where that is all there is, are read by `read-figma-component` into `spec.motion` as `{ from, to, preset, duration, easing }`, mapped to the nearest preset and tokens. Unmappable values raise `motion-undefined` (06 §3).
- M23. The Figma `Motion` collection holds the token table (§2) as native Timing and Easing variables, bound to Figma Motion presets and keyframes on components. A designer pins `reduced` on a frame to preview the reduced version. Classic prototype transitions cannot bind these variables; components that need documented motion use Figma Motion.
- M24. Complex choreography (overlay focus return, sequence order, page transitions) is written in the spec block `behavior` in plain language; the AC template turns it into criteria (07 §4.3).
- M25. `push-to-figma` writes the chosen preset and tokens back into the component description under `motion:` so the Figma file documents what code does.

---

## 8. Storybook

- `Foundations/Motion`: every token (durations played side by side, easings as curves and as moving dots), every preset with a "play" button, the reduced-motion toggle, and the choreography rules as live examples of right/wrong.
- Each component with motion has a `Motion` story showing its state transitions slowed 4× (a toolbar toggle), so the designer can QA timing.
