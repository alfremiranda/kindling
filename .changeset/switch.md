---
"@kindling-ds/core": minor
"@kindling-ds/react": minor
---

New `ds-switch` (React `Switch`): a setting that applies at once. A native checkbox with `role="switch"` is visually hidden under a drawn track and thumb inside a label whose whole row is the hit area, in sizes `sm` and `md`, off and on, hover, focus and disabled, with a label at the end of the row or at the start (`label-position="start"`: a settings row with the switch at the far end), a description and `hide-label`. It is form-associated, fires `ds-change` with `{ checked }`, is named by its label alone, and Space and Enter both toggle it (Enter never submits a form from the switch). The thumb slides over `duration/fast` and is mirrored in right-to-left; forced colours keep off, on and disabled apart.
