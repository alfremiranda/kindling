---
title: Multidevice
kindling_doc: 10
status: draft
audience: agents
last_reviewed: 2026-09-02
---

# Multidevice

> **Status: draft — first full version.** Every component and screen works on desktop, tablet and mobile from the first build (AGENTS.md R19). This document says what "works" means per device, what may change between devices, and what must not. Values are template defaults; the structure is fixed.

Devices are an *intent* (who is holding what); breakpoints and container queries are the *implementation* (02 §3).

---

## 1. The three devices

| Device | Viewport (CSS px) | Input | Posture | What it optimises for |
|---|---|---|---|---|
| `mobile` | 0 – 767 | touch, one hand, thumb reach | portrait, held | one task at a time, big targets, bottom-anchored actions |
| `tablet` | 768 – 1279 | touch + occasional keyboard/pointer | both orientations, lap or stand | two panes at most, touch targets, desktop-like density in landscape |
| `desktop` | ≥ 1280 | pointer + keyboard | landscape, seated | density, hover, multi-pane, keyboard shortcuts |

- D1. Mobile-first CSS: base styles are mobile; `@media (min-width)` adds tablet and desktop. Never `max-width` overrides that undo desktop rules.
- D2. Breakpoints are tokens — `layout/breakpoint/mobile` = 0, `layout/breakpoint/tablet` = 768, `layout/breakpoint/desktop` = 1280 — emitted into `tokens.css` and mirrored as Storybook viewports. `mobile` is 0 by definition (mobile-first) and exists so the set is complete and a designer never wonders where it went; media queries use `tablet` and `desktop`. Components never write the numbers.
- D3. Between breakpoints, layout is fluid (percentages, `fr`, `minmax`, `clamp`). A design that only works at exactly 375 / 768 / 1280 fails QA.
- D4. Orientation is not a device. Tablet landscape (1024–1279) behaves as tablet; a component that needs the extra width uses a container query, not an orientation query.

---

## 2. Viewport vs container

- D5. **Pages and templates** respond to the **viewport** (media queries) — they decide how many panes, where navigation goes, what stacks.
- D6. **Components** respond to their **container** (`@container` queries) — a Card in a 320 px sidebar on desktop lays out like a Card on mobile. Every component that has responsive behaviour sets `container-type: inline-size` on `:host` and queries its own width.
- D7. Container thresholds reuse the layout tokens as *names* (`--<prefix>-layout-container-sm/md/lg` = 320 / 480 / 720) so a designer can say "at `md` container the card goes horizontal" and the agent maps it without inventing a number.
- D8. A component never asks "what device am I on". `data-device` exists only for Storybook and tests to force `Layout` mode values.

---

## 3. What changes per device — and what doesn't

Through tokens (the `Layout` collection, 05 §9 and F37):

| Changes | How |
|---|---|
| font size and line-height for `display/*`, `heading/*`, `body/lg` | `Layout` mode values (05 F19a) |
| `spacing/stack/*` and `spacing/inset/*` | `Layout` mode values (05 F23) |
| container max-width, columns, gutter | `layout/*` tokens |
| touch target extension | `size/touch/target` applied on tablet/mobile (F28) |

Through component and template behaviour (this document):

| Changes | Examples |
|---|---|
| layout direction and wrapping | form rows stack on mobile; button groups go full-width; card media moves above content |
| what is visible | secondary columns collapse into a details view; icon-only buttons gain labels on desktop |
| where things anchor | dialogs become bottom sheets on mobile; toasts sit at the bottom on mobile, top-right on desktop |
| navigation pattern | sidebar → bottom tab bar / hamburger; tabs → scrollable strip |
| density | desktop may use `compact` tables; mobile never does |

Never changes:

- D9. Color, radius, border, elevation, motion tokens — identical across devices. A different look per device is a design smell, not a responsive rule.
- D10. Component API: the same props produce the device-appropriate result. No `mobile` prop, no `<Button mobile>` variants.
- D11. Content and order of actions. The primary action is the same action everywhere; only its placement changes.
- D12. Accessibility guarantees: name/role/state, keyboard operability and focus order hold on every device (08).

---

## 4. Touch and pointer

- D13. Targets on tablet and mobile: ≥ `size/touch/target` (44) hit area; `size/touch/min` (24) is the WCAG floor and is never the design target. Extend with a transparent `::after` on the inner element when the visual is smaller (05 F28); never grow the visual to meet the target.
- D14. Hover is never the only way to reach something. Anything revealed on hover (row actions, tooltips) is also reachable by focus/tap and, on touch, visible by default or behind an explicit control.
- D15. `@media (hover: hover) and (pointer: fine)` gates hover-only affordances; touch devices get the resting affordance instead.
- D16. Pointer cancellation (08 SC 2.5.2): actions fire on `pointerup`/`click`, never on `pointerdown`.
- D17. Drag interactions have a non-drag alternative (08 SC 2.5.7) and don't fight with scroll on touch (`touch-action` set explicitly).
- D18. Safe areas: full-bleed or edge-anchored surfaces (bottom sheets, tab bars, toasts) pad with `env(safe-area-inset-*)`.
- D19. Thumb reach: on mobile, the primary action of a screen sits in the bottom 40 % of the viewport (sticky footer or bottom sheet), never only in a top bar.

---

## 5. Per-component responsive rules

Defaults the build applies unless the spec block `behavior` says otherwise. Each becomes an AC (07 §4.4).

| Component | mobile | tablet | desktop |
|---|---|---|---|
| Button | `full-width` inside forms and sheets by template rule; `lg` for primary actions | as designed | as designed |
| Input / Select / Textarea | full width; font-size ≥ 16 px (prevents iOS zoom) | full width inside forms, else as designed | as designed |
| Form field / Form | label above control; one column | one column, two for short paired fields | as designed (max 2 columns) |
| Checkbox / Radio / Switch | row height ≥ `size/touch/target`; label is part of the target | same | as designed |
| Tabs | horizontal scrollable strip with fade edges; no wrapping | same, with more visible | as designed |
| Card | media on top, single column | grid 2-up | grid 3–4-up; container-query driven |
| Dialog | bottom sheet, full width, `overlay()` from bottom | centred, max 560 | centred, max per size prop |
| Toast | bottom, full width minus inset, stacked max 2 | bottom-right | top-right, stacked max 3 |
| Tooltip | not shown on touch; content must exist elsewhere (D14) | pointer only | hover/focus |
| Navigation bar | title + one action + menu; secondary nav in a sheet | collapsed labels | full |
| Sidebar | off-canvas drawer | collapsible rail | fixed, 240–280 |
| Data table | card list per row (`role=table` kept via ARIA) or horizontal scroll with sticky first column — spec decides | horizontal scroll, sticky first column | full |
| Pagination | previous / next + page indicator | compact page list | full page list |
| Breadcrumb | parent only (`‹ Parent`) | truncated middle | full |
| App shell (template) | top bar + bottom tab bar + content | rail + content | sidebar + top bar + content |

- D20. A component whose spec has no responsive behaviour still passes AC R-a (tokens resolve per device) and R-b (touch target).

---

## 6. Typography and reading

- D21. Body text for reading is never below 16 px on mobile (05 F21); labels and captions may go to 12.
- D22. Line length: 45–75 characters for prose. Templates set `max-width` on prose containers using `ch` units; on mobile, inset spacing handles it.
- D23. Which styles change per device is defined once, in 05 F19a (display and heading sizes plus `body/lg`; line-height follows; nothing else). This document does not restate the numbers.

---

## 7. Storybook and QA

- D24. Storybook viewports: `mobile` 390×844, `tablet` 834×1194, `desktop` 1440×900 — one per device, named as the device. A `Responsive` story (where behaviour exists) renders the component inside a resizable container to exercise container queries.
- D25. The Overview story is captured at all three viewports in both modes (08 §5). Templates and Lumen pages are captured at the three viewports plus 320 px (reflow, SC 1.4.10) and 200 % zoom.
- D26. Touch simulation: QA runs tablet/mobile stories with `hasTouch: true` and `hover: none` so D14–D15 are actually exercised, not assumed.

---

## 8. Figma

- D27. Lumen screens exist as `<Screen> / <Device> / <Mode>` frames (03 §6) at the Storybook viewport sizes, with the `Layout` mode pinned per frame so type and spacing resolve correctly.
- D28. Components are designed at desktop in the handoff frame; responsive behaviour that changes anatomy (Dialog → sheet, Sidebar → drawer) gets an extra variant property `Device` **only** when the visual structure differs — never for size-only changes, which tokens handle.
- D29. `read-figma-component` fills `spec.responsive` from `Device` variants and from `behavior` lines; missing information for a component listed in §5 raises `responsive-undefined` (06 §3).
