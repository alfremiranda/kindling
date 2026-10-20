---
"@ds/core": patch
---

`ds-field`'s `required` now enforces: it sets `required` and `aria-required` on the control, and `ds-select` reports value-missing through ElementInternals (an empty required select blocks its form and takes focus on a failed submit) but shows its error only once it has been left or a submit has failed, so it is never reported invalid on page load. The native select carries `aria-required` and no longer the native `required` attribute. The field no longer generates an `id` for its control, and its spec, docs page (*Announcing errors*) and acceptance criteria follow the designer's rulings; the field announces nothing itself, the form does.
