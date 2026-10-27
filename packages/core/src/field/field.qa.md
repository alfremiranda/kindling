---
component: field
specVersion: 0.2.0
run: "2026-10-27T21:19:03Z"
trigger: change
verdict: pass-with-improvements
automated:
  tests: 77/77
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
    observed: "PARTLY RESOLVED. ec741f7 changed .claude/agents/component-qa.md to the schema's enum (build, change, scheduled, manual), and 08 §6 already says the same. .claude/skills/qa-component/SKILL.md line 10 still tells the caller to pass the trigger as `build` or `fix`, so the skill and the agent it invokes disagree, and `fix` is not valid in the schema. This run used trigger: change as asked."
    expected: "The agent's, the skill's and the schema's vocabularies agree (08 §6)."
    fix: "Change line 10 of .claude/skills/qa-component/SKILL.md to `build` or `change`. A skill edit, so the builder's or the designer's, not QA's."
    where: { file: ".claude/skills/qa-component/SKILL.md" }
  - id: field-qa-17
    type: improvement
    category: visual
    source: "judgement · Overview story"
    observed: "In the desktop Overview the state captions do not line up across a row: the 'without message' cell has no message row, so its caption sits directly under the select (y 129 / 304 / 487 px at 1440, against 157 / 332 / 515 px for its four neighbours), and at that height, in the slot where the others show the 14 px helper text, a 12 px caption could be read as the field's message. Seen in packages/core/src/field/artifacts/visual-overview-light-desktop.png and -dark-desktop.png. At tablet and mobile the same cell reads fine because each caption is under its own cell."
    expected: "One caption baseline per row so the captions read as labels of the cells, not as part of them (01 §4)."
    fix: "Optional, story only: put the captions above the cells, or let each figure fill its row height and anchor the caption to the bottom (align-self: end), or give the without-message cell a spacer. The component is unaffected."
    where: { story: "Overview", device: desktop, file: "packages/core/src/field/field.stories.ts" }

---

# Field — QA report

**Verdict: pass-with-improvements. Field is accepted as done by the designer (2026-10-23), with three manual items still his: the tablet and mobile visual matrix, 200 % zoom, and the 12 · Changelog headline.** The screen-reader gate (field-qa-7, field-qa-9) is closed on the evidence recorded under field-qa-7, and it says what that evidence is not: VoiceOver's spoken output was not re-heard after the Chrome-duplicate and popup fixes, so those items read *accepted on evidence (designer), not re-heard*. This pass builds the designer's two rulings: the browser's own validation popup never shows inside a Field and the Field goes into Error itself on a failed submit (field-qa-12), and the standalone-select naming finding is handled by stories, documentation and a warning (field-qa-10).

## This run — component-qa, 2026-10-27, trigger change, commit 8d77033

Triggered by the builder's stories-only change to the Overview story (field-qa-15). Independent of the builder; nothing in the component, stories, tests, specs, tokens, CI or kickoff was edited. Verdict: **pass-with-improvements**: field-qa-15 is resolved, one new minor improvement (field-qa-17), field-qa-16 only partly resolved, no bug. Layer 4 is not run, held for the designer: VoiceOver was never started and nothing was spoken during this run.

| Layer | Result |
|---|---|
| 1 Static | pass: `bun run typecheck --force` 12/12, `build --force` 6/6, `test --force` 12/12 (Field 77/77, run again on its own; story runtime 65 entries 0 failures; screen-reader matcher 17/17). Spec, ACs, the previous qa.md and all mini-log entries validated against their schemas (ajv 8.20, draft 2020-12, run from outside the repo because the repo has no ajv). Spec ↔ Figma: `figma.readAt` 2026-10-22T21:43:27Z, `figma-properties.json` recordedAt 2026-10-22 (a date only): same day, drift not provable either way; no live Figma read, as last time. |
| 2 Accessibility tree and behaviour | pass: Field browser battery 57/57 (axe 0 on 11 stories x light and dark, full tree, focus, forms, no console errors), Select 57/57, Button 85/85, story runtime 65/0. My own sweep, 11 stories x 2 themes, full tree from the root, plus real Tab presses: no ancestor repeats a name or description, no second named node for a control, no named figure or group from the new captions, one invalid node in Error and three in Overview (its three error cells), none in any other story; Overview exposes 15 focusable named selects and Tab walks them in DOM order, disabled ones included (R8). Written to `artifacts/ax-tree-all-stories.json` (the file was replaced). |
| 3 Visual matrix, zoom, reflow | pass: `qa:visual field` 9/9 clear, 0 px overflow everywhere, no running animation under reduced motion. I looked at all nine PNGs: field-qa-15 is resolved (captions under every cell, five states in one row at 1440, 3 + 2 at 834, one column at 390, nothing clipped, no overflow); one polish point, field-qa-17. The zoom image is still the 640 px at 2x equivalent, not a real browser zoom. |
| 4 Screen reader (VoiceOver, Guidepup) | **not run (held for the designer).** `verify-sr.mjs field --dry-run` exit 0: the scenario file is well formed and the three stories exist (Safari and Chrome x required, form-submit, form-submit-fallback). No log, no `sr-*.txt`. The Overview change does not touch any story a scenario uses. |
| 5 Live site smoke (Claude in Chrome) | **not run (commit not deployed).** The tools are present, but `git status` shows main 3 commits ahead of origin/main and the last storybook-deploy run is for 0dfb212 (2026-10-23), so the live site still serves the old Overview. Nothing was pushed by QA. Re-run after the push once storybook-deploy for 8d77033 is green. |

Needs the designer: the visual matrix acceptance for tablet and mobile (the six PNGs are fresh), the real 200 % zoom, and the held VoiceOver run. Artifacts are git-ignored (`packages/core/src/*/artifacts/`), so the PNGs live on this machine only.

## Previous run — component-qa, 2026-10-23, trigger change, commit 9d5908e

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
