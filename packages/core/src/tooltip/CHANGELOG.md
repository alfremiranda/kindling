## 2026-12-19 · v0.1.4 · QA run 5 of Tooltip (no colour fallbacks)

<!-- {"id": "tooltip-log-10", "date": "2026-12-19", "version": "0.1.4", "type": "docs", "by": "agent", "requestedBy": "qa", "specVersion": "0.3.0", "qa": "pass-with-improvements", "breaking": false, "figma": "378:7284", "stories": [], "decisions": [], "open": ["tooltip-qa-41 (mini-log entry malformed) to fix", "VoiceOver and the live site did not run"]} -->

**What changed.** Nothing in the component: independent QA (trigger change, working tree on b742ea6). Verdict pass-with-improvements. Fallbacks gone, tokens resolve, no visual change. Battery 75/75, story runtime 247/0, axe 0, visual 9/9. 1 finding: tooltip-qa-41 (improvement).

**Why.** Independent QA of the builder's fix.

**Look at.** `tooltip.qa.md` run 5; `artifacts/visual-overview-dark-desktop.png`.

**QA.** pass-with-improvements. VoiceOver and the live site not run.

## 2026-12-19 · v0.1.4 · Tooltip: no hardcoded colour fallbacks

<!-- {"id": "tooltip-log-9", "date": "2026-12-19", "version": "0.1.4", "type": "fix", "by": "agent", "requestedBy": "designer", "specVersion": "0.3.0", "qa": "pass-with-improvements", "breaking": false, "figma": "378:7284", "stories": [], "decisions": [], "open": []} -->

**What changed.** The `#f9fafb` and `#1e1f22` fallbacks inside `var(--ds-tooltip-foreground)` and `var(--ds-tooltip-background)` are removed (R2, R4 audit finding).

**QA.** Unit tests pass (core 1355/1355). Full component-qa: see the PR.

## 2026-12-02 · v0.1.4 · Tooltip: the fixes of QA run 4

<!-- {"id": "tooltip-log-9", "date": "2026-12-02", "version": "0.1.4", "type": "fix", "by": "agent", "requestedBy": "qa", "specVersion": "0.3.0", "qa": "not-run", "breaking": false, "figma": "378:7284", "stories": ["Placement", "Near The Edge"], "answers": [{"entry": "tooltip-log-8", "answer": "Run 4 (pass-with-improvements): fixed both minor bugs. tooltip-qa-35: anchor positioning applies a jump in scroll a frame after the trigger's rect shows it, so the tooltip now places again for two more frames after the trigger moves (the arrow was drawn on the wrong edge after a sudden scroll of more than 14 px). tooltip-qa-36: a bubble that lies over its trigger is on no side (sideOf returned right), so a trigger as tall as the viewport now gets the chosen side forced and no arrow is drawn while it overlaps. 2 battery checks (3 jump sizes, tall trigger, both modes). Left: tooltip-qa-37 (a display: contents trigger has no box to point at), the observer cost note qa-38, and tooltip-qa-14, for the designer: in the Overview the bubble under a field's input lies on the field's helper text."}], "decisions": [], "open": ["designer: tooltip-qa-14 (a bubble over a field's helper text in the Overview)", "QA pending: none needed for these two (narrow, covered by the battery)"]} -->

**What changed.** Two anchor-mode edge cases: the arrow after a sudden scroll, and a trigger as tall as the viewport.

**Why.** Tooltip QA run 4: pass-with-improvements, two minor bugs.

**Look at.** Nothing visible in the stories: both are covered by the battery.

**QA.** Not run again (narrow fixes with their own battery checks).

## 2026-12-02 · v0.1.3 · Fourth component-qa run of Tooltip (the fixes of tooltip-log-7): verdict pass-with-improvements

<!-- {"id": "tooltip-log-8", "date": "2026-12-02", "version": "0.1.3", "type": "docs", "by": "agent", "requestedBy": "qa", "specVersion": "0.3.0", "qa": "pass-with-improvements", "breaking": false, "figma": "378:7284", "stories": ["Playground", "Placement", "Without Arrow", "Icon Button", "Near The Edge", "Overview"], "decisions": [], "answers": [{"entry": "tooltip-log-7", "answer": "Fourth component-qa run of Tooltip on 75ae9f5 (trigger change, narrow re-verification): the four run-3 findings are fixed on real output. tooltip-qa-24: 744 of 744 edge-band cases clean with a real ds-button and Tab focus (1, 3 and 6-line bubbles, top and bottom, anchor and script, LTR and RTL: arrow tip 8 px, bubble 13 px, ring pixels 0 changed; the run-3 build fails 96 of 744), the 3872-case sweep and the 4032-case grid clean against one oracle derived from the rule (preferred, opposite, across, roomiest, 8 px margin) for both modes, the four data-override rules 32 of 32, keepInView never slides along the placement axis. tooltip-qa-25: an id that moves between two connected elements is followed both ways and over three hops, identical to the run-2 build. tooltip-qa-26: a display: contents trigger opens on focus and hover. tooltip-qa-27: strings fixed in source, build and Docs page. Regressions looked for and not found: AX trees of the six stories byte-identical to run 3, battery 71/71, runtime 239/0, core 1332/1332, ring and arrow geometry identical, Tabs scroller and dialog, RTL, text size 100/200/400 %, script rounding, 200 open/close cycles and 400 of 400 collected. Two minor bugs, neither caused by the fixes: tooltip-qa-35 (anchor mode, one instant scroll step over 14 px while open leaves the arrow on the wrong edge: run-2 and run-3 builds do the same; severity is the designer's call) and tooltip-qa-36 (a trigger as tall as the viewport with placement top or bottom: the anchored bubble stays on the trigger when the rule says right, script mode goes beside it). Improvements: tooltip-qa-14 (narrowed: the field's label is clear, the bubble now covers its helper text), tooltip-qa-37 (a display: contents trigger's bubble opens in the viewport corner and never closes on scroll-out). Notes qa-38 to -40 (the id test costs 2 to 3 times run 3's observer cost, still 7 to 9 times below run 2; open from code scrolled out differs by mode; nothing-fits margins). VoiceOver and the live site not run."}], "open": ["builder: tooltip-qa-35, -36 (minor bugs), -37, -14 (improvements)", "designer: severity of tooltip-qa-35 (minor as filed, major turns the verdict to fail); accept the visual matrix; tooltip-qa-14 helper text; run the VoiceOver scenarios (artifacts/qa-scripts/tooltip.sr.json)"]} -->

**What changed.** Nothing in the component: independent QA of tooltip-log-7 (commit 75ae9f5, trigger `change`). Report: `tooltip.qa.md` (run 4 on top, runs 3 to 1 kept below).

**Why.** Verify the fixes of QA run 3 (the edge band, an id that moves, a display: contents trigger, the strings, the Overview spacing) on real rendered output and look for regressions the shared side rule may have caused.

**Look at.** `tooltip.qa.md` (run 4), `artifacts/run4/qa-r4-edgeband-anchor-top-one-k44.png`, `artifacts/run4/qa-r4-scroll-arrow-anchor-60.png`, `artifacts/run4/qa-r4-tall-anchor-over-trigger.png`, `artifacts/run4/qa-r4-overview-6112-390-You_can_rena.png`.

**QA.** pass-with-improvements (0 blocker, 0 major, 2 minor bugs, 2 improvements, notes qa-38 to qa-40). VoiceOver and NVDA not run, live site not run (commit not pushed), no live Figma comparison, WebKit and Firefox engines not checked.

## 2026-12-02 · v0.1.3 · Tooltip: the fixes of QA run 3

<!-- {"id": "tooltip-log-7", "date": "2026-12-02", "version": "0.1.3", "type": "fix", "by": "agent", "requestedBy": "qa", "specVersion": "0.3.0", "qa": "not-run", "breaking": false, "figma": "378:7284", "stories": ["Overview", "Placement", "Near The Edge"], "answers": [{"entry": "tooltip-log-6", "answer": "Run 3 (pass-with-improvements): fixed the three minor bugs and the stale strings. tooltip-qa-24: anchor positioning and the script now choose the side with one margin-aware rule (chooseSide: preferred, opposite, across, roomiest); anchor positioning is told the answer with data-override (top, bottom, left, right) where the browser's own flip test, which ignores the 8 px margin, would keep the wrong side; keepInView slides along the edge only, never towards the trigger, so a trigger 41 to 108 px under the top edge keeps its arrow tip 8 px away. tooltip-qa-25: an id that moves to another connected element is followed. tooltip-qa-26: a trigger with display: contents is not treated as out of view. tooltip-qa-27: stale strings. tooltip-qa-14: 56 px under each Overview field, tooltips below. 3 unit tests and 3 battery checks (the edge band swept from 30 to 108 px in both modes). Notes qa-28 to -33 and the one IntersectionObserver per tooltip are left as notes."}], "decisions": [], "open": ["QA pending: run 4 (narrow)"]} -->

**What changed.** See the entry: the margin-aware side rule shared by both ways of placing, id moves, display: contents, strings, Overview spacing.

**Why.** Tooltip QA run 3: pass-with-improvements, three minor bugs, one of them a hole in the ruling that the arrow never notches the focus ring.

**Look at.** Placement, Near The Edge and Overview.

**QA.** Not run yet.

## 2026-12-02 · v0.1.2 · Third component-qa run of Tooltip (the rulings of 2026-12-02): verdict pass-with-improvements

<!-- {"id": "tooltip-log-6", "date": "2026-12-02", "version": "0.1.2", "type": "docs", "by": "agent", "requestedBy": "qa", "specVersion": "0.3.0", "qa": "pass-with-improvements", "breaking": false, "figma": "378:7284", "stories": ["Playground", "Placement", "Without Arrow", "Icon Button", "Near The Edge", "Overview"], "decisions": [], "answers": [{"entry": "tooltip-log-5", "answer": "Third component-qa run of Tooltip on 14d8cf5 (trigger change): every ruling of 2026-12-02 works on real output. Offset to the arrow tip: with a real focus ring the arrow tip is 8 px and the bubble 13 px from the trigger (7.62 to 8 in script mode, rounded to whole pixels), 0 ring pixels changed by the tooltip in 32 of 32 arrow-on cases, arrow=false gap 8; the 4032-case grid with every expectation re-derived is clean (the same grid fails 864 of 864 on the run-2 build). Across-axis step verified; closes when the trigger leaves the viewport or its scroller (script mode too), reopens with keyboard focus and never on hover, `open` exempt; max-width in rem (240, 480, 960 px at 100, 200, 400 % text, no more cover at 400 %); one MutationObserver per tree (1 against 1500 live, 0.023 ms per batch against 0.397 at 1500 tooltips) and no leaks. Mixin unchanged for 195 stories without a tooltip, AX tree of the six stories identical to run 2, battery 67/67, runtime 239/0, core 1325/1325. Three minor bugs: tooltip-qa-24 (anchor mode, a trigger 41 to 48 px from the top or bottom edge: the shifted bubble puts the arrow tip inside the ring), tooltip-qa-25 (an id that moves between two connected elements is no longer followed), tooltip-qa-26 (a display: contents trigger never opens its tooltip). Open improvements: tooltip-qa-14 (field tooltips cover the label at 390 and 320 px), tooltip-qa-27 (three stale doc strings). VoiceOver and the live site not run."}], "open": ["builder: tooltip-qa-24, -25, -26 (minor bugs), -14, -27 (improvements)", "designer: tooltip-qa-24 is the one hole in the 'arrow never notches the ring' ruling; run the VoiceOver scenarios (artifacts/qa-scripts/tooltip.sr.json)"]} -->

**What changed.** Nothing in the component: independent QA of tooltip-log-5 (commit 14d8cf5, trigger `change`). Report: `tooltip.qa.md` (run 3 on top, runs 2 and 1 kept below).

**Why.** Verify the rulings of 2026-12-02 (offset to the arrow tip, across-axis step, closing and reopening with the trigger's visibility, max-width in rem, one observer per tree) on real rendered output and look for regressions they may cause.

**Look at.** `tooltip.qa.md` (run 3), `artifacts/run3/qa-ring-arrow-top-anchor.png`, `artifacts/run3/qa-edgeband-anchor-k44.png`, `artifacts/run3/qa-overview-390-You_can_rena.png`, `artifacts/run3/r3-observers-6112.txt`.

**QA.** pass-with-improvements (0 blocker, 0 major, 3 minor bugs, 2 improvements, 6 notes). VoiceOver and NVDA not run, live site not run (commit not pushed), no live Figma comparison, WebKit and Firefox engines not checked.

## 2026-12-02 · v0.1.2 · Tooltip: the rulings of 2026-12-02 on the final report

<!-- {"id": "tooltip-log-5", "date": "2026-12-02", "version": "0.1.2", "type": "fix", "by": "agent", "requestedBy": "designer", "specVersion": "0.3.0", "qa": "not-run", "breaking": false, "figma": "378:7284", "stories": ["Playground", "Placement", "Without Arrow", "Icon Button", "Near The Edge", "Overview"], "decisions": [{"kind": "rule", "status": "accepted", "summary": "The offset is to the arrow tip, so the arrow never notches the focus ring (Cowork, 2026-12-02)"}, {"kind": "rule", "status": "accepted", "summary": "Above or below when neither side of its own axis fits; closes when the trigger leaves the viewport and reopens with keyboard focus only (Cowork, 2026-12-02)"}, {"kind": "rule", "status": "accepted", "summary": "max-width in rem; one shared MutationObserver per tree (Cowork, 2026-12-02)"}], "open": ["QA pending"]} -->

**What changed.** The offset is measured to the arrow tip (the bubble sits 8 + 5 px from the trigger, 8 with no arrow); the bubble goes above or below when neither side of its own axis fits (now in the block); it closes when its trigger leaves the viewport or its scroller (an IntersectionObserver, so the script-placed case is covered too) and reopens when the trigger returns while it still has keyboard focus, not if hover had opened it; max-width is in rem (15rem at 16 px); one MutationObserver per tree instead of one per tooltip; the info flag is dropped (the block says it now). The Overview caption reads "As a description". Spec re-read from Figma (block 4328 chars, 66 lines).

**Why.** Cowork's rulings on tooltip-qa-5, -12, -15, -16 and -17 (to-code, 2026-12-02).

**Look at.** Placement and Near The Edge at 320 px; the focus ring on every placement; Overview.

**QA.** Not run yet.

## 2026-11-27 · v0.1.1 · Second component-qa run of Tooltip (the fixes of tooltip-log-3): verdict pass-with-improvements

<!-- {"id": "tooltip-log-4", "date": "2026-11-27", "version": "0.1.1", "type": "docs", "by": "agent", "requestedBy": "qa", "specVersion": "0.3.0", "qa": "pass-with-improvements", "breaking": false, "figma": "378:7284", "stories": ["Playground", "Placement", "Without Arrow", "Icon Button", "Near The Edge", "Overview"], "decisions": [], "answers": [{"entry": "tooltip-log-3", "answer": "Second component-qa run of Tooltip on c8770b4 (trigger change): every major of run 1 is fixed on real output. tooltip-qa-1: a field's helper and error text stay next to the tooltip on input, textarea, select, switch, checkbox and with an author aria-description, 19 cases, the hidden span adds no node to the AX tree. tooltip-qa-2: any load order, all eight controls. tooltip-qa-3: 720 of 720 grid cases clean, a new 4032-case grid clean (the same grid fails 384 of 864 on the run-1 build), every story at 320 and 390 in both modes and directions. tooltip-qa-4: removed, replaced, put back, in a shadow root, React 19 plain and StrictMode. tooltip-qa-6, -7, -8, -9, -10, -11, -13 fixed. Mixin unchanged for 195 stories without a tooltip. Battery 62/62, runtime 239/0, core 1320/1320. No major or blocker left. Open: tooltip-qa-5 (designer ruling), tooltip-qa-12 (400 % text, unchanged), and five improvements: tooltip-qa-14 (Overview bubble over a caption and helper text), -15 (script mode: a trigger clipped by its scroller leaves a floating bubble), -16 (spec, AC and docs do not say the tooltip closes when its trigger leaves the viewport, nor the across-axis step), -17 (one MutationObserver per tooltip, cost linear in the number of tooltips: 1 ms per DOM batch at 4000), plus notes -18 to -23. VoiceOver not run, live site not run (not pushed), WebKit and Firefox engines not installed."}], "open": ["designer: tooltip-qa-5 and tooltip-qa-16 rulings; accept the visual matrix; run the VoiceOver scenarios (artifacts/qa-scripts/tooltip.sr.json)", "builder: tooltip-qa-14, -15, -16, -17 (improvements)"]} -->

**What changed.** Nothing in the component: independent QA of tooltip-log-3 (commit c8770b4, trigger `change`). Report: `tooltip.qa.md` (run 2 on top, run 1 kept below).

**Why.** Verify the fixes of the first QA run on real rendered output and look for regressions they may cause.

**Look at.** `tooltip.qa.md` (run 2), `artifacts/run2/visual-overview-light-desktop.png`, `artifacts/run2/qa-overview-390-You_can_rena.png`, `artifacts/run2/qa-scroller-clipped-trigger-script-bubble-floats.png`, `artifacts/run2/q17-field2.txt`.

**QA.** pass-with-improvements (0 blocker, 0 major, 1 bug minor still open from run 1 (qa-5), 5 improvements, 6 notes). VoiceOver and NVDA not run, live site not run, no live Figma comparison.

## 2026-11-26 · v0.1.1 · Tooltip: the fixes of the first QA run

<!-- {"id": "tooltip-log-3", "date": "2026-11-26", "version": "0.1.1", "type": "fix", "by": "agent", "requestedBy": "qa", "specVersion": "0.3.0", "qa": "not-run", "breaking": false, "figma": "378:7284", "stories": ["Playground", "Placement", "Without Arrow", "Icon Button", "Near The Edge", "Overview"], "answers": [{"entry": "tooltip-log-2", "answer": "Fixed the four majors and the code bugs of the first QA run. tooltip-qa-1: the mixin turns a control's aria-description string (a field's helper or error text) into a hidden element in the control's shadow root and lists it before the tooltip, so the tooltip is added to the description and never replaces it (input, textarea, select, switch, in a field or with their own aria-description). tooltip-qa-2: a trigger that is not defined yet is not wired; the tooltip waits for customElements.whenDefined. tooltip-qa-3: when the bubble fits on neither side of its own axis it goes across (above, then below) before it is shifted, in the script path and, with a data-override rule and position-try-fallbacks, with anchor positioning; 320 px no longer lets a start or end tooltip cover its trigger. tooltip-qa-4: the tooltip keeps watching its tree for as long as it has a for: a trigger that leaves closes it and takes the relationship back, one that takes the id (a React key remount) is wired. tooltip-qa-6: focus within 150 ms of a pointer press on the trigger does not open it (a text field is always focus-visible). tooltip-qa-7: while open it follows the trigger frame by frame (the script path did not), and closes when the trigger leaves the viewport (tooltip-qa-12, the viewport case). tooltip-qa-8: the Overview story uses ds-field instead of aria-label on the input host. tooltip-qa-9: ds-button's no-label warning counts ariaLabelledByElements. tooltip-qa-10: the Overview shows all eight controls and its first tooltip is open. tooltip-qa-11: Escape on a tooltip opened from code clears open. tooltip-qa-13: story paddings at 320 px. Also: the host getter answers from aria-describedby when nothing was set through it, and a for that finds nothing warns once. Not changed: tooltip-qa-5 (the arrow and the focus ring), which needs a ruling; the 240 px max-width at 400% text (tooltip-qa-12)."}], "decisions": [{"kind": "rule", "status": "unreviewed", "summary": "A control's string description (aria-description) is kept as a hidden element in its shadow root whenever an external description is added, because the browser ignores the string once a list of elements is set"}, {"kind": "rule", "status": "unreviewed", "summary": "The tooltip closes when its trigger leaves the viewport entirely, unless it was opened from code"}], "open": ["designer: tooltip-qa-5 (the 5 px arrow notches 3 px of the 6 px focus ring: keep it and reword a11y-5, or move tooltip/offset to 8 plus the arrow in Figma); accept the visual matrix; run the VoiceOver scenarios (artifacts/qa-scripts/tooltip.sr.json)", "QA pending: second run"]} -->

**What changed.** The four majors (a field's description kept, a control defined after the tooltip, a start or end tooltip on a narrow screen, a trigger that comes and goes), the code bugs (a press that opens a text field's tooltip, a bubble that does not follow its trigger, Escape on `open`), the Overview story, the Button warning, and 15 new unit tests and 17 battery checks.

**Why.** `tooltip.qa.md`: verdict fail.

**Look at.** The Overview story (fields, all eight controls) and Near The Edge at 320 px.

**QA.** Not run yet (second run).

## 2026-11-26 · v0.1.0 · First component-qa run of Tooltip and the AriaRefs mixin: verdict fail

<!-- {"id": "tooltip-log-2", "date": "2026-11-26", "version": "0.1.0", "type": "docs", "by": "agent", "requestedBy": "qa", "specVersion": "0.3.0", "qa": "fail", "breaking": false, "figma": "378:7284", "stories": ["Playground", "Placement", "Without Arrow", "Icon Button", "Near The Edge", "Overview"], "decisions": [], "answers": [{"entry": "tooltip-log-1", "answer": "First component-qa run of Tooltip and of the AriaRefs mixin: verdict fail. Four major bugs: tooltip-qa-1 (a ds-field helper text and error is replaced by the tooltip text on ds-input, textarea, select, switch), tooltip-qa-2 (tooltip defined before the control: no description ever), tooltip-qa-3 (start or end tooltip covers its trigger and ring at 320 px and in the Overview at 390 px), tooltip-qa-4 (a removed or replaced trigger leaves a stuck tooltip or an undescribed trigger). Four minor bugs and five improvements. Passing: builder battery 45/45, story runtime 239 clean, core 1305/1305, mixin before/after identical on 195 stories, 720-case placement grid except tooltip-qa-3, React 19. VoiceOver not run (EPERM), live site not run (not pushed)."}], "open": ["tooltip-qa-1", "tooltip-qa-2", "tooltip-qa-3", "tooltip-qa-4"]} -->

**What changed.** Nothing in the component: independent QA of tooltip-log-1 (commit 53e9512, trigger `build`). Report: `tooltip.qa.md`.

**Why.** Build QA of the Tooltip and of the forwarding mixin on every ds-* control.

**Look at.** `tooltip.qa.md`, `artifacts/qa-overview-input-tooltip-390.png`, `artifacts/q15-field.txt`, `artifacts/q16-order.txt`.

**QA.** fail (4 major, 4 minor, 5 improvements). VoiceOver not run (macOS blocked Guidepup, EPERM), live site not run (commit not pushed), no live Figma comparison.

## 2026-11-26 · v0.1.0 · Tooltip: first build from the Figma 08 block (specVersion 0.3.0)

<!-- {"id": "tooltip-log-1", "date": "2026-11-26", "version": "0.1.0", "type": "feature", "by": "agent", "requestedBy": "designer", "specVersion": "0.3.0", "qa": "not-run", "breaking": false, "figma": "378:7284", "stories": ["Playground", "Placement", "Without Arrow", "Icon Button", "Near The Edge", "Overview"], "decisions": [{"kind": "rule", "status": "accepted", "summary": "Relationship in three tiers: a native trigger gets aria-describedby, a ds-* trigger gets ariaDescribedByElements (ariaLabelledByElements for purpose=label) which every ds-* control forwards to its native element through one shared mixin, and aria-description mirrors the text where element reflection is missing (Cowork, 2026-11-10)"}, {"kind": "rule", "status": "accepted", "summary": "purpose = description | label is a code-only prop; label names an icon-only trigger (Cowork, 2026-11-10)"}], "open": ["QA pending"]} -->

**What changed.** `ds-tooltip` (role tooltip, top layer, hover and focus timing, hoverable, Escape), the shared `ariaRefs` forwarding mixin on every `ds-*` control, the React wrapper, the Code Connect template and a browser battery.

**Why.** Batch C's last component; Cowork approved the three-tier proposal and a mixin on every control on 2026-11-10.

**Look at.** Placement, Near The Edge and Icon Button stories, then the Docs page for the three tiers.

**QA.** Not run yet.
