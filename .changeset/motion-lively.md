---
"@kindling-ds/motion": minor
---

Lively scheme. `enter`, `exit` and `emphasis` read the nearest `data-motion-scheme` ancestor of the element they animate: under `lively` they travel further, add a pop of scale and use the longer durations and overshooting curves from the Lively tokens (emphasis swells to 1.28 and tilts). Reduced motion always wins, inside a scheme too (fade only, no move, no overshoot). New `scheme()` helper; `recipe()` takes a `scope`. Steady is unchanged.
