---
component: field
specVersion: 0.2.0
run: "2026-10-21T00:10:00Z"
trigger: build
verdict: pass-with-improvements
automated:
  tests: 67/67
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
    observed: "The same duplicate named node exists for a standalone ds-select named with an aria-label attribute on its host, which is how Select's own stories name it (checked in Chromium: a generic node 'Country' beside the combobox 'Country'). Select mirrors the attribute onto its native select, but the attribute also names the host."
    expected: "A standalone select is announced once."
    fix: "Not changed: outside this ruling. The invalid half is covered for any host by ElementInternals.ariaInvalid. The name half is avoided by naming a standalone select with a label for or inside a ds-field, which select.mdx now says; the stories could be moved to a label for. Say if you want Select to take the name in some other way."
    ac: [select-a11y-1]
  - id: field-qa-11
    type: improvement
    category: drift
    source: "06 §spec-block"
    observed: "The updated block is inconsistent with itself: props[required].note still says value-missing is 'shown only after a submit attempt or once the control is touched', and the new behavior line says the control shows no error styling of its own and the form sets it after a failed submit. field.spec.json copies the block as written. Also, ds-field now sets an in-field attribute on its control, which the slot note's list of wired attributes (aria-label, aria-description, aria-required, size, invalid, required) does not name."
    expected: "The block states one behaviour, and its list of what the field sets is complete."
    fix: "Reword props[required].note and add in-field to the slot note in the Figma block, then re-run Read; the spec was not edited by hand."
    drift: { kind: screen, figma: "253:2041 · 08 · Spec (props[required].note, slots[default].note)", code: "packages/core/src/field/field.spec.json", proposed: "Reword props[required].note to match behavior[3] (no error of its own inside a Field; the form sets it after a failed submit) and add in-field to the slot note, then re-run Read.", breaking: false }
    ac: [field-int-9, field-int-10]

---

# Field — QA report

**Verdict: pass-with-improvements, with one bug found and fixed in this pass (field-qa-9). Needs the designer to re-run VoiceOver in Chrome and Safari after it lands.** Safari with VoiceOver passed (field-qa-7), so the light-DOM fallback is not needed. Chrome with VoiceOver failed on b222a88 (field-qa-9, a major): a second node announced the name and description again and said "invalid data". It is reproduced, fixed and asserted from the page root down.

## Automated

- **Unit tests** — 67/67 (`cd packages/core && bunx vitest run src/field`; Select 133; 355 in `@ds/core`). One `describe` per testable criterion id in `field.ac.md` (32 testable, 10 manual; every testable id has a `describe` of the same name and none is orphaned: this pass found one that was not and fixed it). happy-dom has no layout, accessibility tree, form submission or ElementInternals, so styling is asserted against the token references, and what the field does to the slotted control is asserted as the attributes and properties it sets, including on a real `ds-select` down to its native element. Mutation-tested: the earlier 26, and 5 more for this pass, all caught (the ElementInternals override removed, `in-field` ignored by the select, the field not setting `in-field`, ARIA written as host attributes again, a control that is not defined yet not waited for).
- **Contrast (SC 1.4.3, 1.4.11)** — pass, unchanged (label, asterisk, helper and error text ≥ 4.5:1, the error icon ≥ 3:1, against `background/default` and `/subtle`, both modes).
- **Tokens (R1, R2, R5)** — pass, unchanged.
- **axe** — 0 violations, twice: in happy-dom on 7 configurations × 2 modes, and in real Chromium on all 10 stories × 2 themes with real layout and real colour contrast (Form Submit is the tenth).
- **Code Connect Tier 1** — pass: 34 drift tests; the recorded properties were re-checked against Figma for this Read and are unchanged.
- **Full repo, forced (no cache)** — `bun run typecheck --force` 12/12, `build --force` 6/6, `test --force` 12/12; storybook test-runner 13 suites / 59 tests; story runtime "64 entries checked · 0 failures"; Button battery 84/84, Select battery 56/56.

## Real browser (Chromium 153 via Playwright, built Storybook, 42 checks, all pass)

`apps/storybook/scripts/verify-field-browser.mjs`, run from the storybook `test` script (the exit codes of all four batteries are combined). Stable at 4× CPU throttle. Mutation-tested against the built bundle in Chromium: the three that reproduce the Chrome + VoiceOver findings (the ElementInternals override removed, name and description back on the host as attributes, the control showing its own error from being touched) are all caught, and so is a host the consumer named being exposed as invalid.

- **The full accessibility tree, from the page root down (new)** — the earlier checks read only the native select and missed the host node. Now: exactly one node is named by the label and one described by the message, and it is the select; no node is exposed as invalid on load, host included; the select's host carries no ARIA attribute; even a host the consumer named is not exposed as invalid.
- **Required, enforced, with the error owned by the field** — a real `form.requestSubmit()` is blocked and focuses the select; a failed submit alone shows nothing (no border, no aria-invalid, no icon, the helper text unchanged, no invalid node); tabbing into and past it empty shows nothing; when the form sets `invalid` and the message, the border, the icon, the message and `aria-invalid` appear together on one node (the select, with the error as its description); choosing a value and clearing `invalid` removes them together and the form submits.
- **The Form Submit story, driven by a real mouse** — on load one named node and nothing invalid; pressing Place order with nothing chosen focuses the select and shows border, icon, message and invalid together; choosing a country clears them together and the form submits. (It first failed because the story's button host stretched across the grid and the click landed on empty host space: a story layout bug, fixed with `justify-self: start`.)
- **Name, description and focus** — the name is the label (never the placeholder) and follows an edit; the description is the message, becomes the error and is gone with the row; Tab goes before, select, after; a real click on the label focuses the select, also beside a disabled one (aria-disabled, never the attribute); the control draws its own ring and the field none.
- **Layout and tokens** — computed colours equal the tokens in both modes; rows 8 px apart, inline gaps 4 px, icon 16 px, label 12/14 at `sm` and 14/17 otherwise, message 14/20; the control forwarded to 32, 40 and 48 px; the field paints no box and fills 260 and 480 px; the label is not dimmed beside a disabled control.
- **Wiring is reversible** — while wrapped the select carries the field's properties and `in-field` and `required`; once removed its own are back.
- **Content, reflow and motion** — an unbreakable 70-character label and message wrap inside 200 px; no horizontal scroll at 320 px; no transition, animation or transform under reduced motion.

## Anti-"AI look" (01 §4)

0 hits, judged from the rendered Overview in light and dark in the first pass; the only visual change since is the new Form Submit story, a form with the field and a button.

## Manual — left for the designer

- **screen-reader — re-run after this pass.** VoiceOver in Chrome and in Safari on Required and Form Submit: the select is announced once, with its label, the helper text and "required", not a second time as a group, and not as "invalid data" before a failed submit; after pressing Place order empty, focus lands on the select and the border, icon, message and "invalid" arrive together. NVDA in Chrome the same. Safari passed once already (field-qa-7).
- **visual-matrix** — Overview × light/dark × desktop/tablet/mobile; tablet and mobile captures were not taken.
- **zoom-review** — a real 200 % browser zoom; checked here only as the viewport-width equivalent.

## Not checked

Dev Mode rendering of the Code Connect snippet (field-qa-5); the 12 · Changelog headline (the designer's); the React wrapper at runtime (it typechecks and builds, no test renders it, so C12 is not asserted); Firefox; and any control other than `ds-select` and a native `<input>` in the slot.
