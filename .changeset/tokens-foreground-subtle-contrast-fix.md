---
"@ds/tokens": patch
---

`color/foreground/subtle` (light) changes from `{primitive.color.gray.600}` (`#6d7279`) to a raw `#6a6f76` — it now clears 4.5:1 against both `background/default` and `background/subtle`, which it previously failed against `background/subtle` (4.32:1). Dark is unchanged. `background/muted` is no longer part of `foreground/subtle`'s guaranteed pairing set (F10) — an explicit, deliberate exclusion, not an oversight; a real usage there is still caught by `@ds/storybook`'s runtime axe check. `validate.mjs` also gains a tolerance check on every primitive ramp step's OKLab lightness against its documented F8 target (±0.045), to catch a genuinely wrong future step without flagging today's ramp, which drifts from F8's nominal values by a small, consistent amount across every hue.
