---
"@kindling-ds/core": minor
"@kindling-ds/react": minor
---

New `ds-radio` (React `Radio`): one option of a set, a native radio visually hidden under a drawn circle inside a label whose whole row is the hit area, in sizes `sm` and `md`, with checked, disabled and error states, a label (attribute or slot) and a description. It is form-associated, fires `ds-change` with `{ value }`, and is named by its label alone. Radios that share a `name`, a root and a form group themselves: one is checked at a time, the set is one tab stop, the arrow keys move and select with wrap-around and skip disabled radios (mirrored in right-to-left), and a checked radio cannot be unchecked by clicking it. `ds-field` with `group` (or a radio set) now treats `required` on a radio set as "one selected", with the browser's own text.
