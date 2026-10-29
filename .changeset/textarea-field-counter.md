---
"@ds/core": minor
"@ds/react": minor
---

New `ds-textarea` (React `Textarea`): a styled native multi-line input, three sizes, height from `rows`, a vertical resize grip, `maxlength` / `minlength`, the full state matrix. `ds-field` gains `counter`: `n / max` at the end of the message row, an error line past the limit ("Shorten by n characters"), and a polite announcement at thresholds. `ds-input` gains `maxlength`, `minlength`, `pattern`, `inputmode`, and `min`, `max`, `step` for `type="number"`. Typing past `maxlength` is allowed everywhere; the form validity is `tooLong`.
