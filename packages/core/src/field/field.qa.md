---
component: field
specVersion: 0.3.0
run: "2026-11-06T15:36:25Z"
trigger: change
verdict: pass-with-improvements
automated:
  tests: 100/100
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
    observed: "Group mode (fieldset with a legend, props[group], six matrix cells, one behaviour line) is in the spec and the Figma block and is not built; there is no group AC and no Group story, and code connect leaves Group unmapped on purpose. Reported as a known open item, as instructed, not as a failure."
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
---

# Field — QA report

**Verdict of the fifth run, 2026-11-06: pass-with-improvements. field-qa-23 (the error line with show-message off) is built as ruled and holds in real Chromium, field-int-2 without a counter is unchanged, and the counter behaviour of field-qa-18 to -25 is unchanged by the change (the 26-check counter script and the lifecycle script give the same results as run 4). Two minor improvements are new (field-qa-27, field-qa-28); field-qa-25 (a counter scenario for the parked VoiceOver run) and field-qa-26 (group mode) stay open.** **Earlier, the verdict of the fourth run, 2026-10-28: pass-with-improvements. The counter fixes hold in real Chromium; field-qa-18, -19, -20, -21 (first edge), -22 and -24 are resolved, field-qa-25 is resolved except the VoiceOver scenario, field-qa-23 stays open for a ruling, field-qa-26 (group mode) is the known open item. The verdicts below it are older: the third run (earlier today) was fail, the one before that pass-with-improvements. Field is accepted as done by the designer (2026-10-23), with three manual items still his: the tablet and mobile visual matrix, 200 % zoom, and the 12 · Changelog headline.** The screen-reader gate (field-qa-7, field-qa-9) is closed on the evidence recorded under field-qa-7, and it says what that evidence is not: VoiceOver's spoken output was not re-heard after the Chrome-duplicate and popup fixes, so those items read *accepted on evidence (designer), not re-heard*. This pass builds the designer's two rulings: the browser's own validation popup never shows inside a Field and the Field goes into Error itself on a failed submit (field-qa-12), and the standalone-select naming finding is handled by stories, documentation and a warning (field-qa-10).

## This run — component-qa, 2026-11-06, trigger change, fifth run, uncommitted working tree on fc4d876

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
