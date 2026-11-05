# @ds/core

## 0.4.0

### Minor Changes

- 70d106f: New `ds-textarea` (React `Textarea`): a styled native multi-line input, three sizes, height from `rows`, a vertical resize grip, `maxlength` / `minlength`, the full state matrix. `ds-field` gains `counter`: `n / max` at the end of the message row, an error line past the limit ("Shorten by n characters"), and a polite announcement at thresholds. `ds-input` gains `maxlength`, `minlength`, `pattern`, `inputmode`, and `min`, `max`, `step` for `type="number"`. Typing past `maxlength` is allowed everywhere; the form validity is `tooLong`.

### Patch Changes

- 8941012: `ds-input` transitions its border over `duration/fast` with `easing/standard` on hover, 0 ms under `prefers-reduced-motion`, as `ds-select` and `ds-button` do. Field's Overview captions share the row's bottom edge (story only).
- Updated dependencies [8bc25da]
- Updated dependencies [afb576c]
  - @ds/tokens@0.4.0
  - @ds/docs-kit@0.2.2

## 0.3.0

### Minor Changes

- e78132c: Add `ds-field` / `Field`: the wrapper that turns a bare control into a labelled form field, with a label, an optional required marker, one slotted control and one message line, in three sizes (`sm`, `md`, `lg`) and two states (default, error). It paints no box of its own; the control keeps its background, border, padding, focus ring and target size. `label` is the visible label and the control's accessible name; `message` is the helper text, or the error while `invalid`, in a single node, with an alert-circle icon beside it so colour is never the only channel; `show-message="false"` (React: `showMessage={false}`) removes the row and reserves no space; `required` shows an asterisk and marks the control `aria-required`. The label keeps its colour when the control is disabled. The field wires the control from one place through the control's public API (`size`, `invalid`, `aria-required`, `aria-label`, `aria-description`) and puts back what it set when the control leaves, because a `<label for>` or `aria-describedby` cannot cross the shadow boundary between the field's label and message and a slotted control. Colours come from the five `field/*` component tokens. Fourth component through the Figma → spec → build → test → QA pipeline.
- 999d30b: New `ds-input` (React `Input`): a styled native text input in three sizes with `type`, `name`, `autocomplete`, `placeholder`, `value`, `required`, `disabled`, `readonly` and `invalid`, a decorative `leading` slot, and a clear button that shows while there is a value. It fires `ds-input`, `ds-change` and `ds-clear`, is form-associated (Enter submits the form the way a native input does, through the default button and after `ds-change`; a required empty value and a mistyped email block it; the browser's number spin buttons are hidden) and `ds-field` wires it like `ds-select`. Tokens: `color/border/emphasis` (semantic), 15 `input/*`, `select/border/filled`, 17 `textarea/*` and 2 `field/counter/*` (not used by any component yet), and `select/border/hover` and `select/border/disabled` now alias `color/foreground/default` and `color/foreground/disabled`. `ds-select` follows: the border is `select/border/filled` once a value is chosen, and the value text is `typography/body/sm` at sm and `typography/body/md` at md and lg.
- f35db72: `ds-select` mirrors `aria-description` and `aria-required` from the host onto its native `<select>`, as it already did `aria-label`, so `ds-field` can describe and mark the control it wraps. `aria-required` does not take part in form validation, unlike the `required` property.

### Patch Changes

- 48117db: Inside a `ds-field` the browser's own validation popup never shows: the field prevents its control's `invalid` event and focuses the first invalid control itself. After a failed submit the field goes into Error by itself, with the form's `invalid` and `message` if the form sets them (the form's copy wins and the control's own text is never shown first) and otherwise with the control's localized `validationMessage`, with the icon, border and `aria-invalid`; choosing a value clears an error the field raised itself. `ds-select` exposes `form`, `validity`, `validationMessage`, `willValidate`, `checkValidity()` and `reportValidity()`, and warns once in the console when its host carries `aria-label` or `aria-labelledby`, which the browser exposes as a second named node (a `<label for>` does the same). Every Select story now names its control through the `ariaLabel` property. New _Form Submit Fallback_ story.
- 8d77033: The Field _Overview_ story names each state under its cell (default, required, error, without message, disabled control) and lays the five states of each size in one responsive row instead of leaving the fifth alone on a second line at 1440. Stories only; the component, its tests and its tokens are unchanged.
- 986abe1: Inside a `ds-field` the control no longer shows an error of its own: the field sets `in-field` on it and `ds-select` then shows `aria-invalid` and the error border only when `invalid` is set, which the form does after a failed submit together with the message, so the border, the icon and the message always appear together (a standalone select keeps its own behaviour). The field now sets the control's name, description and required state through its properties and not as attributes on its host, and `ds-select` reports its host as not invalid through `ElementInternals.ariaInvalid`, so Chrome with VoiceOver no longer announces a second node, a "group" repeating the name and description and saying "invalid data" on load. New _Form Submit_ story with a real form.
- 427fb71: `ds-field`'s `required` now enforces: it sets `required` and `aria-required` on the control, and `ds-select` reports value-missing through ElementInternals (an empty required select blocks its form and takes focus on a failed submit) but shows its error only once it has been left or a submit has failed, so it is never reported invalid on page load. The native select carries `aria-required` and no longer the native `required` attribute. The field no longer generates an `id` for its control, and its spec, docs page (_Announcing errors_) and acceptance criteria follow the designer's rulings; the field announces nothing itself, the form does.
- Updated dependencies [999d30b]
- Updated dependencies [02d767c]
- Updated dependencies [99cebcd]
  - @ds/tokens@0.3.0
  - @ds/docs-kit@0.2.1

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
