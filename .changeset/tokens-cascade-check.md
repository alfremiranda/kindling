---
"@kindling-ds/tokens": patch
---

The device-cascade check now forbids a `max-width` media query, not the text `max-width`: a token may be named after a width cap (`tooltip/max-width`, which produces `--ds-tooltip-max-width`).
