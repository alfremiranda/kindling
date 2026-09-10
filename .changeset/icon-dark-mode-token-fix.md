---
"@ds/tokens": patch
---

Fix a dark-mode contrast bug in `buildTokensCss()`: the `[data-theme="dark"]` pass only re-emitted changed `semantic`-tier tokens, so a component-tier token that aliases a semantic color but carries no `$extensions.kindling.modes` of its own (for example `icon/foreground/default → color/foreground/default`) silently froze at its light-mode value in dark mode. Concretely, `--ds-icon-foreground-default` stayed `#2e3134` in dark mode instead of resolving to `#f0f2f3`, dropping its contrast against `#1e1f22` from an intended 14.67:1 to 1.26:1 — failing SC 1.4.11 outright. The dark pass now also re-emits changed `component`-tier tokens; Style Dictionary already resolves their `{alias}` reference correctly per mode, the bug was only in which collections got written to CSS. This affects every current and future component-tier token that aliases a semantic color, not just Icon.

Also add the `duration/loop` and `easing/linear` motion tokens Icon's loader needs (`--ds-duration-loop`, `--ds-easing-linear`; both resolve to `0ms` / unchanged under `prefers-reduced-motion` / `data-motion="reduced"`).
