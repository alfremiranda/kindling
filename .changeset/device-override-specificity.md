---
"@ds/tokens": patch
---

Fix `data-device` losing to a real viewport width. 10-multidevice.md D8 and 05-foundations.md F36 both say `data-device` exists to *force* a Layout mode for Storybook/tests — but the generated CSS emitted the override as a bare `[data-device="mobile"]` attribute selector, which ties in specificity with the mobile-first `@media (max-width: …) { :root { … } }` block it competes with; the media query then won on source order alone. Setting Device=desktop in the Storybook toolbar while the window happened to be narrow silently produced mobile type at a "desktop" setting.

Now emitted as `:root[data-device="mobile"]` (specificity 0,2,0), which beats the media query's bare `:root` (0,1,0 — `@media` itself contributes nothing to specificity) regardless of where either block lands in the generated file. Source-order fixes would have worked today and broken silently the next time the build reorders its output.

Adds `packages/tokens/scripts/verify-device-override.mjs` to `@ds/tokens`'s test script: parses the real generated `tokens.css`, computes CSS specificity for the competing selectors, and simulates the cascade outcome — same shape as `icon-a11y-3`, deliberately not a happy-dom test, since happy-dom does not evaluate `@media` queries against a simulated viewport at all (confirmed directly: `matchMedia` never matches), so a DOM-based test would pass regardless of whether the real fix works.
