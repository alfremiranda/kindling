---
"@ds/tokens": patch
---

Six token descriptions now read `≥3:1` instead of the literal `&gt;=3:1` Figma had stored (the five `color/status/*/border-strong` tokens and `select/border/error`). Description text only: no token, value or alias changed, and the built CSS, TypeScript and Tailwind theme output is byte-identical.
