## 2026-12-23 · v0.2.4 · Tabs: duplicate tab values warn; spec re-read from Figma

<!-- {"id":"tabs-log-16","date":"2026-12-23","version":"0.2.4","type":"fix","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"not-run","breaking":false,"figma":"387:7586","stories":["Playground"],"answers":[{"entry":"tabs-log-15","answer":"tabs-qa-41 fixed: warnNames warns once per duplicate value. tabs-qa-19 and -20 resolved by a fresh Figma read of the 08 block (valid YAML; selection and precedence now in the spec; six Tab-set props added). tabs-qa-39 accepted as a minor finding (under 0.6 px)."}],"decisions":[],"open":["tabs-qa-38 (touch extender dead band)","designer: visual acceptance; VoiceOver on the Mac"]} -->

**What changed.** `<ds-tabs>` warns once in development for each value two tabs share, naming it. The spec was regenerated from a new Figma read of the Tabs 08 block: icon, glyph, selected, state, tab-4 and tab-5 props, the selection note and the disabled precedence row. Property recording unchanged (Tabs set matches).

**Why.** Close tabs-qa-41, -19, -20; accept -39.

**Look at.** Console in the Playground with two tabs sharing a value.

**QA.** Unit test added (tabs 49/49); component-qa not re-run.

## 2026-12-23 · v0.2.4 · QA run 8 of tabs-log-14

<!-- {"id":"tabs-log-15","date":"2026-12-23","version":"0.2.4","type":"docs","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"pass-with-improvements","breaking":false,"figma":"387:7586","stories":["Playground","Overflow","Overview"],"answers":[{"entry":"tabs-log-14","answer":"QA run 8: tabs-qa-10, -13, -16, -24, -34 and -35 verified fixed with their original repros (status resolved kept). tabs-qa-39 is not fixed: the last tab of a scrolling row is still 0.25 to 0.53 px outside the clip in LTR and RTL, identical with the old reveal logic, because scrollWidth is whole pixels; re-opened with a layout fix. New: tabs-qa-41 (duplicate values not warned)."}],"decisions":[],"open":["tabs-qa-39 (re-opened)","tabs-qa-41","designer: visual acceptance of the matrix; VoiceOver on the Mac"]} -->

**What changed.** Nothing in the component: independent QA (trigger change) of tabs-log-14 in the working tree. Verdict **pass-with-improvements**. Typecheck, build, core 1492/1492, tabs battery 63/63, story runtime 286/0, sr matcher 31/31, visual 9/9. Six fixes hold; tabs-qa-39 re-opened (status open), tabs-qa-41 added.

**Why.** Verify the seven fixes of tabs-log-14.

**Look at.** `tabs.qa.md` Run 8; `artifacts/qa-scripts/p-out.txt` (fix probes) and `o.txt` against `o_old.txt` (the clip measurements).

**QA.** VoiceOver, Safari, Firefox and the live site did not run.

## 2026-12-23 · v0.2.4 · Tabs: seven open QA findings fixed

<!-- {"id":"tabs-log-14","date":"2026-12-23","version":"0.2.4","type":"fix","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"not-run","breaking":false,"figma":"387:7586","stories":["Playground","Disabled Tab","Overflow"],"answers":[{"entry":"tabs-log-13","answer":"tabs-qa-10, -13, -16, -24, -34, -35 and -39 fixed and marked resolved in tabs.qa.md; tabs-qa-19 (spec re-read) and -38 (design choice) left alone. A QA run re-checks them."}],"decisions":[],"open":["QA re-run for the seven findings","tabs-qa-19 and -38 untouched on purpose"]} -->

**What changed.** (10) A shown panel is a tab stop only when nothing in it can really take focus: disabled, hidden, inert, tabindex -1 and display:none controls no longer count, summary, contenteditable and controls on audio/video do; content added, removed or toggled later is noticed (observer). (13) A panel no tab claims loses `aria-labelledby` and `tabindex`; re-valuing the selected tab's `value` keeps it selected. (16) Development warning, once, for a tab with no text and no `aria-label`, and for a tablist with no `label`; docs say an icon-only tab needs `aria-label` and that the tablist is named by `label` only. (24) A change of `dir` on the tablist or any ancestor re-places the indicator. (34) The React `Tabs` warns in development when `value` is undefined. (35) With every tab disabled the first tab is the tab stop and the arrows, Home and End move over the disabled tabs. (39) The reveal scrolls to the rounded-out box (floor on the start side, ceil on the end), so the last tab in RTL is not 0.84 px out.

**Why.** Open findings from QA run 7.

**Look at.** Nothing visible changes except the RTL end of a scrolling row (under 1 px).

**QA.** Not re-run. Core 1492 tests, React 19, typecheck, tabs browser battery 63/63.

## 2026-12-23 · v0.2.3 · QA run 7 of the 2026-12-02 block re-read

<!-- {"id":"tabs-log-13","date":"2026-12-23","version":"0.2.3","type":"docs","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"pass-with-improvements","breaking":false,"figma":"387:7586","stories":["Overview","Playground"],"answers":[{"entry":"tabs-log-12","answer":"QA run 7 done: verdict pass-with-improvements, no new findings. Typecheck, build, core 1448, React and theme tests pass; tabs battery 63/63, story runtime 286 entries clean, sr matcher 31/31, axe 0 in both modes, visual matrix 9/9 with no overflow and reduced motion clean. VoiceOver and the live site did not run."}],"decisions":[],"open":["designer: visual acceptance of the matrix; VoiceOver on the Mac"]} -->

**What changed.** Nothing in the component: independent QA after the 2026-12-02 re-read of the block. Run section added to `tabs.qa.md`; verdict pass-with-improvements, no new findings.

**Why.** Trigger change (tabs-log-12 was newer than run 6).

**Look at.** `artifacts/visual-overview-*.png`. Note the artifacts folder is gitignored and earlier runs' files are gone from this checkout.

**QA.** pass-with-improvements. VoiceOver, Safari, Firefox and the live site did not run.

## 2026-12-02 · v0.2.3 · Tabs: the block was re-read (the disabled-tab wording)

<!-- {"id": "tabs-log-12", "date": "2026-12-02", "version": "0.2.3", "type": "docs", "by": "agent", "requestedBy": "designer", "specVersion": "0.2.0", "qa": "not-run", "breaking": false, "figma": "387:7586", "stories": ["Playground"], "decisions": [], "open": ["QA pending"]} -->

**What changed.** The Tabs block's note for the disabled prop now says it is focusable and the arrow keys land on it but never select it (it said "skipped by arrow keys"); spec re-read from Figma (block 4314 chars, 69 lines); the sets are unchanged (6 and 42 variants). No component change: the code already did this.

**Why.** Cowork updated Figma (to-code, 2026-12-02).

**Look at.** Nothing visible.

**QA.** Not run yet.

## 2026-11-26 · v0.2.2 · QA run 6 of the Tabs run 5 fix

<!-- {"id": "tabs-log-11", "date": "2026-11-26", "version": "0.2.2", "type": "docs", "by": "agent", "requestedBy": "qa", "specVersion": "0.2.0", "qa": "pass-with-improvements", "breaking": false, "figma": "387:7586", "stories": ["Line", "Pill", "Segmented", "Overview"], "answers": [{"entry": "tabs-log-10", "answer": "QA run 6 done on commit a5e74ed: verdict pass-with-improvements. tabs-qa-37 is resolved: below 1280 px the Line, Pill and Segmented tablist is as tall as its tabs (40 md, 32 sm) and the Line underline sits on the baseline. Verified in 240 fixtures (look x size x LTR/RTL x light/dark x 3 and 8 tabs x 1279, 1024, 834, 390 and 320 px, each against 1440 px): box, underline-to-baseline gap 0, the sibling below does not move, no vertical overflow, and a pixel profile through the selected and an unselected tab equal to desktop (Line and Pill max delta 0 of 255); the Line rows on tablet and mobile are identical to run 4 and Playground at 320 px and 200 % zoom has 0 differing pixels against run 4. tabs-qa-29, -30 (now whole) and -31 still hold (36 hit-test fixtures, 12 real-click scans, 3 real taps, no vertical overflow in 72 fixtures, full-bleed Segmented at 320 px in 48 combinations and at root font 200 %). tabs-qa-40 is resolved: with the old rule display:block injected, the battery's new geometry check fails in 8 of 8 Line and Pill fixtures. tabs-qa-14 is recorded as resolved (in effect since -29). The docs sentences are in and render (part of tabs-qa-32); the block copy line is still a Figma edit. Battery 63/63, story runtime 232 entries, axe 0, 1431 tests, React 24 PASS and the same one old FAIL, AX tree and key paths byte-identical to run 5. No new findings. VoiceOver (no tabs.sr.json), Safari, Firefox, Windows forced colours, Figma and the live site did not run."}], "decisions": [{"kind": "rule", "status": "unreviewed", "summary": "tabs-qa-14 is recorded as resolved by this run, because the 44 px extender it asked for has been verified with real hit-tests since tabs-qa-29 (the proposed AC tabs-rsp-3 was not added; tabs-rsp-2 carries the extender)"}, {"kind": "rule", "status": "unreviewed", "summary": "The verdict is pass-with-improvements: no blocker or major is open; the open minors (tabs-qa-10, -13) and the improvements are the ones carried over and left for the designer"}], "open": ["designer: visual acceptance of the matrix in artifacts/run6/visual (Line rows on tablet and mobile first)", "designer or Cowork: the block copy line 'skipped by arrow keys' (part of tabs-qa-32), a Figma edit", "designer: tabs-qa-10, -13, -16, -19, -24, -27, -28, -34, -35, -38, -39 unchanged", "builder, optional: AC tabs-int-11 for the cancelable ds-change (tabs-qa-33)"]} -->

**What changed.** Nothing in the component: independent QA of the fix for tabs-qa-37 (trigger change, commit a5e74ed, nothing pushed), verdict **pass-with-improvements**. 40 findings in `tabs.qa.md`, none new. Below 1280 px the Line, Pill and Segmented tablist is as tall as its tabs again (40 md, 32 sm), the Line baseline is directly under the tabs and the blue underline sits on it, in 240 fixtures (LTR and RTL, light and dark, 1279 down to 320 px) and pixel for pixel as in run 4. The 44 px hit target, no vertical scroll and the full-bleed Segmented at 320 px still hold; focus rings, scroll-into-view, keyboard, axe, the AX tree and the React Tabs show no regression. The battery's new box check was tested against the old rule and fails on it.

**Why.** Independent QA of tabs-log-10 (trigger change).

**Look at.** `artifacts/run6/qa6-line-rows-tablet-light-vs-run4.png` (run 4 left, run 6 right), `artifacts/run6/visual/` for the matrix, `artifacts/qa-scripts/README.txt` to re-run the probes (`QA_RUN=run6`, `STORYBOOK_URL=...`).

**QA.** Verdict pass-with-improvements. VoiceOver, Safari, Firefox, Windows forced colours, Figma and the live site did not run.

## 2026-11-26 · v0.2.2 · Tabs: QA run 5 fix (the list keeps the tabs' height)

<!-- {"id": "tabs-log-10", "date": "2026-11-26", "version": "0.2.2", "type": "fix", "by": "agent", "requestedBy": "qa", "specVersion": "0.2.0", "qa": "not-run", "breaking": false, "figma": "387:7586", "stories": ["Line", "Pill", "Overview"], "decisions": [], "open": ["QA pending"]} -->

**What changed.** The tablist is a formatting context (display: flow-root), so the scroller's negative margin shrinks it and the host back to the tabs' height below 1280 px instead of collapsing through it: the Line baseline is under the tabs and the underline sits on it again (tabs-qa-37). The battery measures host height against tab height and the underline against the baseline at 834 and 390 px (tabs-qa-40). The docs say ds-change is cancellable and the React Tabs needs onDsChange (tabs-qa-32).

**Why.** Fixes the findings of the last QA run.

**Look at.** The stories named in the entry.

**QA.** Not run yet.

## 2026-11-26 · v0.2.1 · QA run 5 of the Tabs run 4 fixes

<!-- {"id": "tabs-log-9", "date": "2026-11-26", "version": "0.2.1", "type": "docs", "by": "agent", "requestedBy": "qa", "specVersion": "0.2.0", "qa": "fail", "breaking": false, "figma": "387:7586", "stories": ["Overflow", "Playground", "Overview"], "answers": [{"entry": "tabs-log-8", "answer": "QA run 5 done on commit e6b11cf: verdict fail, one major. Verified with real hit-tests, real wheel and real touch in Chromium and real React 19: tabs-qa-29 (a pointer hits 44 px over every tab below 1280 px, 36 fixtures plus real clicks at the edges of a scrolling row and real taps), the vertical half of tabs-qa-30 (no row has vertical overflow, a vertical wheel or swipe scrolls the page and not the row, a horizontal one scrolls the row), tabs-qa-31 (a true full-bleed Segmented at 320 px stays inside the viewport with 3, 5 and 8 options, md and sm, hugging and full-width, LTR and RTL, light and dark, and at root font 200 %). tabs-qa-32 is partly fixed (the block copy and two mdx sentences remain), tabs-qa-36 is resolved in effect (only the date changed; Figma was not read). New major, tabs-qa-37: below 1280 px the Line and Pill tablist is 44 px tall instead of 40 / 32 because the scroller's negative margin collapses through the display:block list, so the Line baseline is drawn 2 px (md) or 6 px (sm) under the tabs and the underline floats above it, at rest, in every Line row on tablet and mobile; display: flow-root on .list fixes it (tried). New improvements: tabs-qa-38 (the extender in the full-width row's padding takes 2.5 / 6.5 px from a control flush above and 1.5 / 5.5 px from one flush below), -39 (RTL End leaves the last tab 0.84 px outside the clip, not caused by this commit), -40 (the new tests assert CSS text and hits, not box geometry). Battery 62/62, story runtime 232 entries, axe 0, 1430 tests, React 24 PASS and the same one old FAIL as run 4, AX tree and key paths equal run 4. VoiceOver (no tabs.sr.json), Safari, Firefox, Windows forced colours, Figma and the live site did not run."}], "decisions": [{"kind": "rule", "status": "unreviewed", "summary": "tabs-qa-37 is rated major, not blocker: the labels, the focus rings and the operation are intact, it is the Line look below 1280 px (the gap between underline and baseline, 2 px md and 6 px sm); it is the same visual defect as tabs-qa-30 and a regression against run 4"}, {"kind": "rule", "status": "unreviewed", "summary": "tabs-qa-30 is recorded as half resolved (vertical scroll fixed) and continues as tabs-qa-37, so the major is counted once"}], "open": ["builder: tabs-qa-37 (display: flow-root on .list, then re-run the battery plus the geometry check of tabs-qa-40), -32 (two mdx sentences), -38 to -40", "designer or Cowork: tabs-qa-32 (the block copy still says 'skipped by arrow keys')", "designer: tabs-qa-10, -13b to d, -16, -19, -24, -27, -28 unchanged from run 4"]} -->

**What changed.** Nothing in the component: independent QA of the fixes for run 4 (trigger change, commit e6b11cf, nothing pushed), verdict **fail** because of one major. 40 findings in `tabs.qa.md`. Delivered and verified with real hit-tests, wheel and touch: the 44 px extender is no longer clipped (a pointer hits 44 px over every tab below 1280 px), no row scrolls vertically, a full-bleed Segmented at 320 px stays inside the viewport, also at root font 200 %. Not delivered: the same DOM change makes the Line and Pill tablist 44 px tall below 1280 px (the scroller's negative margin collapses through the display:block list), so the Line baseline is drawn 2 px (md) or 6 px (sm) under the tabs and the blue underline floats above it (tabs-qa-37, major; `display: flow-root` on `.list` fixes it). Three improvements: the extender's dead band (tabs-qa-38), the RTL end of a scrolling row (tabs-qa-39), tests that assert CSS text and not geometry (tabs-qa-40).

**Why.** Independent QA of tabs-log-8 (trigger change).

**Look at.** `artifacts/run5/qa5-line-rows-tablet-light-vs-run4.png` (run 4 left, run 5 right), `artifacts/run5/qa5-line-sm-tablet.png`, `artifacts/run5/visual/` for the matrix, `artifacts/run5/qa5-segmented-fullbleed-320*.png`, and `artifacts/qa-scripts/README.txt` to re-run the probes (`QA_RUN=run5`, `STORYBOOK_URL=...`).

**QA.** Verdict fail. VoiceOver, Safari, Firefox, Windows forced colours, Figma and the live site did not run.

## 2026-11-26 · v0.2.1 · Tabs: QA run 4 fixes (the extender, vertical scroll, full-bleed Segmented)

<!-- {"id": "tabs-log-8", "date": "2026-11-26", "version": "0.2.1", "type": "fix", "by": "agent", "requestedBy": "qa", "specVersion": "0.2.0", "qa": "not-run", "breaking": false, "figma": "387:7586", "stories": ["Overflow", "Playground", "Overview"], "decisions": [{"kind": "rule", "status": "unreviewed", "summary": "The scroller is a child of the tablist: the tablist draws the look, the scroller scrolls the tabs"}, {"kind": "rule", "status": "unreviewed", "summary": "The extender lives in the scroller's padding, undone by a negative margin"}], "open": ["QA pending"]} -->

**What changed.** A scroller inside the tablist now carries the 44 px touch extender as padding with a matching negative margin, so the scrolling row no longer clips it and the tabs keep their height (tabs-qa-29); the row is overflow-y hidden, so a wheel or swipe never lifts it (tabs-qa-30); the Segmented track is border-box (tabs-qa-31). The Segmented extender is 44 tall, not 42 (its transparent border is taken back). Stale wording about disabled tabs and Segmented scrolling is corrected (tabs-qa-32). The battery now hit-tests above and below every tab, checks the wheel and a full-bleed Segmented at 320 px.

**Why.** Fixes the findings of the last QA run.

**Look at.** The stories named in the entry.

**QA.** Not run yet.

## 2026-11-26 · v0.2.0 · QA run 4 of the Cowork rulings of 2026-11-10

<!-- {"id": "tabs-log-7", "date": "2026-11-26", "version": "0.2.0", "type": "docs", "by": "agent", "requestedBy": "qa", "specVersion": "0.2.0", "qa": "fail", "breaking": false, "figma": "387:7586", "stories": ["Overflow", "Disabled Tab", "Playground", "Overview"], "answers": [{"entry": "tabs-log-6", "answer": "QA run 4 done on commit 2a31613: verdict fail, three majors, all about the 44 px touch extender and the Segmented track. Delivered and verified in real Chromium and real React 19: every look scrolls in its own row with the selected tab fully in view in LTR and RTL (arrows and clicks over every tab), no snap; disabled tabs follow R8 (arrows land on them, never select, Home and End go to the first and last enabled, Enter and Space do nothing, ring in both modes); ds-change is cancelable and a cancelled change changes nothing; the React Tabs is controlled (refusing handler, async handler, keys, StrictMode, dev warning); forced-colours ring is CanvasText. Not delivered: tabs-qa-29 (the 44 px extender is clipped by the scrolling row, a pointer still hits 40 and 32 px), tabs-qa-30 (the clipped extender makes every row scroll vertically 1 to 6 px, so a wheel lifts the Line underline 2 px off its baseline), tabs-qa-31 (the Segmented track is 8 px wider than its host: full-bleed at 320 px the page scrolls 8 px sideways). Improvements: tabs-qa-32 stale wording, -33 coverage gaps, -34 React Tabs with a handler and no value is inert and silent, -35 all tabs disabled leaves no tab stop on a tab, -36 figma-properties.json stale at the commit. Battery 59/59, story runtime 232 entries, axe 0, core 1231, React 16, figma 86/88 at the commit. VoiceOver (no tabs.sr.json), Safari, Firefox, Windows forced colours and the live site did not run."}], "decisions": [{"kind": "rule", "status": "unreviewed", "summary": "tabs-qa-29, -30 and -31 are rated major: the first two because ruling 6 (44 px like Button) is not in effect and every row can be scrolled vertically, the third because the ruling says the page never scrolls sideways and a full-bleed Segmented at 320 px does by 8 px; none is a blocker (the labels stay readable and the tabs are operable)"}], "open": ["builder: tabs-qa-29, -30 (one fix: keep the extender out of the clipped row), -31 (border-box on the Segmented row), then -32 to -36", "designer: tabs-qa-10, -13b to d, -16, -19, -24, -27, -28 unchanged from run 3"]} -->

**What changed.** Nothing in the component: independent QA of the rulings (trigger change, commit 2a31613, nothing pushed), verdict **fail** because of three majors. 36 findings in `tabs.qa.md`. Verified in real Chromium and real React 19: scrolling in every look, the disabled-tab keyboard model (R8), the cancelable ds-change, the controlled React Tabs, the forced-colours ring. Not delivered: the 44 px touch target (the extender is clipped by the row and makes it scroll vertically) and the Segmented track is 8 px wider than its host.

**Why.** Independent QA of tabs-log-6 (trigger change).

**Look at.** `artifacts/run4/qa4-line-after-wheel.png`, `artifacts/run4/qa4-segmented-fullbleed-320-nomargin.png`, `artifacts/run4/qa4-disabled-focus-light-pill.png`, `artifacts/run4/visual/` for the matrix, and `artifacts/qa-scripts/README.txt` to re-run the probes (`QA_RUN=run4`, `STORYBOOK_URL=...`).

**QA.** Verdict fail. VoiceOver, Safari, Firefox, Windows forced colours and the live site did not run.

## 2026-11-26 · v0.2.0 · Tabs: Cowork rulings of 2026-11-10 (scroll, disabled, controlled React, touch)

<!-- {"id": "tabs-log-6", "date": "2026-11-26", "version": "0.2.0", "type": "fix", "by": "agent", "requestedBy": "designer", "specVersion": "0.2.0", "qa": "not-run", "breaking": false, "figma": "387:7586", "stories": ["Overflow", "Disabled Tab", "Playground", "Overview"], "decisions": [{"kind": "rule", "status": "accepted", "summary": "Tabs overflow: all styles scroll in their own row (ruled 2026-11-10) (Cowork, 2026-11-10)"}, {"kind": "rule", "status": "accepted", "summary": "Disabled tabs: R8 wins over skipping, Selected x Disabled variants removed from Figma (Tab set 42) (Cowork, 2026-11-10)"}, {"kind": "rule", "status": "accepted", "summary": "React Tabs controlled, an R6 behaviour exception (Cowork, 2026-11-10)"}, {"kind": "rule", "status": "accepted", "summary": "Pill double ring accepted; forced-colours ring accepted (Cowork, 2026-11-10)"}, {"kind": "rule", "status": "accepted", "summary": "44 px touch extender on tablet and mobile (Cowork, 2026-11-10)"}], "open": ["QA pending"]} -->

**What changed.** All three looks scroll inside their own row and keep the selected tab fully in view (the page never scrolls sideways, no scroll-snap; Segmented is documented as best for 2 to 4 options). Disabled tabs follow R8: aria-disabled, focusable, the arrow keys land on them but never select them. ds-change is now cancellable and the React Tabs is controlled like Alert, Toast and Dialog (R6 exception, in AGENTS.md). Tabs get a transparent extender up to 44 px tall below 1280 px, like Button. The duplicate `children` key in the block is fixed (`elements:`).

**Why.** Cowork's rulings of 2026-11-10 (Batches B, C and D).

**Look at.** The stories named in the entry.

**QA.** Not run yet.

## 2026-11-09 · v0.1.1 · QA run 3 of the Tabs Pill ring fix

<!-- {"id": "tabs-log-5", "date": "2026-11-09", "version": "0.1.1", "type": "docs", "by": "agent", "requestedBy": "qa", "specVersion": "0.2.0", "qa": "fail", "breaking": false, "figma": "387:7586", "stories": ["Pill", "Playground", "With Icons", "Overview"], "answers": [{"entry": "tabs-log-4", "answer": "QA run 3 done: verdict fail, and tabs-qa-6 is the only major left. Re-verified on commit 256d422 in real Chromium: tabs-qa-22 (the selected Pill draws a double ring: edge ring 6.57:1 light and 10.81:1 dark against the page, gap 4.67:1 and 7.68:1 against the fill, by Tab, by element.focus() and after a key, md and sm, no layout shift, no ring on a mouse click, the unfocused Pill byte-identical), tabs-qa-23 (forced colours: the Pill outline is HighlightText like Line and Segmented), tabs-qa-1 and -2 resolved. New: tabs-qa-26 (minor: in forced colours HighlightText is the Canvas colour in both emulated palettes, so the ring is invisible against the page on Line and Pill and focus reads as the fill shrinking 3 px), tabs-qa-27 (the AC and spec do not describe the double ring), tabs-qa-28 (no builder mini-log entry for the fix). Regression pass identical to run 2. Battery 58/58, story runtime 232 entries, axe 0, core 1226, React 14, figma 88. VoiceOver, Safari, Firefox, Windows forced colours and the live site did not run."}], "decisions": [{"kind": "rule", "status": "unreviewed", "summary": "tabs-qa-26 is rated minor, not major like tabs-qa-22: forced colours only, the focused fill is 11.31:1 and 8.73:1 against the unfocused pixels, only Chromium emulation was run; by the same logic as tabs-qa-22 the designer may re-rate it major"}], "open": ["designer: tabs-qa-6 (how Segmented gives way: the one open major), tabs-qa-26 (how focus reads in forced colours), tabs-qa-25, -14, -15, -17, -18", "builder: tabs-qa-26, -27, -28 and the unfixed parts of tabs-qa-10 and -13"]} -->

**What changed.** Nothing in the component: independent QA of the Pill double ring (trigger change, commit 256d422, nothing pushed), verdict **fail** because of the open major tabs-qa-6 only. 28 findings in `tabs.qa.md`. tabs-qa-22, -23, -1 and -2 are resolved and verified in real Chromium: each ring layer measured in light, dark, md and sm, by key and by element.focus(), in forced colours; pixel rows and pictures; the unfocused Pill is unchanged. New: tabs-qa-26 (minor, the forced-colours ring is the Canvas colour), -27 and -28 (improvements). Core 1226 + React 14 + figma 88 tests, battery 58/58, story runtime 232 entries, axe 0.

**Why.** Independent QA of the fix for run 2 (trigger change).

**Look at.** `artifacts/run3/qa3-pill-double-ring-light-md.png` and `-dark-md.png`, `artifacts/run3/qa3-forced-colors-light-pill.png` (no visible ring), and `artifacts/qa-scripts/README.txt` to re-run the probes (`QA_RUN=run3`).

**QA.** Verdict fail. VoiceOver, Safari, Firefox, Windows forced colours and the live site did not run.

## 2026-11-09 · v0.1.1 · QA run 2 of the Tabs fixes

<!-- {"id": "tabs-log-4", "date": "2026-11-09", "version": "0.1.1", "type": "docs", "by": "agent", "requestedBy": "qa", "specVersion": "0.2.0", "qa": "fail", "breaking": false, "figma": "387:7586", "stories": ["Playground", "Line", "Pill", "Segmented", "Sizes", "With Icons", "Disabled Tab", "Manual Activation", "Overflow", "Overview"], "answers": [{"entry": "tabs-log-3", "answer": "QA run 2 done: verdict fail. Resolved and verified in real Chromium and real React 19: tabs-qa-3 (indicator in right-to-left: exact for every tab, scrolled or not, at load, after a click, resize, a longer label), -4 (observed tab widths: a longer label, an icon, a late font), -5 (no snap: every tab of a scrolling list ends fully in view, by mouse and key, LTR and RTL, Pill and Line), -7 (React Tabs passes on only its own ds-change), -8 (the tab stop returns to the selected tab), -9 (arrows from a disabled tab), -11 (hover colour), -12 (hidden panel), -13a (no dangling aria-labelledby), and -2 for Line and Segmented. tabs-qa-1 passes on its measure (ring 4.67:1 against the fill) but the ring is the page colour, so the Pill focus cue is a pill that shrinks by 3 px: new tabs-qa-22, major. New: tabs-qa-23 (minor, the Pill ring in forced colours is a literal near-white because the Pill rule out-specifies the HighlightText rule), tabs-qa-24 (a direction flip at runtime leaves the indicator 140 px off until the next selection), tabs-qa-25 (the spec still says scroll-snap). Still open: tabs-qa-6 (major, Segmented at 320 px, asked of Cowork), -10, -14 to -21. Battery 58/58, story runtime 232 entries, axe 0, core 1219, React 14, figma 88. VoiceOver, Safari, Firefox and the live site did not run."}], "decisions": [{"kind": "rule", "status": "unreviewed", "summary": "tabs-qa-22 is rated major like tabs-qa-1: the Pill does change size and has a hairline, and the label stays readable; by the letter of SC 1.4.11 a ring that is invisible against the page could be a blocker, for the designer to re-rate"}, {"kind": "rule", "status": "unreviewed", "summary": "tabs-qa-23 is rated minor: the ring is visible in Chromium's forced-colours emulation and fails only on a Windows theme with a light Highlight, which was not run; re-rate after a Windows check"}], "open": ["designer: tabs-qa-22 (how the focus cue reads on a filled Pill), tabs-qa-6 (how Segmented gives way), tabs-qa-25 (scroll-snap in the block), tabs-qa-14, -15, -17, -18", "builder: tabs-qa-22, -23, -24 and the unfixed parts of tabs-qa-10 and -13"]} -->

**What changed.** Nothing in the component: independent QA of the Tabs fixes (trigger change, commit d9f08d4, nothing pushed), verdict **fail** because of one new major (tabs-qa-22) and the open major tabs-qa-6. 25 findings in `tabs.qa.md`. Checked in real Chromium and real React 19: every run 1 finding re-tested, and a regression pass over the indicator in LTR and RTL, scrolling lists without the snap, manual-activation tab stops, hover colours, nested React Tabs and controlled value. 1219 core + 14 React + 88 figma tests, battery 58/58, story runtime 232 entries, axe 0.

**Why.** Independent QA of the fixes of run 1 (trigger change).

**Look at.** `artifacts/qa-pill-selected-focus-light.png` against `-nofocus-light.png` (the focused Pill is the same pill, 3 px smaller), `artifacts/run2/qa2-rtl-line-settings.png`, `artifacts/run2/qa2-overflow-members-clicked.png`, and `artifacts/qa-scripts/README.txt` to re-run the probes.

**QA.** Verdict fail. VoiceOver, Safari, Firefox and the live site did not run.

## 2026-11-09 · v0.1.1 · Tabs: QA run 1 fixes

<!-- {"id":"tabs-log-3","date":"2026-11-09","version":"0.1.1","type":"fix","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"fail","breaking":false,"figma":"387:7586","stories":["Playground","Overflow","Overview"],"decisions":[{"kind":"rule","status":"unreviewed","summary":"tabs-qa-1, -2: the ring on a selected Pill tab is the text colour (3:1 or more on the fill), and in forced colours HighlightText on the Highlight fill"},{"kind":"rule","status":"unreviewed","summary":"tabs-qa-3, -4: the indicator is anchored on the physical left so right-to-left measures the same, and every tab is observed so a longer label, an icon or a web font moves it; tabs-qa-5: scroll-snap is removed (it pulled programmatic scrolls back, leaving a tab part clipped; the block asked for it, asked of Cowork)"},{"kind":"rule","status":"unreviewed","summary":"tabs-qa-7: the React Tabs passes on only its own ds-change; tabs-qa-8: when focus leaves the tablist the tab stop returns to the selected tab; tabs-qa-9: arrows from a disabled tab a mouse focused go to its document neighbours; tabs-qa-11: a selected tab keeps its colour under the pointer; tabs-qa-12: a hidden panel stays hidden whatever the page sets; tabs-qa-13: a panel whose tab is gone loses aria-labelledby"}],"open":["tabs-qa-6 (how Segmented gives way when its options do not fit: scroll, shrink and wrap, or Line: a designer call, AC rsp-1 says both never scrolls and nothing scrolls the page), -10 (panel tab-stop detection is a closed list evaluated once), -14 (no 44 px touch extender), -15 (a disabled tab can never be selected so its selected cells are unreachable), -17 (React value can diverge: keep thin or controlled like Dialog), -18 (R8 against disabled tabs skipped), -19, -20 (the block has the key `children` twice), -21 are open or asked of Cowork","QA run 2 pending"]} -->

**What changed.** The seven majors that could be fixed without a design ruling and the cheap minors of QA run 1.

**Why.** tabs-qa-1 to -5, -7 to -9, -11 to -13.

**Look at.** The Pill focus ring, the Line indicator in a right-to-left page, and a click on a middle tab in the Overflow story.

**QA.** Run 2 next.

## 2026-11-09 · v0.1.0 · QA run 1 of the first build

<!-- {"id":"tabs-log-2","date":"2026-11-09","version":"0.1.0","type":"docs","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"fail","breaking":false,"figma":"387:7586","stories":["Playground","Line","Pill","Segmented","Sizes","With Icons","Disabled Tab","Manual Activation","Overflow","Overview"],"answers":[{"entry":"tabs-log-1","answer":"QA run 1 done: verdict fail, for seven major bugs (tabs-qa-1 to -7). The keyboard model holds in real Chromium (roving tabindex, Tab into the panel and back, wrap, disabled skipped, Home and End, RTL arrows, manual activation, ds-change once and only for the user, two and nested tablists, tabs added, removed and re-valued, StrictMode). The majors: the Pill focus ring on the selected tab is 1.41:1 against the fill in both modes; in forced colours the ring and the selected fill are both Highlight; the Line indicator is about 470 px away from the selected tab in right-to-left and stays behind when a tab changes width (text, an icon, a web font arriving late); scroll-snap proximity leaves the selected or focused tab up to 41 px clipped in a scrolling list; Segmented spills out of the page at 320 px with the 2 to 5 options the spec allows; and a nested React Tabs passes the inner ds-change to the outer onDsChange, which throws the outer to its first tab. Seven minor bugs and seven improvements, including the spec drift from the Figma block and the block's duplicate `children` key (invalid YAML). The open item \"QA pending\" is closed; the open item about the closed focusable list is tabs-qa-10. VoiceOver, Safari, Firefox and the live site did not run."}],"decisions":[{"kind":"rule","status":"unreviewed","summary":"tabs-qa-1 and -2 (focus ring contrast on a filled Pill and in forced colours) are rated major, not blocker: the label stays readable and the Pill edge is perceptible; by the letter of Q7 (contrast under 3:1) the first could be a blocker, for the designer to re-rate"},{"kind":"rule","status":"unreviewed","summary":"tabs-qa-6 (Segmented at 320 px) is rated major under SC 1.4.10 although the spec says Segmented never scrolls: AC tabs-rsp-1 also says nothing makes the page scroll sideways, and both cannot hold; needs a designer ruling on how Segmented gives way"}],"open":["designer: tabs-qa-6 (how Segmented gives way), tabs-qa-1 and -2 (focus ring on a filled Pill and in forced colours), tabs-qa-15 (selected and disabled), tabs-qa-18 (R8 against the spec), tabs-qa-17 (React Tabs controlled or thin)"]} -->

**What changed.** Nothing in the component: independent QA of the first Tabs build (trigger build, commit 734b150, nothing pushed), verdict **fail** because of seven major findings. 21 findings in `tabs.qa.md`: 7 major (Pill focus ring 1.41:1 on the selected fill; forced-colours ring equals the fill; Line indicator misplaced in RTL; indicator not re-placed when a tab changes width; scroll snap leaves the selected tab clipped; Segmented overflows the page at 320 px; nested React Tabs jump the outer one to its first tab), 7 minor bugs and 7 improvements (spec drift and the Figma block's duplicate `children` key among them). Checked in real Chromium and real React 19: the whole keyboard pattern with real keys, the accessibility tree of every story, ds-change, dynamic and odd authoring, the indicator in LTR, RTL, scrolled and after size changes, overflow and touch, contrast of every state in both modes, focus rings, forced colours, reflow, text spacing, reduced motion. 1170 core + 13 React + 80 figma tests, battery 55/55, story runtime 216 entries, axe 0.

**Why.** Independent QA of the first build (trigger build).

**Look at.** `tabs.qa.md` (the findings and "For the designer"), `artifacts/qa-pill-selected-focus-light.png` and `-dark.png` (the ring on the Pill), `artifacts/qa-rtl-line.png` (no underline under "Settings"), `artifacts/qa-reflow-segmented-5-short-options-spec-2-5-md-320px-viewport.png`, `artifacts/visual-overview-*.png` for the matrix, and `artifacts/qa-scripts/README.txt` to re-run the probes.

**QA.** Verdict fail (seven major). VoiceOver, Safari, Firefox and the live site did not run.

## 2026-11-09 · v0.1.0 · Tabs: line, pill and segmented, in two sizes

<!-- {"id":"tabs-log-1","date":"2026-11-09","version":"0.1.0","type":"feature","by":"agent","requestedBy":"designer","specVersion":"0.2.0","qa":"not-run","breaking":false,"figma":"387:7586","stories":["Playground","Line","Pill","Segmented","Sizes","With Icons","Disabled Tab","Manual Activation","Overflow","Overview"],"decisions":[{"kind":"rule","status":"unreviewed","summary":"Three elements: ds-tabs (variant, size, value, activation, label, full-width), ds-tab and ds-tab-panel. A ds-tab puts itself in the tablist slot; roles tab and tabpanel and aria-selected/aria-disabled are set through ElementInternals, with aria-controls and aria-labelledby on the light-DOM hosts (as the block says). value reflects the selected tab and defaults to the first enabled one; ds-change fires only for a user change"},{"kind":"rule","status":"unreviewed","summary":"Keyboard per APG: roving tabindex (the selected tab is the one stop, Tab goes on to the selected panel), Left and Right (mirrored in RTL) wrap over enabled tabs, Home and End, automatic or manual activation. A shown panel with nothing focusable inside is a tab stop"},{"kind":"rule","status":"unreviewed","summary":"Line draws one sliding indicator in the list (the block says it slides) and a hairline in tabs/indicator/hover under a hovered tab; its first placement does not slide. Line and Pill scroll sideways without a scrollbar with the selected tab scrolled into view; Segmented never scrolls. Every Segmented tab has a transparent 1 px border so the segments do not shift when the selection moves (Figma draws the selected one 2 px wider)"},{"kind":"rule","status":"unreviewed","summary":"The Figma block has the key `children` twice (the tag list and the child definitions), which is not valid YAML; the generator reads it with duplicate keys allowed, the last one winning. full-width is code-only and is listed as a prop because behavior[2] names it"}],"open":["QA pending","a focusable-list for panel content is closed (custom delegatesFocus controls are listed by tag)"]} -->

**What changed.** The Tabs component from the Figma sets 387:7586 (Tabs) and 387:7526 (Tab), block 0.2.0: `ds-tabs`, `ds-tab`, `ds-tab-panel`, the React `Tabs`, `Tab` and `TabPanel`, stories, docs, 24 criteria, a Code Connect template for the Tabs set and a browser battery.

**Why.** Batch D, first component.

**Look at.** The Overview, then the keyboard: Tab into the list, arrows, Home and End, and the Manual Activation story.

**QA.** Not run yet.
