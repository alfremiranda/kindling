---
"@ds/tokens": patch
---

Emit the Layout tokens in `dist/tokens.css` mobile-first (10-multidevice D1, kindling#2). The `:root` base now carries the mobile values and tablet and desktop are cumulative `@media (min-width: 768px)` and `@media (min-width: 1280px)` additions, replacing the desktop base with `max-width` demotions (which also left a sub-pixel gap just under each breakpoint: at 1279.99px the old file resolved desktop values, the new one resolves tablet).

`:root[data-device="x"]` blocks now list every token that varies across any pair of modes at that mode's value, not only the tokens that differ from one neighbour. The old forced-tablet block omitted the seven tokens where tablet equals desktop but not mobile (`spacing/stack/{sm,md,lg}`, `typography/size/{heading-sm,body-lg}`, `typography/line-height/{heading-sm,body-lg}`), so forcing `data-device="tablet"` at a mobile-width viewport resolved their mobile values. It now resolves the tablet values.

This is a behaviour change, not only a re-ordering. The issue predicted the cascade outcome would be equivalent either way; that was wrong. The forced-tablet leak was a latent cascade bug that desktop-as-base hid, fixed here in passing, and forced tablet at a mobile-width viewport now renders different values for those seven tokens. Forced mobile and forced desktop are unchanged.

`verify-device-override.mjs` is rewritten: it asserts the mobile-first shape and then simulates the cascade at widths either side of every breakpoint, unforced and forced, against expected values read from `source/layout.json`, and fails as vacuous if no width/forced-device pair exercises the override.
