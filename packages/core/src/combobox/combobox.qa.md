---
component: combobox
specVersion: 0.1.0
run: '2026-12-22T16:30:00Z'
trigger: build
verdict: fail
automated:
  tests: 1442/1442
  axe: 0
  contrast: pass
  tokens: pass
  modes: pass
  devices: pass
  reducedMotion: pass
manual: [screen-reader, visual-matrix]
aiLook:
  hits: 0
  verdict: pass
dod: []
artifacts:
  - packages/core/src/combobox/artifacts/visual-overview-light-desktop.png
  - packages/core/src/combobox/artifacts/visual-overview-light-tablet.png
  - packages/core/src/combobox/artifacts/visual-overview-light-mobile.png
  - packages/core/src/combobox/artifacts/visual-overview-dark-desktop.png
  - packages/core/src/combobox/artifacts/visual-overview-dark-tablet.png
  - packages/core/src/combobox/artifacts/visual-overview-dark-mobile.png
  - packages/core/src/combobox/artifacts/visual-playground-zoom200.png
  - packages/core/src/combobox/artifacts/visual-playground-320.png
  - packages/core/src/combobox/artifacts/visual-overview-reduced-motion.png
  - packages/core/src/combobox/artifacts/visual-summary.json
findings:
  - id: combobox-qa-1
    type: bug
    severity: major
    category: a11y
    source: "4.1.2 Name, Role, Value; QA layer 2 rule (no ancestor repeats the name or description)"
    where: { story: "In A Field", file: "packages/core/src/combobox/ds-combobox.ts" }
    observed: "Full AX tree of In A Field exposes two named nodes: generic \"Favourite fruit\" [description \"Helper text\"] (the ds-combobox host, which keeps aria-label and aria-description set by ds-field) and, inside it, combobox \"Favourite fruit\". The ancestor repeats both the name and the description of the control. ds-select in ds-field exposes only the one combobox node (atoms-field--required: combobox:Country [Choose where we ship your order.]). This is the class of the Field duplicate-group bug; whether VoiceOver speaks it is not verified (layer 4 not run)."
    expected: "Exactly one named, described node per control; the Field pattern moves name and description to the inner control and leaves the host without them (see Select and Field)."
    repro: "Open molecules-combobox--in-a-field, read Accessibility.getFullAXTree; compare with atoms-field--required."
    fix: "After reading aria-label / aria-description from the host into the inner combobox, remove them from the host (or mark the host presentational), as ds-select does; add the ancestor-repeat assertion to verify-combobox-browser.mjs."
    ac: ["combobox-cmp-1", "combobox-a11y-1"]
  - id: combobox-qa-2
    type: bug
    severity: major
    category: rule
    source: "kickoff/schemas component-spec and acceptance-criteria schemas; 12 Definition of done (static layer)"
    where: { file: "packages/core/src/combobox/combobox.spec.json" }
    observed: "tools/spec-pipeline/validate.mjs combobox listbox listbox-option reports INVALID for all three specs and all three ACs. combobox spec: stateModel.variant.values[3]='open' not in enum; a11y.focus.model='activedescendant' not in enum (single, roving-tabindex, trap, none). listbox spec: token property 'min-width' and 'max-height' not in enum; focus.model 'activedescendant'. listbox-option spec: stateModel value 'active disabled' not in enum; token property 'padding-x' not in enum; focus.model. combobox ac: id 'combobox-res-1' does not match the (bld|int|trn|rsp|a11y|cnt|cmp) pattern (must be 'rsp'). listbox and listbox-option ac: 3 sections, schema needs at least 7. Mini-logs are valid (3/3). Menu and Select validate."
    expected: "Spec, ACs and mini-log entries validate against their schemas (static layer)."
    repro: "NODE_PATH=$PWD/node_modules/.bun/yaml@2.9.0/node_modules node tools/spec-pipeline/validate.mjs combobox listbox listbox-option"
    fix: "Builder or designer: either conform the files (rename AC id to combobox-rsp-1, map values to enum values) or propose the schema additions (activedescendant focus model, open state, min-width/max-height/padding-x token properties, fewer AC sections for part components) as a designer ruling. QA did not change schemas or files. Note validate.mjs needs the yaml module on NODE_PATH from the repo root."
    ac: ["combobox-a11y-2"]
  - id: combobox-qa-3
    type: improvement
    category: content
    source: "judgement; WCAG 2.4.6 Headings and Labels"
    where: { story: "Overview" }
    observed: "Overview has four comboboxes, all named \"Fruit\" (AX tree: combobox:\"Fruit\" x4), so a screen reader user cannot tell them apart; Playground, Small, Groups and others use the same name."
    expected: "Distinct accessible names for distinct controls on one page."
    fix: "Give each Overview cell a distinct label (Open, Small, Invalid, Disabled)."
  - id: combobox-qa-4
    type: improvement
    category: ac
    source: "spec a11y.keyboard; 08 Q13"
    where: { file: "apps/storybook/scripts/verify-combobox-browser.mjs" }
    observed: "The battery does not exercise ArrowUp-to-open, Home/End on the closed trigger, Page Up/Page Down, or that Tab commits the active option (it asserts only 'Tab closes'). QA drove them by hand on Playground and all behave per the spec: ArrowUp opens on the last option, closed Home/End open on first/last, PageDown/PageUp move by 10 (clamped), Tab commits (value=banana)."
    expected: "Every key in a11y.keyboard asserted by the battery."
    fix: "Add those key checks and the Tab-commits value assertion."
---

# Combobox QA

Run 2026-12-22, trigger build, commits a22860e and 879ffb2. Verdict: fail (two major findings). No VoiceOver ran on this machine; no screen reader was started.

## Layers

1. Static: typecheck pass, build pass, core tests 1442/1442 (combobox 33), figma tests 92/92, test-storybook 261/261. Spec, AC and mini-log schema validation: fail (combobox-qa-2). Spec to Figma: not verified; there is no generator for combobox, the spec is not shown to be a parse of the 08 Spec block, and `figma.readAt` (2026-12-22T16:10Z) cannot be compared with the date-only `recordedAt` in figma-properties.json. Code Connect property names for Combobox, Listbox and ListboxOption are present in the recording. The first forced `bun run test` failed once (verify-story-runtime and figma#test, a load and timeout failure while a second run shared port 6007); each passes on its own.
2. Tree and behaviour: fail. verify-combobox-browser 39/39 and verify-story-runtime 285 entries/0 failures. axe: 0 on 13 stories, both modes. Own full-tree pass: one focusable named combobox per story, nothing invalid before its state, but In A Field repeats name and description on the host (combobox-qa-1). Focus path: Tab enters the inner combobox, one stop, leaves to body.
3. Visual: pass on measurements, 9/9 without horizontal overflow, reduced motion has no running animation. I viewed light desktop, dark mobile and 320 px. Seen: both popups fit, selected check trails the label, active row has the inset focus stroke, error border is red, disabled is dimmed, nothing clipped. Tablet, other dark sizes and the 200 % zoom image were not individually inspected; the designer should glance at them.
4. Screen reader (VoiceOver): not run (Linux; no `combobox.sr.json` scenario file either). NVDA and Firefox: not run (platform).
5. Live site: not run (no chrome tools).
