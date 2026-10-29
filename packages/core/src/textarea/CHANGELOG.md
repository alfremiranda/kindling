## 2026-10-29 · v0.1.2 · Third component-qa run: pass with improvements, live() fix confirmed

<!-- {"id":"textarea-log-6","date":"2026-10-29","version":"0.1.2","type":"docs","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"pass-with-improvements","breaking":false,"figma":"303:2284","stories":["Playground","In A Field","With Counter"],"answers":[{"entry":"textarea-log-5","answer":"the component-qa re-run for the live() fix: with real keys a minlength of 3 reports tooShort for \"ab\" (native message, submit blocked, also in a ds-field), typed text and caret are never rewritten, empty/negative/non-numeric length attributes are no limit while maxlength=\"0\" stays a limit, and the Field counter still counts typing, going past the limit, form.reset() and values set from code; textarea-qa-3 is closed; verdict pass-with-improvements"}],"decisions":[{"kind":"rule","status":"unreviewed","summary":"verdict pass-with-improvements: no blocker or major; only textarea-qa-2 (native scroll sliver, the designer's call) stays open"},{"kind":"tradeoff","status":"unreviewed","summary":"Storybook was not rebuilt in this run (the caller's server and a concurrent Input QA read storybook-static; its index is newer than the component sources); typecheck, the other builds, the unit suites and the batteries were run forced or by hand against that server"},{"kind":"rule","status":"unreviewed","summary":"live VoiceOver (ruling A4), the live-site smoke (not deployed) and the Figma 08 block (no Figma tool) are recorded as not run; screen-reader and visual-matrix stay under manual"}],"open":["textarea-qa-2 (improvement): native scroll sliver under the bottom padding; the designer's call","the live VoiceOver run is parked until after launch (ruling A4)","the live-site smoke runs after the commit and a green storybook-deploy","visual-matrix acceptance is the designer's"]} -->

**What changed.** Third QA run (trigger `change`) on the uncommitted tree on top of 6ed6d2e. No component code changed; `textarea.qa.md` has run 3 on top of runs 2 and 1, with new artefacts (`*-run3.*`, `visual-r3-*`).

**Why.** The `live()` value binding, the length-attribute handling and the In A Field label changed (textarea-log-5); an agent that did not write them re-checks it (08 Q14).

**Look at.** `qa-behaviour-run3.txt` (39 checks with real keys: minlength, caret, reset, value from code, length attributes, the Field counter), `visual-r3-minlength-in-field-after-submit.png`, `visual-r3-in-a-field-light-320.png` (second field now "Where to leave it") and `ax-tree-all-stories-run3.json`.

**Decisions I made.** See the `decisions` array; all unreviewed.

**Open.** textarea-qa-2 is yours to rule on; the VoiceOver run is parked (A4).

---

## 2026-10-28 · v0.1.2 · minlength reports tooShort when typed; In A Field labels

<!-- {"id":"textarea-log-5","date":"2026-10-28","version":"0.1.2","type":"fix","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"not-run","breaking":false,"figma":"303:2284","stories":["Playground"],"answers":[{"entry":"input-log-10","answer":"the minlength flaw QA found in ds-input (input-qa-17) was in ds-textarea too and is fixed the same way"}],"decisions":[{"kind":"rule","status":"unreviewed","summary":"the value binding is Lit's live(), so rendering never writes typed text back into the native textarea and the native tooShort works; empty, negative or non-numeric length attributes are no limit; the battery types into minlength with real keys and submits"},{"kind":"tradeoff","status":"accepted","summary":"textarea-qa-3 is fixed: the second In A Field field is labelled Where to leave it, so the two controls no longer share a name"}],"open":["the live VoiceOver run is parked until after launch (ruling A4)","the component-qa re-run is the next entry"]} -->

**What changed.** `ds-textarea` binds its value with `live()` (the same flaw as `ds-input`, input-qa-17: the render overwrote typed text and `minlength` could never report `tooShort`), and an empty, negative or non-numeric `maxlength` or `minlength` is no limit. The *In A Field* story's second field is labelled "Where to leave it" (textarea-qa-3).

**Why.** input-qa-17 found it in Input and named Textarea as likely; textarea-qa-3.

**Look at.** Storybook › Atoms › Textarea › *In A Field*.

**Decisions I made.** See the `decisions` array.

**Tokens.** None.

**QA.** To be re-run.

**Open.** See the `open` array.

---

## 2026-10-28 · v0.1.1 · Second component-qa run: pass with improvements, Rows fix confirmed

<!-- {"id":"textarea-log-4","date":"2026-10-28","version":"0.1.1","type":"docs","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"pass-with-improvements","breaking":false,"figma":"303:2284","stories":["Rows","In A Field","With Counter","Overview"],"answers":[{"entry":"textarea-log-3","answer":"the component-qa re-run for the Rows fix: textarea-qa-1 is closed, measured in Chromium (Rows figures and textareas are both 240 px, no overlap, no sideways scroll at 1440, 834, 390 and 320 px in light and dark; every one of the 14 stories fits 320 px in both modes); verdict pass-with-improvements"}],"decisions":[{"kind":"rule","status":"unreviewed","summary":"verdict pass-with-improvements: no blocker or major left; textarea-qa-2 (native scroll sliver, left for the designer on purpose) stays open and textarea-qa-3 is new (In A Field has two fields both labelled Delivery notes)"},{"kind":"tradeoff","status":"unreviewed","summary":"run-1 artefacts that showed the bug are kept as *-run1-bug.png and visual-summary-run1.json; run-2 captures carry an r2 or run2 name, and the textarea.qa.md of run 1 is kept below the new run"},{"kind":"tradeoff","status":"unreviewed","summary":"the storybook test script was again run by hand in pieces against the caller's server on 6007, and the live VoiceOver, live-site and Figma-block checks stay not run (ruling A4, not deployed, no Figma tool)"}],"open":["textarea-qa-2 (improvement): native scroll sliver under the bottom padding; the designer's call","textarea-qa-3 (improvement): In A Field has two fields named Delivery notes; rename the second or keep it","the live VoiceOver run is parked until after launch (ruling A4)","the live-site smoke runs after the commit and a green storybook-deploy","visual-matrix acceptance is the designer's"]} -->

**What changed.** Second QA run (trigger `change`) on the uncommitted tree on top of 6ed6d2e. Nothing in the component or stories changed; `textarea.qa.md` now has run 2 on top and run 1 below, with new artefacts (`*-r2-*`, `*-run2.*`).

**Why.** The Rows story was fixed after the first run (textarea-log-3); an agent that did not write it re-checks it (08 Q14).

**Look at.** `visual-r2-rows-light-desktop.png` and `visual-r2-rows-light-320.png` (four whole boxes, no overlap), `qa-rows-320-run2.txt` (every story at 320 px, both modes), and the run-1 bug images kept as `*-run1-bug.png` for comparison.

**Decisions I made.** See the `decisions` array; all unreviewed.

**Open.** textarea-qa-2 is yours to rule on; textarea-qa-3 is a one-word story fix if you want it.

---

## 2026-10-28 · v0.1.1 · Rows story fixed after the first QA run

<!-- {"id":"textarea-log-3","date":"2026-10-28","version":"0.1.1","type":"fix","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"not-run","breaking":false,"figma":"303:2284","stories":["Rows","With Counter"],"answers":[{"entry":"textarea-log-2","answer":"textarea-qa-1 is fixed: the Rows story sizes its textareas to their figures and the figure column can shrink; textarea-qa-2 is native scroll behaviour and left for the designer"}],"decisions":[{"kind":"tradeoff","status":"unreviewed","summary":"the Chromium battery now opens every Textarea story at 320 px and fails on sideways scroll or a control wider than its figure, so a story like Rows cannot pass unseen again"},{"kind":"tradeoff","status":"unreviewed","summary":"the second With Counter field is renamed \"Gate and directions\" so the two controls in the story do not share an accessible name"}],"open":["textarea-qa-2: with more text than rows, the next line shows through the bottom padding where the border cuts it (native scroll behaviour); the designer's call","the live VoiceOver run is parked until after launch (ruling A4)","the component-qa re-run is the next entry"]} -->

**What changed.** `textarea.stories.ts` only: the *Rows* story's four textareas were 320 px wide inside 240 px figures, so they overlapped and the page scrolled sideways at 320 px (SC 1.4.10). They now fill their figures and the figure column can shrink. The *With Counter* story's second field has its own label. `verify-textarea-browser.mjs` opens every Textarea story at 320 px.

**Why.** textarea-qa-1 (major, story only). No component code changed.

**Look at.** Storybook › Atoms › Textarea › *Rows* at desktop width and at 320 px.

**Decisions I made.** See the `decisions` array.

**Tokens.** None.

**QA.** To be re-run.

**Open.** See the `open` array.

---

## 2026-10-28 · v0.1.0 · First component-qa run: fail (one major in the Rows story), screen-reader layer parked

<!-- {"id":"textarea-log-2","date":"2026-10-28","version":"0.1.0","type":"docs","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"fail","breaking":false,"figma":"303:2284","stories":["Rows","Overview","In A Field","With Counter"],"answers":[{"entry":"textarea-log-1","answer":"the component-qa run for this build: verdict fail on one major finding in the Rows story (textarea-qa-1); the component itself passed the unit suite (787 across core, figma and theme plus the Storybook runner), the builder's Chromium battery 61/61, an independent full-tree check of all 14 stories, axe 0 in both modes, contrast, keyboard, reduced motion and the 33-cell Overview in both modes at three devices"}],"decisions":[{"kind":"rule","status":"unreviewed","summary":"verdict fail: one major bug (textarea-qa-1, the Rows story draws 320 px textareas in 240 px figures, they overlap and the page scrolls 20 px sideways at 320 px, SC 1.4.10) and one improvement (textarea-qa-2); the component is not at fault and every other story is clean"},{"kind":"rule","status":"unreviewed","summary":"live VoiceOver is recorded as not run (parked, ruling A4) and the live-site smoke as not run (the build is uncommitted, the deployed Storybook has no Textarea); screen-reader and visual-matrix stay under manual"},{"kind":"tradeoff","status":"unreviewed","summary":"the Storybook package's test script was run by hand in pieces (test-storybook, verify-story-runtime, verify-textarea-browser, verify-visual) because it starts its own server on port 6007, which was in use by the caller's; bun run build --force did rebuild storybook-static in place"},{"kind":"tradeoff","status":"unreviewed","summary":"the Figma 08 block was not re-read against the spec because the QA session had no Figma tool; figma-properties.json records a date, not a time, so readAt ordering cannot be shown and no drift is reported"}],"open":["textarea-qa-1 (major): the Rows story overlaps its own boxes and scrolls sideways at 320 px; story-only fix, then a re-run","textarea-qa-2 (improvement): with more text than rows, the next line shows sliced through the bottom padding; the designer's call","the live VoiceOver run is parked until after launch (ruling A4); no textarea.sr.json exists yet","the live-site smoke runs after the commit and a green storybook-deploy","visual-matrix acceptance is the designer's"]} -->

**What changed.** First QA run on the Textarea build (uncommitted, on top of 6ed6d2e, trigger `build`). Nothing in the component changed; `textarea.qa.md` and its artefacts were added.

**Why.** Every build is checked by an agent that did not write it (08 Q14).

**Look at.** `packages/core/src/textarea/textarea.qa.md` and `artifacts/`: the Overview matrix at three devices in both modes, `visual-rows-light-desktop.png` (the bug: the boxes overlap), `visual-rows-light-320.png`, the 320 px and 200 % captures of In A Field and With Counter, and `ax-tree-all-stories.json` (all 14 stories, one named textbox each, no repeated name).

**Decisions I made.** See the `decisions` array: the verdict, the two layers that did not run, the Storybook test script run in pieces, and the Figma block not re-read. All unreviewed.

**Open.** textarea-qa-1 (major, story-only) must be fixed and the run repeated before the component is done; textarea-qa-2 is yours to rule on.

---

## 2026-10-28 · v0.1.0 · Textarea: a styled native multi-line input, three sizes, height from rows

<!-- {"id":"textarea-log-1","date":"2026-10-28","version":"0.1.0","type":"feature","by":"agent","requestedBy":"designer","specVersion":"0.2.0","qa":"not-run","breaking":false,"figma":"303:2284","stories":["Playground","Small","Medium","Large","Hover","Focus","Filled","Disabled","Read Only","Error","Rows","In A Field","With Counter","Overview"],"decisions":[{"kind":"tradeoff","status":"unreviewed","summary":"the box height is rows × line-height + 2 × the Semantic vertical padding (76 / 88 / 96 at rows 3, the Figma drawing): Figma draws its stroke inside the padding, so the component's vertical padding is the Semantic value less the 1px border, and the Chromium battery measures the three heights"},{"kind":"tradeoff","status":"unreviewed","summary":"a floor of size/touch/target (min-block-size) keeps a textarea at least 44 tall: the 08 block says every size is taller than 44 at rows >= 2, and the floor makes rows = 1 or a drag-short resize hold it too (SC 2.5.8); the block does not ask for it"},{"kind":"rule","status":"unreviewed","summary":"maxlength is not given to the native textarea, because the 08 block says typing past it is allowed; the component computes tooLong itself (the native tooLong would never fire without the attribute) and its message copies the browser's wording"},{"kind":"rule","status":"accepted","summary":"Enter is not intercepted: a native textarea adds a line, and the component has no key handler (ruling C9; the Chromium battery presses Enter inside a real form)"},{"kind":"taste","status":"unreviewed","summary":"the grip is not a part and has no style: the browser draws it and the 08 block's textarea/icon/* tokens only colour the Figma stand-in, so those two tokens are unused in code (the spec lists them under part grip)"}],"open":["the live VoiceOver run is parked until after launch (ruling A4); no textarea.sr.json exists","the component-qa run for this build is the next entry","Code Connect Tier 2 is parked (ruling C6)"]} -->

**What changed.** New component `ds-textarea` (React `Textarea`), the second of the 18 launch components through the Figma → spec → build → test pipeline after Input. A native `<textarea part="root">` in the shadow root with `rows`, `maxlength`, `minlength`, `name`, `autocomplete`, `placeholder`, `value`, `required`, `disabled` (aria-disabled, R8), `readonly` and `invalid`. It fires `ds-input` and `ds-change`, is form-associated (Enter adds a line and never submits; required blocks the form), has a vertical resize grip (none while disabled or read-only) and is wired by `ds-field` like Input and Select. Spec 0.2.0, Figma node 303:2284, handoff 316:2348.

**Why.** Batch A of the launch plan: the control for free text, and the one the new Field counter counts.

**Look at.** Storybook › Atoms › Textarea: *Playground*, the three sizes, *Hover* and *Focus* (forced), *Filled*, *Disabled*, *Read Only*, *Error*, *Rows*, *In A Field*, *With Counter* and *Overview* (33 captioned cells), both modes. Type past the limit in *With Counter* and watch the field.

**Decisions I made.** See the `decisions` array; four are unreviewed. The ones to look at: the height arithmetic (it matches the Figma drawing to the pixel, and it is why the padding looks 1px short in the code) and the 44px floor.

**Tokens.** 15 `textarea/*` tokens (synced 2026-10-28): 13 painted; `textarea/icon/default` and `/disabled` colour only the Figma grip stand-in.

**QA.** Not run yet; the unit suite (79), the Chromium battery (61) and the drift test pass.

**Open.** See the `open` array.
