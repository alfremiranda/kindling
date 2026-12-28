---
"@kindling-ds/theme": minor
---

`parseThemeCode` now also reads the short flat theme code that Kindling Studio's Copy button writes (`accent`, `neutral`, `corners`, `shadows`, `scale`, `fonts`, optional `status`), not only the full form with `config`. New `toShortCode(config)` writes it. Studio and the Kindling Theme Figma plugin now accept each other's codes.
