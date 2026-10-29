# @ds/react

## 0.4.0

### Minor Changes

- 70d106f: New `ds-textarea` (React `Textarea`): a styled native multi-line input, three sizes, height from `rows`, a vertical resize grip, `maxlength` / `minlength`, the full state matrix. `ds-field` gains `counter`: `n / max` at the end of the message row, an error line past the limit ("Shorten by n characters"), and a polite announcement at thresholds. `ds-input` gains `maxlength`, `minlength`, `pattern`, `inputmode`, and `min`, `max`, `step` for `type="number"`. Typing past `maxlength` is allowed everywhere; the form validity is `tooLong`.

### Patch Changes

- Updated dependencies [8941012]
- Updated dependencies [70d106f]
  - @ds/core@0.4.0

## 0.3.0

### Minor Changes

- e78132c: Add `ds-field` / `Field`: the wrapper that turns a bare control into a labelled form field, with a label, an optional required marker, one slotted control and one message line, in three sizes (`sm`, `md`, `lg`) and two states (default, error). It paints no box of its own; the control keeps its background, border, padding, focus ring and target size. `label` is the visible label and the control's accessible name; `message` is the helper text, or the error while `invalid`, in a single node, with an alert-circle icon beside it so colour is never the only channel; `show-message="false"` (React: `showMessage={false}`) removes the row and reserves no space; `required` shows an asterisk and marks the control `aria-required`. The label keeps its colour when the control is disabled. The field wires the control from one place through the control's public API (`size`, `invalid`, `aria-required`, `aria-label`, `aria-description`) and puts back what it set when the control leaves, because a `<label for>` or `aria-describedby` cannot cross the shadow boundary between the field's label and message and a slotted control. Colours come from the five `field/*` component tokens. Fourth component through the Figma → spec → build → test → QA pipeline.
- 999d30b: New `ds-input` (React `Input`): a styled native text input in three sizes with `type`, `name`, `autocomplete`, `placeholder`, `value`, `required`, `disabled`, `readonly` and `invalid`, a decorative `leading` slot, and a clear button that shows while there is a value. It fires `ds-input`, `ds-change` and `ds-clear`, is form-associated (Enter submits the form the way a native input does, through the default button and after `ds-change`; a required empty value and a mistyped email block it; the browser's number spin buttons are hidden) and `ds-field` wires it like `ds-select`. Tokens: `color/border/emphasis` (semantic), 15 `input/*`, `select/border/filled`, 17 `textarea/*` and 2 `field/counter/*` (not used by any component yet), and `select/border/hover` and `select/border/disabled` now alias `color/foreground/default` and `color/foreground/disabled`. `ds-select` follows: the border is `select/border/filled` once a value is chosen, and the value text is `typography/body/sm` at sm and `typography/body/md` at md and lg.

### Patch Changes

- Updated dependencies [e78132c]
- Updated dependencies [48117db]
- Updated dependencies [8d77033]
- Updated dependencies [986abe1]
- Updated dependencies [427fb71]
- Updated dependencies [999d30b]
- Updated dependencies [f35db72]
  - @ds/core@0.3.0

## 0.2.0

### Minor Changes

- f950786: Add `ds-button` / `Button`: five variants (`primary`, `secondary`, `outline`, `ghost`, `danger`) × three sizes (`sm`, `md`, `lg`) × the full state matrix, every colour bound to a `button/*` component token (90 of them) in light and dark. A native `<button>` in the shadow root with `delegatesFocus`; `disabled` renders `aria-disabled` and keeps keyboard focus, `loading` renders `aria-busy` and a `ds-icon` spinner (disabled wins when both are set). `leading-icon` / `trailing-icon` reveal the `leading` / `trailing` slots, `full-width` fills the container, `type` forwards to the button and relays `submit` / `reset` to the nearest form. Emits `ds-click` (React: `onDsClick`) only while neither disabled nor loading. Focus is the F13a double ring on `:focus-visible`; on tablet and mobile a control shorter than `size/touch/target` gets a transparent hit-area extender. Hover and press transitions use `duration/fast` / `duration/instant`; the spinner rotates on `duration/loop` and stops under `prefers-reduced-motion`. Second component through the Figma → spec → build → test → QA pipeline. A button with no leading icon holds the spinner's width while idle (split evenly around the label), so starting `loading` never resizes it.
- f1fff93: Add `ds-icon` / `Icon`: a single Lucide glyph on a 24-grid, in three sizes (`size/icon/sm|md|lg`), decorative by default (`aria-hidden`) or `role="img"` + `aria-label` when a `label` is set. Ships 22 glyphs (`plus`, `minus`, `x`, `check`, `chevron-{down,up,left,right}`, `arrow-{left,right}`, `search`, `info`, `alert-circle`, `alert-triangle`, `check-circle`, `loader`, `eye`, `calendar`, `trash`, `external-link`, `copy`, `more-horizontal`, Lucide, MIT). `name="loader"` spins continuously via native CSS and stops under `prefers-reduced-motion`. First component through the full Figma → spec → build → test → QA pipeline (Phase 4 pilot).
- a00fd3d: Add `ds-select` / `Select`: a styled native `<select>` in three sizes (`sm`, `md`, `lg`) with the full state matrix (default, hover, focus, filled, disabled, error) bound to the 12 `select/*` component tokens in light and dark. It renders the control only; label, helper text, error message and required marker belong to `ds-field`. Options are the element's own `<option>` and `<optgroup>` children (mirrored into the shadow `<select>`, since a slot does not project into a native select). `disabled` renders `aria-disabled` and keeps keyboard focus but does not open or change (R8); `invalid` renders `aria-invalid`. Form-associated: `name`, `value`, `required`, reset and state restore. The accessible name comes from `aria-label` or the text of the associated `<label for>`. Emits `ds-change` (React: `onDsChange`) with `{ value }` once per committed change. Focus is the F13a double ring on `:focus-visible`; on tablet and mobile `sm` and `md` get a transparent hit-area extender up to `size/touch/target`, written mobile-first. Hover changes the border over `duration/fast`. Third component through the Figma → spec → build → test → QA pipeline.

### Patch Changes

- Updated dependencies [f950786]
- Updated dependencies [7a4e19c]
- Updated dependencies [f1fff93]
- Updated dependencies [a00fd3d]
- Updated dependencies [4a325df]
- Updated dependencies [b0fba9b]
- Updated dependencies [0d0a00e]
- Updated dependencies [2979995]
  - @ds/core@0.2.0
