---
"@ds/core": minor
"@ds/react": minor
---

Add `ds-select` / `Select`: a styled native `<select>` in three sizes (`sm`, `md`, `lg`) with the full state matrix (default, hover, focus, filled, disabled, error) bound to the 12 `select/*` component tokens in light and dark. It renders the control only; label, helper text, error message and required marker belong to `ds-field`. Options are the element's own `<option>` and `<optgroup>` children (mirrored into the shadow `<select>`, since a slot does not project into a native select). `disabled` renders `aria-disabled` and keeps keyboard focus but does not open or change (R8); `invalid` renders `aria-invalid`. Form-associated: `name`, `value`, `required`, reset and state restore. The accessible name comes from `aria-label` or the text of the associated `<label for>`. Emits `ds-change` (React: `onDsChange`) with `{ value }` once per committed change. Focus is the F13a double ring on `:focus-visible`; on tablet and mobile `sm` and `md` get a transparent hit-area extender up to `size/touch/target`, written mobile-first. Hover changes the border over `duration/fast`. Third component through the Figma → spec → build → test → QA pipeline.
