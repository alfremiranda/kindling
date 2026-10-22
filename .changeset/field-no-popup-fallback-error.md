---
"@ds/core": patch
---

Inside a `ds-field` the browser's own validation popup never shows: the field prevents its control's `invalid` event and focuses the first invalid control itself. After a failed submit the field goes into Error by itself, with the form's `invalid` and `message` if the form sets them (the form's copy wins and the control's own text is never shown first) and otherwise with the control's localized `validationMessage`, with the icon, border and `aria-invalid`; choosing a value clears an error the field raised itself. `ds-select` exposes `form`, `validity`, `validationMessage`, `willValidate`, `checkValidity()` and `reportValidity()`, and warns once in the console when its host carries `aria-label` or `aria-labelledby`, which the browser exposes as a second named node (a `<label for>` does the same). Every Select story now names its control through the `ariaLabel` property. New *Form Submit Fallback* story.
