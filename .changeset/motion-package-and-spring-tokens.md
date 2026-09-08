---
"@ds/motion": minor
"@ds/tokens": minor
---

Add `@ds/motion`: token-driven motion presets (`enter`, `exit`, `emphasis`, `expand`, `collapse`, `indicator`, `sequence`, `skeleton`, `state`) on Motion's WAAPI-only `motion/mini` build, plus a `@ds/motion/layout` entry for FLIP reordering behind the full Motion engine. Every preset self-enforces `prefers-reduced-motion` / the `data-motion="reduced"` toolbar override (Motion's vanilla `animate()` does not do this on its own).

Change spring tokens in `@ds/tokens` from a bezier + stiffness/damping shape to `{ bounce, duration }`, matching how Figma actually stores springs (a preset name and a normalized bounce, with duration supplied by the transition). The build now compiles each pair through Motion's `spring()` generator into a real CSS `linear()` easing plus a settle duration (`--<prefix>-spring-<name>-duration` / `-easing`), so a plain CSS transition gets a physically accurate spring with no JS required. The same pair is exported from `tokens.ts` for `@ds/motion`'s `springOptions()` to hand straight to Motion's `spring()` for the `layout()` preset.

Add Storybook `Foundations/Motion` (tokens + every preset played live, with a reduced-motion toggle) and `Foundations/Responsive` (devices, viewport vs. container, touch targets, a live resizable `@container` demo) stories, and mirror the three device breakpoints as named Storybook viewports so switching the Device toolbar also resizes the canvas.
