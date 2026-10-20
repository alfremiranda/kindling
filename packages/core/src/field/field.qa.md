---
component: field
specVersion: 0.2.0
run: "2026-10-20T22:30:00Z"
trigger: build
verdict: pass-with-improvements
automated:
  tests: 61/61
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
    observed: "The block's original wiring (<label for> and aria-describedby) cannot work: the label and the message are public parts in the field's shadow root and the control is slotted into the page, and an id reference does not cross that boundary. Checked in Chromium 153 against the real accessibility tree: a shadow-root <label for> gives a light-DOM control an empty name, an aria-describedby from the shadow root gives it no description, and even a light-DOM <label for> does not name a ds-select. Mirrored attributes on the native element do work. The designer accepted the public-API wiring and the block now says so (flag shadow-wiring). Its weak link is aria-description: ARIA 1.3, working in Chromium, not verified anywhere else."
    expected: "The control's accessible name is the label and its description is the message, in every browser and screen reader the system targets."
    fix: "Not done until Safari with VoiceOver confirms the helper and error text are read (designer's ruling). If they are not, switch to the light-DOM label and message with element reflection (real id semantics, but ::part(label) and ::part(message) would go). Recorded as a manual item for the designer below; VoiceOver is not automated."
    ac: [field-a11y-2, field-a11y-3, field-a11y-4, field-cmp-5, field-cmp-7]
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
    observed: "Safari with VoiceOver has not been run. aria-description is ARIA 1.3 and was confirmed only in Chromium's accessibility tree. Firefox was not run either."
    expected: "VoiceOver in Safari reads the helper text, and in the error state the error message, when the select is focused."
    fix: "Designer's manual item, and the condition for calling Field done: open Storybook › Atoms/Field › Playground and Error in Safari with VoiceOver and listen for the message after the label and role. If it is not read, switch to light-DOM label and message with element reflection (field-qa-1)."
    ac: [field-a11y-3, field-a11y-4, field-cmp-7]
  - id: field-qa-8
    type: improvement
    category: ux
    source: "judgement · SC 1.4.1"
    observed: "Following the ruling that the error shows once the control is touched, an empty required select that has been tabbed past turns its border to the error colour and is reported aria-invalid, while the field still shows its helper text in the helper colour: the field's own error state (message, icon) is set by the form through invalid and message, not by the control's validity. Between the touch and the form setting them, the visible error cue is the border colour alone (aria-invalid carries it for assistive technology)."
    expected: "Colour is never the only visible channel for an error (SC 1.4.1)."
    fix: "Not changed: how the field learns that its control is invalid (listening for the control's invalid event, or an invalid-on-touch rule in the field) was not in the ruling, and it would have the field choose the error text. Needs a decision; the form-level pattern in the docs covers the submit path."
    ac: [field-a11y-7, field-int-9]
---

# Field — QA report

**Verdict: pass-with-improvements. Not done until Safari with VoiceOver confirms the message is read (field-qa-7).** No blockers or majors. This is the second pass: the designer's rulings on the first (field-log-2, select-log-5) are built, the block was re-read from Figma and `field.spec.json` regenerated from it (the diff is the block's own changes). Two open items need the designer: qa-7 (the Safari check, which gates done) and qa-8 (the visible error cue between a touch and the form setting `invalid`).

## Automated

- **Unit tests** — 61/61 (`cd packages/core && bunx vitest run src/field`; Select 128; 344 in `@ds/core`). One `describe` per testable criterion id in `field.ac.md` (30 testable, 9 manual; every testable id has a `describe` of the same name and none is orphaned). happy-dom has no layout, accessibility tree, form submission or ElementInternals, so styling criteria are asserted against the token references in `static styles` (cross-checked with the real `tokens.css` and with `field.spec.json`: exactly the 5 `field/*` tokens), and what the field does to the slotted control is asserted as the attributes it sets, including on a real `ds-select` down to its native element. Mutation-tested: 18 mutations of the component from the first pass and 8 of the new behaviour, all caught. The 8: the native `required` back on Select's inner select, the invalid state shown before any interaction, blur not counting as a touch, a failed submit (the `invalid` event) not noticed, a form reset keeping the error, validity no longer reported to the form, the field not setting `required` on the control, the field generating an id again.
- **Contrast (SC 1.4.3, 1.4.11)** — pass. Label, asterisk, helper and error text ≥ 4.5:1 and the error icon ≥ 3:1 against `color/background/default` and `color/background/subtle` in light and dark. The sheet's own numbers (for example 12.60:1 for the light label, here 12.52:1) agree to within about 0.1, the known difference between its plain sRGB formula and the repo's helper; every pair clears its threshold either way.
- **Tokens (R1, R2, R5)** — pass. No colour literal, no raw `px` outside the `calc(… * 1px)` wrapper, no primitive token; every `var()` fallback equals the value the token build emits; the five `field/*` tokens resolve and differ between light and dark.
- **axe** — 0 violations, twice: in happy-dom on 7 configurations × 2 modes, and in real Chromium on all 9 stories × 2 themes with real layout and real colour contrast.
- **Code Connect Tier 1** — pass: `figma connect parse` finds 4 connections for 4 specs; 34 drift tests; the recorded properties were re-checked against Figma for this Read and are unchanged.
- **Full repo, forced (no cache)** — `bun run typecheck --force` 12/12, `build --force` 6/6, `test --force` 12/12; storybook test-runner 13 suites / 58 tests; story runtime "63 entries checked · 0 failures"; Button battery 84/84, Select battery 55/55.

## Real browser (Chromium 153 via Playwright, built Storybook, 34 checks, all pass)

`apps/storybook/scripts/verify-field-browser.mjs`, run from the storybook `test` script (the exit codes of all four batteries are combined). Also stable at 4× CPU throttle. Mutation-tested against the built bundle in the first pass (aria-label mirror removed, native `required` for `aria-required`, label click relay removed, message row reserved, wrong gap token: all caught).

- **Computed colours equal the tokens** for label, asterisk, message and the error icon (the custom property and the real glyph stroke), default and error, both modes.
- **The accessibility tree of a real `ds-select` in the field** — the name is the label (never the placeholder) and follows an edit; the description is the message, becomes the error while invalid and is gone when the row is off; `invalid` is reported only when the field is invalid.
- **Required is enforced, and its error is deferred** — on load the select has `required` and `aria-required` and is not reported invalid (attributes and tree); a real `form.requestSubmit()` is blocked and focuses the select; afterwards it carries `aria-invalid`, is invalid in the tree and has the error border colour; choosing a value clears it and the form submits; tabbing into and past an empty required select shows invalid only once it is left.
- **Focus** — Tab goes before, select, after (the label and message are not stops); a real click on the label focuses the select, and beside a disabled one still does (aria-disabled, never the attribute); the control draws its own 3px ring and the field none.
- **The message row** — helper to error keeps the height (93 px at `md`), keeps the same node and never has two; with the row off the field is exactly label row + gap + control (65 px).
- **Spacing, type and icon at `sm`, `md` and `lg`** — rows 8 px apart, inline gaps 4 px, icon 16 px, label 12/14 at `sm` and 14/17 otherwise, message 14/20 at every size, Inter, the control forwarded to 32, 40 and 48 px.
- **No box of its own** — transparent, no border, no padding, no shadow, and it fills 260 and 480 px containers exactly.
- **Wiring is reversible** — while wrapped the select carries the field's attributes; once removed its own are back.
- **Content and reflow** — an unbreakable 70-character label and message wrap inside 200 px; Overview has no horizontal scroll at 320 px.
- **No motion** — under `prefers-reduced-motion: reduce` every part has a `0s` transition, no animation and no transform.
- **Label beside a disabled control** keeps `field/label/foreground` in both modes.

Real findings of this pass: my own measurement read the error border mid-transition (168,20,32 against 169,19,31) and failed once; it now waits for `duration/fast` to settle. Nothing in the component changed for it.

## Resolved in this pass (field-log-2, select-log-5)

- **field-qa-2** — `required` enforces: the field sets `required` and `aria-required`; `ds-select` reports value-missing through ElementInternals and shows it only after a touch or a failed submit; the inner select no longer carries the native `required`.
- **field-qa-3** — errors are announced form-level, not by the field: no role, no live region (field-a11y-12), documented in field.mdx.
- **field-qa-6** — the row renders only when `message` has text; `show-message="false"` force-hides it (spec note updated; the code already did this).
- **No generated id** — the block no longer says the field generates one, so it stopped: nothing depends on ids and the field adds none (`for` only picks the control).
- **Select's stale text** — `select-cmp-8`, `select-a11y-2` and `select-a11y-6`'s manual note, and the two hints in `select.spec.json`, now describe a ds-field that exists.

## Anti-"AI look" (01 §4)

0 hits, judged from the rendered Overview in light and dark in the first pass; nothing visual changed in this one. No gradients, glass or glow; the asterisk is muted and not danger red; the error is an icon and text; there is no hover or motion; the label beside the disabled select is not dimmed.

## Manual — left for the designer

- **screen-reader, Safari + VoiceOver: the condition for calling Field done (field-qa-7).** Open Storybook › Atoms/Field › Playground and Error in Safari with VoiceOver and listen: after the label and role the helper text is read, and in the error state the error message. `aria-description` is ARIA 1.3 and was confirmed only in Chromium's accessibility tree. If it is not read, switch to light-DOM label and message with element reflection (field-qa-1). Then VoiceOver or NVDA in Chrome on Required: announced as required and not as invalid before interaction.
- **visual-matrix** — Overview × light/dark × desktop/tablet/mobile; tablet and mobile captures were not taken.
- **zoom-review** — a real 200 % browser zoom; checked here only as the viewport-width equivalent.

## Not checked

Dev Mode rendering of the Code Connect snippet (field-qa-5); the 12 · Changelog headline (the designer's); the React wrapper at runtime (it typechecks and builds, no test renders it, so C12 is not asserted, as for Select); Firefox and Safari behaviour; and any control other than `ds-select` and a native `<input>` in the slot.
