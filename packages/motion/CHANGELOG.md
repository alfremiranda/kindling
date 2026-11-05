# @ds/motion

## 0.2.2

### Patch Changes

- Updated dependencies [8bc25da]
- Updated dependencies [afb576c]
  - @ds/tokens@0.4.0

## 0.2.1

### Patch Changes

- Updated dependencies [999d30b]
- Updated dependencies [02d767c]
- Updated dependencies [99cebcd]
  - @ds/tokens@0.3.0

## 0.2.0

### Minor Changes

- 3e84540: Add `@ds/motion`: token-driven motion presets (`enter`, `exit`, `emphasis`, `expand`, `collapse`, `indicator`, `sequence`, `skeleton`, `state`) on Motion's WAAPI-only `motion/mini` build, plus a `@ds/motion/layout` entry for FLIP reordering behind the full Motion engine. Every preset self-enforces `prefers-reduced-motion` / the `data-motion="reduced"` toolbar override (Motion's vanilla `animate()` does not do this on its own).

  Change spring tokens in `@ds/tokens` from a bezier + stiffness/damping shape to `{ bounce, duration }`, matching how Figma actually stores springs (a preset name and a normalized bounce, with duration supplied by the transition). The build now compiles each pair through Motion's `spring()` generator into a real CSS `linear()` easing plus a settle duration (`--<prefix>-spring-<name>-duration` / `-easing`), so a plain CSS transition gets a physically accurate spring with no JS required. The same pair is exported from `tokens.ts` for `@ds/motion`'s `springOptions()` to hand straight to Motion's `spring()` for the `layout()` preset.

  Add Storybook `Foundations/Motion` (tokens + every preset played live, with a reduced-motion toggle) and `Foundations/Responsive` (devices, viewport vs. container, touch targets, a live resizable `@container` demo) stories, and mirror the three device breakpoints as named Storybook viewports so switching the Device toolbar also resizes the canvas.

### Patch Changes

- Updated dependencies [3d7ec36]
- Updated dependencies [1d7039e]
- Updated dependencies [3e84540]
- Updated dependencies [a5a4e5f]
- Updated dependencies [c3a9ca3]
- Updated dependencies [52b3604]
- Updated dependencies [4ceeb7a]
- Updated dependencies [932fc57]
- Updated dependencies [ce693d7]
- Updated dependencies [18eca46]
- Updated dependencies [e8c80f8]
- Updated dependencies [b4f8edf]
  - @ds/tokens@0.2.0
