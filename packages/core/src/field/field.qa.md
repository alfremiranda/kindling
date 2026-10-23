---
component: field
specVersion: 0.2.0
run: "2026-10-22T22:30:00Z"
trigger: build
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
dod: [C7, C8, C9, C10, C11, C13, C14, C15, C17, C18, C19, C20, C22, C23, C30, C31, C32, C33]
findings:
  - id: field-qa-1
    type: improvement
    category: a11y
    source: "judgement · slots[default] · behavior[1] · flags[shadow-wiring]"
    observed: "The block's original wiring (<label for> and aria-describedby) cannot work across the shadow boundary, so the field wires the control through its public API (accepted by the designer; the block now says so). Its weak link was aria-description, ARIA 1.3. Safari with VoiceOver passed on 2026-10-20 (field-qa-7); Chrome with VoiceOver found two further problems in the wiring, now fixed (field-qa-9)."
    expected: "The control's accessible name is the label and its description is the message, announced once, in every browser and screen reader the system targets."
    fix: "Accepted as built. The light-DOM fallback is not needed. Chrome with VoiceOver and NVDA still need a re-check by the designer after this pass (field-qa-9)."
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
    fix: "PASSED. Manual, recorded with the captions and the date; the light-DOM fallback is not needed. One further caption, after touching and leaving the select empty, added 'invalid data' while the field still described it with the helper text: that is field-qa-8, resolved below."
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
    fix: "Fixed in two parts, each isolated in the browser first. (1) The field sets the name, description and required state through the control's properties, not as attributes on its host: on a ds-select they are plain properties, so the host has no name or description and the browser drops it from the tree, which removes both the group and the invalid state in this context. On a native element the property reflects to the attribute, which is what it needs. (2) ds-select tells the browser through ElementInternals.ariaInvalid that the host is not invalid, without a DOM attribute and without touching the validity, so a named host (a consumer's own aria-label) is not exposed as invalid either; requestSubmit() is still blocked. The full tree is now asserted from the page root down: one node named by the label and one described by the message, none invalid on load or after touching, one invalid node after the form sets invalid, no ARIA attribute on the host. Needs the designer to re-run VoiceOver in Chrome and Safari."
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

---

# Field — QA report

**Verdict: pass-with-improvements.** Not done until Alfredo re-runs VoiceOver in Chrome and Safari and NVDA in Chrome (field-qa-9, field-qa-1). This pass builds the designer's two rulings: the browser's own validation popup never shows inside a Field and the Field goes into Error itself on a failed submit (field-qa-12), and the standalone-select naming finding is handled by stories, documentation and a warning (field-qa-10).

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

- **screen-reader — re-run after this pass.** VoiceOver in Chrome and Safari, and NVDA in Chrome, on Required, Form Submit and Form Submit Fallback: the select is announced once; pressing Place order empty puts focus on the select, shows no native popup, and the error is read once (in Fallback, in the browser's own words; in Form Submit, "Choose a country") together with "invalid". Safari passed once already (field-qa-7).
- **visual-matrix** — Overview × light/dark × desktop/tablet/mobile; tablet and mobile captures were not taken.
- **zoom-review** — a real 200 % browser zoom; checked here only as the viewport-width equivalent.

## Not checked

Dev Mode rendering of the Code Connect snippet (field-qa-5); the 12 · Changelog headline (the designer's); the React wrapper at runtime (no test renders it, so C12 is not asserted); Firefox; the browser's own popup in browsers other than Chromium (the prevention is the HTML spec's mechanism, but only Chromium was run); and any control other than `ds-select` and a native `<input>` in the slot.
