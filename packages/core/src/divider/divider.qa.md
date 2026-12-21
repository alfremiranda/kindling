# Divider · QA

**Status: not run.** component-qa (`QA component Divider`) has not been run on this build, so there is no verdict yet, and this file has no report front matter until it has (the schema has no "not run" verdict, and a verdict here would claim a run that did not happen).

## What the QA run needs to cover

- **Layers that run anywhere:** the unit tests (`packages/core/src/divider/divider.test.ts`, 17), axe on every story in light and dark, the accessibility tree (one `separator`, no name; a vertical one with orientation vertical), keyboard (nothing takes focus), the visual matrix (Overview and In Context at desktop, tablet and mobile, both modes), zoom and reflow at 400%, forced colours, reduced motion (no motion exists).
- **Layers that need a Mac or the Chrome extension:** VoiceOver in Safari and Chrome through Guidepup (parked, ruling A4); the deployed-Storybook smoke check once this is pushed and deployed.
- **Things I want checked by eye:** the vertical divider in a flex toolbar (stretches to the row height) and in a container with no height (collapses to 1 px: documented), and the rule's contrast in dark (about 1.7:1, decorative).

## Open for the designer

- `a11y.pattern` points at MDN's `hr` page, not the sheet's APG "separator" URL (APG has no such pattern): flag `apg-pattern` in the spec.
- The sheet allows `role="presentation"` for a standalone divider but lists no prop: not built (needsHumanReview `presentation-role`).
