---
"@ds/tokens": patch
---

`button/foreground/{primary,secondary}/disabled` change from `{color.foreground.inverse}` to `{color.foreground.disabled}`, matching Figma's live Component collection and the binding `ghost`/`outline` already used — the repo had held `inverse` unchanged since the original scaffold commit, which made it the stale side. Also: `color/foreground/subtle` (light) and `color/foreground/disabled` (dark) are unchanged in value but now genuinely sourced from Figma rather than surviving as a local hand-edit, now that both raw-value exceptions have been pushed to the design file and round-tripped through `sync-figma-tokens`. `easing/linear`'s description picked up a two-word wording change from Figma along the way.
