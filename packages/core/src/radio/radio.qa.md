---
component: radio
specVersion: 0.2.0
run: "2026-11-06T18:10:00Z"
trigger: change
verdict: pass-with-improvements
automated:
  tests: 271/271
  axe: 0
  contrast: pass
  tokens: pass
  modes: pass
  devices: pass
  reducedMotion: pass
  codeConnect: pass
manual: [screen-reader, visual-matrix]
aiLook: { hits: 0, verdict: pass, codes: [] }
dod: [C8, C9, C10, C11, C13, C14, C15, C16, C18, C19, C20, C22, C24, C26, C27, C28, C31, C32, C33]
artifacts:
  - packages/core/src/radio/artifacts/battery-chromium.txt
  - packages/core/src/radio/artifacts/story-runtime.txt
  - packages/core/src/radio/artifacts/regression-field-battery.txt
  - packages/core/src/radio/artifacts/regression-checkbox-battery.txt
  - packages/core/src/radio/artifacts/regression-input-battery.txt
  - packages/core/src/radio/artifacts/regression-textarea-battery.txt
  - packages/core/src/radio/artifacts/regression-select-battery.txt
  - packages/core/src/radio/artifacts/regression-button-battery.txt
  - packages/core/src/radio/artifacts/ax-tree-and-focus-all-stories.json
  - packages/core/src/radio/artifacts/native-compare-keys.txt
  - packages/core/src/radio/artifacts/native-compare-forms.txt
  - packages/core/src/radio/artifacts/shadow-roots.txt
  - packages/core/src/radio/artifacts/form-state-restore.txt
  - packages/core/src/radio/artifacts/field-side.txt
  - packages/core/src/radio/artifacts/field-reset.txt
  - packages/core/src/radio/artifacts/required-aria.txt
  - packages/core/src/radio/artifacts/forced-colors.txt
  - packages/core/src/radio/artifacts/forced-colors-closeup-none.png
  - packages/core/src/radio/artifacts/forced-colors-closeup-active.png
  - packages/core/src/radio/artifacts/forced-colors-light.png
  - packages/core/src/radio/artifacts/forced-colors-dark.png
  - packages/core/src/radio/artifacts/targets.txt
  - packages/core/src/radio/artifacts/extender-over-neighbour.txt
  - packages/core/src/radio/artifacts/host-click.txt
  - packages/core/src/radio/artifacts/setsize.txt
  - packages/core/src/radio/artifacts/visual-summary.txt
  - packages/core/src/radio/artifacts/visual-summary.json
  - packages/core/src/radio/artifacts/visual-overview-light-desktop.png
  - packages/core/src/radio/artifacts/visual-overview-light-tablet.png
  - packages/core/src/radio/artifacts/visual-overview-light-mobile.png
  - packages/core/src/radio/artifacts/visual-overview-dark-desktop.png
  - packages/core/src/radio/artifacts/visual-overview-dark-tablet.png
  - packages/core/src/radio/artifacts/visual-overview-dark-mobile.png
  - packages/core/src/radio/artifacts/visual-playground-zoom200.png
  - packages/core/src/radio/artifacts/visual-playground-320.png
  - packages/core/src/radio/artifacts/visual-overview-reduced-motion.png
  - packages/core/src/radio/artifacts/story-in-a-group-light-desktop.png
  - packages/core/src/radio/artifacts/story-in-a-group-dark-mobile.png
  - packages/core/src/radio/artifacts/story-in-a-form-light-desktop.png
  - packages/core/src/radio/artifacts/story-in-a-form-error-dark-mobile.png
  - packages/core/src/radio/artifacts/story-with-description-light-desktop.png
  - packages/core/src/radio/artifacts/story-long-label-dark-mobile.png
  - packages/core/src/radio/artifacts/field-required-error-light.png
  - packages/core/src/radio/artifacts/focus-ring-closeup-light.png
  - packages/core/src/radio/artifacts/focus-ring-closeup-dark.png
  - packages/core/src/radio/artifacts/focus-ring-after-arrow-light.png
  - packages/core/src/radio/artifacts/focus-ring-after-arrow-dark.png
  - packages/core/src/radio/artifacts/rtl-light.png
  - packages/core/src/radio/artifacts/rtl-dark.png
  - packages/core/src/radio/artifacts/qa-scripts/native-compare-keys.mjs
  - packages/core/src/radio/artifacts/qa-scripts/native-compare-forms.mjs
  - packages/core/src/radio/artifacts/qa-scripts/shadow-and-restore.mjs
  - packages/core/src/radio/artifacts/qa-scripts/restore-variants.mjs
  - packages/core/src/radio/artifacts/qa-scripts/field-side.mjs
  - packages/core/src/radio/artifacts/qa-scripts/field-reset.mjs
  - packages/core/src/radio/artifacts/qa-scripts/required-aria.mjs
  - packages/core/src/radio/artifacts/qa-scripts/forced-colors.mjs
  - packages/core/src/radio/artifacts/qa-scripts/targets.mjs
  - packages/core/src/radio/artifacts/qa-scripts/extender-over-neighbour.mjs
  - packages/core/src/radio/artifacts/qa-scripts/host-click.mjs
  - packages/core/src/radio/artifacts/qa-scripts/setsize.mjs
  - packages/core/src/radio/artifacts/qa-scripts/tree-keys.mjs
  - packages/core/src/radio/artifacts/qa-scripts/shots.mjs
  - packages/core/src/radio/artifacts/qa-scripts/validate-schemas.mjs
  - packages/core/src/radio/artifacts/run2-battery-radio.txt
  - packages/core/src/radio/artifacts/run2-battery-field.txt
  - packages/core/src/radio/artifacts/run2-battery-checkbox.txt
  - packages/core/src/radio/artifacts/run2-story-runtime.txt
  - packages/core/src/radio/artifacts/run2-forced-colors.txt
  - packages/core/src/radio/artifacts/run2-required-aria.txt
  - packages/core/src/radio/artifacts/run2-restore-variants.txt
  - packages/core/src/radio/artifacts/run2-shadow-and-restore.txt
  - packages/core/src/radio/artifacts/run2-field-reset.txt
  - packages/core/src/radio/artifacts/run2-field-side.txt
  - packages/core/src/radio/artifacts/run2-native-compare-keys.txt
  - packages/core/src/radio/artifacts/run2-native-compare-forms.txt
  - packages/core/src/radio/artifacts/run2-host-click.txt
  - packages/core/src/radio/artifacts/run2-targets.txt
  - packages/core/src/radio/artifacts/run2-setsize.txt
  - packages/core/src/radio/artifacts/ax-tree-and-focus-all-stories-run1.json
  - packages/core/src/radio/artifacts/run3-battery-radio.txt
  - packages/core/src/radio/artifacts/run3-battery-field.txt
  - packages/core/src/radio/artifacts/run3-battery-checkbox.txt
  - packages/core/src/radio/artifacts/run3-story-runtime.txt
  - packages/core/src/radio/artifacts/run3-unit-tests.txt
  - packages/core/src/radio/artifacts/run3-typecheck.txt
  - packages/core/src/radio/artifacts/run3-restore-variants.txt
  - packages/core/src/radio/artifacts/run3-restore-new-cases.txt
  - packages/core/src/radio/artifacts/run3-aria-attributes.txt
  - packages/core/src/radio/artifacts/run3-aria-attributes-remove.txt
  - packages/core/src/radio/artifacts/run3-field-probe-and-role.txt
  - packages/core/src/radio/artifacts/run3-field-radio8.txt
  - packages/core/src/radio/artifacts/run3-native-compare-keys.txt
  - packages/core/src/radio/artifacts/run3-native-compare-forms.txt
  - packages/core/src/radio/artifacts/ax-tree-and-focus-all-stories-run2.json
  - packages/core/src/radio/artifacts/ax-tree-and-focus-all-stories-run3.json
  - packages/core/src/radio/artifacts/qa-scripts/restore-variants-run3.mjs
  - packages/core/src/radio/artifacts/qa-scripts/aria-attributes.mjs
  - packages/core/src/radio/artifacts/qa-scripts/aria-attributes-remove.mjs
  - packages/core/src/radio/artifacts/qa-scripts/field-probe-and-role.mjs
findings:
  - id: radio-qa-7
    type: improvement
    category: ux
    source: "native baseline · consistency with ds-checkbox (value default 'on', ds-checkbox.ts:292) · AC radio-int-7"
    where: { story: In A Form, file: "packages/core/src/radio/ds-radio.ts" }
    observed: "A radio with a name and no value submits an empty value: ds a= against native a=on (artifacts/native-compare-forms.txt F1, F23: .value is '' against 'on'). Checkbox submits on. The spec states the default as empty and says value is 'required for a meaningful submission'."
    expected: "The platform default 'on', as Checkbox does, so a radio set without values behaves like a native one."
    fix: "Default value to 'on' in ds-radio.ts and the spec (one-word change), or keep '' and record the difference in radio.mdx. Designer call."
  - id: radio-qa-8
    type: improvement
    category: a11y
    source: "APG Radio Group (Shift+Tab into a set with none checked focuses the last radio) · native baseline · radio.spec.json a11y.keyboard"
    link: https://www.w3.org/WAI/ARIA/apg/patterns/radio/
    where: { story: In A Group, file: "packages/core/src/radio/ds-radio.ts" }
    observed: "Set a, b, c, d with none checked, coming from the control after the set: native Shift+Tab lands on d (the last radio, and Tab from before then returns to the last one used); ds lands on a in both directions (artifacts/native-compare-keys.txt S2, S7). Also by design (R8, spec): a checked and disabled radio is a tab stop in ds, while the native one is skipped and Tab lands on the first enabled radio (S8). The spec text says 'lands on the checked radio, or the first when none is', so the build matches the spec; it does not match the APG or the browser."
    expected: "judgement: both behaviours are keyboard-operable (SC 2.1.1). Matching the platform is the lower-surprise choice for keyboard users who move backwards through a form."
    fix: "Optional. A tab stop that depends on the travel direction cannot be set statically; it would need a keydown on Shift+Tab (a document-level listener) or accepting the difference and adding it to radio.mdx and the spec's keyboard line. Designer call."
  - id: radio-qa-9
    type: improvement
    category: ux
    source: "native baseline · judgement"
    where: { story: In A Form, file: "packages/core/src/radio/ds-radio.ts" }
    observed: "Four small differences from a native radio on the platform surface. (a) host.click() does nothing: input.click() checks a native radio, ds-radio.click() does not (artifacts/host-click.txt); test code and scripts that click the element miss. Checkbox behaves the same. (b) A required attribute on ds-radio is ignored (native F19: blocks submit; ds: valid), by design, required lives on ds-field. (c) A radio inside fieldset[disabled] stays operable (native F21: not; ds: checked on click): no formDisabledCallback exists in any ds control. (d) form.elements.g.value is '' for ds radios, 'b' for native (F22), a platform limit of custom elements."
    expected: "judgement: (a) and (c) are cheap and remove surprises; (b) and (d) should be written down."
    fix: "(a) override click() to forward to the inner input. (c) implement formDisabledCallback(disabled) to behave as disabled for the whole family (system decision, not Radio's alone). (b) and (d): one sentence in radio.mdx under 'In a form'."
  - id: radio-qa-11
    type: improvement
    category: responsive
    source: "SC 2.5.8 · judgement · precedent checkbox-qa-4 · 05 F28"
    where: { story: In A Group, device: tablet }
    observed: "Below 1280 px the 44 px extender of a row overlaps what is next to it (artifacts/targets.txt, extender-over-neighbour.txt). In a Field group (8 px apart) the last 2 px of an md row, 4 px of an sm row, belong to the next option: elementFromPoint 1 px above the bottom edge of 'Medium A' returns 'Medium B'. In radios the wrong tap selects the wrong option. Against a non-radio neighbour: a button 4 px below a radio row has its top 6 px covered, the first 5 px return ds-radio (extender-over-neighbour.txt)."
    expected: "A tap on an element's own pixels reaches that element; where extenders must overlap, the split falls in the middle of the gap."
    fix: "Clamp the extender to the space actually free (half of the gap to a neighbour, or inset of at least row minus 44 only when the container is known), or document in radio.mdx that rows and the controls under them need at least 20 px between them below 1280 px. Same item as checkbox-qa-4."
  - id: radio-qa-12
    type: improvement
    category: visual
    source: "judgement · 01 §4 · SC 2.4.11 · precedent checkbox-qa-6"
    where: { story: Focus, mode: light, device: desktop }
    observed: "The focus ring reaches 6 px from the circle (3 px ring, 3 px gap) and the circle sits 8 px from the label, so 2 px are left between the ring and the first letter (artifacts/focus-ring-closeup-light.png, focus-ring-closeup-dark.png, story-in-a-form-error-dark-mobile.png): the ring almost touches the text. The ring follows 05 F13a; the Figma gap is unchecked in this run."
    expected: "A focus ring that does not crowd the label."
    fix: "Designer's call, as in checkbox-qa-6: keep (F13a), or note in radio.mdx that the ring is drawn 6 px outside the circle."
  - id: radio-qa-13
    type: improvement
    category: drift
    source: "radio-log-1 decision (2 px gap) · Figma 08 block"
    where: { story: With Description }
    observed: "The description sits directly under the label with no gap (artifacts/story-with-description-light-desktop.png). The block binds a 2 px gap to the primitive spacing/2, which code may not use (R1). No semantic spacing token is 2 (the emitted semantic spacings are 4, 8, 12, 16, 20, 24 and up), so the gap is 0 in code, as in Checkbox. It reads tight and not wrong."
    expected: "The 2 px of the drawing through a token (R1, R4), or a ruling that 0 is fine."
    fix: "Needs a component token (for example radio/text/gap aliasing a 2 px value) or a designer ruling; the same ruling closes checkbox-qa-8."
    drift: { kind: token, figma: "spacing/2 (label to description)", code: "0", proposed: "radio/text/gap component token, or accept 0", breaking: false }
  - id: radio-qa-14
    type: improvement
    category: a11y
    source: "SC 1.3.1 Info and Relationships · APG Radio Group (position in set) · unverified in this run"
    where: { story: In A Group, file: "packages/core/src/radio/ds-radio.ts" }
    observed: "Not verifiable without VoiceOver (layer 4, parked): every inner input is in its own shadow root and has no name, so the browser cannot compute 'radio button 2 of 3' from the native group the way it does for a native set. The DevTools tree shows no set size or position for either kind (artifacts/setsize.txt), so this run can neither confirm nor rule out '1 of 1'."
    expected: "Each radio announces its position and the size of its set (native does)."
    fix: "When layer 4 is unparked, listen for the position. If it is missing, set aria-posinset and aria-setsize on the inner input from `members` (both are allowed on role radio) and re-render them when the set changes."
  - id: radio-qa-15
    type: improvement
    category: a11y
    source: "SC 1.4.1 Use of Color · SC 1.4.11 Non-text Contrast · judgement (follow-up to the radio-qa-1 fix)"
    where: { story: Error, mode: light, device: desktop, file: "packages/core/src/radio/ds-radio.ts" }
    observed: "With forced-colors: active an invalid unchecked radio is drawn exactly like a valid unchecked one (border rgb(0, 0, 0) in both, artifacts/run2-forced-colors.txt and forced-colors-closeup-active.png). The error is then carried by aria-invalid and the ds-field message (icon plus text), not by the circle. The builder recorded this on purpose (radio-log-3)."
    expected: "judgement: acceptable while the message is present, since the message is text; a bare ds-radio with invalid and no field message has no visible error in High Contrast."
    fix: "Optional: a second visual step for invalid in forced colours (for example a dashed or 2px border in the system colour, which forced colours keeps), or note in radio.mdx that error text must accompany invalid."
  - id: radio-qa-16
    type: bug
    severity: minor
    category: a11y
    source: "SC 4.1.2 Name, Role, Value · native baseline (removing aria-label removes the name) · radio-log-6 (aria-label, aria-description and aria-required are taken off the host once mirrored)"
    where: { story: Playground, file: "packages/core/src/radio/ds-radio.ts" }
    observed: "Removing an aria-label (or aria-description) that was given as an attribute no longer removes it. Once mirrored the attribute is stripped from the host, so a later removeAttribute('aria-label') finds nothing to remove and fires no callback: the stale name stays on the inner input. Real tree, artifacts/run3-aria-attributes.txt case 3 and run3-aria-attributes-remove.txt: setAttribute Spoken, then removeAttribute -> `hostAttr=null prop=Spoken inner=Spoken`, and the radio keeps announcing 'Spoken' instead of its visible label 'Visible'. removeAttribute called twice: same. What does clear it: setAttribute('aria-label','') (inner null) or the property `ariaLabel = null`. This is the path of React (aria-label={undefined} -> removeAttribute), Lit `ifDefined`, and plain code. The set (parse time, setAttribute after mount, a second setAttribute, inside a ds-field group) all pass: one focusable named radio, no named generic node above it."
    expected: "A removed attribute removes the label, as on a native element; the accessible name falls back to the visible label."
    repro: "node packages/core/src/radio/artifacts/qa-scripts/aria-attributes-remove.mjs"
    fix: "Override removeAttribute(name) in ds-radio: for aria-label, aria-description and aria-required clear the matching property (this.ariaLabel = null) and still call super. Add a vitest case: set, remove, assert the inner input has no aria-label. Ask the Switch and Checkbox owners to check the same (same code)."
    ac: []
---

# Radio — QA run 3 (change)

Run `2026-11-06T18:10:00Z`, trigger `change`, against the uncommitted tree on top of `e1a0334` (radio-log-5 and -6, field-log-22). Independent of the builder; no component, story, test, spec or token file was touched. Chromium headless (Playwright). The existing `storybook-static` (index.json 12:56, newer than ds-radio.ts 12:55 and ds-field.ts 12:21; the built chunk contains the strip and the `on`/`off` state) was served on QA's own port 6103 and stopped at the end. The root `bun run test`, `@ds/storybook test` and a Storybook rebuild were not run, by rule (unit tests: vitest in `packages/core` for radio, field and checkbox only). **VoiceOver was not run; nothing spoke aloud and the screen was not taken.**

**Verdict: pass-with-improvements.** `radio-qa-3` and `radio-qa-4` are fixed and closed. Both Switch-found fixes work for the cases the builder tested. New: `radio-qa-16` (minor bug): removing an aria attribute that the strip has already taken off the host does not remove the label. Open as before: `-7` to `-9`, `-11` to `-15`.

| Layer | Result |
|---|---|
| 1 Static | **pass.** Typecheck 14/14 (turbo `--force`). Radio, Field, Checkbox unit tests 271/271 (3 files). Spec, AC front-matter, radio-log-1..6 and this file validate (`validate-schemas.mjs`). Figma drift: not re-read (no Figma change in this run). |
| 2 Tree and behaviour | **pass.** Battery Radio 79/79, Field 61/61, Checkbox 79/79; story runtime 145 entries, 0 failures; axe 0 on the 13 Radio stories, both modes (in the battery). Tree sweep of 13 Radio stories plus Field Group from the root down: identical to run 2 line by line (`ax-tree-and-focus-all-stories-run3.json` against `-run2.json`); the same two flagged lines as in run 2 (the Checkbox group story and the form story count buttons and checkboxes, as in run 1). Keys against native: 20 SAME, 3 DIFF (S2, S7, S8, all `-8`), identical to run 2. |
| 3 Visual | **not re-run.** No style or markup change; run 1 matrix and the run 2 forced-colours close-up stand. |
| 4 Screen reader | **not run (parked, ruling A4).** |
| 5 Live site | **not run (not deployed).** |

**Fix 1: aria attributes not mirrored twice (switch-qa-1).** `run3-aria-attributes.txt`, real AX tree from the root, `ax-tree.mjs` problems list empty in every case:
1. Parse time `aria-label="Spoken A" aria-description="Described A" aria-required="true"`: tree `radio|Spoken A|Described A|focusable=true` then `radio|Visible B`; host attributes all null; inner input has all three; the host property reads `Spoken A`.
2. `setAttribute` after mount, and a second `setAttribute` with a new value: `Spoken late|Late description`, then `Spoken changed|Late description`. The order-independent strip catches the second set (the callback of the removal is ignored by name, not by count).
3. Inside `<ds-field group required>`: `radiogroup|Delivery|Pick one`, `radio|Spoken A|Described A`, `radio|Visible B`; no extra named node.
4. The `ariaLabel` property still names it once.
5. **Removed: fails, see `radio-qa-16`.**

**Fix 2: Back keeps an unchecked radio unchecked (switch-qa-3).** Real Back navigation, no-store page, native as the baseline.
- `restore-variants.mjs` (all eight cases, picking c and picking a, each with none, first, middle or last pre-checked): native 8 restored, ds 8 restored (`run3-restore-variants.txt`). Run 2 failed two of them (pick a with b or c pre-checked); now `afterBack=100` in both. `radio-qa-3` is closed.
- New cases (`restore-variants-run3.mjs`, `run3-restore-new-cases.txt`), all SAME as native: a set with none checked, nothing touched, stays `00000`; **pre-checked a, script unchecks it (none checked), Back: stays `00000`** (the case the 'off' state exists for); none pre-checked, user picks b, script unchecks b, Back: `00000`; two sets, user picks c and y, Back: `g=c&h=y`; pre-checked a, user picks b, reload: both return to a (native also, a reload does not keep the pick); pick b, Back, pick c, Back again: `g=c`.
- `radio-qa-4`: native-compare F13 (rename a checked radio into a set that has one) is now SAME as native (`[001] g=c`). Forms: 19 SAME, 9 DIFF, all known (F1, F9 reset, F19, F21, F22, F23, F24, F25 and timing F28).

**Field items (field-qa-37, -39), confirmed from the Radio side.**
- `-37`: with a detached named probe, Chromium's text and the carried Error are the same string; to prove it is the browser's text and not the English fallback I replaced the engine's message for named required radios before the page ran, and the Error line read that text (`run3-field-probe-and-role.txt`: `Delivery* Seleccione una de estas opciones (stub)`). Fixed.
- `-39`: a required group of two checkboxes starts `role=null`; appending a ds-radio gives `role=radiogroup aria-required=true` after 500 ms with no manual update; removing it returns to `role=null aria-required=null`. Fixed, both modes. Field's own `radio8.mjs` against my port: 124 pass, 2 fail; both failures are the script's check that a nameless Chromium probe returns text, which is exactly the behaviour field-log-22 stopped depending on (the check is stale, not the component).

**Not checked.** VoiceOver, NVDA, Firefox, Safari, position in set (`-14`), the live site, a fresh Figma read, the React wrapper at runtime (`radio-qa-16` is expected there but not run), 400 % zoom, text spacing, touch. The visual matrix was not re-shot.

**For the designer.** Nothing new to decide. Pending from before: `-7`, `-8`, `-12`, `-13`, accept the visual matrix, and whether `-15` needs a second step for invalid in High Contrast.

# Radio — QA run 2 (change)

Run `2026-11-06T17:20:00Z`, trigger `change`, against the uncommitted tree on top of `fcf48e6` (radio-log-3). Independent of the builder; no component, story, test, spec or token file was touched. Chromium headless (Playwright). The existing `storybook-static` (index.json 12:07, newer than ds-radio.ts 12:04 and ds-field.ts 12:05) was served on QA's own port 6102 and stopped at the end. The root `bun run test`, `@ds/storybook test` and a Storybook rebuild were not run, by rule. **VoiceOver was not run; nothing spoke aloud and the screen was not taken.**

**Verdict: pass-with-improvements.** Both majors are fixed. Resolved: `radio-qa-1`, `-2`, `-5`, `-6`, `-10`. Not fully resolved: `-3` (one failing pair traded for another: picking the first radio loses the choice when a later radio was pre-checked) and `-4` (rename into a checked set still leaves two checked). New: `-15` (improvement). Still open as the builder said: `-7` to `-9`, `-11` to `-14`.

| Layer | Result |
|---|---|
| 1 Static | **pass.** Typecheck 14/14 forced. Radio, Field and Checkbox unit tests 264/264 (vitest in `packages/core`, alone; Radio 71). Figma suite 47/47. Spec, AC front-matter, radio-log-1..3 and this file validate. |
| 2 Tree and behaviour | **pass.** Battery Radio 78/78, Field 61/61, Checkbox 78/78; story runtime 130 entries, 0 failures; axe 0 on 13 Radio stories, 14 Field and 16 Checkbox stories, both modes (inside the batteries). Tree sweep of the 13 Radio stories from the root down (`ax-tree-and-focus-all-stories.json`; run 1 kept as `-run1.json`): one focusable named radio per control, no ancestor repeating a name or description, nothing invalid early; groups are now `radiogroup|Delivery speed|<message>`; the Checkbox Field Group story is still a plain `group` (the two flagged lines are my counting of buttons and checkboxes, as in run 1). |
| 3 Visual | **not re-run** except the forced-colours close-up (no visual change outside the new media block); run 1 matrix stands. |
| 4 Screen reader | **not run (parked, ruling A4).** |
| 5 Live site | **not run (not deployed).** |

**Resolved, with evidence.**
- `radio-qa-1` (forced colours): `run2-forced-colors.txt`, `forced-colors-closeup-active.png`. Unchecked border rgb(0,0,0) no dot; checked border and dot rgba(5,0,73,0.8) (Highlight); disabled unchecked border rgb(96,0,0), disabled checked border and dot rgb(96,0,0). Checked and unchecked, and disabled and enabled, are now visibly different; I looked at the picture. Not-forced values still equal the tokens. Residual: `radio-qa-15`.
- `radio-qa-2` (required): `run2-required-aria.txt`. The fieldset is `role=radiogroup`, `aria-required=true`; tree `radiogroup "Delivery speed" invalid=false required=true`, radios `invalid=false`, nothing invalid before submit. The checkbox group stays a plain `group` (Checkbox battery 78/78, tree sweep).
- `radio-qa-5` (hidden radio): `run2-native-compare-keys.txt` S13 is now SAME as native (ArrowDown goes to c, focus 2, then wraps to a). The remaining keys DIFFs are S2, S7, S8 (`-8`, by design).
- `radio-qa-6`: AC radio-a11y-3 reads label-less 24 x 24, labelled sm row 20 on desktop, 44 below 1280; `run2-targets.txt` matches (sm 74x20 at 1400, extender 44 at 834 and 390).
- `radio-qa-10`: `run2-field-side.txt` D: after `b checked from code` the group is no longer invalid, message back to 'Choose one.', radios clear, second submit passes. A user choice and a form reset still clear it (`run2-field-reset.txt`).

**Not resolved.**
- `radio-qa-3`: `run2-restore-variants.txt`. Picking c restores in all four pre-checked variants now (was 2 of 4 failing). But picking a with b or c pre-checked in the markup: `afterBack=010` and `afterBack=001`, NOT RESTORED (run 1 restored these). Native restores all eight. The fix reordered the failure. `shadow-and-restore.mjs` (restore with a pre-checked) passes.
- `radio-qa-4`: F9 (markup, last wins) is fixed, submit g=c as native. F13 (rename a checked radio into a set that has one) still gives `[101] g=a&g=c`.

**Regression check.** Field 61/61, Checkbox 78/78 batteries; Radio and Checkbox required-group flows, reset and the one-set-per-name cases unchanged in `run2-native-compare-forms.txt` (18 SAME; 11 DIFFs, all known: F1 `-7`, F9 reset and F13 `-4`, F19, F21, F22, F23, F24, F25 `-9`, F28 timing noise only).

**Not checked.** As in run 1: VoiceOver, NVDA, Firefox, Safari, position in set (`-14`), the live site, a fresh Figma read, the native bubble, the React wrapper at runtime, 400 % zoom, text spacing, a real touch device; the visual matrix was not re-shot.

**For the designer.** Same rulings as run 1 (`-7`, `-8`, `-12`, `-13`) plus: accept the visual matrix; whether `-15` needs a second step for invalid in High Contrast.


# Radio — QA run 1 (build)

Run `2026-11-06T17:00:46Z`, trigger `build`, against the uncommitted tree on top of `fcf48e6` (radio-log-1). Independent of the builder; no component, story, test, spec or token file was touched. Chromium headless (Playwright). The existing `storybook-static` (index.json 11:42, newer than every changed source) was served on QA's own port 6102 and stopped at the end. Neither the root `bun run test` nor `@ds/storybook test` nor a Storybook rebuild was run, by rule. **VoiceOver was not run; nothing spoke aloud and the screen was not taken.**

**Verdict: fail.** Two major bugs: the selected radio disappears in forced-colors mode (`radio-qa-1`) and a required radio set is not exposed as required to assistive technology (`radio-qa-2`, in `ds-field.ts`). Four minor bugs (`-3` to `-6`) and eight improvements (`-7` to `-14`).

## Layers

| Layer | Result |
|---|---|
| 1 Static | **pass.** `bun run typecheck --force` 14/14. Radio unit tests 65/65, plus Field and Checkbox (257 together) run on their own with vitest in `packages/core`. Figma suite (Code Connect, drift) 47/47. `radio.spec.json`, the `.ac.md` front-matter and `radio-log-1` validate against their schemas (`qa-scripts/validate-schemas.mjs`); this file validates too. Every `testable: true` AC has a `describe` with its id (21 of 21); the two manual ones without a describe are a11y-2 and cnt-1 (int-4 and int-5 have one as well). Figma drift not re-checked: `figma.readAt` is 2026-11-06T16:36:13Z and the recording is dated 2026-11-06 (same day, no time); I did not re-read Figma. |
| 2 Tree and behaviour | **pass for the battery, with findings from my own probes.** `verify-radio-browser.mjs` 76/76, `verify-story-runtime.mjs` 130 entries 0 failures; axe 0 on 13 stories in light and dark (inside the battery). My tree sweep of the 13 Radio stories from the root down (`ax-tree-and-focus-all-stories.json`): one focusable named radio per control, no ancestor repeating a name or description, name = label alone, description separate, nothing invalid before its state; groups are `group` named by the legend with the message as description; the In A Group story has three tab stops for three sets. (The sweep's two 'problems' lines are my counting: In A Form includes two buttons, and the Checkbox Field Group story is not a Radio story.) |
| 3 Visual, zoom, reflow | **pass for layout, with visual findings.** `verify-visual.mjs radio` 9/9 clear: 0 px sideways scroll at 1440, 834, 390, at 320 and at the 200 % equivalent, no running animation under reduced motion. I looked at every capture (below). |
| 4 Screen reader | **not run (parked, ruling A4).** |
| 5 Live site | **not run (not deployed).** |

## Does ds-radio match a native radio group?

I built the same set natively and as ds-radio and drove both with real keys and clicks in Chromium (`qa-scripts/native-compare-keys.mjs`: 23 scenarios; `native-compare-forms.mjs`: 28; `shadow-and-restore.mjs`, `restore-variants.mjs`). Traces side by side are in `artifacts/native-compare-*.txt`.

**Identical to native** (same checked state, same focus, same events after every step): Tab into an unchecked set (first radio) and into a checked one (the checked radio); Tab out; Shift+Tab back to the checked radio; ArrowDown/Right/Up/Left with wrap-around, from unchecked and from checked; Space on an unchecked radio selects, on a checked one does nothing; Enter does nothing; Alt/Ctrl/Meta plus arrow do nothing while Shift plus arrow moves (both); Home, End, PageDown do nothing; disabled radios skipped by arrows, an all-disabled-but-one set, a single radio; right-to-left mirroring; click on the label text and on the circle; a click on the checked radio changes nothing and fires nothing; the set is one tab stop and a click moves it; one `change` per selection on the newly checked radio only. Forms: submission of the checked radio, nothing for unchecked, disabled and unnamed ones; reset back to the written defaults (and none when none was written); `setCustomValidity` blocks and clears; radios in different forms with one name are separate sets, radios with no form form one set apart from the form's; the `form` attribute; moving radios between forms; removing the checked radio (none checked, Tab lands on the first); appending a checked radio to a set (it wins); `checked` set from code clears the rest with no event; renaming an unchecked radio into a set; renaming a checked radio out of its set; two shadow roots: separate sets exactly as native, and a set wholly inside one shadow root groups and roves like native. 300 radios in 30 sets mount and select in about 40 ms each way.

**Differences found** (ids in brackets):
1. Hidden radio in a set: arrows select it while focus stays (`radio-qa-5`).
2. Two checked in one set after a rename into a checked set, and first-wins instead of last-wins for two `checked` attributes in markup (`radio-qa-4`).
3. History restore loses the user's choice when another radio is pre-checked (`radio-qa-3`).
4. No `value` submits an empty string, native submits `on` (`radio-qa-7`).
5. Shift+Tab into an unchecked set lands on the first radio, native on the last; a checked-and-disabled radio is a tab stop in ds (R8, by design) and skipped natively (`radio-qa-8`).
6. `host.click()` does nothing, `required` attribute ignored (by design), `fieldset[disabled]` ignored, `RadioNodeList.value` empty (`radio-qa-9`).
7. Not comparable in this run: position in set ('2 of 3') for assistive technology (`radio-qa-14`).

**The decision itself (ds-radio does the grouping): sound.** Native radios in separate shadow roots really do not group, and ds-radio now reproduces the platform in every ordinary case; the rest are edge cases above, none needing another approach. It also keeps the native input inside, so the rest of the platform behaviour (focus ring, Space, form value) is inherited. One consequence to know: in two shadow roots the two sets stay separate, as native, so a Lit app that renders radios of one name from two components gets two sets.

## Other decisions judged

- **Circle fill and border transition** (block silent, flagged motion-undefined): fine. `duration/fast` with `easing/standard`, the same as Checkbox, Input and Button; the battery shows 0.12 s normally and 0 s under reduced motion; the dot has no animation of its own. A captured mid-transition frame (`rtl-light.png`, taken right after an arrow key) shows the outgoing and incoming fills fading together, which reads clearly. Awaiting the designer's tick.
- **2 px label-to-description gap, 0 in code:** confirmed, no semantic spacing token is 2 px (`radio-qa-13`). Reads tight, not wrong.
- **Accessible name = label alone (aria-labelledby):** correct in the tree: `radio|Standard · 5–7 days|Free on orders over $50.`, the description is the description, the host carries no ARIA; an `aria-label` replaces the name.
- **Field side:** a radio set in a ds-field group is `group|<legend>|<message>` with named radios (`field-side.txt`, `required-aria.txt`). Required: an empty submit is blocked, the group shows the browser's own text 'Please select one of these options.', every radio gets `aria-invalid`, focus lands on the first enabled radio (also when the first is disabled: it lands on the second and the disabled one carries nothing); no browser popup appeared (`invalid` is handled in ds-field and no dialog opened; the native bubble itself cannot be seen headless); an arrow-key or Space choice clears the error and puts the helper text back; a form reset clears it; the carrier moves if the first radio is removed; a single radio in a field is a group of one; the same explicit name in two fields is one set (as native), unnamed radios in two fields get two generated names and stay separate. Gaps: the set is not exposed as required (`radio-qa-2`), a code-set choice leaves the error up (`radio-qa-10`).
- **Regression of the Field change:** none found. Field battery 61/61, Checkbox 77/77, Input 56/56, Textarea 73/73, Select 60/60, Button 85/85 (`regression-*-battery.txt`); checkbox group behaviour (the other half of the rewritten `applyGroupValidity`) is covered by the Checkbox battery.

## Looking at the pictures

Overview, light and dark, desktop, tablet, mobile: 20 cells (10 per size), captioned. Unchecked and checked read clearly; hover darker and checked-hover darker blue; the focus ring is a complete double ring in both modes; disabled is dim with a lighter dot; error is red only when unchecked, a checked error radio shows the normal fill, as specified; mobile is one column, tablet three. In A Group: legend, three options, the second set red with the icon and message, the small set follows the field. In A Form dark mobile: the failed-submit state with the first radio focused and the browser's text in the message. Long Label and the 320 px and 200 % zoom captures: the label wraps beside the circle, nothing clipped or overlapping, no sideways scroll. RTL (`rtl-light.png`): circle on the right, text and description right-aligned, asterisk on the left of the legend, ring complete. Forced colours: `radio-qa-1`. Ring clearance: `radio-qa-12`. Anti-'AI look' (01 §4): 0 hits (flat, no gradient, glow, glass, emoji or decorative motion).

## Not checked

VoiceOver (Safari and Chrome), NVDA, Firefox, Safari (parked or platform), and with them position-in-set announcement; the live site; the spec and the drawing against a fresh read of the Figma block (no Figma read in this run); the native validation bubble itself (headless); the React wrapper at runtime (types and build only); text-spacing override (SC 1.4.12) and 400 % zoom; a real touch device; contrast ratios (the battery proves the computed colours equal the tokens; I did not recompute the ratios); radios inside a `ds-field` whose controls are added from a framework after first render beyond the cases listed.

## For the designer

- Accept or reopen the visual matrix (20 cells, light and dark, three devices): `artifacts/visual-overview-*.png`.
- Rule on: the motion line, the 2 px description gap (`-13`, also closes `checkbox-qa-8`), the ring-to-label gap (`-12`), `value` defaulting to `on` (`-7`), the Shift+Tab landing (`-8`), and forced colours for the whole system (`-1` needs at least the dot).
- The two majors (`-1`, `-2`) block the push; both are small fixes.
