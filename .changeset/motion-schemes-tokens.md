---
"@kindling-ds/tokens": minor
---

Motion schemes. The Motion collection now has three modes: `steady` (renamed from `default`; the base, unchanged values), `reduced` and the new `lively` (longer durations, springy overshooting curves). `motion.css` and `tokens.css` add a `[data-motion-scheme="lively"]` block; reduced motion still zeroes every duration and flattens every curve, including inside a scheme element.
