---
component: input
specVersion: 0.2.0
run: "2026-10-28T15:20:00Z"
trigger: change
verdict: pass-with-improvements
automated:
  tests: 131/131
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
  - artifacts/visual-hover-vs-filled-light.png
  - artifacts/visual-hover-vs-filled-dark.png
  - artifacts/motion-transition-run4.txt
  - artifacts/motion-parity-run4.txt
  - artifacts/forced-cells-settle-run4.txt
  - artifacts/contrast-run4.json
  - artifacts/enter-native-vs-ds-input.txt
  - artifacts/enter-native-vs-ds-input-run3.txt
  - artifacts/battery-enter-checks-vs-mutants-run3.txt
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
    fix: "Resolved in d17958b; the readability point (input-qa-12) is resolved in 5862e96."
    ac: [input-bld-1]
  - id: input-qa-2
    type: improvement
    category: ux
    source: "judgement · native parity (08 §5 keyboard)"
    where: { story: In A Field }
    observed: "First run: Enter called requestSubmit() with no submitter, before ds-change, and submitted two-field forms that have no button. Re-run on d17958b, measured against a native input in the same form in Chromium 153 (artifacts/enter-native-vs-ds-input.txt, 23 scenarios): RESOLVED for what was reported. Order is now ds-input, input, ds-change, then submit, as native input, change, submit. The submitter is the first submit button (named, with its name=value in FormData, formaction honoured: submitter formAction ends in #alt; formnovalidate honoured: an empty required field submits). With two fields and no button nothing submits, with one field and no button it submits, with a ds-input and a native text input and no button nothing submits, with a ds-input and a checkbox it submits: all as native. A disabled first button blocks the implicit submit as native. An empty required field and a mistyped email block the submit and fire invalid, as native; Enter with no edit fires no change; read-only submits, disabled does not. Two differences remained then (input-qa-8 and input-qa-9); both are resolved in run 3."
    expected: "A text input in a form behaves like a native one on Enter: commit first, submit through the form's default button, and only where the browser would submit implicitly."
    fix: "Resolved in d17958b; the two residual differences (input-qa-8 and -9) are resolved in 5862e96."
  - id: input-qa-3
    type: improvement
    category: visual
    source: "judgement · builder's open item (input-log-1) · designer ruling A1 2026-10-27"
    where: { story: Filled, mode: dark, device: desktop }
    observed: "Run 1: hover border (foreground/default) against the filled border (border/emphasis) 1.36:1 in light and 1.13:1 in dark, hairline brightening only. Run 4, 8941012, tokens synced in afb576c: RESOLVED. Measured from computed colours in Chromium 153 (artifacts/contrast-run4.json): hover rgb(14, 15, 17) against filled rgb(66, 69, 74) is 1.99:1 in light; hover rgb(249, 250, 251) against filled rgb(201, 204, 209) is 1.54:1 in dark, the numbers Cowork gave. In the real hover, the border moves from rgb(201, 204, 209) to rgb(249, 250, 251) in dark and from rgb(66, 69, 74) to rgb(14, 15, 17) in light, and settles on the hover token. Side by side in the Overview (artifacts/visual-hover-vs-filled-dark.png and -light.png) the hover - has value cell is now plainly whiter (dark) or blacker (light) than default - has value. It is still a modest step in dark (1.54:1); no SC applies, and the designer's delegate ruled it."
    expected: "A hover state a user can perceive in both modes (designer ruling A1: hover aliases color/foreground/strong, border/emphasis dark is gray/300)."
    fix: "None. Resolved by the token sync (afb576c)."
  - id: input-qa-4
    type: improvement
    category: visual
    source: "input.spec.json stateModel.precedence[0] · input-int-15"
    where: { story: Disabled, mode: light, device: desktop }
    observed: "First run: a focused disabled input drew the focus border. Re-run on d17958b: RESOLVED in the browser. Tab onto the Disabled story: the inner input has focus and :focus-visible, aria-disabled=true, the root border is rgb(173, 177, 184) in light and rgb(98, 102, 108) in dark, both equal to the input/border/disabled token and not the focus token (rgb(17, 90, 169) / rgb(179, 212, 255)); the background is the disabled fill; the 3 px focus outline is still drawn in the focus colour (artifacts/visual-disabled-focused-light.png and -dark.png). A disabled and invalid input, focused, also keeps the disabled border; an invalid, enabled input keeps the error border under the ring. Hovering the disabled and invalid input leaves the disabled border. The AC wording was not updated then; resolved in 5862e96 (input-qa-11)."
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
    source: "judgement · input-trn-1 · select-trn · designer ruling A2 2026-10-27"
    where: { story: Hover }
    observed: "Run 3: Input declared no transition while Select animated its border. Run 4, 8941012: RESOLVED. Computed in Chromium 153 on the .root of ds-input, ds-select and ds-button: transition-property border-color (button: background-color, color, border-color), duration 0.12s, timing cubic-bezier(0.2, 0, 0, 1) for Input and Select alike, the same duration and easing as Button; under reduced motion 0s and cubic-bezier(0, 0, 1, 1) for all three (artifacts/motion-parity-run4.txt). input-trn-1 and input-a11y-12 in input.ac.md, motion[0] in input.spec.json (default to hover, duration/fast, easing/standard, border), the unit tests (131/131), input.mdx and the changeset (patch) all say the same. The battery's motion check now asserts 0.12s and border-color with no preference and 0s with reduce (battery 49/49). The clear button has no transition. See input-qa-16 for one wording point."
    expected: "One border feel across form controls (designer ruling A2: Input, Textarea and Select transition border-color over duration/fast with easing/standard, 0 ms under reduced motion)."
    fix: "None. Resolved in 8941012."
    ac: [input-trn-1, input-a11y-12]
  - id: input-qa-7
    type: improvement
    category: a11y
    source: "08 §5 screen reader · 12 C29"
    observed: "Open, unchanged in run 4 (VoiceOver parked by the designer until after launch, ruling A4). There is no input.sr.json, so verify-sr.mjs has nothing to run for Input once the live VoiceOver layer is released. The accessibility tree through Chromium is clean (28 of 28 story x theme combinations, below) but what VoiceOver says is unrecorded."
    expected: "A scenario file with must / mustNot phrases, Field's as the reference: Tab into a labelled input, Tab to Clear and activate it (focus returns to the input), a filled input in a Field in error, a disabled input."
    fix: "Write input.sr.json before the held layer is run. Suggested mustNot: group, a second 'Email' for the host, 'invalid data' before submit."
  - id: input-qa-8
    type: improvement
    category: ux
    source: "judgement · native parity (HTML implicit submission) · ds-input.ts submitLikeNative comment"
    where: { story: In A Field, file: "packages/core/src/input/ds-input.ts" }
    observed: "Run 2: On Enter a native input in a form with a submit button clicks that button, then submits. ds-input calls form.requestSubmit(submitter), which does not click it. Measured: native input, change, click:s, submit; ds-input, input, ds-change, submit, with no click event on the button. Consequence: a click listener on the default button never runs for an Enter-submit, and a click handler that calls preventDefault() cancels the native submit (native log: change, click:s and nothing else) but not ds-input's (ds-input log: change, submit[s;a=x]). The source comment says the button 'is clicked'; it is not. Run 3, 5862e96: RESOLVED. Measured against a native input in the same form, Chromium 153 (artifacts/enter-native-vs-ds-input-run3.txt, 24 scenarios, 23 identical): Enter clicks the default button once (a click listener counts 1, a PointerEvent as native), the submitter is that button, FormData carries its name=value, and the order is change, click, submit. A click handler that calls preventDefault() on the button cancels the submit, on the button or on the form in the bubble phase (native log: change, click; ds-input log: ds-change, click; nothing after). A disabled first button blocks the submit, an aria-disabled one does not, as native; input type=submit and a button outside the form with form= work; formnovalidate and a required empty field behave as native; removing the form in the click handler leaves no submit. The one difference in this area: the click's isTrusted is true for native and false for ds-input, which no script can change (not a finding)."
    expected: "Implicit submission as the HTML spec defines it: the default button receives a click, and the submit follows only if that click is not cancelled."
    fix: "Resolved in 5862e96."
  - id: input-qa-9
    type: improvement
    category: ux
    source: "judgement · native parity (keydown default action)"
    where: { story: In A Field, file: "packages/core/src/input/ds-input.ts" }
    observed: "Run 2: A consumer's keydown listener on the ds-input that calls preventDefault() on Enter cancels the submit for a native input (log: nothing) but not for ds-input (log: submit[s;a=x]). handleKeydown runs on the inner input and schedules the submit with setTimeout before the host's own listeners see the event, and the timeout never reads event.defaultPrevented. Run 3, 5862e96: RESOLVED for keydown. preventDefault() on the Enter keydown cancels the submit as native, whether the listener is on the ds-input host, on document (bubble) or on window (capture); a listener that only calls stopPropagation() does not cancel it, as native (scenarios 04, 05, 06 and 08, identical to the native log). One sibling is not covered, see input-qa-14 (preventDefault on keypress)."
    expected: "A consumer that owns Enter (a typeahead, a tag input, a confirmation step) can stop the implicit submit with preventDefault, as on a native input."
    fix: "Resolved in 5862e96."
  - id: input-qa-10
    type: improvement
    category: ac
    source: "08 Q13 · 12 C14"
    where: { file: "apps/storybook/scripts/verify-input-browser.mjs" }
    observed: "Run 2: The check 'Enter submits through the default button (the submitter) and after ds-change, as a native input does' (line 279) cannot fail on the ordering or the submitter. The ds-change listener is attached to #e, but the Enter is pressed on #r, whose commit is #r's own ds-change; the assertion accepts 'ds-change,submit' or just 'submit', so with the listener on the wrong field it only ever sees 'submit'. It also never reads the submitter. The unit suite has no test of the Enter handling either, so the new behaviour is asserted only by the two button-less checks. The behaviour itself is right (my own measurement, input-qa-2); the test would not notice if it regressed to the first run's order. Run 3, 5862e96: RESOLVED. The check now attaches ds-change to both fields, requires the exact string 'ds-change,submit:go' and one click, and two new checks cover the cancelling cases (battery 49/49, was 47). I mutated the behaviour in the page and ran the same three assertions (artifacts/battery-enter-checks-vs-mutants-run3.txt): requestSubmit(submitter) fails the first two (clicks=0); requestSubmit() with no submitter fails the first two (submit:none); ignoring defaultPrevented fails the third; submitting synchronously in keydown fails the first (submit:go,ds-change) and the third. The baseline passes all three."
    expected: "A check that fails when ds-change arrives after the submit, and when the submitter is null."
    fix: "Resolved in 5862e96."
  - id: input-qa-11
    type: improvement
    category: content
    source: "input.ac.md input-int-15 · input.spec.json stateModel.precedence[0]"
    where: { file: "packages/core/src/input/input.ac.md" }
    observed: "Run 2: I asked in the first run to add focus to input-int-15 when the border stays disabled. The code and the unit test (a describe named 'input-int-15 · focus') now do it, but input.ac.md is unchanged: input-int-15 still reads 'disabled together with a value, hover, error or read-only', so a reader of the AC does not see that a focused disabled input keeps the disabled border and the ring. The test asserts the selector text only; the browser behaviour is mine (input-qa-4), not in the battery. Run 3, 5862e96: RESOLVED. input.ac.md input-int-15 now reads 'disabled together with a value, hover, error, read-only or keyboard focus' and 'the disabled tokens apply, and a focused one keeps the focus ring but not the focus border'; the same text is in input.spec.json acOutline; the unit test (describe 'input-int-15 (focus)') and a new battery check (a focused disabled input keeps the disabled border and a 3px outline, battery line 249) say the same, and the rendered result matches (input-qa-4, artifacts/visual-disabled-focused-*.png)."
    expected: "The criterion, its test and the rendered result say the same thing."
    fix: "Resolved in 5862e96."
    ac: [input-int-15]
  - id: input-qa-12
    type: improvement
    category: visual
    source: "judgement · 12 C16 (the matrix is the designer's acceptance point)"
    where: { story: Overview, mode: dark, device: desktop }
    observed: "Run 2: In Overview the empty cells use the same text as the filled ones (ana@company.com as the placeholder), so a pair that differs only by value cannot be told apart by eye where the tokens use one colour: disabled against disabled · has value is pixel-for-pixel the same text in both modes (disabled foreground is one token), and default against default · has value differs only by the placeholder grey and the clear x. The captions say which is which, so nothing is wrong; the matrix just does not show the difference it exists to show. Run 3, 5862e96: RESOLVED. I looked at the Overview PNGs in both modes at all three widths: the empty cells now read 'Placeholder' and the filled ones ana@company.com, so default against default - has value, hover against hover - has value, and disabled against disabled - has value differ in text as well as colour and the clear x, readable without the caption (artifacts/visual-overview-light-desktop.png, -dark-desktop.png, the tablet and mobile ones). Disabled in dark: dimmed 'Placeholder' against dimmed address, still told apart by the words. The dark hover with a value against default with a value is still hard to tell apart by border (input-qa-3, unchanged)."
    expected: "A cell you can read without its caption."
    fix: "Resolved in 5862e96."
  - id: input-qa-13
    type: improvement
    category: rule
    source: "AGENTS R23"
    where: { file: ".changeset/input-component-and-shared-borders.md" }
    observed: "Run 2: d17958b changes packages/core (ds-input.ts, stories, tests) and adds no Changeset; the only one that mentions Input is the one from 999d30b, which says Enter submits the form but nothing about the submitter, the ordering, the disabled border or the hidden spin buttons. The mini log entry input-log-3 is there. Input has not been released, so the existing changeset may be meant to cover it. Run 3, 5862e96: RESOLVED. The pending changeset (.changeset/input-component-and-shared-borders.md, @ds/core minor) now says Enter submits 'the way a native input does, through the default button and after ds-change' and that 'the browser's number spin buttons are hidden'. It does not mention the disabled-focused border; Input is unreleased so this is not a gap worth a finding."
    expected: "R23: every change to packages/* adds a Changeset (or the log says why the existing one covers it)."
    fix: "Resolved in 5862e96."
  - id: input-qa-14
    type: improvement
    category: ux
    source: "judgement · native parity (keypress default action) · ds-input.ts handleKeydown"
    where: { story: In A Field, file: "packages/core/src/input/ds-input.ts" }
    observed: "A consumer's keypress listener on the ds-input that calls preventDefault() on Enter cancels the submit for a native input in Chromium 153 (native log: nothing, not even the change) but not for ds-input (log: click:s, submit[s;a=x]); scenario 07 in artifacts/enter-native-vs-ds-input-run3.txt. handleKeydown reads event.defaultPrevented only for the keydown, not for the keypress that follows it on the same key. keypress is deprecated and keydown is the usual place to own Enter, so the reach is small; the other 23 scenarios are identical to native."
    expected: "A consumer that cancels Enter at keypress stops the implicit submit, as on a native input; or the spec says only keydown is honoured."
    fix: "Either listen for the Enter keypress on the inner input too and skip the submit when it was cancelled, or record in the AC (input-int-12 or the Enter note) that only a cancelled keydown stops the submit. Add the case to the Chromium battery either way."
  - id: input-qa-15
    type: improvement
    category: drift
    source: "AGENTS R26 · 08 Q (spec is a parse of the 08 block) · input-log-7 open item"
    where: { file: "packages/core/src/input/input.spec.json" }
    observed: "8941012 changes input.spec.json in four places that follow the 08 block after ruling A2 (motion[] gains one entry, a11y.reducedMotion is reworded, tokens[] input/border/hover now aliasOf color/foreground/strong, acOutline for input-trn-1 and input-a11y-12), but figma.readAt is still 2026-10-27T22:17:50Z, the value from before the rulings. Either the spec was edited by hand after the block changed, or it was re-read and the timestamp was not moved; the file cannot tell which, and this session has no Figma tools to read the 08 block (294:1822, handoff 300:1854). Separately, flags[] line 1070 still reads 'color/border/emphasis (gray/800 light, gray/200 dark)', while the synced token is gray/300 in dark (rgb(201, 204, 209) measured); the builder lists this in input-log-7 as a stale line in the 08 block itself. The 33 matrix node ids do match Cowork's 2026-10-27 plugin-API read in claude/figma-variant-ids-2026-10-27.json (33 of 33 by Size, State, Has value), and figma/code-connect/figma-properties.json (recordedAt 2026-10-28, properties only) is unaffected."
    expected: "The spec is a parse of the 08 block with a readAt that says when (R26); the 08 block's stale gray/200 line is corrected in Figma and re-read."
    fix: "A session with the Figma MCP re-reads the 08 block, regenerates input.spec.json and moves figma.readAt; Cowork corrects the gray/200 flag line in the block. Until then the spec and the code agree with each other and with the tokens, only the provenance is unconfirmed."
    drift:
      kind: spec
      figma: "08 block of 294:1822 / 300:1854: not readable from this session; its flag line says color/border/emphasis dark is gray/200"
      code: "input.spec.json figma.readAt 2026-10-27T22:17:50Z, flags[] line 1070 gray/200; synced token dark is gray/300"
      proposed: "re-read the 08 block, regenerate the spec and move figma.readAt; correct the gray/200 line in the block"
      breaking: false
  - id: input-qa-16
    type: improvement
    category: ac
    source: "input.ac.md input-trn-1 · input.spec.json motion[0] · ds-input.ts .root transition"
    where: { story: Hover }
    observed: "input-trn-1, motion[0] and input.mdx describe one transition, default to hover. The code is transition-property: border-color on .root, so every border change animates, not only hover: Tab onto a filled input took 8 distinct border colours over about 110 ms (rgb(66, 69, 74) to the focus rgb(17, 90, 169), light, one direction, no overshoot), blur and the first typed character likewise, and the error border would too (artifacts/motion-transition-run4.txt). The focus ring is not transitioned: the outline goes from none to solid 3px in one frame, together with the first border step. Select and Button behave the same way (Button lists three properties). Nothing is wrong with the behaviour; the AC and the spec say less than the code does."
    expected: "The criterion, the spec's motion[] and the code say the same thing."
    fix: "Either widen motion[]/input-trn-1/input.mdx to 'border colour changes (hover, focus, error, value)' with a battery check for focus, or leave the AC as the 08 block words it and say in the Hover docs that every border change shares the transition. Designer or Cowork to choose; no code change."
    ac: [input-trn-1]
---

# Input — QA report

## This run — component-qa, 2026-10-28, trigger change, commit 8941012

Fourth run, after the builder's commit for Cowork's rulings A1 and A2 of 2026-10-27 (input-log-7) and the token sync of afb576c. Independent of the builder; nothing in the component, stories, tests, specs, tokens, CI or kickoff was edited. Run on macOS, headless Chromium 153 via Playwright. Storybook was built by `storybook build -o <scratch>` (not `bun run build`, so the repo's `storybook-static` was left alone), served on my own port 6147 and stopped at the end; no other server was touched. No speech was produced, VoiceOver was not started and no macOS setting was touched. The Claude in Chrome extension was not connected.

**Verdict: pass-with-improvements.** input-qa-3 (hover against filled) and input-qa-6 (motion) are **resolved**: the hover step is 1.99:1 in light and 1.54:1 in dark, measured, and Input now transitions its border over `duration/fast` with `easing/standard` exactly as Select does, instantly under reduced motion. The transition does not make the focus ring or the filled border flicker, and the Overview's forced Hover and Focus cells settle on the right colours with no fade on first paint. No bug and no blocker or major finding. Open: input-qa-7 (no `input.sr.json`, VoiceOver parked), input-qa-14 (cancelled Enter keypress, unchanged), and two new minor improvements, input-qa-15 (spec `figma.readAt` not moved, stale gray/200 flag) and input-qa-16 (AC says hover, the transition covers every border change).

| Layer | Result |
|---|---|
| 1 Static | pass |
| 2 Accessibility tree and behaviour (Chromium) | pass |
| 3 Visual matrix, zoom, reflow, reduced motion | pass |
| 4 Screen reader (VoiceOver, Guidepup) | not run (parked by the designer until after launch); no `input.sr.json` (input-qa-7) |
| 5 Live site smoke | not run (no chrome: the extension was not connected). Substitute, not the layer: headless Chromium against the deployed site, below |

### Resolved this run

input-qa-3 and input-qa-6 (evidence in the findings above). Resolved earlier and still holding: -1, -2, -4, -5, -8 to -13.

### 1 Static — pass

- `bun run typecheck --force` 12/12 (this also rebuilt core, react, tokens and motion through turbo's `^build`). Storybook build: `storybook build` into a scratch directory completed; I did not run `bun run build` in the repo root as asked, so "build 6/6" is the four package builds plus that scratch Storybook build. Tests: `bun run test --filter='!@ds/storybook' --force` 9/9 tasks (core **504** tests across five files, figma drift 34, motion 15, docs-kit 24, react none); `cd packages/core && bunx vitest run src/input`: **131/131** (was 129). The Storybook package's own `test` script was not run as one command (it rebuilds `storybook-static` and serves on 6007); its steps ran against my port: test-runner **74/74** (14 suites), story runtime **80 entries, 0 failures**, **Input battery 49/49** (`artifacts/browser-battery-input.txt`), screen-reader matcher 17/17. I did not re-run the Button, Select and Field batteries.
- Schemas (Ajv 2020-12 with formats, from outside the repo): `input.spec.json`, `input.ac.md`, the new front matter of this file and all mini-log entries `input-log-1` to `-7` (plus mine) validate.
- Spec vs Figma: the 33 matrix `figmaNode` ids equal Cowork's plugin-API read of 2026-10-27 (`claude/figma-variant-ids-2026-10-27.json`) by Size, State and Has value, 33 of 33, which closes the item I could not check in runs 1 to 3 (against Cowork's file, not against Figma itself). Drift by date: input-qa-15. Code Connect: the `@ds/figma` drift tests (34) pass; Tier 2 not run (parked, ruling C6).
- Diff rules, 8941012 on `ds-input.ts`: three lines in `.root` (`transition-property: border-color`, duration `var(--ds-duration-fast, 120ms)`, timing `var(--ds-easing-standard, ease)`), no colour literal, no raw `px`, the fallbacks equal the values `motion.css` emits (a unit test asserts it). Changeset `.changeset/input-border-motion.md` (@ds/core patch) and mini-log entry `input-log-7` are present.

### 2 Accessibility tree and behaviour — pass

- Builder's battery 49/49, axe 0 violations on all 14 Input stories in light and dark, no console or page errors.
- **My own full-tree sweep** (`artifacts/ax-tree-all-stories.json`, rewritten): 14 stories x light and dark = **28 of 28 pass**, whole tree from the root via CDP `Accessibility.getFullAXTree` with `lib/ax-tree.mjs`: one focusable named node per control (1, 2 Filled, 7 Types, 3 In A Field, 45 Overview = 33 inputs + 12 clear buttons), no ancestor repeats a name or description, no host carries `aria-label`, `aria-invalid`, `aria-disabled` or `aria-description`, no unnamed focusable node, `invalid` only on textboxes and only where a story sets it (Error 1, In A Field 1, Overview 6), and real Tab stops equal the number of controls and then leave the page (no trap). Nothing about the tree changed with the transition, as expected.
- **Keyboard:** the battery asserts Tab and Shift+Tab, typing, Enter and Space on Clear, Escape on search, and Enter submission; the Tab walk above records the focus path of every story (for example Filled: input, then Clear, then out).
- **The transition, sampled per animation frame in real Chromium** (`artifacts/motion-transition-run4.txt`, `artifacts/motion-parity-run4.txt`; filled input, real mouse and real Tab, light and dark, with and without reduced motion):
  - Hover: the border moves from filled to hover over about 90 to 110 ms through 7 to 8 distinct colours (first change in the first frame or two, settled by about 111 ms light, 88 ms dark), lands exactly on `input/border/hover`, and returns exactly to the filled colour when the pointer leaves. Hover against filled: 1.99:1 light, 1.54:1 dark.
  - **Focus ring and has-value border do not flicker:** on Tab the outline goes from `none` to `solid 3px` in the focus colour in one frame and never changes again; the border moves one way (no overshoot, no step back) from filled to the focus colour in about 8 steps; blur returns exactly to filled; with the input focused, moving the pointer over it changes neither the border (one value, the focus colour) nor the outline. Disabled: hovering it starts no animation and the border stays the disabled token.
  - **Reduced motion is instant in the real browser:** with `emulateMedia({ reducedMotion: 'reduce' })` the computed duration is 0s and the timing linear, no CSSTransition is ever running, and the border is at the hover colour in the first sampled frame (1 ms, 0 ms); Tab focus likewise (2 distinct colours in 27 frames: before and after, none between). Select and Button resolve to the same 0s.
- **Forced Hover and Focus cells** (`artifacts/forced-cells-settle-run4.txt`): Overview, Hover and Focus stories x light and dark x normal and reduced motion. Every one of the 33 Overview cells (and the single cell of Hover and Focus) has the border token its state calls for after 700 ms: 0 mismatches in 12 runs; the 6 forced-hover cells are `input/border/hover` (error ones stay error), the 6 forced-focus cells `input/border/focus` with the 3 px outline drawn in the focus colour. The forced attribute is applied in the same task as the first render, so no transition runs at all on load (zero running CSSTransition frames in 12 runs): the cells never fade in from default, and an early screenshot would not catch them mid-fade.
- **Contrast, recomputed from the rendered tokens** (WCAG formula, `artifacts/contrast-run4.json`), light / dark. Changed by the sync: hover border on fill and on page **18.35 / 15.77** (was 12.52 / 14.67; Cowork gives 18.31 / 15.75, my formula rounds 0.04 higher), filled border on fill and page 9.21 / **10.23** (dark was 13.03; Cowork gives 10.21), hover against filled 1.99 / 1.54, hover against default on empty cells 3.96 / 2.06. Unchanged and re-measured: value on fill 12.52 / 14.67, placeholder 6.54 / 10.23, icon 6.54 / 10.23, clear x 20.10 / 16.48, read-only value on its fill 11.65 / 11.65, default border 4.64 / 7.66, error border 7.18 / 10.49, focus border and ring on `background/default` 6.57 / 10.81 (on `subtle` 6.11 / 8.58, on `muted` 5.43 / 6.32), read-only border on its fill 4.32 / 6.08 and on the page 4.64 / 7.66, read-only fill against the page 1.07 / 1.26 (the border carries the shape). Disabled text and border on the disabled fill 1.70 / 1.67 (exempt, inactive, `aria-disabled`, K3). Every threshold is met: text 4.5, borders and icons 3 (SC 1.4.11), ring 3 (SC 2.4.11 / 1.4.11). No hover state-change contrast is required by an SC.

### 3 Visual matrix, zoom and reflow — pass

`node apps/storybook/scripts/verify-visual.mjs input` (with `STORYBOOK_URL` on my port): 9/9 clear, 0 px horizontal overflow, no running animation under reduced motion. The reduced-motion capture is byte-identical to the default desktop one (`cmp`), as it must be for a settled frame; the instant change itself is proved by the frame sampling above. I looked at all nine PNGs plus two crops.

- Overview light and dark at desktop (1440): three groups sm, md, lg, four columns by three rows, 11 cells each (33), every cell captioned; hover cells show the stronger border (near-black in light, near-white in dark), focus cells the blue 3 px double ring (pale blue in dark, not clipped), error red, disabled a muted fill with dimmed text and no clear x, read-only a light fill, has-value cells the clear x. All as the tokens.
- **Hover against has-value, the point of ruling A1:** `artifacts/visual-hover-vs-filled-light.png` and `-dark.png` are 2x crops of default - has value, hover and hover - has value. In dark the hover border is visibly brighter than the filled one when the two are side by side; it is a modest step (1.54:1) and I would not call it obvious in isolation, but it is perceptible, which is what the ruling asked. In light the hover border is clearly darker.
- Tablet (834): two columns, empty beside has value; mobile (390): one column, 33 stacked, no clipping or overlap, clear x at the inset (the mobile capture is downscaled in the viewer; I judged it from that and the tablet image). `visual-playground-320.png`: label and input fit, no horizontal scroll. `visual-playground-zoom200.png` (640 px at 2x): scaled together, nothing clipped.
- Anti-"AI look" (01 §4): 0 hits. No gradient, glass, glow or decorative shadow; the `control` radius; the house double focus ring; hover is a token border change that now fades over 120 ms with no transform.
- Not tested: text spacing (SC 1.4.12), 400 % zoom, forced-colors.

### 5 Live site smoke — not run (no chrome)

`gh run list`: `storybook-deploy` and `ci` for 8941012 are both green, so the commit is deployed. `list_connected_browsers` returned no browser and `tabs_context_mcp` said the extension is not connected, so the Claude in Chrome layer did not run: no real keys or tab drive on the live page, no shadow-root read through `javascript_tool`. **As a substitute only**, I opened `https://alfremiranda.github.io/kindling/iframe.html?viewMode=story&id=atoms-input--filled&globals=theme:dark` in headless Chromium and read it: HTTP 200, `ds-input` renders, transition `border-color 0.12s cubic-bezier(0.2, 0, 0, 1)` (and `0s cubic-bezier(0, 0, 1, 1)` under reduced motion), tokens `--ds-input-border-filled` #c9ccd1 and `--ds-input-border-hover` #f9fafb, and after a real pointer move the border is rgb(249, 250, 251). So the deployed build carries A1 and A2 (`artifacts/motion-parity-run4.txt`). The other scenarios were not run live.

## Layers not run

- **Screen reader (VoiceOver, Guidepup): not run (parked by the designer until after launch).** `verify-sr.mjs` not started, `npx @guidepup/setup` not touched; no `input.sr.json` (input-qa-7).
- **Live site smoke through Claude in Chrome: not run (no chrome).** See above.
- Firefox, WebKit and NVDA: not run (platform).

## Manual — left for the designer

- **screen-reader**: parked until after launch (ruling A4): Safari + VoiceOver and Chrome + VoiceOver on Playground, Filled (Tab to Clear and activate it), In A Field in error, a focused Disabled input.
- **visual-matrix**: Cowork accepted the Input matrix on 2026-10-27 (A3); since then the hover and filled border colours changed (A1) and the border fades. The re-captured set is in `artifacts/`; the two hover-against-filled crops are the new thing to glance at.

## Not checked

Whether the 08 block was re-read after the rulings (no Figma tools; input-qa-15) and the 33 ids against Figma itself rather than Cowork's file; Code Connect Tier 2; the React wrapper at runtime; Firefox and Safari; IME composition on Enter; autofill and a real mobile keyboard; text spacing; 400 % zoom; `forced-colors`; the Button, Select and Field batteries; the Storybook `test` script as one command; the transition of the error border and of a value set programmatically after mount (it would fade for 120 ms; the same code path as typing, which I did sample); `keyup`/`keypress` variants beyond input-qa-14.

---

## Third run — component-qa, 2026-10-27, trigger change, commit 5862e96

Kept as recorded. Its findings are as listed in the table above; input-qa-3 and -6 were open then and are resolved in the fourth run.

Third run, after the builder's fix commit (input-log-5). Independent of the builder; nothing in the component, stories, tests, specs, tokens, CI or kickoff was edited. Run on macOS, headless Chromium 153 via Playwright, against the Storybook rebuilt by `bun run build --force` and served on my own port (6137, stopped at the end; no other server was touched). No speech was produced, VoiceOver was not started and no macOS setting was touched.

**Verdict: pass-with-improvements.** The six fixes the builder claims are confirmed: input-qa-8 and -9 re-measured against a native input in Chromium (23 of 24 Enter scenarios identical to native, the 24th is new input-qa-14), input-qa-10 by mutating the behaviour and re-running the battery's assertions, input-qa-11, -12 and -13 by reading the files and looking at the rendered Overview. No bug is open and no blocker or major finding exists. Open: input-qa-3 and -6 (designer's calls), input-qa-7 (no `input.sr.json`), and one new minor improvement, input-qa-14 (a cancelled Enter keypress does not stop the submit; native does).

| Layer | Result |
|---|---|
| 1 Static | pass |
| 2 Accessibility tree and behaviour (Chromium) | pass |
| 3 Visual matrix, zoom, reflow, reduced motion | pass (input-qa-12 resolved) |
| 4 Screen reader (VoiceOver, Guidepup) | not run (held for the designer); no `input.sr.json` exists (input-qa-7) |
| 5 Live site smoke | not run (commit not deployed; `origin/main` is `99cebcd`, the Chrome tools are present) |

### Resolved this run

input-qa-8, -9, -10, -11, -12, -13 (details with the evidence in the findings above). Resolved earlier and still holding: -1, -2, -4, -5.

### 1 Static — pass

- `bun run typecheck --force` 12/12, `bun run build --force` 6/6. Tests: the Storybook package's `test` script serves on the fixed port 6007, which the Select QA run could be using, so I ran the same steps without it: `turbo run test --force` for every other package (core 502, figma drift 34, motion 15, docs-kit 24 tests, all passing) and, against my own port, the Storybook parts: test-runner 74/74 (14 suites), story runtime 80 entries 0 failures, **Input battery 49/49** (was 47), screen-reader matcher 17/17. `cd packages/core && bunx vitest run src/input`: **129/129**. I did not re-run the Button, Select and Field batteries (other components; CI runs them).
- Schemas (Ajv 2020-12 with formats, from outside the repo): `input.spec.json`, `input.ac.md`, the new front matter of this file, and all five mini-log entries (`input-log-1` to `-5`, plus mine) validate.
- Spec vs Figma: the diff of 5862e96 on `input.spec.json` is two lines: `figma.readAt` moved from 21:43:37Z to 22:17:50Z and the `acOutline` hint of input-int-15 gained the focus wording. I cannot tell whether a Figma read happened at 22:17:50Z (no Figma tools in this session). The recording in `figma/code-connect/figma-properties.json` is dated 2026-10-27 with no time, so drift by date stays indeterminate. The 33 matrix node ids were again not checked against 294:1822. Code Connect Tier 1: `figma connect parse` finds Input, node 294-1822 to `packages/react/src/Input/Input.tsx`; Tier 2 needs a token and seat: not run.
- Diff rules: the component change is nine lines in `ds-input.ts`; no colour literal, no raw `px`, `aria-disabled` still the only disabled mechanism (K3), events unchanged, the React wrapper untouched.

### 2 Accessibility tree and behaviour — pass

- Builder's battery `verify-input-browser.mjs`: 49/49 (`artifacts/browser-battery-input.txt`). Axe: 0 violations on all 14 Input stories, light and dark. No console or page errors.
- **My own full-tree sweep** (`artifacts/ax-tree-all-stories.json`), 14 stories x light and dark = **28 of 28 pass**: whole tree from the root via CDP `Accessibility.getFullAXTree`; focusable named nodes equal inputs plus clear buttons in every story (1 for the single-input stories, 2 Filled, 7 Types, 3 In A Field, 45 Overview = 33 inputs + 12 clear buttons); no ancestor repeats a name or description; no host carries `aria-label`, `aria-invalid`, `aria-disabled` or `aria-description`; no unnamed focusable node; `invalid` only on textboxes and only where a story sets it (Error 1, In A Field 1, Overview 6); real Tab stops equal the number of controls and then leave the page (no trap). The "Placeholder" text in the Overview cells did not change any name or description.
- **input-qa-8 and -9 against a native input, same form, Chromium 153** (`artifacts/enter-native-vs-ds-input-run3.txt`, 24 scenarios, each run for `<input>` and `<ds-input>`, the logs compared after mapping ds-change to change). Identical: default button clicked once and used as submitter, with name=value in FormData; order change, click, submit; click preventDefault on the button or on the form cancels the submit; keydown preventDefault on the host, on document (bubble) and on window (capture) cancels it; keydown stopPropagation alone does not; first of two buttons; `input type=submit`; a button outside the form with `form=`; a disabled first button blocks, an aria-disabled one does not; `formnovalidate`; required empty and mistyped email block and fire `invalid`; two fields and no button (nothing), one field and no button (submits); Enter with no edit; read-only submits, disabled does not; form removed in the click handler. **One difference**: scenario 07, a keypress listener that cancels Enter (input-qa-14). Also noted, not a finding: the default button's click has `isTrusted` true for native and false for `submitter.click()`, which no script can change.
- **input-qa-10 by mutation** (`artifacts/battery-enter-checks-vs-mutants-run3.txt`): the battery's three Enter assertions, copied into my own script, pass on the baseline and fail on each of four mutants (requestSubmit with the submitter, requestSubmit with none, defaultPrevented ignored, submit before ds-change).
- Not repeated: my run-1 and run-2 hand probes (clear button, Escape, hit area, spin buttons, focused disabled border) beyond what the battery re-asserts, since nothing they touch changed in 5862e96. Contrast: no token changed; run-1 numbers stand, not recomputed.

### 3 Visual matrix, zoom and reflow — pass, input-qa-12 resolved

`node apps/storybook/scripts/verify-visual.mjs input`: 9/9 clear, 0 px horizontal overflow, no running animation under reduced motion (the reduced-motion capture is byte-identical to the default one). I looked at all nine PNGs.

- Overview, light and dark, desktop: three groups sm, md, lg, four columns by three rows, eleven cells each, every cell captioned. Empty cells say **Placeholder**, filled ones ana@company.com: disabled against disabled - has value is now two different strings, and default, hover, focus and error each differ from their has-value twin by text, not only by the grey and the clear x. Disabled in dark, dimmed Placeholder against a dimmed address, are told apart by the words.
- Tablet (834): two columns, empty beside has value, no clipping. Mobile (390): one column, 33 stacked, no clipping or overlap, clear x at the inset; the full-page capture is downscaled in the viewer, I judged it from that and the tablet image. The focus ring (3 px with its gap) is not clipped in any cell, either mode; error red, disabled muted fill with dimmed text, read-only light fill: all as the tokens.
- `visual-playground-320.png`: label and control fit, no horizontal scroll. `visual-playground-zoom200.png`: scaled together, nothing clipped.
- Still true: hover with a value against default with a value is hard to tell apart in dark (input-qa-3, designer's call). No other visual finding.
- Not tested: text spacing (SC 1.4.12), 400 % zoom, forced-colors.

## Anti-"AI look" (01 §4)

0 hits, from the rendered Overview in both modes: no gradients, glass, glow or decorative shadow; the `control` radius; the house double focus ring; hover is a token border change with no transform.

## Layers not run

- **Screen reader (VoiceOver, Guidepup): not run (held for the designer).** `verify-sr.mjs` not started, `npx @guidepup/setup` not touched, and no scenario file exists for Input (input-qa-7).
- **Live site smoke: not run (commit not deployed).** 5862e96 is local; `origin/main` is `99cebcd` and the deployed Storybook has no Input.
- Firefox, WebKit and NVDA: not run (platform). The `-moz-appearance` spin-button fix (input-qa-5) and the Enter behaviour were measured in Chromium only.

## Manual — left for the designer

- **screen-reader**: Safari + VoiceOver and Chrome + VoiceOver on Playground, Filled (Tab to Clear and activate it), In A Field in error, and a focused Disabled input. Held layer.
- **visual-matrix**: Overview x light / dark x desktop / tablet / mobile are in `artifacts/`, all 33 cells, now with a legible empty/filled difference. Accept with input-qa-3 (hover contrast in dark) and input-qa-6 (transition) in mind.

## Not checked

The 33 Figma variant ids against component set 294:1822 and whether a Figma read happened at the new `readAt`; Code Connect Tier 2; the React wrapper at runtime; Firefox and Safari; IME composition on Enter (the code skips it); autofill and a real mobile keyboard; text spacing; 400 % zoom; `forced-colors`; contrast recomputation (tokens unchanged); the Button, Select and Field batteries; the Storybook package's own `test` script as a single command (port 6007 left to the Select run); `keyup`/`keypress` variants beyond scenario 07.

---


## Second run — component-qa, 2026-10-27, trigger change, commit d17958b

Kept as recorded. Its open findings -8 to -13 are **resolved** in the third run above; the text below is unchanged.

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

## First run — component-qa, 2026-10-27T22:01Z, trigger build, commit 999d30b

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
