## 2026-12-28 · v0.4.0 · Select: chevron centred under Input's clear button

<!-- {"id": "select-log-18", "date": "2026-12-28", "version": "0.4.0", "type": "fix", "by": "agent", "requestedBy": "designer", "specVersion": "0.2.0", "qa": "pass-with-improvements", "breaking": false, "figma": "214:1255", "stories": [], "decisions": [{"kind": "rule", "status": "unreviewed", "summary": "Chevron centre = Input clear-button centre (gap + half of size/component/xs), not the text inset"}], "open": []} -->

**What changed.** The chevron now sits on the same centre line as Input's clear (x) button at every size: its gap plus half of `size/component/xs`, less half the icon. Select was 4 to 12px further in, Combobox 4 to 7px.

**Why.** Alfredo, testing Kindling in a small flow: the x and the chevron should align, and moving the chevron looked better than moving the x.

**Look at.** Storybook › Select › Overview, both modes, next to Input.

**QA.** pass-with-improvements. VoiceOver and live site not run.

**Figma.** Masters updated to match: the chevron sits in a 24px slot (`size/component/xs`) and the box's right padding is `spacing/inline/xs` (small) or `spacing/inline/sm` (medium, large). Measured chevron centre from the edge: 17 / 21 / 21 px. No new token. Handoff-sheet wording not re-read.

**Open.** None.

## 2026-12-24 · v0.4.0 · Select: hover row confirmed in Figma, caption count fixed

<!-- {"id":"select-log-17","date":"2026-12-24","version":"0.4.0","type":"docs","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"not-run","breaking":false,"figma":"214:1255","stories":[],"answers":[{"entry":"select-log-16","answer":"select-qa-17 resolved. The Select 07 Tokens table in Figma already has select/background/hover (14 rows); its caption said Thirteen and now says Fourteen (222:1443). The 08 block holds no token rows, so it needed no edit. No change in the repo code."}],"decisions":[],"open":[]} -->

**What changed.** select-qa-17 resolved. The Select 07 Tokens table in Figma already has select/background/hover (14 rows); its caption said Thirteen and now says Fourteen (222:1443). The 08 block holds no token rows, so it needed no edit. No change in the repo code.

**Why.** Close the findings that need no design call.

## 2026-12-24 · v0.4.0 · Select: Figma read for select-qa-17

<!-- {"id":"select-log-16","date":"2026-12-24","version":"0.4.0","type":"docs","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"not-run","breaking":false,"figma":"214:1255","stories":[],"answers":[{"entry":"select-log-15","answer":"Read the Select 08 block (223:1544): the variable select/background/hover exists, the block text has no select/background row. select-qa-17 stays open with that evidence; the designer adds the row. No change in the repo."}],"decisions":[],"open":["select-qa-17 (add the background/hover row to the Select 08 block in Figma)"]} -->

**What changed.** Read the Select 08 block (223:1544): the variable select/background/hover exists, the block text has no select/background row. select-qa-17 stays open with that evidence; the designer adds the row. No change in the repo.

**Why.** Close the findings that need no design call.

## 2026-12-23 · v0.4.0 · Select: hover fills the box (select-qa-9, select-qa-11)

<!-- {"id":"select-log-15","date":"2026-12-23","version":"0.4.0","type":"feature","by":"agent","requestedBy":"designer","specVersion":"0.2.0","qa":"not-run","breaking":false,"figma":"214:1255","stories":["Hover","Overview"],"tokens":["select/background/hover"],"decisions":[{"kind":"taste","status":"accepted","summary":"Alfredo chose a hover fill step over weakening the filled border; the fill aliases color/background/subtle (gray/100 light, gray/900 dark, #2e3134 in dark) and the border stays as is; Input, Select and Textarea get the same step so one hover feel"},{"kind":"tradeoff","status":"unreviewed","summary":"the fill also applies to an empty control and moves background-color over duration/fast with the border; read-only, error and disabled come later in the cascade and keep their own fill"}],"open":["Run component-qa on this change"]} -->

**What changed.** New token `select/background/hover` (aliases `color/background/subtle`). `:hover` now sets the fill as well as the border, and `background-color` transitions with the border. Figma: variable added to Component collection, every Hover variant bound, handoff Token Row added; `select.spec.json` hover background re-pointed.

**Why.** Hover against the filled border was 1.36:1 light and 1.13:1 dark, so hover on a filled control was hard to see (select-qa-9, select-qa-11).

**Look at.** Storybook › Select › Hover and Overview, both modes.

**Tokens.** One added: `select/background/hover`.

**QA.** not run yet.

---

## 2026-12-23 · v0.3.2 · Fourth component-qa run (trigger change): ariaDescribedByElements forwarding works, no Select test covers it, pass-with-improvements

<!-- {"id":"select-log-14","date":"2026-12-23","version":"0.3.2","type":"docs","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"pass-with-improvements","breaking":false,"figma":"214:1255","stories":["Overview"],"answers":[{"entry":"select-log-13","answer":"forwarding reaches the inner select in Chromium; battery 60/60, 141/141 unit tests, axe 0; select-qa-14: no Select test asserts it"}],"decisions":[],"open":["select-qa-14","VoiceOver and live-site layers not run"]} -->

**What changed.** QA artefacts only: `select.qa.md`, Overview screenshots in `artifacts/`.

**QA.** pass-with-improvements. select-qa-14 is new (add a forwarding test). VoiceOver: not run (Linux). Live site: not run.

---

## 2026-11-26 · v0.3.2 · Select: forwards ariaDescribedByElements and ariaLabelledByElements to its native element

<!-- {"id": "select-log-13", "date": "2026-11-26", "version": "0.3.2", "type": "feature", "by": "agent", "requestedBy": "designer", "specVersion": "0.2.0", "qa": "not-run", "breaking": false, "figma": "214:1255", "stories": [], "decisions": [{"kind": "rule", "status": "accepted", "summary": "The host takes ariaDescribedByElements and ariaLabelledByElements and forwards them to its native element, next to the description or label the control already gives itself, through one shared mixin on every ds-* control (Cowork, 2026-11-10; the Tooltip's tier 2)"}], "open": ["QA pending"]} -->

**What changed.** The host has `ariaDescribedByElements` and `ariaLabelledByElements` (the shared `AriaRefs` mixin, `internal/aria-refs.ts`) and hands them to its native element, next to its own description or label; where the browser has no element reflection the text is mirrored as `aria-description` or `aria-label`. Nothing is visible and no existing attribute or prop changed.

**Why.** A `<ds-tooltip>` cannot point `aria-describedby` into a shadow root; Cowork ruled on 2026-11-10 that every `ds-*` control gets the same contract, not only Button.

**Look at.** The Tooltip's Overview story; the Tooltip's tests for this control.

**QA.** Not run yet.

## 2026-10-28 · v0.3.1 · The spec follows the 08 block after the token sync

<!-- {"id":"select-log-12","date":"2026-10-28","version":"0.3.1","type":"spec","by":"agent","requestedBy":"designer","specVersion":"0.2.0","qa":"not-run","breaking":false,"figma":"214:1255","stories":[],"decisions":[{"kind":"rule","status":"accepted","summary":"select/border/hover aliases color/foreground/strong (ruling A1); the component reads the token by name, so no code changed; the spec's alias, hint and flag text follow, and behavior[0] and reducedMotion use the 08 block's wording"}],"open":["the live VoiceOver run is parked until after launch"]} -->

**What changed.** `select.spec.json` only: the hover border's `aliasOf`, the precedence note and the flag text say `color/foreground/strong`; `behavior[0]` and `a11y.reducedMotion` use the 08 block's wording. No component code changed: the hover colour comes from the token, and Select already animates its border.

**Why.** Rulings A1 and C3, and the 08 block as read on 2026-10-28.

**QA.** Not run: no code or story changed.

## 2026-10-27 · v0.1.6 · Third component-qa run (trigger change): the Overview fix and the new battery checks confirmed, pass-with-improvements

<!-- {"id":"select-log-11","date":"2026-10-27","version":"0.1.6","type":"docs","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"pass-with-improvements","breaking":false,"figma":"214:1255","stories":["Overview"],"answers":[{"entry":"select-log-10","answer":"select-qa-7, -8 and -10 are resolved and the spec wording of -12 is resolved: Overview has 30 captioned cells in both modes and reflows to 320 px with 0 px overflow; the precedence check and the computed-font check fail when the rules are swapped or the typography is reverted to label/md (mutated on copies); 60/60 browser checks, 141/141 unit tests, axe 0 on 44 stories x 2 modes; the live site matches"}],"decisions":[{"kind":"rule","status":"unreviewed","summary":"verdict pass-with-improvements: no bug left open; select-qa-9 and -11 remain designer calls, select-qa-12 now also covers a spec line edited by hand, select-qa-13 (R23, no changeset in 96007ad) is new"},{"kind":"tradeoff","status":"unreviewed","summary":"select-qa-8 is corrected: the first run said a swap of select.is-filled and select:hover would pass both suites, but the unit suite already asserted the source order and fails on a swap; what was missing was the rendered check, which the builder added"}],"open":["hover against the filled border is 1.36:1 in light and 1.13:1 in dark (select-qa-9, designer call, shared with Input)","Select animates its border and Input does not (select-qa-11, designer call)","the 30 matrix node ids and the behavior[0] wording are not checked against Figma 214:1255 from this session (select-qa-12)","96007ad adds no changeset (select-qa-13)","screen-reader pass held for the designer; Escape on the open list stays manual (select-qa-4)"]} -->

**What changed.** Nothing in the component, stories, tests or spec. `select.qa.md` has a new run on top (the two earlier runs are kept below it); select-qa-5, -7, -8 and -10 are marked resolved, select-qa-12 is narrowed and select-qa-13 is added. Artefacts added: `select-overview-measurements.txt` (30 cells, borders, overlap and overflow at 320, 390, 834 and 1440, both modes), `mutation-select-run3.txt`, `visual-overview-light-320.png` and `-dark-320.png`; the nine matrix PNGs, the battery log, the keyboard log, the computed measurements and the accessibility-tree sweep are re-captured.

**Why.** Every change is checked by an agent that did not write it (08 Q14); this follows select-log-10.

**Look at.** Storybook › Atoms › Select › *Overview*, both modes, at desktop, tablet, mobile and 320 px: 30 captioned cells.

**Decisions I made.** See the `decisions` array. Both unreviewed. The second corrects an error in my first run.

**Open.** The five in the `open` array. For the designer: select-qa-9 and select-qa-11.

## 2026-10-27 · v0.1.6 · Select's Overview draws the whole matrix, and the precedence is asserted in the browser

<!-- {"id":"select-log-10","date":"2026-10-27","version":"0.1.6","type":"fix","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"not-run","breaking":false,"figma":"214:1255","stories":["Overview"],"answers":[{"entry":"select-log-9","answer":"select-qa-7, -8, -10 and the spec wording of select-qa-12 are fixed; -9 and -11 are designer calls and stay open"}],"decisions":[{"kind":"tradeoff","status":"unreviewed","summary":"the Overview draws every Figma matrix cell, 10 a size, 30 in all, each captioned, with the column minimum min(280px, 100%) so it reflows to 320 px (the first version overflowed by 4 px there)"}],"open":["hover against the filled border is 1.36:1 in light and 1.13:1 in dark (select-qa-9, designer call, shared with Input)","Select animates its border and Input does not (select-qa-11, designer call)","the 30 matrix node ids are not checked against Figma 214:1255 from this session (select-qa-12)"]} -->

**What changed.** `select.stories.ts` (the Overview draws all 30 matrix cells, captioned), `verify-select-browser.mjs` (two new checks: a filled select at rest, hovered, in error, disabled and focused takes the filled, hover, error, disabled and focus borders in that precedence, with a real mouse and Tab; and the computed font of the value text equals `typography/body/sm` at sm and `body/md` at md and lg) and one line of `select.spec.json` (behavior[0] says the options are mirrored, as the component does).

**Why.** select-qa-7, -8, -10 and -12 of the `change` run after d3886e7.

**Look at.** Storybook › Atoms › Select › *Overview*, both modes.

**QA.** Not re-run yet.

## 2026-10-27 · v0.1.5 · Second component-qa run (trigger change): pass-with-improvements, the shared Input changes confirmed

<!-- {"id":"select-log-9","date":"2026-10-27","version":"0.1.5","type":"docs","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"pass-with-improvements","breaking":false,"figma":"214:1255","stories":["Overview","Filled"],"answers":[{"entry":"select-log-8","answer":"confirmed in Chromium: with a value the border is select/border/filled in both modes; sm text is body/sm 14/20/400 and md and lg body/md 16/24/400, equal to the typography classes; min-height stays 32/40/48 and nothing clips; hover and disabled borders equal the re-aliased tokens; Field, option list and the F28 extender did not move; 57/57 browser checks, 141/141 unit tests, axe 0 on 23 stories x 2 modes"}],"decisions":[{"kind":"rule","status":"unreviewed","summary":"verdict pass-with-improvements: one minor bug (select-qa-7, Overview draws 18 of the 30 matrix cells, the same gap Input had in input-qa-1) and five improvements; no blocker or major"},{"kind":"rule","status":"unreviewed","summary":"live VoiceOver is recorded as not run (held for the designer) and the live-site smoke as not run (commit not deployed); screen-reader, visual-matrix and keyboard-review stay under manual"},{"kind":"tradeoff","status":"unreviewed","summary":"the 30 Figma variant ids were checked against the recorded component properties, not against node 214:1255, because the QA session had no Figma tools; select-qa-8 and select-qa-10 are by reading, not mutation, because QA does not edit the component"}],"open":["select-qa-7 (minor): Overview does not draw has-value hover, focus, error or an empty disabled, and has no captions","select-qa-8: no check asserts hover, focus, error or disabled over a filled select, and the outcome depends on rule order","select-qa-9: hover border against the filled border is 1.36:1 light and 1.13:1 dark (design call, shared with input-qa-3)","select-qa-10: the body text style is asserted as source text only; I measured it, no browser check","select-qa-11: Select animates its border and Input does not (design call, input-qa-6)","select-qa-12: spec not verifiable against Figma here; behavior[0] still says options are projected"]} -->

**What changed.** Nothing in the component. `select.qa.md` has a new run on top (the build run is kept below it); six findings are added (select-qa-7 to -12). Artefacts added: the nine matrix PNGs re-captured, `visual-filled-vs-empty-light.png` and `-dark.png`, `visual-text-zoom-100.png` and `-200.png`, `select-computed-measurements.txt`, `keyboard-select-playground.txt`, `ax-tree-all-stories.json` (11 Select and 12 Field stories, both modes) and `browser-battery-select.txt`.

**Why.** Every change is checked by an agent that did not write it (08 Q14); this follows select-log-8.

**Look at.** Storybook › Atoms › Select › *Overview*, both modes: the filled cell has the darker border; only 18 of the 30 matrix cells are drawn and none is captioned (select-qa-7). `artifacts/select-computed-measurements.txt`: real hover, focus, error and disabled on a filled select, and the computed font at each size.

**Decisions I made.** See the `decisions` array. All unreviewed.

**Open.** The six in the `open` array. For the designer: select-qa-9 (hover against filled, shared with Input) and select-qa-11 (transition).

## 2026-10-27 · v0.1.5 · Select follows the shared Input changes: a filled border and the body text styles

<!-- {"id":"select-log-8","date":"2026-10-27","version":"0.1.5","type":"spec","by":"agent","requestedBy":"designer","specVersion":"0.2.0","qa":"not-run","breaking":false,"figma":"214:1255","stories":["Filled","Overview"],"decisions":[{"kind":"rule","status":"unreviewed","summary":"Has value is a Figma-only axis, so the spec states it as stateModel.booleans[has-value] and matrix[].booleans, as for Input (the schema has no documentationAxes field); the state model loses filled"},{"kind":"tradeoff","status":"unreviewed","summary":"select-bld-8 is new (the body text styles); select-bld-1, select-int-3 and select-a11y-3 are marked changed in select.ac.md"}],"open":["Select still animates its border over duration/fast while Input, by its 08 block, has no motion of its own","the live VoiceOver run is held"]} -->

**What changed.** The three shared changes from Figma (2026-10-27) reach `ds-select`: once a value is chosen the border is `select/border/filled` (new token, `color/border/emphasis`); the value text is `typography/body/sm` at sm and `typography/body/md` at md and lg instead of `label/md`; and the hover and disabled borders now alias `color/foreground/default` and `color/foreground/disabled`, which needed no code, because the component reads the tokens by name. The spec, `select.ac.md` and the tests follow: the state model is default, hover, focus, error, disabled plus the Figma-only Has value axis; `select-bld-8` is new.

**Why.** The RELEASE entry of 2026-10-27, step 2: Input and Select share these borders and the text style, so they change together.

**Look at.** Storybook › Atoms › Select › *Filled* (the darker border), and *Overview* in both modes; the text is slightly lighter-weight than before.

**Decisions I made.** See the `decisions` array. Both unreviewed.

**Tokens.** `select/border/filled` was synced in 8f8af6c; no other token changed.

**QA.** Not run yet; the `component-qa` run follows with trigger `change`.

**Open.** See the `open` array.

## 2026-10-22 · v0.1.4 · A warning for a name on the host, stories named by property, and the form-associated surface

<!-- {"id":"select-log-7","date":"2026-10-22","version":"0.1.4","type":"fix","by":"agent","requestedBy":"designer","specVersion":"0.2.0","qa":"pass-with-improvements","breaking":false,"figma":"214:1255","stories":["Playground","Small","Medium","Large","Hover","Focus","Filled","Disabled","Error","With Option Groups","Overview"],"answers":[{"entry":"select-log-6","answer":"a standalone select named with an aria-label attribute on its host is handled by documentation, the stories and a console warning, not by moving or stripping the consumer's attributes (the designer's ruling)"}],"decisions":[{"kind":"rule","status":"accepted","summary":"ds-select warns once in the console when its host carries aria-label or aria-labelledby, pointing at ds-field and the ariaLabel property, as Button does for an icon-only button; it moves and strips nothing; the designer's ruling"},{"kind":"rule","status":"accepted","summary":"every Select story names its control through the ariaLabel property, and the Select battery asserts that each story exposes exactly one named node per select and no named wrapper; the designer's ruling"},{"kind":"tradeoff","status":"unreviewed","summary":"correction: a <label for> also names the host, so it is no way around the second named node: the Playground story, which used a real label for, failed the new check with a generic node named 'Country'; the Playground's visible label is now plain text with the ariaLabel property, and the warning, select.mdx and the usage example no longer recommend label for (an earlier statement in select-log-6, field-qa-10 and the first draft of this warning said it did)"},{"kind":"tradeoff","status":"unreviewed","summary":"ds-select exposes the form-associated surface a parent reads from its ElementInternals: form, validity, validationMessage, willValidate, checkValidity and reportValidity, so ds-field can fall back on the control's own localized message after a failed submit"}],"open":["the select's own label-for support (its text is copied onto the native select) still works and still names the host as well; it stays for existing markup, and the docs now point at ds-field and the property"]} -->

**What changed.** `ds-select` warns once, in the console, when its host has an `aria-label` or `aria-labelledby` attribute, because the browser then exposes the host as a second named node beside the native select and a screen reader says the name twice; the attribute is still mirrored and nothing is moved. Every Select story now names its control through the `ariaLabel` property, and the Select browser battery reads the accessibility tree of all 11 stories and asserts exactly one named node per select. `select.mdx`'s usage example and do-list use `ds-field`. The select also exposes `form`, `validity`, `validationMessage`, `willValidate`, `checkValidity()` and `reportValidity()` from its `ElementInternals`, which `ds-field` reads for its fallback error message. Five unit tests (137 in all).

**Why.** The designer ruled that the duplicate named node is fixed by documentation, stories and a warning and not by mutating consumer attributes. Checking it showed that a real `<label for>` does the same, which the Playground story proved by failing the new check, so the recommendation I had written was wrong and is corrected everywhere.

**Look at.** `packages/core/src/select/ds-select.ts` (`warnHostName`, the form-associated getters); the Playground story, whose visible label is plain text.

**Decisions I made.** See the `decisions` array. The first two are the designer's rulings; the other two are mine and *unreviewed*, and the first of them is a correction of my own earlier claim.

**Tokens.** None.

**QA.** pass-with-improvements, unchanged: 137 unit tests and a 57-check Chromium battery, both green.

**Open.** See the `open` array.

---

## 2026-10-21 · v0.1.3 · in-field, and the host never reports itself invalid

<!-- {"id":"select-log-6","date":"2026-10-21","version":"0.1.3","type":"fix","by":"agent","requestedBy":"designer","specVersion":"0.2.0","qa":"pass-with-improvements","breaking":false,"figma":"214:1255","stories":[],"decisions":[{"kind":"rule","status":"accepted","summary":"inside a ds-field the select never shows an error of its own: with in-field set by the field it shows aria-invalid and the error border only when invalid is set; a standalone select keeps showing its own after a blur, a change or a failed submit; the designer's ruling"},{"kind":"tradeoff","status":"unreviewed","summary":"the constructor sets ElementInternals.ariaInvalid to false: an empty required select is invalid to the form through ElementInternals and Chromium exposes that on the host as an invalid generic node beside the native combobox (a second announcement, 'invalid data', in VoiceOver); the default ARIA role-state says the host is not invalid without a DOM attribute and without touching the validity, so the form is still blocked and the state that matters lives on the native select"},{"kind":"tradeoff","status":"unreviewed","summary":"in-field is a new public boolean attribute, set by ds-field; it is not in select.spec.json props, as aria-label and the other attributes a parent sets are not"}],"open":["a standalone select named with an aria-label attribute on its host is exposed by Chromium as a second named node beside the native select; naming it with a label for or inside a ds-field avoids it, select.mdx says so, and Select's own stories still use the attribute (field-qa-10)"]} -->

**What changed.** `ds-select` has an `in-field` attribute, set by `ds-field`: when it is present the select shows an error (`aria-invalid` and the error border) only when `invalid` is set, never from being touched or from a failed submit. Without it the select behaves as before (an error after a blur, a change or a failed submit). The host now reports itself not invalid through `ElementInternals.ariaInvalid`, so the browser does not expose a second, invalid node beside the native select. Five new unit tests (133 in all) and one more check in the Select browser battery (56), which reads every node of the accessibility tree and not only the combobox. `select-a11y-2` says when an error shows.

**Why.** The designer ruled that the field owns the error state, and Chrome with VoiceOver announced the host as "invalid data" on load. A required select is invalid to its form from the first render, which is what blocks the submit, so the host's validity has to be kept out of the accessibility tree without being removed.

**Look at.** `packages/core/src/select/ds-select.ts`: `inField`, the constructor, and the `aria-invalid` expression in `render()`.

**Decisions I made.** See the `decisions` array. The first is the designer's ruling; the other two are mine and *unreviewed*.

**Tokens.** None.

**QA.** pass-with-improvements, unchanged: 133 unit tests and a 56-check Chromium battery, both green; the Field battery asserts it end to end.

**Open.** See the `open` array.

---

## 2026-10-20 · v0.1.2 · required is enforced through the form and its error is shown only after interaction

<!-- {"id":"select-log-5","date":"2026-10-20","version":"0.1.2","type":"fix","by":"agent","requestedBy":"designer","specVersion":"0.2.0","qa":"pass-with-improvements","breaking":false,"figma":"214:1255","stories":[],"decisions":[{"kind":"rule","status":"accepted","summary":"an empty required select is invalid to the form (ElementInternals value-missing) but is marked aria-invalid, with the error border, only once it has been blurred or changed or a submit has failed, so it is never reported invalid on page load; the designer's ruling for ds-field"},{"kind":"tradeoff","status":"unreviewed","summary":"the native select no longer carries the native required attribute and carries aria-required instead: Chromium reports a natively required empty select as invalid from page load (checked against plain native controls); validation is unchanged because it already ran through ElementInternals, and the validation message is read from a detached required select so it stays the browser's own localised text, with English as the fallback"},{"kind":"tradeoff","status":"unreviewed","summary":"select-cmp-8, select-a11y-2 and the manual note of select-a11y-6 were rewritten in select.ac.md and the two hints in select.spec.json by hand, at the designer's instruction, because they described a ds-field that did not exist; select.spec.json's a11y.accessibleName still says the name comes from ds-field's label for, which is the Figma block's wording and is left for the next Read"}],"open":["select.spec.json's a11y.accessibleName and states still describe label[for] and aria-describedby, the Figma block's old wording; correct at the next Read"]} -->

**What changed.** `ds-select`'s `required` is enforced through the form as before (value-missing reported through ElementInternals, so an empty required select blocks submission and takes focus on a failed submit), but the native `required` attribute is gone from the inner select, which now carries `aria-required`. The control tracks whether it has been interacted with (blurred, changed, or a form reported the failed submit through the `invalid` event) and shows its error (`aria-invalid` and the error border) only then; a form reset puts it back. Seven new unit tests and a replaced one (128 in all); the Select browser battery is unchanged and passes (55/55). Three acceptance criteria and two spec hints that described a parent that did not exist now describe `ds-field`.

**Why.** The designer ruled that `ds-field`'s `required` must enforce, and that nobody should hear "invalid" on page load. Chromium reports a natively required empty select as invalid from the start, so the native attribute had to go, and the gating had to move into the control.

**Look at.** `packages/core/src/select/ds-select.ts` (`interacted`, `handleBlur`, `handleInvalid`, the two attributes in `render()`); the Field *Required* story shows it in a form.

**Decisions I made.** See the `decisions` array. The first is the designer's ruling; the other two are mine and *unreviewed*.

**Tokens.** None.

**QA.** pass-with-improvements, unchanged: 128 unit tests and the 55-check Chromium battery, both green; the Field battery asserts it end to end with a real form.

**Open.** See the `open` array.

---

## 2026-10-20 · v0.1.1 · aria-description and aria-required are mirrored onto the native select

<!-- {"id":"select-log-4","date":"2026-10-20","version":"0.1.1","type":"feature","by":"agent","requestedBy":"designer","specVersion":"0.2.0","qa":"pass-with-improvements","breaking":false,"figma":"214:1255","stories":[],"decisions":[{"kind":"tradeoff","status":"unreviewed","summary":"ds-select mirrors aria-description and aria-required from the host onto its native select, as it already did aria-label, so ds-field can describe and mark it: an attribute on the host does not reach the element that has the role, and an id reference from outside cannot enter the select's shadow root; aria-required does not take part in form validation, unlike the existing required property"},{"kind":"tradeoff","status":"unreviewed","summary":"neither attribute is added to select.spec.json props, as aria-label is not: they are global ARIA attributes set by a parent, not part of the Figma component's API"}],"open":["select.spec.json's select-cmp-8 ('no parent component yet') and select-a11y-2 (which says ds-field sets aria-describedby) are out of date now that ds-field exists; revisit at the next Read"]} -->

**What changed.** `ds-select` accepts `aria-description` and `aria-required` on the host and mirrors them onto its native `<select>`, the same way it mirrors `aria-label`. Two unit tests; the Select browser battery is unchanged and passes (55/55). Nothing else in the component changed.

**Why.** `ds-field` needs a way to describe and mark the control it wraps, and the host is not the element that has the role. Chromium 153's accessibility tree confirms the mirrored attributes reach the combobox (name, description) where a host attribute or an id reference from the field's shadow root does not (field-qa-1).

**Look at.** `packages/core/src/select/ds-select.ts` (the two properties and the two attributes in `render()`); the Field *Playground* story shows them in use.

**Decisions I made.** See the `decisions` array; both are *unreviewed*.

**Tokens.** None.

**QA.** pass-with-improvements, unchanged: `select.qa.md` was not re-run beyond the existing batteries (119 unit tests, 55 browser checks, both green).

**Open.** See the `open` array.

---

## 2026-09-21 · v0.1.0 · First build: a styled native select, three sizes, six states, form-associated

<!-- {"id":"select-log-3","date":"2026-09-21","version":"0.1.0","type":"feature","by":"agent","requestedBy":"designer","specVersion":"0.2.0","qa":"pass-with-improvements","breaking":false,"figma":"214:1255","stories":["Playground","Small","Medium","Large","Hover","Focus","Filled","Disabled","Error","With Option Groups","Overview"],"decisions":[{"kind":"tradeoff","status":"accepted","summary":"the host's <option> / <optgroup> children are cloned into the shadow <select> (and kept in sync by a MutationObserver) instead of being projected through a <slot>: in Chromium slotted options project nothing into a native select, so a default slot would render an empty control; the consumer-facing API is the one the guardrail describes (options as children of <ds-select>)"},{"kind":"tradeoff","status":"accepted","summary":"a <label for> does not name a <select> inside a shadow root, so the associated label's text (via ElementInternals.labels) is copied onto the inner select as aria-label; an explicit aria-label on the host wins; the placeholder is never a name"},{"kind":"tradeoff","status":"accepted","summary":"a native select matches :focus-visible after a mouse click in Chromium, so the ring appears on click exactly as it does on a plain <select>; select-int-2 was reworded from 'not on mouse click' to parity with a plain select rather than suppressing the ring, which would have needed a script-side pointer heuristic"},{"kind":"taste","status":"accepted","summary":"::part(value) names the same element as ::part(root): the platform paints the selected or placeholder text itself, so there is no child to expose"},{"kind":"rule","status":"accepted","summary":"disabled renders aria-disabled=\"true\" on the inner select and never the native attribute (R8); because a native select still opens and changes under aria-disabled, the component blocks keydown (activation, arrows, printable keys; not Tab, not Ctrl/Meta), mousedown and input while disabled, and reverts a change that arrives by a platform path anyway"}],"open":["Escape closes the open list is a manual criterion: the native popup cannot be closed by Escape under Playwright, plain select included","VoiceOver and NVDA have not been run against a real ds-field + ds-select pair (ds-field is not built)","the disabled-attribute FACE behaviour (a disabled form-associated custom element is excluded from submission by the platform) was only checked in Chromium"],"answers":[{"entry":"select-log-1","answer":"Build fills the container: the control is inline-size 100% with no width of its own, so choosing a longer option never resizes it (the 240 px in Figma stays a drawing convenience, as select-log-2 recorded)"},{"entry":"select-log-1","answer":"select.figma.ts and the drift-test cases landed with select-log-2, so the figma CI job is no longer held red by a spec without a template"}]} -->

**What changed.** First build of Select: `ds-select` (React: `Select`), a native `<select part="root">` in the shadow root at three sizes (`size/component/sm|md|lg`), with the full state matrix bound to the 12 `select/*` component tokens. It renders the control only; the label, helper text, error message and required marker belong to `ds-field`. Options are the element's own `<option>` and `<optgroup>` children. `disabled` renders `aria-disabled` and keeps keyboard focus, `invalid` renders `aria-invalid`, focus is the F13a double ring on `:focus-visible`, and on tablet and mobile `sm` and `md` get the F28 hit-area extender (mobile-first: one `@media (min-width: 1280px)` block removes it). The chevron is a `ds-icon`, decorative and internal. The control is form-associated (`name`, `value`, `required`, reset and state restore) and emits `ds-change` with `{ value }` (React: `onDsChange`) once per committed change; it bubbles and is composed. Spec 0.2.0, Figma node 214:1255.

**Why.** Third component through the Figma → spec → build → test → QA pipeline, and the first form control; `ds-field` composes it next.

**Look at.** Storybook › Atoms › Select: *Playground*, the three sizes, *Hover* and *Focus* (forced), *Filled*, *Disabled*, *Error*, *With Option Groups*, *Overview*, both modes. Try Tab, Space and the arrow keys on a *Disabled* select: it takes focus and does not open.

**Decisions I made.** See the `decisions` array. Mirroring the options instead of slotting them is the one that departs from the wording of the request, and I made it because a slot does not work here (checked in Chromium 153); the designer reviewed them the same day and accepted all five (the mirroring, the label-text copy, `:focus-visible` after a click, `::part(value)`, and the disabled blocking); the wording of the build request that called for a slot was the designer's and is corrected.

**Tokens.** None added: the 12 `select/*` tokens were synced from Figma in v0.1.17. No colour literal, no raw `px` outside the `calc(… * 1px)` wrapper.

**QA.** pass-with-improvements, see `select.qa.md`. 117 unit tests (one `describe` per testable criterion id, mutation-tested), 55 real-Chromium checks including axe on all 11 stories in both themes, forced typecheck, build and test green.

**Open.** See the `open` array.

---

## 2026-09-21 · v0.1.0 · QA round 2: `full-width` removed, focus ring bound, Code Connect template added

<!-- {"id":"select-log-2","date":"2026-09-21","version":"0.1.0","type":"spec","by":"agent","requestedBy":"designer","specVersion":"0.2.0","qa":"not-run","breaking":false,"figma":"214:1255","stories":[],"decisions":[{"kind":"rule","status":"accepted","summary":"full-width is removed: the control fills its container (fill x hug, no intrinsic width), because a select that hugs its content changes width when the value changes and inside ds-field it fills anyway; the prop is dropped from the 08 · Spec block in Figma, from props[] and from the story plan (Full Width), and behavior[5] now states the fill"},{"kind":"rule","status":"accepted","summary":"the fixed 240 px every variant is drawn at is a drawing convenience, not a spec; 02 · Anatomy now says so"},{"kind":"tradeoff","status":"unreviewed","summary":"tokens[] gains size/border/focus (semantic, aliasOf size/3) on the focus-ring part, the one binding the ring's 3 px stroke weight now has; recorded as Button records it, and in the same shape as the colour row"},{"kind":"tradeoff","status":"unreviewed","summary":"the two acOutline entries that named full-width were rewritten rather than deleted so the count and the ids stay stable: select-bld-7 (was props[full-width]) now cites 02 · Anatomy for the fill, select-cmp-7 cites behavior[5]"},{"kind":"tradeoff","status":"unreviewed","summary":"figma.readAt is 2026-09-21T14:32:37Z, the time of the last canvas edit and re-read, not of a full Read run through the read-figma-component skill (still a stub): the changes to the spec JSON are the five deltas above, made by hand from a fresh read of the block, and the result validates against component-spec.schema.json"}],"open":["The 09 · Accessibility contrast numbers are not reproducible to 0.01 (a plain sRGB formula was used on the sheet; the repo's own helper differs by up to 0.08). Every pair still clears its threshold. When 09 · Accessibility is next touched, regenerate them from the repo's contrast helper and note the source","The vendored figma-specsheet still requires an APG a11y.pattern and lists the older state set: a specsheet audit that flags Select for either is the vendored copy being stale, not Select being wrong (figma-specsheet/VENDORED.md, Known divergences)"]} -->

**What changed.** `select.spec.json`: the `full-width` prop is gone (7 props, 11 planned stories; 48 acceptance-criteria outline entries, two of them reworded), `behavior[5]` now says the control fills its container and has no intrinsic width, `tokens[]` gains the focus ring's `size/border/focus` weight (44 rows), and `figma.readAt` moves to 2026-09-21. The same two edits were made in Figma: the prop line and behavior line in the `08 · Spec` block, and the root line in `02 · Anatomy`, which now reads "fill × hug (fills its container, no intrinsic width; the fixed 240 px on each variant is a drawing convenience, not a spec)". `figma/code-connect/select.figma.ts` is added, and `Select` joins `figma-properties.json`. No component code exists yet: Build has not run.

**Why.** Alfredo decided the control fills its container: a select that hugs its content changes width when the value changes, which a form layout cannot absorb, and inside `ds-field` it fills anyway. That removes a prop instead of adding behaviour. The spec was also held out of the tree because it turned the `figma` CI job red (a spec with no Code Connect template); the template is written now so the set lands green.

**Look at.** Figma › Atoms › DS · Select · Handoff (`220:1201`): `02 · Anatomy` and the `08 · Spec` block. Re-read from Figma before this entry: the three focus-ring rectangles (`214:1192`, `214:1217`, `214:1242`) are locked and their stroke weight is bound to `size/border/focus` through the four per-side fields; 18 variants, 0 unbound paints.

**Decisions I made.** See the `decisions` array. The full-width removal and the 240 px note are the designer's, recorded as accepted. The focus-ring weight token row, the reworded outline entries and the `readAt` reading are mine and *unreviewed*. In `select-log-1`, the four judgment calls the designer upheld (the `focus-ring` anatomy entry, the inferred motion entry, the description text, the dropped slots) moved from *unreviewed* to *accepted*.

**Code Connect.** `select.figma.ts` maps `Label` to `label` (the placeholder text, **not** children: `select.spec.json` gives the prop a `figmaProperty` and says the visible field label belongs to `ds-field`) and `Size` to `size`, Small / Medium / Large to sm / md / lg (03 N8a). `State` is deliberately unmapped, with the reason in the header and in the test's `deliberatelyUnmapped` list. The `<option>` children are the default slot and have no Figma property, so the snippet shows none. Four Select cases were added to the drift test's mutation suite, and a behaviour check that Select emits no width prop. One existing test was made robust: "fails for a stale recording" took its date from Button's `readAt` and started passing wrongly once the recording moved to the same day; it now derives it from `recordedAt`.

**A Figma fact worth keeping.** `setBoundVariable('strokeWeight', …)` silently does nothing on a RECTANGLE (no error; the binding is absent on re-read). The four per-side fields (`strokeTopWeight`, `strokeRightWeight`, `strokeBottomWeight`, `strokeLeftWeight`) do take it, and a read of `boundVariables.strokeWeight` is empty even when they are bound, so a check must read the per-side fields. Recorded in `sync-figma-tokens`, Known Figma facts.

**QA.** not-run: there is no code to run against. `@ds/figma` 26/26 including `figma connect parse`, which now finds 3 connections for 3 specs.

**Open.** See the `open` array.

---

## 2026-09-20 · v0.1.0 · Spec emitted from the Figma handoff frame (no code yet)
<!-- {"id":"select-log-1","date":"2026-09-20","version":"0.1.0","type":"spec","by":"agent","requestedBy":"designer","specVersion":"0.2.0","qa":"not-run","breaking":false,"figma":"214:1255","stories":[],"decisions":[{"kind":"rule","status":"accepted","summary":"a11y.pattern is the MDN <select> page and stateModel.variant carries filled and error: the designer's rulings (kickoff schema 0.1.16), used as the block states them; State stays a documentation-only variant exactly as Button treats it, and value, name, required, disabled, invalid and full-width are code-only props with no figmaProperty"},{"kind":"rule","status":"accepted","summary":"the block's three flags (field-dependency, native-list, semantic-gap) are copied untouched (W8a); Select is a styled native <select>, and label, helper and error message belong to a future ds-field"},{"kind":"taste","status":"accepted","summary":"anatomy[] carries a focus-ring part (role indicator, optional) that the block's parts[] does not list, because the canvas draws it as a real node in the Focus variants and 02 · Anatomy names it; it is deliberately not in parts[] and not public"},{"kind":"tradeoff","status":"unreviewed","summary":"tokens[] records the focus ring only as the colour it is bound to (color/action/primary/focus, part focus-ring); the ring's 3 px stroke weight is a literal on the canvas, not bound to size/border/focus, so no weight binding is recorded rather than inventing one -- Figma-side gap, not a missing token"},{"kind":"taste","status":"accepted","summary":"motion[] carries the 09 state() default for the one interaction transition Select has (default to hover, duration/fast + easing/standard, on the border) although the block's reducedMotion line says the component has 'no motion of its own'; read as 'nothing beyond the system default', the same call Button's spec made"},{"kind":"taste","status":"accepted","summary":"description is the first two sentences of the component set's description panel, verbatim; figma.version (0.1.0) is the handoff header's version while specVersion (0.2.0) is the block's, and they differ"},{"kind":"taste","status":"unreviewed","summary":"storyPlan names the invalid state Error (the state value) rather than Invalid, gives Filled no args because a real option value is content Build chooses, adds With Option Groups from the slot that accepts optgroup, and forces Hover and Focus with forceState as Button's plan does"},{"kind":"tradeoff","status":"accepted","summary":"the block's slots (default: option / optgroup) are dropped from the spec: the schema still has no home for slots, same as Button's entry; the projection is carried in behavior[0] and acOutline select-cmp-2"},{"kind":"taste","status":"unreviewed","summary":"tokens[] rows for size-dependent bindings (height, padding, gap, chevron width and height) put the size in the variant field, as Button's and Icon's specs do, because the schema has no size field on a token"}],"open":["The focus ring's 3 px stroke weight is a literal on the canvas (3 ring nodes: 214:1192, 214:1217, 214:1242), not bound to size/border/focus: 07 S5 / S8 say every stroke property is bound. Bind it in Figma and re-read, or accept the literal","The handoff header and 12 · Changelog say version 0.1.0 while the 08 · Spec block says specVersion 0.2.0; the spec records both as read (figma.version 0.1.0, specVersion 0.2.0). Which is right?","The component set's description panel has no 'storybook: pending' line (07 S11); the block's links.storybook is 'pending'","Figma draws every variant at a fixed 240 px width (layoutSizingHorizontal FIXED; 02 · Anatomy says fill x hug) and the block states no default width: Build has to choose one, full-width fills the container","02 · Anatomy calls the focus-ring 'a locked child rectangle'; the three ring nodes are not locked","No figma-specsheet audit has been recorded for this frame, so figma.auditedAt and auditScore are left out and 'flags mirrors the current audit' is not verified","Committing select.spec.json turns the figma CI job red until Build adds figma/code-connect/select.figma.ts and Select's naming rules in figma/tests/code-connect.test.ts: the parse-count check requires one Code Connect connection per spec"]} -->

**What changed.** `select.spec.json` emitted by Read from the `DS · Select · Handoff` frame (`220:1201`, component set `214:1255`): 8 props, 3 parts, 18 matrix cells (3 sizes × 6 states), 43 token bindings, 48 acceptance-criteria outline entries, 12 stories planned. It validates against `component-spec.schema.json` with no `needsToken` and no `needsHumanReview`. `figma/code-connect/figma-properties.json` gained Select's property definitions and `recordedAt` moved to 2026-09-20. No component code exists yet: Build has not run.

**Why.** Select is the first form control through the Figma → spec → build pipeline and the first component whose spec uses `filled` and `error` in the state model and an MDN reference for `a11y.pattern`; Alfredo reviews this spec before any code is generated.

**Look at.** Figma › Atoms › DS · Select · Handoff (`220:1201`), section `08 · Spec`, and the component set `214:1255`. Storybook: not applicable yet.

**Decisions I made.** See the `decisions` array above; the first two are the designer's rulings, recorded as accepted. The focus-ring anatomy part, the state() transition on the border, the story plan and the size-in-`variant` convention are mine and *unreviewed*; none changes the designer's block.

**Tokens.** None added or renamed. All 12 `select/*` component tokens (each aliasing a Semantic token, no primitive bound) and `color/status/danger/border-strong` are referenced; every fill and stroke on all 18 variants is bound (0 unbound).

**QA.** not-run — no code to run against.

**Open.** See the `open` array. The two to look at first: the ring's literal stroke weight, and the version that reads 0.1.0 in the header and 0.2.0 in the block.

## select-log-QA · 2026-12-23 · component-qa run (trigger change)

**What.** QA of select/background/hover on :hover plus background-color in the transition. Verdict fail: battery 59/60 (stale `border-color` assertion, select-qa-15); error fill changes on hover against the ruling (select-qa-16); spec readAt drift (select-qa-17). select-qa-9 and select-qa-11 resolved with measurements (artifacts/select-hover-fill-measurements.txt).

**Why.** Alfredo chose a hover fill step (docs/rulings.md 2026-12-23).

**Look at.** select.qa.md; hover screenshots in artifacts/.

**QA.** fail. VoiceOver and live site not run.

**Open.** select-qa-15, -16, -17.

## select-log-QA · 2026-12-23 · component-qa re-run (trigger change)

**What.** Re-verified after the builder updated the battery assertion. Verdict pass-with-improvements: battery 60/60, core suite 1482/1482, runtime 286/0. select-qa-15 resolved; select-qa-16 accepted (error keeps border, takes hover fill); select-qa-17 open (Figma 08 block not verifiable by QA).

**Why.** Close the failing run from earlier today.

**Look at.** select.qa.md; Figma 08 block for select/background/hover.

**QA.** pass-with-improvements. VoiceOver and live site not run.

**Open.** select-qa-17.

## select-log-QA · 2026-12-28 · component-qa run (trigger change, commit 23159f2)

**What.** Checked the chevron now centred under Input's clear button: 17 / 21 / 21 px from the edge at sm / md / lg, equal to Input's clear button. Batteries: select 60/60, runtime 287/0, combobox 58/58, input 60/60, field 61/61, core 1558/1558.

**Why.** Chevron and clear x should share a vertical line.

**Look at.** select.qa.md; artifacts/visual-overview-*.png.

**QA.** pass-with-improvements. VoiceOver and live site not run. Storybook test-runner errors in this container (environment).

**Open.** select-qa-17.
