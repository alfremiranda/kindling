# @ds/react

## 0.5.1

### Patch Changes

- Updated dependencies [4528e6c]
- Updated dependencies [ac9a3ea]
- Updated dependencies [5adefb6]
- Updated dependencies [b696ee5]
- Updated dependencies [0a42e5c]
  - @kindling-ds/core@0.5.1

## 0.5.0

### Minor Changes

- 77b983b: Accordion: `ds-accordion` and `ds-accordion-item` and the React `Accordion` and `AccordionItem`. Two looks (divided, contained) in two sizes; the WAI-ARIA accordion pattern (a button in a heading, `aria-expanded`, a named region, Down, Up, Home and End between headers), `multiple`, `disabled`, `heading-level` and `ds-toggle`; the panel opens and closes with the expand and collapse recipe (height and fade over `duration/base`, a turning chevron) and is instant under reduced motion. Tokens: nine `accordion/*` component tokens.
- 2a1ef1d: New `ds-alert` (React `Alert`): an inline message in five tones (neutral, info, success, warning, danger) with a `title` slot, a message, one or two small Buttons in an `actions` slot and an optional dismiss button. `live` (`none`, `polite`, `assertive`) sets role status or alert for an alert inserted after load. `ds-dismiss` is cancellable; otherwise the alert removes itself and focus moves to the next focusable element. An alert never takes focus and never dismisses itself.

  The React `Alert` is controlled: it always cancels `ds-dismiss`, calls `onDsDismiss` and leaves when your state unmounts it (and warns in development when `dismissible` has no handler); plain HTML and `@kindling-ds/core` are unchanged. `dismiss-label` (default `Dismiss`) names the close button for the page's language. The icon sits in a box one line tall of the first line, centred. `@kindling-ds/react` gets its first tests.

- a8c19af: Avatar: `ds-avatar` and `ds-avatar-group` and the React `Avatar` and `AvatarGroup`. A picture, the initials or the user icon (derived: the image once it has loaded, else the initials, else the icon) in four sizes and two shapes, with a status dot that is also in its accessible name; `decorative` hides it when the name is next to it. The group overlaps avatars with a ring, folds the ones past `max` into a "+N" tile and is a list.
- 95f01de: New `ds-badge` (React `Badge`): a short status label, 24 px tall, in five tones (neutral, info, success, warning, danger) and two emphases (subtle: a tinted fill with a hairline border; solid: a strong fill with none), with an optional leading icon (the tone's default glyph, or one slotted `ds-icon`). Plain inline text: not interactive, not focusable, no role and no events; the label stays on one line; in forced colours it keeps a border.
- 7e02d5b: Card: `ds-card` and the React `Card`. A grouping surface with optional 16:9 media, a title, a description, a body and one or two footer actions, outlined or elevated. Not interactive by itself; a clickable card is one link in the title stretched over it (two lines of documented CSS), with the footer above it and a focus ring around the card. An `article` named by its title, with no role inside a list item.
- fcf48e6: New `ds-checkbox` (React `Checkbox`): a native checkbox visually hidden under a drawn box inside a label whose whole row is the hit area, in sizes `sm` and `md`, with checked, mixed (`indeterminate`), disabled and error states, a label (attribute or slot), a description and `hide-label`. It is form-associated (`name`, `value`, `required`, reset), fires `ds-change` with `{ checked, indeterminate, value }`, and its accessible name is the label alone. `ds-field` gains group mode (`group`, found by itself for several controls or a radio set): a fieldset with the label as its legend, the options stacked, one message described on the fieldset, `required` meaning at least one is checked, and `invalid` marking every option. Setting `for` keeps a field single.
- 2ff3820: Add an optional `preview` to Combobox and Listbox Option: a decorative 36 by 12 area before the text, filled from `slot="preview"` on each option and mirrored into the trigger. It is reserved even with no selection, hidden from assistive technology, and off by default. Adds the `size/12` and `size/36` primitives and `combobox/preview/{width,height}` and `listbox/option/preview/{width,height}`.
- dba8bb1: Add Combobox (`ds-combobox`, React `Combobox`), Listbox (`ds-listbox`, `ds-listbox-group`, React `Listbox`, `ListboxGroup`) and Listbox Option (`ds-listbox-option`, React `ListboxOption`): the select-only combobox (APG) with DOM focus on the combobox and `aria-activedescendant`, type-ahead, a script-managed popup with close reasons, CSS anchor positioning with a script fallback, two sizes, and `ds-change`, `ds-open`, `ds-close` and `ds-activate` events. Adds the 17 `listbox/*` component tokens.
- 120d92b: Dialog: `ds-dialog` and the React `Dialog`. A native modal dialog in three widths (400, 560, 720) and two intents (default, destructive), with a fixed header and footer around a scrolling body, `ds-close` (cancellable; reason and return value), focus moved in and returned, and the page behind inert. While open it is the topmost toast host: `toast()` shows above the dialog and the live toasts move to the next host when it closes (`registerToastHost`, `unregisterToastHost`, `activeToastHost` are exported). The React `Dialog` is controlled like Alert and Toast.
- 1b36a8f: Divider: `ds-divider` and the React `Divider`. A thin rule that separates groups, horizontal or vertical: a native `hr` (separator), decorative, never focusable, with `aria-orientation="vertical"` on the vertical one and a system colour in forced colours. Tokens: `divider/color` and `divider/thickness`, plus the nineteen `menu/*` component tokens for the coming Menu.
- b174569: Link: `ds-link` and the React `Link`. A native anchor with delegated focus: inline (inherits the font, always underlined) or standalone (the label text style, underlined on hover and focus, at least 24 px tall), an `external` variant that opens a new tab and says so in its name (`external-label` translates the words), and `download`. With no `href` it is text.
- 736368a: Add Menu (`ds-menu`, `ds-menu-group`, React `Menu`, `MenuGroup`) and Menu Item (`ds-menu-item`, React `MenuItem`): a popover list opened from a trigger (APG Menu Button) with roving focus, typeahead, wrap, Home and End, Escape and Tab returning focus to the trigger, CSS anchor positioning with a script fallback, action, danger, checkbox and radio rows in two sizes, and `ds-open`, `ds-close` and `ds-activate` events.
- e1a0334: New `ds-radio` (React `Radio`): one option of a set, a native radio visually hidden under a drawn circle inside a label whose whole row is the hit area, in sizes `sm` and `md`, with checked, disabled and error states, a label (attribute or slot) and a description. It is form-associated, fires `ds-change` with `{ value }`, and is named by its label alone. Radios that share a `name`, a root and a form group themselves: one is checked at a time, the set is one tab stop, the arrow keys move and select with wrap-around and skip disabled radios (mirrored in right-to-left), and a checked radio cannot be unchecked by clicking it. `ds-field` with `group` (or a radio set) now treats `required` on a radio set as "one selected", with the browser's own text.
- 2a31613: Cowork's rulings of 2026-11-10. Tabs: all three styles scroll inside their own row with the selected tab in view, disabled tabs are focusable and reached by the arrow keys but never selected (R8), `ds-change` is cancellable, tabs get a 44 px touch extender below 1280 px, and the React `Tabs` is controlled like Alert, Toast and Dialog (`value` and `onDsChange`; it always cancels the event). Avatar: initials scale with the box, not with text zoom. Link: `external-label` defaults to "opens in a new tab"; the colour follows the token sync. Dialog: below 600 px its toaster sits at the top of the viewport. Card: a clickable card shows a hover state (Outlined border `card/border/hover`, Elevated `elevation/3`). Toast: the narrow layout starts below 320 px.
- e635f43: New `ds-switch` (React `Switch`): a setting that applies at once. A native checkbox with `role="switch"` is visually hidden under a drawn track and thumb inside a label whose whole row is the hit area, in sizes `sm` and `md`, off and on, hover, focus and disabled, with a label at the end of the row or at the start (`label-position="start"`: a settings row with the switch at the far end), a description and `hide-label`. It is form-associated, fires `ds-change` with `{ checked }`, is named by its label alone, and Space and Enter both toggle it (Enter never submits a form from the switch). The thumb slides over `duration/fast` and is mirrored in right-to-left; forced colours keep off, on and disabled apart.
- 734b150: Tabs: `ds-tabs`, `ds-tab` and `ds-tab-panel` and the React `Tabs`, `Tab` and `TabPanel`. Three looks (line, pill, segmented) in two sizes; the WAI-ARIA tabs pattern with a roving tabindex, arrow, Home and End keys (mirrored in right-to-left), automatic or manual activation and `ds-change`; a sliding indicator for Line; Line and Pill scroll sideways with the selected tab scrolled into view, Segmented does not (`full-width` shares its width equally).
- c28751c: New `ds-toast`, `ds-toaster` and a `toast()` helper (React `Toast`, `Toaster`, `toast`): a brief message in five tones (the tone colours the icon only) with a `title` slot, a message, one small ghost Button in an `action` slot and a close button. A toast leaves after `duration` (5 s, 8 s with an action, 0 stays until dismissed); its clock waits under the pointer, under focus and in a hidden tab; `ds-dismiss` (cancellable) reports why (`timeout`, `close`, `escape` or `action`). The toaster is a polite live region named Notifications, bottom-end from 768 px and bottom-centre below, the newest three on top, older ones held back. A toast never takes focus; Escape dismisses it and gives focus back to where it was. The React `Toast` is controlled, like `Alert`: it always cancels `ds-dismiss`, calls `onDsDismiss` and leaves when your state unmounts it; `toast()` toasts manage themselves.
- 53e9512: Tooltip: `ds-tooltip` and the React `Tooltip`. A short plain-text hint for a trigger (`for` is the trigger's id): hover opens it after 500 ms (at once if another tooltip closed less than 300 ms ago), keyboard focus opens it at once, a 100 ms grace lets the pointer reach it, Escape dismisses it and keeps focus on the trigger, one is open at a time. It is `role="tooltip"` in the top layer (`popover="manual"`), placed with CSS anchor positioning where the browser has it (a script elsewhere): `placement` top, bottom, start or end flips and shifts to stay in the viewport, with an `arrow`. `purpose="label"` names an icon-only trigger; `open` shows it from code.

  The trigger points at it in three tiers: `aria-describedby` on a native trigger, `ariaDescribedByElements` (or `ariaLabelledByElements`) on a `ds-*` trigger, and `aria-description` where the browser has no element reflection. To make the second tier work, every `ds-*` control (Button, Link, Input, Textarea, Select, Checkbox, Radio, Switch) now has `ariaDescribedByElements` and `ariaLabelledByElements` and forwards them to its native element, next to the description or label it already gives itself (the shared `AriaRefs` mixin; AGENTS.md R7a).

### Patch Changes

- c8f210f: Listbox and Menu: the popup border is lighter (`listbox/border` and `menu/border` are now `color/border/subtle`), as on cards, dialogs and toasts. The Combobox list shows it too.
- ffc4e62: The packages are ready for npm: each has a README, a licence and links to the source, and leaves out tests and stories. Core no longer depends on docs-kit.
- 4694d1f: Tabs: a panel is a tab stop only when nothing in it can really take focus (and follows content changes); panels no tab claims lose their wiring and a re-valued selected tab keeps the selection; development warnings for nameless tabs, an unnamed tablist and a React `Tabs` with no `value`; the indicator follows a `dir` change; with every tab disabled the first tab is the tab stop; the reveal rounds outwards in right-to-left.
- Updated dependencies [77b983b]
- Updated dependencies [2a1ef1d]
- Updated dependencies [5a7f3b9]
- Updated dependencies [f08536c]
- Updated dependencies [027db23]
- Updated dependencies [b2440d8]
- Updated dependencies [884b972]
- Updated dependencies [94c0fb6]
- Updated dependencies [a8c19af]
- Updated dependencies [0a70f5a]
- Updated dependencies [95f01de]
- Updated dependencies [7e02d5b]
- Updated dependencies [fcf48e6]
- Updated dependencies [5d1edac]
- Updated dependencies [2ff3820]
- Updated dependencies [dba8bb1]
- Updated dependencies [120d92b]
- Updated dependencies [1b36a8f]
- Updated dependencies [323a380]
- Updated dependencies [e23b8b4]
- Updated dependencies [d924b5c]
- Updated dependencies [667c037]
- Updated dependencies [b174569]
- Updated dependencies [c8f210f]
- Updated dependencies [222fa5c]
- Updated dependencies [927a33c]
- Updated dependencies [736368a]
- Updated dependencies [ffc4e62]
- Updated dependencies [f587239]
- Updated dependencies [e1a0334]
- Updated dependencies [9042149]
- Updated dependencies [7b37fae]
- Updated dependencies [2a31613]
- Updated dependencies [08b9568]
- Updated dependencies [1ecbdd7]
- Updated dependencies [e635f43]
- Updated dependencies [6f72d60]
- Updated dependencies [4694d1f]
- Updated dependencies [734b150]
- Updated dependencies [2627590]
- Updated dependencies [f983f8c]
- Updated dependencies [4694d1f]
- Updated dependencies [b9c0444]
- Updated dependencies [c28751c]
- Updated dependencies [53e9512]
- Updated dependencies [65a1579]
- Updated dependencies [e48d95e]
  - @kindling-ds/core@0.5.0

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
