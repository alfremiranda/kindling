---
component: input
specVersion: 0.3.0
run: "2026-12-23T21:10:00Z"
trigger: change
verdict: pass-with-improvements
automated:
  tests: 163/163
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
  - artifacts/browser-battery-input-run5.txt
  - artifacts/story-runtime-run5.txt
  - artifacts/constraints-run5.txt
  - artifacts/minlength-and-invalid-events-run5.txt
  - artifacts/ax-tree-all-stories-run5.json
  - artifacts/visual-counter-input-over-light-run5.png
  - artifacts/visual-counter-input-over-dark-run5.png
  - artifacts/visual-standalone-over-light-run5.png
  - artifacts/visual-standalone-over-dark-run5.png
  - artifacts/visual-constraints-in-field-run5.png
  - artifacts/browser-battery-input-run6.txt
  - artifacts/story-runtime-run6.txt
  - artifacts/minlength-live-run6.txt
  - artifacts/constraints-run6.txt
  - artifacts/ax-tree-all-stories-run6.json
  - artifacts/visual-minlength-in-field-run6.png
  - artifacts/browser-battery-input-run7.txt
  - artifacts/story-runtime-run7.txt
  - artifacts/focus-and-maxlength-run7.txt
  - artifacts/focus-paths-run7.txt
  - artifacts/focus-click-paths-run7.txt
  - artifacts/ax-tree-all-stories-run7.json
  - artifacts/browser-battery-input-run8.txt
  - artifacts/story-runtime-run8.txt
  - artifacts/press-on-box-vs-native-run8.txt
  - artifacts/ax-tree-all-stories-run8.json
  - artifacts/visual-press-padding-focus-light-run8.png
  - artifacts/visual-press-padding-focus-dark-run8.png
  - artifacts/visual-press-padding-focus-forced-colors-run8.png
  - artifacts/visual-press-padding-focus-forced-colors-dark-run8.png
  - artifacts/visual-caret-end-not-scrolled-run8.png
  - artifacts/visual-caret-end-scrolled-fresh-run8.png
  - artifacts/browser-battery-input-run9.txt
  - artifacts/story-runtime-run9.txt
  - artifacts/gestures-vs-native-run9.txt
  - artifacts/drag-listeners-run9.txt
  - artifacts/extra-run9.txt
  - artifacts/text-zoom-and-scale-run9.txt
  - artifacts/measure-text-zoom-run9.txt
  - artifacts/ax-tree-all-stories-run9.json
  - artifacts/visual-wide-drag-ds-run9.png
  - artifacts/visual-wide-drag-native-run9.png
  - artifacts/qa-scripts/run9-gestures.mjs
  - artifacts/qa-scripts/run9-leaks.mjs
  - artifacts/qa-scripts/run9-extra.mjs
  - artifacts/qa-scripts/run9-textzoom.mjs
  - artifacts/qa-scripts/run9-measure.mjs
  - artifacts/qa-scripts/run9-sweep.mjs
  - artifacts/browser-battery-input-run10.txt
  - artifacts/hover-fill-computed-run10.json
  - artifacts/visual-hover-fill-light-run10.png
  - artifacts/visual-hover-fill-dark-run10.png
  - artifacts/visual-overview-light-desktop-run10.png
  - artifacts/visual-overview-light-tablet-run10.png
  - artifacts/visual-overview-light-mobile-run10.png
  - artifacts/visual-overview-dark-desktop-run10.png
  - artifacts/visual-overview-dark-tablet-run10.png
  - artifacts/visual-overview-dark-mobile-run10.png
  - artifacts/visual-overview-reduced-motion-run10.png
  - artifacts/visual-playground-zoom200-run10.png
  - artifacts/visual-playground-320-run10.png
  - artifacts/ax-tree-all-stories-run10.json
  - artifacts/browser-battery-input-run10.txt
  - artifacts/story-runtime-run10.txt
  - artifacts/qa-scripts/run10-sweep.mjs
  - artifacts/browser-battery-input-run11.txt
  - artifacts/story-runtime-run11.txt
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
    status: resolved
    category: a11y
    source: "08 §5 screen reader · 12 C29"
    observed: "RESOLVED 2026-12-28: input.sr.json exists and passes in Safari and Chrome. Earlier text: Open, unchanged in run 4 (VoiceOver parked by the designer until after launch, ruling A4). There is no input.sr.json, so verify-sr.mjs has nothing to run for Input once the live VoiceOver layer is released. The accessibility tree through Chromium is clean (28 of 28 story x theme combinations, below) but what VoiceOver says is unrecorded."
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
  - id: input-qa-17
    type: bug
    severity: major
    category: ac
    source: "input-int-21 · props[minlength] · WCAG 3.3.1 Error Identification"
    where: { story: Playground, mode: light, device: desktop, file: "packages/core/src/input/ds-input.ts" }
    observed: "minlength is inert in real use. In Chromium 153, with minlength=3, typing 'ab' with real keys into a native input gives validity.tooShort = true; typing 'ab' into a ds-input gives tooShort = false, checkValidity() = true, and the inner native input's own validity.tooShort is false too (artifacts/minlength-and-invalid-events-run5.txt). The native input only reports tooShort for a value last changed by the user; ds-input then writes the same text back through the .value binding in render() (Lit sees this.value change from 'a' to 'ab' and assigns input.value), which makes the value an API value and clears the flag. A value set by an attribute reports no tooShort, as native does. So the form submits 'ab' and a ds-field shows no error, although the constraint attribute is on the native input (minlength=\"3\"). input-int-21 and input.mdx say the validity reports tooShort; the battery and the unit suite pass because they do not look at it (input-qa-18). pattern (patternMismatch), min, max and step (rangeUnderflow, rangeOverflow, stepMismatch) and maxlength (tooLong) all work with real keys; see artifacts/constraints-run5.txt. Run 6, uncommitted tree on 6ed6d2e: RESOLVED. Chromium 153, real keys (artifacts/minlength-live-run6.txt): typing 'ab' into minlength 3 gives tooShort true, checkValidity() false, message 'Please lengthen this text to 3 characters or more (you are currently using 2 characters).' on ds-input and on ds-textarea, the same as a native input and a native textarea, and the inner control's own validity.tooShort is true too; a real click on the submit button does not submit (count 0) and fires invalid on ds-input and ds-textarea; typing 'c' makes it valid and the form submits (count 1); Backspace back to 'ab' is tooShort again; emptying the field is valid; a value set by attribute or from code ('ab', 'a') is valid, as native. Inside ds-field, after a failed submit: the field shows the native message once, focus goes to the first invalid control, textbox 'Code' and textbox 'Notes' are the only named controls besides Clear, each invalid with the message as its description, no second node, no host aria-*; fix to 'abc' and the error clears and the form submits (artifacts/visual-minlength-in-field-run6.png). Nothing is exposed as invalid before the submit. The Playground reaches it too (?args=minlength:3, typed ab: tooShort true)."
    expected: "input-int-21: a value shorter than minlength is reported as tooShort by the form validity and blocks the submit, as on a native input; an empty value and a value set from code or an attribute stay valid (native)."
    repro: "Open atoms-input--playground, set minlength=3 on the ds-input (or run the repro in artifacts/minlength-and-invalid-events-run5.txt), focus it, type ab with real keys; read el.validity.tooShort and el.checkValidity(), then submit its form."
    fix: "Resolved: the builder bound the inner value with live(). Original suggestion, for the record: keep the user-edit flag alive: bind the inner value with Lit's live() directive (or skip the write when input.value already equals this.value), so typing does not re-assign the native value. Or compute tooShort in ds-input like tooLong, from this.value.length < minlength for a non-empty value the user has edited. Then assert tooShort with real keys in the battery."
    ac: [input-int-21]
  - id: input-qa-18
    type: improvement
    category: ac
    source: "08 Q13 · 12 C14"
    where: { file: "apps/storybook/scripts/verify-input-browser.mjs" }
    observed: "The new battery check 'the native constraints reach the input and its validity: min, max, step, minlength, pattern; inputmode is passed' computes tooShort ('tooShort: p0.tooShort || p0.patternMismatch') but the final assertion (nat.under && nat.over && nat.stepBad && nat.stepOk && nat.mismatch && nat.mode === 'numeric') never reads it, and it fills the field by setting input.value and dispatching an input event, which is not a user edit and so can never give tooShort. The unit test 'a native tooShort result is passed on to the form' (input.test.ts:1004) stubs the flag. Neither could notice input-qa-17. The maxlength check, in contrast, uses real keys and is sound. Run 6: RESOLVED. The battery has two new checks that type 'ab' with page.keyboard into a minlength=3 ds-input inside a form, assert validity.tooShort, a failed checkValidity and a blocked real submit, then type 'c' and assert the submit goes through (battery 54/54, log artifacts/browser-battery-input-run6.txt). I proved the checks can fail by running the same battery against the pre-fix build (my scratch build of the fifth run, served on a port of my own): 51/54, and the three that fail are exactly 'typing ab into minlength 3 is tooShort and blocks the submit' ({tooShort:false, valid:true}), 'one more character makes it valid and the form submits' and 'maxlength empty and -1 are no limit'. One residue, cosmetic: the older constraints check still computes 'tooShort: p0.tooShort || p0.patternMismatch' and never reads it (it prints tooShort:false in its detail), which is harmless now that the real-keys check exists."
    expected: "A check that fails when minlength does not produce tooShort for typed text (08 Q13: a failing check is a finding, never loosened)."
    fix: "Resolved. Optional: drop the unused tooShort term from the pattern line of the older check."
    ac: [input-int-21]
  - id: input-qa-19
    type: improvement
    category: ux
    source: "judgement · native parity (maxlength attribute parsing) · ds-input.ts maxlength property"
    where: { file: "packages/core/src/input/ds-input.ts" }
    observed: "Edge values of the maxlength attribute differ from a native input (artifacts/constraints-run5.txt, 1.odd...). maxlength=\"\" is read as 0 by the Number converter, so the text 'hello' is tooLong and the input is invalid; a native input ignores an empty or invalid maxlength and has no limit (HTMLInputElement.maxLength -1). maxlength=\"-1\" makes even an empty value count as too long (0 > -1); a native input treats a negative value as no limit. maxlength=\"abc\" is null (no limit, as native) and \"3.7\" works. Reach: a template that writes maxlength=${x} with an empty x, or a React prop of '' , turns every value invalid. Run 6: RESOLVED for what was reported (artifacts/constraints-run6.txt, artifacts/minlength-live-run6.txt). ds-input and ds-textarea, value 'hello': maxlength=\"\" and \"abc\" read as null and are valid, \"-1\" is -1 and valid (no limit), \"0\" is a real limit (tooLong true, native maxLength 0), \"5\" fine; as properties, -1, NaN, null and '' are no limit and 0 and 3 are tooLong; in a ds-field with counter, '', '-1' and 'abc' show the bare count '5' and no error, '0' shows '5 / 0' and 'Shorten by 5 characters', '8' shows '5 / 8'. One narrower difference is new, see input-qa-22."
    expected: "An empty, negative or non-numeric maxlength means no limit, as on a native input."
    fix: "Resolved. See input-qa-22 for the non-integer edge the new rule leaves."
  - id: input-qa-20
    type: improvement
    category: ac
    source: "input.ac.md input-int-20, -21, -22 (stories: Playground) · input-log-9 decision 3"
    where: { story: Playground }
    observed: "The three new criteria name the Playground story, but input.stories.ts is unchanged: its controls list none of maxlength, minlength, pattern, inputmode, min, max or step, so a reader cannot try them in the story the criteria point to. The only place the props show is Field > With Counter (the nickname field), which covers maxlength only. The builder recorded this as a decision (input-log-9, unreviewed). Run 6: RESOLVED. input.stories.ts now lists maxlength, minlength, pattern, inputmode, min, max and step in the Playground argTypes and passes them through its render. Checked in the built story by URL args (artifacts/constraints-run6.txt): ?args=minlength:3 puts minlength=3 on the inner input and typing ab is tooShort; maxlength:4 with inputmode:numeric sets the property and the inner inputmode, typing abcdef is tooLong; pattern:abc then typing xy is patternMismatch; type:number with min:1, max:10, step:2 puts the three on the inner input and typing 11 is invalid. (Storybook's URL args cannot carry brackets, so a pattern like [a-z]+ has to be typed in the Controls panel; that is Storybook, not the component.)"
    expected: "Each criterion's stories entry shows the behaviour, or the criterion names the story that does (07 template: stories[] link a criterion to where it can be seen)."
    fix: "Resolved."
    ac: [input-int-20, input-int-21, input-int-22]
  - id: input-qa-21
    type: improvement
    severity: minor
    category: ux
    source: "judgement · native parity (focus selection) · ds-input delegatesFocus"
    where: { story: In A Field, file: "packages/core/src/input/ds-input.ts" }
    observed: "Focus that does not come from Tab selects all the text in ds-input, where a native input does not. Chromium 153 (artifacts/constraints-run6.txt): type 'ab', blur, then script focus(): native selection [2, 2], ds-input [0, 2]. A click on the label: native input [0, 0], ds-field label over a ds-input holding 'hello' [0, 5]. The same on the fifth run's build, so this is not caused by the live() change; it only showed up because my probe refocused a field and typed (the first character then replaced the text). Reach: clicking a ds-field label, or a consumer calling focus(), puts the whole value under the selection, so the next keystroke replaces it; a native label click puts the caret at the start. Run 7: RESOLVED for focus() and a label click (ruling: match native, Cowork 2026-11-04). ds-input.ts overrides focus() to call the native input's focus(options). Chromium 153, artifacts/focus-and-maxlength-run7.txt, focus-paths-run7.txt and the battery log: type 'ab', blur, host.focus(): caret [2,2] (native [2,2]); ds-field label click after caret 2: [2,2] and the inner input holds focus (native label click [2,2]); a selection [1,3] survives blur plus host.focus() as natively; Tab in still selects all [0,5], as native; focus({preventScroll:true}) does not scroll (scrollY 0), plain focus() scrolls, as native; focus({focusVisible:true}) does not throw; focus() twice fires focus and focusin once; a disabled ds-input is still focusable and typing changes nothing (R8); read-only is focusable and unchanged; a failed submit in a required ds-field puts focus on the inner input; clear returns focus to the input (click and keys) and typing continues. The battery check was proved able to fail without the fix, see the run 7 section. A related path the override does not cover is new: input-qa-23."
    expected: "Focus by label click or focus() behaves as on a native input (08 §5 keyboard; native parity as in input-qa-2, -8, -9)."
    fix: "Probably the way focus is delegated (host focus() into the shadow input selects all in Chromium). If it is the platform, record it in input.mdx; otherwise forward focus() to the inner input with preventScroll and restore the selection. Not for the launch path unless the designer wants label-click parity. Run 7: resolved, see observed."
  - id: input-qa-22
    type: improvement
    severity: minor
    category: ux
    source: "judgement · native parity (maxlength parsing) · ds-input.ts lengthAttribute and limit"
    where: { file: "packages/core/src/input/ds-input.ts" }
    observed: "The new rule (a whole number >= 0) is stricter than a native input's, which parses the leading digits of a non-negative integer. Chromium 153, native input against ds-input (artifacts/constraints-run6.txt): maxlength=\"3.7\" native maxLength 3 (typing 12 characters keeps 3), ds-input limit none (the property is 3.7, not an integer, so tooLong never fires; in the fifth run's code 5 > 3.7 was tooLong); maxlength=\"5abc\" native 5, ds-input null (no limit); maxlength=\"1e1\" native 1, ds-input 10 (Number parsing). A template writing a decimal or a unit suffix gets no limit and no counter denominator. This is the edge of the edge; empty, negative and NaN, which input-qa-19 reported, are right. Run 7: RESOLVED for what was reported (ruling: match native). The converter reads leading whitespace, an optional plus sign and the leading digits. Chromium 153, 31 attribute values compared with a native input's maxLength and minLength (artifacts/focus-and-maxlength-run7.txt, B rows): '', ' ', ' 7', tab-newline-space 7, '+3', '+ 3' (none), '-1' (none), '+0', 'abc' (none), '5abc' = 5, '3.7' = 3, '.5' (none), '1e1' = 1, '0', '00', '007' = 7, '1_000' = 1, '1,000' = 1, Arabic and fullwidth digits (none), 'Infinity' (none), '0x10' = 0, '3 4' = 3, 2147483647: all MATCH the native value, and minlength also matches on the inner native input. Typing ten characters: '5abc', '3.7', '1e1', ' 7', '+3' and '0' give limits 5, 3, 1, 7, 3, 0 and tooLong true; '-1', 'abc' and '' give no limit and valid (native truncates where ds keeps the text, by design, input-int-20). In a ds-field with counter: '5abc' shows '5 / 5', '3.7' shows '5 / 3', '1e1' shows '5 / 1', '-1' and 'abc' show the bare '5', '0' shows '5 / 0'. A code-set 3.7 is cut to 3 (tooLong at 4 characters). Three residual differences at the edge of the edge are in input-qa-24."
    expected: "A limit the way the platform parses it: the leading digits, or nothing."
    fix: "Parse with the HTML rules (parseInt of the leading digits, reject a leading minus or no digits) in the converter instead of Number(); or say in the prop's doc that only a whole number is a limit. Either way keep maxlength=\"0\" a real limit. Run 7: resolved, see observed; residue in input-qa-24."
  - id: input-qa-23
    type: improvement
    category: ux
    source: "judgement · native parity (click placement) · same root cause as input-qa-21 · ds-input.ts handleRootClick, delegatesFocus"
    where: { story: In A Field, file: "packages/core/src/input/ds-input.ts" }
    observed: "A click on the box outside the native input's own rectangle (the left padding, the top and bottom edge, which is also where the F28 touch extender sits) selects all the text. Chromium 153, ds-input holding 'hello', fresh page per click (artifacts/focus-click-paths-run7.txt): click 1 px and 6 px inside the box's left edge, and 1 px inside its top and bottom edge, each give selection [0,5] and focus on the inner input; the same click on a native input with a 17 px left padding gives [0,0]. Clicks inside the native rectangle are right (start [0,0], end [5,5]). The result is identical with the focus() override removed, so this path was not changed by input-log-13: the click lands on the shadow host's root div, Chromium delegates focus and selects all, and handleRootClick then calls control.focus() on an input that already has focus. Reach: a person clicking just left of the text, or just above or below it, puts the whole value under the selection and the next keystroke replaces it; the label click path (input-qa-21) is fixed, this one is not. Run 8, 7b37fae: RESOLVED as ruled (Cowork 2026-11-09: caret at the end, never select-all). Chromium 153 with real mouse, touch and pen events (artifacts/press-on-box-vs-native-run8.txt): a press on the left padding (2, 8 px), the right padding, the top and bottom edge, the corners, the leading icon and the gap beside it, and the F28 extender at 800 px (sm, md; 44 px tall) focus the inner input with the caret at the end ([11,11] for 'hello world') and no text selected; typing then appends. Email and number, where setSelectionRange throws, also end up with the caret at the end (typing '1' gives ana@company.com1 and 123451) and date, time, datetime-local, month and week behave as a native one (first segment). The clear button is untouched (clears, ds-clear, ds-input, ds-change, focus returns to the input). Disabled stays focusable with the caret at the end and typing changes nothing (R8); read-only likewise; empty value gives [0,0] and typing works. Inside a ds-field the label click keeps the caret ([2,2], unchanged) and the form Enter submit is unchanged (ds-change, then submit with the button as submitter). Focus ring: the 3 px ring and focus border appear after a press in light, dark and forced colours (the ring is not cut). Hit areas hold at 200 % and 400 % browser zoom (640 and 320 px wide, extender present) and at 200 % and 400 % text zoom. The new battery check passes (57/57) and fails without the handler: with the handler switched off in the loaded page the same press gives [0,19], not [5,5]. Three differences from native remain, see input-qa-26, -27 and -28; the left-padding press ends at the end where a native input's goes to the start, which is the ruling."
    expected: "A click in the box behaves as a click in a native input's own padding: the caret goes to the nearest position and the text is not selected (native parity as in input-qa-21, ruling 'match native'). Ruling 2026-11-09 (Cowork): fix for launch, the caret goes to the end, never select-all."
    repro: "Storybook › Atoms/Input › Filled, click 4 px inside the left border of the box (or the very top edge); every character of the value is highlighted. Native input in the same page: caret at the start."
    fix: "Handle mousedown on .root (target not the input or the clear button): preventDefault, focus the native input and put the caret where the pointer is (or at the end for the extender), or give the native input the box's padding so its own rectangle covers the box. Designer's call whether this is wanted for launch. Run 8: resolved, see observed."
  - id: input-qa-24
    type: improvement
    category: ux
    source: "judgement · native parity (maxlength and minlength edge values) · ds-input.ts lengthAttribute and limit"
    where: { file: "packages/core/src/input/ds-input.ts" }
    observed: "Three residual differences from a native input after input-qa-22, all at the extreme edge (artifacts/focus-and-maxlength-run7.txt, B rows and B4). (1) A value above the 32-bit limit: maxlength and minlength '2147483648', '4294967295', '4294967296', '99999999999' and '9999999999999999999999' are no limit on a native input (maxLength -1) and a limit on ds-input (the property reads 2147483648 ... 1e+22); in a ds-field counter that is 'n / 99999999999' where a native input has no limit; the validity is unaffected (no text can be that long). minlength '9999999999999999999999' is written to the inner input as '1e+22', which the browser reads as 1. (2) '-0': native reads 0 (a limit of zero), ds-input reads no limit. (3) A string set as a property from code (el.maxlength = '2', value 'abcd'): native maxLength coerces to 2, ds-input ignores it (typeof number only; tooLong false). Setting NaN or Infinity gives a native limit of 0 and no limit here; native throws IndexSizeError for a negative number, ds-input does not throw."
    expected: "The browser's own reading of a non-negative integer (input-qa-22 ruling), where it matters: at least the 32-bit cut-off, so the counter does not show an impossible limit."
    fix: "In lengthAttribute, treat a parsed value above 2147483647 as null; optionally accept '-0'. Coercing a numeric string in the property is optional. None of these is reachable by typing; fine to accept as an edge and say so in input.mdx."
  - id: input-qa-25
    type: improvement
    category: ux
    source: "judgement · native parity (focus before first render) · ds-input.ts focus()"
    where: { file: "packages/core/src/input/ds-input.ts" }
    observed: "focus() called in the same task as the element is connected, before its first render, does nothing: Chromium 153, document.createElement('ds-input'), append, focus(): document.activeElement is not the element, and it is still not focused after updateComplete (a native input created the same way is focused at once). The override falls back to super.focus() when the native input does not exist yet, and there is nothing to delegate to. Identical before the override (artifacts/focus-paths-run7.txt, last two lines), so this is not a regression; the autofocus attribute works (the input is focused after render). Reach: a consumer that calls focus() from a layout effect or straight after appending."
    expected: "focus() right after insertion focuses the input, as a native input does, or the limit is documented."
    fix: "When the native input is missing, wait for the first update and then focus it (void this.updateComplete.then(() => this.control?.focus(options))), or note in input.mdx that focus() needs the first render."
  - id: input-qa-26
    type: improvement
    severity: minor
    category: ux
    source: "judgement · native parity (caret scrolled into view) · input-qa-23 ruling · ds-input.ts handleRootMouseDown"
    where: { story: Playground, mode: light, device: desktop, file: "packages/core/src/input/ds-input.ts" }
    observed: "With a value wider than the box, a press on the padding moves the caret to the end but does not scroll the text to show it. Chromium 153, real keys and mouse (artifacts/press-on-box-vs-native-run8.txt, p9 and p10): focus the input, press Home, Tab away, then press the left padding: selectionStart 115 (the end), scrollLeft 0 (scrollWidth 897, clientWidth 242), so the box shows the start of the text with the focus ring and no caret; typing then scrolls (scrollLeft 675 after 'ZZ'). The same press on a never-focused input does scroll (655), because the browser reveals the caret when it focuses it; it is the setSelectionRange(end, end) on an input that has a caret already that Chromium does not scroll to. Screenshot artifacts/visual-caret-end-not-scrolled-run8.png against artifacts/visual-caret-end-scrolled-fresh-run8.png."
    expected: "The caret placed at the end is visible (a native input scrolls to the caret it places); ruling 2026-11-09: 'places the caret at the end'. No AC covers where a press on the box puts the caret (input-int-* has none); it is typed improvement for that reason, though it is a defect against the ruling. Suggested AC: input-int-23, a press on the box outside the input focuses it with the caret at the end, visible."
    repro: "Storybook > Atoms/Input > Playground, value longer than the box; click in the text, press Home, Tab out, click the left edge of the box."
    fix: "After setSelectionRange(end, end) set input.scrollLeft = input.scrollWidth (a text field only; the catch branch stays). Add the case to the battery: long value, Home, blur, press padding, assert scrollLeft + clientWidth >= scrollWidth. Run 9, 9042149: RESOLVED. A single press on the left padding of a 126-character value focused in a 242 px input ends at [126,126] with scrollLeft 744 (the end); the battery has the check (59/59). Its side effect on a double-click and a drag is input-qa-30."
  - id: input-qa-27
    type: improvement
    severity: minor
    category: ux
    source: "judgement · native parity (selection gestures that start in the padding) · ds-input.ts handleRootMouseDown preventDefault"
    where: { story: Filled, file: "packages/core/src/input/ds-input.ts" }
    observed: "Because the mousedown is cancelled, every gesture that starts on the box outside the input collapses to a caret at the end (artifacts/press-on-box-vs-native-run8.txt, p2 and p3, native input beside it in the same page). Double-click on the left padding: native selects the first word [0,5], ds-input [19,19]; triple-click: native [0,19], ds-input [19,19]; press in the left padding and drag across the text: native [0,10] and [0,19], ds-input [19,19], no selection; the same from the top edge; shift+click on the padding with a caret at 3: native [0,3] (left) and [3,19] (right), ds-input [19,19]. Before the change (handler switched off in the loaded page) none of these was native either (double-click and drag gave select-all [0,19], triple-click [0,0]) except shift+click, which gave [0,3] and is now a regression. A drag that starts inside the text and ends in the padding works as native, and so do double and triple clicks inside the text."
    expected: "A press-and-drag, a double or triple click and a shift+click that start in the padding select as they do in a native input, or the AC says the padding only places the caret (the ruling named the single click)."
    fix: "Run 9, 9042149: RESOLVED for a value that fits the box, on text, search, tel, url and password for single, triple-click and drag (artifacts/gestures-vs-native-run9.txt, a native input with the same font and inset beside it: double-click left and right padding SAME for 14 of 20 values, triple-click SAME, drag from the left and right padding to 11 positions SAME, a drag that ends in the padding SAME); shift+click is left to the browser, which is not the native answer on the left padding (input-qa-31). Residue: input-qa-29 (touch), -30 (a wide value), -31, -32 (email, number, RTL), -33 (word boundaries), -34 (password), -35 (drag details). Original suggestion: Leave as is if the single click is all that is wanted. To keep the rest: only cancel the mousedown when event.detail is 1 and shift is not held, and for a drag track pointermove until pointerup and call setSelectionRange(end, index nearest the pointer) on the input, or hand the drag to the browser after focusing. Designer's call; none of this is a regression against the select-all it replaced except shift+click."
  - id: input-qa-28
    type: improvement
    severity: minor
    category: ux
    source: "judgement · native parity (non-primary press) · ds-input.ts handleRootMouseDown (event.button !== 0 returns)"
    where: { file: "packages/core/src/input/ds-input.ts" }
    observed: "A middle-button press on the box's left padding still selects all the text (Chromium 153: [0,19] and the selection is visible), the delegated-focus behaviour the ruling removes for the primary button; a native input's gives [0,0] and no selection. The right button gives [0,0] on ds-input and the word under the pointer on the native one (macOS), which is harmless. Reach: middle-click on the box edge of a filled input (autoscroll on Windows, paste of the primary selection on Linux)."
    expected: "No press on the box selects all the text (ruling 2026-11-09: never select-all)."
    fix: "Handle button 1 as well (focus the input, caret at the end) or accept it; the unit test 'another mouse button is left alone' would need to change for button 1."
  - id: input-qa-29
    type: bug
    severity: minor
    category: ux
    source: "input-int-23 (a drag selects from the press to the pointer) · input-log-18 decision 2 (listeners live only while the button is down) · ds-input.ts dragFrom"
    where: { story: Playground, file: "packages/core/src/input/ds-input.ts" }
    observed: "After a touch tap on the box's padding the three document listeners (pointermove, pointerup, pointercancel) stay on the document, and a later touch gesture elsewhere changes the input's selection. Chromium 153 with touch (artifacts/drag-listeners-run9.txt, 5a, 5b, 5d): a tap on the left padding adds three listeners and removes none (a touch tap's mousedown arrives after its pointerup, so nothing is left to remove them); the next touch swipe on a blank part of the page, which never touched the input, moves the selection from [19,19] to [0,19]; on a page that scrolls, a vertical pan with 3 px of sideways drift selects [0,18] and then [0,19] on the first moves before the page starts to scroll (selection after each move: [0,18],[0,19],[0,19],...). The listeners go at the next pointerup, pointercancel or mouse move. A mouse and a pen are clean: press, drag, release and ten cycles in a row leave 0 listeners; a release outside the page (x = -60) and a lost release (next move with no button) clean up; a second press while a drag is live replaces the set (3, not 6); two inputs pressed without a release between are both removed by one release; right and middle button and shift add none; removing or re-attaching the input mid-drag throws nothing and leaves 0."
    expected: "input-log-18 decision 2: the listeners live only while the button is down. A tap is not a drag; the page's selection must not change when the user touches somewhere else."
    repro: "Chromium device emulation, a filled Playground input: tap its left padding, then swipe or scroll the page with a finger somewhere else; the input's text becomes selected."
    fix: "Start the drag only when the press began as a mouse or pen pointerdown (remember the last pointerdown pointerType in a capture listener on .root and skip dragFrom for touch), or check inside move that a pointerdown has been seen since dragFrom started. Add a touch tap then swipe case to the battery."
    ac: [input-int-23]
  - id: input-qa-30
    type: bug
    severity: minor
    category: ux
    source: "input-int-23 · input-qa-26 side effect · ds-input.ts handleRootMouseDown (scrollLeft = scrollWidth before dragFrom) and indexAt (adds scrollLeft)"
    where: { story: Playground, file: "packages/core/src/input/ds-input.ts" }
    observed: "With a value wider than the box, the gestures that start on the padding are measured in two different scroll positions. The first press moves the text to the end (the input-qa-26 fix); the anchor of a drag is the index computed before that jump, the pointer's index after it. Chromium 153, 126-character value in a 242 px input, native input of the same box beside it (artifacts/gestures-vs-native-run9.txt, section 5; artifacts/visual-wide-drag-ds-run9.png against visual-wide-drag-native-run9.png): drag from the left padding 100 px to the right: ds-input [0,105], native [0,10] (the ds screenshot shows the start of the text gone and a highlight on the last words); drag from the right padding 100 px to the left: ds [36,117], native [36,42]; a drag past the right edge: ds [0,126] at once with scrollLeft 744, native [0,54] with the text scrolling along (scrollLeft 206); a double-click on the left padding: ds [92,95] (the second click sees the already scrolled text and takes the word at the left edge of the view), native [0,3]; the right padding: ds [121,126], native [35,39]. A triple-click and a single press are right. A value that fits the box is not affected."
    expected: "input-int-23: a drag selects from the press to the pointer and a double-click selects the word, as a native input does."
    repro: "Storybook › Atoms/Input › Playground, a value of about 120 characters; blur it, press the left padding and drag 100 px to the right."
    fix: "Do not scroll to the end at mousedown when a drag or a second click can follow: set scrollLeft on pointerup (or on click) if the selection is still collapsed; or compute the anchor and every pointer index with the scrollLeft the press started with, and keep the text where it is while dragging. A drag past the edge should scroll the text (set input.scrollLeft by the overshoot on pointermove)."
    ac: [input-int-23]
  - id: input-qa-31
    type: improvement
    severity: minor
    category: ux
    source: "input-int-23 (a shift+click extends the selection, as a native input does) · input.mdx 'Pressing the box'"
    where: { story: Filled, file: "packages/core/src/input/ds-input.ts" }
    observed: "A shift+click on the left padding extends the selection to the end of the text, where a native input extends it to the start. Chromium 153, 19-character value, caret at 3, shift held, click at 2, 8 and 14 px inside the box's left edge: ds-input [3,19] each time, native [0,3] (artifacts/gestures-vs-native-run9.txt, section 4; artifacts/drag-listeners-run9.txt, last block). From caret 10: ds [10,19]. The right padding is the same on both ([3,19]). I switched the handler off in the loaded page (a capture listener that stops the mousedown): the same [3,19], so this is the browser's own answer for a press that lands on the shadow host's root, which is what 'left to the browser' gives. (Run 8 recorded [0,3] with the handler off; the geometry I used this time gives [3,19] for all six cases, with and without the handler.)"
    expected: "input-int-23 and the docs: a shift+click extends the selection as in a native input; the left padding is the start of the text."
    fix: "Handle shift+click as well: preventDefault, focus, and extend from the selection's anchor (selectionStart when the direction is forward, selectionEnd when backward) to indexAt(clientX), with the direction set; or reword the AC and the docs to say shift+click is the browser's."
    ac: [input-int-23]
  - id: input-qa-32
    type: improvement
    severity: minor
    category: content
    source: "input-int-23 'as a native input does' · input.mdx 'Pressing the box' · input-log-18 open[] (the two fallbacks are only listed in the mini log)"
    where: { story: Types, file: "packages/core/src/input/ds-input.ts" }
    observed: "Two documented-only fallbacks, now measured (artifacts/gestures-vs-native-run9.txt sections 6 and 9; artifacts/drag-listeners-run9.txt, email and number block). (1) type=email and type=number: setSelectionRange throws, the catch leaves the gesture without a selection, and the mousedown was already cancelled, so nothing is selected: after a double-click, a triple-click or a drag from the left padding, typing a character gives 'ana@company.comX' on ds-input (the caret is at the end) against 'X@company.com', 'X' and 'Xcompany.com' on a native email input; for number, typing 9 after any of the three gives 123459 on ds-input and 9 on a native one. (2) Right-to-left (dir=rtl, Latin and Arabic text): indexAt returns the end, so a double-click on the right padding (the logical start) selects the last word, [12,15], where a native input selects the first, [0,5]; a drag from the right padding selects nothing ([15,15] against [4,15] and [0,15]); a single press on the right padding ends at the end, as ruled. Neither is in input.mdx or input.ac.md; both are in the mini log's open list only."
    expected: "The criterion says 'as a native input does'; either the behaviour or the docs say where it does not."
    fix: "Say it in input.mdx 'Pressing the box' (email and number: a press puts the caret at the end, there is no double-click, triple-click or drag selection; right-to-left: the end), and qualify input-int-23. Or build it: for email and number, switch the input to type=text for the call to setSelectionRange and back (check the value and the caret survive); for RTL, map x to an index with the direction reversed."
    ac: [input-int-23]
  - id: input-qa-33
    type: improvement
    severity: minor
    category: ux
    source: "input-int-23 (a double-click selects the word) · ds-input.ts wordAt"
    where: { story: Filled, file: "packages/core/src/input/ds-input.ts" }
    observed: "wordAt splits on a regular expression (letters, digits and underscore; white space; any other run), the browser on its word-break rules. Double-click on the left padding, first word, ds-input against a native input (artifacts/gestures-vs-native-run9.txt, section 2): '12.5 kg' [0,2] against [0,4]; 'don't stop' [0,3] against [0,5]; '3,000 items' [0,1] against [0,5]; a Chinese '你好世界' [0,4] against [0,2] (right padding [0,4] against [2,4]); a Thai 'สวัสดีชาวโลก' [0,2] against [0,6]; a Japanese 'こんにちは世界' [0,7] against [0,5]. The other 14 values (Latin words, accents, emoji, trailing and leading spaces, e-mail, dotted and hyphenated words, underscores, URLs) match. Intl.Segmenter with word granularity returned the native first word for all nine samples I tried (artifacts/extra-run9.txt)."
    expected: "A double-click selects what a native input's double-click selects."
    fix: "Replace the regular expression with new Intl.Segmenter(undefined, { granularity: 'word' }) and take the segment that contains the index (Chromium, Safari 17 and Firefox 125 have it); keep the regular expression as the fallback."
    ac: [input-int-23]
  - id: input-qa-34
    type: improvement
    severity: minor
    category: ux
    source: "input-int-23 · native parity (password fields) · ds-input.ts handleRootMouseDown"
    where: { story: Types, file: "packages/core/src/input/ds-input.ts" }
    observed: "A double-click on the padding of a type=password input selects a word of the secret ([0,6] on the left padding and [12,16] on the right for 'secret word here', 16 characters), where a native password input selects the whole value ([0,16]) on every double-click, so as not to show where the word breaks are in a masked value (artifacts/gestures-vs-native-run9.txt, section 6). The highlighted span in the masked field shows the position of a space or punctuation in the password to anyone looking at the screen. Triple-click and drag match."
    expected: "A password input's double-click selects all of the value, as a native one does (and the same as the browser's own double-click inside the text, which still does)."
    fix: "In handleRootMouseDown, for input.type === 'password' treat detail 2 like detail 3: setSelectionRange(0, end)."
    ac: [input-int-23]
  - id: input-qa-35
    type: improvement
    severity: minor
    category: ux
    source: "input-int-23 (a drag selects from the press to the pointer) · ds-input.ts dragFrom and indexAt"
    where: { story: Playground, file: "packages/core/src/input/ds-input.ts" }
    observed: "Three small differences in a drag that started on the padding, against a native input (artifacts/gestures-vs-native-run9.txt, section 3; artifacts/text-zoom-and-scale-run9.txt). (1) The pointer's y is ignored: leaving the box above, the native selection goes to the start ([0,0]) and leaving below to the end ([0,19]); ds-input keeps following x ([0,11] in both). (2) A drag that goes right to left ends backward in ds-input (selectionDirection 'backward') and forward in a native input, which changes what Shift+Arrow does next. (3) indexAt reads the input's rectangle in screen pixels and the padding and the font in CSS pixels, so under an ancestor with transform: scale(1.5) a drag to 30 % of the width selects [0,22] against the native [0,15], and under scale(0.75) [0,11] against [0,15]; the double-click and the triple-click are unaffected, and ordinary page and text zoom are not (the canvas measure equals the drawn width at root font sizes 100, 125, 200, 300 and 400 %: artifacts/measure-text-zoom-run9.txt). A drag of less than 3 px keeps the caret at the end, where a native press in the text would place it where pressed; that is the ruling."
    expected: "A drag follows the pointer as a native input's does, wherever the pointer goes."
    fix: "(1) Map y above the box to 0 and below to the end. (2) Set the direction to 'forward' for a drag that started on the padding or leave it as the browser would. (3) Divide the pointer offset by input.getBoundingClientRect().width / input.offsetWidth. All three optional."
    ac: [input-int-23]
  - id: input-qa-36
    type: bug
    severity: major
    category: rule
    status: resolved
    source: "AGENTS R23 (tests move with the change) · verify-input-browser.mjs:353 · input-trn-1"
    where: { file: "apps/storybook/scripts/verify-input-browser.mjs" }
    observed: "Hover fill change (input-log-23): the unit test input-trn-1 was updated to 'border-color, background-color', the real-browser battery was not. Line 353 still requires m.prop === 'border-color'. Run: 58/60; the two failures are 'motion . reduce' and 'motion . no-preference', payloads {dur:0s, prop:'border-color, background-color', anim:none, cdur:0s} and {dur:0.12s, prop:'border-color, background-color', anim:none, cdur:0s} (artifacts/browser-battery-input-run10.txt). The behaviour is right (0s under reduced motion, 120ms otherwise, nothing animates); the assertion is stale."
    expected: "A green battery after a change; the battery asserts the transitioned properties the component now declares."
    fix: "Change the check to accept 'border-color, background-color' (an exact match, not a loosened one). Do not drop the property assertion. Run 12: RESOLVED. verify-input-browser.mjs:353 now requires m.prop === 'border-color, background-color' (exact); battery 60/60, both motion checks pass (artifacts/browser-battery-input-run11.txt)."
  - id: input-qa-37
    type: improvement
    severity: minor
    category: visual
    status: accepted
    source: "judgement · input-qa-3 · hover fill token"
    where: { story: Overview, mode: light, device: desktop }
    observed: "Measured from computed styles (artifacts/hover-fill-computed-run10.json). Hover fill against the default fill: rgb(249,250,251) to rgb(240,242,243) in light, 1.07:1; rgb(30,31,34) to rgb(46,49,52) in dark, 1.26:1. The border still moves with it (light 109,114,121 or 66,69,74 filled to 14,15,17; dark to 249,250,251). In the Overview the hover cells read as plainly grey (light) or lighter (dark) than default, with and without a value (visual-hover-fill-*-run10.png). Read-only keeps its fill, which is the same colour as the hover fill in both modes (240,242,243 / 46,49,52), so hover and read-only differ by border colour only. No SC applies to a state change."
    expected: "A hover a user can perceive in both modes (ruling A1)."
    fix: "Run 12: accepted as a note (docs/rulings.md 2026-12-23, hover fill; read-only shares it by design). None needed: input-qa-3 is resolved by the fill. Mentioned so the designer sees that the hover fill and the read-only fill are one colour."
---

# Input — QA report

## This run — component-qa, 2026-12-23, trigger change, uncommitted tree on top of f5275b4, twelfth run

Re-verification after the builder updated `verify-input-browser.mjs:353`. Verdict: **pass-with-improvements**. input-qa-36 resolved, input-qa-37 accepted (note; error and read-only taking the hover fill is in docs/rulings.md 2026-12-23). Chromium from `/opt/pw-browsers`; no VoiceOver was started.

- **1 Static: pass.** `typecheck --force` 15/15, `build --force` 8/8, `bunx vitest run src/input` 163/163. `bun run test --force` reached the storybook task, which builds and runs every battery in one 10-minute-plus script; I ran its parts by hand instead (below) and did not wait for the whole pipeline. Figma readAt drift not checked (no Figma tools).
- **2 Behaviour: pass.** `verify-input-browser.mjs` 60/60 (both motion checks green with the exact `border-color, background-color`), `verify-story-runtime.mjs` 286 entries 0 failures, Select 60/60, Textarea 73/73, Field 61/61. Logs: `artifacts/browser-battery-input-run11.txt`, `story-runtime-run11.txt`. The full-tree sweep and axe were not re-run; nothing changed in the component since run 11 and run 10 stands.
- **3 Visual: pass** (run 11 hover captures and run 10 matrix stand; nothing rendered differently). **4 Screen reader: not run (no Mac, held for the designer). 5 Live site: not run (no chrome tools; change uncommitted).**
- Findings: input-qa-36 resolved, input-qa-37 accepted. Earlier open improvements unchanged.

## Eleventh run — component-qa, 2026-12-23, trigger change, uncommitted tree on top of f5275b4 (input-log-23), eleventh run

Eleventh run, scope: `input/background/hover` (aliases `color/background/subtle`) applied on `.root:hover` with `background-color` added to the transition; resolves input-qa-3. Verdict: **fail**, one finding (input-qa-36, the battery was not updated). Chromium from `/opt/pw-browsers` (PLAYWRIGHT_BROWSERS_PATH); no VoiceOver was started.

- **1 Static: pass.** `typecheck` 15/15, `build` 8/8, `test` forced: tokens, core (unit, including the updated input-trn-1 and input-int-1) green. `@kindling-ds/storybook#test` could not launch a browser until PLAYWRIGHT_BROWSERS_PATH was set (environment, not the change), so I ran its scripts by hand. Figma readAt drift not checked (no Figma tools run).
- **2 Behaviour: fail.** `verify-input-browser.mjs` 58/60, the two failures are input-qa-36. `verify-story-runtime.mjs` 286 entries, 0 failures. Hover, computed in Chromium on all 33 Overview cells in light and dark: default / has value gain the hover fill (light 249,250,251 to 240,242,243; dark 30,31,34 to 46,49,52), fill step 1.07:1 / 1.26:1, text on the hover fill 11.65:1 in both modes. **Error** keeps its red border under hover (light 169,19,31; dark 254,191,185) and takes the hover fill. **Disabled** keeps its fill and border under hover (light 226,229,232 / 173,177,184; dark 66,69,74 / 98,102,108), text 1.70 / 1.67 (exempt, inactive). **Read-only** keeps its fill and border (240,242,243 / 109,114,121; dark 46,49,52 / 173,177,184). Reduced motion: transition-duration 0s, animation none; no-preference 0.12s over `border-color, background-color`. The full-tree sweep and axe were not re-run (the change is a fill colour; run 10 stands).
- **3 Visual: pass.** I looked at `visual-hover-fill-light-run10.png` and `-dark-run10.png`: hover cells are visibly grey / lighter than default in both modes, the focus ring and error border unaffected, no clipping. The matrix and zoom captures of run 10 were not repeated.
- **4 Screen reader: not run (no Mac, held for the designer).** **5 Live site: not run (no chrome tools; change uncommitted).**
- Findings: input-qa-3 stays resolved (hover now also fills). New: input-qa-36 (major, stale battery assertion), input-qa-37 (minor note).

## Tenth run — component-qa, 2026-12-23, tree f5275b4 (input-log-21)

Tenth run, covering everything since 2026-11-09: input-log-21 (2026-11-26, v0.4.8), the host forwards `ariaDescribedByElements` and `ariaLabelledByElements` to the native input through the shared mixin. Independent of the builder; nothing in the component was edited. Headless Chromium 153 only; no Mac, no VoiceOver was started.

**Verdict: pass-with-improvements.** No new finding. Nothing regressed; the open improvements from earlier runs are unchanged (input-qa-7, -14, -15, -16, -24, -25, -28, -30 to -35 as recorded above and in the findings list).

| Layer | Result |
|---|---|
| 1 Static | pass for Input: typecheck 15/15 and build 8/8 forced; core unit tests 1448/1448 (input.test.ts 162/162, tooltip.test.ts covers the forwarding for ds-input); spec valid against component-spec.schema.json; 21 of 21 mini-log entries valid; figma.readAt 2026-11-09T18:15:28Z is older than the 2026-12-22 properties recording, so no drift. See the note on `bun run test` below. |
| 2 Accessibility tree and behaviour | pass: battery 60/60 (axe on 14 stories, both modes, inside it), story runtime 286 entries 0 failures, tree sweep 14 stories x 2 modes from the root: one focusable named node per control (Overview 33 inputs, 12 clear buttons, 45 focusable named), no ancestor repeating name or description, invalid exposed only in Error, In A Field and the 6 error cells of Overview. Tab path Filled: input, clear, out; Disabled: input, out |
| 3 Visual matrix, zoom and reflow | pass: I looked at the dark desktop and light mobile Overview, the 320 px and 200 % Playground. 33 cells captioned, focus rings uncut, error and disabled borders distinct, 0 px horizontal overflow at 1400, 820, 390, 320 and 200 %, 0 running animations under reduced motion |
| 4 Screen reader (VoiceOver, Guidepup) | not run (platform: linux; also no `input.sr.json`, input-qa-7) |
| 5 Live site smoke | not run (no chrome tools used; commit not confirmed deployed) |

### Note on `bun run test`

The forced turbo run passed core, react, theme, motion, docs-kit and studio, and test-storybook (33 suites, 262/262). Its Storybook step then exited 1 because the http-server on 6007 stopped answering partway into `verify-story-runtime.mjs` (ERR_CONNECTION_REFUSED for every later story, one 404 on foundations-overview docs first) and the figma package's test was cancelled with it (exit 130). That is the harness losing its server, not an Input result. I re-ran the two Input-relevant scripts against my own server (port 6107, stopped afterwards): both pass as above. The other components' batteries (button ... combobox, verify-sr-match) were not re-run here.

### Not checked

Firefox and Safari; the Figma 08 block itself (no Figma tools); input.ac.md against its schema (no validator wired for it); a mutation proof of the battery; VoiceOver; the live site.

## Manual: left for the designer

- **screen-reader**: parked (ruling A4); needs a Mac.
- **visual-matrix**: the run-10 PNGs in `artifacts/` are unchanged in look from the accepted matrix.

---

## Ninth run — component-qa, 2026-11-09 (kept as recorded)

Ninth run, a focused re-check after Cowork's ruling on input-qa-27 (the gestures from the padding: double-click, triple-click, drag; shift+click left to the browser) and the new criterion input-int-23. Independent of the builder; nothing in the component, stories, tests, specs, tokens, CI or kickoff was edited, nothing committed. macOS, headless Chromium 153 via Playwright against the existing `storybook-static` (index.json 13:24, newer than `ds-input.ts` 13:12; the served chunks contain `measureText` and `pointercancel`) on port 6111, which I served and stopped. I did not rebuild Storybook, did not run the root `bun run build` (it rebuilds Storybook) and did not run the root `bun run test`. No speech, no VoiceOver, no macOS setting touched.

**Verdict: pass-with-improvements.** input-qa-27 is **resolved** for what the ruling named, on a value that fits the box: double-click and triple-click on the left and right padding, and a drag from either padding, give the native input's selection (a native input with the same font and text inset beside it, 150 pairs, artifacts/gestures-vs-native-run9.txt), with no document listener left after pointerup, a release outside the page, a lost release, a second press, a right or middle press, or removal mid-drag. input-qa-26 is resolved. No blocker or major. Seven new minor findings, none a regression of the single-press ruling: input-qa-29 (a touch tap leaves the drag listeners on the document and the next swipe selects the input's text), -30 (on a wide value the press scrolls the text away under a double-click or a drag: [0,105] against [0,10]), -31 (shift+click on the left padding extends to the end, native to the start), -32 (email, number and RTL: no gesture selection, documented only in the mini log), -33 (word boundaries by regular expression: decimals, apostrophes, CJK, Thai), -34 (a password double-click selects a word, native selects all), -35 (a drag ignores y, ends backward, and is off under a scaled ancestor). input-qa-28 (middle button) is unchanged and was not re-measured. Open and unchanged: input-qa-7 (no `input.sr.json`, ruling A4), -14 (accepted, ruling C9), -15 (spec `figma.readAt` provenance; no Figma tools), -16, -24 and -25 (ruled leave).

| Layer | Result |
|---|---|
| 1 Static | pass: typecheck 14/14 forced; input.test.ts 160/160 (input, field and textarea files 376/376, run from packages/core); Code Connect tests 67/67; spec, AC, qa front matter and all 18 mini-log entries valid (`validate.mjs input field`); build not run (it rebuilds Storybook, which I was told not to do) |
| 2 Accessibility tree and behaviour (Chromium) | pass with findings: battery 59/59 (the 57 earlier and the new gesture check; axe on 14 stories in both modes in it), story runtime 187 entries 0 failures, tree sweep from the story root 28/28 (artifacts/ax-tree-all-stories-run9.json); the gesture probes found input-qa-29 to -35 |
| 3 Visual matrix, zoom and reflow | pass (looked at the light desktop, dark mobile and the new wide-drag PNGs; nothing changed visually); verify-visual 9/9 |
| 4 Screen reader (VoiceOver, Guidepup) | not run (parked: ruling A4); no `input.sr.json` (input-qa-7) |
| 5 Live site smoke | not run (nothing pushed; 9042149 is not deployed) |

### 1 Static

- `bun run typecheck -- --force` 14/14. `npx vitest run src/input` 160/160 (the three tests that cover the press: caret at the end, double-click and triple-click on the box, a drag that stops when the button goes up). Diff read: `handleRootMouseDown` returns for a non-primary button, a shift key, a missing input, the clear button and the input itself; otherwise `preventDefault()`, `focus()`, and by `event.detail` a word (`wordAt`), all, or the end plus a scroll to the caret plus `dragFrom`. `indexAt` measures with a canvas 2d context in the input's font; `dragFrom` puts `pointermove`, `pointerup` and `pointercancel` on the document and `stop()` removes them; a second press calls the previous `stopDrag`. `disconnectedCallback` does not call `stopDrag`; the next move or release does (probed, input-qa-29 section 7).
- `input.spec.json` `figma.readAt` is 2026-11-09T18:15:28Z; no Figma tools in this session, so input-qa-15 stays open. input-int-23 is in the ACs, the spec acOutline, the docs ('Pressing the box') and the mini log.

### 2 Behaviour: the gestures, against a native input in the same page

`artifacts/qa-scripts/run9-gestures.mjs` mounts a ds-input and a native input of the same box, font, letter spacing and left and right text inset, a fresh mount per row, real `page.mouse`. 150 pairs; the single-press and padding-drag rows that differ are the ruling (the caret goes to the end).

- **Single press** (left padding 2 and 10 px, right padding, top and bottom edge, corner): end on ds-input, [0,0] on the native input for the left side only; right padding and bottom edge are the same. Leading icon: the press, the double-click and the triple-click all as native (the press at the end by the ruling).
- **Double-click, left and right padding, 20 values:** same on 14 (Latin, accents, emoji, leading and trailing spaces, e-mail, dotted, hyphenated, underscored, URL); different on 6, see input-qa-33. Triple-click, quadruple click and the top edge: same.
- **Drag from the left or the right padding to 6 and 4 positions, back and forth, past the end, onto the other padding:** same (start, end and, apart from the direction, the selection); precision against a kerning-heavy string and an e-mail address within one character. sm, md and lg: within one character at 0.25 and exact at 0.4 and 0.55 of the width. A drag under 3 px keeps the caret at the end.
- **Wide value** (126 characters, 242 px input): input-qa-30. **Email and number:** input-qa-32. **Password:** input-qa-34. **RTL:** input-qa-32. **Shift+click:** input-qa-31. **Disabled (aria-disabled) and read-only:** double-click and triple-click same as native, a single press at the end, typing changes nothing (R8). **Vertical exit, direction, scaled ancestor:** input-qa-35.
- **Listeners** (`run9-leaks.mjs`, a counter on `document.addEventListener` and `removeEventListener` for the three pointer events): 20 checks pass, 3 fail, all three one cause (input-qa-29). During a drag: one of each. After release: none; ten cycles in a row: none. Released at x = -60: none and the selection stops following. A lost release (a pointermove with no button): removed, selection unchanged. A second press with the drag live: still one set. Two inputs pressed without a release: one release removes both. Pen (`pointerType` pen): works, removed. Right and middle button and shift: none added. The input removed or moved in the DOM during the drag: no error, none left. A double-click on the clear button still clears and keeps focus on the input.
- **Regression areas:** battery 59/59, story runtime 187/0, tree sweep 28/28 (one focusable named node per control from the root, no ancestor repeating a name or description, nothing invalid before its state). The press does not change the accessibility tree.
- **Can the new battery check fail?** Not proved this run (no mutation made). It compares a 17-character value, left padding, with a native input and one drag to 100 px, so it cannot see input-qa-29, -30, -31, -33 or -34.

### 3 Visual matrix, zoom and reflow: pass

`verify-visual.mjs input` 9/9, 0 px horizontal overflow, no running animation under reduced motion. I looked at the light desktop and dark mobile Overview: 33 cells in three sizes of 11, captioned, the clear x on filled cells, the ring complete, hover stronger than default, error red, disabled dimmed, read-only filled, nothing clipped or overlapping; no pixel changed with this commit. The two new PNGs show input-qa-30. Anti-"AI look" (01 §4): 0 hits.

### 4 Screen reader: not run (parked, ruling A4). 5 Live site: not run (nothing pushed).

## Manual: left for the designer

- **screen-reader**: parked until after launch (ruling A4).
- **visual-matrix**: nothing changed visually; the accepted matrix (A3) stands.
- Decide whether input-qa-29 (touch) and -30 (wide values) are fixed before launch; both are small code changes. -31 to -35 are improvements the designer can leave, or settle by saying in input.mdx where the padding differs from a native input.

## Not checked

Firefox and Safari (Chromium only; Chromium's delegated-focus select-all and ICU word rules are the reference); a real touch device and a real pen (CDP touch and pen events only); a system IME; the React wrapper at runtime; a mutation proof of the new battery check; VoiceOver.

---

## Eighth run — component-qa, 2026-11-09, trigger change, committed tree 7b37fae (input-log-15)

Kept as recorded.

Eighth run, after Cowork's ruling on input-qa-23 ("fix for launch": a press on the box outside the native input puts the caret at the end, never select-all; input-qa-24 and -25 "leave"). Independent of the builder; nothing in the component, stories, tests, specs, tokens, CI or kickoff was edited, nothing committed. macOS, headless Chromium 153 via Playwright against `storybook-static` (built after `ds-input.ts` was last saved; I confirmed the bundle contains the new mousedown handler) served on a port of my own (6109) and stopped at the end. I did not run the root `bun run test` or `bun run build`, did not rebuild Storybook, and ran no package build (so no `dist` was touched). No speech, no VoiceOver, no macOS setting touched.

**Verdict: pass-with-improvements.** input-qa-23 is **resolved** as ruled, on every path asked for. Three new minor improvements, all at the edges of the new handler: input-qa-26 (a defect against the ruling, typed improvement because no AC covers press placement: a press on the padding of a long value puts the caret at the end but does not scroll to it, so the box shows the start with no caret), input-qa-27 (double-click, triple-click, drag-select and shift+click that start in the padding collapse to a caret at the end; shift+click was native-like before and regressed), input-qa-28 (middle-button press still selects all). input-qa-24 and -25 stay open as ruled "leave". Open and unchanged: input-qa-7 (no `input.sr.json`, ruling A4), input-qa-14 (accepted, ruling C9), input-qa-15 (spec `figma.readAt` provenance; no Figma tools), input-qa-16.

| Layer | Result |
|---|---|
| 1 Static | pass: typecheck 14/14 forced; input.test.ts 157/157 (input, field and textarea files 369/369); build not run (instructed); spec, AC, qa front matter and mini-log entries validated (below) |
| 2 Accessibility tree and behaviour (Chromium) | pass: battery 57/57 (the 14 earlier areas and the new press check), story runtime 187 entries 0 failures, tree sweep 28/28, axe 0 (in the battery); one new bug (input-qa-26) |
| 3 Visual matrix, zoom and reflow | pass (looked at the PNGs; nothing changed visually) |
| 4 Screen reader (VoiceOver, Guidepup) | not run (parked: ruling A4); no `input.sr.json` (input-qa-7) |
| 5 Live site smoke | not run (nothing pushed) |

### 1 Static

- `bun run typecheck -- --force` 14/14. `input.test.ts` 157/157 (the two new tests: a press on the box is cancelled, focuses the input with the caret at the end; a press on the input, the clear button or with button 2 is left alone). Diff read: `handleRootMouseDown` on `.root` returns for a non-primary button, a missing input, the clear button and the input itself; otherwise `preventDefault()`, `input.focus()`, `setSelectionRange(end, end)` in a try that swallows the throw for email and number. `handleRootClick` stays and now focuses an already focused input (no-op). `input.spec.json` `figma.readAt` moved to 2026-11-09T15:04:22Z (spec 0.3.0); no Figma tools here, so input-qa-15 stays open.
- Not run, as instructed: root `bun run test`, root `bun run build`, a Storybook rebuild.

### 2 Behaviour: the press, against a native input in the same page

Every row is in `artifacts/press-on-box-vs-native-run8.txt` (ds-input and a native input with 12 px side padding, same value, fresh page per press, real `page.mouse`). ds-input holds 'hello world' (11) unless stated; the native one is the reference.

- **Single press, left padding (2, 8, 11 px), top edge, corners:** ds-input caret [11,11], focused, nothing selected; native [0,0]. This is the ruling (end), and the one place a native input differs by design. **Right padding, bottom edge, inside the input past the text:** [11,11] on both. **Inside the input on the text:** the browser's own (unchanged; the handler returns for `target === input`).
- **Leading icon, and the gap between icon and input:** [11,11], focused. **F28 extender at 800 px** (sm: 6 px above and below the border box; md: 2 px; lg none, as the CSS says): [11,11], focused; outside it nothing; at 1400 px no extender, a press 3 px above the box does nothing. **Clear button:** clears, `ds-clear`, `ds-input`, `ds-change` in that order, focus on the input, caret [0,0].
- **Touch and pen:** `touchscreen.tap` on the left padding gives [15,15] on 'hello world foo' (end); a tap on the extender is retargeted by Chromium's touch adjustment to the input and puts the caret where tapped ([11,11] at x=100), which is what a native input's tap does; a tap 4 px from the right edge snaps to the clear x and clears the value (touch adjustment, not the handler; the clear is 5 px away). Event order for a tap is pointerdown, touchstart, pointerup, touchend, mousedown, focusin, mouseup, click, identical to native. Pen press (`pointerType: pen`): [15,15], focused. Nothing is thrown.
- **Already focused with selection [2,7]:** a press on the left or right padding collapses to [19,19] (native: left [0,0], right [19,19]); a press inside the text is native.
- **Types** (ds-input against native, press on the left padding then type one key, `p7`): text, tel, url, search, password: caret at the end where native is at the start; email and number: `setSelectionRange` throws InvalidStateError (caught, no console error), the caret is at the end anyway ('ana@company.com1', '123451'; native '1ana@company.com', '112345'); date, time, datetime-local, month, week: identical to native (first segment, '2026-11-01'). The `type` prop only lists text, email, tel, url, search, password and number; the date-like ones were set through the attribute.
- **Disabled** (aria-disabled, R8): the press focuses the inner input, caret at the end, typing changes nothing; a native disabled input is not focusable (by design, R8). **Read-only:** focused, caret at the end, typing changes nothing. **Empty value:** caret [0,0], typing 'Q' gives 'Q', as native.
- **Very long value** (897 px of text in a 242 px input): from a fresh page the press puts the caret at 115 and scrolls to it (scrollLeft 655). After a real focus, Home and Tab away, the press leaves the caret at 115 and scrollLeft 0: the caret is off screen. **input-qa-26.**
- **RTL** (`dir=rtl`, Latin and Arabic text): a press on the left edge (the logical end) gives the end on both, typing appends; a press on the right edge (the logical start) gives the end on ds-input and [0,0] on native, consistent with the ruling.
- **IME:** with a composition running ('にほ' set through `Input.imeSetComposition`) a press on the padding does not end it, no `compositionend` is fired early and the composition text is kept, the caret at the end where native leaves it at the start; committing '日本' afterwards fires `compositionupdate` and `compositionend` normally and the value is 'hello日本'. Headless Chromium has no real IME; not tested with a system IME.
- **Double-click, triple-click, drag, shift+click, middle button:** differ from native, see input-qa-27 and -28, with the pre-change behaviour measured by switching the handler off in the loaded page (a capture listener on `.root` that stops it).
- **Inside a ds-field:** label click keeps the caret ([2,2], as in run 7; native label click on an unfocused input is [0,0], the run-7 ruling is "keep"), a padding press focuses the inner input, inner `aria-label` is the label, no aria on the host. **Inside a form:** padding press, typing and Enter: `ds-change`, then submit with the button as submitter and `q=hello X&z=x&go=1`; the mousedown itself submits nothing.
- **Zoom:** 200 % (640 px wide), 400 % (320 px wide) and tablet 800 px: the 44 px extender is present and the left padding, top edge, bottom edge and a press 1.5 px above the border all focus with the caret at the end. Text-only zoom (root font size 200 % and 400 %, desktop width, no extender): left padding at the end; the top and bottom edges land inside the grown native input and place the caret where pressed, as native.
- **Focus ring, dark mode, forced colours:** after a padding press the root shows the focus border and the 3 px ring, complete and not cut (light rgb(17, 90, 169), dark rgb(179, 212, 255), forced colours white), the caret is visible (`visual-press-padding-focus-*-run8.png`; I looked at light, dark and forced colours). The press does not change the accessibility tree.
- **Regression areas:** battery 57/57 (keyboard, tab order, clear, Enter and submit order, disabled and read-only, validity, maxlength and minlength, motion, reduced motion, F28 extender, focus() and label click, the new press check, axe on all 14 Input stories in both modes, no console error), story runtime 187 entries 0 failures, tree sweep from the root 28 of 28 (14 stories x light and dark: one focusable named node per control, no ancestor repeats a name or description; `artifacts/ax-tree-all-stories-run8.json`).
- **Can the new battery check fail?** Yes: with the handler switched off in the page, the same press gives [0,19] (select-all), so the check's `5,5,true` fails. It does not cover input-qa-26 (the fixture's value fits the box).

### 3 Visual matrix, zoom and reflow: pass

`verify-visual.mjs input` 9/9 clear, 0 px horizontal overflow, no running animation under reduced motion. I looked at the light desktop and dark mobile Overview and the 320 px Playground: 33 cells in three sizes of 11, captioned, the clear x on cells with a value, the ring complete, hover stronger than default, error red, disabled dimmed, read-only filled, nothing clipped or overlapping. No pixel changed with this commit. Anti-"AI look" (01 §4): 0 hits.

### 4 Screen reader: not run (parked, ruling A4). 5 Live site: not run (nothing pushed).

## Manual: left for the designer

- **screen-reader**: parked until after launch (ruling A4).
- **visual-matrix**: nothing changed visually; the accepted matrix (A3) stands.
- Decide whether input-qa-27 (drag, double-click and shift+click that start in the padding) is wanted for launch; input-qa-26 is a small code fix.

## Not checked

Firefox and Safari (Chromium only; the select-all on delegated focus is Chromium's behaviour); a real touch keyboard and a system IME; a real tap on the F28 extender on a device (emulated touch only); the React wrapper at runtime; text spacing; VoiceOver.

---

## Seventh run — component-qa, 2026-11-06, trigger change, uncommitted tree on fc4d876 (input-log-13)

Kept as recorded.

Seventh run, after `focus()` forwarding (input-qa-21), the browser's reading of `maxlength` and `minlength` (input-qa-22), the spec re-read at 0.3.0 and one new sentence in `input.mdx`. Independent of the builder; nothing in the component, stories, tests, specs, tokens, CI or kickoff was edited, nothing committed. macOS, headless Chromium 153 via Playwright against `storybook-static` (newer than `ds-input.ts`, and it contains the change: the battery's new checks pass) served on a port of my own (6102), stopped at the end. I did not run the root `bun run test` or the Storybook `test` script and did not rebuild Storybook; the Input unit file ran on its own. No speech, no VoiceOver, no macOS setting touched.

**Verdict: pass-with-improvements.** input-qa-21 and input-qa-22 are **resolved** with measurements against a native input (see the findings). No regression found in keyboard behaviour, clear, disabled and read-only focus, the Field submit path or the matrix. Three new minor improvements, none a regression: input-qa-23 (a click on the box's padding or edge still selects all text; the label and `focus()` paths are fixed, this one is not), input-qa-24 (maxlength and minlength above 2^31, `-0` and a numeric string set as a property differ from native), input-qa-25 (`focus()` before the first render does nothing; same as before). Open and unchanged: input-qa-7 (no `input.sr.json`, ruling A4), input-qa-14 (accepted, ruling C9), input-qa-15 (spec `figma.readAt` provenance; no Figma read this run), input-qa-16.

| Layer | Result |
|---|---|
| 1 Static | pass: typecheck 14/14 forced, package build 6/6 forced, input.test.ts 155/155 (input, field, textarea files 346/346); spec, AC, qa front matter and all 13 mini-log entries valid; no spec drift visible |
| 2 Accessibility tree and behaviour (Chromium) | pass: battery 56/56, story runtime 98 entries 0 failures, tree sweep 28/28, axe 0 (in the battery), keyboard and focus probes |
| 3 Visual matrix, zoom and reflow | pass (looked at the PNGs; nothing changed visually) |
| 4 Screen reader (VoiceOver, Guidepup) | not run (parked: ruling A4); no `input.sr.json` (input-qa-7) |
| 5 Live site smoke | not run (not deployed; the tree is uncommitted) |

### 1 Static — pass

- `bun run typecheck -- --force` 14/14. `bun run build -- --force --filter='./packages/*'` 6/6 (packages only; `storybook-static` untouched). `input.test.ts` **155/155** (run by itself in `packages/core`), with the field and textarea files 346/346. Not run, as instructed: the root test and the Storybook test.
- Schemas (Ajv 2020-12, string formats not checked): `input.spec.json`, `input.ac.md` front matter, this file's front matter and mini-log entries `input-log-1` to `-13` validate.
- Diff read: `ds-input.ts` adds `override focus(options)` (native input's `focus(options)`, falls back to `super.focus` when there is no native input yet), a converter that reads `^[\t\n\f\r ]*\+?(\d+)`, and a `limit` getter of `Math.trunc` for a finite value >= 0. `ds-field`'s counter reads the property with the same rule (`isFinite`, `>= 0`, `Math.trunc`), so the counter and the validity agree. `ds-textarea` has the same override and rule. `input.mdx` has the sentence it was said to have. No colour literal or raw `px` added.
- Spec against Figma: `figma.version` 0.3.0 and `readAt` 2026-11-06T15:12:53Z; `figma-properties.json` `recordedAt` is 2026-11-06 and Input's recorded properties are unchanged in that diff (only the date moved). Same day, no drift visible; I did not re-read Figma (instructed), so input-qa-15 stays open.

### 2 Accessibility tree and behaviour — pass

**Battery** (`artifacts/browser-battery-input-run7.txt`): 56/56, including the two new checks (`caretHost [2,2]`, `caretLabel [2,2,true]`, `caretNative [2,2]`; maxlength `5abc` is 5 and `3.7` is 3). **Story runtime**: 98 entries, 0 failures (`artifacts/story-runtime-run7.txt`). **Tree sweep from the story root** (`artifacts/ax-tree-all-stories-run7.json`): 14 stories x light and dark = 28 of 28 pass `singleAnnouncementProblems` (one focusable named node per control, no ancestor repeats a name or description); `invalid` appears only in Error, In A Field and the Overview's error cells, which set it.

**Would the new focus check fail on the old behaviour? Yes, proved without a rebuild.** I removed the override from the loaded page (`delete customElements.get('ds-input').prototype.focus`, which restores the platform's delegatesFocus path, exactly the pre-change code) and ran the battery's own steps: `caretHost [0,2]`, `caretLabel [0,2,true]`, native `[2,2]`, so the check's `=== '2,2'` and `'2,2,true'` comparisons fail (`artifacts/focus-paths-run7.txt`); with the override: `[2,2]`, `[2,2,true]`. This matches the `[0,2]` recorded in input-qa-21. The maxlength check was not mutation-proved this run; it compares against the browser's `maxLength` for `5abc` and `3.7`, and the old converter gave null and 3.7 there (input-qa-22), so it would have failed too.

**focus() paths against a native input** (`artifacts/focus-and-maxlength-run7.txt` A rows, `focus-paths-run7.txt`): script focus after typing: caret kept; a non-collapsed selection [1,3] survives blur plus focus(); Tab in selects all [0,5] as native; Tab path is input, then Clear, then the next control, Shift+Tab goes back; label click and a real mouse click on the label keep caret [2,2]; a click inside the native rectangle puts the caret where clicked (start [0,0], end [5,5]); disabled stays focusable (R8) and typing changes nothing; read-only is focusable and unchanged; `preventScroll` honoured (scrollY 0, plain focus scrolls to 2026, native 2058); `focusVisible` option does not throw; focus() twice fires one focus and one focusin; clear by click or by keys returns focus to the inner input and typing continues; every `type` (email, number, password, search, tel, url) focuses without throwing; the `autofocus` attribute works; a failed submit in a required ds-field blocks the submit and focuses the inner input with `aria-invalid="true"`. A never-focused ds-input holding 'hello' puts the caret at the end [5,5] on script focus, the same as a native input whose value was set from code (a native input with a `value` attribute would show [0,0]; ds-input's value is a property).

**maxlength and minlength against a native input**: 31 values, see input-qa-22 (match) and input-qa-24 (the residue). Typing, validity and the ds-field counter for the table's key rows are recorded in the finding.

Not a finding, for the record: input-qa-23's click path is the one place the new "match native" caret behaviour does not reach.

### 3 Visual matrix, zoom and reflow — pass

`verify-visual.mjs input` 9/9 clear, 0 px horizontal overflow, no running animation under reduced motion (it re-captured the nine PNGs, same names). I looked at the light desktop and dark mobile Overview and the 320 px Playground: 33 cells in three sizes of 11, captioned, the clear x on cells with a value, the focus ring complete, hover stronger than default, error red, disabled dimmed, read-only filled, nothing clipped or overlapping. The change touched no pixel. Anti-"AI look" (01 §4): 0 hits. Not tested: text spacing, 400 % zoom, forced-colors.

### 4 Screen reader — not run (parked: ruling A4)

No VoiceOver, no Guidepup, nothing in macOS touched. When released, `input.sr.json` should also cover "label click on a ds-field keeps the caret and speaks the label once".

### 5 Live site smoke — not run (not deployed)

## Manual — left for the designer

- **screen-reader**: parked until after launch (ruling A4).
- **visual-matrix**: nothing changed visually; the accepted matrix (A3) stands.
- Decide whether input-qa-23 (click on the box edge selects all) is wanted for launch.

## Not checked

Firefox and Safari (Chromium only; the select-all on delegated focus is Chromium's behaviour and other engines may differ); the React wrapper at runtime; IME composition; a real touch tap on the F28 extender; the full Storybook `test` script.

---

## Sixth run — component-qa, 2026-10-29, trigger change, uncommitted tree on 6ed6d2e (input-log-11)

Kept as recorded.

Sixth run, after the builder's fix for the fifth run's input-qa-17 (major) and -18, -19, -20. Independent of the builder; nothing in the component, stories, tests, specs, tokens, CI or kickoff was edited, nothing committed. macOS, headless Chromium 153 via Playwright against the builder's server on 6007 (I confirmed `storybook-static` is newer than `ds-input.ts` and `ds-textarea.ts`, and that it behaves as the fix: typing now gives `tooShort`); I started and stopped no server on 6007 and did not run the root `bun run test` or the Storybook `test` script (its parts ran by hand). For the pre-fix comparison I served my own scratch build of the fifth run on a port of my own and stopped it. No speech, no VoiceOver, no macOS setting touched.

**Verdict: pass-with-improvements.** The major bug is **resolved**: input-qa-17, `minlength` now reports `tooShort` for typed text on `ds-input`, inside `ds-field` and on `ds-textarea`, blocks a real submit, and behaves as a native input on every case I tried (attribute and programmatic values stay valid). input-qa-18, -19 and -20 are resolved. The `live()` change did not alter anything else Input does: clear, external value, controlled reset, form reset, number bad input and the battery all hold. Two new minor improvements: input-qa-21 (focus other than by Tab selects all text; older than this change) and input-qa-22 (`maxlength` of `3.7` or `5abc` is no limit, where a native input reads 3 and 5). Open and unchanged: input-qa-7 (no `input.sr.json`, ruling A4), input-qa-14 (accepted, ruling C9), input-qa-15 (spec `figma.readAt` provenance; no Figma tools here), input-qa-16.

| Layer | Result |
|---|---|
| 1 Static | pass (spec/AC/log schemas valid; typecheck, build, tests green); `figma.readAt` provenance not checkable (input-qa-15) |
| 2 Accessibility tree and behaviour (Chromium) | pass: battery 54/54, tree sweep 28/28, axe 0, keyboard, qa-17 re-verified with real keys |
| 3 Visual matrix, zoom, reflow, reduced motion | pass |
| 4 Screen reader (VoiceOver, Guidepup) | not run (parked: ruling A4); no `input.sr.json` (input-qa-7) |
| 5 Live site smoke | not run (this tree is uncommitted and not deployed) |

### 1 Static — pass

- `bun run typecheck -- --force` 14/14. `bun run build -- --force --filter='./packages/*'` 6/6 (packages only, so `storybook-static` under the builder's server was not rewritten). Tests, forced, every package except Storybook: `@ds/core` **626/626** (input.test.ts **149/149**; input, textarea and field files together 330), `@ds/figma` Code Connect drift 34/34, `@ds/theme` 55/55, `@ds/motion` 15/15, docs-kit 24/24, react no test files. Tokens validate 0 failures; the token build ran and left no diff. By hand against 6007: `verify-story-runtime` **97 entries, 0 failures**, `verify-input-browser` **54/54** (`artifacts/browser-battery-input-run6.txt`), and as regression for the shared change `verify-field-browser` **59/59**, `verify-textarea-browser` **72/72**, `verify-sr-match` 17/17. I did not run `test-storybook` this time, nor the Button and Select batteries.
- Schemas (Ajv 2020-12 from outside the repo, string formats not checked): `input.spec.json`, `input.ac.md`, the previous `input.qa.md` front matter and the mini-log entries `input-log-1` to `-11` validate; the new front matter of this file is validated after writing.
- Code read: `ds-input.ts` binds `.value=${live(this.value)}`, `maxlength`/`minlength` use a converter (empty or whitespace is null) and `limit` requires an integer >= 0; `ds-field`'s limit reader now has the same rule (the counter shows a bare count for `''`, `-1`, `abc`). No colour literal or raw `px` added. `ds-textarea` has the same `live()` and converter.
- Spec against Figma: `figma.readAt` is unchanged (2026-10-28T23:17:44Z), the recording in `figma/code-connect/figma-properties.json` is dated 2026-10-28 and Input's properties in it are unchanged; no Figma tools in this session, so input-qa-15 stays open as it was.

### 2 Accessibility tree and behaviour — pass

**input-qa-17 re-verified by me, real keys** (`artifacts/minlength-live-run6.txt`, my own script, not the builder's): `minlength=3`, native input, native textarea, `ds-input` and `ds-textarea` in one form; each focused and typed 'ab' with `page.keyboard`.
- Native input and textarea: tooShort true. ds-input and ds-textarea: tooShort true, valid false, message 'Please lengthen this text to 3 characters or more (you are currently using 2 characters).', and the inner control's own `validity.tooShort` true as well.
- Real click on the submit button: not submitted (0), `invalid` fired on ds-input and ds-textarea (and the two natives). Typing 'c': all four valid, submit count 1, no invalid events. Backspace back to 'ab': tooShort again. Typing in the middle ('aXYZb' with the caret at 1): the caret ends at 4, so the render does not move it. Emptied by the user: valid.
- Values from an attribute (`value="ab"`) and from code (`el.value = 'a'`): valid, as native.
- **Inside ds-field** (Code with ds-input, Notes with ds-textarea, minlength 3): typing 'ab' shows no error before a submit (field-int-10); after a real submit click: not submitted, focus on the first invalid control (the input), both fields in Error showing the native message once, inner `aria-invalid=true`, `aria-description` the message, no `aria-*` on either host; full tree from the root: textbox 'Code' and textbox 'Notes', each invalid with the message as description, one button 'Clear', nothing else named. Typing 'c' into each and submitting: errors clear, submit count 1. Screenshot `artifacts/visual-minlength-in-field-run6.png`.
- **ds-textarea minlength** (the item I raised): same results as ds-input in every line above; textarea battery 72/72.

**live() side effects** (same script): typing after an initial value appends ('start' plus '123', inner equal to host); setting `.value` from code updates the inner control; a consumer that resets the value to 'ok' on every `ds-input` event keeps both inner controls at 'ok' (the write-back the old code did is not needed for that); form reset returns to the default value; the clear button empties the inner input; a number field typed '1e' keeps its bad input (`badInput` true, `checkValidity()` false, which the old write-back would have wiped) and '1e3' gives value '1e3'. Console and page errors: none.

**maxlength edge values** (`artifacts/minlength-live-run6.txt`, `artifacts/constraints-run6.txt`): input-qa-19 confirmed resolved on ds-input, ds-textarea and the ds-field counter, see the finding. Remaining difference from native: input-qa-22.

**Regression pass:** battery 54/54 includes Enter submission order and the submitter, the cancelling cases, axe on all 14 Input stories in both modes, motion, the over-the-limit states; my tree sweep (`artifacts/ax-tree-all-stories-run6.json`): 14 stories x light and dark = **28 of 28** pass `singleAnnouncementProblems` from the root, one focusable named node per control (Filled 2, Types 7, In A Field 3, Overview 45), no ancestor repeats a name or description, `invalid` only where a story sets it (In A Field's one invalid node is the story's own error). Keyboard: Tab then Clear, Enter and Space on Clear empty the value and return focus to the input (ds-clear, ds-input, ds-change in that order), Escape clears a `type=search`, Enter with an over-limit sibling fires ds-change and is blocked, after the fix it submits. Reduced motion: `.root` transition border-color 0s linear against 0.12s cubic-bezier(0.2, 0, 0, 1) without the preference. Constraints with real keys (min, max, step, pattern, inputmode, maxlength) are covered by the battery, which I re-ran, and by my fifth-run script, not repeated.

### 3 Visual matrix, zoom and reflow — pass

`verify-visual.mjs input` 9/9 clear, 0 px horizontal overflow, no running animation under reduced motion. I looked at all nine PNGs again (light and dark Overview at desktop, tablet and mobile, the 320 px and 200 % Playground, the reduced-motion capture): 33 cells, three sizes of 11, captioned; the clear x on the 12 cells with a value; the blue 3 px double ring not clipped; hover plainly stronger than default; error red; disabled dimmed; read-only filled; nothing clipped or overlapping at 320 px or 200 %. They are the same as the fifth run's; the change touched no pixel. Anti-"AI look" (01 §4): 0 hits. Not tested: text spacing, 400 % zoom, forced-colors.

### 4 Screen reader — not run (parked: ruling A4)

No VoiceOver, no Guidepup, nothing in macOS touched; `input.sr.json` still does not exist (input-qa-7).

### 5 Live site smoke — not run

The tree is uncommitted, so the deployed site does not have it, and the Chrome extension layer cannot show it.

## Manual — left for the designer

- **screen-reader**: parked until after launch (ruling A4). When released, `input.sr.json` should include the new cases: a labelled Input with `minlength` failing a submit in a Field (error once, no 'group'), and one over its `maxlength` with a counter.
- **visual-matrix**: nothing changed visually; the accepted matrix (A3) stands.

## Not checked

The React wrapper at runtime (`minLength` and friends as props); Firefox and Safari (Chromium only: the `tooShort` flag for user-edited text is Chromium's behaviour, other engines may differ); IME composition; a real mobile keyboard for `inputmode`; whether the 08 block was re-read for C5 (no Figma tools); Code Connect Tier 2; the Button and Select batteries and `test-storybook` this run; the Storybook `test` script as one command; text spacing; 400 % zoom; forced-colors.

---

## Fifth run — component-qa, 2026-10-28, trigger change, uncommitted tree on 6ed6d2e (input-log-9)

Kept as recorded. Its verdict was fail on input-qa-17, which is resolved in the sixth run above, as are -18, -19 and -20.

Fifth run, after the constraint props of ruling C5 (`maxlength`, `minlength`, `pattern`, `inputmode`, `min`, `max`, `step`; input-int-20 to -22). Independent of the builder; nothing in the component, stories, tests, specs, tokens, CI or kickoff was edited, nothing committed. macOS, headless Chromium 153 via Playwright against the builder's server on 6007 (the build in `apps/storybook/storybook-static`, which I confirmed contains the new `ds-input` code); I started and stopped no server of my own on 6007 (`verify-visual.mjs` used a free port). No speech, no VoiceOver, no macOS setting touched.

**Verdict: fail.** One major bug: **input-qa-17, `minlength` never produces `tooShort` when a person types.** A native input reports it, ds-input does not, so a form with `minlength` accepts text that is too short and a `ds-field` shows no error. Everything else in the new feature works with real keys, and nothing Input did before regressed. New minor improvements: input-qa-18 (the battery and unit test cannot see qa-17), input-qa-19 (`maxlength=""` and `-1` are limits instead of no limit), input-qa-20 (the criteria point at a Playground that has no controls for the props). Open from earlier runs and unchanged: input-qa-7 (no `input.sr.json`, ruling A4), input-qa-14 (accepted by ruling C9), input-qa-15 (see Static), input-qa-16.

| Layer | Result |
|---|---|
| 1 Static | pass (spec/AC/log schemas valid; typecheck, build, tests green); `figma.readAt` provenance not checkable (input-qa-15) |
| 2 Accessibility tree and behaviour (Chromium) | **fail** (input-qa-17); the rest pass: battery 51/51, tree sweep 28/28, axe 0, keyboard, Enter, clear |
| 3 Visual matrix, zoom, reflow, reduced motion | pass |
| 4 Screen reader (VoiceOver, Guidepup) | not run (parked: ruling A4); no `input.sr.json` (input-qa-7) |
| 5 Live site smoke | not run (this tree is uncommitted and not deployed; the live site cannot show it) |

### 1 Static — pass

- `bun run typecheck -- --force` 14/14 tasks. Build: `bun run build -- --force --filter='./packages/*'` 6/6 (not the root build, so `storybook-static` under the builder's server was not rewritten). Tests, forced, same scope: `@ds/core` **614/614** (input.test.ts **143/143**, field 96, select 141, button 142, textarea and icon the rest), `@ds/figma` Code Connect drift 34/34, `@ds/theme` 55/55, tokens validate and `build --check` clean, react and docs-kit no test files. The Storybook package's `test` script was not run as one command, as asked; its parts ran by hand against 6007: `test-storybook` **90/90** (16 suites), `verify-story-runtime` **97 entries, 0 failures**, `verify-input-browser` **51/51** (`artifacts/browser-battery-input-run5.txt`), `verify-sr-match` 17/17. I did not re-run the Button, Select, Field or Textarea batteries.
- Schemas (Ajv 2020-12 from outside the repo, string formats such as date-time not checked): `input.spec.json`, `input.ac.md` (56 criteria, 46 testable), the previous `input.qa.md` front matter and mini-log entries `input-log-1` to `-9` validate; the new front matter of this file is validated after writing.
- Spec against the code: the seven props exist in the spec with the types and defaults the code has (`maxlength` and `minlength` number or null, `pattern`, `min`, `max`, `step` strings, `inputmode` the eight values), notes say code-only. Changeset: `.changeset/textarea-field-counter.md` (@ds/core and @ds/react minor) names the Input props. Mini log `input-log-9` present. `input.stories.ts` is unchanged (input-qa-20).
- Spec against Figma: `figma.readAt` is now 2026-10-28T23:17:44Z (it was not moved in the fourth run, input-qa-15). The recording `figma/code-connect/figma-properties.json` is dated 2026-10-28 (a date, no time) and Input's component properties in it are unchanged (the new props are code-only in the spec, not Figma variant properties), so no drift can be shown; but this session has no Figma tools, so I cannot confirm the 08 block was re-read (C5) or that the stale gray/200 flag line was fixed. input-qa-15 stays open for that.

### 2 Accessibility tree and behaviour — fail (input-qa-17)

Real keys in Chromium, `artifacts/constraints-run5.txt`:

- **maxlength, standalone** (`maxlength=5`, focus, `page.keyboard.type`): at 5 characters valid; the 6th is accepted, `value` is 'abcdef', `tooLong` true, `checkValidity()` false, `validationMessage` 'Please shorten this text to 5 characters or less (you are currently using 6 characters).', the inner input has `aria-invalid=true`, and no `maxlength` attribute is on the inner input (typing past it is allowed, as the 08 block says). 10 characters likewise. Enter in a form is blocked (submit count 0); Backspace back to 5 clears the invalid state and Enter submits (count 1). A paste-like `insertText` of 10 and a programmatic value of 6 are tooLong; the clear button empties it and revalidates; changing `maxlength` to 8 or removing it re-validates at once.
- **maxlength in a ds-field with `counter`** (real keys, `maxlength=6`, value Ana): the counter reads '3 / 6', '6 / 6', then '7 / 6' with the message 'Shorten by 1 character', and at 10 characters '10 / 6' and 'Shorten by 4 characters', the polite status '4 characters over the limit'; the inner input gets `aria-invalid=true`, `aria-description` 'Shorten by 4 characters. 10 of 6 characters', the host carries no aria attribute. Full tree from the root while over the limit: `textbox 'Nickname'` (invalid, focusable, described by the error text) and `button 'Clear'`; no second node named Nickname, no group. Enter is blocked with the `invalid` event fired on the control; Backspace x4 returns to 6 and Enter submits. Screenshot: `artifacts/visual-counter-input-over-light-run5.png` (red border on the Nickname input, red alert icon, 'Shorten by 1 character', '13 / 12' in red) and the standalone red border after blur in `artifacts/visual-standalone-over-dark-run5.png`; computed border rgb(169, 19, 31) light and rgb(254, 191, 185) dark, equal to `--ds-input-border-error`.
- **min, max, step** (`type=number`, `min=1 max=10 step=2`, typing, then a real click on the submit button): '0' gives rangeUnderflow (and stepMismatch, native too) and the form does not submit, '11' rangeOverflow, '4' stepMismatch with the native message 'The two nearest valid values are 3 and 5', '5' and empty are valid and submit, '-3' rangeUnderflow. ArrowUp from 5 gives 7, ArrowDown from 2 gives 1: the native stepping honours the constraints. The same attributes on a `type=text` input are absent from the inner input; switching `type` from number to text drops them and the error, and back restores them; `step="any"` clears the stepMismatch.
- **pattern** `[a-z]+`: 'abc' and 'abcd' valid and submit; 'ABC' and 'ab1' give patternMismatch, 'Please match the requested format.', no submit. In a ds-field the message shows only after a failed submit (the field owns the error, field-int-10): 'Please match the requested format.' and 'The two nearest valid values are 3 and 5.', focus moves to the first invalid control (`artifacts/visual-constraints-in-field-run5.png`).
- **minlength: fails.** See input-qa-17. Typing 'ab' into `minlength=3` gives `tooShort` true on a native input and false on ds-input, form valid, submit goes through.
- **inputmode:** `inputmode="numeric"` reaches the inner input (`inputMode` 'numeric'), none when not set (also for `type=email`), setting the property to 'decimal' updates it and removing the attribute removes it.
- **Regression pass, nothing changed:** battery 51/51 including Enter submission order and the submitter, the cancelling cases, axe on all 14 stories in both modes, no console errors; my own sweep (`artifacts/ax-tree-all-stories-run5.json`): 14 stories x light and dark = **28 of 28** pass `singleAnnouncementProblems` from the root, one focusable named node per control (Filled 2, Types 7, Overview 45), no ancestor repeats a name or description, `invalid` only where a story sets it (Error 1, In A Field 1, Overview 6), Tab stops equal the controls then leave the page. Keyboard: Tab from the input reaches Clear, Enter and Space on Clear empty the value (ds-clear, ds-input, ds-change in that order) and put focus back in the input, Escape clears a `type=search`; Enter in a form with an over-limit sibling fires ds-change on the field being edited and is blocked, and after the sibling is fixed it submits. Reduced motion: `.root` transition is border-color 0s linear, against 0.12s cubic-bezier(0.2, 0, 0, 1) without the preference.
- The only `invalid` events counted twice in my first measurement came from my own `checkValidity()` calls in the script, not the component; a clean count is one per control per submit (artifacts/minlength-and-invalid-events-run5.txt).

### 3 Visual matrix, zoom and reflow — pass

`verify-visual.mjs input` 9/9 clear, 0 px horizontal overflow, no running animation under reduced motion. I looked at all nine PNGs and the new crops. The Overview in light and dark at desktop, tablet and mobile is as in the fourth run (33 cells, three sizes of 11, captions, the clear x on the 12 cells with a value, the blue 3 px double ring on focus not clipped, hover stronger than the default border, error red, disabled dimmed, read-only filled); the new props changed no pixel of it. `visual-playground-320.png` and `visual-playground-zoom200.png`: nothing clipped. The over-the-limit states look right (above). Anti-"AI look" (01 §4): 0 hits. Not tested: text spacing, 400 % zoom, forced-colors.

### 4 Screen reader — not run (parked: ruling A4)

No VoiceOver, no Guidepup, nothing in macOS touched; `input.sr.json` still does not exist (input-qa-7).

### 5 Live site smoke — not run

This tree is uncommitted, so the deployed site does not have it; the Claude in Chrome layer cannot show it.

## Manual — left for the designer

- **screen-reader**: parked until after launch (ruling A4). When released, add the new cases to `input.sr.json`: a labelled Input over its `maxlength` in a Field with a counter (expect the error line once, no 'group').
- **visual-matrix**: nothing changed visually; the accepted matrix (A3) stands. Glance at the two over-the-limit crops if you want to see the new states.

## Not checked

The React wrapper at runtime (`maxLength` and friends as props); Firefox and Safari; IME composition; a real mobile keyboard for `inputmode`; whether the 08 block was re-read for C5 (no Figma tools); Code Connect Tier 2; the Button, Select, Field and Textarea batteries; the Storybook `test` script as one command; the same minlength check on `ds-textarea` (out of scope, but it has `minlength` too, and the same re-assignment of `.value` may apply: worth a look by whoever fixes qa-17); the Input standalone `tooLong` message when combined with other native flags (the message then comes from the native input); text spacing; 400 % zoom; forced-colors.

---

## Fourth run — component-qa, 2026-10-28, trigger change, commit 8941012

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

## 2026-12-28 · VoiceOver run

VoiceOver on macOS, driven by Guidepup (`verify-sr.mjs`), in Safari and Chrome on the designer's Mac.

- Pass in both browsers: Safari "Email edit text" with the value, Chrome "Email ana@company.com menu pop up edit text with autofill menu". The first run read only the label; the scenario now tabs to the field.
- NVDA and Firefox: not run (platform).
