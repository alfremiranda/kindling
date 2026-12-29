## 2026-12-29 · v0.2.1 · QA run 7: corner token

<!-- {"id":"textarea-log-18","date":"2026-12-29","version":"0.2.1","type":"docs","by":"qa","requestedBy":"qa","specVersion":"0.3.0","qa":"pass-with-improvements","breaking":false,"figma":"303:2284","stories":[],"answers":[{"entry":"textarea-log-17","answer":"Verified: with radius/control 9999 and radius/control-multiline 20 the Textarea computes 20px corners on an 88px box. Tests, axe and visual matrix pass. VoiceOver and live smoke not run."}],"decisions":[],"open":["textarea-qa-8: log 17 lacks decisions and open","VoiceOver and live smoke not run"]} -->

**What changed.** QA only: run 7 of the radius/control-multiline change. Verdict pass-with-improvements.

## 2026-12-29 · v0.2.1 · Textarea stays a rounded box under Playful

<!-- {"id":"textarea-log-17","date":"2026-12-29","version":"0.2.1","type":"fix","by":"agent","requestedBy":"designer","specVersion":"0.3.0","qa":"not-run","breaking":false,"figma":"303:2284","stories":[],"answers":[],"decisions":[],"open":["Alert, Toast, Dialog and Accordion item still use radius/control and can pill under Playful"]} -->

**What changed.** The corners now use the new semantic token `radius/control-multiline` (alias of the new primitive `radius/multiline`) instead of `radius/control`. The theme engine sets it to the control radius capped at the container radius: 0, 4, 6, 10 and 20 for none, sm, md, lg and full. Default look unchanged (6). In both Figma files the 39 corner bindings of the Textarea set were moved to the new token.

**Why.** Under Playful, `radius/control` is 9999, so the Textarea became a capsule (reported on the Figma copy). Single-line controls keep their pills.

**Look at.** Textarea under Playful in Figma: a rounded box, 20 px corners.

**Open.** Alert, Toast, Dialog and Accordion item also use `radius/control` and are tall; their Figma bindings are not yet checked.

## 2026-12-28 · v0.2.1 · Heard by VoiceOver

<!-- {"id":"textarea-log-16","date":"2026-12-28","version":"0.2.1","type":"docs","by":"agent","requestedBy":"designer","specVersion":"0.3.0","qa":"pass-with-improvements","breaking":false,"figma":"303:2284","stories":[],"answers":[{"entry":"textarea-log-15","answer":"Heard by VoiceOver in Safari and Chrome on 2026-12-28. The Safari scenario stopped with a runner error after the field was read; not re-run."}],"decisions":[],"open":["Safari scenario: one passing run","NVDA not run"]} -->

**What changed.** Nothing in the component; its VoiceOver scenario file was corrected. Read correctly in both browsers: "Delivery notes Leave it at the front desk… text entry area". Chrome passed. In Safari the same words were spoken, but the runner did not know "text entry area" as a control and stopped with an error, so its Safari scenario has not had a passing run; the runner and the scenario now accept the phrase.

**Why.** The designer asked for the missing VoiceOver tests.

## 2026-12-24 · v0.2.1 · VoiceOver scenario written

<!-- {"id":"textarea-log-15","date":"2026-12-24","version":"0.2.1","type":"docs","by":"agent","requestedBy":"qa","specVersion":"0.3.0","qa":"not-run","breaking":false,"figma":"303:2284","stories":[],"answers":[{"entry":"textarea-log-14","answer":"Added textarea.sr.json, a VoiceOver scenario written from the roles and names the component exposes, so the next Mac session covers it. Nothing in the component changed."}],"decisions":[],"open":["VoiceOver run on the Mac to calibrate the phrases"]} -->

**What changed.** Added textarea.sr.json, a VoiceOver scenario written from the roles and names the component exposes, so the next Mac session covers it. Nothing in the component changed.

**Why.** Close the findings that need no design call.

## 2026-12-24 · v0.2.1 · Textarea: qa-6 and qa-7 accepted

<!-- {"id":"textarea-log-14","date":"2026-12-24","version":"0.2.1","type":"docs","by":"agent","requestedBy":"qa","specVersion":"0.3.0","qa":"not-run","breaking":false,"figma":"303:2284","stories":[],"answers":[{"entry":"textarea-log-13","answer":"textarea-qa-6 (faint light hover step, the designer's alias choice) and textarea-qa-7 (error takes the hover fill, per the ruling of 2026-12-23) accepted. No component change."}],"decisions":[],"open":[]} -->

**What changed.** textarea-qa-6 (faint light hover step, the designer's alias choice) and textarea-qa-7 (error takes the hover fill, per the ruling of 2026-12-23) accepted. No component change.

**Why.** Close the findings that need no design call.

## 2026-12-23 · v0.2.1 · Sixth component-qa run: hover fill, pass with improvements

<!-- {"id":"textarea-log-13","date":"2026-12-23","version":"0.2.1","type":"docs","by":"agent","requestedBy":"qa","specVersion":"0.3.0","qa":"pass-with-improvements","breaking":false,"figma":"303:2284","stories":[],"answers":[{"entry":"textarea-log-12","answer":"hover fills the box in both modes (light 249,250,251 to 240,242,243; dark 30,31,34 to 46,49,52), read-only and disabled keep their fills, error keeps its border but takes the hover fill, the transition is 0.12s and 0s under reduced motion, browser battery 73/73"}],"decisions":[{"kind":"rule","status":"unreviewed","summary":"verdict pass-with-improvements: textarea-qa-6 (fill step faint in light, same colour as read-only) and textarea-qa-7 (error takes the hover fill, ruling wording says it keeps its fill)"}],"open":["designer: accept or strengthen the hover fill","designer: confirm error hover fill","screen-reader on a Mac","live smoke after deploy"]} -->

**What changed.** QA run only; no component change.

**QA.** pass-with-improvements. See textarea.qa.md run 6.

---

## 2026-12-23 · v0.2.0 · Textarea: hover fills the box (the shared hover pair)

<!-- {"id":"textarea-log-12","date":"2026-12-23","version":"0.2.0","type":"feature","by":"agent","requestedBy":"designer","specVersion":"0.3.0","qa":"not-run","breaking":false,"figma":"303:2284","stories":["Hover","Overview"],"tokens":["textarea/background/hover"],"decisions":[{"kind":"taste","status":"accepted","summary":"Alfredo chose a hover fill step over weakening the filled border; the fill aliases color/background/subtle (gray/100 light, gray/900 dark, #2e3134 in dark) and the border stays as is; Input, Select and Textarea get the same step so one hover feel"},{"kind":"tradeoff","status":"unreviewed","summary":"the fill also applies to an empty control and moves background-color over duration/fast with the border; read-only, error and disabled come later in the cascade and keep their own fill"}],"open":["Run component-qa on this change"]} -->

**What changed.** New token `textarea/background/hover` (aliases `color/background/subtle`). `:hover` now sets the fill as well as the border, and `background-color` transitions with the border. Figma: variable added to Component collection, every Hover variant bound, handoff Token Row added; `textarea.spec.json` hover background re-pointed.

**Why.** Hover against the filled border was 1.36:1 light and 1.13:1 dark, so hover on a filled control was hard to see (the shared hover pair).

**Look at.** Storybook › Textarea › Hover and Overview, both modes.

**Tokens.** One added: `textarea/background/hover`.

**QA.** not run yet.

---

## 2026-12-23 · v0.1.5 · Fifth component-qa run: pass with improvements, aria-refs forwarding confirmed

<!-- {"id":"textarea-log-11","date":"2026-12-23","version":"0.1.5","type":"docs","by":"agent","requestedBy":"qa","specVersion":"0.3.0","qa":"pass-with-improvements","breaking":false,"figma":"303:2284","stories":[],"answers":[{"entry":"textarea-log-10","answer":"the aria-refs forwarding works: external descriptions and labels reach the native textarea beside the control's own, nothing is added to the host, a disconnected element is dropped, and the tree of all 14 stories in both modes is clean"}],"decisions":[{"kind":"rule","status":"unreviewed","summary":"verdict pass-with-improvements: no new finding; textarea-qa-4 and -5 stay open as ruled"},{"kind":"tradeoff","status":"unreviewed","summary":"the root bun run test exited 1 under load (figma and storybook test timeouts while other QA runs shared the machine); each package re-run alone passes, so no finding is raised"},{"kind":"rule","status":"unreviewed","summary":"VoiceOver and the live-site smoke are not run (no Mac, no chrome tools); screen-reader and visual-matrix stay under manual"}],"open":["screen-reader on a Mac, including a tooltip description being spoken","visual-matrix acceptance is the designer's","live smoke after deploy"]} -->

**What changed.** QA run 5 on Textarea; only `textarea.qa.md` and `artifacts/` changed.

**Why.** Trigger: spec 0.3.0 and the aria-refs forwarding (textarea-log-9, -10).

**Look at.** `artifacts/qa-axtree-ariarefs-run5.txt` and the Overview PNGs.

**QA.** pass-with-improvements.

**Open.** See the `open` array.

---

## 2026-11-26 · v0.1.5 · Textarea: forwards ariaDescribedByElements and ariaLabelledByElements to its native element

<!-- {"id": "textarea-log-10", "date": "2026-11-26", "version": "0.1.5", "type": "feature", "by": "agent", "requestedBy": "designer", "specVersion": "0.3.0", "qa": "not-run", "breaking": false, "figma": "303:2284", "stories": [], "decisions": [{"kind": "rule", "status": "accepted", "summary": "The host takes ariaDescribedByElements and ariaLabelledByElements and forwards them to its native element, next to the description or label the control already gives itself, through one shared mixin on every ds-* control (Cowork, 2026-11-10; the Tooltip's tier 2)"}], "open": ["QA pending"]} -->

**What changed.** The host has `ariaDescribedByElements` and `ariaLabelledByElements` (the shared `AriaRefs` mixin, `internal/aria-refs.ts`) and hands them to its native element, next to its own description or label; where the browser has no element reflection the text is mirrored as `aria-description` or `aria-label`. Nothing is visible and no existing attribute or prop changed.

**Why.** A `<ds-tooltip>` cannot point `aria-describedby` into a shadow root; Cowork ruled on 2026-11-10 that every `ds-*` control gets the same contract, not only Button.

**Look at.** The Tooltip's Overview story; the Tooltip's tests for this control.

**QA.** Not run yet.

## 2026-11-09 · v0.1.4 · Spec 0.3.0

<!-- {"id":"textarea-log-9","date":"2026-11-09","version":"0.1.4","type":"spec","by":"agent","requestedBy":"designer","specVersion":"0.3.0","qa":"not-run","breaking":false,"figma":"303:2284","stories":[],"decisions":[{"kind":"rule","status":"accepted","summary":"the Figma block is now 0.3.0 with two behaviour lines shared with Input: focus() and a label click keep the caret (input-qa-21), and maxlength is read like the browser (input-qa-22). The component already did both (the focus() override and the length parser); the spec is stamped 0.3.0, figma.readAt is today's, and two tests pin them"}],"open":["textarea-qa-4 and -5 stay as ruled (leave)"]} -->

**What changed.** The spec and criteria are stamped 0.3.0 from the patched Figma block, with its two new behaviour lines. No component code changed: `ds-textarea` already focused the native textarea itself and parsed `maxlength` and `minlength` like the browser. Two tests now pin that.

**Why.** Cowork's answer of 2026-11-09: the Textarea block is 0.3.0.

**Look at.** Nothing visual.

**QA.** Not run.

## 2026-11-06 · v0.1.3 · Fourth component-qa run: pass with improvements, focus() and length parsing confirmed

<!-- {"id":"textarea-log-8","date":"2026-11-06","version":"0.1.3","type":"docs","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"pass-with-improvements","breaking":false,"figma":"303:2284","stories":["Playground","In A Field","With Counter"],"answers":[{"entry":"textarea-log-7","answer":"the component-qa run for focus() and the length parsing: script focus, a ds-field label click and Tab keep the caret and a partial selection like a native textarea (also disabled and read-only, scroll position, resize grip), Enter adds a line and never submits, the length attribute table agrees with a native textarea for every realistic value and the Field counter, the control limit and validity.tooLong agree; textarea-qa-2 was accepted by the designer on 2026-11-04; verdict pass-with-improvements"}],"decisions":[{"kind":"rule","status":"unreviewed","summary":"verdict pass-with-improvements: no blocker or major; two new minor improvements, textarea-qa-4 (length parsing differs from native at the edges: -0, values above 2147483647, -0.5 and numeric strings from code) and textarea-qa-5 (focus() before the first render does nothing; not a regression)"},{"kind":"tradeoff","status":"unreviewed","summary":"Storybook was not rebuilt and the root test script was not run, as the caller asked; the unit suites were run by hand per package and the batteries against a server I started on 6103 and stopped afterwards"},{"kind":"rule","status":"unreviewed","summary":"live VoiceOver (ruling A4), the live-site smoke (not deployed) and the Figma 08 block (not re-read, spec still 0.2.0) are recorded as not run"}],"open":["textarea-qa-4 (improvement): edge cases of the length parsing; fix or accept","textarea-qa-5 (improvement): focus() before the first render; fix or accept","the Textarea 08 block has not been read since 2026-10-28 and the spec is not re-stamped","the live VoiceOver run is parked until after launch (ruling A4)","the live-site smoke runs after the commit and a green storybook-deploy"]} -->

**What changed.** Fourth QA run (trigger `change`) on the uncommitted tree on top of fc4d876. No component code changed; `textarea.qa.md` has run 4 on top of runs 3, 2 and 1, with new artefacts (`*-run4.*`).

**Why.** `focus()` and the length parsing changed (textarea-log-7); an agent that did not write them re-checks it (08 Q14).

**Look at.** `qa-behaviour-run4.txt` (focus() against a native textarea, the 23-value length table, the Field counter), `keyboard-focus-paths-run4.txt` and `ax-tree-all-stories-run4.json`.

**Decisions I made.** See the `decisions` array; all unreviewed.

**Open.** textarea-qa-4 and -5 are yours to fix or accept; the VoiceOver run is parked (A4).

---

## 2026-11-06 · v0.1.3 · focus() keeps the caret; maxlength read like the browser (the same two changes as Input)

<!-- {"id":"textarea-log-7","date":"2026-11-06","version":"0.1.3","type":"fix","by":"agent","requestedBy":"designer","specVersion":"0.2.0","qa":"not-run","breaking":false,"figma":"303:2284","stories":["Playground","In A Field"],"decisions":[{"kind":"rule","status":"unreviewed","summary":"Textarea gets the same two changes Cowork ruled for Input (input-qa-21 and -22), for consistency: it has the same delegatesFocus and the same length converter, and the Field counter reads both controls the same way"},{"kind":"rule","status":"unreviewed","summary":"the Textarea spec is not re-stamped: its 08 block was not part of the 0.3.0 re-read request (Field and Input only), so specVersion stays 0.2.0"}],"open":["QA for this change has not been run yet","the Textarea 08 block version has not been read since 2026-10-28","the live site for this change once it is pushed and deployed"]} -->

**What changed.** `ds-textarea` overrides `focus()` to focus the native textarea itself (no select-all on a script or label focus) and reads `maxlength` / `minlength` like the browser ("5abc" is 5, "3.7" is 3, a limit from code is cut to a whole number). Unit tests 85 → 91 (hardening tests rewritten to the new parsing); one real-browser check in the Textarea battery.

**Why.** The Input rulings (input-qa-21, -22) apply to the same code in Textarea; leaving it behind would make the two controls disagree inside one `ds-field`.

**Look at.** The Textarea battery line `caretHost / caretLabel / caretNative`.

**QA.** Not run yet for this change. Typecheck 14/14, core tests 642, the full Storybook chain passes (Textarea battery 73/73).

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
