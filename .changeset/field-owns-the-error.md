---
"@ds/core": patch
---

Inside a `ds-field` the control no longer shows an error of its own: the field sets `in-field` on it and `ds-select` then shows `aria-invalid` and the error border only when `invalid` is set, which the form does after a failed submit together with the message, so the border, the icon and the message always appear together (a standalone select keeps its own behaviour). The field now sets the control's name, description and required state through its properties and not as attributes on its host, and `ds-select` reports its host as not invalid through `ElementInternals.ariaInvalid`, so Chrome with VoiceOver no longer announces a second node, a "group" repeating the name and description and saying "invalid data" on load. New *Form Submit* story with a real form.
