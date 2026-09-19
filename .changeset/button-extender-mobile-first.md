---
"@ds/core": patch
---

Write Button's touch hit-area extender mobile-first (10-multidevice D1): the transparent `::after` is now the base rule and a single `@media (min-width: 1280px)` block removes it, replacing an `@media (max-width: 1279.98px)` block that added it. No change at any integer viewport width (`sm` and `md` still reach 44px below 1280px, `lg` is never extended, nothing is extended from 1280px); it no longer relies on a `max-width` demotion, which also left a sub-pixel gap under the breakpoint.
