---
"@ds/tokens": patch
---

`dist/tokens.css` now declares the light semantic and component values under `[data-theme="light"]`, not only `color-scheme: light`. A light island inside a dark subtree (`<div data-theme="light">` under `[data-theme="dark"]`) used to inherit the dark custom properties and repaint only native controls; it now resolves all 165 mode-sensitive tokens to their light values. The same values stay on `:root`, so nothing changes outside an island. New `verify-theme-island.mjs` in the tokens test chain computes the cascade for light inside dark, dark inside light and each mode alone.
