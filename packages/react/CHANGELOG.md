# @ds/react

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
