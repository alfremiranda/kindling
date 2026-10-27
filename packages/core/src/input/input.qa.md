---
component: input
specVersion: 0.2.0
run: "2026-10-27T22:15:00Z"
trigger: change
verdict: pass-with-improvements
automated:
  tests: 129/129
  axe: 0
  contrast: pass
  tokens: pass
  modes: pass
  devices: pass
  reducedMotion: pass
  codeConnect: pass
manual: [screen-reader, visual-matrix]
aiLook: { hits: 0, verdict: pass, codes: [] }
dod: [C7, C8, C9, C10, C11, C13, C14, C15, C16, C17, C18, C19, C20, C22, C23, C24, C25, C26, C27, C28, C30, C31, C32, C33]
artifacts:
  - artifacts/visual-overview-light-desktop.png
  - artifacts/visual-overview-light-tablet.png
  - artifacts/visual-overview-light-mobile.png
  - artifacts/visual-overview-dark-desktop.png
  - artifacts/visual-overview-dark-tablet.png
  - artifacts/visual-overview-dark-mobile.png
  - artifacts/visual-overview-reduced-motion.png
  - artifacts/visual-playground-zoom200.png
  - artifacts/visual-playground-320.png
  - artifacts/visual-summary.json
  - artifacts/visual-number-hover-spinner.png
  - artifacts/visual-number-hover-after-fix.png
  - artifacts/visual-disabled-focused-light.png
  - artifacts/visual-disabled-focused-dark.png
  - artifacts/ax-tree-all-stories.json
  - artifacts/browser-battery-input.txt
  - artifacts/enter-native-vs-ds-input.txt
findings:
  - id: input-qa-1
    type: bug
    severity: minor
    category: ac
    source: "12 C16 · input-bld-1 · 05 R18"
    where: { story: Overview, mode: light, device: desktop }
    observed: "First run: Overview drew 21 cells (7 states x 3 sizes) against the 33 of the spec matrix; hover, focus and error with a value, and an empty disabled, were missing. Re-run on d17958b: RESOLVED. The rendered Overview has 33 ds-input (11 per size, 33 in both modes), each captioned, read from the page: default, default · has value, hover, hover · has value, focus, focus · has value, error, error · has value, disabled, disabled · has value, read-only, three times each. The 12 cells with a value that can be cleared show the clear x; disabled and read-only do not, as specified. I looked at all nine PNGs."
    expected: "C16: Overview renders every matrix cell in both modes. input-bld-1 names Overview as its story and lists state x has-value x mode."
    repro: "Storybook › Atoms/Input › Overview; count the cells per size (11) against input.spec.json matrix."
    fix: "Resolved in d17958b. One readability point left, see input-qa-12."
    ac: [input-bld-1]
  - id: input-qa-2
    type: improvement
    category: ux
    source: "judgement · native parity (08 §5 keyboard)"
    where: { story: In A Field }
    observed: "First run: Enter called requestSubmit() with no submitter, before ds-change, and submitted two-field forms that have no button. Re-run on d17958b, measured against a native input in the same form in Chromium 153 (artifacts/enter-native-vs-ds-input.txt, 23 scenarios): RESOLVED for what was reported. Order is now ds-input, input, ds-change, then submit, as native input, change, submit. The submitter is the first submit button (named, with its name=value in FormData, formaction honoured: submitter formAction ends in #alt; formnovalidate honoured: an empty required field submits). With two fields and no button nothing submits, with one field and no button it submits, with a ds-input and a native text input and no button nothing submits, with a ds-input and a checkbox it submits: all as native. A disabled first button blocks the implicit submit as native. An empty required field and a mistyped email block the submit and fire invalid, as native; Enter with no edit fires no change; read-only submits, disabled does not. Two differences remain: input-qa-8 and input-qa-9."
    expected: "A text input in a form behaves like a native one on Enter: commit first, submit through the form's default button, and only where the browser would submit implicitly."
    fix: "Resolved in d17958b, except the two residual differences filed as input-qa-8 and input-qa-9."
  - id: input-qa-3
    type: improvement
    category: visual
    source: "judgement · builder's open item (input-log-1)"
    where: { story: Filled, mode: dark, device: desktop }
    observed: "Open, designer's call, unchanged. Hover border (foreground/default) against the filled border (border/emphasis), measured from computed colours in run 1: 1.36:1 in light, 1.13:1 in dark. Hovering a filled input in dark mode changes the border by about one percent of luminance range; it is visible only as a hairline brightening. No SC applies (the border is 9.2:1 / 13.0:1 on the background). Looking at the re-run Overview, dark, the has-value default and has-value hover cells are indistinguishable to the eye."
    expected: "A hover state a user can perceive in both modes."
    fix: "Design call for the designer: either accept it, or make border/emphasis one step weaker than foreground/default in dark, or add a second hover cue (a fill step). Not a code change until decided."
  - id: input-qa-4
    type: improvement
    category: visual
    source: "input.spec.json stateModel.precedence[0] · input-int-15"
    where: { story: Disabled, mode: light, device: desktop }
    observed: "First run: a focused disabled input drew the focus border. Re-run on d17958b: RESOLVED in the browser. Tab onto the Disabled story: the inner input has focus and :focus-visible, aria-disabled=true, the root border is rgb(173, 177, 184) in light and rgb(98, 102, 108) in dark, both equal to the input/border/disabled token and not the focus token (rgb(17, 90, 169) / rgb(179, 212, 255)); the background is the disabled fill; the 3 px focus outline is still drawn in the focus colour (artifacts/visual-disabled-focused-light.png and -dark.png). A disabled and invalid input, focused, also keeps the disabled border; an invalid, enabled input keeps the error border under the ring. Hovering the disabled and invalid input leaves the disabled border. The AC wording was not updated, see input-qa-11."
    expected: "Either the border stays disabled and only the ring shows, or the spec says a focused disabled input takes the focus border."
    fix: "Resolved in d17958b (border stays disabled, ring stays, R8)."
  - id: input-qa-5
    type: improvement
    category: visual
    source: "judgement · code comment ds-input.ts:227"
    where: { story: Types, mode: light, device: desktop }
    observed: "First run: type=number showed the browser's spin buttons on hover. Re-run on d17958b: RESOLVED in Chromium. With the Types story Quantity field holding 12 and the pointer over it, only the clear x is drawn (artifacts/visual-number-hover-after-fix.png); the computed ::-webkit-inner-spin-button and ::-webkit-outer-spin-button are appearance textfield, margin 0; ArrowUp, ArrowUp, ArrowDown from 5 give 6, so native stepping is untouched. The -moz-appearance: textfield line is in the source; Firefox was not run."
    expected: "The code does what its comment says, or the spec says spinners stay."
    fix: "Resolved in d17958b. Confirm the Firefox rendering on a machine that has it."
  - id: input-qa-6
    type: improvement
    category: motion
    source: "judgement · input-trn-1 · select-trn"
    where: { story: Hover }
    observed: "Open, designer's call, unchanged. Input declares no transition (input-trn-1; the battery re-measured transition 0s and animation none with reduced motion on and off). Select animates border-color over duration/fast (ds-select.ts:158-160). Side by side in one form the two controls change border differently on hover and focus."
    expected: "One hover feel across form controls, or a recorded reason for the difference."
    fix: "Designer to choose: add the border-color transition to Input (and keep it under the reduced-motion token), or remove it from Select at the next Select change. Input-trn-1 is correct as written for the block as it stands."
    ac: [input-trn-1]
  - id: input-qa-7
    type: improvement
    category: a11y
    source: "08 §5 screen reader · 12 C29"
    observed: "Open, unchanged. There is no input.sr.json, so verify-sr.mjs has nothing to run for Input once the live VoiceOver layer is released. The accessibility tree through Chromium is clean (28 of 28 story x theme combinations, below) but what VoiceOver says is unrecorded."
    expected: "A scenario file with must / mustNot phrases, Field's as the reference: Tab into a labelled input, Tab to Clear and activate it (focus returns to the input), a filled input in a Field in error, a disabled input."
    fix: "Write input.sr.json before the held layer is run. Suggested mustNot: group, a second 'Email' for the host, 'invalid data' before submit."
  - id: input-qa-8
    type: improvement
    category: ux
    source: "judgement · native parity (HTML implicit submission) · ds-input.ts submitLikeNative comment"
    where: { story: In A Field, file: "packages/core/src/input/ds-input.ts" }
    observed: "On Enter a native input in a form with a submit button clicks that button, then submits. ds-input calls form.requestSubmit(submitter), which does not click it. Measured: native input, change, click:s, submit; ds-input, input, ds-change, submit, with no click event on the button. Consequence: a click listener on the default button never runs for an Enter-submit, and a click handler that calls preventDefault() cancels the native submit (native log: change, click:s and nothing else) but not ds-input's (ds-input log: change, submit[s;a=x]). The source comment says the button 'is clicked'; it is not."
    expected: "Implicit submission as the HTML spec defines it: the default button receives a click, and the submit follows only if that click is not cancelled."
    fix: "In submitLikeNative call submitter.click() instead of form.requestSubmit(submitter); a click on a submit button runs the click handlers, the form's validation, formaction and formnovalidate itself. Keep the disabled-button guard. Add a Chromium check with a click listener and one with preventDefault."
  - id: input-qa-9
    type: improvement
    category: ux
    source: "judgement · native parity (keydown default action)"
    where: { story: In A Field, file: "packages/core/src/input/ds-input.ts" }
    observed: "A consumer's keydown listener on the ds-input that calls preventDefault() on Enter cancels the submit for a native input (log: nothing) but not for ds-input (log: submit[s;a=x]). handleKeydown runs on the inner input and schedules the submit with setTimeout before the host's own listeners see the event, and the timeout never reads event.defaultPrevented."
    expected: "A consumer that owns Enter (a typeahead, a tag input, a confirmation step) can stop the implicit submit with preventDefault, as on a native input."
    fix: "Read event.defaultPrevented inside the timeout (capture the event, test it after the dispatch finishes) and skip the submit when it is set. Add the case to the Chromium battery."
  - id: input-qa-10
    type: improvement
    category: ac
    source: "08 Q13 · 12 C14"
    where: { file: "apps/storybook/scripts/verify-input-browser.mjs" }
    observed: "The check 'Enter submits through the default button (the submitter) and after ds-change, as a native input does' (line 279) cannot fail on the ordering or the submitter. The ds-change listener is attached to #e, but the Enter is pressed on #r, whose commit is #r's own ds-change; the assertion accepts 'ds-change,submit' or just 'submit', so with the listener on the wrong field it only ever sees 'submit'. It also never reads the submitter. The unit suite has no test of the Enter handling either, so the new behaviour is asserted only by the two button-less checks. The behaviour itself is right (my own measurement, input-qa-2); the test would not notice if it regressed to the first run's order."
    expected: "A check that fails when ds-change arrives after the submit, and when the submitter is null."
    fix: "Attach the ds-change listener to the field that has the focus, require the exact order 'ds-change,submit', and record submitter.id from the submit event. Add one check for each of input-qa-8 and input-qa-9 once decided."
  - id: input-qa-11
    type: improvement
    category: content
    source: "input.ac.md input-int-15 · input.spec.json stateModel.precedence[0]"
    where: { file: "packages/core/src/input/input.ac.md" }
    observed: "I asked in the first run to add focus to input-int-15 when the border stays disabled. The code and the unit test (a describe named 'input-int-15 · focus') now do it, but input.ac.md is unchanged: input-int-15 still reads 'disabled together with a value, hover, error or read-only', so a reader of the AC does not see that a focused disabled input keeps the disabled border and the ring. The test asserts the selector text only; the browser behaviour is mine (input-qa-4), not in the battery."
    expected: "The criterion, its test and the rendered result say the same thing."
    fix: "Add 'focus' to the given of input-int-15 in the spec's precedence note and regenerate the ACs; add a battery check that a focused disabled input's border is input/border/disabled with the outline present."
    ac: [input-int-15]
  - id: input-qa-12
    type: improvement
    category: visual
    source: "judgement · 12 C16 (the matrix is the designer's acceptance point)"
    where: { story: Overview, mode: dark, device: desktop }
    observed: "In Overview the empty cells use the same text as the filled ones (ana@company.com as the placeholder), so a pair that differs only by value cannot be told apart by eye where the tokens use one colour: disabled against disabled · has value is pixel-for-pixel the same text in both modes (disabled foreground is one token), and default against default · has value differs only by the placeholder grey and the clear x. The captions say which is which, so nothing is wrong; the matrix just does not show the difference it exists to show."
    expected: "A cell you can read without its caption."
    fix: "Use a placeholder that is not the value in the empty cells (for example Email or name@company.com against ana@company.com in the filled ones), so empty and filled differ in text as well as colour."
  - id: input-qa-13
    type: improvement
    category: rule
    source: "AGENTS R23"
    where: { file: ".changeset/input-component-and-shared-borders.md" }
    observed: "d17958b changes packages/core (ds-input.ts, stories, tests) and adds no Changeset; the only one that mentions Input is the one from 999d30b, which says Enter submits the form but nothing about the submitter, the ordering, the disabled border or the hidden spin buttons. The mini log entry input-log-3 is there. Input has not been released, so the existing changeset may be meant to cover it."
    expected: "R23: every change to packages/* adds a Changeset (or the log says why the existing one covers it)."
    fix: "Either add a short @ds/core patch changeset or extend the pending one with the four fixes; the builder's call."
---

# Input — QA report

## This run — component-qa, 2026-10-27, trigger change, commit d17958b

Re-run after the builder's fix commit (input-log-3). Independent of the builder; nothing in the component, stories, tests, specs, tokens, CI or kickoff was edited. Run on macOS, headless Chromium 153 via Playwright, the built Storybook (rebuilt by `bun run build --force` at 17:06) served locally. No speech was produced, VoiceOver was not started and no macOS setting was touched.

**Verdict: pass-with-improvements.** The four fixes the builder claims are confirmed in the browser: input-qa-1 (all 33 cells), input-qa-2 (Enter, measured against a native input), input-qa-4 (focused disabled border) and input-qa-5 (spin buttons). No bug is open and no blocker or major finding exists. Open from before: input-qa-3 and -6 (designer's calls) and -7 (no `input.sr.json`). New, all minor improvements: input-qa-8 and -9 (two remaining differences from a native input on Enter), input-qa-10 (the battery's ordering check cannot fail), input-qa-11 (AC wording), input-qa-12 (Overview cells readable only by caption), input-qa-13 (no Changeset).

| Layer | Result |
|---|---|
| 1 Static | pass |
| 2 Accessibility tree and behaviour (Chromium) | pass |
| 3 Visual matrix, zoom, reflow, reduced motion | pass (input-qa-1 resolved; input-qa-12 minor) |
| 4 Screen reader (VoiceOver, Guidepup) | not run (held for the designer); no `input.sr.json` exists (input-qa-7) |
| 5 Live site smoke | not run (commit not deployed; `origin/main` is `99cebcd`, the Chrome tools are present) |

### 1 Static — pass

- `bun run typecheck --force` 12/12, `bun run build --force` 6/6, `bun run test --force` 12/12: `@ds/core` 502 tests, figma drift 34, storybook test-runner 74 + story runtime (80 entries, 0 failures) + Button 85/85, Select 57/57, Field 57/57, **Input 47/47** (was 42), screen-reader matcher 17/17. `cd packages/core && bunx vitest run src/input`: **129/129** (was 127).
- Schemas (Ajv 2020-12 with formats, run from outside the repo): the new front matter of this file, `input.spec.json`, `input.ac.md`, and every entry of the mini log (`input-log-1` to `input-log-4`) validate; the previous Select, Field and Button reports still do.
- Spec vs Figma: the spec is unchanged since 999d30b (`figma.readAt` 2026-10-27T21:43:37Z; the recording in `figma/code-connect/figma-properties.json` is dated 2026-10-27 with no time, so drift by date stays indeterminate, as in run 1). No Figma tools in this session: the 33 matrix node ids were again not checked against 294:1822. Code Connect Tier 1: `figma connect parse` (from `figma/`) finds the Input connection, node 294-1822 to `packages/react/src/Input/Input.tsx`; the drift tests pass. Tier 2 needs a token and seat: not run.
- Rule checks on the diff: no colour literal and no raw `px` added; the new CSS is two selectors and a `:not(.is-disabled)`; `aria-disabled` still the only disabled mechanism (K3); events unchanged. The React wrapper is untouched and, as before, not rendered by any test.

### 2 Accessibility tree and behaviour — pass

- Builder's battery `verify-input-browser.mjs`: 47/47, log in `artifacts/browser-battery-input.txt`. Axe: 0 violations on all 14 Input stories in light and dark (battery, real contrast).
- **My own full-tree sweep** (`artifacts/ax-tree-all-stories.json`), 14 stories x light and dark = 28 of 28 pass: whole tree from the root via CDP `Accessibility.getFullAXTree` with `lib/ax-tree.mjs` rules; focusable named nodes equal inputs plus clear buttons in every story (1 for the single-input stories, 2 for Filled, 7 for Types, 3 for In A Field, **45 for the new Overview = 33 inputs + 12 clear buttons**); no ancestor repeats a name or description; no host carries `aria-label`, `aria-invalid`, `aria-disabled` or `aria-description`; no unnamed focusable node; `invalid` appears only on textboxes and only where a story sets it (Error 1, In A Field 1, Overview 6 = error and error · has value at three sizes); the number of real Tab stops equals the number of controls and then leaves the page, in every story (no trap).
- **input-qa-2, measured against a native input in the same form** (`artifacts/enter-native-vs-ds-input.txt`; 12 form layouts, then 12 more cases). Matches native: order (change, then submit); default button as submitter incl. its `name=value`; the first of two buttons; `formaction`; `formnovalidate`; a form with `novalidate`; a button outside the form with `form=`; a disabled first button blocks the submit; two fields and no button (nothing), one field and no button (submits), one ds-input plus one native text input and no button (nothing), one ds-input plus a checkbox and no button (submits), a `type=button` only (submits); an empty required field and a mistyped email block the submit and fire `invalid`; Enter with no edit fires no change; Shift+Enter submits as native; read-only submits; disabled does not. Differs from native: the default button gets no `click` (input-qa-8) and a consumer's `preventDefault()` on keydown does not cancel the submit (input-qa-9).
- **input-qa-4**: measured on the Disabled story after a real Tab: border equals the disabled token in both modes and the ring is drawn (see the finding). **input-qa-5**: number field with a value, pointer over it: clear x only; native arrow-key stepping intact.
- Clear button, Escape, read-only, disabled typing, hit-area extender (F28) and the other behaviours from run 1 are re-asserted by the battery and unchanged in this diff; I did not repeat my run-1 hand probes beyond the ones above.
- Contrast: no token changed; the run-1 numbers stand (placeholder 6.54 / 10.23, value 12.52 / 14.67, default border 4.64 / 7.66, focus ring 6.57 / 10.81 on the page background, in light / dark). I did not recompute them. The only colour change is the focused disabled border, now the disabled token (inactive component, exempt).
- Console: no errors during the battery.

### 3 Visual matrix, zoom and reflow — pass, input-qa-1 resolved

`node apps/storybook/scripts/verify-visual.mjs input`: 9/9 clear, 0 px horizontal overflow, no running animation under reduced motion. I looked at all nine images.

- **input-qa-1 judged from the PNGs.** Overview light and dark at desktop (1440): three size groups sm, md, lg, each four columns by three rows, eleven cells each, every cell captioned beneath it: default, default · has value, hover, hover · has value / focus, focus · has value, error, error · has value / disabled, disabled · has value, read-only (the twelfth slot is empty by design, read-only exists only with a value). 33 cells in all, and the count read from the DOM agrees (33 `ds-input`, 11 a size). Tablet (834): two columns (empty / has value side by side), no clipping; mobile (390): one column, all 33 stacked, no clipping or overlap, the clear x aligned at the inset. At 390 px the full-page capture is downscaled in the viewer; I judged the cells from the same image at that size and from the tablet one, and from the DOM measure above.
- Matches tokens by eye in both modes: the error border red, disabled a muted fill with grey border and dimmed text, read-only a light fill, the 3 px focus ring with its gap not clipped in any cell, pale blue in dark. The focus cells with a value keep the ring around the clear x.
- `visual-playground-320.png`: label and control fit, no horizontal scroll. `visual-playground-zoom200.png` (640 px at 2x): scaled together, nothing clipped. `visual-overview-reduced-motion.png`: identical to the default capture.
- Visual issues: only input-qa-12 (empty and filled cells use the same text, so disabled and disabled · has value look identical; the captions carry the difference) and the old input-qa-3 (hover with a value against default with a value is hard to tell apart in dark).
- Not tested: text spacing (SC 1.4.12), 400 % zoom, forced-colors.

## Anti-"AI look" (01 §4)

0 hits, from the rendered Overview in both modes: no gradients, glass, glow or decorative shadow; the radius is the `control` role; the focus ring is the house double ring; hover is a token border change with no transform.

## Layers not run

- **Screen reader (VoiceOver, Guidepup): not run (held for the designer).** `verify-sr.mjs` was not started, `npx @guidepup/setup` not touched, and no scenario file exists for Input (input-qa-7).
- **Live site smoke: not run (commit not deployed).** The Chrome tools are present, but d17958b is local (`origin/main` is `99cebcd`) and the deployed Storybook has no Input.
- Firefox, WebKit and NVDA: not run (platform). The `-moz-appearance` fix for input-qa-5 is therefore untested.

## Manual — left for the designer

- **screen-reader**: Safari + VoiceOver and Chrome + VoiceOver on Playground, Filled (Tab to Clear and activate it: does focus return to the field and is it announced?), In A Field in error, and a focused Disabled input (it now keeps the disabled border; what is spoken?). Held layer.
- **visual-matrix**: Overview x light / dark x desktop / tablet / mobile are in `artifacts/`, now all 33 cells. Accept with input-qa-3 (hover contrast in dark), input-qa-6 (transition) and input-qa-12 in mind.

## Not checked

The 33 Figma variant ids against component set 294:1822 (no Figma tools); Code Connect Tier 2; the React wrapper at runtime; Firefox and Safari (Enter and spin-button behaviour were measured in Chromium only); IME composition on Enter (the code skips it, not exercised); autofill and a real mobile keyboard; text spacing; 400 % zoom; `forced-colors`; contrast recomputation (tokens unchanged); my run-1 hand probes of the clear button, Escape and hit area beyond what the battery re-asserts.

---

## Previous run — component-qa, 2026-10-27T22:01Z, trigger build, commit 999d30b

Kept as recorded. Findings input-qa-1, -2, -4 and -5 are **resolved** (see the table above); -3, -6 and -7 remain open; -8 to -13 are new. The text below is the first run's, unchanged apart from heading levels.

**Verdict: pass-with-improvements.** One minor bug (Overview does not draw every matrix cell) and six improvements, two of which are design calls for the designer (qa-3 hover contrast in dark, qa-4 what a focused disabled input shows). No blocker or major. Two layers did not run: live VoiceOver (held by the designer) and the live-site smoke (the commit is not deployed).

Commit under test: `999d30b` (local; `origin/main` is `99cebcd`). Run on macOS, headless Chromium 153 via Playwright, built Storybook served from `storybook-static`. No speech was produced and no macOS setting was touched.

### Layers

| Layer | Result |
|---|---|
| 1 Static | pass |
| 2 Accessibility tree and behaviour (Chromium) | pass |
| 3 Visual matrix, zoom, reflow, reduced motion | pass (qa-1 minor) |
| 4 Screen reader (VoiceOver, Guidepup) | not run (held for the designer); no `input.sr.json` exists (qa-7) |
| 5 Live site smoke | not run (commit not deployed; the Chrome tools are present) |

#### 1 Static — pass

- `bun run typecheck --force` 12/12, `bun run build --force` 6/6, `bun run test --force` 12/12 (core 500 tests, figma drift 34, storybook test-runner 74 + story runtime + the batteries). `cd packages/core && bunx vitest run src/input`: 127/127.
- Schemas (Ajv 2020-12, run here): `input.spec.json` valid; `input.ac.md` valid, `counts` 53 / 43 / 10 equal the list; mini log `input-log-1` valid; the previous Select, Field and Button reports valid.
- Spec vs the recorded Figma values (`figma/code-connect/figma-properties.json`): the 5 properties and options of component set 294:1822 match the spec (Size x 3, State x 6, Has value false / true, Leading icon, Clear button, Text). The matrix has 33 entries with 33 distinct `figmaNode` ids: 3 sizes x (5 states x 2 values + Read-only with a value). **I cannot read Figma from this session (no Figma tools), so the 33 ids were not checked against 294:1822 itself**; that needs a session with the Figma MCP. Drift by date is indeterminate: `figma.readAt` is `2026-10-27T21:43:37Z`, the recording is dated `2026-10-27` with no time.
- Code Connect Tier 1: `bunx figma connect parse` finds one Input connection (node 294-1822 to `packages/react/src/Input/Input.tsx`); the drift test passes. Tier 2 (`publish --dry-run`) needs a token and seat: not run.
- Rule checks: no colour literal and no raw `px` in `static styles` except `min(0px, …)` in the extender and the `@media (min-width: 1280px)` breakpoint (a media query cannot read a custom property; documented in the source and the same as Select) (K1, R2, R5); tokens `--ds-input-*` plus semantic ones, no primitive (K2); `aria-disabled`, no native `disabled` in the rendered DOM (K3, tested live); `min-height` on `.root`, vertical padding 0 (K4); `leading-icon` kebab-case (K5); events `ds-input` / `ds-change` / `ds-clear`, `bubbles` and `composed` (K6); eight files present, changeset present. The React wrapper (`createComponent`, three events mapped) typechecks and builds; **no test renders it**, so C12 is not asserted (same as Select).

#### 2 Accessibility tree and behaviour — pass

- Builder's battery `verify-input-browser.mjs`: 42/42. Select 57/57, Field 57/57, Button 85/85, story runtime 80 entries 0 failures. Log kept at `artifacts/browser-battery-input.txt`.
- **My own full-tree sweep** (`artifacts/ax-tree-all-stories.json`): all 14 Input stories x light and dark, the whole tree from the root via CDP `Accessibility.getFullAXTree`, with `lib/ax-tree.mjs` rules plus my own. Every story passes: exactly one focusable named node per control (1 for the single-input stories, 2 for Filled, 7 for Types, 3 for In A Field, 24 for Overview = 21 inputs + 3 clear buttons); no ancestor repeats a name or description; no host carries `aria-label`, `aria-invalid`, `aria-disabled` or `aria-description`; no focusable node without a name; `invalid` is exposed only on textboxes and only in the stories that set it (Error 1, In A Field 1, Overview 3). In A Field in the real tree: `textbox "Email", description "We only use it to send the receipt."` and `textbox "Email", description "Enter an email like ana@company.com.", invalid`, the inner input carrying `aria-required="true"` and `aria-invalid="true"`, plus `button "Clear"`. Tab path per story equals the number of controls and then leaves; no trap (In A Field: input, input, Clear, out; Shift+Tab reverses).
- Probed by hand in Chromium: **clear button** by Space and Enter empties the value, returns focus to the native input, removes itself from the tree, and fires `ds-clear`, `ds-input`, `ds-change` once each (the tree afterwards is just the textbox). **Disabled**: Tab lands on it, `insertText`, select-all + Delete and Backspace leave `value` and the inner text at "ana", the next Tab leaves, Enter does not submit, nothing is submitted for it. **Read-only**: focusable, selectable, no clear, Enter submits as native. **Escape** clears a `type=search` field (value "", `ds-input` fired once, clear button gone) and leaves `type=text` alone. **Enter** submits from inside the shadow root; see qa-2 for how it differs from a native input.
- Hit area (F28), measured with `elementFromPoint` at 390, 834, 1279 and 1280 px: sm and md reach 44 px on tablet and mobile (and at 1279), lg stays 48, and at 1280 nothing is extended. The builder's 2 px fix holds (my probe overcounts each result by one pixel at its edge; the numbers match 44 / 44 / 48 / none once corrected).
- axe: 0 violations on every Input story in light and dark (battery, real contrast).
- Contrast, computed from the rendered token values (WCAG formula): light / dark. Placeholder on fill 6.54 / 10.23; value 12.52 / 14.67; read-only value on read-only fill 11.65 / 11.65; default border 4.64 / 7.66; filled border 9.21 / 13.03; hover 12.52 / 14.67; error 7.18 / 10.49; read-only border on its fill 4.32 / 6.08 and on the page 4.64 / 7.66; focus ring on `background/default`, `/subtle`, `/muted` 6.57, 6.11, 5.43 light and 10.81, 8.58, 6.32 dark; icon 6.54 / 10.23. Disabled text and border on the disabled fill 1.70 / 1.67 (exempt as an inactive component, `aria-disabled` present, K3). All thresholds met.
- Keyboard keys in `a11y.keyboard`: Tab / Shift+Tab, printable characters, Enter and Space on clear, Escape (search only): all confirmed.
- Console: no errors or page errors during the battery.

#### 3 Visual matrix, zoom and reflow — pass, one minor finding

`node apps/storybook/scripts/verify-visual.mjs input`: 9/9 clear, 0 px horizontal overflow, no running animation under reduced motion. I looked at all nine images.

- Overview light and dark at desktop (1440), tablet (834), mobile (390): every cell is legible, borders and fills match their tokens (disabled is a muted fill with a grey border and dimmed text, error a red border, read-only a light fill with a grey border, filled adds a clear x at the inset). The 3 px focus ring with its background gap is not clipped in any cell, in either mode, and the ring in dark is a pale blue that reads clearly. At tablet and mobile the grid collapses to two columns and then one, with no clipping or overlap. The only visual issue is qa-1 (cells not drawn).
- `visual-playground-320.png`: the label and the input fit with no horizontal scroll. `visual-playground-zoom200.png` (640 px at 2x): text and the control scale together, nothing clipped.
- `visual-overview-reduced-motion.png`: identical to the default capture, as expected for a component with no motion (verified with the battery: transition 0s, animation none, both preferences).
- The placeholder in the Overview cells is a realistic email at 6.5:1, so an empty "default" cell and a filled one differ mainly by text colour and the clear x. That is the Figma convention and passes; mentioned because the matrix is the designer's acceptance point.
- Text spacing (SC 1.4.12) was not tested properly: an injected page stylesheet cannot reach the shadow root's own `line-height`, and I did not run a user stylesheet.

### Anti-"AI look" (01 §4)

0 hits, judged from the rendered Overview in both modes: no gradients, glass, glow or decorative shadow; the radius is the `control` role; hover is a token border change with no transform; the focus ring is the house double ring.

### Layers not run

- **Screen reader (VoiceOver, Guidepup): not run (held for the designer).** `verify-sr.mjs` was not run and `npx @guidepup/setup` was not touched. No scenario file exists for Input (qa-7). Listed under `manual`.
- **Live site smoke: not run (commit not deployed).** `origin/main` has no Input in the deployed Storybook.
- Firefox, WebKit and NVDA: not run (platform; only Chromium was used for the behaviour checks, including form-associated-element behaviour).

### Manual — left for the designer

- **screen-reader**: Safari + VoiceOver and Chrome + VoiceOver on Playground, Filled (Tab to Clear and activate it: does focus return to the field and is the field announced?), In A Field in error; and the same in NVDA / Firefox if a Windows machine is at hand. Held layer.
- **visual-matrix**: Overview x light / dark x desktop / tablet / mobile are in `artifacts/`. Note qa-1 (12 cells not drawn) and the two design calls qa-3 and qa-4 when accepting.

### Not checked

The 33 Figma variant ids against component set 294:1822 (no Figma tools in this session); Code Connect Tier 2; the React wrapper's runtime behaviour; Firefox and Safari; autofill, IME and a real mobile keyboard; text spacing with a user stylesheet (SC 1.4.12); 400 % zoom; `forced-colors`; the form-state restore callback; the pairing with `ds-field`'s counter (not built yet); two inputs closer than 12 px (the F28 extenders would overlap; the Field gaps in the stories are larger).
