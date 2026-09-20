---
"@ds/tokens": minor
---

Adds 17 tokens synced from Figma, all additive and none consumed by an existing component: five Semantic `color/status/{danger,success,warning,info,neutral}/border-strong` (the state-carrying border, ≥3:1 against the page in both modes; the existing `status/*/border` stays as the ~1.4:1 hairline tint for status surfaces) and twelve Component `select/*` tokens (`--ds-select-*`) for the Select atom, which alias Semantic. `select/border/error` aliases `border-strong`.
