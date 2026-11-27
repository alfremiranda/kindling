---
"@kindling-ds/core": patch
---

`ds-input` and `ds-textarea` behave like a native control in two small ways. `focus()` and a click on a `ds-field` label keep the caret where it was instead of selecting all the text (the host forwards `focus()` to the native control). The `maxlength` and `minlength` attributes are read the way the browser reads a non-negative integer: leading digits count and the rest is ignored (`"5abc"` is 5, `"3.7"` is 3), no digits or a minus sign is no limit, and a limit set from code is cut to a whole number.
