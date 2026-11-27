---
"@kindling-ds/core": minor
"@kindling-ds/react": minor
---

New `ds-checkbox` (React `Checkbox`): a native checkbox visually hidden under a drawn box inside a label whose whole row is the hit area, in sizes `sm` and `md`, with checked, mixed (`indeterminate`), disabled and error states, a label (attribute or slot), a description and `hide-label`. It is form-associated (`name`, `value`, `required`, reset), fires `ds-change` with `{ checked, indeterminate, value }`, and its accessible name is the label alone. `ds-field` gains group mode (`group`, found by itself for several controls or a radio set): a fieldset with the label as its legend, the options stacked, one message described on the fieldset, `required` meaning at least one is checked, and `invalid` marking every option. Setting `for` keeps a field single.
