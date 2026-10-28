---
"@ds/tokens": minor
---

Synced from Figma: 52 new component tokens (16 `checkbox/*`, 18 `radio/*`, 18 `switch/*`), the semantic `radius/indicator` and the primitive `size/10`. Every field and selection hover now aliases `color/foreground/strong` (`input`, `select`, `textarea`, `checkbox` and `radio` `border/hover`, `switch/track/off-hover`) and `color/border/emphasis` in dark is gray/300, so a hovered filled control reads against a filled one (1.99:1 light, 1.54:1 dark; it was 1.37 and 1.13). `tokens:validate` now accepts a component token that aliases a primitive when its Figma description starts with "primitive-justified:" and gives a reason, which is the designer's confirmation kickoff 05 F2 asks for; without one it still fails.
