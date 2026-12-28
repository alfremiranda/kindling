## 2026-12-28 · v0.5.0 · Heard by VoiceOver

<!-- {"id":"input-log-26","date":"2026-12-28","version":"0.5.0","type":"docs","by":"agent","requestedBy":"designer","specVersion":"0.3.0","qa":"pass-with-improvements","breaking":false,"figma":"300:2009","stories":[],"answers":[{"entry":"input-log-24","answer":"Heard by VoiceOver in Safari and Chrome on 2026-12-28."}],"decisions":[],"open":["NVDA not run"]} -->

**What changed.** Nothing in the component; its VoiceOver scenario file was corrected. Pass in both browsers: Safari "Email edit text" with the value, Chrome "Email ana@company.com menu pop up edit text with autofill menu". The first run read only the label; the scenario now tabs to the field.

**Why.** The designer asked for the missing VoiceOver tests.

## 2026-12-24 · v0.5.0 · VoiceOver scenario written

<!-- {"id":"input-log-24","date":"2026-12-24","version":"0.5.0","type":"docs","by":"agent","requestedBy":"qa","specVersion":"0.3.0","qa":"not-run","breaking":false,"figma":"300:2009","stories":[],"answers":[{"entry":"input-log-23","answer":"Added input.sr.json, a VoiceOver scenario written from the roles and names the component exposes, so the next Mac session covers it. Nothing in the component changed."}],"decisions":[],"open":["VoiceOver run on the Mac to calibrate the phrases"]} -->

**What changed.** Added input.sr.json, a VoiceOver scenario written from the roles and names the component exposes, so the next Mac session covers it. Nothing in the component changed.

**Why.** Close the findings that need no design call.

## 2026-12-23 · v0.5.0 · Input: hover fills the box (input-qa-3)

<!-- {"id":"input-log-23","date":"2026-12-23","version":"0.5.0","type":"feature","by":"agent","requestedBy":"designer","specVersion":"0.3.0","qa":"not-run","breaking":false,"figma":"300:2009","stories":["Hover","Overview"],"tokens":["input/background/hover"],"decisions":[{"kind":"taste","status":"accepted","summary":"Alfredo chose a hover fill step over weakening the filled border; the fill aliases color/background/subtle (gray/100 light, gray/900 dark, #2e3134 in dark) and the border stays as is; Input, Select and Textarea get the same step so one hover feel"},{"kind":"tradeoff","status":"unreviewed","summary":"the fill also applies to an empty control and moves background-color over duration/fast with the border; read-only, error and disabled come later in the cascade and keep their own fill"}],"open":["Run component-qa on this change"]} -->

**What changed.** New token `input/background/hover` (aliases `color/background/subtle`). `:hover` now sets the fill as well as the border, and `background-color` transitions with the border. Figma: variable added to Component collection, every Hover variant bound, handoff Token Row added; `input.spec.json` hover background re-pointed.

**Why.** Hover against the filled border was 1.36:1 light and 1.13:1 dark, so hover on a filled control was hard to see (input-qa-3).

**Look at.** Storybook › Input › Hover and Overview, both modes.

**Tokens.** One added: `input/background/hover`.

**QA.** not run yet.

---

## 2026-12-23 · v0.5.0 · Twelfth component-qa run: pass-with-improvements, input-qa-36 resolved

<!-- {"id":"input-log-25","date":"2026-12-23","version":"0.5.0","type":"docs","by":"agent","requestedBy":"qa","specVersion":"0.3.0","qa":"pass-with-improvements","breaking":false,"figma":"300:2009","stories":["Overview"],"answers":[{"entry":"input-log-24","answer":"battery line 353 now asserts 'border-color, background-color'; verify-input-browser 60/60, story runtime 286/0, core input 163/163; input-qa-36 resolved, input-qa-37 accepted"}],"decisions":[{"kind":"rule","status":"unreviewed","summary":"verdict pass-with-improvements: no blocker or major open; I ran the batteries by hand rather than the full storybook test script, which chains every component and exceeds the foreground limit"}]} -->

**What changed.** Nothing in the component. `input.qa.md` has a twelfth run on top; run-11 logs added.

**Why.** Re-verify input-log-24 after the battery fix.

**Look at.** `artifacts/browser-battery-input-run11.txt`.

**Open.** None new.

## 2026-12-23 · v0.5.0 · Eleventh component-qa run: fail, one finding (hover fill)

<!-- {"id":"input-log-24","date":"2026-12-23","version":"0.5.0","type":"docs","by":"agent","requestedBy":"qa","specVersion":"0.3.0","qa":"fail","breaking":false,"figma":"300:2009","stories":["Overview"],"answers":[{"entry":"input-log-23","answer":"hover fill works: default and filled gain the fill (1.07:1 light, 1.26:1 dark), error, read-only and disabled keep theirs, reduced motion 0s; but the browser battery still asserts transition-property border-color (58/60)"}],"decisions":[{"kind":"rule","status":"unreviewed","summary":"verdict fail under the rule that a layer which should pass and does not fails the run; input-qa-36 is a stale battery assertion, not a component defect"}],"open":["input-qa-36: update verify-input-browser.mjs line 353 to expect 'border-color, background-color'"]} -->

**What changed.** Nothing in the component. `input.qa.md` has an eleventh run on top; run-10 hover artefacts added.

**Why.** QA of input-log-23.

**Look at.** `artifacts/visual-hover-fill-light-run10.png` and `-dark-run10.png`.

**Open.** input-qa-36.

## 2026-12-23 · v0.4.8 · Tenth component-qa run: pass-with-improvements, no new findings

<!-- {"id":"input-log-22","date":"2026-12-23","version":"0.4.8","type":"docs","by":"agent","requestedBy":"qa","specVersion":"0.3.0","qa":"pass-with-improvements","breaking":false,"figma":"300:2009","stories":["Overview","Playground"],"answers":[{"entry":"input-log-21","answer":"the aria-refs forwarding broke nothing: core 1448/1448, Input battery 60/60, story runtime 286/0, tree sweep 28/28"}],"decisions":[{"kind":"rule","status":"unreviewed","summary":"verdict pass-with-improvements: no new finding; earlier improvements stay open"},{"kind":"tradeoff","status":"unreviewed","summary":"bun run test exited 1 because its http-server on 6007 died mid story-runtime (harness, not Input); the Input battery and story runtime were re-run on a server of my own and pass; VoiceOver and live site not run"}],"open":["input-qa-7: no input.sr.json (parked, ruling A4)","input-qa-14, -15, -16, -24, -25, -28, -30 to -35 as before"]} -->

**What changed.** Nothing in the component. `input.qa.md` has a tenth run on top; run-10 artefacts added.

**Why.** Every change is checked by an agent that did not write it (08 Q14); this follows input-log-21.

**Look at.** `packages/core/src/input/artifacts/*-run10.*`.

**Decisions I made.** See the `decisions` array. All unreviewed.

**Open.** See the `open` array.

## 2026-11-26 · v0.4.8 · Input: forwards ariaDescribedByElements and ariaLabelledByElements to its native element

<!-- {"id": "input-log-21", "date": "2026-11-26", "version": "0.4.8", "type": "feature", "by": "agent", "requestedBy": "designer", "specVersion": "0.3.0", "qa": "not-run", "breaking": false, "figma": "294:1822", "stories": [], "decisions": [{"kind": "rule", "status": "accepted", "summary": "The host takes ariaDescribedByElements and ariaLabelledByElements and forwards them to its native element, next to the description or label the control already gives itself, through one shared mixin on every ds-* control (Cowork, 2026-11-10; the Tooltip's tier 2)"}], "open": ["QA pending"]} -->

**What changed.** The host has `ariaDescribedByElements` and `ariaLabelledByElements` (the shared `AriaRefs` mixin, `internal/aria-refs.ts`) and hands them to its native element, next to its own description or label; where the browser has no element reflection the text is mirrored as `aria-description` or `aria-label`. Nothing is visible and no existing attribute or prop changed.

**Why.** A `<ds-tooltip>` cannot point `aria-describedby` into a shadow root; Cowork ruled on 2026-11-10 that every `ds-*` control gets the same contract, not only Button.

**Look at.** The Tooltip's Overview story; the Tooltip's tests for this control.

**QA.** Not run yet.

## 2026-11-09 · v0.4.7 · Run 9: a tap leaves no drag, a wide value is measured where it stood, words follow the browser, a password selects all (input-qa-29, -30, -32, -33, -34)

<!-- {"id":"input-log-20","date":"2026-11-09","version":"0.4.7","type":"fix","by":"agent","requestedBy":"designer","specVersion":"0.3.0","qa":"pass-with-improvements","breaking":false,"figma":"300:2009","stories":["Playground"],"decisions":[{"kind":"rule","status":"unreviewed","summary":"input-qa-29: a touch tap never starts a drag (the pointer type is read from the pointerdown), so no listeners stay on the document"},{"kind":"rule","status":"unreviewed","summary":"input-qa-30: the press scrolls to the caret once it is released, and a pointer left or right of the text is 0 or the end whatever the scroll, so a drag or a second click on a wide value measures the text where it stood"},{"kind":"rule","status":"unreviewed","summary":"input-qa-33: a double-click uses Intl.Segmenter word rules where the browser has them; input-qa-34: a double-click in a password input selects all of it; input-qa-32: the docs say email and number only place the caret, and a right-to-left input puts the caret at the end"}],"open":["input-qa-28, -31 (the browser's own answer), -35 (a drag ignores y and does not scroll along) stay open as improvements"]} -->

**What changed.** The five small findings of QA run 9 on the press gestures.

**Why.** input-qa-29 to -34.

**Look at.** A drag and a double-click from the left padding of a value wider than the box, next to a native input.

**QA.** Run 9 passed with improvements; these fixes are covered by the battery (wide value) and unit tests.

## 2026-11-09 · v0.4.6 · Ninth component-qa run (trigger change): pass-with-improvements, input-qa-27 resolved

<!-- {"id":"input-log-19","date":"2026-11-09","version":"0.4.6","type":"docs","by":"agent","requestedBy":"qa","specVersion":"0.3.0","qa":"pass-with-improvements","breaking":false,"figma":"300:2009","stories":["Playground","Filled"],"answers":[{"entry":"input-log-18","answer":"input-qa-27 is resolved for what the ruling named, on a value that fits the box: double-click and triple-click on the left and right padding and a drag from either padding give a native input's selection (150 pairs against a native input with the same font and text inset, Chromium 153), and no document listener is left after pointerup, a release outside the page, a lost release, a second press, a right or middle press or removal mid-drag; input-qa-26 is resolved; battery 59/59, story runtime 187/0, tree sweep 28/28"}],"decisions":[{"kind":"rule","status":"unreviewed","summary":"verdict pass-with-improvements: no blocker or major; seven new minor findings (input-qa-29: a touch tap leaves the drag listeners on the document and the next swipe selects the input's text; -30: on a value wider than the box a double-click or a drag from the padding is measured after the text has scrolled to the end; -31: shift+click on the left padding extends to the end; -32: email, number and RTL have no gesture selection and the docs do not say so; -33: word boundaries by regular expression differ for decimals, apostrophes, CJK and Thai (Intl.Segmenter matches native); -34: a password double-click selects a word; -35: a drag ignores y, ends backward and is off under a scaled ancestor)"},{"kind":"tradeoff","status":"unreviewed","summary":"Storybook was served from the existing storybook-static on a port of my own and not rebuilt; the root build and test were not run (instructed); the new battery check was not mutation-proved this run; live VoiceOver not run (parked, ruling A4), live site not run (nothing pushed)"}],"open":["input-qa-29: a touch tap leaves the pointermove, pointerup and pointercancel listeners on the document until the next pointerup","input-qa-30: a value wider than the box: a drag or double-click from the padding after the first click's scroll to the end","input-qa-31: shift+click on the left padding extends to the end, as the browser does, not to the start","input-qa-32: email, number and RTL gestures: in the mini log only, not in input.mdx","input-qa-33: word boundaries by regular expression (use Intl.Segmenter)","input-qa-34: a password double-click should select all","input-qa-35: drag y, direction and a scaled ancestor","input-qa-28: the middle button, unchanged","input-qa-7: no input.sr.json (parked, ruling A4)","input-qa-14, -15, -16, -24, -25 as before"]} -->

**What changed.** Nothing in the component. `input.qa.md` has a new run on top (the earlier ones are kept below it); input-qa-26 and -27 are resolved and input-qa-29 to -35 are new. Artefacts added: `browser-battery-input-run9.txt` (59/59), `story-runtime-run9.txt` (187 entries, 0 failures), `gestures-vs-native-run9.txt` (150 pairs against a native input), `drag-listeners-run9.txt` (the listener, touch, pen, lost-release and second-press probes), `extra-run9.txt`, `text-zoom-and-scale-run9.txt`, `measure-text-zoom-run9.txt`, `ax-tree-all-stories-run9.json` (28 of 28), two wide-drag PNGs and the scripts in `artifacts/qa-scripts/`; the nine matrix PNGs were re-captured.

**Why.** Every change is checked by an agent that did not write it (08 Q14); this one follows input-log-18.

**Look at.** `artifacts/visual-wide-drag-ds-run9.png` against `visual-wide-drag-native-run9.png` (input-qa-30), and the touch block of `artifacts/drag-listeners-run9.txt` (input-qa-29).

**Decisions I made.** See the `decisions` array. All unreviewed.

**Open.** The ten in the `open` array. None blocks; input-qa-29 and -30 are small code fixes.

---

## 2026-11-09 · v0.4.6 · Double-click, triple-click and drag from the box select like a native input (input-qa-27)

<!-- {"id":"input-log-18","date":"2026-11-09","version":"0.4.6","type":"fix","by":"agent","requestedBy":"designer","specVersion":"0.3.0","qa":"pass-with-improvements","breaking":false,"figma":"300:2009","stories":["Playground"],"decisions":[{"kind":"rule","status":"unreviewed","summary":"input-qa-27 (ruled 2026-11-09): a single plain press on the box outside the native input still puts the caret at the end; a double-click selects the word, a triple-click all of it, a drag selects from the press to the pointer (measured with the input's own font), and shift+click is left to the browser. New criterion input-int-23 and a \"Pressing the box\" section in the docs"},{"kind":"rule","status":"unreviewed","summary":"the drag listeners live on the document only while the button is down, and are removed on pointerup, pointercancel, a new press or when the input leaves the page"}],"open":["input-qa-28 (the middle button) stays open as an improvement","a drag in a right-to-left input or in a type without a text selection (email, number) falls back to the end of the value"]} -->

**What changed.** The press on the box keeps the single click's caret at the end, and now gives a double-click, a triple-click and a drag what a native input gives them. Shift+click was already native.

**Why.** Cowork's ruling on input-qa-27.

**Look at.** Double-click, triple-click and drag from the padding of a filled input, next to a native one.

**QA.** Not re-run for this change (the battery compares the three gestures with a native input).

## 2026-11-09 · v0.4.5 · The press on the box scrolls to the caret and leaves shift+click alone (input-qa-26, -27)

<!-- {"id":"input-log-17","date":"2026-11-09","version":"0.4.5","type":"fix","by":"agent","requestedBy":"qa","specVersion":"0.3.0","qa":"pass-with-improvements","breaking":false,"figma":"294:1822","stories":["Playground"],"decisions":[{"kind":"rule","status":"unreviewed","summary":"input-qa-26: after placing the caret at the end the box scrolls to it (scrollLeft = scrollWidth), so a value wider than the box shows its end; a battery case presses the padding of a wide value"},{"kind":"rule","status":"unreviewed","summary":"input-qa-27: a shift+click is left to the browser (it extends a selection natively and had regressed); double-click, triple-click and press-and-drag from the padding still do not select as native does, because the press is taken over, which is the designer's call"}],"open":["input-qa-27 (the rest of the gestures) and -28 (middle button) are the designer's calls; -24 and -25 stay as ruled"]} -->

**What changed.** The box scrolls to the caret after a press on its padding, and shift+click is left to the browser.

**Why.** QA run 8.

**Look at.** Click the padding of a long value.

**QA.** Not re-run for these two small fixes.

## 2026-11-09 · v0.4.4 · Eighth component-qa run (trigger change): pass-with-improvements, input-qa-23 resolved

<!-- {"id":"input-log-16","date":"2026-11-09","version":"0.4.4","type":"docs","by":"agent","requestedBy":"qa","specVersion":"0.3.0","qa":"pass-with-improvements","breaking":false,"figma":"294:1822","stories":["Playground","Filled"],"answers":[{"entry":"input-log-15","answer":"input-qa-23 is resolved as ruled: a press on the box outside the input (left and right padding, top and bottom edge, corners, the leading icon, the F28 extender at 800 px) focuses the input with the caret at the end and selects nothing, in Chromium 153 with mouse, touch and pen events, compared with a native input in the same page; the new battery check fails without the handler"}],"decisions":[{"kind":"rule","status":"unreviewed","summary":"verdict pass-with-improvements: no blocker or major; three new minor improvements (input-qa-26: on a long value a press on the padding puts the caret at the end without scrolling to it, a defect against the ruling that no AC covers), input-qa-27: double-click, triple-click, drag and shift+click that start in the padding collapse to a caret at the end, shift+click regressed from native-like; input-qa-28: a middle-button press still selects all)"},{"kind":"tradeoff","status":"unreviewed","summary":"left padding presses end at the end where a native input's go to the start, and the right padding in RTL likewise; I recorded these as the ruling, not as findings"},{"kind":"tradeoff","status":"unreviewed","summary":"the pre-change comparison was made by switching the handler off in the loaded page with a capture listener, not by rebuilding Storybook; live VoiceOver not run (parked, ruling A4), live site not run (nothing pushed); the root test, root build, a Storybook rebuild and a package build were not run, as instructed"}],"open":["input-qa-26: a press on the padding of a long value places the caret at the end but leaves the text scrolled to the start, so the caret is off screen (fix: scrollLeft = scrollWidth after setSelectionRange)","input-qa-27: drag-select, double and triple click and shift+click that start in the padding do not select as native (the designer decides if wanted for launch)","input-qa-28: a middle-button press on the padding still selects all","input-qa-24 and -25 stay as ruled (leave)","input-qa-7: no input.sr.json (parked, ruling A4)","input-qa-14: accepted by ruling C9","input-qa-15: spec figma.readAt provenance needs a Figma session","input-qa-16: the AC says hover, the transition covers every border change"]} -->

**What changed.** Nothing in the component. `input.qa.md` has a new run on top (the earlier ones are kept below it); input-qa-23 is resolved and input-qa-26, -27 and -28 are new. Artefacts added: `browser-battery-input-run8.txt` (57/57), `story-runtime-run8.txt` (187 entries, 0 failures), `press-on-box-vs-native-run8.txt` (every path against a native input, plus the handler-off comparison), `ax-tree-all-stories-run8.json` (28 of 28), five focus and caret PNGs; the nine matrix PNGs were re-captured.

**Why.** Every change is checked by an agent that did not write it (08 Q14); this one follows input-log-15.

**Look at.** `artifacts/press-on-box-vs-native-run8.txt` (the p2 and p3 sections for the gestures that differ) and `artifacts/visual-caret-end-not-scrolled-run8.png` (the focused box showing the start of a long value with the caret at its end, off screen).

**Decisions I made.** See the `decisions` array. All unreviewed.

**Open.** The eight in the `open` array. None blocks; input-qa-26 is a small code fix, input-qa-27 is the designer's call.

---

## 2026-11-09 · v0.4.4 · A press on the box puts the caret at the end (input-qa-23)

<!-- {"id":"input-log-15","date":"2026-11-09","version":"0.4.4","type":"fix","by":"agent","requestedBy":"designer","specVersion":"0.3.0","qa":"not-run","breaking":false,"figma":"294:1822","stories":["Playground"],"decisions":[{"kind":"rule","status":"accepted","summary":"input-qa-23, ruled: a press on the box outside the native input (its padding, its edge, the leading icon) focuses the input with the caret at the end and never selects all: the mousedown is taken over so the browser's delegatesFocus does not focus the input as if by Tab; input-qa-24 and -25 are left"}],"open":["input-qa-24 and -25 stay as ruled (leave)"]} -->

**What changed.** A real press on the box's left padding or its top edge now leaves the caret after the last character, as a native input's padding does; before, it selected all the text, so the next keystroke replaced it. The battery presses at both places in Chromium.

**Why.** Cowork's ruling of 2026-11-09.

**Look at.** Click the left edge of a filled Input.

**QA.** Not re-run.

## 2026-11-06 · v0.4.3 · Seventh component-qa run (trigger change): pass-with-improvements, input-qa-21 and -22 resolved

<!-- {"id":"input-log-14","date":"2026-11-06","version":"0.4.3","type":"docs","by":"agent","requestedBy":"qa","specVersion":"0.3.0","qa":"pass-with-improvements","breaking":false,"figma":"294:1822","stories":["Playground","In A Field"],"answers":[{"entry":"input-log-13","answer":"input-qa-21 (focus() and label click keep the caret) and input-qa-22 (maxlength and minlength read like the browser) are resolved, measured against a native input in Chromium 153"}],"decisions":[{"kind":"rule","status":"unreviewed","summary":"verdict pass-with-improvements: no blocker, major or bug; three new minor improvements, input-qa-23 (a click on the box's padding or edge still selects all text), input-qa-24 (maxlength and minlength above 2^31, -0 and a numeric string set as a property differ from native), input-qa-25 (focus() before the first render does nothing, same as before the change)"},{"kind":"rule","status":"unreviewed","summary":"the battery's focus check is proved able to fail without a rebuild: removing the override from the page's prototype gives caretHost [0,2] and caretLabel [0,2,true], so the check fails exactly on the old behaviour; the maxlength check was not mutation-proved"},{"kind":"tradeoff","status":"unreviewed","summary":"live VoiceOver not run (parked, ruling A4) and the live-site smoke not run (not deployed); the root test, the Storybook test script and a Storybook rebuild were not run, as instructed; the Input battery 56/56, story runtime 98/0, a 28-case tree sweep and my own focus and attribute probes ran against a server on my own port"}],"open":["input-qa-23: a click on the box's left padding, top or bottom edge selects all the text (native: caret); same cause as input-qa-21, a different path; the designer decides whether it is wanted for launch","input-qa-24: maxlength and minlength above 2147483647, '-0' and a string set as a property differ from native; none is reachable by typing","input-qa-25: focus() in the same task as the append, before the first render, does nothing","input-qa-7: no input.sr.json (parked, ruling A4)","input-qa-14: accepted by ruling C9","input-qa-15: spec figma.readAt provenance needs a Figma session","input-qa-16: the AC says hover, the transition covers every border change"]} -->

**What changed.** Nothing in the component. `input.qa.md` has a new run on top (the earlier ones are kept below it); input-qa-21 and -22 are resolved and input-qa-23, -24 and -25 are new. Artefacts added: `browser-battery-input-run7.txt` (56/56), `story-runtime-run7.txt`, `focus-and-maxlength-run7.txt` (focus paths and a 31-value maxlength and minlength table against a native input), `focus-paths-run7.txt` (the battery's focus steps with and without the override), `focus-click-paths-run7.txt` (clicks on the box) and `ax-tree-all-stories-run7.json`; the nine matrix PNGs were re-captured.

**Why.** Every change is checked by an agent that did not write it (08 Q14); this one follows input-log-13.

**Look at.** `artifacts/focus-paths-run7.txt` (caret [0,2] without the override, [2,2] with it) and `artifacts/focus-click-paths-run7.txt` (a click on the box edge gives [0,5] where a native input gives [0,0]).

**Decisions I made.** See the `decisions` array. All unreviewed.

**Open.** The seven in the `open` array. None blocks; the three new ones are minor, and input-qa-23 is the one for the designer.

---

## 2026-11-06 · v0.4.3 · focus() keeps the caret (input-qa-21); maxlength read like the browser (input-qa-22); spec stamped 0.3.0

<!-- {"id":"input-log-13","date":"2026-11-06","version":"0.4.3","type":"fix","by":"agent","requestedBy":"designer","specVersion":"0.3.0","qa":"not-run","breaking":false,"figma":"294:1822","stories":["Playground","In A Field"],"answers":[{"entry":"input-log-12","answer":"input-qa-21 and input-qa-22 are ruled \"match native\" (Cowork, 2026-11-04) and built: focus() no longer selects all, and a leading-digit maxlength is a limit"}],"decisions":[{"kind":"rule","status":"unreviewed","summary":"focus() is forwarded to the native input (override on the host) because delegatesFocus alone selects all the text in Chromium on a script or label focus; checked in Chromium against a native input: caret [2,2] in all three paths (host.focus(), label click, native)"},{"kind":"rule","status":"unreviewed","summary":"the maxlength attribute follows the browser's non-negative integer parsing: leading whitespace and an optional plus sign are skipped, leading digits count, the rest is ignored (\"5abc\" is 5, \"3.7\" is 3, \"1e1\" is 1), no digits or a minus sign is no limit; a property set from code is cut to a whole number"},{"kind":"tradeoff","status":"unreviewed","summary":"the hardening tests that asserted the raw parsed values (-1, NaN, 2.5) were rewritten to the new parsing: -1, abc and - are null, 2.5 is now a limit of 2; they changed because the behaviour was meant to change"},{"kind":"rule","status":"unreviewed","summary":"the browser battery check for focus was written against the fixed build only; it was not run against the build before the override, so it is not proven to fail without the fix (the QA report for input-qa-21 recorded [0,2] there)"}],"open":["QA for this change has not been run yet","no input.sr.json (input-qa-7); the VoiceOver run is parked (ruling A4)","the live site for this change once it is pushed and deployed"]} -->

**What changed.** `ds-input` overrides `focus()` to focus the native input itself, so a script focus or a click on a `ds-field` label keeps the caret where it was instead of selecting all the text (input-qa-21). The `maxlength` attribute is read the way the browser reads a non-negative integer, so `"5abc"` is a limit of 5 and `"3.7"` a limit of 3 (input-qa-22); a limit set from code is cut to a whole number. `input.spec.json` is re-read at specVersion 0.3.0 (`figma.version`, `figma.readAt`); the 0.3.0 block has no other change from the spec. `input.mdx` says how the limit is read. Unit tests 149 → 155; two real-browser checks in the Input battery.

**Why.** Cowork ruled input-qa-21 and -22 "match native" on 2026-11-04.

**Look at.** The Input battery output `caretHost / caretLabel / caretNative` and the `maxlength "5abc"` line.

**QA.** Not run yet for this change. Typecheck 14/14, core tests 642, the full Storybook chain passes (Input battery 56/56).

## 2026-10-29 · v0.4.2 · Sixth component-qa run (trigger change): pass-with-improvements, minlength fixed

<!-- {"id":"input-log-12","date":"2026-10-29","version":"0.4.2","type":"docs","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"pass-with-improvements","breaking":false,"figma":"294:1822","stories":["Playground"],"answers":[{"entry":"input-log-11","answer":"input-qa-17 (minlength tooShort when typed) is resolved, verified with real keys in ds-input, inside ds-field and in ds-textarea; input-qa-18, -19 and -20 are resolved"}],"decisions":[{"kind":"rule","status":"unreviewed","summary":"verdict pass-with-improvements: no blocker, major or bug open; two new minor improvements, input-qa-21 and input-qa-22"},{"kind":"rule","status":"unreviewed","summary":"live VoiceOver not run (parked, ruling A4) and the live-site smoke not run (the tree is uncommitted and not deployed); screen-reader and visual-matrix stay under manual"},{"kind":"tradeoff","status":"unreviewed","summary":"the new battery checks were proved able to fail by running the battery against the pre-fix build served on my own port (51/54, the three expected checks fail); the Storybook test script and test-storybook were not run, the Input, Field, Textarea and story-runtime batteries ran by hand against the builder's server"}],"open":["input-qa-21: focus by label click or focus() selects all text in ds-input, a native input does not (older than this change)","input-qa-22: maxlength 3.7 or 5abc is no limit, a native input reads 3 and 5","input-qa-7: no input.sr.json (parked, ruling A4)","input-qa-14: accepted by ruling C9","input-qa-15: spec figma.readAt provenance and the stale gray/200 flag line need a Figma session","input-qa-16: the AC says hover, the transition covers every border change"]} -->

**What changed.** Nothing in the component. `input.qa.md` has a new run on top (the earlier ones are kept below it); input-qa-17 to -20 are resolved and input-qa-21 and -22 are new. Artefacts added: `minlength-live-run6.txt` (real-keys comparison with native input and textarea, live() side effects, maxlength edge values), `constraints-run6.txt`, the battery and story-runtime logs, the tree sweep and `visual-minlength-in-field-run6.png`; the nine matrix PNGs were re-captured.

**Why.** Every change is checked by an agent that did not write it (08 Q14); this one follows input-log-11.

**Look at.** `artifacts/minlength-live-run6.txt` (ds-input and ds-textarea tooShort after typing 'ab', the blocked submit, the ds-field error) and `artifacts/visual-minlength-in-field-run6.png`.

**Decisions I made.** See the `decisions` array. All unreviewed.

**Open.** The six in the `open` array. None blocks; the two new ones are minor.

---

## 2026-10-28 · v0.4.1 · minlength reports tooShort when typed; a bad limit is no limit

<!-- {"id":"input-log-11","date":"2026-10-28","version":"0.4.1","type":"fix","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"not-run","breaking":false,"figma":"294:1822","stories":["Playground"],"answers":[{"entry":"input-log-10","answer":"input-qa-17 (minlength never tooShort when typed), -18, -19 and -20 are fixed"}],"decisions":[{"kind":"rule","status":"unreviewed","summary":"the value binding is Lit's live(): the render no longer writes the typed text back into the native input, which cleared the browser's user-edited flag and with it the native tooShort (and any other check that exists only for typed text); ds-textarea had the same flaw and has the same fix"},{"kind":"tradeoff","status":"unreviewed","summary":"a length attribute that is empty, negative or not a number is no limit, as it is natively: maxlength empty used to parse as 0 and make any text too long; maxlength 0 stays a real limit of zero"},{"kind":"tradeoff","status":"unreviewed","summary":"the Playground gets controls for the seven new props, so the ACs that name it are true; the battery now types into minlength with real keys and submits, where the earlier check set .value and could not catch qa-17"}],"open":["the live VoiceOver run is parked until after launch (ruling A4)","the component-qa re-run is the next entry"]} -->

**What changed.** `ds-input` binds its value with `live()`, so rendering stops overwriting what the person typed in the native input (that write cleared the flag the browser keeps for text a person edited, and `minlength` could never report `tooShort`). A `maxlength` or `minlength` that is empty, negative or not a number is no limit. The Playground has controls for `maxlength`, `minlength`, `pattern`, `inputmode`, `min`, `max` and `step`. Same fixes in `ds-textarea`.

**Why.** input-qa-17 (major), -18, -19 and -20 from `input.qa.md` (fifth run, fail).

**Look at.** Storybook › Atoms › Input › *Playground*: set `minlength` to 3 and type "ab" inside a form with a submit button.

**Decisions I made.** See the `decisions` array, all unreviewed.

**Tokens.** None.

**QA.** To be re-run.

**Open.** See the `open` array.

---

## 2026-10-28 · v0.4.0 · Fifth component-qa run (trigger change): fail, minlength never reports tooShort

<!-- {"id":"input-log-10","date":"2026-10-28","version":"0.4.0","type":"docs","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"fail","breaking":false,"figma":"294:1822","stories":["Playground","Overview"],"answers":[{"entry":"input-log-9","answer":"the constraint props work with real keys except minlength: maxlength (standalone and in a ds-field counter), min, max, step, pattern and inputmode are confirmed; typing under minlength never gives tooShort, so one major bug (input-qa-17)"}],"decisions":[{"kind":"rule","status":"unreviewed","summary":"verdict fail: one major bug, input-qa-17 (minlength never reports tooShort for typed text, input-int-21); three minor improvements input-qa-18 to -20"},{"kind":"rule","status":"unreviewed","summary":"live VoiceOver not run (parked, ruling A4) and the live-site smoke not run (the tree is uncommitted and not deployed); screen-reader and visual-matrix stay under manual"},{"kind":"tradeoff","status":"unreviewed","summary":"the Storybook package's test script was not run as one command; test-storybook, story runtime, the Input battery and the SR matcher ran by hand against the builder's server on 6007, and the repo build was limited to the packages so storybook-static was not rewritten"}],"open":["input-qa-17 (major): minlength never produces tooShort when typed; the fix and a real-keys battery check are the builder's","input-qa-18: the battery and unit test for the constraints cannot fail on qa-17","input-qa-19: maxlength=\"\" and \"-1\" act as limits, a native input ignores them","input-qa-20: input-int-20..22 point at a Playground with no controls for the props","input-qa-7: no input.sr.json (parked, ruling A4)","input-qa-14: accepted by ruling C9","input-qa-15: spec figma.readAt provenance and the stale gray/200 flag line need a Figma session"]} -->

**What changed.** Nothing in the component. `input.qa.md` has a new run on top (the earlier ones are kept below it); input-qa-17 to -20 are new. Artefacts added: the constraint measurements with real keys (`constraints-run5.txt`), the minlength and invalid-event comparison with a native input, the tree sweep, the battery log and the over-the-limit captures; the nine matrix PNGs were re-captured.

**Why.** Every change is checked by an agent that did not write it (08 Q14); this one follows input-log-9 (the constraint props, ruling C5).

**Look at.** `artifacts/minlength-and-invalid-events-run5.txt` (native tooShort true, ds-input false after typing 'ab' into minlength 3) and `artifacts/visual-counter-input-over-light-run5.png`.

**Decisions I made.** See the `decisions` array. All unreviewed.

**Open.** The seven in the `open` array. Only input-qa-17 blocks (major): everything else in the new props works.

---

## 2026-10-28 · v0.4.0 · Constraint props: maxlength, minlength, pattern, inputmode, min, max, step

<!-- {"id":"input-log-9","date":"2026-10-28","version":"0.4.0","type":"feature","by":"agent","requestedBy":"designer","specVersion":"0.2.0","qa":"not-run","breaking":false,"figma":"294:1822","stories":["Playground"],"decisions":[{"kind":"rule","status":"unreviewed","summary":"maxlength is not given to the native input: the 08 block says typing past it is allowed, so the component computes tooLong itself and ds-field's counter shows the error (the same as Textarea)"},{"kind":"tradeoff","status":"unreviewed","summary":"min, max and step are strings (the 08 block types them string with default \"\"), so step can be \"any\", and they reach the native input only for type=number, as the block says"},{"kind":"tradeoff","status":"unreviewed","summary":"no story changed: the Playground controls do not list the new props, because the storyPlan has no story that would show them better than the Textarea counter story does"}],"open":["the live VoiceOver run is parked until after launch (ruling A4)","the component-qa run for this change is the next entry"]} -->

**What changed.** `ds-input` gains the constraint props the 08 block lists (ruling C5). `minlength`, `pattern` and `inputmode` go to the native input; `min`, `max` and `step` go to it for `type="number"` only; `maxlength` is read by `ds-field`'s counter and is not given to the native input, so typing past it is allowed and the validity is `tooLong`. Spec and acceptance criteria follow (input-int-20..22), with tests and Chromium checks.

**Why.** Ruling C5, built with the Field counter.

**Look at.** Storybook › Atoms › Field › *With Counter*, the third field (a 12-character nickname).

**Decisions I made.** See the `decisions` array, all unreviewed.

**Tokens.** None.

**QA.** Not re-run yet; the unit suite (143) and the Chromium battery (51) pass.

**Open.** See the `open` array.

---

## 2026-10-28 · v0.3.1 · Fourth component-qa run (trigger change): pass-with-improvements, rulings A1 and A2 confirmed

<!-- {"id":"input-log-8","date":"2026-10-28","version":"0.3.1","type":"docs","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"pass-with-improvements","breaking":false,"figma":"294:1822","stories":["Hover","Overview","Filled"],"answers":[{"entry":"input-log-7","answer":"input-qa-3 and input-qa-6 are resolved: hover against filled measures 1.99:1 light and 1.54:1 dark; Input transitions border-color over 120 ms with the same easing as Select and Button and instantly under reduced motion; the focus ring and the filled border do not flicker; the forced Hover and Focus cells settle on the right tokens"}],"decisions":[{"kind":"rule","status":"unreviewed","summary":"verdict pass-with-improvements: no bug, blocker or major; two new minor improvements (input-qa-15 spec figma.readAt not moved and a stale gray/200 flag, input-qa-16 AC and spec say hover while every border change transitions)"},{"kind":"tradeoff","status":"unreviewed","summary":"Storybook was built with storybook build into a scratch directory and served on my own port, not bun run build in the repo root, so the working tree was left alone; the Storybook test script was not run as one command"},{"kind":"tradeoff","status":"unreviewed","summary":"the live-site layer is not run (Claude in Chrome not connected); a headless Chromium read of the deployed Filled story is recorded as a substitute, not as the layer"}],"open":["input-qa-7: no input.sr.json for the held VoiceOver layer (parked until after launch)","input-qa-14: a keypress listener that cancels Enter stops a native input's submit but not ds-input's","input-qa-15: input.spec.json figma.readAt is still 2026-10-27T22:17:50Z after the spec changed; the 08 block's gray/200 flag line is stale","input-qa-16: input-trn-1 and motion[0] describe default to hover; the transition covers every border change"]} -->

**What changed.** Nothing in the component. `input.qa.md` has a new run on top (the earlier ones are kept below it); input-qa-3 and input-qa-6 are marked resolved; input-qa-15 and -16 are new. Artefacts added: the border-transition frame samples, the transition parity with Select and Button, the forced-cells check, the recomputed contrast numbers and two hover-against-filled crops; the nine matrix PNGs and the tree sweep were re-captured.

**Why.** Every change is checked by an agent that did not write it (08 Q14); this one follows input-log-7 (rulings A1 and A2).

**Look at.** `packages/core/src/input/artifacts/visual-hover-vs-filled-dark.png` and `-light.png`, and `motion-transition-run4.txt`.

**Decisions I made.** See the `decisions` array. All unreviewed.

**Open.** The four in the `open` array. input-qa-16 is a wording choice for Cowork or you; input-qa-15 needs a session with the Figma MCP.

## 2026-10-28 · v0.3.1 · Input animates its border, and the hover alias follows the tokens

<!-- {"id":"input-log-7","date":"2026-10-28","version":"0.3.1","type":"fix","by":"agent","requestedBy":"designer","specVersion":"0.2.0","qa":"not-run","breaking":false,"figma":"294:1822","stories":["Hover","Overview"],"answers":[{"entry":"input-log-4","answer":"input-qa-6 is settled by Cowork's ruling A2: Input and Select both animate their border, so Input now does"}],"decisions":[{"kind":"rule","status":"accepted","summary":"Input transitions border-color over duration/fast with easing/standard, 0 ms under reduced motion, as Button and Select (Cowork's ruling A2, 2026-10-27; the 08 block says so)"},{"kind":"rule","status":"accepted","summary":"the hover border aliases color/foreground/strong for input, select and textarea, and color/border/emphasis dark is gray/300 (ruling A1): hover against has-value is now 1.99:1 light and 1.54:1 dark"}],"open":["the 08 block's props maxlength, minlength, pattern, inputmode, min, max and step are not built yet; they come with the Field counter (ruling C5)","the semantic-gap flag in the 08 block still says color/border/emphasis dark is gray/200; it is gray/300 now","no input.sr.json exists for the held VoiceOver layer (input-qa-7); Alfredo parked the pass until after launch"]} -->

**What changed.** `ds-input` transitions its border over `duration/fast` with `easing/standard` (0 ms under reduced motion), as Select and Button do. The spec's motion, `input-trn-1` and `input-a11y-12`, the tests, the docs page and the Chromium battery follow (the battery now waits out the 120 ms before it samples a border). The spec's hover token is `color/foreground/strong`, from the 2026-10-28 token sync.

**Why.** Cowork's rulings A1 and A2 on the open needs.

**Look at.** Storybook › Atoms › Input › *Hover*: move the pointer over a filled input; in dark mode the hover border is now visibly brighter than the filled one.

**QA.** Not re-run yet.

## 2026-10-27 · v0.1.2 · Third component-qa run (trigger change): pass-with-improvements, six fixes confirmed, screen-reader layer held

<!-- {"id":"input-log-6","date":"2026-10-27","version":"0.1.2","type":"docs","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"pass-with-improvements","breaking":false,"figma":"294:1822","stories":["Overview","In A Field"],"answers":[{"entry":"input-log-5","answer":"input-qa-8, -9, -10, -11, -12 and -13 confirmed fixed: Enter clicks the default button once and a cancelled click or keydown stops the submit, as a native input (23 of 24 scenarios identical in Chromium); the battery's Enter checks fail on four mutants; input-int-15 names focus; the Overview empty cells say Placeholder; the changeset names the fixes"}],"decisions":[{"kind":"rule","status":"unreviewed","summary":"verdict pass-with-improvements: no bug, blocker or major; one new minor improvement (input-qa-14, a cancelled Enter keypress does not stop the submit while it does for a native input)"},{"kind":"rule","status":"unreviewed","summary":"the click's isTrusted (true natively, false for submitter.click()) is recorded in the report as a limit no script can remove, not as a finding"},{"kind":"tradeoff","status":"unreviewed","summary":"the Storybook package's test script was not run as one command because it serves on the fixed port 6007 that the parallel Select QA run may use; its steps ran against my own port, and the live VoiceOver and live-site layers stay not run"}],"open":["input-qa-3: hover border against the filled border is 1.36:1 light and 1.13:1 dark (design call)","input-qa-6: Input has no hover transition and Select does (design call)","input-qa-7: no input.sr.json for the held VoiceOver layer","input-qa-14: a keypress listener that cancels Enter stops a native input's submit but not ds-input's"]} -->

**What changed.** Nothing in the component. `input.qa.md` has a new run on top (the second and first are kept below it); input-qa-8 to -13 are marked resolved. Artefacts added: `enter-native-vs-ds-input-run3.txt` (24 Enter scenarios, native against ds-input) and `battery-enter-checks-vs-mutants-run3.txt`; the nine matrix PNGs were re-captured.

**Why.** Every change is checked by an agent that did not write it (08 Q14); this one follows input-log-5.

**Look at.** Storybook › Atoms › Input › *Overview*, both modes: the empty cells say Placeholder, so default, hover and disabled differ from their has-value twin by their text. `artifacts/enter-native-vs-ds-input-run3.txt`: 23 of 24 identical to a native input.

**Decisions I made.** See the `decisions` array. All unreviewed.

**Open.** The four in the `open` array; qa-3 and qa-6 are the designer's. New and minor: qa-14.

## 2026-10-27 · v0.1.2 · Enter behaves like a native input's, and the QA record catches up

<!-- {"id":"input-log-5","date":"2026-10-27","version":"0.1.2","type":"fix","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"not-run","breaking":false,"figma":"294:1822","stories":["Overview"],"answers":[{"entry":"input-log-4","answer":"input-qa-8, -9, -10, -11, -12 and -13 are fixed"}],"decisions":[{"kind":"tradeoff","status":"unreviewed","summary":"Enter now clicks the form's default button instead of calling requestSubmit(button), so the button's handlers run and can cancel the submit, and the submit is dropped when a listener cancelled the keydown, both as for a native input (input-qa-8, -9)"}],"open":["the hover border against the has-value border is 1.36:1 in light and 1.13:1 in dark (input-qa-3, designer call)","Input has no transition while Select animates its border (input-qa-6, designer call)","no input.sr.json exists for the held VoiceOver layer (input-qa-7)"]} -->

**What changed.** Enter clicks the default button (its handlers run and can cancel the submit) and is ignored when a listener cancelled the keydown; the Overview's empty cells show "Placeholder" so they differ from the cells with a value; input-int-15 now names keyboard focus in `input.ac.md`; the battery's Enter check reads the submitter, the order and the click, and two new checks cover the cancelling cases; the changeset names the fixes.

**Why.** input-qa-8 to -13 of the second `component-qa` run.

**Look at.** Storybook › Atoms › Input › *Overview*: the empty cells now say Placeholder.

**QA.** Not re-run yet.

## 2026-10-27 · v0.1.1 · Second component-qa run (trigger change): pass-with-improvements, four fixes confirmed, screen-reader layer held

<!-- {"id":"input-log-4","date":"2026-10-27","version":"0.1.1","type":"docs","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"pass-with-improvements","breaking":false,"figma":"294:1822","stories":["Overview","Disabled","Types","In A Field"],"answers":[{"entry":"input-log-3","answer":"input-qa-1, -2, -4 and -5 confirmed fixed in the browser (33 Overview cells; Enter measured against a native input; focused disabled border; no spin buttons); two differences from a native input on Enter remain as input-qa-8 and -9"}],"decisions":[{"kind":"rule","status":"unreviewed","summary":"verdict pass-with-improvements: no bug open, no blocker or major; six new minor improvements (input-qa-8 to -13)"},{"kind":"rule","status":"unreviewed","summary":"live VoiceOver stays not run (held for the designer) and the live-site smoke not run (d17958b not deployed); screen-reader and visual-matrix stay under manual"},{"kind":"tradeoff","status":"unreviewed","summary":"resolved findings stay in the qa.md front matter with their first-run text and a Resolved note, as the Field report does, so the history is in one file; the first run is kept below the new one"}],"open":["input-qa-3: hover border against the filled border is 1.36:1 light and 1.13:1 dark (design call)","input-qa-6: Input has no hover transition and Select does (design call)","input-qa-7: no input.sr.json for the held VoiceOver layer","input-qa-8: Enter does not click the default button, so a click handler or preventDefault on it is bypassed","input-qa-9: a consumer preventDefault on Enter keydown does not stop the submit","input-qa-10: the battery check for the order of ds-change and submit cannot fail","input-qa-11: input-int-15 in the ACs does not mention focus","input-qa-12: Overview empty and filled cells share one text, so disabled and disabled with a value look the same","input-qa-13: the fix commit added no Changeset"]} -->

**What changed.** Nothing in the component. `input.qa.md` has a new run on top; the first run is kept below it. Artefacts added: the Enter comparison against a native input, the focused-disabled and number-hover captures.

**Why.** Every change is checked by an agent that did not write it (08 Q14); this one follows input-log-3.

**Look at.** `packages/core/src/input/artifacts/`: the nine matrix PNGs (all 33 cells), `enter-native-vs-ds-input.txt` and `visual-disabled-focused-light.png`.

**Decisions I made.** See the `decisions` array. All unreviewed.

**Open.** The nine in the `open` array; qa-3 and qa-6 are the designer's.

## 2026-10-27 · v0.1.1 · Four of the first QA run's findings fixed

<!-- {"id":"input-log-3","date":"2026-10-27","version":"0.1.1","type":"fix","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"not-run","breaking":false,"figma":"294:1822","stories":["Overview"],"answers":[{"entry":"input-log-2","answer":"input-qa-1, -2, -4 and -5 are fixed; -3, -6 and -7 are left open (designer calls and a missing scenario file)"}],"decisions":[{"kind":"rule","status":"unreviewed","summary":"a focused disabled input keeps the ring but shows the disabled border: the focus border rule now excludes .is-disabled, because precedence[0] says disabled wins over every other state (input-qa-4)"},{"kind":"rule","status":"unreviewed","summary":"Enter submits like a native input: through the form's default button when there is one, otherwise only when the form has at most one text field, and after the native change so ds-change precedes the submit; formaction and formnovalidate on the button are honoured because the button is the submitter (input-qa-2)"},{"kind":"tradeoff","status":"unreviewed","summary":"the Overview now draws every Figma matrix cell, 11 a size, 33 in all: each state with and without a value, read-only only with one (input-qa-1)"}],"open":["the hover border against the has-value border is 1.36:1 in light and 1.13:1 in dark (input-qa-3, designer call)","Input has no transition while Select animates its border (input-qa-6, designer call)","no input.sr.json exists for the held VoiceOver layer (input-qa-7)"]} -->

**What changed.** `ds-input.ts`, the Overview story, the unit tests and the Chromium battery. The Overview draws all 33 matrix cells (it drew 21); a focused disabled input shows the disabled border and keeps the ring; the browser's number spin buttons are hidden, as the code comment already said; Enter submits the form the way a native input does (default button as submitter, no submit for two fields with no button, after `ds-change`).

**Why.** input-qa-1, -4, -5 and -2 of the first `component-qa` run.

**Look at.** Storybook › Atoms › Input › *Overview*, both modes; type a number into the Types story's Quantity field and hover it.

**Decisions I made.** See the `decisions` array. All unreviewed.

**QA.** Not re-run yet; the run follows with trigger `change`.

**Open.** The three that are the designer's: see the `open` array.

## 2026-10-27 · v0.1.1 · First component-qa run: pass-with-improvements, screen-reader layer held

<!-- {"id":"input-log-2","date":"2026-10-27","version":"0.1.1","type":"docs","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"pass-with-improvements","breaking":false,"figma":"294:1822","stories":["Overview"],"decisions":[{"kind":"rule","status":"unreviewed","summary":"verdict pass-with-improvements: one minor bug (Overview draws 21 of the 33 matrix cells) and six improvements; no blocker or major"},{"kind":"rule","status":"unreviewed","summary":"live VoiceOver is recorded as not run (held for the designer) and the live-site smoke as not run (commit not deployed); screen-reader and visual-matrix stay under manual"},{"kind":"tradeoff","status":"unreviewed","summary":"the 33 Figma variant ids were checked against the recorded component properties, not against node 294:1822, because the QA session had no Figma tools"}],"open":["input-qa-1 (minor): Overview does not draw hover, focus and error with a value, or an empty disabled","input-qa-2: Enter submits through requestSubmit() with no submitter, before ds-change, and in multi-field forms with no submit button where a native input would not","input-qa-3: hover border against the filled border is 1.36:1 light and 1.13:1 dark (design call)","input-qa-4: a focused disabled input shows the focus border, not the disabled one (design call)","input-qa-5: type=number shows the browser's spin buttons beside the clear button","input-qa-6: Input has no hover transition and Select does","input-qa-7: no input.sr.json for the held VoiceOver layer"]} -->

**What changed.** First QA run on the Input build (999d30b, trigger `build`). Nothing in the component changed; `input.qa.md` and its artefacts were added.

**Why.** Every build is checked by an agent that did not write it (08 Q14).

**Look at.** `packages/core/src/input/input.qa.md` and `artifacts/`: the Overview matrix at three devices in both modes, the 320 px and 200 % captures, `ax-tree-all-stories.json` (all 14 stories, both modes, one named control each, no repeated name) and `visual-number-hover-spinner.png`.

**Decisions I made.** See the `decisions` array: the verdict, the two layers that did not run, and the Figma variant ids checked against the recording only. All unreviewed.

**Open.** The seven findings in the `open` array. Two are yours to rule on: the hover contrast in dark (qa-3) and whether a focused disabled input shows the focus border (qa-4).

---

## 2026-10-27 · v0.1.0 · Input: a styled native text input, three sizes, a leading icon and a clear button

<!-- {"id":"input-log-1","date":"2026-10-27","version":"0.1.0","type":"feature","by":"agent","requestedBy":"designer","specVersion":"0.2.0","qa":"not-run","breaking":false,"figma":"294:1822","stories":["Playground","Small","Medium","Large","Hover","Focus","Filled","Disabled","Read Only","Error","With Leading Icon","Types","In A Field","Overview"],"decisions":[{"kind":"rule","status":"unreviewed","summary":"component-spec.schema.json stateModel.variant.values gains read-only so the spec can say what the 08 block says (kickoff-log-22, AGENTS 0.1.22); the alternative was to leave it out of the state model while the matrix lists it"},{"kind":"rule","status":"unreviewed","summary":"Has value is a Figma-only axis and the schema has no documentationAxes field, so it is stateModel.booleans[has-value] with the 08 note and matrix[].booleans on the 15 cells where it is true; no schema change"},{"kind":"tradeoff","status":"unreviewed","summary":"the component has no transition, as the 08 block says (reducedMotion: no motion of its own); Select animates its border over duration/fast, so the two differ. I copied Select's transition first, noticed it contradicted the spec and removed it"},{"kind":"tradeoff","status":"unreviewed","summary":"Enter calls form.requestSubmit() itself: a native input submits its form on Enter, but inside a form-associated custom element's shadow root the browser does not, and the real-Chromium battery proves the submit and the required and type-mismatch blocks"},{"kind":"tradeoff","status":"unreviewed","summary":"the F28 extender is inset by the border width as well: the border is on .root, outside the padding box the extender is positioned in, so without it the hit area was 42 px, not 44 (found by the Chromium battery, fixed)"},{"kind":"taste","status":"unreviewed","summary":"the clear button has the F13a-style 3 px ring on keyboard focus and no hover or pressed fill, because the 08 block gives it no tokens for either"}],"open":["the dark-mode hover border (foreground/default) against the has-value border (border/emphasis) is 1.13:1, so hovering a filled input in dark mode barely changes; light is 1.36:1 (design call)","pattern, min, max, step, minlength and maxlength are not in the spec, so the component has no props for them; type-mismatch and bad-input validity pass through from the native input","17 textarea/* and 2 field/counter/* tokens came in with the sync and nothing uses them yet","ds-icon has no mail glyph, so the With Leading Icon story uses search","the live VoiceOver run is held; no field.sr.json equivalent exists for Input yet"]} -->

**What changed.** New component `ds-input` (React `Input`), the fifth through the Figma → spec → build → test pipeline and the first of the 18 launch components. A native `<input>` in the shadow root with `type`, `name`, `autocomplete`, `placeholder`, `value`, `required`, `disabled` (aria-disabled, R8), `readonly`, `invalid`, a decorative `leading` slot and a real clear button. It fires `ds-input`, `ds-change` and `ds-clear`, is form-associated (Enter submits, required and type mismatch block the form) and is wired by `ds-field` like `ds-select`. Spec 0.2.0, Figma node 294:1822, handoff 300:1854.

**Why.** Batch A of the launch plan, and the control every text form needs; Field was built to wrap it.

**Look at.** Storybook › Atoms › Input: *Playground*, the three sizes, *Hover* and *Focus* (forced), *Filled*, *Disabled*, *Read Only*, *Error*, *With Leading Icon*, *Types*, *In A Field* and *Overview*, both modes. Tab through *Filled*: input, then the clear button, then out.

**Decisions I made.** See the `decisions` array. The first two are about the spec's vocabulary (a schema value for read-only, and Has value as a Figma-only axis); the third is a difference from Select you may want to settle. All unreviewed.

**Tokens.** The 15 `input/*` tokens and `color/border/emphasis` were synced in 8f8af6c; nothing else changed. No colour literal, no raw `px` outside the `calc(… * 1px)` wrapper.

**Tests.** 127 unit tests (one `describe` per testable criterion, 43 of 53 criteria, mutation-tested with 10 mutations, all killed) and 42 real-Chromium checks (`verify-input-browser.mjs`), forced typecheck, build and test green. QA: not run yet.

**Open.** See the `open` array.
