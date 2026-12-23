---
component: accordion
specVersion: 0.1.0
run: "2026-12-23T19:30:00Z"
trigger: change
verdict: pass-with-improvements
automated:
  tests: 1784/1785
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
  - packages/core/src/accordion/artifacts/qa-run-battery.log
findings:
  - id: accordion-qa-4
    type: improvement
    category: ac
    source: "AGENTS.md forced test run; kickoff/12 definition of done"
    where: { file: figma/tests/code-connect.test.ts }
    observed: "Forced `bun run test` failed in @kindling-ds/figma: 'the templates > agree with the recorded Figma properties...' timed out at the default 5000 ms (took 5753 ms) while the file ran for 265 s on this sandbox; the other 91 tests in the file passed. Not accordion-specific (checkAll runs every template). The first forced `bun run build` also reported @kindling-ds/storybook#build failed, but the same `storybook build` run alone succeeded (the proxy refused telemetry.vercel.com 18 times in that run)."
    expected: "A forced full run is green and does not depend on machine speed."
    fix: "Give the checkAll test an explicit timeout (it is a whole-registry check) or make it cheaper; confirm on CI that it is green for this commit. Not a reason to loosen the test."
---

# Accordion QA, 2026-12-23 (trigger: change)

Run line: headless Chromium (Playwright) against the freshly built Storybook served on port 6131 (stopped afterwards); working tree uncommitted. No VoiceOver was started and nothing was spoken. Mini log entries from 2026-12-18 (handoff sheet rebuilt in Figma, chevron ruled) are Figma/docs only; this run re-verified the code.

## Layers
1. Static: pass-with-note. typecheck green. `storybook build` green when run alone. Forced `bun run test` was green everywhere except one timeout in the figma package's code-connect registry test (accordion-qa-4, not accordion-specific). Accordion's own vitest file: 22/22. The full `test-storybook` axe run was not completed in this run (the aggregate test script stopped at the figma failure), but the accordion battery runs axe itself. Spec: accordion.spec.json figma.readAt 2026-12-17T22:00:23Z; `tools/spec-pipeline/blocks/accordion.yaml` now exists (qa-2 closed); figma-properties.json recordedAt 2026-12-22 is newer than readAt, so no drift. I did not re-read Figma in this run. Schema validation of spec, ACs and mini-log entries was not run with a validator here (no ajv in the tree); the core tests that check them passed.
2. Accessibility tree and behaviour: pass. `verify-accordion-browser.mjs` 92/92 (axe and accessibility tree every story both modes, keys Down/Up/Home/End/wrap, ds-toggle once, open-from-code silent, closed panels hidden, six-versus-seven region rule, touch target 44 px, focus ring 3 px inset in both modes, reduced motion). The heading-around-button rule is exempted in the shared tree rules (qa-3 closed). `verify-story-runtime.mjs`: 286 entries, 0 failures.
3. Visual: pass, reviewed by eye (light desktop and dark mobile opened in detail, others checked by the overflow script). Divided and contained looks correct, disabled items dimmed, chevrons aligned, no clipping, no horizontal scroll at any device, 200 % zoom or 320 px. Reduced motion: no running animation. No anti-AI-look hits.
4. Screen reader (VoiceOver): not run (Linux sandbox; no macOS or Guidepup). `accordion.sr.json` exists with scenarios and a transcript note from the designer's 2026-12-18 real run; not repeated here. Listed under manual.
5. Live site: not run (no chrome tools in this session).

(Previous run follows.)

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
