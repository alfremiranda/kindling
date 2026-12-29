---
"@kindling-ds/motion": patch
---

Presets no longer collapse to a blink when the CSS has been minified. A minified build writes `460ms` as `.46s`, and the presets read that as 0.46 ms; they now read the unit. Also exports `toMs()`.
