---
component: field
specVersion: 0.3.0
run: "2026-11-09T18:45:00Z"
trigger: change
verdict: pass-with-improvements
automated:
  tests: 123/123
  axe: 0
  contrast: pass
  tokens: pass
  modes: pass
  devices: pass
  reducedMotion: pass
  codeConnect: pass
manual: [screen-reader, visual-matrix, zoom-review]
aiLook: { hits: 0, verdict: pass, codes: [] }
artifacts:
  - packages/core/src/field/artifacts/visual-overview-light-desktop.png
  - packages/core/src/field/artifacts/visual-overview-light-tablet.png
  - packages/core/src/field/artifacts/visual-overview-light-mobile.png
  - packages/core/src/field/artifacts/visual-overview-dark-desktop.png
  - packages/core/src/field/artifacts/visual-overview-dark-tablet.png
  - packages/core/src/field/artifacts/visual-overview-dark-mobile.png
  - packages/core/src/field/artifacts/visual-playground-zoom200.png
  - packages/core/src/field/artifacts/visual-playground-320.png
  - packages/core/src/field/artifacts/visual-overview-reduced-motion.png
  - packages/core/src/field/artifacts/visual-summary.json
  - packages/core/src/field/artifacts/focus-required-light.png
  - packages/core/src/field/artifacts/focus-required-dark.png
  - packages/core/src/field/artifacts/focus-form-submit-error-light.png
  - packages/core/src/field/artifacts/focus-form-submit-error-dark.png
  - packages/core/src/field/artifacts/ax-tree-all-stories.json
  - packages/core/src/field/artifacts/live-smoke-chrome.txt
  - packages/core/src/field/artifacts/visual-counter-light-desktop.png
  - packages/core/src/field/artifacts/visual-counter-light-tablet.png
  - packages/core/src/field/artifacts/visual-counter-light-mobile.png
  - packages/core/src/field/artifacts/visual-counter-dark-desktop.png
  - packages/core/src/field/artifacts/visual-counter-dark-tablet.png
  - packages/core/src/field/artifacts/visual-counter-dark-mobile.png
  - packages/core/src/field/artifacts/visual-counter-focus-near-light.png
  - packages/core/src/field/artifacts/visual-counter-focus-near-dark.png
  - packages/core/src/field/artifacts/visual-counter-320.png
  - packages/core/src/field/artifacts/visual-counter-zoom200.png
  - packages/core/src/field/artifacts/counter-behaviour-chromium.txt
  - packages/core/src/field/artifacts/counter-behaviour-chromium-2.txt
  - packages/core/src/field/artifacts/counter-stale-state.txt
  - packages/core/src/field/artifacts/counter-edge-overflow.txt
  - packages/core/src/field/artifacts/qa-scripts/counter.mjs
  - packages/core/src/field/artifacts/qa-scripts/counter3.mjs
  - packages/core/src/field/artifacts/qa-scripts/counter4.mjs
  - packages/core/src/field/artifacts/qa-scripts/edge.mjs
  - packages/core/src/field/artifacts/counter-run4-chromium.txt
  - packages/core/src/field/artifacts/counter-run4-lifecycle.txt
  - packages/core/src/field/artifacts/counter-behaviour-run4-a.txt
  - packages/core/src/field/artifacts/counter-behaviour-run4-b.txt
  - packages/core/src/field/artifacts/qa-minilog-entry-field-log-13.md
  - packages/core/src/field/artifacts/over-limit-hidden-run5.txt
  - packages/core/src/field/artifacts/counter-run5-chromium.txt
  - packages/core/src/field/artifacts/counter-run5-lifecycle.txt
  - packages/core/src/field/artifacts/counter-run5-edge.txt
  - packages/core/src/field/artifacts/axe-overlimit-run5.txt
  - packages/core/src/field/artifacts/visual-overlimit-light-desktop.png
  - packages/core/src/field/artifacts/visual-overlimit-light-tablet.png
  - packages/core/src/field/artifacts/visual-overlimit-light-mobile.png
  - packages/core/src/field/artifacts/visual-overlimit-dark-desktop.png
  - packages/core/src/field/artifacts/visual-overlimit-dark-tablet.png
  - packages/core/src/field/artifacts/visual-overlimit-dark-mobile.png
  - packages/core/src/field/artifacts/visual-overlimit-320.png
  - packages/core/src/field/artifacts/visual-overlimit-320-dark.png
  - packages/core/src/field/artifacts/visual-overlimit-zoom200.png
  - packages/core/src/field/artifacts/visual-overlimit-zoom200-dark.png
  - packages/core/src/field/artifacts/visual-overlimit-hidden-light-focus.png
  - packages/core/src/field/artifacts/visual-overlimit-hidden-dark-focus.png
  - packages/core/src/field/artifacts/qa-scripts/over-hidden.mjs
  - packages/core/src/field/artifacts/qa-scripts/shots-overlimit.mjs
  - packages/core/src/field/artifacts/qa-scripts/axe-overlimit.mjs
  - packages/core/src/field/artifacts/qa-minilog-entry-field-log-15.md
  - packages/core/src/field/artifacts/visual-group-light-desktop.png
  - packages/core/src/field/artifacts/visual-group-light-tablet.png
  - packages/core/src/field/artifacts/visual-group-light-mobile.png
  - packages/core/src/field/artifacts/visual-group-dark-desktop.png
  - packages/core/src/field/artifacts/visual-group-dark-tablet.png
  - packages/core/src/field/artifacts/visual-group-dark-mobile.png
  - packages/core/src/field/artifacts/visual-group-light-320.png
  - packages/core/src/field/artifacts/visual-group-dark-320.png
  - packages/core/src/field/artifacts/visual-group-light-zoom200.png
  - packages/core/src/field/artifacts/visual-group-dark-zoom200.png
  - packages/core/src/field/artifacts/visual-group-light-reduced-motion.png
  - packages/core/src/field/artifacts/visual-group-light-rtl.png
  - packages/core/src/field/artifacts/visual-group-dark-rtl.png
  - packages/core/src/field/artifacts/visual-group-light-focus.png
  - packages/core/src/field/artifacts/visual-group-dark-focus.png
  - packages/core/src/field/artifacts/visual-group-long-320-light.png
  - packages/core/src/field/artifacts/visual-group-long-320-dark.png
  - packages/core/src/field/artifacts/group-submit-error-light.png
  - packages/core/src/field/artifacts/group-ax-tree-run6.txt
  - packages/core/src/field/artifacts/group-flow-run6.txt
  - packages/core/src/field/artifacts/group-extra-run6.txt
  - packages/core/src/field/artifacts/group-move-run6.txt
  - packages/core/src/field/artifacts/group-leak-run6.txt
  - packages/core/src/field/artifacts/axe-group-run6.txt
  - packages/core/src/field/artifacts/axe-overlimit-run6.txt
  - packages/core/src/field/artifacts/counter-run6-chromium.txt
  - packages/core/src/field/artifacts/counter-run6-lifecycle.txt
  - packages/core/src/field/artifacts/counter-run6-edge.txt
  - packages/core/src/field/artifacts/over-limit-hidden-run6.txt
  - packages/core/src/field/artifacts/run6-battery-field.txt
  - packages/core/src/field/artifacts/run6-battery-select.txt
  - packages/core/src/field/artifacts/run6-battery-input.txt
  - packages/core/src/field/artifacts/run6-battery-textarea.txt
  - packages/core/src/field/artifacts/run6-battery-button.txt
  - packages/core/src/field/artifacts/run6-story-runtime.txt
  - packages/core/src/field/artifacts/qa-scripts/group-tree.mjs
  - packages/core/src/field/artifacts/qa-scripts/group-flow.mjs
  - packages/core/src/field/artifacts/qa-scripts/group-extra.mjs
  - packages/core/src/field/artifacts/qa-scripts/group-move.mjs
  - packages/core/src/field/artifacts/qa-scripts/group-leak.mjs
  - packages/core/src/field/artifacts/qa-scripts/group-long.mjs
  - packages/core/src/field/artifacts/qa-scripts/axe-group.mjs
  - packages/core/src/field/artifacts/qa-scripts/shots-group.mjs
  - packages/core/src/field/artifacts/qa-scripts/over-hidden6.mjs
  - packages/core/src/field/artifacts/qa-scripts/asterisk.mjs
  - packages/core/src/field/artifacts/qa-minilog-entry-field-log-17.md
  - packages/core/src/field/artifacts/visual-run7-disabled-first-light.png
  - packages/core/src/field/artifacts/visual-run7-disabled-first-dark.png
  - packages/core/src/field/artifacts/run7-main.txt
  - packages/core/src/field/artifacts/run7-group-flow.txt
  - packages/core/src/field/artifacts/run7-group-extra.txt
  - packages/core/src/field/artifacts/run7-group-tree.txt
  - packages/core/src/field/artifacts/run7-group-leak.txt
  - packages/core/src/field/artifacts/run7-group-move.txt
  - packages/core/src/field/artifacts/run7-battery-field.txt
  - packages/core/src/field/artifacts/run7-battery-select.txt
  - packages/core/src/field/artifacts/run7-battery-input.txt
  - packages/core/src/field/artifacts/run7-battery-textarea.txt
  - packages/core/src/field/artifacts/run7-battery-checkbox.txt
  - packages/core/src/field/artifacts/run7-battery-button.txt
  - packages/core/src/field/artifacts/run7-story-runtime.txt
  - packages/core/src/field/artifacts/run7-sweep.txt
  - packages/core/src/field/artifacts/run7-over-hidden6.txt
  - packages/core/src/field/artifacts/run7-counter4.txt
  - packages/core/src/field/artifacts/run7-edge.txt
  - packages/core/src/field/artifacts/axe-group-run7.txt
  - packages/core/src/field/artifacts/axe-overlimit-run7.txt
  - packages/core/src/field/artifacts/axe-all-run7.txt
  - packages/core/src/field/artifacts/qa-scripts/run7.mjs
  - packages/core/src/field/artifacts/qa-scripts/axe-all.mjs
  - packages/core/src/field/artifacts/qa-scripts/shots-run7.mjs
  - packages/core/src/field/artifacts/qa-minilog-entry-field-log-19.md
  - packages/core/src/field/artifacts/run8-radio.txt
  - packages/core/src/field/artifacts/run8-run7.txt
  - packages/core/src/field/artifacts/run8-group-flow.txt
  - packages/core/src/field/artifacts/run8-group-extra.txt
  - packages/core/src/field/artifacts/run8-group-tree.txt
  - packages/core/src/field/artifacts/run8-group-leak.txt
  - packages/core/src/field/artifacts/run8-group-move.txt
  - packages/core/src/field/artifacts/run8-battery-field.txt
  - packages/core/src/field/artifacts/run8-battery-select.txt
  - packages/core/src/field/artifacts/run8-battery-checkbox.txt
  - packages/core/src/field/artifacts/run8-battery-radio.txt
  - packages/core/src/field/artifacts/run8-story-runtime.txt
  - packages/core/src/field/artifacts/axe-radio-run8.txt
  - packages/core/src/field/artifacts/visual-run8-radio-error-light.png
  - packages/core/src/field/artifacts/visual-run8-radio-error-dark.png
  - packages/core/src/field/artifacts/qa-scripts/radio8.mjs
  - packages/core/src/field/artifacts/qa-scripts/axe-radio8.mjs
  - packages/core/src/field/artifacts/qa-minilog-entry-field-log-21.md
  - packages/core/src/field/artifacts/axe-all-run9.txt
  - packages/core/src/field/artifacts/axe-run9-states.txt
  - packages/core/src/field/artifacts/qa-minilog-entry-field-log-24.md
  - packages/core/src/field/artifacts/qa-scripts/axe-run9.mjs
  - packages/core/src/field/artifacts/qa-scripts/run9-select.mjs
  - packages/core/src/field/artifacts/qa-scripts/run9.mjs
  - packages/core/src/field/artifacts/qa-scripts/shots-run9.mjs
  - packages/core/src/field/artifacts/run9-battery-checkbox.txt
  - packages/core/src/field/artifacts/run9-battery-field.txt
  - packages/core/src/field/artifacts/run9-battery-radio.txt
  - packages/core/src/field/artifacts/run9-battery-select.txt
  - packages/core/src/field/artifacts/run9-counter4.txt
  - packages/core/src/field/artifacts/run9-edge.txt
  - packages/core/src/field/artifacts/run9-group-extra.txt
  - packages/core/src/field/artifacts/run9-group-flow.txt
  - packages/core/src/field/artifacts/run9-group-leak.txt
  - packages/core/src/field/artifacts/run9-group-move.txt
  - packages/core/src/field/artifacts/run9-group-tree.txt
  - packages/core/src/field/artifacts/run9-main.txt
  - packages/core/src/field/artifacts/run9-over-hidden6.txt
  - packages/core/src/field/artifacts/run9-radio8.txt
  - packages/core/src/field/artifacts/run9-run7.txt
  - packages/core/src/field/artifacts/run9-selection.txt
  - packages/core/src/field/artifacts/run9-story-runtime.txt
  - packages/core/src/field/artifacts/run9-sweep.txt
  - packages/core/src/field/artifacts/visual-run9-group-dark-mobile.png
  - packages/core/src/field/artifacts/visual-run9-group-dark-mobile320.png
  - packages/core/src/field/artifacts/visual-run9-group-dark-tablet.png
  - packages/core/src/field/artifacts/visual-run9-group-dark.png
  - packages/core/src/field/artifacts/visual-run9-group-focus-dark.png
  - packages/core/src/field/artifacts/visual-run9-group-focus-light.png
  - packages/core/src/field/artifacts/visual-run9-group-forced-colors-dark.png
  - packages/core/src/field/artifacts/visual-run9-group-forced-colors-light.png
  - packages/core/src/field/artifacts/visual-run9-group-light-mobile.png
  - packages/core/src/field/artifacts/visual-run9-group-light-mobile320.png
  - packages/core/src/field/artifacts/visual-run9-group-light-tablet.png
  - packages/core/src/field/artifacts/visual-run9-group-light.png
  - packages/core/src/field/artifacts/visual-run9-group-required-320.png
  - packages/core/src/field/artifacts/visual-run9-group-required-rtl.png
  - packages/core/src/field/artifacts/visual-run9-group-required-selected.png
  - packages/core/src/field/artifacts/visual-run9-group-required-textspacing.png
  - packages/core/src/field/artifacts/visual-run9-group-required-textzoom200.png
  - packages/core/src/field/artifacts/visual-run9-group-required-zoom200.png
  - packages/core/src/field/artifacts/visual-run9-group-required-zoom400.png
  - packages/core/src/field/artifacts/visual-run9-overlimit-dark-desktop.png
  - packages/core/src/field/artifacts/visual-run9-overlimit-dark-mobile.png
  - packages/core/src/field/artifacts/visual-run9-overlimit-light-desktop.png
  - packages/core/src/field/artifacts/visual-run9-overlimit-light-mobile.png
  - packages/core/src/field/artifacts/run10-required-label.txt
  - packages/core/src/field/artifacts/run10-battery-field.txt
  - packages/core/src/field/artifacts/run10-story-runtime.txt
  - packages/core/src/field/artifacts/ax-tree-all-stories-run10.json
  - packages/core/src/field/artifacts/qa-scripts/run10.mjs
dod: [C7, C8, C9, C10, C11, C13, C14, C15, C17, C18, C19, C20, C22, C23, C30, C31, C32, C33]
findings:
  - id: field-qa-1
    type: improvement
    category: a11y
    source: "judgement · slots[default] · behavior[1] · flags[shadow-wiring]"
    observed: "The block's original wiring (<label for> and aria-describedby) cannot work across the shadow boundary, so the field wires the control through its public API (accepted by the designer; the block now says so). Its weak link was aria-description, ARIA 1.3. Safari with VoiceOver passed on 2026-10-20 (field-qa-7); Chrome with VoiceOver found two further problems in the wiring, now fixed (field-qa-9)."
    expected: "The control's accessible name is the label and its description is the message, announced once, in every browser and screen reader the system targets."
    fix: "Accepted as built. The light-DOM fallback is not needed. The screen-reader gate is closed on the evidence recorded under field-qa-7 and field-qa-9 (2026-10-23); NVDA and Firefox were not run."
    ac: [field-a11y-2, field-a11y-3, field-a11y-4, field-a11y-13, field-cmp-5, field-cmp-7, field-cmp-8]
    where: { file: "packages/core/src/field/ds-field.ts" }
  - id: field-qa-2
    type: improvement
    category: a11y
    source: "a11y.states · SC 3.3.1 · SC 4.1.2"
    observed: "First built with aria-required only, because Chromium reports a natively required select as invalid: true from page load. The designer ruled that required must enforce. Field now sets required and aria-required on the control; ds-select reports value-missing through ElementInternals (an empty required select blocks its form and takes focus on a failed submit) and shows it, as aria-invalid and the error border, only once it has been left, changed or a submit has failed. The native select no longer carries the native required attribute, which is what made Chromium report it invalid on load."
    expected: "An empty required field blocks submission and is not reported invalid before interaction."
    fix: "Resolved in field-log-2 / select-log-5 and asserted in real Chromium: not invalid on load (attributes and tree), blocked real submit with focus on the select, then invalid in the tree and the error colour, cleared by choosing a value, shown after tabbing past it."
    ac: [field-int-3, field-int-9, field-a11y-4]
  - id: field-qa-3
    type: improvement
    category: a11y
    source: "SC 4.1.3 Status Messages"
    observed: "A newly shown error is not announced by the field. The designer ruled this form-level: the field has no role and no live region, and the form validates on submit and moves focus to the first invalid field or an error summary."
    expected: "An error that appears after a submit reaches a screen-reader user."
    fix: "Resolved as a rule, not as code: asserted that the field has no role or live region (field-a11y-12), documented in field.mdx (Announcing errors); the full pattern goes on the WithForm docs page later. The control does take focus on a failed submit."
    ac: [field-a11y-12]
  - id: field-qa-4
    type: improvement
    category: drift
    source: "11 §5 · 06 flags"
    observed: "The Figma side was fixed by the designer (meta rows, anatomy and a11y prose, the block). Select's select-cmp-8, select-a11y-2 and the manual note of select-a11y-6 described a parent that did not exist; fixed in the repo (select.ac.md and the two hints in select.spec.json). Still open: the 12 · Changelog headline, which is the designer's, and Select's spec a11y.accessibleName still says the name comes from ds-field's <label for>, which is the Figma block's wording and is left for its next Read."
    expected: "The Figma changelog headline matches CHANGELOG.md's latest entry (11 §5, C35)."
    fix: "The designer writes the headline from field-log-2; Select's block wording is corrected at its next Read."
    drift: { kind: screen, figma: "253:1564 · 12 · Changelog", code: "packages/core/src/field/CHANGELOG.md", proposed: "Headline from field-log-2.", breaking: false }
  - id: field-qa-5
    type: improvement
    category: rule
    source: "W13-W14 Code Connect dry-run"
    observed: "field.figma.ts leaves a placeholder where the control goes: the control is an exposed nested instance, not a property, and the harness does not model findInstance. Accepted by the designer. Tier 1 passes (34 drift tests, 8 of them Field mutation cases); Dev Mode rendering is not verifiable on this plan."
    expected: "Code Connect Tier 1 passes for Field in CI."
    fix: "Accepted as built."
  - id: field-qa-6
    type: improvement
    category: ux
    source: "judgement · props[show-message]"
    observed: "show-message defaults to true and an HTML boolean attribute cannot default true and be switched off by absence, so it reads the string 'false'. The designer ruled that the row also renders only when message has text, with show-message=false able to force-hide it; the code already did both."
    expected: "A hidden row reserves no space and the control loses its description."
    fix: "Accepted as built; the spec note now says it. A hide-message attribute would be the HTML idiom but the spec fixes the name."
    ac: [field-int-2]
  - id: field-qa-7
    type: improvement
    category: a11y
    source: "flags[shadow-wiring] · SC 4.1.2"
    observed: "Safari with VoiceOver, run by the designer on 2026-10-20 against the live Storybook at b222a88, Required story. With a value chosen: 'United States, Country, Choose where we ship your order., required, collapsed, pop up button'. First Tab after load, empty: 'United States, Country, Choose where we ship your order., required, collapsed, pop up button, has keyboard focus' (the value is from the designer's own earlier selection in that tab). So the value, the name from the label, the description from the message (aria-description is read in Safari), required and the role are all read."
    expected: "VoiceOver in Safari reads the helper text when the select is focused."
    fix: "PASSED. Manual, recorded with the captions and the date; the light-DOM fallback is not needed. One further caption, after touching and leaving the select empty, added 'invalid data' while the field still described it with the helper text: that is field-qa-8, resolved below. Gate closed on 2026-10-23 on this evidence: (1) the Safari + VoiceOver captions above, which established that VoiceOver reads the name and the aria-description through the public-property wiring, the open technical risk; (2) the live site at 3de7086 driven with real keys through Claude in Chrome and read through the shadow roots: Required, Tab in (focus DS-SELECT>SELECT, aria-label 'Country', aria-description 'Choose where we ship your order.', aria-required true, no aria-invalid, no aria-* on the host, blue focus border); Form Submit, empty submit (focus back on the inner select, aria-invalid true, aria-description 'Choose a country', red border, icon and message together, no native popup); Form Submit, choose Mexico and resubmit (error cleared, helper text back); Form Submit Fallback, empty submit (aria-invalid true, aria-description 'Please select an item in the list.' in the field's own line, no popup); (3) the full-tree Chromium batteries, Field 55/55. Not re-heard: VoiceOver's spoken output after the Chrome-duplicate and popup fixes."
    ac: [field-a11y-3, field-a11y-4, field-cmp-7]
  - id: field-qa-8
    type: improvement
    category: ux
    source: "behavior[3] · SC 1.4.1"
    observed: "An empty required select that had been tabbed past turned its border to the error colour and was reported invalid while the field still showed its helper text: the visible cue was the border alone, and Safari with VoiceOver confirmed it ('required, invalid data'). The designer ruled: error appears together, on submit."
    expected: "Border, icon and message always appear together (SC 1.4.1)."
    fix: "Resolved. Inside a field the control shows no error of its own: the field sets in-field on it and the select shows aria-invalid and the error border only when invalid is set, which the form does after a failed submit, together with the message. A standalone select keeps its blur, change and failed-submit behaviour. Asserted in Chromium with a real form and the Form Submit story: touching or a failed submit alone shows nothing; setting invalid and the message shows border, icon, message and aria-invalid together on one node; choosing a value clears them together."
    ac: [field-int-9, field-int-10, field-a11y-7, field-a11y-13]
  - id: field-qa-9
    type: bug
    severity: major
    category: a11y
    source: "SC 4.1.2 · SC 3.3.1"
    observed: "Chrome with VoiceOver on the Required story (b222a88), first Tab after load: the select was announced correctly (name, description, required, not invalid) and then an ancestor 'group' repeated the name and description and said 'invalid data'. My batteries only read the native select, so they never saw it. Reproduced in Chromium's full accessibility tree: the ds-select host was a generic node named by the field's aria-label and aria-description attributes, and invalid: true from its ElementInternals validity (value-missing from first render, which is what blocks the form)."
    expected: "Exactly one named node, no node invalid before a failed submit, the form still blocked."
    fix: "Fixed in two parts, each isolated in the browser first. (1) The field sets the name, description and required state through the control's properties, not as attributes on its host: on a ds-select they are plain properties, so the host has no name or description and the browser drops it from the tree, which removes both the group and the invalid state in this context. On a native element the property reflects to the attribute, which is what it needs. (2) ds-select tells the browser through ElementInternals.ariaInvalid that the host is not invalid, without a DOM attribute and without touching the validity, so a named host (a consumer's own aria-label) is not exposed as invalid either; requestSubmit() is still blocked. The full tree is now asserted from the page root down: one node named by the label and one described by the message, none invalid on load or after touching, one invalid node after the form sets invalid, no ARIA attribute on the host. Accepted by the designer on 2026-10-23 on the evidence listed under field-qa-7, not on a re-hearing of VoiceOver after this fix (see the manual section)."
    repro: "Open Storybook › Atoms/Field › Required at b222a88 in Chrome with VoiceOver on and press Tab once after load: the select is announced, then a second node, 'Country, Choose where we ship your order., invalid data, group'. In Chromium's full accessibility tree (CDP Accessibility.getFullAXTree) the ds-select host is a generic node named 'Country', described 'Choose where we ship your order.', with invalid: true, beside the combobox."
    ac: [field-a11y-13, field-cmp-8]
    where: { file: "packages/core/src/select/ds-select.ts" }
  - id: field-qa-10
    type: improvement
    category: a11y
    source: "SC 4.1.2"
    observed: "A standalone ds-select named with an aria-label attribute on its host was exposed by Chromium as a second named node beside the native select, which is how Select's own stories named it. Fixing it showed that a <label for> does the same: the Playground story used a real label for, and its host was named 'Country' too. The statement in the previous pass, that naming a standalone select with a label for avoids it, was wrong."
    expected: "A standalone select is announced once."
    fix: "Resolved by documentation, stories and a warning, as the designer ruled, not by moving or stripping the consumer's attributes: every Select story now names its control through the ariaLabel property (the Playground's visible label is plain text), select.mdx says to use a ds-field or the property (and that an aria-label attribute and a label for both name the host), and ds-select warns once in the console when its host carries aria-label or aria-labelledby, as Button does for an icon-only button. The Select battery asserts that every story exposes exactly one named node per select and no named wrapper (11 stories)."
    ac: [select-a11y-1]
  - id: field-qa-11
    type: improvement
    category: drift
    source: "06 §spec-block"
    observed: "The block was inconsistent with itself (the required note said the error shows after a touch, a behaviour line said it never does inside a Field) and did not name in-field in the slot note. The designer fixed both in Figma and reworded two more lines to public properties."
    expected: "The block states one behaviour."
    fix: "Resolved: field.spec.json was regenerated by a Read of the block (twice this pass: the contradictions, then the popup ruling), and its diff is the block's own changes."
    drift: { kind: screen, figma: "253:2041 · 08 · Spec", code: "packages/core/src/field/field.spec.json", proposed: "None: the spec now matches the block.", breaking: false }
  - id: field-qa-12
    type: improvement
    category: a11y
    source: "behavior[4] · SC 3.3.1"
    observed: "On a failed submit Chrome also showed its own validation popup, 'Please select an item in the list.', on top of the field's error line, and a screen reader could announce it as well, two error messages in different words (found by the designer on the live site, in Chrome through the extension). Cancelling the control's invalid event removes the popup but also cancels the browser's own move of focus to the first invalid control."
    expected: "Inside a Field the popup never shows, focus still goes to the first invalid control, and the field shows one error."
    fix: "Resolved as ruled. The field prevents its own control's invalid event, focuses the first invalid control in the form itself, and, after the task that failed the submit, goes into Error: with the form's invalid and message if the form set them, otherwise with the control's localized validationMessage (the browser's text, not the field's) with the icon, border and aria-invalid. The decision is deferred until after the whole dispatch (next animation frame, 100 ms backstop), so a form that sets its message in the same task has already won and the control's own text is never rendered or described first, whichever listener runs first (asserted for a capture listener on the form, a listener on the control, and a real click on a native submit button, which has microtask checkpoints between listeners). Choosing a value clears an error the field raised itself. Asserted in Chromium including pixels: the headless screenshot does draw the popup, so a real failed submit inside a field is compared with the same end state set by hand (identical), while a standalone ds-select differs."
    ac: [field-int-11, field-int-12, field-int-13, field-int-14]
  - id: field-qa-13
    type: improvement
    category: ux
    source: "judgement"
    observed: "Two limits of the fallback that come from the platform. First, calling checkValidity() or reportValidity() on an empty required control fires invalid too, so a framework that calls it to enable a submit button would put the field into Error with no submit. Second, in a form that mixes a field with a non-field control, focus goes to whichever invalid control comes first, which the field restores after the browser has moved it, but the browser's own popup for the non-field control still shows."
    expected: "Only a failed submit puts the field into Error."
    fix: "Ruled a platform limit by the designer and documented, one sentence each, in field.mdx (Announcing errors): checkValidity() and reportValidity() also put a field into Error, and a required control outside a field still gets the browser's own popup. No code. If the first ever bites, the field could listen for the form's submit and click instead, at the cost of missing a script requestSubmit()."
    ac: [field-int-12]
  - id: field-qa-14
    type: improvement
    category: a11y
    source: "08 §5"
    observed: "The Form Submit Fallback story, the one that shows the browser's own localized message in the field's error line, has never been heard with a screen reader. The designer's Safari captions cover Required and the earlier fixes; the Chrome checks on 2026-10-23 read attributes through the shadow roots, not VoiceOver's speech."
    expected: "VoiceOver reads the fallback message once, in the field's error line, with the control focused."
    fix: "Optional follow-up for the designer: a VoiceOver spot-check in Safari on Form Submit Fallback. NVDA and Firefox stay not run. Since the 2026-10-23 QA run the story has a Guidepup scenario (field.sr.json, form-submit-fallback) whose expectations nobody has heard yet; it was validated (dry run) and not run live, so the follow-up still stands."
    ac: [field-int-12, field-a11y-13]
  - id: field-qa-15
    type: improvement
    category: visual
    source: "judgement · Overview story"
    observed: "RESOLVED at 8d77033, checked on 2026-10-27 from the real rendered PNGs, all nine looked at. Original finding (2026-10-23): the Overview cells had no state captions, the fifth state wrapped alone onto a second row at 1440 px, and at 834 px two 320 px columns left a third of the width empty. Now: every cell has a caption under it (default, required, error, without message, disabled control), legible and not clipped in light and dark; at 1440 px all five states of each size sit in one row (sm, md, lg, three rows, no stranded cell); at 834 px they wrap 3 + 2 on an even grid with no overflow; at 390 px they stack one per row, caption under each; no horizontal overflow at any width (visual: 9/9 clear, 0 px); focus order and the accessibility tree are unchanged (15 focusable named selects, 3 invalid in Overview, none new from the figures)."
    expected: "An Overview a reviewer can read without knowing the order of the states (01 §4: nothing decorative, everything labelled)."
    fix: "Resolved by the builder in field.stories.ts (figure + figcaption per cell, responsive grid). Nothing further. A residual polish point is field-qa-17."
    where: { story: "Overview", device: desktop, file: "packages/core/src/field/field.stories.ts" }
  - id: field-qa-16
    type: improvement
    category: rule
    source: "kickoff/schemas/qa-report.schema.json · .claude/agents/component-qa.md · .claude/skills/qa-component/SKILL.md"
    observed: "RESOLVED (checked 2026-10-28: .claude/skills/qa-component/SKILL.md line 10 now says `build` or `change`). Earlier: PARTLY RESOLVED. ec741f7 changed .claude/agents/component-qa.md to the schema's enum (build, change, scheduled, manual), and 08 §6 already says the same. .claude/skills/qa-component/SKILL.md line 10 still tells the caller to pass the trigger as `build` or `fix`, so the skill and the agent it invokes disagree, and `fix` is not valid in the schema. This run used trigger: change as asked."
    expected: "The agent's, the skill's and the schema's vocabularies agree (08 §6)."
    fix: "Change line 10 of .claude/skills/qa-component/SKILL.md to `build` or `change`. A skill edit, so the builder's or the designer's, not QA's."
    where: { file: ".claude/skills/qa-component/SKILL.md" }
  - id: field-qa-17
    type: improvement
    category: visual
    source: "judgement · Overview story"
    observed: "RESOLVED (ruling A7, field-log-9; checked on 2026-10-28 from visual-overview-light-desktop.png and -dark-desktop.png: all five captions of a row sit on one baseline at 1440 px, the without-message caption included). Original finding: in the desktop Overview the state captions do not line up across a row: the 'without message' cell has no message row, so its caption sits directly under the select (y 129 / 304 / 487 px at 1440, against 157 / 332 / 515 px for its four neighbours), and at that height, in the slot where the others show the 14 px helper text, a 12 px caption could be read as the field's message. Seen in packages/core/src/field/artifacts/visual-overview-light-desktop.png and -dark-desktop.png. At tablet and mobile the same cell reads fine because each caption is under its own cell."
    expected: "One caption baseline per row so the captions read as labels of the cells, not as part of them (01 §4)."
    fix: "Optional, story only: put the captions above the cells, or let each figure fill its row height and anchor the caption to the bottom (align-self: end), or give the without-message cell a spacer. The component is unaffected."
    where: { story: "Overview", device: desktop, file: "packages/core/src/field/field.stories.ts" }

  - id: field-qa-18
    type: bug
    severity: major
    category: a11y
    source: "SC 4.1.2 Name, Role, Value · SC 3.3.1 Error Identification · AC field-int-16"
    link: https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html
    where: { story: "With Counter", mode: light, device: desktop, file: "packages/core/src/field/ds-field.ts" }
    observed: "RESOLVED (run 4, 2026-10-28, real Chromium with real keys; logs artifacts/counter-run4-chromium.txt and counter-run4-lifecycle.txt). A real click on a reset button took 14 / 10 back to 2 / 10 with the helper text back, no icon, the neutral counter colour, no invalid attribute and no aria-invalid, and the description 'Say a few words. 2 of 10 characters'. In the With Counter story, value = '' on the over-limit field gave 0 / 60, no Shorten line, not invalid, description 'Anything the courier should know. 0 of 60 characters'; value = 250 characters from code gave 250 / 200, invalid, 'Shorten by 50 characters'; 10 characters gave 10 / 200 valid. maxlength by property 10 to 100 to 1, by setAttribute to 50 and by removeAttribute (counter shows '19', no limit) all followed. Same for a ds-input. Lifecycle: counter turned off (no counter, helper only, nothing invalid from the field) and on again (reads the current state), five toggles, the field moved to another parent, the control replaced by another one (the old control no longer changes the field), 500 value sets in one task (ends on the last value), the field removed and values set on the orphan: no console or page error in any of them. Original finding (run 3, 2026-10-28): The counter reads the control's length and limit only when the field wires it and on an input, ds-input or ds-clear event (ds-field.ts handleEdit, readCount). A change to the control's value or maxlength that fires no event is never picked up. In a real Chromium page: a ds-textarea (maxlength 10) typed to 14 characters showed '14 / 10', the message 'Shorten by 4 characters' and invalid; form.reset() put the value back to 2 characters and the field still showed '14 / 10', the error line and invalid; setting maxlength to 100, then 1, changed nothing. In the With Counter story, textarea.value = '' on the over-limit field left 'Shorten by 10 characters', aria-invalid true and the description 'Shorten by 10 characters. 30 of 20 characters' on an empty textarea, and textarea.value = 'x'.repeat(10) on a field showing 215 / 200 left it at 215 / 200. Only the Clear button (ds-clear) refreshes it. Log: artifacts/counter-stale-state.txt, artifacts/counter-behaviour-chromium.txt (S5)."
    expected: "The count, the error line, the counter colour, the control's invalid state and its description follow the control's actual text, however it changed: 'deleting the excess clears all three' (field-int-16). A form that empties the box after sending, a form reset, or a framework that sets value (React `value`) must not leave a screen reader being told an empty box is invalid and must be shortened."
    repro: "Chromium, built Storybook › Atoms/Field › With Counter, in the page: put <form><ds-field counter label=Bio message=m><ds-textarea value=hi></ds-textarea></ds-field><button type=reset></button></form> on it, set textarea.maxlength = 10, type 12 characters (field goes to Error), press the reset button: the textarea holds 'hi' and the field still reads 14 / 10 with the error. Same with textarea.value = ''."
    fix: "Resolved by the builder (field-log-12): the field follows the control through a Lit ReactiveController added in wire() and removed in release(); AC field-int-18 with tests; Chromium checks in verify-textarea-browser.mjs (69/69). A control that is not a Lit element is counted from its input events only, as the builder logged; not exercised here."
    ac: [field-int-15, field-int-16]
    proposedAc: "field-int-18: given the counter is on and the field is over its limit, when the control's value is set from script or its form is reset to a text within the limit (or its maxlength is raised), then the count, the counter colour, the message, the control's invalid state and its description return to the within-limit state."
  - id: field-qa-19
    type: bug
    severity: minor
    category: responsive
    source: "SC 1.4.10 Reflow"
    link: https://www.w3.org/WAI/WCAG22/Understanding/reflow.html
    where: { story: "With Counter", device: mobile, file: "packages/core/src/field/ds-field.ts" }
    observed: "RESOLVED (run 4, 2026-10-28). artifacts/qa-scripts/edge.mjs at 320 px, field padded 130 px in: while it announces '11 characters over the limit' document scrollWidth stays 320 (it was 362) and the region is 162..288 px, inside the field; the shipped story also stays at 320; the Textarea battery asserts it too (a 16 character type into a maxlength-5 textarea late in a row, 0 px over). Original finding (run 3, 2026-10-28): The live region is `.announce { position: absolute; clip-path: inset(50%); white-space: nowrap }` with no width, no height and no positioned ancestor (.root has no position). It is off the screen visually but its text still takes layout width and counts toward the page's scrollable overflow. At 320 px with a field whose left edge is 130 px in, a '11 characters over the limit' announcement (the region 162..362 px) made documentElement.scrollWidth 362 against a clean 320 baseline: a horizontal scrollbar that appears only while the field announces. The shipped story does not show it (scrollWidth stays 320 there, also while announcing) because its fields start at the left edge; a field in a right-hand column, or at high zoom, does."
    expected: "No horizontal scroll at 320 px (SC 1.4.10); a visually hidden live region adds no layout width."
    repro: "Chromium, viewport 320 px: a ds-field counter with margin or padding-left 130 px and a ds-textarea maxlength 5; type 16 characters, wait 1.5 s; read document.documentElement.scrollWidth (362). Script and output: artifacts/qa-scripts/edge.mjs, artifacts/counter-edge-overflow.txt."
    fix: "Resolved by the builder (field-log-12): the root is position relative and the live region is inset 0, max-inline-size 100%, overflow hidden; AC field-rsp-2."
    ac: [field-a11y-14]
    proposedAc: "field-rsp-2: given the counter is announcing and the field sits in the right part of a 320 px page, when the announcement is shown, then the page has no horizontal scroll."
  - id: field-qa-20
    type: bug
    severity: major
    category: rule
    source: "AGENTS.md R23 · 11 mini log"
    where: { file: "packages/core/src/field/CHANGELOG.md" }
    observed: "RESOLVED (run 4, 2026-10-28). git diff --numstat on packages/core/src/field/CHANGELOG.md shows 54 additions and 0 deletions against HEAD (this run's entry added later: 66 and 0), so nothing from HEAD was lost; field-log-1 to -9 are intact, field-log-10 (the counter), -11 (QA third run), -12 (the fixes) and this run's field-log-13 on top; all 13 entries validate against mini-log.schema.json. Original finding (run 3, 2026-10-28): In the working tree packages/core/src/field/CHANGELOG.md is 0 bytes (last written 18:27 on 2026-10-28); `git diff --stat` shows 149 lines deleted, and HEAD holds 32131 bytes with entries field-log-1 to field-log-9. The entry for the counter change that the caller names, field-log-10, exists nowhere in the repo (grep over the working tree finds no 'field-log-10'). So the history is gone from the working tree and this change has no mini-log entry. Input's and Textarea's logs are intact."
    expected: "Every change to packages/* appends an entry and the log keeps its history (R23)."
    repro: "wc -c packages/core/src/field/CHANGELOG.md; git diff --stat packages/core/src/field/CHANGELOG.md; git show HEAD:packages/core/src/field/CHANGELOG.md | wc -c."
    fix: "Resolved: restored from HEAD by the builder. The CI idea in proposedAc (a changelog under packages/* may only gain lines) is still a good guard and is left to the designer."
    ac: []
    proposedAc: "A check in CI or the pre-commit that a CHANGELOG.md changed under packages/* only by additions (no deleted lines) would have caught this."
  - id: field-qa-21
    type: improvement
    category: a11y
    source: "SC 4.1.3 Status Messages · judgement (field-log-10 unreviewed decision: thresholds)"
    observed: "RESOLVED for the first edge (run 4, 2026-10-28, real keys, counter-run4-chromium.txt). 205 characters typed, then select all and Delete: the live region says 'Within the limit' once, after the pause, and typing five more characters afterwards says nothing; a form reset from over the limit says it once; 205 to 185 says '15 characters left' and 201 to 200 says 'No characters left' (the band's own number, as before). The thresholds of run 3 still behave (179 of 200 nothing; 180 '20 characters left' once; 200 'No characters left'). Original finding (run 3, 2026-10-28): Judged against real Chromium typing (artifacts/counter-behaviour-chromium.txt). The thresholds work as built: 179 characters of 200 typed one key at a time, nothing announced; at 180 '20 characters left' once, 0.7 s after the last key nothing, 1.4 s after it said; five more keys, nothing; 200 'No characters left'; 201 '1 character over the limit'; 205 '5 characters over the limit'; 45 characters typed without pausing across the limit, nothing during, one '15 characters over the limit' after the pause; no console errors. The size of the near band (a tenth of the limit, at most 20, at least 1: 20 of 200, 6 of 60, 1 of 12) and the one second pause are sensible. Two edges: (1) when the text comes back under the limit by more than one character (select and delete, a Clear) nothing is said, the live region is emptied, so the user is never told the error has gone; in the 'near' and 'zero' bands the numbers are said, in the 'none' band silence. (2) Inside the over band the field speaks again after every pause longer than a second ('61 characters over the limit', then '62 ...'), which is useful while shortening and a little chatty while typing on."
    expected: "A status message when the error goes away (SC 4.1.3 covers a change of state the user needs to know), and the over band re-announcing sparingly."
    fix: "The first edge is fixed by the builder (field-log-12). The second edge, the over band repeating ('61 characters over the limit', then '62 ...') after every pause longer than a second, is unchanged (counter-behaviour-run4-a.txt) and stays the designer's call: optional, only when the shortfall changed by 5 or more."
    ac: [field-a11y-14]
  - id: field-qa-22
    type: improvement
    category: drift
    source: "field-a11y-12 · field.mdx 'Announcing errors' · SC 4.1.3"
    observed: "RESOLVED (run 4, 2026-10-28, read in the files). field.ac.md field-a11y-12 now says 'unless counter is set, no live region (the counter's announces the count, never an error)', its test title ends '(without counter)', and field.mdx line 99 says 'unless counter is set, no live region ... the counter's announces the count at thresholds and never an error', which agrees with the Character counter section. Original finding (run 3, 2026-10-28): field-a11y-12 (Then: 'the field has no role and no live region'), its unit test ('no role, no live region anywhere in it', which still passes because it mounts without counter) and field.mdx line 99 ('it has no role and no live region') state this without qualification, while field.mdx's own Character counter section says the field has a polite live region when counter is set (and field-a11y-14 demands one). The two statements now contradict each other on the same page."
    expected: "One consistent account: the field announces no error by itself, and with counter set it announces the count at thresholds."
    fix: "Resolved by the builder (field-log-12). Nothing further."
    ac: [field-a11y-12, field-a11y-14]
    drift: { kind: spec, figma: "253:2041 · 08 · Spec", code: "packages/core/src/field/field.ac.md · field.mdx", proposed: "Qualify 'no live region' with 'unless counter is set'.", breaking: false }
  - id: field-qa-23
    type: improvement
    category: ux
    source: "SC 1.4.1 Use of Color · SC 3.3.1"
    observed: "RESOLVED (run 5, 2026-11-06, real Chromium with real keys; artifacts/over-limit-hidden-run5.txt). Ruled by the designer 2026-11-04 (show-message hides helper text, never an error) and built in field-log-14 (rowMessage in ds-field.ts, field-int-19, spec precedence[2]). The new story renders 'Shorten by 60 characters' with the alert-circle icon (aria-hidden), the red counter '120 / 60' and the red border together, in both modes, and the control's description is 'Shorten by 60 characters. 120 of 60 characters' (once, no helper text). Walking down with Backspace: 61 / 60 shows 'Shorten by 1 character'; at 60 / 60 the row goes away, the counter stays neutral, aria-invalid is gone and the description is '60 of 60 characters'; typing one more brings the row back. The form's own message wins (invalid + message gives the form's sentence with the icon; invalid with an empty message falls back to 'Shorten by n'). Original finding (run 3): with show-message=false and the counter over its limit only a red counter showed, with no icon and no line saying what to do."
    expected: "Over the limit the cue is more than colour and says what to do (field-int-16: icon and message)."
    fix: "Resolved by the builder (field-log-14) as ruled. Nothing further."
    ac: [field-int-16, field-int-19]
  - id: field-qa-24
    type: improvement
    category: content
    source: "SC 2.4.6 Headings and Labels · judgement · field.stories.ts WithCounter"
    observed: "RESOLVED (run 4, 2026-10-28, from the full tree). The With Counter tree now has textbox 'Delivery notes', textbox 'Gate and directions', textbox 'Nickname' and the Clear button: three distinct names; the over-limit description reads 'Shorten by 60 characters. 120 of 60 characters'. Original finding (run 3, 2026-10-28): In the With Counter story two controls are both named 'Delivery notes' (the tree: textbox|Delivery notes|... twice), one of them the over-limit example. A reader of the page or a screen reader user cannot tell them apart. The description of the over case also reads 'Shorten by 60 characters. 120 of 60 characters'."
    expected: "Distinct labels for distinct controls on one page; real, plausible content (01 §4)."
    fix: "Story only: label the second 'Gate and building notes' or similar."
  - id: field-qa-25
    type: improvement
    category: rule
    source: "08 §7 · Q13 · K11"
    observed: "PARTLY RESOLVED (run 4, 2026-10-28). (1) Lit warning: vitest on src/field, src/textarea and src/input (318 tests) prints nothing at all, no 'scheduled an update after an update completed'; the Storybook build is a production build, so only vitest can show it. (2) Real-browser coverage: verify-textarea-browser.mjs is 69/69 (was 61) and now types with real keys: no announcement per key, nothing before the pause, '1 character left' after it, over the limit with icon, border and announcement, deleting the excess, form.reset(), value and limit set from code, emptying from code, an announcement at 320 px not scrolling the page, and 'Within the limit' once; verify-field-browser.mjs checks the counter wiring. (3) Still missing: field.sr.json has no With Counter scenario (git shows it unchanged), so the VoiceOver run, when un-parked, would not hear the counter. Original finding (run 3, 2026-10-28): Coverage of the new behaviour is lighter in the real browser than in happy-dom: verify-field-browser.mjs has two counter checks (structure, tabular figures, hidden count, description; message hidden) and none types, crosses a threshold, goes over the limit, resets or runs the live region with real timers; those are in field.test.ts with fake timers only. field.sr.json has no scenario for the With Counter story, so the held VoiceOver run would not hear the counter at all. Separately, vitest prints Lit's 'scheduled an update after an update completed' warning for ds-field (field-int-14, field-int-16) and ds-textarea: wire() runs in updated() and readCount() sets the length and limit state there. Run 5 (2026-11-06): vitest on src/field, src/input and src/textarea (346 tests) again prints no Lit warning; the Field battery is 61/61 (two new checks for field-int-19). The remainder is unchanged and now also covers the Over Limit, Message Hidden story: field.sr.json has no scenario for the counter or for it (VoiceOver parked, ruling A4)."
    expected: "Each testable AC proven in the layer that can see it (field-a11y-14 needs a live region and a timer; field-qa-18 needs a real reset)."
    fix: "Add to the Chromium battery: type to 20 left, assert one announcement after the pause and none per key; over the limit; form.reset(); programmatic value. Add a with-counter scenario to field.sr.json for when the VoiceOver run is un-parked (focus the first field, type to 180, expect '20 characters left' once, plus the description on focus). Move the count read out of updated() (willUpdate or the event handler) to silence the Lit warning."
  - id: field-qa-26
    type: improvement
    category: ac
    source: "spec props[group] · stateModel · matrix (6 group cells) · known open item"
    observed: "RESOLVED (run 6, 2026-11-06): built with Checkbox in field-log-16 (fieldset and legend, field-int-20 to -22, story Group, Code Connect Group mapped); judged in field-qa-29 to -35 and the sixth run below. Original finding: Group mode (fieldset with a legend, props[group], six matrix cells, one behaviour line) is in the spec and the Figma block and is not built; there is no group AC and no Group story, and code connect leaves Group unmapped on purpose. Reported as a known open item, as instructed, not as a failure."
    expected: "Built with Checkbox (rulings of 2026-10-27, build order)."
    fix: "None now. When Checkbox lands: ACs for the fieldset and legend, required as at-least-one, one message per group, no counter; a story; the matrix cells; Code Connect mapping."
  - id: field-qa-27
    type: improvement
    category: rule
    source: "judgement · field-log-14 decision (tradeoff) · field-int-19"
    observed: "The mini log (field-log-14) says that with show-message off the row appears over the limit \"so the control below it moves by one row at that moment\". Measured in real Chromium (over-limit-hidden-run5.txt, content below the field read before and after crossing the limit with real Backspace keys): it does not move. At a container of 320 and 256 px the content below moved 0 px in both directions (field height 141 px over and under), because the counter already keeps the status row at one line, so the error line takes the place of nothing. It moves by one row (20 px) only when the error line no longer fits beside the counter and wraps: at 240 px and 180 px (statusH 20 to 40), and by 60 px at 140 px (4 lines). Nothing clips or overlaps at any width; scrollWidth stays 320 at a 320 px viewport (visual-overlimit-320.png)."
    expected: "The logged tradeoff describes what the component does."
    fix: "Correct the decision wording in field-log-14 (or a later entry): no shift at 256 px and wider, one row when the line wraps in a narrow container. No code change. Optionally add the 0 px result as a criterion under field-int-19 if the designer wants the no-shift promise kept."
    ac: [field-int-19]
  - id: field-qa-28
    type: improvement
    category: drift
    source: "field.spec.json props[show-message].note · stateModel.precedence[2] · field.mdx"
    observed: "props[show-message].note in field.spec.json still reads 'show-message=false force-hides it', with no exception, while precedence[2] in the same spec, field.mdx (lines 51 and 125), field-int-19 and the code say that over the limit the error line is shown anyway. Only the spec prop note lacks the exception; since the spec is a parse of the 08 block, the sentence is the block's."
    expected: "One statement of the behaviour across the prop note, the precedence list and the docs."
    fix: "The designer adds 'except an error over the counter's limit' to the show-message note in the 08 block; the next Read brings it into the spec. No code change."
    ac: [field-int-2, field-int-19]
    drift: { kind: spec, figma: "253:2041 · 08 · Spec", code: "packages/core/src/field/field.spec.json", proposed: "props[show-message].note: add the exception for an error over the counter's limit.", breaking: false }
  - id: field-qa-29
    type: bug
    severity: major
    category: a11y
    source: "AC field-int-22 \u00b7 designer ruling field-qa-2 (required must enforce) \u00b7 SC 3.3.1 Error Identification"
    where: {story: "Group", file: "packages/core/src/field/ds-field.ts"}
    observed: "RESOLVED (run 7, 2026-11-06, field-log-18): applyGroupValidity puts the custom error on the first checkbox that is not disabled. Real Chromium, real Enter on the submit button (run7-main.txt section 1, and the Checkbox battery check at verify-checkbox-browser.mjs:252): first disabled gives validationMessage on the second only, submit blocked, Error with Choose at least one, focus on the enabled box, Space clears it, the form submits, unchecking brings the error back to the enabled box only; second disabled behaves the same; all disabled submits (nothing can be checked); a first box disabled after mount still blocks, and re-enabled takes the error back on the first. Original finding: A required group whose first checkbox is disabled does not enforce at least one. applyGroupValidity (ds-field.ts) always puts the custom error on boxes[0]; a disabled ds-checkbox is barred from validation (willValidate false), so the error never reaches the form. Real Chromium, form with required group, none checked, real Enter on the submit button (group-extra-run6.txt, section D): first disabled, second enabled gives custom error on the first with willValidate=false, the form SUBMITS (handler ran once), no Error, no focus move. Second disabled, first enabled: blocked, Error, first focused (works). All disabled: submits (nothing can be checked, arguably right)."
    expected: "field-int-22: while none is checked the form blocks and the group goes into Error. The designer's ruling on required (field-qa-2) is that it enforces, for any option layout. A group with an unavailable first option is an ordinary layout."
    repro: "Chromium, built Storybook, in the Group story page mount <form><ds-field required label=T message=m><ds-checkbox name=t label=A disabled></ds-checkbox><ds-checkbox name=t label=B></ds-checkbox></ds-field><button type=submit>Save</button></form>; focus the button and press Enter: the submit event fires with nothing checked. Script: artifacts/qa-scripts/group-extra.mjs."
    fix: "Carry the custom error on the first option that can be validated (the first ds-checkbox that is not disabled), and when every box is disabled carry none. Add a unit test and a battery check with a disabled first option."
    ac: ["field-int-22"]
  - id: field-qa-30
    type: bug
    severity: minor
    category: a11y
    source: "SC 4.1.2 Name, Role, Value \u00b7 SC 3.3.2 Labels or Instructions \u00b7 field-int-20"
    where: {story: "Group", file: "packages/core/src/field/ds-field.ts"}
    observed: "RESOLVED (run 7, field-log-18): the option is documented (field.mdx) and ds-field warns once per field, in the console, for the first text input, select or textarea in a group with no aria-label, aria-labelledby or ariaLabel (run7-main.txt section 3): two unnamed inputs give one warning, four re-renders add none, a checkbox-only group, a single input, a named input and an ariaLabel set in the same task as the append give none, a select and a textarea give one. Axe still reports label on an unnamed input in a group (run7-group-extra.txt section C), by design: the author must name it. Residue: the once-flag is never reset and names only the first unnamed option, so a second unnamed option added later is silent; acceptable. Original finding: In group mode the field names the fieldset and never an option, which is right for a checkbox (it has its own label) but a ds-input in the same group has no name of its own: a ds-field holding a ds-checkbox and a ds-input (the usual 'Other: ____' row) exposes a focusable textbox with an empty name, and axe reports label (critical) on it (group-extra-run6.txt, sections C and group-flow-run6.txt section 5; with ariaLabel set by the author on the input the tree is clean and axe is 0). Nothing tells the author: no console warning (the Input warning fires only for a host aria-label attribute), and field.mdx says 'each option keeps its own label', which an Input cannot."
    expected: "Every focusable option has an accessible name. Either the docs and a dev-mode warning say that a non-checkbox option in a group needs ariaLabel, or the field names such an option."
    repro: "Chromium: <ds-field required label=Contact message=m><ds-checkbox label=Email></ds-checkbox><ds-input></ds-input></ds-field>; read the accessibility tree (textbox with empty name) or run axe (label, critical)."
    fix: "Smallest: a sentence in field.mdx's Group section and a one-time console.warn in wireGroup for an option that is not a ds-checkbox/ds-radio/ds-switch and has no ariaLabel (the same device as the standalone-select warning, field-qa-10). Alternative: give such an option the field label as aria-label plus its own label, which the designer should rule on."
    ac: ["field-int-20"]
    proposedAc: "field-int-23: given a group that holds a ds-input, when it has no accessible name of its own, then the field warns in development and the docs say how to name it."
  - id: field-qa-31
    type: bug
    severity: minor
    category: a11y
    source: "SC 4.1.2 Name, Role, Value \u00b7 SC 3.3.1 Error Identification \u00b7 AC field-int-22 \u00b7 compare field-qa-18"
    where: {story: "Group", file: "packages/core/src/field/ds-field.ts"}
    observed: "RESOLVED (run 7, field-log-18): the field listens to its form's reset (run7-main.txt section 2). Group: Error then reset gives no Error, no icon, helper text back, no option invalid, and the custom error is still on the first box so the next empty submit blocks and shows Error again; single required select and single required input: Error then reset clears it, the next empty submit blocks again; counter over limit then reset: 2 / 10 and the error gone; an error set by the form itself (invalid attribute and message) is kept after reset, as the documented rule says. Original finding: A form reset leaves a group (and a select) in Error. Required group, Orders checked then unchecked, failed submit: Error with 'Choose at least one', options invalid. Click a native reset button: Orders is checked again (initial state), the custom error is gone (validationMessage empty), but the field still shows 'Choose at least one', the icon and invalid on every option (group-flow-run6.txt, section 10). The same on a single required ds-select: Error before the reset, still in Error after it (group-extra-run6.txt, section A), so this is how the field always behaved, now also visible in groups. Only a change event clears the field's own error (handleChange)."
    expected: "The field's own error (autoMessage) is cleared when the control(s) become valid again, by whatever route; field-qa-18 set the same standard for the counter after a reset."
    repro: "Chromium: required group in a form with a reset button; uncheck the only checked box, press the submit button (Error), press reset: still in Error with the group valid."
    fix: "Listen for the form's reset event (or use the same hostUpdated watcher already added to the options) and clear an error the field raised itself when every option is valid; same for the single-control path."
    ac: ["field-int-22"]
    proposedAc: "field-int-24: given the field is in Error because of a failed submit, when the form is reset, then the error clears with the control(s)."
  - id: field-qa-32
    type: improvement
    category: a11y
    source: "SC 1.3.1 Info and Relationships \u00b7 SC 3.3.2 Labels or Instructions \u00b7 judgement"
    where: {story: "Group", file: "packages/core/src/field/ds-field.ts"}
    observed: "RESOLVED for checkbox sets (run 9, 2026-11-09, field-log-23, Cowork ruling of 2026-11-09, real Chromium: run9-main.txt sections 1, 3, 4, 7, 8): the legend of a required checkbox group carries a visually hidden ' required' after the aria-hidden asterisk, and the group is named 'Notify me about required' once, before any submit, with no ancestor repeating it; a radio set is a radiogroup with aria-required (run 8). Original finding: A required group is not marked required for assistive technology. The asterisk is aria-hidden, a role=group fieldset supports no aria-required, and the field (by field-int-20) sets none on the options. In the tree the required group reads 'group | Notify me about | Pick the ones you want.' with its checkboxes unmarked (group-ax-tree-run6.txt): a screen reader user learns it is required only after a failed submit. Single mode sets aria-required on the control."
    expected: "The requirement is available before submit to everyone (SC 3.3.2); in single mode it is."
    fix: "A designer decision: add a visually hidden ' (required)' to the legend, or start the group's description with it, or accept it as is because the failed-submit error names the rule. Not a code defect of the rule as written."
    ac: ["field-int-20", "field-int-22"]
  - id: field-qa-33
    type: improvement
    category: drift
    source: "field-a11y-1 \u00b7 field-a11y-12 \u00b7 field.mdx \u00b7 spec a11y.role \u00b7 SC 4.1.2"
    where: {file: "packages/core/src/field/field.spec.json"}
    observed: "Group mode makes the root a <fieldset> (role group) named by the legend, but the 08 block's a11y part (and what is built from it) still says the field has no role: spec a11y.role 'none (a grouping wrapper...)', a11y.accessibleName 'the label text, passed to the control', a11y.states (required -> aria-required on the control), field-a11y-1 'the root has no role', field-a11y-12 'the field has no role', field.mdx lines 99 and 158. Only behavior[8] and the new criteria field-int-20 to -22 describe the group. field-cmp-3's AC text (\"for only picks the control when several are slotted\") was not reworded although its test was."
    expected: "One consistent account: no role in single mode; a group named by its legend and described by its message in group mode."
    fix: "The designer adds the group role, name and required lines to the 08 block's a11y part; the next Read brings them into the spec; qualify field-a11y-1, field-a11y-12 and the two field.mdx sentences with 'in single mode', and say in field-cmp-3 that several controls with no `for` make a group."
    ac: ["field-a11y-1", "field-a11y-12", "field-cmp-3"]
    drift: { kind: spec, figma: "253:2041 · 08 · Spec", code: "packages/core/src/field/field.spec.json · field.ac.md · field.mdx", proposed: "Add the group role, the legend as name and the group description to the a11y part of the block; qualify no role as single mode.", breaking: false }
  - id: field-qa-34
    type: improvement
    category: ux
    source: "judgement \u00b7 props[group] note (required means at least one) \u00b7 field.mdx Group"
    where: {story: "Group", file: "packages/core/src/field/ds-field.ts"}
    observed: "What the group does outside the documented checkbox case (group-extra-run6.txt, group-flow-run6.txt): (1) required enforces only ds-checkbox options: a required group of two ds-inputs shows the asterisk and enforces nothing (validationMessage empty on both); a mixed checkbox + ds-input group with text in the input and no box checked blocks with 'Choose at least one'. (2) Options wrapped in another element (a div around the checkboxes) are not found: no size, in-field, invalid or required error reaches them, silently, with group set (the fieldset still renders). (3) `for` together with `group`: the group wins. (4) With show-message off, a failed required submit puts the options invalid and moves focus but shows no line (consistent with field-int-2 in single mode). (5) Field size lg is forwarded to Checkbox, which has only md and sm; it renders as md. (6) An empty label leaves the fieldset unnamed."
    expected: "The edges are stated, so an author is not surprised."
    fix: "A short 'In a group' list in field.mdx: required counts checked boxes only; options must be direct children; group beats for; lg falls back to the option's default."
    ac: ["field-int-20", "field-int-21", "field-int-22"]
  - id: field-qa-35
    type: improvement
    category: rule
    source: "08 \u00a77 \u00b7 Q13 \u00b7 K11"
    where: {file: "apps/storybook/scripts/verify-field-browser.mjs"}
    observed: "Real-browser coverage of group mode is one check: verify-field-browser.mjs (+6 lines) asserts that the Group story has a fieldset and at least two checkboxes in every field. The behaviours field-int-22 promises (blocked submit, no popup, Error, focus on the first option, cleared by checking one, then submit) are only in happy-dom tests, which cannot see the popup, the focus move or a real disabled checkbox (field-qa-29 slipped through for that reason). Field battery 61/61 is the same count as before the change."
    expected: "Each testable AC proven in a layer that can see it."
    fix: "Fold artifacts/qa-scripts/group-flow.mjs (48 checks, real keys) into the Field battery, plus the disabled-first-option and reset cases once fixed."
    ac: ["field-int-20", "field-int-21", "field-int-22"]
  - id: field-qa-36
    type: improvement
    category: ux
    source: "judgement · visual (run7 disabled-first captures)"
    where: {story: "Group", file: "packages/core/src/field/ds-field.ts"}
    observed: "In a required group in Error the field marks every option invalid, including a disabled one: the disabled box is drawn with the error (red) border beside its muted label (visual-run7-disabled-first-light.png and -dark.png, the Orders box). A control that cannot be changed carries an error the user cannot fix by touching it; the field-qa-29 fix made this situation more common."
    expected: "judgement: invalid styling is for the options the user can act on; a disabled option stays in its disabled look."
    fix: "Do not forward invalid to a disabled option (or let Checkbox's disabled style beat invalid). The designer may prefer the current look; Checkbox's disabled-plus-invalid rule is the owner."
    ac: ["field-int-21", "field-int-22"]
  - id: field-qa-37
    type: bug
    severity: minor
    category: a11y
    source: "field-log-20 decision (the browser's own localised text for a required radio set) · SC 3.3.1 Error Identification"
    where: {file: "packages/core/src/field/ds-field.ts"}
    observed: "RESOLVED (field-log-22, checked run 9, 2026-11-09): ds-field.ts:28-33 now sets probe.name = 'ds-probe'; in Chromium a named probe gives 'Please select one of these options.' and a nameless one '' (run9-radio8.txt, the diagnostic check). Headless en-US shows the same sentence either way, so the localisation itself is not observable here. Original finding: radioMissing() reads the text from a detached required radio created WITHOUT a name. In Chromium that radio's validationMessage is the empty string; the same radio with name='g' gives 'Please select one of these options.' (run8-radio.txt line 2). So the probe always returns '', the code falls through to the hard-coded English fallback, and the text is never the browser's own: in a browser whose UI is not English the Error line would still read English. Headless Chromium has no localised UI, so the shown text is identical in this run; the defect is the probe, not the pixels."
    expected: "The carried error is the browser's own localised text (field-log-20; radio-qa-2 in the Radio report)."
    repro: "page.evaluate: const i = document.createElement('input'); i.type='radio'; i.required=true; i.validationMessage === '' ; set i.name='g' and it is 'Please select one of these options.'"
    fix: "Give the probe a name (probe.name = 'ds-probe') before reading validationMessage; keep the English fallback for engines that still return ''."
    ac: ["field-int-22"]
  - id: field-qa-38
    type: improvement
    category: ux
    source: "judgement · field-int-22 · SC 3.3.1 Error Identification"
    where: {story: "Group", file: "packages/core/src/field/ds-field.ts"}
    observed: "A required mixed group (one ds-checkbox, two ds-radios) now wants one box AND one radio: the two kinds are enforced separately. After a failed submit (Error 'Choose at least one', focus on the box) checking the box leaves the Error line reading 'Choose at least one' although the thing still missing is a radio; the radio set still blocks (first radio's validationMessage is the radio text, Error stays, form blocked) until a radio is chosen, then everything clears (run8-radio.txt section 4). Nothing says that mixed means 'one of each'."
    expected: "judgement: the message names what is missing, or the rule for a mixed group is written (field.mdx / field-int-20)."
    fix: "Either refresh the field's own message to the remaining kind's text when one kind becomes valid, or state in field.mdx that a required mixed group needs one choice in each set. A mixed group is rare, so documenting may be enough."
    ac: ["field-int-20", "field-int-22"]
  - id: field-qa-39
    type: bug
    severity: minor
    category: a11y
    source: "field-log-20 (a radio set renders role=radiogroup and aria-required) · SC 4.1.2 Name, Role, Value"
    where: {story: "Group", file: "packages/core/src/field/ds-field.ts"}
    observed: "RESOLVED (field-log-22, checked run 9, 2026-11-09): run9-radio8.txt now passes both checks that failed in run 8 (a ds-radio appended to a populated group gives radiogroup, the last one removed gives a plain group, without an update), and run9-main.txt section 8 shows the legend follows: the ' required' node is removed with the radio and comes back when it is removed. Original finding: The fieldset's role and aria-required are decided in render() from Array.from(this.children).some(c => c.localName === 'ds-radio'), which is not reactive. A ds-radio appended to a group that already holds checkboxes leaves the fieldset a plain group (role absent, no aria-required) 800 ms later; it becomes radiogroup only after an unrelated update (requestUpdate or a property change). The reverse holds too: removing the last radio leaves role=radiogroup until the next update. A group built from nothing and filled with radios, and a field whose radios are all there at first render, are right (run8-radio.txt section 5; the debug showed 'append [null, 3]' then 'radiogroup' after requestUpdate)."
    expected: "role and aria-required follow the options present (radiogroup while a ds-radio is a child, group otherwise), also when they change after the first render."
    repro: "Mount <ds-field group label=Dyn><ds-checkbox/><ds-checkbox/></ds-field>, append a ds-radio, wait: shadowRoot fieldset has no role. requestUpdate(): radiogroup."
    fix: "Call requestUpdate() where the field already tracks options (the slotchange / hostUpdated path that sets groupControls), or compute the radio flag from groupControls."
    ac: ["field-int-20"]
  - id: field-qa-40
    type: improvement
    category: ac
    source: "AGENTS.md R23 · 08 §7 Q13 · field-log-23"
    where: {file: "packages/core/src/field/field.test.ts"}
    observed: "Run 10, 9042149: partly resolved (field-log-25). field.ac.md has field-a11y-16 (the name, the radiogroup, and the 0 by 0, clipped, absolute node) and field.test.ts has a test on the .visually-hidden declarations (line 1345); still open: the Field battery is 61/61, the same count as before, and has no group-name check, and field.sr.json has no Group scenario. Run 9 text: The legend's ' required' has no acceptance criterion and its CSS has no test. The new vitest (field.test.ts, describe 'field-a11y group required (ruled 2026-11-09)') asserts the DOM only: the legend text 'Notifications* required', the aria-hidden asterisk, the .visually-hidden span, and its absence for a radio group. Nothing in field.test.ts asserts the declarations of .visually-hidden (position, max-inline-size, max-block-size, overflow, clip-path, no width, padding, border or background): the request said Field's CSS tests constrain them, but the only rule() checks near it are for .root (line 221) and .group (lines 222, 1144), and .announce (968-973, 1291). The Field battery (verify-field-browser.mjs, 61/61, the same count as before the change) has no check on the group name, and field.sr.json has no Group scenario, so VoiceOver has never heard group mode. In real Chromium I measured all of it and it is right (run9-main.txt, 62 checks): the node computes to position absolute, max-inline-size 0, max-block-size 0, overflow hidden, clip-path inset(50%), white-space nowrap, width and height 0, padding and border 0, background transparent; legend, label row, fieldset and host rectangles are identical with and without the node; document scrollWidth equals clientWidth at 1000 px, 320 px (field padded 130 px in, long wrapping label), 200 % and 400 % zoom, root font 32 px and with text spacing forced into every shadow root."
    expected: "Each testable behaviour has an AC and a test in the layer that can see it (08 §7): the name, and the declarations that keep the node out of layout."
    fix: "Add an AC (field-a11y-15: a required checkbox group is named 'Label required' once, a radio group is not) with a vitest on the .visually-hidden declarations as listed above, and fold sections 1, 4, 7, 8 and 10 of artifacts/qa-scripts/run9.mjs into the Field battery. Add a Group scenario to field.sr.json (Tab into the required group, expect 'Notify me about required' once, no second 'group') for when the VoiceOver run is un-parked."
    ac: ["field-int-20"]
  - id: field-qa-41
    type: improvement
    category: drift
    source: "field-qa-33 · field.spec.json a11y · field.ac.md field-a11y-1 and -12 · field.mdx Group mode · Cowork ruling of 2026-11-09"
    where: {file: "packages/core/src/field/field.spec.json"}
    observed: "Run 10, 9042149: mostly resolved (field-log-25). field.spec.json a11y.role now reads single: none, group mode: fieldset and legend, a radio set role=radiogroup with aria-required, a checkbox set a group carrying required in the legend text; field-a11y-16 and field.mdx say it; still open: field-a11y-1 (the root has no role) and field-a11y-12 (the field has no role) are not qualified with in single mode, and a read of the 08 block has not been made here. Run 9 text: The ruling says the 08 block was updated, and field.spec.json was re-read (figma.readAt 2026-11-09T15:04:22Z), but the only change to the spec in 7b37fae is that timestamp. a11y.role still reads 'none (a grouping wrapper; the control keeps its own role)', a11y.accessibleName 'the label text, passed to the control', a11y.states has no group line and no ' required', and neither field.ac.md (field-a11y-1 'the root has no role', field-a11y-12 'the field has no role') nor the Group section of field.mdx (lines 134-148) mentions that a required checkbox group's legend says required in words or why (aria-required is not allowed on a plain group). The behaviour exists only in ds-field.ts, the vitest and the mini log. field-qa-33 therefore stays open, and now also covers this rule."
    expected: "One consistent account in the block, spec, ACs and docs (field-qa-33): no role in single mode; in group mode a group named by its legend, 'required' said in words in the legend for a checkbox set, aria-required on a radiogroup."
    fix: "The designer checks that the a11y part of the block in Figma really carries the group role, the name and the legend line (the Read produced nothing for it); the next Read brings it into the spec; the builder adds the AC and a sentence in field.mdx Group mode, and qualifies field-a11y-1 and field-a11y-12 with 'in single mode'."
    drift: { kind: spec, figma: "253:2041 · 08 · Spec", code: "packages/core/src/field/field.spec.json · field.ac.md · field.mdx", proposed: "a11y part: group role, legend as name, ' required' appended for a checkbox set, aria-required on a radiogroup.", breaking: false }
    ac: ["field-a11y-1", "field-a11y-12"]
  - id: field-qa-42
    type: improvement
    category: content
    source: "SC 3.1.2 Language of Parts · judgement · ds-field.ts line 723"
    where: {file: "packages/core/src/field/ds-field.ts"}
    observed: "RESOLVED for the word (field-log-26, checked run 10, 2026-11-09, artifacts/run10-required-label.txt, 18 checks, real Chromium, full tree from the page root): required-label (attribute) and requiredLabel (property) set the hidden word. Attribute required-label=obligatoire: the group is named Notifications obligatoire, once, no required anywhere, exactly one tree node carries the word; set from code at runtime it follows without a re-mount (obrigatorio); empty, three spaces, null and undefined fall back to required; the attribute with surrounding spaces gives one leading space (fait); removing the attribute returns to required; a value with markup stays text (no child element); no hidden word in an optional group, in a required radio group (radiogroup named Plan, aria-required carries it) or in single mode; after a failed submit in a form the group is still named Notifications obligatoire once, Error shown, focus on the first checkbox. The story control does not reach it, see field-qa-43. Original finding: The hidden word is a literal English string in the template (' required'), with no property, attribute or slot to change it, as 'Choose at least one' (AT_LEAST_ONE, line 22) already is. A group whose label is in another language is named, for example, 'Notificaciones required': the screen reader reads one word in a language the page is not in. The browser's own localised text is used for a required radio set (field-log-22), so the system already treats this as a concern in one place."
    expected: "judgement: the words a screen reader speaks for the field follow the page's language, or can be set by the author."
    fix: "Resolved. Original suggestion: a property (for example required-label, default ' required') or reading the text from a slot, so a localised app can set it; document it in field.mdx. Not needed for the launch if English is the only supported language."
    ac: ["field-int-20"]
  - id: field-qa-43
    type: bug
    severity: minor
    category: ac
    source: "field-log-26 (Look at: the Group story with the control set to another language) · field.stories.ts lines 22, 44, 61 and 216-232 · 07 template (a control that changes nothing)"
    where: { story: "Group", file: "packages/core/src/field/field.stories.ts" }
    observed: "The requiredLabel control reaches no story that can show it. The control sits in the meta argTypes, so it appears on every Field story; it is passed to ds-field only by the field() helper (single mode: a select). The hidden word exists only in a required checkbox group's legend, so in single mode it renders nothing. The Group story's render takes no args and holds hard-coded markup. Measured in the built Storybook (artifacts/run10-required-label.txt, last block): atoms-field--group with args requiredLabel:obligatoire has no required-label attribute on any of its three fields and the required one still holds ' required'; atoms-field--playground with required:true and requiredLabel:obligatoire sets the attribute and property on a ds-field that is not a group and renders no hidden word. The mini log's Look at line (the Group story with the control set to another language) cannot be followed."
    expected: "A story control that changes something visible in the story it is on (field-log-26 says the story has a control)."
    repro: "Storybook > Atoms/Field > Group > Controls > requiredLabel = obligatoire; read the legend of the second field in the accessibility pane or the DOM: still required."
    fix: "Let the Group story take args (render: (args) => ...) and pass required-label=${args.requiredLabel || 'required'} to its required field, and show the control only there (argTypes on the Group story, not on meta), or add a group story with a required checkbox set for it."
    ac: ["field-int-20"]
  - id: field-qa-44
    type: improvement
    severity: minor
    category: ac
    source: "AGENTS.md R23 · 08 §7 Q13 · field.ac.md field-a11y-16 · field.spec.json props[required-label]"
    where: { file: "packages/core/src/field/field.ac.md" }
    observed: "required-label is in field.spec.json props (code-only, string, default required), field.mdx (Groups), the story argTypes and one vitest (field.test.ts 1325: obligatoire, and a blank value gives required), but no acceptance criterion names it: field-a11y-16 still says the legend reads its label and then ' required' once, and field-int-20 does not mention a property that sets the word. The Field battery (61/61, unchanged) has no check on it. I verified all of it in real Chromium (field-qa-42), so the behaviour is right; the criteria and the browser battery would not notice a regression to a hard-coded word."
    expected: "Each testable behaviour has an AC and a test in the layer that can see it (08 §7)."
    fix: "Add to field-a11y-16 (or a new criterion) that required-label replaces the hidden word, a blank value falls back to required, and nothing but the checkbox group's legend renders it; add the attribute case to the Field battery's group section."
    ac: ["field-a11y-16"]
---

# Field — QA report

**Verdict of the tenth run, 2026-11-09 (field-log-26, required-label, committed on 9042149): pass-with-improvements. required-label and requiredLabel name the hidden word of a required checkbox group's legend in Chromium's full accessibility tree ('Notifications obligatoire' once, no 'required'), also after a failed submit and when changed at runtime; a blank value falls back to 'required'; radio groups, optional groups and single mode render no word; nothing regressed (battery 61/61, story runtime 187/0, tree sweep 28/28, tests 123/123). field-qa-42 is resolved. Two new minor findings, no blocker or major: field-qa-43 (bug: the requiredLabel story control is inert, the Group story ignores args and the Playground is single mode) and field-qa-44 (no AC and no battery check for the property). field-qa-40 and -41 are mostly resolved by field-log-25 (AC field-a11y-16, a CSS test, the spec's a11y role); the battery and the Group screen-reader scenario are still missing.** **Earlier, verdict of the ninth run, 2026-11-09 (field-log-23 and the Checkbox/Radio gap changes under it, committed on 7b37fae): pass-with-improvements. The legend of a required checkbox group reads 'Label required' once in Chromium's full accessibility tree, the aria-hidden asterisk stays out, the radio group is unchanged, the hidden node adds nothing to layout at any width or zoom, and nothing regressed in the Field, Checkbox, Radio or Select batteries or in axe (60 story-modes and 32 constructed states, both modes, 0 violations). Three minor improvements, no blocker or major: field-qa-40 (no AC and no CSS test for the new text; no Group screen-reader scenario), field-qa-41 (the spec, ACs and docs still do not state it: field-qa-33 stays open) and field-qa-42 (the word is hard-coded English). field-qa-32 is resolved for checkbox sets; field-qa-37 and -39 are confirmed resolved.** **Earlier, verdict of the eighth run, 2026-11-06 (focused regression after field-log-20, radio sets in a Field): pass-with-improvements. Everything the change promises holds in real Chromium, both themes: a radio set is a radiogroup named by the legend and described by the message, aria-required while required, one named radio each, one tab stop; a required empty set blocks a real submit with no popup, Error with the browser text, focus on the first enabled radio, every radio invalid, cleared by arrow key, click and form reset; a mixed group, a disabled carrier and options changed from code behave; single mode, the group scripts and the batteries are unchanged. Three new findings, none a blocker or major: field-qa-37 (bug, minor: the text probe has no name, so the browser's own text is never used), field-qa-39 (bug, minor: the radiogroup role is not recomputed when a radio is added to or removed from a populated group), field-qa-38 (improvement: a mixed group's message goes stale).** **Earlier, verdict of the seventh run, 2026-11-06: pass-with-improvements. The three bugs of run 6 are fixed and hold in real Chromium: field-qa-29 (major: a disabled first checkbox no longer defeats a required group), field-qa-30 (a one-time console warning and a docs paragraph for an unnamed input, select or textarea in a group), field-qa-31 (a form reset clears the error the field raised). checkbox-qa-7 holds on the Field side: a single checkbox in a field keeps its own label as its name and the message as its description. Single mode did not regress. One new minor improvement (field-qa-36); field-qa-32 to -35 stay open as recorded.** **Earlier, the verdict of the sixth run, 2026-11-06: fail (field-qa-29).** **Verdict of the sixth run, 2026-11-06: fail. Group mode (field-log-16) is built as described and most of it holds in real Chromium: the group's accessibility tree, the failed-submit flow, the form's message, invalid on every option, dynamic add and remove, `for`, a shadow root. One major bug: a required group whose first checkbox is disabled lets the form submit with nothing checked (field-qa-29). Two minor bugs (field-qa-30, field-qa-31) and four improvements (field-qa-32 to -35). Single mode is unchanged.** **Earlier, the verdict of the fifth run, 2026-11-06: pass-with-improvements. field-qa-23 (the error line with show-message off) is built as ruled and holds in real Chromium, field-int-2 without a counter is unchanged, and the counter behaviour of field-qa-18 to -25 is unchanged by the change (the 26-check counter script and the lifecycle script give the same results as run 4). Two minor improvements are new (field-qa-27, field-qa-28); field-qa-25 (a counter scenario for the parked VoiceOver run) and field-qa-26 (group mode) stay open.** **Earlier, the verdict of the fourth run, 2026-10-28: pass-with-improvements. The counter fixes hold in real Chromium; field-qa-18, -19, -20, -21 (first edge), -22 and -24 are resolved, field-qa-25 is resolved except the VoiceOver scenario, field-qa-23 stays open for a ruling, field-qa-26 (group mode) is the known open item. The verdicts below it are older: the third run (earlier today) was fail, the one before that pass-with-improvements. Field is accepted as done by the designer (2026-10-23), with three manual items still his: the tablet and mobile visual matrix, 200 % zoom, and the 12 · Changelog headline.** The screen-reader gate (field-qa-7, field-qa-9) is closed on the evidence recorded under field-qa-7, and it says what that evidence is not: VoiceOver's spoken output was not re-heard after the Chrome-duplicate and popup fixes, so those items read *accepted on evidence (designer), not re-heard*. This pass builds the designer's two rulings: the browser's own validation popup never shows inside a Field and the Field goes into Error itself on a failed submit (field-qa-12), and the standalone-select naming finding is handled by stories, documentation and a warning (field-qa-10).

## This run — component-qa, 2026-11-09, trigger change, tenth run (field-log-26: required-label), commit 9042149

Triggered by field-log-26 (Cowork's ruling on field-qa-42): a new prop `required-label` (default `required`, code-only) names the hidden word of a required checkbox group's legend; test, story control, docs section and spec prop. Independent of the builder; nothing in the component, stories, tests, specs, tokens, CI or kickoff was edited, nothing committed or pushed. Verdict: **pass-with-improvements**. I served the existing `apps/storybook/storybook-static` (index.json 13:24, newer than ds-field.ts 13:12; the field chunk contains `required-label`) on port 6111 with `http-server`, did not rebuild it, did not run the root `bun run build` or `bun run test`, and stopped my server at the end. Chromium only. VoiceOver was never started and nothing was spoken.

| Layer | Result |
|---|---|
| 1 Static | pass: `bun run typecheck --force` 14/14; `vitest run src/field` 123/123 (Field with Input and Textarea 376/376); spec, ACs, the previous qa.md front matter and all 27 CHANGELOG entries validate (`validate.mjs input field`); `figma/` Code Connect tests 67/67. Spec to Figma: `figma.readAt` 2026-11-09T18:15:28Z; required-label is code-only (no figmaProperty), `figma-properties.json` (recordedAt 2026-11-09) is unaffected, so no property drift; no live Figma read (no Figma tools in this run), field-qa-33 stays open. |
| 2 Accessibility tree and behaviour | pass: Field battery 61/61, story runtime 187 entries 0 failures, tree sweep of every Field story in both modes 28/28 (one focusable named node per control, no ancestor repeats a name or description, nothing invalid before its state); `run10.mjs` 18/18 (below). |
| 3 Visual matrix, zoom, reflow | pass: `verify-visual.mjs field` 9/9, 0 px overflow, no running animation under reduced motion; looked at the dark tablet Overview and the 320 px Playground: nothing clipped, captions aligned; the hidden word is invisible by design and nothing was restyled. |
| 4 Screen reader | not run (parked, ruling A4; field.sr.json still has no Group scenario). |
| 5 Live site | not run (9042149 is not pushed or deployed). |

### required-label in real Chromium (`artifacts/run10-required-label.txt`, `artifacts/qa-scripts/run10.mjs`)

- Default: the legend holds ' required', the group is named 'Notificaciones required' (the label in another language shows the problem the prop solves).
- `required-label="obligatoire"`: the group is named 'Notifications obligatoire' once, and no group, node or name contains 'required'; one tree node carries the word, none for the aria-hidden asterisk.
- Runtime: `requiredLabel = 'obrigatorio'` from code updates the hidden text and the group name without a re-mount; `''`, three spaces, `null` and `undefined` give ' required'; the attribute with surrounding spaces gives ' fait'; removing the attribute returns to ' required'; a value of `<b>x</b> & "y"` stays text (no child element).
- Where it must not render: an optional group has no hidden word; a required radio group is a radiogroup named 'Plan' with no hidden word; single mode (a required select) has no legend word.
- In a form: Enter on a real submit button gives Error, the name stays 'Notifications obligatoire' once, focus goes to the first checkbox.
- No console warning or error. The Group story and the Playground with `requiredLabel` in the URL args: see field-qa-43.

### Findings of this run

- **field-qa-42 (resolved)**: the word can be set. The spoken words that stay English are 'Choose at least one' (AT_LEAST_ONE) and the counter texts; the finding named only the legend word and that is what was ruled.
- **field-qa-43 (bug, minor)**: the story control is inert.
- **field-qa-44 (improvement)**: no AC and no battery check for the property.
- Updated: field-qa-40 and -41 (mostly resolved by field-log-25, see their text). Open as before: field-qa-33, -34, -35, -36, -38.

### Not checked

VoiceOver, NVDA, Safari and Firefox; the live site; a live Figma read; the Storybook build, the root `bun run test` and `bun run build` (instructed); the React wrapper.

### Needs the designer

Whether the Group story should carry the control (field-qa-43); the Group story's visual matrix and a real 200 % zoom, as before; a VoiceOver spot-check of a group with a localised word once the run is un-parked.

## Previous run — component-qa, 2026-11-09, trigger change, ninth run (field-log-23: a required checkbox group says required in its legend), commit 7b37fae

Triggered by field-log-23 (Cowork's ruling on field-qa-33 of 2026-11-09) and the Checkbox, Radio and Switch gap changes and Radio's `value` default and Shift+Tab behaviour in the same commit. Independent of the builder; nothing in the component, stories, tests, specs, tokens, CI or kickoff was edited, nothing committed or pushed. Verdict: **pass-with-improvements**. I served `apps/storybook/storybook-static` (index.json 10:20, newer than ds-field.ts 10:05, the last source change to the component) on my own port 6108 with `http-server`, did not rebuild it, did not run the root `bun run test` or `bun run build`, touched no other port, and stopped my server at the end. Chromium only. VoiceOver was never started and nothing was spoken. Other agents modified Input, Checkbox and their CHANGELOGs and reports during the run (they show in `git status`); the Storybook I tested is the committed tree, not theirs.

| Layer | Result |
|---|---|
| 1 Static | pass: `bun run typecheck --force` 14/14; `vitest run src/field` 121/121 (Field alone), with Checkbox, Radio and Switch 335/335; spec, ACs (57 criteria), the previous qa.md front matter and all 23 CHANGELOG entries validate against their schemas (ajv, 2020-12); `figma/tests/code-connect.test.ts` 67/67. Spec to Figma: `figma.readAt` 2026-11-09T15:04:22Z is the only change to field.spec.json in 7b37fae; `figma-properties.json` records only a date (2026-11-09), so the two cannot be ordered and I report no property drift (Field's seven properties and the Group variant are recorded); no live Figma read (no Figma tools in this run). The spec's a11y part did not change (field-qa-41). CHANGELOG.md: field-log-23 is on top. |
| 2 Accessibility tree and behaviour | pass. Batteries on 6108: Field 61/61, Checkbox 80/80, Radio 81/81, Select 60/60, story runtime 187 entries 0 failures; tree sweep of every Field story in both modes 28/28 (one focusable named node per control, no ancestor repeats a name or description, nothing invalid before its state). `run9.mjs` (new, real keys, full tree from the page root) 62/62. Re-run scripts: `run7.mjs` 42/42, `group-extra`, `group-tree`, `group-leak`, `group-move`, `counter4` and `edge` identical to the previous run apart from the intended name change ('Notify me about' became 'Notify me about required' for required checkbox groups), `over-hidden6.mjs` 50/50, `radio8.mjs` 124 pass and 2 fail (one diagnostic check, 'a nameless probe returns the text', run in two themes: a platform fact, not a defect; the two field-qa-39 checks that failed in run 8 now pass), `group-flow.mjs` 43 pass and 5 fail (three assert the old name 'Notify me about', one is the same string in a shadow-root case, one is the intended field-qa-30 console warning: all the intended change). |
| 3 Visual matrix, zoom, reflow | pass for what changed; every image looked at. Overview x {light, dark} x {desktop, tablet, mobile} 9/9, 0 px overflow, nothing clipped, captions aligned (single mode was not restyled); Playground at 200 % (640 px at 2x) and at 320 px clean; reduced motion: no running animation. Group story in light and dark at desktop, tablet, mobile and 320 px, 0 px overflow, the required legend reads 'Notify me about *' and nothing else (the hidden word is invisible in every capture, forced colours and a selection included); Over Limit, Message Hidden in light and dark, desktop and mobile, unchanged. |
| 4 Screen reader | not run (parked, ruling A4; field.sr.json has no Group scenario; Chromium only this run). |
| 5 Live site | not run (7b37fae is not pushed or deployed). |

### The legend of a required checkbox group (real Chromium, `artifacts/run9-main.txt`)

- **Tree**: one `group` named **'Notify me about required'** (one `required` static text node, no asterisk node: the aria-hidden span is ignored), described by the message; three focusable named checkboxes, none inheriting the name or description, no ancestor repeating either; no checkbox exposed as required or invalid; the fieldset has no role attribute and no aria-required, and the host has no aria-* attribute. With an empty message the group has no description; with `show-message=false` the name keeps ' required'.
- **In Error**: `invalid` plus message, and after a real Enter on a real submit button: the name stays 'Notify me about required' (once), the description is the message, `aria-describedby` points at `#message`, which exists, every checkbox is exposed invalid, the fieldset carries no aria-invalid, focus goes to the first checkbox; Space clears the Error and the helper text returns, the name unchanged.
- **Runtime**: `required` set as a property, removed and set as an attribute, and the label changed while required: the name follows each time ('Topics required'), the node is removed with `required`.
- **Edges**: an explicit empty label renders no legend, no ' required' and the group has no name (the requirement is then not conveyed at all: the field-qa-34 item 6 limitation, not new). Inside a form and an outer native fieldset: 'Outer' and 'Notify me about required', each once. Inside another shadow root: the same. A group of switches, a mixed checkbox plus input group, and several checkboxes with no `group` attribute all read 'required' once; size sm the same; a long label that wraps has ' required' once, after the label. Single mode is unchanged: no hidden node, `aria-required` on the control, the control named by the label.
- **Radio group unchanged**: `radiogroup` named 'Notify me about' (no 'required' in the name), `aria-required` true and `required` in the tree, described by the message; an optional radio group has no aria-required; three radios; no hidden node. A required checkbox group that gets a ds-radio appended becomes a radiogroup 700 ms later and loses the node; with the radio removed it is a plain group again and ' required' is back; with every option replaced by radios: radiogroup, no node.
- **Layout**: the node computes to position absolute, max-inline-size 0, max-block-size 0, overflow hidden, clip-path inset(50%), nowrap, width and height 0, padding and border 0, no background. With and without it (display none) the legend (118.38 x 17 px), label row, fieldset, host and document scroll sizes are identical, so it does not leak through the label row's gap. No horizontal scroll at 320 px with the field 130 px in (the field-qa-19 case) and a long wrapping label; in RTL (the node is 0 wide inside the label row, the asterisk to the left of the label); at 200 % and 400 % zoom (640 and 320 CSS px at 2x and 4x); with the root font at 32 px (text-only 200 %); and with line-height 1.5, letter-spacing 0.12em, word-spacing 0.16em and paragraph spacing forced into every shadow root (nothing clipped, the node still 0 x 0).
- **Selection and copy** (`run9-selection.txt`): in Chromium the text is **not** copied. A triple click on the legend selects and copies 'Notify me about'; a drag from a paragraph above through the message copies 'Notify me about', '*', 'Orders', 'Offers', 'Pick at least one.' on separate lines with no ' required' among them, and no highlight shows for it. Safari and Firefox were not tried and may differ. The asterisk is copied on its own line, as before.
- **Forced colours** (light and dark): label and asterisk take system text colours, the node stays 0 x 0 and clipped, no overflow; the error colour is not drawn (known and accepted, ruling of 2026-11-09 item 6: aria-invalid and the message carry it). **Dark mode**: legend colours unchanged. **axe**: 60 story-modes of Field and Checkbox, 0 violations; 32 constructed states (required checkbox group with message, without, in Error and after a failed submit, required radio group, required switch group, optional group, required single select; light and dark; 1000 and 320 px), 0 violations.
- **Keyboard**: the Group story has exactly seven tab stops (3, 2 and 2 checkboxes) and then leaves; the legend and its hidden text are never a stop.

### Checkbox and Radio changes inside a Field

Checkbox and Radio batteries pass (80/80, 81/81). In a required checkbox group and a required radio group each option's focus ring is drawn and no ancestor clips it (overflow and clip-path checked up through the shadow hosts); the rows stay 8 px apart (the Field's own stack), so a ring clears its neighbours; seen in `visual-run9-group-focus-light.png` and `-dark.png`. The 12 px control-to-label and 2 px label-to-description gaps look right in the Group story in both modes and at 320 px (the option description 'About once a month.' sits directly under its label, the group's helper below at the Field's gap). Radio inside a Field: a radio with no value has value 'on' and a chosen one submits plan=on; Shift+Tab from the button into a required, unchecked radio set lands on the last radio (Business). The Over Limit, Message Hidden story and the counter scripts give the same results as run 7.

### Findings of this run

- **field-qa-40 (improvement)**: no AC and no CSS test for the legend's ' required'. The request said Field's CSS tests constrain width, padding, border and background of `.visually-hidden`; they do not (the new vitest is DOM only). Browser-verified here; fold into the battery; add a Group VoiceOver scenario.
- **field-qa-41 (improvement, drift)**: the spec, field.ac.md and field.mdx still do not say it; the Read of 2026-11-09 changed only `readAt`. field-qa-33 stays open and now covers this rule.
- **field-qa-42 (improvement)**: ' required' is a hard-coded English string; a group labelled in another language reads one English word.
- Resolved this run: field-qa-32 for checkbox sets; field-qa-37 and field-qa-39 (field-log-22) confirmed. Open as before: field-qa-33, -34, -35, -36, -38.

### Not checked

VoiceOver, NVDA, Safari and Firefox: so how a screen reader reads 'Notify me about required, group' (the name is built from three flex items and a leading space; Chromium joins them with one space, other engines were not tried) and whether the hidden text is selected or copied elsewhere is unverified; the live site; a live Figma read; the Storybook build, the root `bun run test` and `bun run build` (forbidden here); the React wrapper; Checkbox's and Radio's own behaviour beyond their batteries. Seen but not Field's: with the root font at 32 px the Checkbox box stays 20 px while its label grows (`visual-run9-group-required-textzoom200.png`); the text still scales.

### Needs the designer

Unchanged: the Group story's visual matrix and a real 200 % zoom; field-qa-36; field-qa-38. New: whether the 08 block's a11y part carries the group lines (field-qa-41); whether ' required' needs a way to be localised (field-qa-42); a VoiceOver spot-check of 'Notify me about required' once the run is un-parked.

## Previous run — component-qa, 2026-11-06, trigger change, eighth run (focused regression for field-log-20: radio sets), uncommitted working tree on fcf48e6

Triggered by field-log-20 (a group with ds-radio is a radiogroup; required radio sets; an error ends when an option changes from code). Focused, not a full run, as asked. Independent of the builder; nothing in the component, stories, tests, specs, tokens, CI or kickoff was edited, nothing committed or pushed. Verdict: **pass-with-improvements**. I served the existing `storybook-static` on my own port 6101 (index.json 12:07, newer than ds-field.ts 12:05 and ds-radio.ts 12:04), did not rebuild it, did not run the root `bun run test` or the Storybook test, and touched no other port or process. VoiceOver was never started and nothing was spoken.

| Layer | Result |
|---|---|
| 1 Static | pass: `bun run typecheck --force` 14/14; `vitest run src/field src/radio src/checkbox` in `@ds/core` 266/266 (Field 120, Radio 71, Checkbox 75 as counted by the three files). CHANGELOG.md: `git diff --numstat` 8 additions, 0 deletions before this entry. Spec, ACs and Figma recording not re-read (not part of this change): no drift check this run. |
| 2 Accessibility tree and behaviour | pass with two minor bugs. Batteries on 6101: Field 61/61, Select 60/60, Checkbox 78/78, Radio 78/78, story runtime 130 entries 0 failures. Re-run scripts: `run7.mjs` 42/42; `group-flow.mjs` 47/48 (the one failure is the intended field-qa-30 warning, as in run 7); `group-extra`, `group-tree`, `group-leak`, `group-move` output identical to run 7 (diff clean). New `radio8.mjs`, light and dark: 120 passed, 6 failed, all six being the three findings below (each twice). |
| 3 Visual | pass for what changed. Captured and looked at `visual-run8-radio-error-light.png` and `-dark.png`: required radio set after a failed submit, 3 radios with the error border, the first focused with its ring, asterisk on the legend, the icon plus 'Please select one of these options.' in the error colour, readable in both modes. The matrix, zoom and reflow were not repeated: no styling changed. axe on a radio field (optional, required, failed submit, mixed failed, light and dark, 320 px): 0 violations in 8 states. |
| 4 Screen reader | not run (parked: ruling A4). |
| 5 Live site | not run (not deployed). |

### What I checked for field-log-20 (real Chromium, real keys)

- **Tree**: a required radio set is one `radiogroup` named by the legend, described by the message, fieldset `aria-required=true`; an optional one is a `radiogroup` with no aria-required; a checkbox set stays a plain `group` with no aria-required. Three focusable named radios, no name or description repeated by an ancestor, no aria-label added by the field to a self-labelled radio, one Tab stop for the set, nothing exposed invalid before submit. `run8-radio.txt` section 1.
- **Required radio set, failed submit**: the first radio carries the browser text before any submit (no Error shown); Enter on the submit button is blocked, one `invalid` event on the first radio only and `defaultPrevented` (no popup), Error with the icon, focus on the first enabled radio (also with the first disabled: focus goes to the second), every radio `invalid` and exposed invalid in the tree; ArrowDown (select) clears Error and every radio's validity, the form then submits with the right value; form reset clears the selection and the Error, and an empty submit blocks again; reset while in Error clears it; a mouse click clears it; a preselected radio and a not-required set submit; `required` switched on and off at runtime adds and removes aria-required and the carrier.
- **Mixed group (checkbox plus radios)**: role radiogroup, aria-required; the checkbox carries 'Choose at least one', the first radio the radio text; failed submit puts focus on the checkbox; it needs one of each (field-qa-38).
- **Option changed from code while in Error**: `radio.checked = true` ends the Error with no event and clears validity and invalid on every radio; unchecking brings the requirement back without an Error; the first radio disabled from code moves the carrier to the next and keeps the Error; checking another from code ends it; `required` removed from code ends it; an Error the author set (invalid plus message) is not ended by a valid group; all options disabled while in Error ends the Error (nothing can be chosen).
- **Single mode**: required input blocks, Error, typing clears it, no fieldset; counter over-limit gives the 'Shorten by' line with icon and going back under clears it; `for` with two controls gives one labelled control and no fieldset; required select blocks and reset clears. No change; the console shows only the intended field-qa-30 warning.

### Findings of this run

- **field-qa-37 (bug, minor)**: the radio text probe is a nameless radio, whose validationMessage is empty in Chromium, so the English fallback is always used; 'the browser's own localised text' is not what is built. One line to fix (give the probe a name).
- **field-qa-39 (bug, minor)**: role and aria-required are not recomputed when a ds-radio is added to or removed from a group that already has options (the fieldset stays a plain group, or stays a radiogroup, until another update).
- **field-qa-38 (improvement)**: in a required mixed group, checking the box leaves 'Choose at least one' while the radio is what is missing; write the rule or refresh the message.
- Earlier findings: field-qa-32 (required announced before submit) is now resolved for radio sets (aria-required on the radiogroup) and stays open for checkbox sets (the field-log-20 note); field-qa-33 to -36 unchanged.

### Not checked

VoiceOver, NVDA, Safari, Firefox (so the localised text and the radiogroup name and required announcement were not heard); the live site; a live Figma read and spec drift; the Storybook build and the root tests (forbidden here); the full visual matrix, zoom and reflow; the React wrapper; Radio's own behaviour (the Radio QA agent's).

### Needs the designer

Unchanged: the Group story's visual matrix, a real 200 % zoom, the 08 block's a11y lines for group (field-qa-33), field-qa-36, and the call on field-qa-32 for checkbox sets.

## Previous run — component-qa, 2026-11-06, trigger change, seventh run (re-run after the fail of run 6), uncommitted working tree on bce0195

Triggered by field-log-18 (field-qa-29, -30, -31 and checkbox-qa-7 fixed). Independent of the builder; nothing in the component, stories, tests, specs, tokens, CI or kickoff was edited, nothing committed or pushed. Verdict: **pass-with-improvements**. I served the existing `storybook-static` on my own port 6101 (index.json 11:19, newer than ds-field.ts 11:18, ds-checkbox.ts 11:18 and the tests), did not rebuild it, did not run the root `bun run test` and did not touch port 6007 or another agent's server. VoiceOver was never started and nothing was spoken. One housekeeping note: re-running the run-6 scripts overwrote `group-flow-run6.txt`, `group-extra-run6.txt` and `group-ax-tree-run6.txt` (git-ignored) with the same-run output, and the scripts now write `-run7`; the run-6 results are quoted in the section below.

| Layer | Result |
|---|---|
| 1 Static | pass: `bun run typecheck` 14/14; `@ds/core` Field and Checkbox tests 192/192 (Field 120 as the builder says; the root test and the Storybook build were not run, as instructed). CHANGELOG.md: `git diff --numstat` 38 additions, 0 deletions before this entry. Spec and Figma recording unchanged since run 6 (no Figma read), no drift detectable. |
| 2 Accessibility tree and behaviour | pass. Batteries on 6101: Field 61/61, Select 60/60, Input 56/56, Textarea 73/73, Checkbox 77/77 (includes the field-qa-29 check), Button 85/85, story runtime 116 entries 0 failures. Tree sweep every Field story x light and dark 28/28. `qa-scripts/run7.mjs` 42/42 (real keys): disabled first, disabled second, all disabled, disabled after mount, reset (group, select, input, counter), warning once, checkbox name, single-mode counter, over-limit, show-message off, error flow, `for`. `group-flow.mjs` 47/48: the one failure is the script's own "no console errors" check catching the new, intended field-qa-30 warning (three warnings, from the deliberately unnamed inputs in sections 5 and 11); every behavioural check passes. `group-extra.mjs` section D: first disabled gives the custom error on the second box (willValidate true), blocked, Error; second disabled blocked; all disabled submits. `group-tree.mjs` light and dark: one group named and described, three focusable checkboxes, no repeat, Tab path unchanged. over-hidden6 50/50, counter4 and edge: no failure. |
| 3 Visual | pass. Two new captures (`visual-run7-disabled-first-light.png`, `-dark.png`), looked at: the error row, the enabled box focused, a single required checkbox with its own label "I accept" beside the browser's message. The disabled box wears the error border (field-qa-36, improvement). The matrix of run 6 was not repeated: no styling changed. |
| 4 Screen reader | not run (parked: ruling A4). |
| 5 Live site | not run (not deployed). |

axe: `axe-all.mjs` 60 story-modes (every Field and Checkbox story, light and dark), 0 violations; group states (as shipped, failed submit, RTL, reverse Tab) at 320 px 0; over-limit 0.

### The four fixes

- **field-qa-29 resolved.** Evidence in the finding.
- **field-qa-30 resolved.** Warns once per field for the first unnamed non-checkbox option; no false warning for an ariaLabel set in the same task; none for checkbox-only groups or single mode. The script failure above is the warning itself.
- **field-qa-31 resolved.** Group, select, input and counter all clear on reset; the next empty submit blocks again; a form-set error survives reset by design.
- **checkbox-qa-7 holds.** A single `ds-checkbox` in a field: tree `checkbox | I accept | Required to continue.`, no aria-label from the field on the host or the input, aria-required true, an author aria-label is kept, a single ds-input is still named by the field label, and a checkbox moved out of the field leaves no label, description or required behind.

### New

- field-qa-36 (improvement): a disabled option is drawn invalid in a group in Error.
- Not a defect, noted: `ds-switch` and `ds-radio` do not exist yet, so the switch branch of checkbox-qa-7 was not run.

### Not checked

VoiceOver, NVDA, Safari and Firefox; the live site; a live Figma read; the Storybook build and the root test run (forbidden here); the React wrapper at runtime; a real browser zoom; the full visual matrix (not repeated).

### Needs the designer

Unchanged: the visual matrix of the Group story, a real 200 % zoom, field-qa-32 (required announced before submit) and the 08 block lines of field-qa-33; plus the call on field-qa-36.

## Previous run — component-qa, 2026-11-06, trigger change, sixth run, uncommitted working tree on bce0195

Triggered by field-log-16 (group mode, built with Checkbox: `group` or by itself for several controls or a radio set, a `<fieldset>` with the label as `<legend>`, `required` is at least one, `invalid` marks every option). Independent of the builder; nothing in the component, stories, tests, specs, tokens, CI or kickoff was edited, nothing was committed or pushed. I judged the Field side only; the Checkbox component is another agent's run. Verdict: **fail**: one major bug (field-qa-29: a required group whose first checkbox is disabled does not block the form), two minor bugs (field-qa-30 an Input in a group has no accessible name; field-qa-31 the field's own error survives a form reset), four improvements. Single mode did not regress. VoiceOver was never started and nothing was spoken. I served the existing `storybook-static` on my own port (6101; it is newer than every Field and Checkbox source: built 11:00, ds-field.ts 10:49, stories 10:59, ds-checkbox.ts 10:57), did not rebuild it, did not run the root `bun run test` and did not touch port 6007.

| Layer | Result |
|---|---|
| 1 Static | pass: `bun run typecheck --force` 14/14; packages `build --force` 6/6 (Storybook app not rebuilt); `turbo run test --force` without the Storybook app 10/10 (`@ds/core` 723 tests in 7 files, Field 116/116 on its own, `@ds/figma` 43, `@ds/theme` 55, docs-kit 24, motion 15; tokens 0 failures). `field.spec.json` (0.3.0), `field.ac.md` (57 criteria, counts match), the previous `field.qa.md` and all 16 mini-log entries validate against their schemas (ajv 2020). Spec to Figma: `figma.readAt` 2026-11-06T15:12:27Z is the same as run 5 and `figma-properties.json` recordedAt is 2026-11-06 (a date); the recording changed only by adding Checkbox, so no Field drift is detectable; the spec diff adds the Group and Over Limit stories and the three criteria hints, and `props[group]` / `behavior[8]` were already in the block. Code Connect maps Group to the bare attribute (`@ds/figma` 43/43, including the Code Connect drift tests). CHANGELOG.md: `git diff --numstat` showed 12 additions, 0 deletions before this run's entry. Finding field-qa-33 (the role statements). |
| 2 Accessibility tree and behaviour | **fail** (field-qa-29, -30, -31). Batteries on 6101: Field 61/61, Select 60/60, Input 56/56, Textarea 73/73, Button 85/85, story runtime 116 entries 0 failures. Full tree, every story x light and dark (`artifacts/ax-tree-all-stories.json`): 28/28; Group exposes `group "Notify me about" "Pick the ones you want."` with three checkboxes (the description on the group, the box's own description on the box), no repeat of a name or description by an ancestor, no ARIA on any option host, nothing invalid before submit (`group-ax-tree-run6.txt`). My own script (`qa-scripts/group-flow.mjs`, 48/48, real keys, real Enter on a submit button, real Space and click): the blocked submit (handler never ran, the `invalid` event fired on the first box only and was cancelled: no popup), Error with 'Choose at least one' and the icon, every option invalid, the first option focused, Tab to the second, Space clears it (helper text back, nothing invalid, no custom error), the form then submits; unchecking brings the error back to the first box, a second failed submit repeats the flow, a click on the third clears it; the form's own message wins over 'Choose at least one' (also when the group is already in Error); `invalid` set by hand marks and unmarks every option; size sm/md follows to every option; one checkbox with `group` is a fieldset, without it a single control; a checkbox plus an Input is a group; adding a second control turns a single field into a group by itself and the first control's own aria-label and description come back, removing it restores the single wiring (aria-required, required, in-field); the field removed leaves no in-field, invalid or custom error on the boxes; reordering moves the custom error to the new first box; `for` keeps two inputs single and wires only the named one, removing `for` makes a group; the field inside a shadow root works (tree and failed submit); `required` toggled at run time sets and clears the custom error; counter on a group shows no counter and no live region; field moved in the page and re-attached, `group` toggled: no error. Keyboard: Tab walks the options in DOM order across groups, Shift+Tab the reverse; legend and message are never stops. axe 0 on the Group story in both modes at 320 px as shipped, after a failed submit, in RTL, and on every story by the battery. Single-mode regression, all unchanged: counter script 26/26, lifecycle script, over-limit script 50/50, edge (scrollWidth 320), axe 0. |
| 3 Visual matrix, zoom and reflow | pass. `qa:visual field` 9/9 clear. Group story x {light, dark} x {desktop, tablet, mobile}, 320 px, 200 % equivalent (640 px at 2x), reduced motion, RTL, focused option, and a long-content case at 320 px (`visual-group-*.png`): 0 px horizontal overflow in all, no running animation, no clipped label. I looked at light mobile, dark desktop, dark 320, light 200 %, dark focus, light RTL and the long case: the legend sits above the stack, options 8 px apart, the message under them in helper or error colour with the alert icon, the asterisk after the legend text, error borders on every box in the error colour in both modes, the focus ring is whole and not cut by the fieldset, and in RTL the legend, asterisk, boxes and icon mirror correctly (full stop of the message sits on the left end: the story's own text, not a defect). A wrapped legend keeps its asterisk at the end of the last line, as in single mode. Anti-"AI look": 0 hits. The Overview has no group cell (known, field-log-16 lists it). |
| 4 Screen reader (VoiceOver, Guidepup) | **not run (parked: ruling A4).** VoiceOver not started, `@guidepup/setup` not run, no macOS setting touched. field.sr.json has no group scenario; add one (Tab into the group: legend once, then the first option) before the run is un-parked. |
| 5 Live site smoke (Claude in Chrome) | **not run (not deployed).** The change is uncommitted, so the live site has no Group story. The Chrome tools were not used. |

### What I checked that you asked about

- **The accessibility tree of a group**: one `group` named by the legend and described by the message, one focusable named checkbox per option, no repeated name or description; the asterisk is aria-hidden; no `aria-label`, `aria-description` or `aria-required` on any option (attributes and properties both read).
- **Failed submit**: as above, 12 checks, all pass (blocked, no popup, Error, first focused, cleared by one, submits).
- **Form message wins**, **invalid marks every option**, **size forwarding**: pass. Size `lg` is forwarded to Checkbox, which has md and sm only, and renders as md (field-qa-34).
- **One checkbox with `group`, mixed checkbox + input, dynamic add and remove, `for`, shadow root, form reset**: pass except the three bugs: the Input has no name (field-qa-30), the reset leaves the error (field-qa-31), and a disabled first box defeats `required` (field-qa-29).
- **Single mode**: Select, Input and Textarea fields, counter, over-limit error, `for`, the control wiring: unchanged (batteries and scripts above). The deliberate change (two or more controls and no `for` make a group) behaves as logged; `field-cmp-3`'s AC text was not updated to say so (field-qa-33).

### Findings of this run

- Bugs: field-qa-29 (major), field-qa-30 (minor), field-qa-31 (minor).
- Improvements: field-qa-32 (the requirement is not exposed for AT before submit), field-qa-33 (role and name statements in the spec, AC and docs), field-qa-34 (the edges of group mode are unwritten), field-qa-35 (one real-browser check for the whole group behaviour).
- Resolved: field-qa-26 (group mode built).

### What to fix first

1. field-qa-29: put the custom error on the first option that can validate (not a disabled one).
2. field-qa-30 and field-qa-31, then re-run `qa-scripts/group-extra.mjs` and `group-flow.mjs`.
3. The designer's call on field-qa-32 and the 08 block lines of field-qa-33.

### Needs the designer

The visual matrix of the Group story (the captures above), a real 200 % zoom, the call on field-qa-32 (is a required group announced as required before submit, and how), and the 08 block's a11y lines for the group.

### Not checked

VoiceOver, NVDA, Safari and Firefox (not run); the live site; a live Figma read; the Checkbox component itself and its battery (another agent); a real radio set (ds-radio is not built; an undefined `ds-radio` element made a group and was given a shared name, nothing more); the React wrapper at runtime; a control that is not a Lit element in a group; a real browser zoom; the browser's own popup in browsers other than Chromium.

## Previous run — component-qa, 2026-11-06, trigger change, fifth run, uncommitted working tree on fc4d876

Triggered by field-log-14 (field-qa-23 ruled and built, spec re-read at 0.3.0, the limit read with Math.trunc). Independent of the builder; nothing in the component, stories, tests, specs, tokens, CI or kickoff was edited and nothing was committed or pushed. Verdict: **pass-with-improvements**. VoiceOver was never started and nothing was spoken. I served the existing `storybook-static` on my own port (6101) and did not rebuild it (it is newer than every source file of Field: built 10:25, ds-field.ts 10:17, stories 10:14, spec 10:13); I did not run the root `bun run test` and did not touch port 6007.

| Layer | Result |
|---|---|
| 1 Static | pass: `bun run typecheck --force` 14/14; packages `build --force` 6/6 (the Storybook app was not rebuilt); `turbo run test --force` for everything but the Storybook app 10/10 (`@ds/core` 642 tests in 6 files, Field 100/100 including the four new tests for field-int-19, Field + Input + Textarea 346 with no Lit warning, `@ds/figma` 36, `@ds/theme` 55, docs-kit 24, motion 15; tokens validate 0 failures, 1 warning = the usual unaliased primitives). `field.spec.json` (specVersion 0.3.0), `field.ac.md` front matter (54 criteria, matches `counts.total`), `field.qa.md` front matter and all 14 mini-log entries validate against their schemas (ajv 2020). `field-int-2` cites `precedence[3]` and the new line is `precedence[2]`, as logged. Spec to Figma: `figma.readAt` 2026-11-06T15:12:27Z, `figma-properties.json` recordedAt 2026-11-06 (day granularity, same day): no drift detectable; the Field entries of the recording did not change (only recordedAt did), the Code Connect Tier 1 suite passes 36/36. CHANGELOG.md: `git diff --numstat` against HEAD shows additions only (12 added, 0 deleted before this run's entry); field-log-1 to -13 intact. Finding field-qa-28 (a prop note in the spec). |
| 2 Accessibility tree and behaviour | pass. Batteries on port 6101: Field 61/61, Select 60/60, Button 85/85, story runtime 98 entries 0 failures, sr matcher 17/17 (Input and Textarea batteries belong to the parallel runs). My full-tree sweep from the root, 13 stories x 2 themes (`artifacts/ax-tree-all-stories.json`, rewritten): 26/26, exactly one focusable named node per control, no ancestor repeating a name or description, no ARIA on any host, invalid only where it should be: Error (1), With Counter (1), **Over Limit, Message Hidden (1: `textbox "Gate and directions"`, described `Shorten by 60 characters. 120 of 60 characters`)**, Overview (3). Keyboard, real keys: Tab lands on `ds-textarea>textarea`, the next Tab leaves the story; label, error line, icon and counter are not stops. axe 0 violations on all 13 stories x 2 modes (battery), and by my own run on the new story at 320 px in both modes in three states (over, under, over and focused): `artifacts/axe-overlimit-run5.txt`. My own script, 50 checks, all pass (`artifacts/over-limit-hidden-run5.txt`, `qa-scripts/over-hidden.mjs`), see below. |
| 3 Visual matrix, zoom and reflow | pass. `qa:visual field` 9/9 clear (0 px overflow, no running animation). New story, Over Limit, Message Hidden, x {light, dark} x {desktop, tablet, mobile} (`visual-overlimit-*.png`), 320 px and the 200 % equivalent (640 px at 2x) in both modes: 0 px horizontal overflow in all, no clipped text (message, counter and label `scrollWidth` within `clientWidth`). I looked at light 320, dark mobile, dark 200 %, light desktop, the focused dark state with 61 / 60, the Overview at tablet and the Playground at 320: the error line sits at the left under the control with the alert-circle icon, the counter at the right end in tabular figures, both in the error colour with the red border (dark: salmon `rgb(254,191,185)`, light: `rgb(169,19,31)`); the focus ring is whole; nothing overlaps; the Overview is unchanged and its captions share a baseline. The textarea shows three lines of 120 characters and cuts the fourth: ordinary overflow of a textarea of that height, not a defect. Reduced motion: no running animation and no transition, transform or animation on any part of the field across the over and under crossing. Anti-"AI look": 0 hits. |
| 4 Screen reader (VoiceOver, Guidepup) | **not run (parked: ruling A4).** VoiceOver not started, `@guidepup/setup` not run, no macOS setting touched. field.sr.json has no scenario for the counter or the new story (field-qa-25). |
| 5 Live site smoke (Claude in Chrome) | **not run (not deployed).** The change is uncommitted on fc4d876, so the live site does not have the Over Limit story. The Chrome tools were not used. |

### What I checked for field-int-19 (all in real Chromium, real keys where a key matters)

- **The line, the icon, the description.** Story as shipped, both modes: row shown, text `Shorten by 60 characters`, icon present and `aria-hidden`, counter `120 / 60`, the control `aria-invalid="true"`, no ARIA attribute on the ds-textarea host, description `Shorten by 60 characters. 120 of 60 characters` (the helper text is not in it and the count is not doubled).
- **Crossing the limit.** Tab in, End, 59 Backspaces: 61 / 60 shows `Shorten by 1 character`; one more: 60 / 60, row gone, no icon, counter neutral, `aria-invalid` gone, description `60 of 60 characters`; typing `x`: the row is back with the icon. The live region says `1 character over the limit` once after the pause, not the error line as well. Same in dark.
- **Layout shift.** 0 px at containers of 320 and 256 px (the content below the field did not move in either direction); one row (20 px) when the line wraps at 240 and 180 px, 60 px at 140 px; never clipped. That is not what field-log-14 says (field-qa-27).
- **Precedence.** Counter, show-message off: under the limit no row (also with invalid set); over: the error line. With `invalid` and a `message` set by a form while over: the form's sentence is the line, with the icon, and the description starts with it; invalid with an empty message falls back to `Shorten by n`. show-message toggled off at run time while over: the line stays, exactly one row. counter switched off at run time: the row goes away and the description is cleared. A value set from code over the limit shows the line; a real click on a reset button takes it back under with the row gone and the description `3 of 5 characters`. `ds-input` in the same configuration behaves the same.
- **field-int-2 unchanged without a counter.** show-message off and text past maxlength: no row, no description, not invalid; with `invalid` set: no row, no description, the control still `aria-invalid`; a counter with no maxlength and show-message off: no row, the count alone (`9 characters`).
- **Regression, field-qa-18 to -25.** `qa-scripts/counter3.mjs` (26 checks) 26/26 and `counter4.mjs` (lifecycle) are identical to run 4 apart from timings (`counter-run5-chromium.txt`, `counter-run5-lifecycle.txt`): reset, value and maxlength from code, the thresholds, `Within the limit` once, the tree, the 500-set burst, a replaced control. `edge.mjs`: scrollWidth 320 at 320 px with the field 130 px in and announcing (`counter-run5-edge.txt`).
- **Math.trunc limit.** `maxlength` 5.7 gives `6 / 5` for six characters, 0.5 and 0 give `6 / 0`, NaN, Infinity, -1, -0.5, a numeric string and unset give the length alone (`6`): no regression and no exception thrown; before the change a fractional limit gave the length alone. In a counter field the ds-textarea does not put a native `maxlength` on its inner control (typing past the limit is allowed by design), so a fractional limit can never disagree with the browser there. No console or page error in any run.

### Findings of this run

- Resolved: field-qa-23.
- New, both improvements: field-qa-27 (the mini log says the layout moves by one row; it does not, except when the line wraps in a narrow container), field-qa-28 (the spec's show-message prop note still says force-hides, without the exception).
- Still open: field-qa-25 (remainder: counter and Over Limit scenarios in field.sr.json, before the parked VoiceOver run), field-qa-26 (group mode, known).

### Needs the designer

The visual matrix of the new story (the captures above), a real 200 % zoom, and the 08 block sentence of field-qa-28.

### Not checked

VoiceOver, NVDA, Safari and Firefox (not run); the live site; a live Figma read (the spec was taken as a parse of the block as stated by the caller); the Input and Textarea batteries and their Math.trunc behaviour (parallel runs); the React wrapper at runtime; a control that is not a Lit element in the field; a real browser zoom.

## Previous run — component-qa, 2026-10-28, trigger change, fourth run, uncommitted working tree on 6ed6d2e

Triggered by field-log-12 (the builder's fixes for the third run). Independent of the builder; nothing in the component, stories, tests, specs, tokens, CI or kickoff was edited, and nothing was committed or pushed. Verdict: **pass-with-improvements**. No bug is open. Every fixed finding was re-verified by me in headless Chromium with real keys (Playwright keyboard, a real click on a reset button), not read from the builder's tests. VoiceOver was never started and nothing was spoken during this run.

| Layer | Result |
|---|---|
| 1 Static | pass: `bun run typecheck --force` 14/14; `build --force` for the packages 6/6 and the Storybook build to a scratch folder (the served `storybook-static` was left alone); `test --force` for everything except the Storybook app 10/10 (`@ds/core` 614 tests, Field 96, Field + Textarea + Input 318 in the three folders; `@ds/figma` 34; `@ds/theme` 55). Vitest on the three folders prints no warning at all: the Lit "scheduled an update after an update completed" message is gone (field-qa-25). I did not run the root `bun run test` as written (its Storybook script rebuilds storybook-static and starts a server on 6007, which collides with the caller's); its parts ran by hand against that server: test-storybook 16 suites / 90 tests, story runtime 97 entries 0 failures, sr matcher 17/17. Spec, ACs, the previous qa.md and every mini-log entry of Field, Input and Textarea validate against their schemas (ajv, draft 2020-12). **CHANGELOG.md (field-qa-20):** `git diff --numstat` against HEAD shows additions only (54 added, 0 deleted before this run's entry); field-log-1 to -9 are intact and byte-identical, 10, 11 and 12 are above them, this run's field-log-13 on top. Spec ↔ Figma: `figma.readAt` 2026-10-28T23:17:44Z, unchanged since the third run; `figma-properties.json` recordedAt 2026-10-28 and its Field entry is unchanged (the diff only adds Textarea); no live Figma read, so a hand edit of the spec cannot be ruled out, only that it matches the recorded block. |
| 2 Accessibility tree and behaviour | pass. Batteries: Field 59/59, Textarea 69/69 (was 61), Input 51/51, Select 60/60, Button 85/85 (axe 0 on every story in both modes, no console or page errors). My sweep of 12 stories x 2 themes from the root (`artifacts/ax-tree-all-stories.json`, rewritten): 24/24, exactly one focusable named node per control, no ancestor repeating a name or description, nothing invalid except Error (1), With Counter (1, the over-limit field by design) and Overview (3). With Counter now exposes `textbox "Delivery notes"`, `textbox "Gate and directions"` (invalid), `textbox "Nickname"` and the Clear button, three distinct names, no named group or generic wrapper. Keyboard: Tab walks textarea, textarea, input, clear button, then out of the story; no trap, label, message and counter are never stops. My own typed and scripted run, 26 checks, all pass (`artifacts/counter-run4-chromium.txt`, script `qa-scripts/counter3.mjs`); lifecycle edges (`counter-run4-lifecycle.txt`, `qa-scripts/counter4.mjs`): ds-input, the field moved, the control replaced, 500 sets in one task, counter toggled, orphan control: no errors. Regression of the thresholds (`counter-behaviour-run4-a.txt`, `-b.txt`): unchanged. The details are under each finding. |
| 3 Visual matrix, zoom, reflow | pass. `qa:visual field` 9/9 clear (0 px overflow, no running animation under reduced motion); With Counter x {light, dark} x {desktop, tablet, mobile}, the focused near-limit state in both modes, 320 px and the 200 % equivalent (640 px at 2x) recaptured and 0 px overflow in all; no running animation and no transition on the field's parts under `reducedMotion: reduce`. I looked at light desktop, dark mobile, 320, the focused near-limit dark state and the dark tablet Overview: counter and helper text on one row at the right end in tabular figures, the over case shows the alert icon, 'Shorten by 60 characters', the red counter and the red border together, the focus ring is whole and not clipped, nothing overlaps, the Overview is unchanged. The announcement widening the page (field-qa-19) is gone: `scrollWidth` 320 with the field 130 px in and the region announcing. Anti-"AI look": 0 hits. The zoom image is still the viewport-width equivalent, not a real browser zoom. |
| 4 Screen reader (VoiceOver, Guidepup) | **not run (parked: ruling A4).** VoiceOver was not started, `@guidepup/setup` was not run, no macOS setting was touched. field.sr.json still has no scenario for the counter (field-qa-25). |
| 5 Live site smoke (Claude in Chrome) | **not run (the change is not deployed).** The Chrome tools are present, but the live site's index.json has no `atoms-field--with-counter` and `git status` shows the work uncommitted on 6ed6d2e (main = origin/main). Nothing was pushed. Re-run once committed, pushed and storybook-deploy is green. |

### Findings of this run

- Resolved: field-qa-18 (major), field-qa-19 (minor), field-qa-20 (major), field-qa-22, field-qa-24; field-qa-21 resolved for its first edge (the second, the over-band repeat, stays the designer's optional call).
- Still open, all improvements: field-qa-23 (ruling), field-qa-25 (a With Counter scenario in field.sr.json, before the held VoiceOver run), field-qa-26 (group mode, known, comes with Checkbox).
- New: none.

### What to fix first

1. Nothing blocks. Rule on field-qa-23 (show-message=false while over the limit).
2. Add the With Counter scenario to field.sr.json before the VoiceOver run is un-parked (field-qa-25).
3. After the commit and push, re-run layer 5 on the live site (new tab, real keys, With Counter).

### Needs the designer

The visual matrix (the With Counter captures and the unchanged Overview), a real 200 % zoom, the call on field-qa-23 and the optional second edge of field-qa-21, and the held VoiceOver run, where the counter's polite live region has never been heard.

### Not checked

VoiceOver and NVDA (not run); Safari and Firefox (headless Chromium only); the live site; a live Figma read; the React wrapper at runtime (React's controlled `value` is covered only by the same mechanism, a value set from code); a control that is not a Lit element in the field (the builder says it counts from its input events only); `aria-description` support in real Chrome with a screen reader; the Lit warning in a development build of Storybook (only vitest was checked).

## Previous run — component-qa, 2026-10-28, trigger change, third run, uncommitted working tree on 6ed6d2e (fail)

Triggered by the character counter (`counter`, part `counter`, live region, over-limit error, description composition) and the spec and ACs at Figma 0.2.0 (props counter, count, group; field-int-15..17, field-a11y-14..15). Independent of the builder; nothing in the component, stories, tests, specs, tokens, CI or kickoff was edited. Verdict: **fail**. Two major bugs: the counter and its error state go stale when the control's value changes without an input event (field-qa-18: a form reset or `value = ''` leaves "Shorten by n characters", aria-invalid and the red counter on a box that is now within the limit), and `CHANGELOG.md` is empty in the working tree (field-qa-20: the history is gone and field-log-10 does not exist). One minor bug (field-qa-19: the visually hidden live region adds horizontal scroll at 320 px when a field is in the right part of the page). Seven improvements, one of them the known open item (group mode, not built: field-qa-26). Group mode is reported as open, not as a failure. VoiceOver was never started and nothing was spoken during this run.

| Layer | Result |
|---|---|
| 1 Static | pass with one finding: `bun run typecheck --force` 14/14 tasks; `build --force` for the packages 6/6 and the Storybook builds (to a scratch folder, the served `storybook-static` was left alone; it is newer than every changed source file); `test --force` for everything except the Storybook app 10/10 (`@ds/core` 608 tests, Field 90, Input and Textarea with it 312 in the three folders; `@ds/figma` 34 Code Connect drift tests; `@ds/theme` 55). I did not run the root `bun run test` as written: the Storybook app's test script rebuilds into `storybook-static` and starts its own server on port 6007, which would collide with the one you started; I ran its parts one by one against that server instead (test-storybook 16 suites / 90 tests, story runtime 97 entries 0 failures, sr matcher 17/17, the five browser batteries). Spec, ACs, the previous qa.md and every mini-log entry of Field, Input and Textarea validate against their schemas (ajv 8.20, draft 2020-12: 27 documents); Field's log was validated from HEAD because the working file is empty (field-qa-20). Every testable AC has a test, including the five new ones. Spec ↔ Figma: `figma.readAt` 2026-10-28T23:17:44Z; `figma-properties.json` recordedAt 2026-10-28 (a date) and it lists Counter, Count and Group for the Field set, matching the spec's props (names, defaults, "0 / 200"); the new tokens `field/counter/foreground` and `field/counter/over` are in the built CSS in both modes with the aliases the spec records. No live Figma read was made, so a hand edit of the spec cannot be ruled out, only that it is consistent with the recorded block. |
| 2 Accessibility tree and behaviour | pass for what the batteries and the sweep cover, fail for the stale state (field-qa-18). Field battery 59/59 (axe 0 on 12 stories x light and dark, no console or page errors), Textarea 61/61, Input 51/51, Select 60/60, Button 85/85. My sweep of 12 stories x 2 themes from the root (`artifacts/ax-tree-all-stories.json`): 24/24, exactly one focusable named node per control, no ancestor repeating a name or description, no ARIA attribute on any control host, nothing invalid except Error (1), With Counter (1, the over-limit field, which is in that state on load by design) and Overview (3). With Counter exposes `textbox "Delivery notes" "Anything the courier should know. 45 of 200 characters"`, the over-limit one `invalid`, `textbox "Nickname" "What we call you in emails. 3 of 12 characters"` and the Clear button; the visible count is aria-hidden and the live region is the only extra node. Keyboard: Tab walks textarea, textarea, input, clear button, out; no trap; label, message and counter are never stops. Typing with real keys (artifacts/counter-behaviour-chromium.txt): the thresholds and the debounce behave as the ACs say (field-qa-21 judges them: sensible, two edges); form submit while over the limit is blocked, focus goes to the textarea and the field already shows its error, no second message; the form's own `invalid` and `message` win over "Shorten by n characters" (field-int-17); the Input with maxlength 12 behaves the same and its Clear button resets the count. Counter off and on at runtime clears and restores the state cleanly. Failing: the stale state (field-qa-18). |
| 3 Visual matrix, zoom, reflow | pass. `qa:visual field` 9/9 clear (0 px overflow, no running animation under reduced motion); the Overview is unchanged and I looked at it again (light desktop, dark tablet, dark mobile): captions aligned on one baseline per row at 1440, 3 + 2 at 834, one column at 390, nothing clipped. Because the visual script only knows Overview and Playground I also captured With Counter x {light, dark} x {desktop, tablet, mobile}, a focused near-limit state in both modes, 320 px and the 200 % zoom equivalent (640 px at 2x) and looked at each: the count sits at the end of the message row in tabular figures and wraps cleanly beside a two-line helper at 320; over the limit the alert icon, "Shorten by 60 characters", the red counter and the red border show together; the focus ring is complete and not clipped in both modes; dark counter, helper and error colours read well. 0 px overflow in all of them as shipped (field-qa-19 only appears with a field in the right part of the page). Anti-"AI look": 0 hits. The zoom image is still the viewport-width equivalent, not a real browser zoom. |
| 4 Screen reader (VoiceOver, Guidepup) | **not run (parked: ruling A4).** VoiceOver was not started, `@guidepup/setup` was not run, no macOS setting was touched. field.sr.json has no scenario for the counter yet (field-qa-25). |
| 5 Live site smoke (Claude in Chrome) | **not run (the change is not deployed).** The Chrome tools are present, but the work is uncommitted and the live site's index.json (81 entries) has no counter story. Nothing was pushed. Re-run once it is committed, pushed and storybook-deploy is green. |

### What to fix first

1. field-qa-18 (major): make the field follow the control's value and maxlength when no input event fires (form reset, value set from script or React, maxlength change). It is the one that can tell a screen reader user that an empty box is invalid.
2. field-qa-20 (major): restore Field's CHANGELOG.md from HEAD and add field-log-10; this run's entry (field-log-11) sits on top of the empty file and must be kept.
3. field-qa-19 (minor): visually hidden live region without a width.
4. Words and story: field-qa-22, field-qa-24; the rest are the designer's calls (field-qa-21 thresholds, field-qa-23).

### The announcement thresholds (field-log-10, unreviewed): judged

Close to the limit (a tenth of the limit, at least 1 and at most 20 characters left), none left, over, one second after typing pauses: sensible and they work as built in Chromium (typed log in artifacts/counter-behaviour-chromium.txt). The description on focus ("n of max characters") already tells the user where they are, so the live region only has to speak at the edges, which it does. Not a rule; the two edges in field-qa-21 are suggestions. Whether a real screen reader speaks the region at these moments is unheard (layer 4 not run).

### Needs the designer

The visual matrix (the With Counter captures and the unchanged Overview), the real 200 % zoom, the held VoiceOver run (with a counter scenario added first), and the call on field-qa-21 and field-qa-23.

### Not checked

VoiceOver and NVDA (not run); Safari and Firefox (headless Chromium only); the live site; a live Figma read; the React wrapper at runtime; Dev Mode rendering of the Code Connect snippet; the Textarea and Input components beyond what the Field battery and their own batteries (61/61, 51/51) cover; `aria-description` support in real Chrome with a screen reader, where the counter's "n of max characters" lives.

## Previous run — component-qa, 2026-10-27, trigger change, commit 8d77033

Triggered by the builder's stories-only change to the Overview story (field-qa-15). Independent of the builder; nothing in the component, stories, tests, specs, tokens, CI or kickoff was edited. Verdict: **pass-with-improvements**: field-qa-15 is resolved, one new minor improvement (field-qa-17), field-qa-16 only partly resolved, no bug. Layer 4 is not run, held for the designer: VoiceOver was never started and nothing was spoken during this run.

| Layer | Result |
|---|---|
| 1 Static | pass: `bun run typecheck --force` 12/12, `build --force` 6/6, `test --force` 12/12 (Field 77/77, run again on its own; story runtime 65 entries 0 failures; screen-reader matcher 17/17). Spec, ACs, the previous qa.md and all mini-log entries validated against their schemas (ajv 8.20, draft 2020-12, run from outside the repo because the repo has no ajv). Spec ↔ Figma: `figma.readAt` 2026-10-22T21:43:27Z, `figma-properties.json` recordedAt 2026-10-22 (a date only): same day, drift not provable either way; no live Figma read, as last time. |
| 2 Accessibility tree and behaviour | pass: Field browser battery 57/57 (axe 0 on 11 stories x light and dark, full tree, focus, forms, no console errors), Select 57/57, Button 85/85, story runtime 65/0. My own sweep, 11 stories x 2 themes, full tree from the root, plus real Tab presses: no ancestor repeats a name or description, no second named node for a control, no named figure or group from the new captions, one invalid node in Error and three in Overview (its three error cells), none in any other story; Overview exposes 15 focusable named selects and Tab walks them in DOM order, disabled ones included (R8). Written to `artifacts/ax-tree-all-stories.json` (the file was replaced). |
| 3 Visual matrix, zoom, reflow | pass: `qa:visual field` 9/9 clear, 0 px overflow everywhere, no running animation under reduced motion. I looked at all nine PNGs: field-qa-15 is resolved (captions under every cell, five states in one row at 1440, 3 + 2 at 834, one column at 390, nothing clipped, no overflow); one polish point, field-qa-17. The zoom image is still the 640 px at 2x equivalent, not a real browser zoom. |
| 4 Screen reader (VoiceOver, Guidepup) | **not run (held for the designer).** `verify-sr.mjs field --dry-run` exit 0: the scenario file is well formed and the three stories exist (Safari and Chrome x required, form-submit, form-submit-fallback). No log, no `sr-*.txt`. The Overview change does not touch any story a scenario uses. |
| 5 Live site smoke (Claude in Chrome) | **not run (commit not deployed).** The tools are present, but `git status` shows main 3 commits ahead of origin/main and the last storybook-deploy run is for 0dfb212 (2026-10-23), so the live site still serves the old Overview. Nothing was pushed by QA. Re-run after the push once storybook-deploy for 8d77033 is green. |

Needs the designer: the visual matrix acceptance for tablet and mobile (the six PNGs are fresh), the real 200 % zoom, and the held VoiceOver run. Artifacts are git-ignored (`packages/core/src/*/artifacts/`), so the PNGs live on this machine only.

## Earlier run — component-qa, 2026-10-23, trigger change, commit 9d5908e

Run by the build agent's stand-in for `component-qa` (the agent type is not registered in the session, so a general agent followed `.claude/agents/component-qa.md` literally; it is the first run of the agent and of the harness). Independent of the builder; nothing in the component, stories, tests, specs, tokens, CI or kickoff was edited. Verdict: **pass-with-improvements**, two new minor improvements (field-qa-15, field-qa-16), no bug.

| Layer | Result |
|---|---|
| 1 Static | pass: `bun run typecheck --force` 12/12, `bun run build --force` 6/6, `bun run test --force` 12/12 (Field 77/77, `@ds/core` 369, storybook test-runner 13 suites / 60 tests, story runtime 65 entries 0 failures); spec, ACs, qa front matter and all five mini-log entries validate against their schemas (ajv, draft 2020-12). Spec ↔ Figma: `figma.readAt` 2026-10-22T21:43:27Z, `figma-properties.json` recordedAt 2026-10-22 (a date, no time): same day, drift not provable either way; no live Figma read was made. |
| 2 Accessibility tree and behaviour | pass: Field browser battery 57/57 (was 55: it now includes the shared full-tree rules), Select 57/57, Button 85/85, story runtime 65/0. Plus my own sweep over all 11 stories × light and dark (`artifacts/ax-tree-all-stories.json`): full tree from the root, exactly one focusable named node per control (1; 2 in the two form stories; 15 in Overview), no ancestor repeating a name or description, nothing invalid except the Error story (1) and Overview's three error cells; Tab path is select, then button where there is one, then out, label and message never a stop. axe 0 violations on all 11 stories in both modes (battery). |
| 3 Visual matrix, zoom, reflow | pass: `qa:visual field` 9/9 clear (no horizontal overflow, no running animation under reduced motion); I looked at every PNG, see field-qa-15; I also captured the focus ring and the errored-and-focused select in both modes (`focus-*.png`). The zoom image is the viewport-width equivalent (640 px at 2×), not a real browser zoom. |
| 4 Screen reader (VoiceOver, Guidepup) | **not run (held: setup appears done; a live run needs the designer present and says go).** Not executed live: VoiceOver was never started, nothing was spoken, no `sr-*.txt` log exists. `verify-sr.mjs field --dry-run` (exit 0) proved the scenario file `field.sr.json` is well formed and that all three stories it names exist in the built Storybook (6 browser × scenario lines, 4 to 9 steps each). It did not prove that VoiceOver, Safari or Chrome produce the expected phrases, that the expectations are right (the file itself says the after-submit ones are derived and uncalibrated), or that the macOS permissions are in place. |
| 5 Live site smoke (Claude in Chrome) | pass, light theme, three scenarios, attributes read through the shadow roots, not speech: see `artifacts/live-smoke-chrome.txt`. The deploy is the commit under test by evidence (same 65 story entries, same content-hashed bundles as my local build); the deploy job's own status was not read. |

## Automated

- **Unit tests** — 77/77 (`cd packages/core && bunx vitest run src/field`; Select 137; 369 in `@ds/core`). One `describe` per testable criterion id in `field.ac.md` (36 testable, 10 manual; every testable id has a `describe` of the same name, none is orphaned). happy-dom has no form submission, so the failed submit is simulated by dispatching `invalid` on the control, and what it can prove is asserted: the event is prevented, the fallback message is the control's own, the form's message wins and the fallback never appears in any recorded mutation of the row or the control's description (for a listener on the form and one on the control), and a value clears the field's own error. Mutation-tested: the earlier 31, and 7 more for this pass, all caught (popup not prevented, the fallback decided synchronously, focus not handled, the field's own error not cleared, the form's message not winning, the fallback text not used in the row, the host-name warning removed).
- **Contrast, tokens, axe** — unchanged and passing: text ≥ 4.5:1 and the error icon ≥ 3:1 in both modes; no literal values; 0 axe violations in happy-dom (7 configurations × 2 modes) and in real Chromium on all 11 stories × 2 themes (Form Submit Fallback is the eleventh).
- **Code Connect Tier 1** — pass: 34 drift tests; the recorded properties of all four component sets were re-checked against Figma for this Read and are identical.
- **Full repo, forced (no cache)** — `bun run typecheck --force` 12/12, `build --force` 6/6, `test --force` 12/12; storybook test-runner 13 suites / 60 tests; story runtime "65 entries checked · 0 failures"; Button 84/84, Select 57/57.

## Real browser (Chromium 153 via Playwright, built Storybook, 55 checks, all pass)

`apps/storybook/scripts/verify-field-browser.mjs`; stable at 4× CPU throttle. Mutation-tested against the built bundle: the popup not prevented fails 3 checks, the fallback decided synchronously fails 2 (including the real-click case, the only one that can see it), focus not handled fails 7.

- **No browser popup (pixels)** — a real failed submit inside a field is pixel-identical to the same end state set by hand, for the fallback story and for Form Submit; a standalone `ds-select` is not (its event is not prevented, the image differs, it takes focus and shows its own error). The event is prevented only inside a field, read after the whole dispatch.
- **The fallback** — a form that sets nothing: the field is in Error with the control's own localized message (`Please select an item in the list.`), the icon, the border, `aria-invalid`, focus on the select, and exactly one invalid node described by that text; choosing a country clears them together and the helper text returns; the form then submits.
- **The form's message wins** — with a capture listener on the form, with a listener on the control (which runs after the field), and with a real click on a native submit button: the control's own text is never shown or used as its description at any moment, and the final message is the form's.
- **Focus** — two empty required fields: the first gets focus and both go into Error; a field before a native required input: the field's select is still the first and gets focus, restored after the browser's own move.
- **Unchanged and still passing** — the full accessibility tree (one named node, nothing invalid on load or after touching, no ARIA attribute on the host, a consumer-named host not invalid), enforced required with the Form Submit story driven by a real mouse, name and description, focus and label click, layout and tokens, wiring restored, reflow and no motion.

## Anti-"AI look" (01 §4)

0 hits, unchanged; the only visual addition is the Form Submit Fallback story, the same form as Form Submit with no handler.

## Manual — left for the designer

- **screen-reader — gate closed on evidence, not re-heard; the Guidepup run is not done.** The automated VoiceOver layer (`verify-sr.mjs field`, Safari then Chrome) was held on 2026-10-23: it speaks aloud and takes the screen, and its expectations are uncalibrated, so it waits for the designer to be present and say go. Listed as manual for this run. Safari + VoiceOver on 2026-10-20 (the designer's own captions) and the live site in Chrome on 2026-10-23, driven with real keys and read through the shadow roots (field-qa-7). *Accepted on evidence (designer), not re-heard* for VoiceOver in Chrome and Safari after the Chrome-duplicate and popup fixes. Optional follow-up: a VoiceOver spot-check in Safari on Form Submit Fallback, the one story never heard (field-qa-14). NVDA and Firefox: **not run**.
- **visual-matrix** — Overview × light/dark × desktop/tablet/mobile: all six recaptured on 2026-10-27 after the captions change and looked at by QA (field-qa-15 resolved; field-qa-17 is an optional polish); the designer's acceptance of tablet and mobile is still his.
- **zoom-review** — a real 200 % browser zoom; checked here only as the viewport-width equivalent.

## Not checked

The live VoiceOver run (layer 4) and its expectations; the storybook-deploy job status for 9d5908e (the live site was compared with the local build instead); a live Figma read for spec drift; the live site in dark mode and on tablet or mobile (layer 5 ran light only); Safari and Firefox (headless Chromium and Chrome only); Dev Mode rendering of the Code Connect snippet (field-qa-5); the 12 · Changelog headline (the designer's); the React wrapper at runtime (no test renders it, so C12 is not asserted); Firefox; the browser's own popup in browsers other than Chromium (the prevention is the HTML spec's mechanism, but only Chromium was run); and any control other than `ds-select` and a native `<input>` in the slot.

Added in the 2026-10-27 run: the live site for 8d77033 (not deployed, layer 5 not run); Firefox and NVDA (not run); any story other than Overview was only re-checked through the batteries, not by eye (the stories file changed for Overview only).
