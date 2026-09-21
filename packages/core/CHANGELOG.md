# @ds/core

## 0.2.0

### Minor Changes

- f950786: Add `ds-button` / `Button`: five variants (`primary`, `secondary`, `outline`, `ghost`, `danger`) × three sizes (`sm`, `md`, `lg`) × the full state matrix, every colour bound to a `button/*` component token (90 of them) in light and dark. A native `<button>` in the shadow root with `delegatesFocus`; `disabled` renders `aria-disabled` and keeps keyboard focus, `loading` renders `aria-busy` and a `ds-icon` spinner (disabled wins when both are set). `leading-icon` / `trailing-icon` reveal the `leading` / `trailing` slots, `full-width` fills the container, `type` forwards to the button and relays `submit` / `reset` to the nearest form. Emits `ds-click` (React: `onDsClick`) only while neither disabled nor loading. Focus is the F13a double ring on `:focus-visible`; on tablet and mobile a control shorter than `size/touch/target` gets a transparent hit-area extender. Hover and press transitions use `duration/fast` / `duration/instant`; the spinner rotates on `duration/loop` and stops under `prefers-reduced-motion`. Second component through the Figma → spec → build → test → QA pipeline. A button with no leading icon holds the spinner's width while idle (split evenly around the label), so starting `loading` never resizes it.
- f1fff93: Add `ds-icon` / `Icon`: a single Lucide glyph on a 24-grid, in three sizes (`size/icon/sm|md|lg`), decorative by default (`aria-hidden`) or `role="img"` + `aria-label` when a `label` is set. Ships 22 glyphs (`plus`, `minus`, `x`, `check`, `chevron-{down,up,left,right}`, `arrow-{left,right}`, `search`, `info`, `alert-circle`, `alert-triangle`, `check-circle`, `loader`, `eye`, `calendar`, `trash`, `external-link`, `copy`, `more-horizontal`, Lucide, MIT). `name="loader"` spins continuously via native CSS and stops under `prefers-reduced-motion`. First component through the full Figma → spec → build → test → QA pipeline (Phase 4 pilot).
- a00fd3d: Add `ds-select` / `Select`: a styled native `<select>` in three sizes (`sm`, `md`, `lg`) with the full state matrix (default, hover, focus, filled, disabled, error) bound to the 12 `select/*` component tokens in light and dark. It renders the control only; label, helper text, error message and required marker belong to `ds-field`. Options are the element's own `<option>` and `<optgroup>` children (mirrored into the shadow `<select>`, since a slot does not project into a native select). `disabled` renders `aria-disabled` and keeps keyboard focus but does not open or change (R8); `invalid` renders `aria-invalid`. Form-associated: `name`, `value`, `required`, reset and state restore. The accessible name comes from `aria-label` or the text of the associated `<label for>`. Emits `ds-change` (React: `onDsChange`) with `{ value }` once per committed change. Focus is the F13a double ring on `:focus-visible`; on tablet and mobile `sm` and `md` get a transparent hit-area extender up to `size/touch/target`, written mobile-first. Hover changes the border over `duration/fast`. Third component through the Figma → spec → build → test → QA pipeline.

### Patch Changes

- 7a4e19c: Add `button.spec.json`: the Read output for Button (5 variants × 3 sizes × 6 states, 138 token bindings) from the Figma handoff frame. Spec only — the component itself lands with the Build step.
- 4a325df: Add `select.spec.json`: the Read output for Select (3 sizes × 6 states, 44 token bindings, 7 props: the control fills its container, so there is no `full-width`) from the Figma handoff frame. Spec only — the component itself lands with the Build step.
- b0fba9b: Write Button's touch hit-area extender mobile-first (10-multidevice D1): the transparent `::after` is now the base rule and a single `@media (min-width: 1280px)` block removes it, replacing an `@media (max-width: 1279.98px)` block that added it. No change at any integer viewport width (`sm` and `md` still reach 44px below 1280px, `lg` is never extended, nothing is extended from 1280px); it no longer relies on a `max-width` demotion, which also left a sub-pixel gap under the breakpoint.
- 0d0a00e: Fix `ds-button`: a `<ds-icon>` in the `leading` or `trailing` slot now takes the button's foreground colour in every variant and state, light and dark, as the Figma spec binds it. It was rendering in `icon/foreground/default`, dark on the primary fill while the label was light. The spinner already did this.
- 2979995: Add `@ds/docs-kit`: framework-neutral Lit custom elements for Storybook MDX doc-page chrome, shared with the Foundations pages so component docs and Foundations match. One primitive so far — `ds-doc-hero` (eyebrow, heading, lead, meta chips) — the rest of the set follows once this seam is proven.

  Icon's docs page now opens with `<ds-doc-hero>` instead of a plain heading and paragraph, and no longer duplicates its changelog entry from `CHANGELOG.md` — the Changelog section is a pointer to it now, not a second copy that can drift. A `ds-doc-changelog` that reads `CHANGELOG.md` directly and renders it, so the pointer becomes unnecessary, is deferred until the primitive set has more than `ds-doc-hero`.

  Also files Icon under `Atoms/Icon` in Storybook, not `Components/Icon` — its own spec (`layer: "atom"`) and 03 §3 already called for the atomic-layer bucket; it was never filed there.

- Updated dependencies [3d7ec36]
- Updated dependencies [479827e]
- Updated dependencies [2979995]
- Updated dependencies [0e1c5f7]
- Updated dependencies [d12d313]
- Updated dependencies [1d7039e]
- Updated dependencies [3e84540]
- Updated dependencies [a5a4e5f]
- Updated dependencies [c3a9ca3]
- Updated dependencies [52b3604]
- Updated dependencies [4ceeb7a]
- Updated dependencies [932fc57]
- Updated dependencies [ce693d7]
- Updated dependencies [18eca46]
- Updated dependencies [e8c80f8]
- Updated dependencies [b4f8edf]
  - @ds/tokens@0.2.0
  - @ds/docs-kit@0.2.0
