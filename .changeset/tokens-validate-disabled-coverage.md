---
"@ds/tokens": patch
---

`validate.mjs`'s F10/F11 checks folded together: `foreground/subtle` is now checked against every `background/*` it's permitted to sit on, not `background/default` alone — this surfaces `foreground/subtle` on `background/subtle` and `background/muted` failing 4.5:1 in one or both modes, a real gap the old coverage missed. F12a's disabled-text floor check now sweeps every `action/<intent>/disabled` fill, not just `background/default`, and gains a `< 1.5:1` illegibility warning. `tokens: validate` (and `test`) will fail until `color/foreground/subtle`'s value is corrected — tracked separately, pending designer sign-off on the fix.
