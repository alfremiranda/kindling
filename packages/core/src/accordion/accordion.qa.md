---
component: accordion
specVersion: 0.1.0
run: "2026-12-17T22:35:00Z"
trigger: build
verdict: pass-with-improvements
automated:
  tests: 1785/1785
  axe: 0
  contrast: pass
  tokens: pass
  modes: pass
  devices: pass
  reducedMotion: pass
  codeConnect: pass
manual: [screen-reader, visual-matrix]
aiLook: { hits: 0, verdict: pass, codes: [] }
dod: []
artifacts:
  - packages/core/src/accordion/artifacts/visual-overview-light-desktop.png
  - packages/core/src/accordion/artifacts/visual-overview-light-tablet.png
  - packages/core/src/accordion/artifacts/visual-overview-light-mobile.png
  - packages/core/src/accordion/artifacts/visual-overview-dark-desktop.png
  - packages/core/src/accordion/artifacts/visual-overview-dark-tablet.png
  - packages/core/src/accordion/artifacts/visual-overview-dark-mobile.png
  - packages/core/src/accordion/artifacts/visual-playground-zoom200.png
  - packages/core/src/accordion/artifacts/visual-playground-320.png
  - packages/core/src/accordion/artifacts/visual-overview-reduced-motion.png
  - packages/core/src/accordion/artifacts/visual-summary.json
  - packages/core/src/accordion/artifacts/focus-playground-light.png
  - packages/core/src/accordion/artifacts/focus-playground-dark.png
  - packages/core/src/accordion/artifacts/ax-tree-playground.json
  - packages/core/src/accordion/artifacts/qa-run.log
findings:
  - id: accordion-qa-1
    type: improvement
    category: ac
    source: "08 §7 automation map; AC accordion-a11y-1, accordion-int-3; Field reference battery"
    where: { file: apps/storybook/scripts }
    observed: "No apps/storybook/scripts/verify-accordion-browser.mjs exists and the storybook package test script lists no accordion battery, so the keyboard map (Down, Up, Home, End, wrap), one-open-at-a-time, ds-toggle once, open-from-code silence, visibility hidden after collapse, the 44 px extender and the seven-item region rule are asserted only by the jsdom unit tests. I checked them by hand in real Chromium (artifacts/qa-run.log) and they all held. No VoiceOver scenario exists either."
    expected: "A real-browser battery for the component, wired into the storybook test script, and a Guidepup scenario file (Tab to a header, Enter, Down) so layer 4 can run."
    fix: "Add verify-accordion-browser.mjs from artifacts/qa-run.log's checks, add it to the test script, add an SR scenario: must 'button, collapsed' / 'button, expanded' once each, mustNot a second 'heading' for the same title."
  - id: accordion-qa-2
    type: improvement
    category: drift
    source: "AGENTS.md spec-is-a-parse rule; kickoff 04 W16; code-connect recording README"
    where: { file: figma/code-connect/figma-properties.json }
    observed: "tools/spec-pipeline/blocks has no accordion.yaml and there is no gen script, so accordion.spec.json cannot be shown to be a parse of the Figma 08 · Spec block (574:90); I had no Figma access in this run and did not compare. figma.readAt is 2026-12-17T22:00:23Z and recordedAt was moved by hand to 2026-12-17 (the mini log says so); only the Accordion set was recorded, the other 18 were not re-read. Accordion Item (573:202) has no recording."
    expected: "Spec produced from the Figma block by the pipeline, and a recording read from Figma."
    fix: "Run read-figma-component for 574:90 so the block yaml exists, re-record figma-properties.json from Figma, and add the Accordion Item set."
    drift: { kind: spec, figma: "block 574:90 (not read)", code: accordion.spec.json 0.1.0, proposed: "re-read the block and diff it against the spec", breaking: false }
  - id: accordion-qa-3
    type: improvement
    category: a11y
    source: "kickoff/08 Q2 shared tree rules; WAI-ARIA accordion pattern"
    where: { file: apps/storybook/scripts/lib/ax-tree.mjs, story: Playground }
    observed: "The shared repeatedByAncestor rule fails every story: heading 'Shipping' repeats the name of its descendant button 'Shipping'. That is the required APG structure (a button inside a heading), and Chromium reads one heading and one button, not a double announcement. The rule is a false positive here; the real checks held: exactly one focusable named node per header, no invalid exposed."
    expected: "The shared rule exempts a heading whose only named child is a button, so an accordion battery can use it."
    fix: "Exempt role heading wrapping a button in lib/ax-tree.mjs before the new battery calls it."
---

# Accordion QA, 2026-12-17

Run line: headless Chromium (Playwright) against the freshly built Storybook served on a free port; trigger build, working tree uncommitted on claude/project-thread-8zjq9x. No VoiceOver was started and nothing was spoken.

## Layers
1. Static: pass. typecheck, build and the forced test run are green (core 1354, react 18, storybook 227 incl. test-storybook axe, motion 15, theme 55, figma 92, docs-kit 24). Spec, AC and the one mini-log entry validate. Spec to Figma: not verified (accordion-qa-2).
2. Accessibility tree and behaviour: pass. Every story, both modes: axe has zero component violations (page-level landmark-one-main, page-has-heading-one and region are the iframe, not the component, and test-storybook's own axe run is green). Each header is a button in a role=heading aria-level div, panel is a region named by its header, aria-disabled on the disabled item, 7 items drop the region role, 0 invalid exposed, no console errors. Keyboard: Tab lands on the first header; Down, Up, Home, End move and wrap; Enter closes and Space opens; one open at a time; ds-toggle fires once per person action, none for open set from code. Closed panel is visibility hidden. Propagation of variant and size reaches items added later. The shared ax-tree ancestor-name rule flags heading/button (accordion-qa-3).
3. Visual: pass, reviewed by eye. Overview in light and dark on desktop, tablet and mobile shows correct divided and contained looks, disabled items dimmed, no clipping and no horizontal scroll. Playground at 200 % zoom and 320 px wraps cleanly. The 3 px focus ring is drawn inside the header in both modes and not on click. Tablet headers keep 40/32 px with a 44 px extender. Reduced motion: zero running animations, durations 0s, toggle still happens. No anti-AI-look hits.
4. Screen reader (VoiceOver): not run (no Accordion scenario exists, accordion-qa-1). Listed under manual.
5. Live site: not run (the working tree is uncommitted, so no storybook-deploy for it exists).
