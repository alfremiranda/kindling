---
"@kindling-ds/tokens": minor
---

Token sync of 2026-11-10 (Cowork's Batch D rulings). `link/foreground/default` is now `color/action/primary/hover` and `link/foreground/hover` is `color/action/primary/active`, so link text reads at 5.45:1 or more on the page and on every raised, subtle, muted and status surface in light and dark (Primary Button untouched). New `card/border/hover` (`color/border/strong`) for the hover of a clickable Outlined card. The converter now turns a variable that is also the prefix of another (`card/border` and `card/border/hover`) into a hyphenated sibling (`card.border-hover`), which compiles to the same CSS name.
