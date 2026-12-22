---
component: combobox
specVersion: 0.1.0
run: '2026-12-22T22:00:00Z'
trigger: change
verdict: pass
automated:
  tests: 1447/1447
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
  - packages/core/src/combobox/artifacts/radius-open-light.png
  - packages/core/src/combobox/artifacts/radius-open-dark.png
  - packages/core/src/combobox/artifacts/preview-closed-light.png
  - packages/core/src/combobox/artifacts/preview-closed-dark.png
  - packages/core/src/combobox/artifacts/preview-open-light.png
  - packages/core/src/combobox/artifacts/preview-open-dark.png
  - packages/core/src/combobox/artifacts/preview-open-rtl.png
  - packages/core/src/combobox/artifacts/preview-open-zoom200.png
  - packages/core/src/combobox/artifacts/preview-320.png
  - packages/core/src/combobox/artifacts/preview-sm-open.png
  - packages/core/src/combobox/artifacts/preview-groups-open.png
  - packages/core/src/combobox/artifacts/preview-long-list-open.png
findings:
  - id: combobox-qa-1
    type: bug
    severity: major
    category: a11y
    source: "4.1.2 Name, Role, Value; QA layer 2 rule (no ancestor repeats the name or description)"
    where: { story: "In A Field", file: "packages/core/src/combobox/ds-combobox.ts" }
    observed: "Re-run on c717459: RESOLVED. Battery check 'in a Field: exactly one node carries the name' reads [[combobox, Favourite fruit]]: one named node, host no longer repeats name or description. First run: Full AX tree of In A Field exposes two named nodes: generic \"Favourite fruit\" [description \"Helper text\"] (the ds-combobox host, which keeps aria-label and aria-description set by ds-field) and, inside it, combobox \"Favourite fruit\". The ancestor repeats both the name and the description of the control. ds-select in ds-field exposes only the one combobox node (atoms-field--required: combobox:Country [Choose where we ship your order.]). This is the class of the Field duplicate-group bug; whether VoiceOver speaks it is not verified (layer 4 not run)."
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
    observed: "Re-run on c717459: RESOLVED. validate.mjs: ok for combobox, listbox and listbox-option (spec, ac, mini-logs, qa). First run: tools/spec-pipeline/validate.mjs combobox listbox listbox-option reports INVALID for all three specs and all three ACs. combobox spec: stateModel.variant.values[3]='open' not in enum; a11y.focus.model='activedescendant' not in enum (single, roving-tabindex, trap, none). listbox spec: token property 'min-width' and 'max-height' not in enum; focus.model 'activedescendant'. listbox-option spec: stateModel value 'active disabled' not in enum; token property 'padding-x' not in enum; focus.model. combobox ac: id 'combobox-res-1' does not match the (bld|int|trn|rsp|a11y|cnt|cmp) pattern (must be 'rsp'). listbox and listbox-option ac: 3 sections, schema needs at least 7. Mini-logs are valid (3/3). Menu and Select validate."
    expected: "Spec, ACs and mini-log entries validate against their schemas (static layer)."
    repro: "NODE_PATH=$PWD/node_modules/.bun/yaml@2.9.0/node_modules node tools/spec-pipeline/validate.mjs combobox listbox listbox-option"
    fix: "Builder or designer: either conform the files (rename AC id to combobox-rsp-1, map values to enum values) or propose the schema additions (activedescendant focus model, open state, min-width/max-height/padding-x token properties, fewer AC sections for part components) as a designer ruling. QA did not change schemas or files. Note validate.mjs needs the yaml module on NODE_PATH from the repo root."
    ac: ["combobox-a11y-2"]
  - id: combobox-qa-3
    type: improvement
    category: content
    source: "judgement; WCAG 2.4.6 Headings and Labels"
    where: { story: "Overview" }
    observed: "Re-run on c717459: RESOLVED. Overview labels are now 'Fruit, open', 'Fruit, small', 'Fruit, invalid', 'Fruit, disabled' (combobox.stories.ts:121-124). First run: Overview has four comboboxes, all named \"Fruit\" (AX tree: combobox:\"Fruit\" x4), so a screen reader user cannot tell them apart; Playground, Small, Groups and others use the same name."
    expected: "Distinct accessible names for distinct controls on one page."
    fix: "Give each Overview cell a distinct label (Open, Small, Invalid, Disabled)."
  - id: combobox-qa-4
    type: improvement
    category: ac
    source: "spec a11y.keyboard; 08 Q13"
    where: { file: "apps/storybook/scripts/verify-combobox-browser.mjs" }
    observed: "Re-run on c717459: RESOLVED. Battery is 44/44 and now asserts ArrowUp open, closed Home, PageUp clamped and Tab commits value (banana). First run: The battery does not exercise ArrowUp-to-open, Home/End on the closed trigger, Page Up/Page Down, or that Tab commits the active option (it asserts only 'Tab closes'). QA drove them by hand on Playground and all behave per the spec: ArrowUp opens on the last option, closed Home/End open on first/last, PageDown/PageUp move by 10 (clamped), Tab commits (value=banana)."
    expected: "Every key in a11y.keyboard asserted by the battery."
    fix: "Add those key checks and the Tab-commits value assertion."
  - id: combobox-qa-5
    type: bug
    severity: major
    category: a11y
    source: "listbox-option label getter must ignore preview content (change brief); 4.1.2 Name, Role, Value; 1.3.1"
    where: { story: "Preview", file: "packages/core/src/listbox-option/ds-listbox-option.ts:186-193" }
    observed: "Re-run on bc71809: RESOLVED. Trigger text is 'Slate', combobox AX value 'Slate' (name 'Neutral'), no 'lit$' in the page text, light and dark; battery 50/50 with the two new checks; listbox-option unit tests 39/39. First run: The option label getter adds node.textContent for every child node that is not a slot=preview element. For a Comment node textContent is its data, so the Lit marker comment that renders before the preview span is added to the label. In Preview every Lit-rendered option reads '?lit$712458892$Kindling', '?lit$712458892$Slate', '?lit$712458892$Stone'; only the plain 'No preview' option is right. The trigger shows the garbage in light, dark, RTL, 200% zoom and sm (artifacts/preview-open-light.png, preview-open-dark.png, preview-open-rtl.png, preview-open-zoom200.png, preview-sm-open.png). The AX tree combobox node has value '?lit$436162840$Slate' (name 'Neutral' is fine), so a screen reader would speak it. Type-ahead and the default option value (value || label) use the same label. The 48 battery checks and axe pass because the battery measures box sizes and the one named node, not the trigger text; unit tests run in happy-dom without Lit markers. The preview itself exposes nothing (aria-hidden span, copy has no ids; tree has one combobox, one listbox, four options)."
    expected: "Label is the option text only; the trigger shows 'Slate', the combobox value is 'Slate'."
    repro: "Open molecules-combobox--preview; read the trigger text, or Accessibility.getFullAXTree and look at the combobox value."
    fix: "In the label getter skip non-text, non-element nodes (only nodeType 1 and 3 count; textContent of a Comment must not be added). Add a battery/unit check that the trigger text equals the selected option's visible text in the Preview story and that the combobox AX value has no 'lit$'."
    ac: ["combobox-cmp-1"]
  - id: combobox-qa-6
    type: improvement
    severity: minor
    category: content
    source: "judgement; the Preview story should show four swatches"
    where: { story: "Preview", file: "packages/core/src/combobox/combobox.stories.ts:111" }
    observed: "Re-run on bc71809: RESOLVED. The Kindling swatch now draws (literal hex), light, dark, RTL and 320 viewed (artifacts/qa2-preview-open-*.png). First run: The Kindling option draws no swatch (empty reserved area in the list). Its strip uses var(--ds-color-gray-100/300/600/900); no --ds-color-gray-* custom property exists in packages/tokens/dist, so the fills are invalid and transparent."
    expected: "Every option with preview content shows its swatch (the Kindling row is the one that demonstrates the design system's own neutral)."
    fix: "Use a token that exists (check theme.css) for the Kindling strip."
---

# Combobox QA

## 2026-12-22 · Re-run for the Preview fixes (trigger change, commit bc71809)

Verdict: pass. combobox-qa-5 and combobox-qa-6 resolved; no new findings. Headless Chromium on Linux; no VoiceOver started.

1. Static: pass. typecheck pass. Forced `bun run test`: 13 of 15 tasks in the full parallel run; `figma#test` and storybook `verify-story-runtime` failed only under load (same as earlier runs); alone: figma 92/92, story runtime 286 entries, 0 failures. Listbox Option and Combobox unit tests 39/39 (includes the comment-marker test). Not re-validated: schema validation, Figma readAt drift.
2. Tree and behaviour: pass. verify-combobox-browser 50/50 (axe 0 in both modes, plain trigger/label text, no marker text in AX value). Own full-tree read of Preview, light and dark: one combobox, name 'Neutral', value 'Slate'; no 'lit$' in page text.
3. Visual: pass. Viewed Preview closed and open light and dark, RTL, 320 (no horizontal scroll) and 200% zoom capture: trigger reads 'Slate', all three swatches (Kindling, Slate, Stone disabled dimmed) draw, 'No preview' aligns, RTL mirrors, active-row ring not clipped. Overview matrix and sm not regenerated or re-viewed this run (unchanged since the previous run).
4. Screen reader (VoiceOver): not run (Linux). NVDA and Firefox: not run (platform).
5. Live site: not run (no chrome tools used).

Artifacts: artifacts/qa2-preview-{closed,open}-{light,dark}.png, qa2-preview-open-rtl.png, qa2-preview-320.png, qa2-preview-open-zoom200.png.

## 2026-12-22 · QA run for the optional Preview (trigger change, commit f4f67a9)

Verdict: fail (one major finding, combobox-qa-5; one minor, combobox-qa-6). Headless Chromium on Linux; no VoiceOver started.

1. Static: pass. typecheck pass, build pass, forced `bun run test`: core 1447/1447, react 18, studio 14, figma 92 all pass. In the full parallel run `figma#test` failed once and the storybook suite hit EADDRINUSE on 6007 (a stale http-server of the session held the port) and a 404 console error on foundations-overview docs; neither relates to this change. Not re-validated by me this run: schema validation and Figma readAt drift (no Figma read).
2. Tree and behaviour: fail. verify-combobox-browser 48/48 (axe 0 on 14 stories incl. Preview, both modes; preview 36x12, copy aria-hidden, no ids, trigger 40 high, gap 8, area kept with no selection and for an option without content, disabled option full colour). verify-story-runtime 286 entries, 0 failures. Own tree read of Preview: one combobox (name Neutral, focusable), one listbox, four options, nothing from the preview exposed, no ancestor repeating the name. But the combobox value is '?lit$...$Slate' (combobox-qa-5).
3. Visual: fail on the same bug. verify-visual 9/9 no overflow, reduced motion clean. I looked at Preview closed/open light and dark, RTL, 200% zoom, 320 (no horizontal scroll), sm, and Groups and Long List with previews injected on some options. Layout is right in all: sm trigger 32 high (unchanged), preview 36x12, gap 4, options 24 high; in Group and Long List rows with and without a preview line up their labels; RTL mirrors the area to the right of the text; the disabled Stone swatch is at full colour. What is wrong is the trigger text ('?lit$...$Slate') and the missing Kindling swatch (combobox-qa-6). Other matrix images (Overview) regenerated, not individually viewed.
4. Screen reader (VoiceOver): not run (Linux). NVDA and Firefox: not run (platform).
5. Live site: not run (no chrome tools used).

Listbox Option: same bug lives in its label getter (finding 5); its tokens and 24-high rows are fine.

## Earlier runs

Re-run 2026-12-22, trigger change, commit c717459. Verdict: pass (all four earlier findings resolved, no new ones). No VoiceOver ran on this machine; no screen reader was started.

## Layers

1. Static: pass. typecheck pass, build pass, forced `bun run test`: 13 of 15 tasks passed; `figma#test` and storybook `verify-story-runtime` failed only in the full parallel run (load and timeout, same as the first run); each passes alone (figma 92/92, story runtime 285 entries/0 failures). validate.mjs: all ok. Spec to Figma drift: not verified (no generator for combobox; `readAt` vs date-only `recordedAt` not comparable), unchanged from the first run.
2. Tree and behaviour: pass. verify-combobox-browser 44/44 including axe 0 on 13 stories in both modes and the one-named-node check in a Field. Own full-tree reading was not repeated beyond that battery check.
3. Visual: pass. 9/9 without overflow, reduced motion clean. I viewed dark tablet (both popups fit, active row stroke, error and disabled correct). The other eight images were regenerated but not individually viewed this run; the designer should glance at the matrix.
4. Screen reader (VoiceOver): not run (Linux; no `combobox.sr.json` scenario file). NVDA and Firefox: not run (platform).
5. Live site: not run (no chrome tools used).

## 2026-12-22 · QA run for the popup radius change (trigger change, commit a303f36)

Verdict unchanged: pass. No new findings. Headless Chromium on Linux; no VoiceOver started.

- Static: typecheck pass, build pass (forced), storybook:build pass. Forced `bun run test`: all unit suites pass; in the full parallel run `figma#test` failed (timeout under load; passes alone, 92/92) and two `no console or page errors` checks failed on a 404 in the input/textarea batteries, which pass when run alone against the rebuilt storybook-static. Not related to this change.
- Tree and behaviour: pass. verify-combobox-browser 44/44, verify-story-runtime 285 entries, 0 failures (axe in both modes included).
- Radius (computed, open story, light and dark): ds-listbox.popup border-radius 12px; ds-listbox-option 6px; trigger 6px. Rows and field unchanged.
- Visual: verify-visual 9/9 clear, no overflow, reduced motion clean. Viewed radius-open-light (combobox) and radius-open-dark (menu): the 12px corners are clean, the inset active-row stroke on the first row is not clipped, the last row sits inside the clip with no cut corner.
- Not checked: the other matrix images individually, Figma variable re-alias (not read from Figma), VoiceOver, live site.
