---
"@kindling-ds/core": patch
---

`ds-field` with `counter`: over the limit the error line ("Shorten by n characters", or the form's own message) is shown even when `show-message` is off, with the alert-circle icon and in the control's description. `show-message="false"` hides helper text, never an error (SC 1.4.1); back under the limit the row goes away again. The Field and Input specs are re-read at specVersion 0.3.0.
