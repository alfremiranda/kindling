---
"@ds/core": patch
---

Fix `ds-button`: a `<ds-icon>` in the `leading` or `trailing` slot now takes the button's foreground colour in every variant and state, light and dark, as the Figma spec binds it. It was rendering in `icon/foreground/default`, dark on the primary fill while the label was light. The spinner already did this.
