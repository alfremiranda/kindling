---
"@ds/docs-kit": patch
---

`ds-doc-hero`'s `.eyebrow` no longer colours a static label with `action/primary/default` — an actionable-surface token on non-interactive text is a false affordance regardless of contrast. It now uses `foreground/muted`, which also clears 1.4.3 on `background/default` and `background/subtle` in both modes where the action token did not.
