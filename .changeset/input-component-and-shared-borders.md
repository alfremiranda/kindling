---
"@ds/tokens": minor
"@ds/core": minor
"@ds/react": minor
---

New `ds-input` (React `Input`): a styled native text input in three sizes with `type`, `name`, `autocomplete`, `placeholder`, `value`, `required`, `disabled`, `readonly` and `invalid`, a decorative `leading` slot, and a clear button that shows while there is a value. It fires `ds-input`, `ds-change` and `ds-clear`, is form-associated (Enter submits the form the way a native input does, through the default button and after `ds-change`; a required empty value and a mistyped email block it; the browser's number spin buttons are hidden) and `ds-field` wires it like `ds-select`. Tokens: `color/border/emphasis` (semantic), 15 `input/*`, `select/border/filled`, 17 `textarea/*` and 2 `field/counter/*` (not used by any component yet), and `select/border/hover` and `select/border/disabled` now alias `color/foreground/default` and `color/foreground/disabled`. `ds-select` follows: the border is `select/border/filled` once a value is chosen, and the value text is `typography/body/sm` at sm and `typography/body/md` at md and lg.
