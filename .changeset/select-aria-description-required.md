---
"@ds/core": minor
---

`ds-select` mirrors `aria-description` and `aria-required` from the host onto its native `<select>`, as it already did `aria-label`, so `ds-field` can describe and mark the control it wraps. `aria-required` does not take part in form validation, unlike the `required` property.
