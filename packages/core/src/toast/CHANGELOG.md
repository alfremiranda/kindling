## 2026-12-28 · v0.1.5 · QA run 12: toast-qa-41 and -42 resolved

<!-- {"id":"toast-log-27","date":"2026-12-28","version":"0.1.5","type":"docs","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"pass-with-improvements","breaking":false,"figma":"361:5853","stories":[],"answers":[{"entry":"toast-log-26","answer":"toast-qa-41 and toast-qa-42 are resolved with their original repros in headless Chromium. New, minor: toast-qa-43 (regression in a very rare use: an error waiting under a dialog that is taken out of its toaster and put back while the dialog is open is not said)."}],"decisions":[],"open":["toast-qa-39: designer to accept the double or not","toast-qa-43","NVDA not run"]} -->

**What changed.** Nothing in the component; QA run 12 recorded in toast.qa.md.

**Why.** Check toast-log-26.

## 2026-12-28 · v0.1.5 · Two rare cases of an unheard error

<!-- {"id":"toast-log-26","date":"2026-12-28","version":"0.1.5","type":"fix","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"not-run","breaking":false,"figma":"361:5853","stories":["Toaster"],"answers":[{"entry":"toast-log-25","answer":"toast-qa-41 fixed: an error that renders before its toaster is ready is checked when the toaster takes it. toast-qa-42 fixed: a toast taken out of its toaster speaks for itself again and its clock runs."}],"decisions":[],"open":["toast-qa-39 (remainder): an error moved within 150 ms on an open page is put out twice","NVDA not run"]} -->

**What changed.** An error that arrives together with its toaster under a dialog is said when the dialog closes. A waiting toast that is taken out of its toaster gets its role back when it is an error, and its clock runs.

**Why.** toast-qa-41 and toast-qa-42.

**QA.** Unit tests of Toast and Dialog 152/152; the probes of QA runs 9 to 11 re-run.

## 2026-12-28 · v0.1.5 · QA run 11: toast-qa-40 resolved

<!-- {"id":"toast-log-25","date":"2026-12-28","version":"0.1.5","type":"docs","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"pass-with-improvements","breaking":false,"figma":"361:5853","stories":[],"answers":[{"entry":"toast-log-23","answer":"toast-qa-40 is resolved, and toast-qa-39 for a waiting toast (S1, S4), in headless Chromium. The rest of toast-qa-39 (an error moved within 150 ms on an open page is put out twice) has no designer ruling, so it is open, not accepted. New, both minor: toast-qa-41 (older: a toaster that enters the page with its error under a dialog that closes at once does not say it) and toast-qa-42 (regression: a toast that leaves its toaster unsaid gets no role when it becomes an error)."}],"decisions":[],"open":["toast-qa-39: designer to accept the double or not","toast-qa-41","toast-qa-42","NVDA not run"]} -->

**What changed.** Nothing in the component; QA run 11 recorded in toast.qa.md.

**Why.** Check toast-log-23.

## 2026-12-28 · v0.1.5 · Heard by VoiceOver

<!-- {"id":"toast-log-24","date":"2026-12-28","version":"0.1.5","type":"docs","by":"agent","requestedBy":"designer","specVersion":"0.2.0","qa":"pass-with-improvements","breaking":false,"figma":"361:5853","stories":[],"answers":[{"entry":"toast-log-23","answer":"Heard by VoiceOver in Safari and Chrome on 2026-12-28."}],"decisions":[],"open":["NVDA not run"]} -->

**What changed.** Nothing in the component. Pass in both browsers: an error that stays, four at once, and a toast in a Dialog (Dialog run, before the fix below). toast-qa-36 T6: before the fix both browsers were silent after the dialog closed; after it (commit 7b49b2a) both say "Upload button. Upload failed. The file is too large.", once. The timing cases of toast-qa-37 to -40 were checked in headless Chromium only.

**Why.** The designer asked for the missing VoiceOver tests.

## 2026-12-28 · v0.1.5 · Errors under a dialog go straight to the announcer

<!-- {"id":"toast-log-23","date":"2026-12-28","version":"0.1.5","type":"fix","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"not-run","breaking":false,"figma":"361:5853","stories":["Toaster"],"answers":[{"entry":"toast-log-22","answer":"toast-qa-40 fixed: an error that would appear under a dialog never takes role=alert, so it is said however soon the dialog closes. toast-qa-39 fixed for a waiting toast; accepted for an error moved within 150 ms on an open page (said twice rather than never)."}],"decisions":[],"open":["toast-qa-36: hear the fix with VoiceOver","NVDA not run"]} -->

**What changed.** Whether an error can be heard is decided when it appears, not 150 ms later: under a dialog it never becomes `role="alert"`, and the announcer says it once the dialog closes. A toast that is already waiting stays with the announcer when it turns into an error.

**Why.** toast-qa-39 and toast-qa-40.

**QA.** Unit tests of Toast and Dialog 151/151, Toast browser battery 111/111, Dialog 51/51, the run 9 and run 10 probes re-run.

## 2026-12-28 · v0.1.5 · QA run 10: toast-qa-37 and -38 resolved

<!-- {"id":"toast-log-22","date":"2026-12-28","version":"0.1.5","type":"docs","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"pass-with-improvements","breaking":false,"figma":"361:5853","stories":[],"answers":[{"entry":"toast-log-21","answer":"toast-qa-37 and toast-qa-38 are resolved with their original repros in headless Chromium. New, both minor: toast-qa-39 (regression: an error moved in its first 150 ms on an open page, or a waiting toast that becomes an error just after the dialog closed, is put out by its role and by the announcer) and toast-qa-40 (older: an error whose dialog closes before the toaster has looked is not said, and in one case its clock stays stopped)."}],"decisions":[],"open":["toast-qa-36: hear the fix with VoiceOver","toast-qa-39","toast-qa-40","NVDA not run"]} -->

**What changed.** Nothing in the component; QA run 10 recorded in toast.qa.md.

**Why.** Check toast-log-21.

## 2026-12-28 · v0.1.5 · An error behind a dialog is said when the dialog closes

<!-- {"id":"toast-log-21","date":"2026-12-28","version":"0.1.5","type":"fix","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"not-run","breaking":false,"figma":"361:5853","stories":["Toaster"],"answers":[{"entry":"toast-log-20","answer":"T6 of toast-qa-36 was heard on the Mac: silent in Safari and in Chrome. An error that stays, shown in the same moment a dialog opens, was not spoken when the dialog closed. Fixed: it gives up role=alert and goes through the announcer when it can be heard. Component QA run 9 found toast-qa-37 (an error held back, moved or changed in its first 150 ms) and toast-qa-38 (a waiting toast that becomes an error); both fixed here."}],"decisions":[],"open":["toast-qa-36: hear the fix with VoiceOver","NVDA not run"]} -->

**What changed.** An error that stays (`tone="danger"`, `duration="0"`) that arrives while a modal dialog keeps the page from being heard is no longer `role="alert"`; the toaster's announcer says it once when the dialog closes. An error that was already heard is not repeated. The same holds for an error that is held back, moved or changed in its first moments, or handed on by a dialog that closes at once (toast-qa-37), and for a waiting toast that becomes an error (toast-qa-38).

**Why.** VoiceOver run of 2026-12-28: Safari and Chrome both returned to the button behind the dialog and never said the error.

**QA.** Unit tests of Toast and Dialog 149/149, Toast browser battery 111/111, Dialog 51/51. Component QA and a second listen are next.

## 2026-12-28 · v0.1.5 · QA run 8: T8 verified

<!-- {"id":"toast-log-20","date":"2026-12-28","version":"0.1.5","type":"docs","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"pass-with-improvements","breaking":false,"figma":"361:5853","stories":[],"answers":[{"entry":"toast-log-19","answer":"T8 verified in headless Chromium: a 5 s toast under a modal dialog open 8 s is still there, is said once when the dialog closes, and leaves after its full 5 s. Toast battery 110/110, Dialog 51/51, unit 144/144."}],"decisions":[],"open":["toast-qa-36 (T6 needs a VoiceOver listen)","NVDA not run","storybook#test task exited 1 in the forced full run, not diagnosed"]} -->

**What changed.** Nothing in the component; QA run 8 recorded in toast.qa.md.

**Why.** Check toast-log-19.

## 2026-12-24 · v0.1.5 · A toast waits to be heard before its clock runs

<!-- {"id":"toast-log-19","date":"2026-12-24","version":"0.1.5","type":"docs","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"not-run","breaking":false,"figma":"361:5853","stories":[],"answers":[{"entry":"toast-log-18","answer":"toast-qa-36 (T8): a toast that cannot be heard yet, because a modal dialog makes its toaster inert, keeps its clock stopped until it has been said; then it leaves after its full duration. New DsToast.hold(on), called by the toaster. Test added (toast 144/144 with dialog). T6 (an error that stays, shown just before a dialog opens) needs a VoiceOver listen and stays open."}],"decisions":[],"open":["toast-qa-36 (T6 needs a VoiceOver listen)","NVDA not run"]} -->

**What changed.** toast-qa-36 (T8): a toast that cannot be heard yet, because a modal dialog makes its toaster inert, keeps its clock stopped until it has been said; then it leaves after its full duration. New DsToast.hold(on), called by the toaster. Test added (toast 144/144 with dialog). T6 (an error that stays, shown just before a dialog opens) needs a VoiceOver listen and stays open.

**Why.** Close the findings that need no design call.

## 2026-12-24 · v0.1.5 · Heard by VoiceOver

<!-- {"id":"toast-log-18","date":"2026-12-24","version":"0.1.5","type":"docs","by":"agent","requestedBy":"designer","specVersion":"0.2.0","qa":"pass-with-improvements","breaking":false,"figma":"361:5853","stories":["Toaster"],"answers":[{"entry":"toast-log-17","answer":"toast-qa-12 closed: 10 of 10 Toast scenarios and a toast in a Dialog are read once in Safari and Chrome."}],"decisions":[],"open":["toast-qa-36","NVDA not run"]} -->

**What changed.** Nothing in the component. VoiceOver reads every toast once in Safari and Chrome, on the page and in a Dialog.

**Why.** Confirms the announcer of toast-log-13.

## 2026-12-24 · v0.1.5 · A toast above two dialogs is announced

<!-- {"id":"toast-log-17","date":"2026-12-24","version":"0.1.5","type":"fix","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"pass-with-improvements","breaking":false,"figma":"361:5853","stories":["Toaster"],"decisions":[],"open":["toast-qa-12: VoiceOver re-run on the Mac","toast-qa-36: an error or a short toast shown just before a dialog opens"]} -->

**What changed.** A toast in a Dialog that opened over a plain modal dialog is announced at once (toast-qa-35).

**Why.** Found by the QA re-check (toast-log-16), introduced by toast-log-15.

**Look at.** Check 11 in verify-dialog-browser.mjs.

**QA.** Unit tests and the Toast and Dialog batteries pass. The verdict is the re-check's; this fix was checked by its tests only.

## 2026-12-24 · v0.1.5 · QA run 7 (re-check of toast-log-15)

<!-- {"id":"toast-log-16","date":"2026-12-24","version":"0.1.5","type":"docs","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"pass-with-improvements","breaking":false,"figma":"361:5853","stories":["Toaster"],"answers":[{"entry":"toast-log-15","answer":"Re-check done: toast-qa-30 to -33 resolved with their original repros; toast-qa-34 not verified, Figma was not read."}],"decisions":[],"open":["toast-qa-12: VoiceOver re-run on the Mac","toast-qa-34: confirm the Spec text at the next Figma read","toast-qa-35 (minor, regression): a toast in a ds-dialog over a sibling native modal is not said while that modal is open","toast-qa-36 (improvement): errors that stay, and the 5 s clock, under a modal"]} -->

**What changed.** Nothing in the component: QA re-check of 56e848c, verdict **pass-with-improvements**. Toast battery 110/110, Dialog battery 50/50, unit tests 143/143.

**Why.** toast-log-15 asked for a re-check.

**Look at.** `toast.qa.md` run 7, toast-qa-35 and -36.

**QA.** VoiceOver, the live site and the visual matrix were not run.

## 2026-12-24 · v0.1.5 · QA fixes: never lost, never twice

<!-- {"id":"toast-log-15","date":"2026-12-24","version":"0.1.5","type":"fix","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"not-run","breaking":false,"figma":"361:5853","stories":["Toaster"],"decisions":[],"open":["toast-qa-12: VoiceOver re-run on the Mac","QA re-check of toast-qa-30 to toast-qa-34"]} -->

**What changed.** A toast waits to be announced while nobody could hear it: under a modal dialog, in a closed dialog, or before it has any text (qa-30, qa-32). An error that was on screen as an alert is not also announced by the toaster, and a toast already announced does not become an alert (qa-31). Hidden text is left out and a wrapped action is said by its label (qa-32). The new criterion is toast-a11y-9 (qa-33). The Toast sheet's Spec text in Figma (361:5853) says the same as the code (qa-34).

**Why.** Findings of QA run 6 (toast-log-14).

**Look at.** toast.test.ts (toast-a11y-9).

**QA.** Unit tests and the battery (110/110) pass; re-check follows.

## 2026-12-24 · v0.1.5 · QA run 6 (toast-log-13: each toast is announced once)

<!-- {"id":"toast-log-14","date":"2026-12-24","version":"0.1.5","type":"docs","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"pass-with-improvements","breaking":false,"figma":"361:5853","stories":["Toaster"],"answers":[{"entry":"toast-log-13","answer":"QA run 6 done: verdict pass-with-improvements. The normal cases are announced once, on the page and in a Dialog; edge cases are in toast-qa-30, -31 and -32."}],"decisions":[],"open":["toast-qa-12: VoiceOver re-run on the Mac","toast-qa-30 (minor): a toast behind an opening dialog is marked as announced and never said","toast-qa-31 (minor): an error that stays can be announced twice within 150 ms","toast-qa-32 (improvement): late, hidden or wrapped text in the announcement","toast-qa-33 (minor): two criteria are called toast-a11y-6","toast-qa-34 (improvement): the Figma spec block and the hand-edited spec"]} -->

**What changed.** Nothing in the component: independent QA of toast-log-13, verdict **pass-with-improvements**. Toast battery 110/110, Dialog battery 50/50, Toast and Dialog unit tests 139/139, React 19/19.

**Why.** toast-log-13 asked for an independent check.

**Look at.** `toast.qa.md` run 6, toast-qa-30 to toast-qa-34.

**QA.** VoiceOver has not heard the fix yet (toast-qa-12 stays open); the live site was not run.

## 2026-12-24 · v0.1.5 · Each toast is announced once

<!-- {"id":"toast-log-13","date":"2026-12-24","version":"0.1.5","type":"fix","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"not-run","breaking":false,"figma":"361:5853","stories":["Toaster"],"decisions":[{"kind":"rule","status":"unreviewed","summary":"The toaster region is no longer live; a hidden polite announcer says each toast once (design-reviewer 2026-12-24)"}],"open":["toast-qa-12: VoiceOver re-run on the Mac (message sent, Undo, danger that stays, four toasts and the return, a toast in a Dialog)"]} -->

**What changed.** The visible Notifications region is not a live region any more. A hidden announcer beside it says each toast once, about 150 ms after it arrives: title, message, then the action's label, never "Dismiss". A toast that returns after waiting, or moves on when a dialog closes, is not said again. An error that stays is still `role="alert"`, until it has been shown once. Editing a visible toast's text is not announced: show a new toast.

**Why.** The first VoiceOver run (2026-12-24): the first toast of the page was silent in Chrome (2 of 2), a toast in a Dialog was silent in Safari (2 of 2), and "Dismiss" was read twice.

**Look at.** The Toaster story with a screen reader; toast-a11y-1 and toast-a11y-9.

**QA.** Unit tests and the browser battery (110/110) pass; component QA follows.

## 2026-12-24 · v0.1.5 · Toast with Dialog: toast-qa-23 closed

<!-- {"id":"toast-log-12","date":"2026-12-24","version":"0.1.5","type":"docs","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"not-run","breaking":false,"figma":"361:5853","stories":[],"answers":[{"entry":"toast-log-11","answer":"toast-qa-23 closed: dialog.test.ts now guards that the Dialog hosts its toaster before any toast and adds no focus trap of its own (Tab is left to the browser). No component change."}],"decisions":[],"open":["toast-qa-12 (VoiceOver on a Mac; Dialog scenarios in toast.sr.json)"]} -->

**What changed.** toast-qa-23 closed: dialog.test.ts now guards that the Dialog hosts its toaster before any toast and adds no focus trap of its own (Tab is left to the browser). No component change.

**Why.** Close the findings that need no design call.

## 2026-12-23 · v0.1.5 · QA run 5 (toast-log-10: toast-qa-2, -3, -10, -18)

<!-- {"id":"toast-log-11","date":"2026-12-23","version":"0.1.5","type":"docs","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"pass-with-improvements","breaking":false,"figma":"361:5853","stories":["Toaster"],"answers":[{"entry":"toast-log-10","answer":"QA run 5 done: verdict pass-with-improvements. toast-qa-2, -3, -10 and -18 re-verified with their original repros and set to resolved (a focused toast is kept visible and keeps focus; focus returns to the deep element, none from nowhere; explicit 5000 with an action leaves at 5 s and a moved toast keeps its time; a toaster in a transformed dialog is a popover at the viewport corner). One new improvement, toast-qa-29: toast.mdx still says a dialog hosting a toaster must not have a transform."}],"decisions":[],"open":["toast-qa-29 (improvement): update toast.mdx:95, the transform limit no longer applies","toast-qa-11, -12 and -23 still open","the root bun run test failed in @kindling-ds/storybook#test (aggregate of all component batteries, ran while Tabs was changing); Toast's battery 108/108 and story runtime 286/0 pass on a separate build; re-run on a quiet tree","screen-reader (Mac), visual-matrix acceptance and the live-site smoke were not run here"]} -->

**What changed.** Nothing in the component: independent QA of toast-log-10, verdict **pass-with-improvements**. Toast battery 108/108, story runtime 286/0, Toast unit tests 81/81, core 1492/1492, React 19/19, typecheck 15/15. The four fixes were checked with rewritten original repros (`artifacts/run5-fix-repros.mjs`, results in `run5-fix-repros.txt`).

**Why.** toast-log-10 asked for an independent check of the four fixes.

**Look at.** `toast.qa.md` run 5, `artifacts/run5-dialog-transform-corner.png`, toast-qa-29.

**QA.** Verdict pass-with-improvements; Mac layers and the live site not run.

## 2026-12-23 · v0.1.5 · Toast: QA fixes (toast-qa-2, -3, -10, -18)

<!-- {"id":"toast-log-10","date":"2026-12-23","version":"0.1.5","type":"fix","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"not-run","breaking":false,"figma":"361:5853","stories":["Toaster"],"answers":[{"entry":"toast-log-9","answer":"Fixed toast-qa-2, -3, -10 and -18 as their fix text says; toast-qa-11, -12 and -23 are untouched (designer decision, VoiceOver, Dialog work)."}],"decisions":[],"open":["QA re-run pending for toast-qa-2, -3, -10, -18 (marked resolved)","toast-qa-11, -12, -23 still open"]} -->

**What changed.** (qa-2) A toast that holds focus is never the one a fourth toast holds back; the oldest toast without focus waits instead. (qa-3) The toaster remembers the deep element that had focus (inside shadow roots too) and gives focus back to it; focus that entered from nowhere returns nowhere, so a stale element is not focused. (qa-10) An explicit `duration` of 5000 stays 5000 with an action (only an unset duration gives 8000), and a toast moved in the DOM keeps the time it had left. (qa-18) A `<ds-toaster>` inside a native `<dialog>` becomes a `popover="manual"` and is raised when the dialog opens, so it sits at the viewport corner whatever transform the dialog has.

**Why.** Open findings of QA run 4.

**Look at.** `toast.test.ts` (describe "QA fixes"), battery check 8c in `verify-toast-browser.mjs` (108/108).

**QA.** Not run yet; unit tests and the browser battery pass.

## 2026-12-23 · v0.1.4 · QA run 4 (narrow threshold 320, Cowork rulings of 2026-11-10)

<!-- {"id":"toast-log-9","date":"2026-12-23","version":"0.1.4","type":"docs","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"pass-with-improvements","breaking":false,"figma":"361:5853","stories":["Toaster","Overview","Long Content"],"answers":[{"entry":"toast-log-8","answer":"QA run 4 done: verdict pass-with-improvements. The 320 px threshold works (288 px card: action under the text; 328 and 360 px: beside it), Tab order action then close as ruled, spec/ACs/mdx/code all say 320. One new improvement, toast-qa-28: toast-log-8 calls toast-qa-26 a forced-colours ring (it is the action label inset) and the report still lists qa-25, -26 and -27 as open after the ruling."}],"decisions":[],"open":["toast-qa-28 (improvement): correct the wording of toast-log-8 in a new entry and mark toast-qa-25, -26 (accepted) and -27 (resolved) in the report","screen-reader (Mac, VoiceOver through Guidepup with toast.sr.json), visual-matrix acceptance and the live-site smoke were not run here","one unrelated flake: figma code-connect test Link with its size hard-coded timed out at 5 s under load and passes alone"]} -->

**What changed.** Nothing in the component: independent QA of toast-log-8, verdict **pass-with-improvements**. Toast battery 107/107, story runtime 286/0, full tree 14 stories x 2 modes clean, keys and focus return checked, visual runner 9/9 with the images looked at. Core 1448/1448, React 18/18, figma 91/92 (a timeout in a Link test, passes alone).

**Why.** The 2026-11-26 entry (rulings of 2026-11-10) had QA pending.

**Look at.** `toast.qa.md` Run 4 and toast-qa-28; the `visual-*.png` files in `artifacts/`.

**QA.** Verdict pass-with-improvements. VoiceOver (not on Linux) and the live site did not run.

## 2026-11-26 · v0.1.4 · Toast: Cowork rulings of 2026-11-10 (narrow threshold 320)

<!-- {"id": "toast-log-8", "date": "2026-11-26", "version": "0.1.4", "type": "fix", "by": "agent", "requestedBy": "designer", "specVersion": "0.2.0", "qa": "not-run", "breaking": false, "figma": "361:5853", "stories": ["Toaster", "Overview"], "decisions": [{"kind": "rule", "status": "accepted", "summary": "Narrow threshold is 320 px, not 360 (Cowork, 2026-11-10)"}, {"kind": "rule", "status": "accepted", "summary": "Tab order action then close kept (Cowork, 2026-11-10)"}, {"kind": "rule", "status": "accepted", "summary": "Forced-colours ring accepted (Cowork, 2026-11-10)"}], "open": ["QA pending"]} -->

**What changed.** The narrow layout (action under the text) starts below 320 px of toast width, not 360. The Tab order stays the action and then close (qa-25 kept) and the action label inset (qa-26) is accepted as box alignment. (Corrected 2026-12-23, toast-qa-28: this line first said "forced-colours ring"; there is no forced-colours finding.)

**Why.** Cowork's rulings of 2026-11-10 (Batches B, C and D).

**Look at.** The stories named in the entry.

**QA.** Not run yet.

## 2026-11-09 · v0.1.3 · QA run 3 (the narrow card, age by arrival, the modal pattern)

<!-- {"id":"toast-log-7","date":"2026-11-09","version":"0.1.3","type":"docs","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"pass-with-improvements","breaking":false,"figma":"361:5853","stories":["Toaster","Long Content","Overview"],"answers":[{"entry":"toast-log-6","answer":"QA run 3 done: verdict pass-with-improvements. toast-qa-1 is re-rated minor as ruled: the docs say it and the pattern (a ds-toaster inside the dialog, show()) works above the backdrop, by mouse and Tab, in the AX tree, axe 0 in both modes. The toast() lookup that caused toast-qa-14 to -17 is gone: -15, -16, -17, -19 and -20 are resolved, -14 (minor) and -18 are carried to the Dialog registry in Batch C. Age by arrival works for which toasts show (an appending React list shows the newest three); the stack is still laid out in DOM order, so the newest of an appended list is at the bottom, and a batch appended in one task ranks first-in-DOM as newest (toast-qa-4 partly resolved). The narrow card works at 320 px (action under the text, close top-right, 288 px card, with and without icon, RTL, long label, 200 % text) and the action stays beside the text at a 360 px card; toast-qa-6 is partly resolved (still open at a 360 px card with a long label or enlarged text, and for a tall stack at 400 % zoom). New: toast-qa-25 (minor, the tab order in the narrow layout is not the visual order), -24 (the pattern's limits are undocumented), -26 (the action label is inset 23 px from the text edge), -27 (the narrow layout applies at every viewport under 392 px)."}],"decisions":[{"kind":"tradeoff","status":"unreviewed","summary":"toast-qa-14 and -18 are rated minor and carried to Batch C: for the documented launch pattern a toast shown in a dialog's own toaster leaves with the dialog (show() then close() loses it, persistent ones return stale on the next open) and a dialog with a transform misplaces the toaster; both are the Dialog registry and popover toaster of the Dialog block, and the docs should say so (toast-qa-24)"},{"kind":"taste","status":"unreviewed","summary":"toast-qa-26 and -27 are for the designer: the visible label of the ghost action under the text sits 23 px in from the text edge (the box is aligned, the label is not), and the narrow layout applies to every phone under 392 px (card = viewport - 32), not only to 320 px"}],"open":["toast-qa-25 (minor): Tab goes to the action first and then up to the close button in the narrow layout; the designer picks the order","toast-qa-4 (the stack's visual order for an appended list, batches appended in one task), -6 (a 360 px card with a long action label or larger text, a tall stack at 400 % zoom), -2, -3, -13, -18, -21, -22 stay open as minor bugs or improvements; -10, -11, -12, -23, -24, -26, -27 are improvements","VoiceOver and the live site did not run (no toast.sr.json, parked ruling A4; nothing deployed); the visual matrix is the designer's to accept"]} -->

**What changed.** Nothing in the component: independent QA of toast-log-5 and toast-log-6 (trigger change), verdict **pass-with-improvements**. 27 findings in `toast.qa.md` (4 new). toast-qa-1 is minor as ruled, with the docs and the dialog pattern checked; the toast() lookup findings are resolved or carried to Batch C; the narrow card and age by arrival work with the gaps listed in toast-qa-4, -6 and -25 to -27.

**Why.** Cowork's rulings of 2026-11-09 (b) and the fixes in toast-log-5 and toast-log-6 needed an independent check.

**Look at.** `toast.qa.md` (Run 3, "Left for the designer"), `artifacts/qa3-narrow-320-icon.png` and `qa3-narrow-320-stack-dark.png` for the narrow card, `artifacts/qa3-modal-pattern-light.png` and `-dark.png` for the dialog pattern, `artifacts/qa3-arrival-append.png` for the appended list, and the visual matrix.

**QA.** Verdict pass-with-improvements (no blocker or major). 1070/1070 tests (core 1061, react 9), Toast battery 106/106, story runtime 187/0, axe 0 on 56 runs, full tree 28/28. VoiceOver and the live site did not run.

## 2026-11-09 · v0.1.3 · Narrow cards, age by arrival, and the 2026-11-09 rulings in the spec

<!-- {"id":"toast-log-6","date":"2026-11-09","version":"0.1.3","type":"fix","by":"agent","requestedBy":"designer","specVersion":"0.2.0","qa":"fail","breaking":false,"figma":"361:5853","stories":["Long Content","Toaster"],"decisions":[{"kind":"rule","status":"unreviewed","summary":"toast-qa-6 (ruled 2026-11-09): when the card is under 360 px wide the action moves under the text, start-aligned with it (past the icon when there is one) and the close button stays top-right; a container query on the toast, so a 288 px card in a 320 px viewport wraps and a 360 px one does not. New criterion toast-rsp-3"},{"kind":"rule","status":"unreviewed","summary":"toast-qa-4 (ruled 2026-11-09): the toaster ranks toasts by when they arrived, not by their place in the DOM, so a list that appends the newest last still shows the newest three; toasts that arrive together in markup keep the DOM order, first = newest"},{"kind":"rule","status":"unreviewed","summary":"toast-qa-1 (ruled 2026-11-09, option a): launch is the documented toaster-inside-the-dialog pattern; the Dialog registry is in the Dialog block and is built with Dialog in Batch C. toast-qa-7 and -8: focus returns only on ds-dismiss exits; Escape stays with whatever has focus. The spec behaviour now carries these lines from the block"}],"open":["toast-qa-2, -3, -10, -11, -12 stay open as improvements","the registry that hands live toasts to the next host when a dialog closes (Batch C, with Dialog)"]} -->

**What changed.** A narrow layout for the card, the toaster's age rule, and the spec read again from the block (landmark navigation wording, narrow card, modal pattern, focus return).

**Why.** Cowork's rulings of 2026-11-09 (b).

**Look at.** The Long Content story at 320 px, and a toaster fed by an appending list.

**QA.** Run 3 is next.

## 2026-11-09 · v0.1.2 · The modal contract goes back to a documented toaster inside the dialog

<!-- {"id":"toast-log-5","date":"2026-11-09","version":"0.1.2","type":"fix","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"fail","breaking":false,"figma":"359:5719","stories":["Toaster"],"answers":[{"entry":"toast-log-4","answer":"the in-dialog lookup in toast() is removed (toast-qa-14 to -18 came from it); a ds-toaster placed inside a dialog and its show() is the documented way; toast-qa-20 and -21 fixed"}],"decisions":[{"kind":"rule","status":"unreviewed","summary":"toast-qa-1 stays open as a contract question for Cowork: toast() does NOT search for an open modal dialog (QA run 2 found that lookup dropped toasts when the dialog closed, missed a dialog in a shadow root, and picked the wrong one of two modals). A ds-toaster placed inside the dialog and its show() works (battery: above the backdrop, reachable by Tab, in the AX tree), and toast() uses the page's toaster, the one not inside a dialog. QA's proposed design (a registry of toast hosts that Dialog registers on open, hand-over of live toasts on close, a popover=manual toaster) belongs with Batch C's Dialog"},{"kind":"rule","status":"unreviewed","summary":"toast-qa-20: duration undefined (React duration={undefined}) and NaN are the default, not zero; toast-qa-21: toast() options take dismissLabel"}],"open":["toast-qa-1 (major) until Cowork rules: documentation plus a toaster inside the dialog for launch, or the registry design with Dialog","toast-qa-8 (Escape anywhere), -7 (a consumer removing a toast), -6 (the 360 px card at 320 px with a long action), -2, -3, -4, -10, -11, -12 stay as improvements","spec toast.spec.json says F6 / landmark navigation, which is the Figma block's own wording; Cowork may want it changed","QA run 3 has not been done for these changes"]} -->

**What changed.** The in-dialog lookup added after QA run 1 is removed again: run 2 showed it created two majors of its own. A `ds-toaster` placed inside a modal dialog and its `show()` is the documented, working way to show toasts above a modal (battery: a real dialog). `toast()` uses the page's toaster. `duration` undefined is the default; `toast()` takes `dismissLabel`.

**Why.** toast-qa-14 to -18 (the dialog lookup), -20, -21. toast-qa-1 itself is a contract question for Cowork and for the Dialog design.

**Look at.** The bus question on the modal contract.

**QA.** Run 3 after Cowork's ruling.

## 2026-11-09 · v0.1.1 · QA run 2 of the run 1 fixes

<!-- {"id":"toast-log-4","date":"2026-11-09","version":"0.1.1","type":"docs","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"fail","breaking":false,"figma":"359:5719","stories":["Toaster","Playground"],"answers":[{"entry":"toast-log-3","answer":"QA run 2 done: verdict fail. toast-qa-1 holds for its stated case (a native dialog in the light DOM: the toast is above the backdrop, a real click and Tab reach it, it is in the AX tree, focus returns, Escape dismisses the toast first and the dialog on the next press, axe 0). toast-qa-5 (Infinity and huge durations stay, NaN is the default) and toast-qa-9 (dismiss-label and label name the button and the region, whitespace falls back, React props reach them) are fixed; toast-qa-13 is partly fixed (the spec still says F6, toast-cmp-5 is in no test). The contract leaves two majors: toast-qa-14 (a toast in a dialog's toaster is dropped when the dialog closes, including toast() then close(), and persistent toasts reappear on later opens) and toast-qa-15 (toast() cannot see a dialog inside a shadow root, which is what Dialog will be, or a custom aria-modal modal). Minor: -16 (topmost by DOM order), -17 (a nested toaster or a React Toaster in a dialog gets a second toaster beside it), -18 (a transformed dialog makes the toaster dialog-relative and clips the card), -19 (on mobile the toast covers the dialog's footer actions), -20 (duration undefined leaves at once). The open improvements -2, -3, -4, -6, -7, -8, -10, -11, -12 are unchanged."}],"decisions":[{"kind":"rule","status":"unreviewed","summary":"toast-qa-14 and -15 are rated major and hold the verdict at fail: they leave the toast-qa-1 failure in place for the component the contract was written for (Dialog is a Lit native dialog in a shadow root) and lose a confirmation in the natural order of a submit handler. If the designer rules that documentation is enough for launch, QA lowers them to minor on the next run"},{"kind":"tradeoff","status":"unreviewed","summary":"the shadow-root dialog, the custom aria-modal modal and the mobile bottom sheet were simulated with plain markup because Dialog does not exist yet; a popover=manual toaster inside the dialog was verified as a fix sketch for the transformed-dialog case only"}],"open":["the modal contract is Cowork's to rule: a registry of modal toaster hosts that toast() uses (covers shadow-root dialogs, custom modals and open order), a hand-on of live toasts when a modal closes, a popover=manual toaster inside the dialog, and the mobile bottom-sheet placement; it decides toast-qa-14 to -19 and shapes Dialog in batch C","toast-qa-20 (duration undefined), -21 (toast() cannot name its parts), -22 and -23 (docs and Dialog notes) are the builder's backlog; toast-qa-13 b, d, e, f and the F6 row of the spec are still open","toast-qa-2, -3, -4, -6, -7, -8, -10, -11, -12 stay open as in run 1","the live VoiceOver run is parked (ruling A4); no toast.sr.json yet; the live site has no toast yet","the visual matrix is the designer's to accept; QA could not compare with Figma"]} -->

**What changed.** Nothing in the component: independent QA of toast-log-3 (trigger change), verdict **fail**. 23 findings in `toast.qa.md` (10 new): toast-qa-1 holds for a native light-DOM dialog; toast-qa-5 and -9 are fixed; two new majors (a toast is dropped when its dialog closes; toast() cannot see a dialog inside a shadow root or a custom modal), five new minor bugs (open-order, nested toaster, transformed dialog, mobile footer overlap, duration undefined) and three improvements. Checked in real Chromium and React 19: the modal case above the backdrop, by mouse and Tab, in the AX tree, focus return, Escape order, repeated open and close, nested modals, containing blocks, a shadow-root dialog, a custom modal, a React Toaster in a Dialog; 1050 core + 9 React + 67 figma tests, battery 103/103, story runtime 187 entries, axe 0 including a modal with a toast stack.

**Why.** Independent QA of the run 1 fixes, with the modal contract challenged as asked.

**Look at.** `toast.qa.md` ("Is the inside-the-dialog contract sound?" and "Left for the designer"), `artifacts/qa2-modal-toast-light.png` for the case that works, `qa2-modal-toast-then-close.png`, `qa2-modal-transform.png`, `qa2-modal-footer-390.png` and `qa2-shadow-modal.png` for the ones that do not, and the visual matrix.

**QA.** Verdict fail (two majors, toast-qa-14 and -15). Without them: pass-with-improvements. VoiceOver and the live site did not run.

## 2026-11-09 · v0.1.1 · Run 1 fixes: duration edges, dismiss-label, a toaster inside a modal dialog

<!-- {"id":"toast-log-3","date":"2026-11-09","version":"0.1.1","type":"fix","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"fail","breaking":false,"figma":"359:5719","stories":["Toaster"],"decisions":[{"kind":"rule","status":"unreviewed","summary":"toast-qa-1 (major): while a native modal dialog is open the rest of the page is inert under its backdrop, so toast() puts the toast in a toaster inside the topmost open modal dialog (created there if needed), where it is drawn above the backdrop, reachable by Tab and in the accessibility tree; it leaves with the dialog. With no modal open the page's toaster is used. Batch C's Dialog is expected to host a toaster of its own the same way. Awaiting Cowork's confirmation of the contract"},{"kind":"rule","status":"unreviewed","summary":"toast-qa-5: a duration of Infinity, or beyond what setTimeout supports (2^31 - 1 ms), never leaves by itself (it fired after 4 ms before); NaN is the default"},{"kind":"rule","status":"unreviewed","summary":"toast-qa-9: dismiss-label on the toast and label on the toaster (default Notifications) name the close button and the region for the page's language, as Alert's dismiss-label does"},{"kind":"rule","status":"unreviewed","summary":"toast-qa-13: the mdx no longer claims F6 reaches the region (landmark navigation does); the React test carries the toast-cmp-4 id; spec and criteria add dismiss-label and toast-cmp-5 (30 criteria)"}],"open":["toast-qa-2, -3, -7 (focus return in edge cases), -4 (a React Toaster whose state appends reads DOM order as age), -6 (the 360 px card starves its text column at 320 px with a long action), -8 (a persistent toast covers a focused page button), -10, -11, -12 stay open as improvements for the designer","QA run 2 has not been done for these fixes"]} -->

**What changed.** Fixes from QA run 1 (verdict fail, one major): toast() inside a modal dialog, huge durations, translatable names, and loose ends in the docs and tests.

**Why.** toast-qa-1 (major), -5 (bug), -9 and -13.

**Look at.** The Toaster story while a dialog is open (the battery opens a real one).

**QA.** Run 2 has not been done.

## 2026-11-09 · v0.1.0 · QA run 1 of the first build

<!-- {"id":"toast-log-2","date":"2026-11-09","version":"0.1.0","type":"docs","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"fail","breaking":false,"figma":"359:5719","stories":["Toaster","Playground","Long Content","Error With Retry"],"answers":[{"entry":"toast-log-1","answer":"QA run 1 done: verdict fail, for toast-qa-1 (major): a toast shown while a native modal dialog is open sits under the backdrop, is inert, unreachable and absent from the AX tree (a toaster inside the modal works; a popover toaster outside it does not). Everything else is minor or an improvement. The five rulings of 2026-11-09 hold in real Chromium and real React 19 (timer, stacking and the held-back toast with its time left, focus return for close, action, Escape and dismiss(), the controlled React Toast, StrictMode, production build without the warning), with exceptions: a React Toaster that appends holds back the newest toast (toast-qa-4), a held-back toast that has focus loses it (toast-qa-2), focus return fails for shadow hosts that do not delegate focus (toast-qa-3) and for removal without ds-dismiss (toast-qa-7). The 'no dismiss-label' open item is recorded with the fixed 'Notifications' region name (toast-qa-9). VoiceOver parked (A4), live site not deployed."}],"decisions":[{"kind":"rule","status":"unreviewed","summary":"toast-qa-1 is rated major and holds the verdict at fail: the failure is complete (invisible under the backdrop, not clickable, not reachable, not in the AX tree) and toast.mdx promises the toaster is above everything else. It is a contract with Dialog (batch C): if the designer rules that documentation is enough for launch, QA lowers it to minor on the next run"},{"kind":"rule","status":"unreviewed","summary":"toast-qa-2 to -6 are rated minor bugs: each has a plain-use workaround or needs content outside the stories (an appended React list, a longer action label, Infinity as a duration, a fourth toast while one has focus)"},{"kind":"tradeoff","status":"unreviewed","summary":"the hidden-tab cases were simulated (document.hidden overridden plus a real visibilitychange event) because headless Chromium cannot hide a tab; they test the toast's handler, not the browser's visibility logic. Layer 5 (live site) and layer 4 (VoiceOver) did not run"}],"open":["toast-qa-1 (major): how a toast and a modal Dialog coexist (a toaster inside the modal found by toast(), or documentation only for launch); it decides the verdict","toast-qa-2 to -6 (minor bugs) are the builder's backlog: protect a focused toast from being held back, record the deep focus target, order a React Toaster by age, clamp or stop on out-of-range durations, let the action wrap and the toaster scroll","toast-qa-7 to -13 stay open as improvements (consumer removal and focus, SC 2.4.11 corner, fixed English names, timer edges, unbounded queue, speech unverified, loose ends)","the live VoiceOver run is parked (ruling A4); no toast.sr.json yet","the live site for this build once it is pushed and deployed","the visual matrix is the designer's to accept; QA could not compare with Figma"]} -->

**What changed.** Nothing in the component: independent QA of the first Toast build (trigger build), verdict **fail** because of one major finding. 13 findings in `toast.qa.md`: 1 major (toast-qa-1, a toast under a native modal dialog is unusable), 5 minor bugs (focus lost when a focused toast is held back, focus return across shadow hosts, a React Toaster that appends holds back the newest toast, out-of-range durations leave at once, the text column collapses with a long action or enlarged text) and 7 improvements. Checked in real Chromium and real React 19: the timer, stacking, Escape and focus return, role=alert, the controlled React Toast, StrictMode, the production build, RTL, zoom, text-only zoom, forced colours, reduced motion, contrast in both modes, the 44 px hit area. 1040 core + 9 React + 67 figma tests, battery 102/102, story runtime 187 entries, axe 0.

**Why.** Independent QA of the first build (trigger build).

**Look at.** `toast.qa.md` (the findings and "Left for the designer"), `artifacts/qa-modal-dialog-toast.png` for the modal case, `artifacts/qa-long-desktop.png` and `artifacts/qa-rootfont-200.png` for the squeezed text column, and the visual matrix.

**QA.** Verdict fail (one major, toast-qa-1). Without it: pass-with-improvements. VoiceOver and the live site did not run.

## 2026-11-09 · v0.1.0 · First build of Toast and the toaster

<!-- {"id":"toast-log-1","date":"2026-11-09","version":"0.1.0","type":"feature","by":"agent","requestedBy":"designer","specVersion":"0.2.0","qa":"not-run","breaking":false,"figma":"359:5719","stories":["Playground","Neutral","Info","Success","Warning","Danger","Title Only","With Action","Error With Retry","No Icon","Not Closable","Toaster","Long Content","Overview"],"tokens":{"added":[],"removed":[],"renamed":[]},"decisions":[{"kind":"rule","status":"accepted","summary":"ruled 2026-11-09: under reduced motion the toast appears without animation (every duration token is 0); no new token"},{"kind":"rule","status":"accepted","summary":"ruled 2026-11-09: the title-to-message gap is spacing/stack/2xs (2); toast/width (360, size/360, primitive-justified) clamps to the viewport minus 32 px; the toaster's edge offset is spacing/inset/md (16) and the gap between toasts spacing/stack/xs (8)"},{"kind":"rule","status":"accepted","summary":"ruled 2026-11-09: max three visible, newest on top; a fourth pushes the oldest visible one back (hidden, timer paused) until there is room; never first-in-first-out"},{"kind":"rule","status":"accepted","summary":"ruled 2026-11-09: when a toast that held focus leaves for any reason (close, action, escape) the toaster gives focus back to where it was before it entered; dismiss() on a toast() handle reports reason close; the docs say to mount ds-toaster early so its live region exists before the first toast"},{"kind":"rule","status":"accepted","summary":"ruled A, 2026-11-09: ds-dismiss is cancellable and the React Toast (not toast()) always cancels it, calls onDsDismiss and leaves when state unmounts it, with a development warning when there is no handler; a behaviour exception to R6, recorded in AGENTS.md"},{"kind":"rule","status":"unreviewed","summary":"the close button's hover tint is color/overlay/hover and its focus is the F13a ring, because Figma draws one state; the close button is 24 px with the F28 44 px hit area below 1280 px; its name is the fixed English Dismiss (a dismiss-label prop, as Alert has, is the open fix)"},{"kind":"rule","status":"unreviewed","summary":"a duration set after the element connects but before its first update restarts the clock, which is how a framework sets properties; found by the React test and fixed in willUpdate"}],"open":["QA for this build has not been run yet","the dismiss-label prop for a translatable close name is not added to Toast (Alert has it)","the live VoiceOver run is parked (ruling A4); no toast.sr.json yet","the live site once it is pushed and deployed","the visual matrix (5 tones, plain and with an action, light and dark) is the designer's to accept"]} -->

**What changed.** First build of Toast: `ds-toast` (React `Toast`, controlled), `ds-toaster` (React `Toaster`) and the `toast()` helper. A brief message in five tones (the tone colours the icon only) with a `title` slot, a message, one small ghost Button in an `action` slot and a close button. It leaves after `duration` (5 s, 8 s with an action, 0 stays), the clock waits under the pointer, under focus and in a hidden tab, and `ds-dismiss` reports `timeout`, `close`, `escape` or `action`. The toaster is a polite live region named Notifications, bottom-end from 768 px and bottom-centre below, the newest three on top; a toast never takes focus, Escape dismisses it and focus returns to where it was. Spec generated from the Figma 08 block (0.2.0, checksum 3963 / 1358919) and the canvas (5 variants, 28 token rows, 29 criteria); 66 unit tests, 4 React tests, a real-browser battery, Code Connect template and recording.

**Why.** Batch B of the launch queue: Badge, Alert, Toast.

**Look at.** The Toaster story (press the buttons: nothing takes focus, four toasts stack three high), Error With Retry, and Escape from inside a toast.

**QA.** Not run yet for this build.
