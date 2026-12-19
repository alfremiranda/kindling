---
component: tooltip
specVersion: 0.3.0
run: "2026-12-19T17:50:00Z"
trigger: change
verdict: pass-with-improvements
automated:
  tests: 1355/1355
  axe: 0
  contrast: pass
  tokens: pass
  modes: pass
  devices: pass
  reducedMotion: pass
  codeConnect: pass
manual:
  - screen-reader
  - visual-matrix
aiLook:
  hits: 0
  verdict: pass
dod:
  - C7
  - C8
  - C15
  - C17
  - C19
  - C20
  - C21
  - C24
  - C27
  - C28
artifacts:
  - packages/core/src/tooltip/artifacts/run4/visual-overview-light-desktop.png
  - packages/core/src/tooltip/artifacts/run4/visual-overview-light-tablet.png
  - packages/core/src/tooltip/artifacts/run4/visual-overview-light-mobile.png
  - packages/core/src/tooltip/artifacts/run4/visual-overview-dark-desktop.png
  - packages/core/src/tooltip/artifacts/run4/visual-overview-dark-tablet.png
  - packages/core/src/tooltip/artifacts/run4/visual-overview-dark-mobile.png
  - packages/core/src/tooltip/artifacts/run4/visual-playground-zoom200.png
  - packages/core/src/tooltip/artifacts/run4/visual-playground-zoom400.png
  - packages/core/src/tooltip/artifacts/run4/visual-playground-320.png
  - packages/core/src/tooltip/artifacts/run4/visual-overview-reduced-motion.png
  - packages/core/src/tooltip/artifacts/run4/qa-r4-edgeband-anchor-top-one-k41.png
  - packages/core/src/tooltip/artifacts/run4/qa-r4-edgeband-anchor-top-one-k44.png
  - packages/core/src/tooltip/artifacts/run4/qa-r4-edgeband-anchor-top-one-k47.png
  - packages/core/src/tooltip/artifacts/run4/qa-r4-edgeband-script-top-one-k44.png
  - packages/core/src/tooltip/artifacts/run4/qa-r4-edgeband-anchor-top-three-k86.png
  - packages/core/src/tooltip/artifacts/run4/qa-r4-edgeband-anchor-top-three-k89.png
  - packages/core/src/tooltip/artifacts/run4/qa-r4-edgeband-script-top-three-k86.png
  - packages/core/src/tooltip/artifacts/run4/qa-r4-edgeband-anchor-bottom-one-k44.png
  - packages/core/src/tooltip/artifacts/run4/qa-r4-edgeband-anchor-top-six-k126.png
  - packages/core/src/tooltip/artifacts/run4/qa-ring-arrow-top-anchor.png
  - packages/core/src/tooltip/artifacts/run4/qa-ring-arrow-bottom-anchor.png
  - packages/core/src/tooltip/artifacts/run4/qa-ring-arrow-start-script.png
  - packages/core/src/tooltip/artifacts/run4/qa-ring-arrow-end-script.png
  - packages/core/src/tooltip/artifacts/run4/qa-r4-overview-6112-390-You_can_rena.png
  - packages/core/src/tooltip/artifacts/run4/qa-r4-overview-6112-320-Markdown_wor.png
  - packages/core/src/tooltip/artifacts/run4/qa-r4-overview-6113-390-You_can_rena.png
  - packages/core/src/tooltip/artifacts/run4/qa-r4-overview-6113-320-Markdown_wor.png
  - packages/core/src/tooltip/artifacts/run4/qa-r4-scroll-arrow-anchor-60.png
  - packages/core/src/tooltip/artifacts/run4/qa-r4-scroll-arrow-script-60.png
  - packages/core/src/tooltip/artifacts/run4/qa-r4-tall-anchor-over-trigger.png
  - packages/core/src/tooltip/artifacts/run4/qa-r4-tall-script-beside-trigger.png
  - packages/core/src/tooltip/artifacts/run4/qa-r4-contents-span-focus.png
  - packages/core/src/tooltip/artifacts/run4/qa-r4-tabs-anchor.png
  - packages/core/src/tooltip/artifacts/run4/qa-r4-dialog-anchor.png
  - packages/core/src/tooltip/artifacts/run4/qa-r4-scroller-clipped-script.png
  - packages/core/src/tooltip/artifacts/run4/qa-r4-open-exempt-anchor.png
  - packages/core/src/tooltip/artifacts/run4/qa-r4-text400-1200-overview-checkbox.png
  - packages/core/src/tooltip/artifacts/run4/qa-r4-text400-390-overview-checkbox.png
  - packages/core/src/tooltip/artifacts/run4/tooltip-battery.txt
  - packages/core/src/tooltip/artifacts/run4/story-runtime.txt
  - packages/core/src/tooltip/artifacts/run4/r4-static.txt
  - packages/core/src/tooltip/artifacts/run4/ax-tree-all-stories.txt
  - packages/core/src/tooltip/artifacts/run4/r4-grid-6112.txt
  - packages/core/src/tooltip/artifacts/run4/r4-sweep-6112.txt
  - packages/core/src/tooltip/artifacts/run4/r4-sweep-6113.txt
  - packages/core/src/tooltip/artifacts/run4/r4-tiny-6112.txt
  - packages/core/src/tooltip/artifacts/run4/r4-tiny-reflow-6112.txt
  - packages/core/src/tooltip/artifacts/run4/r4-edgeband-6112.txt
  - packages/core/src/tooltip/artifacts/run4/r4-edgeband-6113.txt
  - packages/core/src/tooltip/artifacts/run4/r4-override-6112.txt
  - packages/core/src/tooltip/artifacts/run4/r4-dynamic-6112.txt
  - packages/core/src/tooltip/artifacts/run4/r4-idswap-6112.txt
  - packages/core/src/tooltip/artifacts/run4/r4-idswap-6113.txt
  - packages/core/src/tooltip/artifacts/run4/r4-idswap-6114.txt
  - packages/core/src/tooltip/artifacts/run4/r4-contents-6112.txt
  - packages/core/src/tooltip/artifacts/run4/r4-contents-6113.txt
  - packages/core/src/tooltip/artifacts/run4/r4-contents-6114.txt
  - packages/core/src/tooltip/artifacts/run4/r4-labels-6112.txt
  - packages/core/src/tooltip/artifacts/run4/r4-labels-6113.txt
  - packages/core/src/tooltip/artifacts/run4/r4-docs-6112.txt
  - packages/core/src/tooltip/artifacts/run4/r4-scroll-6112.txt
  - packages/core/src/tooltip/artifacts/run4/r4-scroll-6113.txt
  - packages/core/src/tooltip/artifacts/run4/r4-scroll-6114.txt
  - packages/core/src/tooltip/artifacts/run4/r4-scrollstep-6112.txt
  - packages/core/src/tooltip/artifacts/run4/r4-tall-6112.txt
  - packages/core/src/tooltip/artifacts/run4/r4-tall-6113.txt
  - packages/core/src/tooltip/artifacts/run4/r4-geometry.txt
  - packages/core/src/tooltip/artifacts/run4/r4-stories-geo.txt
  - packages/core/src/tooltip/artifacts/run4/r4-scroller.txt
  - packages/core/src/tooltip/artifacts/run4/r4-contexts.txt
  - packages/core/src/tooltip/artifacts/run4/r4-textzoom.txt
  - packages/core/src/tooltip/artifacts/run4/r4-observers-6112.txt
  - packages/core/src/tooltip/artifacts/run4/r4-observers-6113.txt
  - packages/core/src/tooltip/artifacts/run4/r4-observers-repeat.txt
  - packages/core/src/tooltip/artifacts/run4/r4-gc-6112.txt
  - packages/core/src/tooltip/artifacts/run4/r4-form.txt
  - packages/core/src/tooltip/artifacts/run4/react19.txt
  - packages/core/src/tooltip/artifacts/run4/q16-order.txt
  - packages/core/src/tooltip/artifacts/run4/q18-order2.txt
  - packages/core/src/tooltip/artifacts/run4/q6-behaviour.txt
  - packages/core/src/tooltip/artifacts/run4/q8-dynamic.txt
  - packages/core/src/tooltip/artifacts/run4/q19-lifecycle.txt
  - packages/core/src/tooltip/artifacts/run4/q1-visual.txt
  - packages/core/src/tooltip/artifacts/run4/q13-textzoom.txt
findings:
  - id: tooltip-qa-41
    type: improvement
    category: rule
    source: "AGENTS.md R23; kickoff/schemas/mini-log.schema.json"
    where: { file: packages/core/src/tooltip/CHANGELOG.md:109 }
    observed: "The builder's entry '2026-12-19 - v0.1.0 - Tooltip: no hardcoded colour fallbacks' has no mini-log JSON comment, sits at the bottom of the file after tooltip-log-1 although the log is newest-first (top entry tooltip-log-9, v0.1.4), and is headed v0.1.0."
    expected: "R23: a mini-log entry valid against mini-log.schema.json, newest first, right version."
    fix: "Move it to the top, add the comment (id tooltip-log-10, type fix) and the real version."
  - id: tooltip-qa-14
    type: improvement
    category: visual
    source: "judgement (the story must show the tooltip next to its trigger without hiding the text it explains)"
    where: { story: Overview, mode: light, device: mobile, file: packages/core/src/tooltip/tooltip.stories.ts }
    observed: "Narrowed again (runs 2 and 3 as filed below). Fixed: no bubble lies on the label of the field it describes. r4-labels-6112.txt: 'Project name', 'Notes' and 'Plan' are clear at 320, 390, 834 and 1440 px, LTR and RTL; the run-3 build covers 'Project name' (203 px2 at 390, 623 at 320) and 'Notes' (r4-labels-6113.txt, qa-r4-overview-6113-390-You_can_rena.png). Open: the three field tooltips are now placement bottom, and a field's helper text sits right under its input, so the open bubble lies on the helper at every width: 'Shown on invoices.' 742 px2 at 390, 1197 at 320; 'Only your team sees these.' 1390 at 390, 1845 at 320; 'Billed monthly.' 537 at 834 (qa-r4-overview-6112-390-You_can_rena.png: 'Shown on' is all that is left of the helper; qa-r4-overview-6112-320-Markdown_wor.png). The section caption says the helper text stays, and while the tooltip is open it cannot be read. This is the trade run 2 pointed at when it flagged placement bottom: at 390 px next to a field, top covers the label, bottom the helper, end has no room, so no placement covers nothing. Every other Overview bubble covers its neighbours' text the way a tooltip always does ('Remember me', 'Team plan', 'As a description'; identical on the run-3 build), which is not counted here."
    expected: "The matrix and the story show the tooltip next to its trigger without hiding the text the story is explaining."
    fix: "Composition, not the component: narrow the two input and textarea rows (a 160 px field leaves room for `end` at 390 px), or say in the section caption that the bubble covers the helper while open, or accept it. The accessibility result does not depend on it; the designer's call."
  - id: tooltip-qa-35
    type: bug
    severity: minor
    category: visual
    source: "AC tooltip-bld-4 (the arrow points at the trigger on every placement), tooltip-bld-5 (the arrow keeps pointing at the trigger), tooltip-qa-24 (the side rule's own result)"
    where: { story: Playground, mode: light, device: desktop, file: packages/core/src/tooltip/ds-tooltip.ts:765 }
    observed: "Chromium (anchor positioning) only; present on the run-2 and run-3 builds too, found now because earlier probes scrolled a few pixels at a time or looked at the bubble only. placeAnchored() and aimArrow() read the bubble's rect in the same frame as the trigger's, but after a scroll the bubble's rect is still the pre-scroll one (anchor positioning applies the scroll adjustment a frame later), so the side and the arrow come from two scroll positions. After ONE instant scroll step larger than the 14 px of gap while a tooltip is open (a mouse-wheel notch with smooth scrolling off, scrollBy / scrollTo / scrollIntoView from code, an anchor jump) the bubble is on the right side at gap 13 but the arrow is drawn on the wrong edge, pointing away: 14 px and under is right; 16 to 60 px gives arrow data-side 'right' (arrow beside the bubble); 100 px and over gives 'bottom' (arrow above a bubble that is itself above the trigger, tip 67 px away) (r4-scrollstep-6112.txt; qa-r4-scroll-arrow-anchor-60.png against -script-60.png; r4-scroll-6112.txt: wheel 100 px, instant scrollBy 340 and 4 wheel notches of 85 px all BAD, smooth scrollBy 340 fine because its last frames are small). The same stale read means a trigger that an instant scroll lands 41 to 48 px under the top edge keeps its bubble above it (y 0 to 28, outside the 8 px margin, arrow off screen) instead of going below. Text, side and gap stay right and any further movement of the trigger, or closing and reopening, re-aims it. Script mode places from the trigger's rect only and is always right (all 9 cases ok). Same states on the run-3 build (r4-scroll-6113.txt: 8 of 9 anchor cases) and the run-2 build (r4-scroll-6114.txt)."
    expected: "AC tooltip-bld-4 and tooltip-bld-5: the arrow points at the trigger."
    repro: "node qa-scripts/r4-scrollstep.mjs (STORYBOOK_URL on any build): Playground fixture, 3000 px page, trigger at y 700, scroll to 300, Tab to the trigger so its tooltip opens, then window.scrollBy({ top: 60, behavior: 'instant' }); read the arrow's data-side."
    fix: "Take the side from chooseSide() alone (it needs only the trigger's rect and the bubble's size) and aim the arrow from that side instead of re-deriving it from a bubble rect that may be a frame behind; and run place() once more on the frame after the trigger's rect last changed (a settle pass in track())."
    ac: [tooltip-bld-4, tooltip-bld-5]
  - id: tooltip-qa-36
    type: bug
    severity: minor
    category: responsive
    source: "AC tooltip-bld-5 (when neither side of its own axis has room it goes above, below or across instead of onto the trigger), tooltip-log-7 (one side rule for both ways of placing)"
    where: { story: Playground, mode: light, device: desktop, file: packages/core/src/tooltip/ds-tooltip.ts:754 }
    observed: "A trigger as tall as the viewport (a full-height panel or sidebar item: 60 x 700 in a 1000 x 720 viewport, 40 x 660 at 390 x 700, 60 x 236 at 320 x 256) with placement top or bottom and room only to its right. Script mode puts the bubble to the right of it (the rule: preferred, opposite, across). Anchor mode leaves the bubble on top of the trigger in the viewport's top-left (or bottom-left) corner, no data-override, translate 0px 8px: 12 of 36 cases, LTR and RTL (r4-tall-6112.txt; qa-r4-tall-anchor-over-trigger.png against qa-r4-tall-script-beside-trigger.png). When the rule's answer is left it works (the run-3 build fails those as well: 18 of 36, r4-tall-6113.txt). Cause: sideOf() ends with `return 'right'`, so a bubble that overlaps the trigger is reported as being on its right; when chooseSide() also says 'right' the two compare equal and no override is set. The 4032-case grid and the 3872-case sweep never have a trigger this tall, so they are clean."
    expected: "AC tooltip-bld-5 and the builder's own rule in tooltip-log-7: the anchored bubble goes where the side rule says, as the script path does."
    repro: "node qa-scripts/r4-tall.mjs; or `<button style='position:fixed;left:4px;top:10px;width:60px;height:700px'>` + `<ds-tooltip for placement=top open>` in a 1000 x 720 viewport."
    fix: "Make sideOf() return 'none' for a bubble that overlaps the trigger (test the overlap before the last branch) so any chosen side differs and sets data-override; give keepInView() the chosen side instead of recomputing it."
    ac: [tooltip-bld-5]
  - id: tooltip-qa-37
    type: improvement
    category: ux
    source: "tooltip-qa-26 (a display: contents trigger opens, as in run 2), AC tooltip-bld-5 (the bubble stays tied to its trigger)"
    where: { story: Playground, mode: light, device: desktop, file: packages/core/src/tooltip/ds-tooltip.ts:435 }
    observed: "The qa-26 fix does what was asked: a ds-button host with display: contents and a span wrapper with display: contents around a button both open on keyboard focus and after 700 ms of hover, Escape closes them, in anchor and script mode (r4-contents-6112.txt; the run-3 build never opens, the run-2 build opens). What the user sees: a box-less element has a 0 x 0 rect at the page origin, so the bubble opens in the viewport's top-left corner (x 8, y 0 in anchor mode, y 13 in script mode) far from the button, with its arrow on nothing (qa-r4-contents-span-focus.png); the run-2 build did the same at y 8. And the IntersectionObserver cannot see a box-less element, so a display: contents trigger that is scrolled 2000 px away keeps its tooltip open (shown true) while every normal trigger closes (native button, ds-button, display:block wrapper: closed at 2 frames, reopened with focus). A native <button> with display: contents is not focusable in Chromium, so it never opens. The description reaches assistive technology either way."
    expected: "tooltip-qa-26 is met (opens). A bubble that points at nothing is the same state tooltip-bld-5 and the 2026-12-02 ruling on scrolling out were written to avoid."
    fix: "For a trigger with display: contents use its first element child's box (or the focused or hovered descendant) as the anchor and as the observed target; if it has none, do not show the bubble visually."
    ac: [tooltip-bld-5]
---

# Tooltip QA report

## Run 4 · 2026-12-02 · commit 75ae9f5 (local, not pushed) · trigger `change` · verdict **pass-with-improvements**

Narrow re-verification of tooltip-log-7 (the builder's answer to run 3), run on macOS with headless Chromium (Playwright 1.63, Chromium 153) against side builds served on ports 6112 (75ae9f5), 6113 (14d8cf5, the run-3 build, as control: the same probes on it show what the fixes changed) and 6114 (c8770b4, the run-2 build, as A/B for ids and display: contents). `apps/storybook/storybook-static` was not touched. VoiceOver was not started and nothing in macOS was touched. Verdict: 0 blocker, 0 major, 2 minor bugs (qa-35, qa-36), 2 improvements (qa-14 narrowed again, qa-37 new). All four run-3 bugs and strings are fixed on real rendered output (qa-24 to qa-27), the regressions the refactor could cause were looked for and none was found; the two new bugs are not caused by the fixes (qa-35 is on the run-2 and run-3 builds as well, qa-36 is the same gap in the anchored path that the unified rule was meant to close, now closed for 'left' but not for 'right').

### Layers

| Layer | Result |
|---|---|
| 1 Static | pass: `turbo run typecheck build test --force` on every package except the Storybook app (20 of 20 tasks, 41 s, nothing cached): core 1332/1332 (run 3: 1328 at HEAD), react 16, theme 55, figma 92, docs-kit 24, motion 15; spec, AC and all seven mini-log entries valid against their schemas (ajv 2020, date formats not checked, the module is not installed); spec, ACs and tooltip.mdx are unchanged since run 3 (`git diff 14d8cf5 75ae9f5` does not list them), figma.readAt 2026-12-02T21:30:00Z against figma-properties.json recordedAt 2026-12-02: no drift visible, no live Figma read |
| 2 Accessibility tree and behaviour | pass: builder battery 71/71 (run 3: 67; the four new checks are qa-24 in both modes, qa-25, qa-26), story runtime 239 entries 0 failures, full AX tree of the six stories from the root down **byte-identical to run 3** (81 lines, `diff` empty, not even the Overview spacing shows: one focusable named node per control, one tooltip node while open, nothing invalid before submit), Tab path through every story at 320, 390 and 1440, LTR and RTL, anchor and script: 72 of 72 clean (r4-stories-geo.txt), keys Tab, Shift+Tab, Escape (battery, q6, q7: identical to run 3 apart from milliseconds), axe 0 on six stories in light and dark (battery) |
| 3 Visual matrix, zoom and reflow | pass-with-improvements: Overview x {light, dark} x {desktop, tablet, mobile} (6 captures, the first tooltip open, every one looked at: nothing clipped, nothing under a bubble but the story's own space), Playground at 200 %, 400 % and 320 px, reduced motion (animation 0 s, none running), text size 100, 200 and 400 % (below), forced colours (q11 unchanged). tooltip-qa-14 (narrowed) |
| 4 Screen reader (VoiceOver, Guidepup) | not run (macOS permission, as in runs 1 to 3: nothing here is ours to grant, and a start speaks aloud and takes the screen). Alfredo's per-release spot check covers it; scenarios stay in artifacts/qa-scripts/tooltip.sr.json. NVDA and Firefox: not run (platform) |
| 5 Live site smoke | not run (75ae9f5 is not pushed: origin/main is c63ed7b, local main is 4 ahead; the Chrome tools are present but storybook-deploy for this commit does not exist) |

### The run-3 findings, on real output

| Finding | Result | Evidence |
|---|---|---|
| tooltip-qa-24 (the edge band: arrow tip inside the ring, anchor mode) | **fixed** | Real ds-button, real Tab focus (the 3 px ring at 3 px offset is drawn), placement top and bottom, 1-line (28 px), 3-line (68 px) and 6-line (108 px) bubbles, trigger k px from the edge through the whole band (30 to 60 for one line, 74 to 104 for three, 114 to 144 for six; one line: the old failures at 41 to 48), anchor and script, LTR and RTL: **744 of 744 clean** (r4-edgeband-6112.txt): arrow tip 8.00 px and bubble 13.00 px from the trigger on whichever side the rule picks, bubble and arrow clear of the ring box, ring pixels with the tooltip open against the same frame with it hidden: 0 changed in all 744, translate only along the edge. The same probe on the run-3 build: **96 of 744 fail** (tip 0 to 7 px, ring pixels changed up to 1686: r4-edgeband-6113.txt), so it has teeth. Looked at: qa-r4-edgeband-anchor-top-one-k44.png (bubble below the trigger, arrow tip clear of the ring), -three-k86.png, -script-top-one-k44.png, -six-k126.png. The 3872-case sweep of run 3 (trigger 0 to 120 px from the edge, 4 placements, short and long text, LTR and RTL, both modes) with the stronger oracle below: **3872 of 3872 clean** (r4-sweep-6112.txt; the run-3 build: 64 pairs fail, r4-sweep-6113.txt, the same 64). The data-override rules: top, bottom, left, right each put the bubble on exactly that side, gap 13, centred on the trigger, `position-try-fallbacks: none` and `position-area` equal to the side, 32 of 32 combinations with every preferred placement, LTR and RTL (r4-override-6112.txt; the arrow is aimed by place(), which this probe bypasses). keepInView slides along the edge only: a translate along the placement axis in 0 of 7 840 anchored cases of the grids, the sweep and the small-viewport runs, and 0 of 744 in the edge band. Side effect found: tooltip-qa-35 and -36 |
| tooltip-qa-25 (an id that moves between two connected elements) | **fixed** | r4-idswap-6112.txt, both modes: A to B, B back to A, three hops in a row (A, B, A), swap through a temporary id, A loses the id and B gets it, A removed and B gets it, A removed and put back: every case describes the element that holds the id and lets go of the other, each after the DOM change that wakes the observer. Hover and Tab on the new holder open the tooltip over B (bubble centre 512, trigger centre 512); the old A opens nothing. 6112 and the run-2 build (6114) are identical line for line; the run-3 build (6113) is wrong in 5 of 8 cases (A keeps `aria-describedby`, B has none). A move with no DOM change afterwards is not noticed on any build (nothing wakes the observer; id changes are not observed by design) |
| tooltip-qa-26 (a display: contents trigger never opened) | **fixed**, one improvement: tooltip-qa-37 | r4-contents-6112.txt: ds-button host with display: contents and a span wrapper with display: contents around a button open on keyboard focus and after 700 ms of hover (150 ms closed), Escape closes, anchor and script. The run-3 build never opens them (shown false everywhere), the run-2 build does. Controls (native button, ds-button, span display:block): open next to the button; scrolled 2000 px away they close (2 frames) and reopen with focus; a trigger genuinely scrolled out of its scroller or the page still closes (r4-scroller.txt S2, S5, S6, r4-contexts.txt T3: same as run 3). What a box-less trigger shows and that it cannot close on scroll-out: tooltip-qa-37 |
| tooltip-qa-27 (the strings) | **fixed** | In source (tooltip.stories.ts:30, :60, :97; ds-tooltip.ts:70, :95), in the built Storybook (the Placement description reads 'the arrow's tip is `tooltip/offset` (8 px) from the button (the bubble 5 px further)', the placement control 'goes above or below when there is none on either side of its own axis'; the old 'sits `tooltip/offset` (8 px) away' is gone from the build) and on the rendered Docs page (r4-docs-6112.txt: no console message; the old @cssprop and Placement strings absent; the controls row and tooltip.mdx carry the across-axis step and the offset to the arrow tip). Nothing else in the repository says the old text. Left as is: the `@attr placement` line (ds-tooltip.ts:82, 'flips and shifts to stay in the viewport') is shorter than the rule, not wrong |
| tooltip-qa-14 (Overview bubbles over a label, 390 and 320) | **narrowed**, still open as an improvement | The label of the described field is clear at 320, 390, 834 and 1440, LTR and RTL (r4-labels-6112.txt). The bubble now lies on the field's helper text instead (qa-r4-overview-6112-390-You_can_rena.png, -320-Markdown_wor.png). See the finding |

### The side rule against a derived oracle (full grids and regressions)

- **4032-case grid, both modes on every case** (r4-grid-6112.txt): widths 280, 320, 360, 390, 480; narrow, input-sized and full-width triggers; medium and long labels; start, end, top, bottom; nine positions; LTR and RTL; script and anchor on each case. The oracle is derived from the rule, not from the code: preferred side, then the opposite, then across (above, then below; left, then right), then the roomiest, each needing 13 px of gap, the bubble and the 8 px viewport margin, with the bubble's natural size measured by the script path at the corner; the position is centred on the trigger and clamped along the edge. Result: 2016 of 2016 pairs clean, **4032 of 4032 mode runs on the oracle's side and within 1 px of its position**, the anchored side equals the script side in 2016 of 2016, the anchored bubble is never squeezed to a different size, 0 translate along the placement axis; 792 pairs on the preferred side, 444 flipped, **780 across** (the 1560 across-axis mode runs of run 3, all clean: never over the trigger or its ring, gap 13, arrow tip 8, inside the margin, arrow centre on the trigger).
- **Nothing fits** (viewports from 200 x 120 to 320 x 90, and the WCAG reflow sizes 320 x 256, 360 x 256, 320 x 320, 390 x 300, with narrow, wide and tall triggers): 2160 and 1728 pairs, the roomiest side by the rule in every case where the bubble is on a side (r4-tiny-6112.txt, r4-tiny-reflow-6112.txt); where nothing fits the bubble covers the trigger in both modes, as it must. The one disagreement between the modes in this tail is tooltip-qa-36.
- **RTL**: every grid, the sweep, the edge band and the tall-trigger probe run in both directions; every story at 320, 390 and 1440 in both (72 of 72 clean, gap at least 13, arrow tip at least 7.4 px, arrow and bubble clear of the ring zone).
- **While open**: trigger moved to and from the band (41, 49, 48, 300, 44, 47, 300 px), viewport resized 900, 330, 280, 900 px, placement changed five times, text grown so that it no longer fits above: side, tip 8, margin, override and translate follow every step (r4-dynamic-6112.txt, both modes; the page-scroll part found tooltip-qa-35). One probe line reads side `top` at trigger top 48: that trigger's top is 48.5 px (a 21 px button in a div), inside the rule's half pixel; both modes agree.
- **Ring and arrow geometry**: r4-geometry.txt (64 cases, light and dark, LTR and RTL, anchor and script, arrow on and off, four placements, real focus) is identical to run 3 line for line: with the arrow, tip 8.00 (8.01 on start and end) and bubble 13.00 px in anchor mode, 7.62 to 8.00 and 12.62 to 13.00 in script mode (left and top rounded to whole pixels, note qa-28), 0 ring pixels changed in all 32 arrow-on cases; the 12 arrow-off cases with the bubble's elevation shadow dimming the outer ring rows are note qa-29, unchanged.
- **Tabs row and dialog**: r4-contexts.txt (T1 to T3, D1 to D3, V1, M1) and r4-scroller.txt (S1 to S8) match run 3 apart from milliseconds, except M1 (an id moved between two buttons now follows the new holder: qa-25) and S3 (note qa-39). ArrowRight to a tab that scrolls into view opens in 2 frames, gap 13; the dialog's tooltip is above the modal, the first Escape closes the tooltip only.
- **Text size** 100, 200, 400 % at 1200 and 390 px: computed max-inline-size 240, 480, 960 px (capped at viewport minus 16), widest Overview bubble 238, 460, 903 px, overlap with trigger, ring zone and arrow 0, no sideways scroll, inside the viewport (r4-textzoom.txt, q13: 15 of 15 ok; qa-r4-text400-1200-overview-checkbox.png).
- **Leaks and cost**: 200 open/close from code plus 100 Tab cycles: no observer made or left, 0 callbacks; 400 of 400 tooltips and triggers collected in every one of six scenarios (native trigger never opened or opened by focus, ds-button, hover-open then removed while open, tooltip in a shadow root; 200 of 200 without a `for`); 200 of 200 replaced triggers wired, 1 live IntersectionObserver at the end; 1 MutationObserver per tree (1 live for 100 to 4000 tooltips, 4 for three shadow roots plus the document, 0 after removal); idle with a tooltip open: 0 callbacks; open-idle cost 4 ms of script in 3 s, 60 rAF per second, 0 layouts (q19); scrolling 1500 rows: mean frame 16.59 ms with a tooltip per row against 16.57 without. Cost per DOM batch: note qa-38.
- **Also identical to run 3**: React 19 plain and StrictMode R1 to R14 (react19.txt, no console errors), definition order (q16, q18), Field's Form Submit stories with and without a tooltip (r4-form.txt), press windows and hover timing (q6, q7), moved trigger, transformed ancestor, sticky header, shadow root (q8, q9, q19), forced colours and the Docs page (q11: the only difference is the new placement sentence). The mixin and every control file are untouched by the commit (`git diff 14d8cf5 75ae9f5` lists Tooltip, Icon, Link, Card, Avatar and Tabs), so q10 was not re-run.

### New findings and notes

- **tooltip-qa-35** (bug, minor, anchor mode): after one instant scroll step above 14 px while a tooltip is open the arrow is drawn on the wrong edge of the bubble, pointing away from the trigger (qa-r4-scroll-arrow-anchor-60.png). Not a regression: the run-2 and run-3 builds do the same. It is also why a trigger that an instant scroll lands in the 41 to 48 px band keeps its bubble above it. **Severity is a call for you:** it breaks AC tooltip-bld-4 and tooltip-bld-5 on a visible detail in the main engine, but the tooltip's text, side and gap are right, an animated scroll ends right (its last frames are small), and moving the trigger again or reopening re-aims it, so I filed it as `minor` (Q7: cosmetic or edge-case); rated `major` it would turn the verdict to `fail`.
- **tooltip-qa-36** (bug, minor, anchor mode): a trigger as tall as the viewport with placement top or bottom and room only on its right: anchor mode leaves the bubble over the trigger, script mode goes to the side. `sideOf()` falls through to 'right'.
- **tooltip-qa-37** (improvement): a display: contents trigger now opens, but its bubble sits in the viewport's top-left corner and never closes on scroll-out.
- **tooltip-qa-14** stays open, narrowed to the helper text.
- Notes (no action needed):
  - **tooltip-qa-38**: the id test added to the shared observer's early exit (`this.trigger.id === this.for`) costs 2 to 3 times what run 3 measured, same machine, same minutes, two runs each (r4-observers-repeat.txt): per DOM batch 0.011 / 0.024 / 0.057 / 0.12 ms at 100 / 500 / 1500 / 4000 tooltips against 0.007 / 0.013 / 0.025 / 0.041 ms for the run-3 build, 200 churns at 4000 tooltips 24 ms against 8 ms. Still linear, still 7 to 9 times below the run-2 build (0.40 and 1.02 ms at 1500 and 4000), and one observer per tree with 0 idle callbacks as before. `root.getElementById(this.for) === this.trigger` is a hash lookup and would likely be cheaper.
  - **tooltip-qa-39**: `open` from code with the trigger scrolled out of its scroller: in anchor mode the bubble now leaves with the trigger (y -46 to -18, nothing on screen, because keepInView no longer slides along the placement axis); script mode still pins it at the margin (y 8 to 36). In run 3 both modes pinned it (qa-32). The ruled exemption (stays shown) holds; the two modes now differ (r4-scroller.txt S3).
  - **tooltip-qa-40**: where nothing fits (below the 320 x 256 reflow size, or a trigger as tall as the viewport) the anchored bubble also sits at x 0 or y 4, outside the 8 px margin, where script mode keeps 8. Nothing to do at supported sizes.
  - Carried unchanged: qa-28 (script rounding), qa-29 (arrow off: shadow on the ring), qa-30 (one IntersectionObserver per tooltip: 1500 rows, 191 ms against 62 ms task time over 240 frames), qa-31, qa-33, the arrow is `pointer-events: none`, `ds-link` without `href`, the Escape rule, the builder's `raw-arrow` flag.
- Not checked: WebKit and Firefox engines (not installed for Playwright here; anchor positioning, IntersectionObserver and display: contents may behave differently, and qa-35 is a Chromium behaviour of anchor positioning that Safari 26 may not share), real touch devices, the deployed site, a live comparison with the Figma node, VoiceOver.

### For the designer

1. `visual-matrix` acceptance: artifacts/run4/visual-overview-*.png (six captures, the first tooltip open), qa-r4-edgeband-anchor-top-one-k44.png and -three-k86.png (the band that notched the ring in run 3, now below the trigger with the arrow tip clear), qa-r4-overview-6112-390-You_can_rena.png and -320-Markdown_wor.png (label clear, helper covered: tooltip-qa-14).
2. A severity call on tooltip-qa-35 (see above): minor as filed, major turns the verdict to fail. It needs a single instant scroll step over 14 px with a tooltip open in Chromium.
3. tooltip-qa-14: whether a bubble over a field's helper text while it is open is acceptable in the Overview, or the field rows should change.
4. screen-reader: VoiceOver (Safari and Chrome) still not run; ds-field with a tooltip is the case to listen to: label, helper text, then the tooltip text, once each.

Scripts and raw outputs: artifacts/qa-scripts/ (r4-* and the r3-* copies, README) and artifacts/run4/. artifacts/tooltip-battery.txt and story-runtime.txt hold run 3's output; run 4's are in run4/.

---


## Run 3 · 2026-12-02 · commit 14d8cf5 (local, not pushed) · trigger `change` · verdict **pass-with-improvements**

Answer to tooltip-log-5 (Cowork's rulings of 2026-12-02 on the final report). Run on macOS with headless Chromium (Playwright 1.63, Chromium 153) against side builds of the exact commit, served on ports 6112 (14d8cf5), 6113 (94db293, the mixin's "before") and 6114 (c8770b4, the run-2 build, as an A/B control); `apps/storybook/storybook-static` was not touched. VoiceOver was not started. The static layer ran on the working tree (HEAD 08b9568, which only differs from 14d8cf5 in Card, Link, Avatar and Tabs); every browser check ran on the side build of 14d8cf5. Verdict: 0 blocker, 0 major, 3 minor bugs (qa-24, -25, -26), 2 improvements (qa-14 narrowed, qa-27). Everything the rulings asked for works on real rendered output; the three bugs are edge cases of the new code.

### Layers

| Layer | Result |
|---|---|
| 1 Static | pass: `turbo run typecheck build test --force` on every package except the Storybook app (20 of 20 tasks): core 1328/1328 at HEAD and 1325/1325 in a clean tree of 14d8cf5 (run 2: 1320), react 16, theme 55, figma 92, docs-kit 24, motion 15; spec, AC, all five mini-log entries valid against their schemas (ajv 2020; date formats not checked, the module is not installed). Spec behavior array, props, keyboard and precedence are equal to the Figma 08 block (kindling-wip/blocks/tooltip.yaml, 4329 bytes, 66 lines, specVersion 0.3.0); the only differences are the spec's schema-shaped a11y keys and the builder's own `raw-arrow` info flag (present since run 1, not in the block). figma.readAt 2026-12-02T21:30:00Z, figma-properties.json recordedAt 2026-12-02 (date only): same day, no drift visible; no live Figma read |
| 2 Accessibility tree and behaviour | pass: builder battery 67/67 (run 2: 62), story runtime 239 entries 0 failures, full AX tree of the six stories from the root down byte-identical to run 2 (81 lines: one focusable named node per control, one tooltip node while open, nothing invalid before submit), Tab path through every story at 320, 390 and 1440 (LTR, RTL, anchor, script: 72 of 72 clean), keys Tab, Shift+Tab and Escape (q6, q7, battery), axe 0 on six stories in light and dark (battery). New behaviour checked below |
| 3 Visual matrix, zoom and reflow | pass-with-improvements: Overview x {light, dark} x {desktop, tablet, mobile} (first tooltip open and one reached by Tab), Playground at 200 %, 400 % and 320 px, reduced motion, forced colours, text size 100, 200 and 400 % on desktop and 390 px; every capture looked at. tooltip-qa-14 (narrowed) and tooltip-qa-24 |
| 4 Screen reader (VoiceOver, Guidepup) | not run (macOS permission): `voiceOver.detect()` is true, but run 1's start failed on the Guidepup preferences (EPERM), that is not ours to grant, and a start speaks aloud and takes the screen. Alfredo's per-release spot check (bus 2026-12-02) covers it; scenarios stay in artifacts/qa-scripts/tooltip.sr.json. NVDA and Firefox: not run (platform) |
| 5 Live site smoke | not run (14d8cf5 is not pushed: origin/main is c63ed7b, local main is 3 ahead; the Chrome tools are present but storybook-deploy for this commit does not exist) |

### The rulings of 2026-12-02, on real output

| Ruling | Result | Evidence |
|---|---|---|
| 1 Offset to the arrow tip (was tooltip-qa-5) | **fixed**, one edge case: tooltip-qa-24 | r3-geometry.txt, 64 cases (light and dark, LTR and RTL, anchor and script, arrow on and off, four placements) with a real Tab focus so the 3 px outline at 3 px offset (ring reach 6) is drawn: with the arrow, the tip is 8.00 px from the trigger and the bubble 13.00 px in anchor mode (8.01 on start and end), 7.62 to 8.00 and 12.62 to 13.00 in script mode (left and top are rounded to whole pixels, note qa-28); the arrow and bubble boxes never touch the ring box; the ring pixels with the tooltip open against the same frame with the tooltip hidden: 0 changed pixels in the ring band in all 32 arrow-on cases. `arrow="false"`: bubble 8 px (7.62 to 8.01) in every case. Looked at: qa-ring-arrow-top-anchor.png, -start-script.png and the other six (2 px of clear space between arrow tip and ring, ring complete). Story level: r3-stories-geo.txt, every story at 320, 390 and 1440, LTR and RTL, anchor and script, light: gap at least 13 (8 without arrow), arrow tip at least 7.4, bubble and arrow clear of the 6 px zone, 72 of 72 clean. The 4032-case grid of run 2 with every expectation re-derived (gap 13, tip 8, an independent oracle for the script path: first side with room in the order preferred, opposite, across, centred, clamped to the 8 px margin): 4032 of 4032 clean, 2016 script cases with 0 oracle mismatches, 1584 on the preferred side, 888 flipped, 1560 across (r3-grid.txt). The same grid on the run-2 build (6114, width 320): 864 of 864 fail (tip 3 px, arrow in the ring zone), so the check has teeth. Edge sweep (trigger 0 to 120 px from the edge, 3872 cases): 3808 clean; the 64 failures are tooltip-qa-24 (r3-sweep.txt) |
| 2 No room on either side of its own axis: above or below, then shift (was qa-3, now in the block) | **verified** | The 1560 across cases of the grid (start and end at 280 to 480 px, short and long text, nine positions, both directions, both modes): never over the trigger or its ring, gap 13, inside the margin. Near The Edge at 320 and 390 (qa-near-the-edge-320-Left_no_roo.png: bubble above, arrow pointing down at the trigger; qa-near-the-edge-390-Right_no_ro.png: flipped to the left side). Overview at 390 and 320 (q22-shots.txt and r3-stories-geo.txt): overlap 0 for 12 of 12 tooltips |
| 3 Closes when the trigger leaves the viewport or its scroller (IntersectionObserver); reopens with keyboard focus, never on hover; `open` exempt (was qa-15) | **fixed**, one regression: tooltip-qa-26 | r3-scroller.txt, anchor and script: focus-open then the scroller scrolled until the trigger is clipped: closes 2 frames after the last visible pixel is gone (script mode too: the floating bubble of run 2, qa-r3-scroller-clipped-script.png, is gone, nothing is painted); scrolled back with focus still on the trigger: reopens in 2 frames, focus never moved; hover-open then scrolled out: closes, pointer elsewhere, scrolled back, 1.2 s later still closed; pointer back over the trigger: normal 500 ms hover (150 ms closed, 850 ms open). `open` from code: stays shown with the trigger out (bubble pinned at the viewport edge, y 8 to 36, in both modes: in run 2 anchor mode hid it; by ruling, note qa-32). Focus moved away while the trigger was out: no reopen on return. Page scroll out and back: closes and reopens in 2 frames, bubble in view. Trigger moved out of an overflow:hidden clip and back: same. A trigger exactly edge-adjacent to its scroller (0 px visible) still counts as visible (the observer's definition), 1 px further it closes (S8). Tabs row (r3-contexts.txt T1 to T3, qa-r3-tabs-anchor.png): ArrowRight to a tab that scrolls into view opens (0 to 2 frames), gap 13, bubble inside the viewport; the row scrolled so that the focused tab is out: closes, scrolled back: reopens. Dialog (D1 to D3, qa-r3-dialog-anchor.png): the bubble is above the modal dialog (elementFromPoint at its centre is the tooltip, popover open), the first Escape closes the tooltip only, the second the dialog. Trigger shown after display:none then focused in the same task: opens after 2 frames (8 to 11 ms) |
| 4 max-width in rem (was qa-12) | **fixed** | r3-textzoom.txt: root text 100 / 200 / 400 %: computed max-inline-size 240 / 480 / 960 px (capped at viewport minus 16 on a 390 px screen), widest Overview bubble 238 / 460 / 903 px at 1200 px; at every size and for all 12 Overview and 4 Placement tooltips: overlap with the trigger 0, with the 6 px ring zone 0, with the arrow 0, no sideways scroll, inside the viewport. The 400 % case that was 240 x 408 px over the checkbox in run 2 is now one line clear of it (qa-r3-text400-1200-overview-checkbox.png). q13 (text 200 / 400 %, 320 px at 200 %, text spacing, 320 x 256): 15 of 15 ok |
| 5 One shared MutationObserver per tree, idempotent lookup (was qa-17) | **fixed**, one regression: tooltip-qa-25 | r3-observers-6112.txt against -6114.txt (same machine, same script): live MutationObservers for 100, 500, 1500 and 4000 tooltips: 1 against 100, 500, 1500, 4000; three shadow roots with 10 tooltips each plus 10 in the document: 4 against 40; they are disconnected as the last tooltip of a tree goes (0 live after removing everything, 1 after removing only the shadow hosts). Cost per DOM mutation batch (ms) at 100 / 500 / 1500 / 4000: 0.008 / 0.012 / 0.023 / 0.043 against 0.051 / 0.111 / 0.397 / 1.021 (run-2 build; qa-17 reported 0.02 / 0.10 / 0.35 / 1.05); 200 add-and-remove churns at 100 / 500 / 1500 / 4000: 1.7 / 2.5 / 4.5 / 9.3 ms against 11 / 37 / 104 / 274. Still linear in the number of tooltips, but 25 times flatter. Idle: 0 callbacks in 2 s, closed or open; 200 open/close from code plus 200 pointerenter plus 100 Tab cycles: no observer made or left, 0 callbacks. Trigger removed, replaced with the same id, put back, tooltip moved into and out of a shadow root, trigger added later: all followed (q19, q21-shadow, r3-contexts M3, 200 of 200 replacements wired); the exception is an id that moves between two connected elements (tooltip-qa-25). React 19 plain and StrictMode: identical to run 2 (react19.txt, R1 to R14, no console errors). Many tooltips: 4000 wired in 144 ms build time (run-2 build 233 ms) |
| IntersectionObserver cost and leaks | **verified**, note qa-30 | One observer per tooltip with a trigger: 1500 live for 1500 tooltips, 0 live and 0 targets after they are removed or their trigger is removed (REPLACE: 200 triggers swapped, 1 observer live at the end, 200 made, 199 disconnected); a `for` change, a removed tooltip and `disconnectedCallback` all disconnect; 200 open/close cycles add none. Leaks (r3-gc, no instrumentation in the page, FinalizationRegistry): 400 of 400 tooltips and triggers collected in every scenario (native trigger never opened or opened by focus, ds-button, hover-open then removed while open, tooltip in a shadow root), 200 of 200 without a `for`, same as the run-2 build. Scrolling a list of 1500 rows at 240 frames: mean frame 16.60 ms with a tooltip per row against 16.57 without (run-2 build 16.59), main-thread task time 184 ms against 61 ms without tooltips (run-2 build 70 ms): about 0.5 ms per frame, 1871 observer callbacks (note qa-30) |
| 6 Overview caption "As a description" | **done** | visual-overview-light-desktop.png and the five others read 'As a description'; the first bubble no longer covers it |

### Run-2 regressions looked for

- **Field description kept**: 19 cases (ds-field with input, textarea, select, checkbox, switch, radio group; message, error, counter, show-message false; author aria-description on input, textarea, select, switch, checkbox) give the same description strings as run 2, helper or error text first and the tooltip after, once each; the hidden span adds no node (q17-field2.txt identical to run 2). Field's Form Submit and Form Submit Fallback stories with real keys, with and without a tooltip on the select (r3-form.txt): before 'Choose where we ship your order.' (plus ' Tooltip text'), empty submit 'Choose a country' (fallback: 'Please select an item in the list.') once, aria-invalid true, no native popup, after choosing the helper text is back.
- **Definition order**: tooltip script first, last, in the middle, field before input: refs and AX names and descriptions identical to run 2 (q16, q18 byte-identical outputs).
- **Mixin changes nothing without a tooltip**: 195 stories in the 94db293 build against 14d8cf5: AX tree, every attribute and the ref counts identical, 195 of 195 (q10-mixin-compare.txt). No-reflection fallback (q23) identical to run 2.
- **Press window, Escape, one at a time, touch**: q6 matches run 2 line for line except the 5 px of position (hover opens at 611 ms, skip window 123 and 254 ms open at 1 and 2 ms, 385 ms back to 506 ms; Escape reaches the page only when no tooltip is open; two `open` leave one; a tap opens nothing); q21-press P1 to P7 identical (click then Tab at once is keyboard; the 150 ms suppression stays). The crossing from the trigger to the bubble now covers 13 px instead of 8 within the unchanged 100 ms grace: slow crossing and one-jump onto the bubble stay open (q6 T4, T4b, q7 G). The pointer resting on the arrow still closes it after the grace (T4c), as before.
- **Forced colours and dark**: bubble 1 px CanvasText border on Canvas, arrow CanvasText, ring visible, light and dark (q11-forced-docs.txt); dark captures look right (white bubble, ring and arrow clear). **Reduced motion**: animation 0 s, none running, normal 0.12 s (battery, q1).
- **Docs page**: renders, no console errors; text now describes the offset to the arrow tip, the across-axis step and the reopen rule (q11 DOCS).
- **Transformed ancestor, moved trigger, sticky header, display:none, shadow root**: q8, q9, q21 unchanged apart from gap numbers (trigger moved 400 px: arrow off-centre 0; sticky header trigger y 4 to 44, bubble y 57 to 85, covers false).

### Notes (no action needed; ids continue the numbering; qa-18 to qa-23 stay as run 2 left them)

- **tooltip-qa-28**: in script mode `left` and `top` are rounded to whole pixels, so on start and end the arrow tip is 7.62 to 8.0 px (bubble 12.62 to 13.0) rather than exactly 8 (13); anchor mode is exact. Well inside the 6 px ring.
- **tooltip-qa-29**: with `arrow="false"` the bubble is 8 px from the trigger and its elevation shadow (0 2px 6px) reaches the outer rows of the 6 px ring: in dark mode the ring pixels nearest the bubble are 11 % darker (159,188,226 instead of 179,212,255), about 1 000 pixels at 2x; light mode 1 pixel. The ring stays complete and far above 3:1 (qa-ring-shadow-noarrow-dark-open.png against -closed.png, script r3-ringshadow.mjs). With the arrow on the bubble is 13 px away and the shadow does not reach the ring (0 pixels).
- **tooltip-qa-30**: one IntersectionObserver per tooltip (1500 for 1500 triggers); scrolling a 1500-row list costs about 0.5 ms of main-thread time per frame more than without tooltips (184 ms against 61 ms over 240 frames) and does not move the frame time. One shared observer per page would remove that; not needed at normal sizes.
- **tooltip-qa-31**: q21's gc part (artifacts/qa-scripts/q21-regress.mjs) reports 0 of 400 collected on every build, including the run-1 control: its check is not valid; the leak result stands on r3-gc.mjs and run 2's q26.
- **tooltip-qa-32**: `open` from code with the trigger scrolled out of the viewport or its scroller stays on and sits pinned at the viewport edge pointing at nothing, in anchor mode as well (run 2's anchor mode hid it with position-visibility). This is the ruled exemption.
- **tooltip-qa-33**: a trigger left open by hover and then hidden with `visibility: hidden` or the `hidden` attribute keeps its tooltip until the pointer moves (the observer does not report visibility), as in run 2; `display: none` closes it.
- Carried, unchanged: the arrow is `pointer-events: none` (a pointer resting on it closes the tooltip after the grace); `ds-link` without `href` renders a span and describes nothing; the Escape rule; the spec flag `raw-arrow` is the builder's, not the block's.
- Not checked: WebKit and Firefox engines (not installed for Playwright here; Safari 26 and Firefox may behave differently for anchor positioning, IntersectionObserver edge cases and `display: contents`), real touch devices, the deployed site, a live comparison with the Figma node.

### For the designer

1. `visual-matrix` acceptance: you accepted the grids on the deployed build earlier today; this run re-made them for 14d8cf5 with the new offset: artifacts/run3/visual-overview-*.png, qa-ring-arrow-*.png (ring and arrow clear, 2 px between tip and ring), qa-edgeband-anchor-k41.png and -k44.png (the one case where the arrow still notches the ring, tooltip-qa-24), qa-overview-390-You_can_rena.png and qa-overview-320-Markdown_wor.png (bubble over a label, tooltip-qa-14).
2. tooltip-qa-24 is the ruling's one hole: a trigger 41 to 48 px from the top or bottom edge, anchor mode only. Small band, but the rule was "never notches". Builder fix is small (see the finding).
3. screen-reader: VoiceOver (Safari and Chrome) still not run; ds-field with a tooltip is the case to listen to: label, helper text, then the tooltip text, once each.

Scripts and raw outputs: artifacts/qa-scripts/ (r3-* and q1 to q29, README) and artifacts/run3/. artifacts/tooltip-battery.txt and story-runtime.txt now hold run 3's output.

### Run 3 findings as filed (front matter of run 3, kept verbatim; qa-24, -25, -26 and -27 are fixed in run 4, qa-14 continues in the front matter above)

```yaml
findings:
  - id: tooltip-qa-14
    type: improvement
    category: visual
    source: "judgement (the story must show the tooltip next to its trigger without hiding the text it explains)"
    where: { story: Overview, mode: light, device: mobile, file: packages/core/src/tooltip/tooltip.stories.ts }
    observed: "Still open, narrower than in run 2. Fixed: the first bubble no longer lies on the 'As a description' caption (visual-overview-*.png: 36 px section padding, the bubble ends well above the caption). Open: at 390 px the 'You can rename it later' field tooltip (end, no room, so it goes above the input) lies on the 'Project name' label and on the line above it (qa-overview-390-You_can_rena.png: bubble y 376 to 404, label y 388 to 404); at 320 px the 'Markdown works here' bubble hides most of the 'Notes' label (qa-overview-320-Markdown_wor.png). The extra 5 px of the new offset moves the bubble up onto the label where run 2 had it over the helper text. No tooltip covers its own trigger or ring (r3-stories-geo.txt: 72 of 72 story, width, direction, mode combinations clean)."
    expected: "The matrix and the story show the tooltip next to its trigger without hiding the label of the field it describes."
    fix: "Give the field examples room above each field (a 28 px top margin on the three ds-field rows) so the flipped bubble lands on empty space, and add a one-line caption saying a start or end tooltip leaves its side on a narrow screen; or use placement bottom for the first two and keep end for the select. The accessibility result does not depend on the position."
  - id: tooltip-qa-24
    type: bug
    severity: minor
    category: visual
    source: "Cowork ruling 2026-12-02 (offset to the arrow tip, the arrow never notches the ring), AC tooltip-a11y-5, tooltip-bld-3"
    where: { story: Playground, mode: light, device: desktop, file: packages/core/src/tooltip/ds-tooltip.ts:719 }
    observed: "With CSS anchor positioning (Chromium), a trigger that is 41 to 48 px below the top edge of the viewport (a one-line bubble: the 8 px band just short of the room it needs, 13 + 28 + 8 margin = 49; a 3-line bubble: 101 to 108) keeps its top placement and is then pushed toward the trigger by keepInView(), because the browser's own flip test ignores the 8 px viewport margin. Measured with a real ds-button and keyboard focus: trigger top 41 px, bubble gap 5, arrow tip 0 (the tip touches the trigger and lies inside the ring), the bubble itself touches the 6 px ring zone (qa-edgeband-anchor-k41.png); 44 px: gap 8, tip 3, arrow notches the ring (qa-edgeband-anchor-k44.png); 47 px: tip 6. The same band at the bottom edge for placement bottom. 64 of 3872 edge-sweep cases (r3-sweep.txt: top and bottom, short and long text, LTR and RTL, anchor only). Script mode is clean in every case (it uses its own room test: at the same positions the bubble goes to the other side with gap 13, qa-edgeband-script-k44.png) and so is start/end in both modes (the data-override rule checks the margin). The code path did not change since run 2: the run-2 build shows the same shifts (r3-edgeband-run2build-6114.txt: trigger top 41, bubble gap 5; 38, gap 2) on top of its own 3 px arrow tip, so the band was latent behind the old notch and is now the one place the ruling does not hold."
    expected: "Ruling 1 of 2026-12-02: the arrow never notches the focus ring; AC tooltip-a11y-5: the arrow tip is 8 px from the trigger and the arrow and bubble are further still, on every placement."
    repro: "Playground fixture, 800 x 500 viewport, `<ds-button id=t style='position:fixed;left:350px;top:41px'>` + `<ds-tooltip for=t placement=top>`, Tab to the button. r3-edgeband.mjs prints the numbers for 38 to 52 px; r3-grid.mjs with MODE=sweep sweeps 0 to 120."
    fix: "In placeAnchored(), apply the margin to the placement axis the way the script path does: if the bubble would have to move toward the trigger (b.top < MARGIN for a top placement, b.bottom > vh - MARGIN for bottom), set data-override to the opposite side instead of translating, or compute room with the same formula as placeByScript and pick the side before the browser does. keepInView() should only slide along the edge, never along the placement axis."
    ac: [tooltip-a11y-5, tooltip-bld-3, tooltip-bld-5]
  - id: tooltip-qa-25
    type: bug
    severity: minor
    category: a11y
    source: "AC tooltip-a11y-1 (the trigger is described), tooltip-int-1; run 2 behaviour (tooltip-qa-4)"
    where: { story: Playground, mode: light, device: desktop, file: packages/core/src/tooltip/ds-tooltip.ts:374 }
    observed: "The shared observer's callback now returns at once while the current trigger is connected (`if (this.trigger?.isConnected) return;`). Run 2 compared the element that holds the id with the current trigger. Case: the id moves from one connected element to another, then any DOM change follows (a recycled list row, a React keyless reorder that updates id in place). Two buttons A (id x) and B, tooltip for=x; A gets another id, B gets x, a span is appended: run-2 build (6114): A aria-describedby null, B aria-describedby ta. New build (6112): A still aria-describedby ta, B null, so the tooltip describes the element that no longer has the id and does not describe the one that has (r3-idswap-6112.txt against r3-idswap-6114.txt: cases 'swap ids', 'A loses the id, B gets it'). Removed-then-replaced, removed, moved and put back, new element with the id: all still correct on both builds (q19, r3-idswap), and React 19 plain and StrictMode R9 is unchanged."
    expected: "Run 2 behaviour (tooltip-qa-4): the tooltip follows the element that holds its `for` id."
    repro: "node r3-idswap.mjs with STORYBOOK_URL on each build."
    fix: "Make the cheap early exit compare the id too: `if (this.trigger?.isConnected && this.trigger.id === this.for) return;` (one property read per tooltip per batch, so the cost stays flat), and fall through to find() otherwise."
    ac: [tooltip-a11y-1, tooltip-int-1]
  - id: tooltip-qa-26
    type: bug
    severity: minor
    category: a11y
    source: "AC tooltip-int-2, tooltip-int-3 (hover and keyboard focus open the tooltip), SC 1.4.13"
    where: { story: Playground, mode: light, device: desktop, file: packages/core/src/tooltip/ds-tooltip.ts:403 }
    observed: "The IntersectionObserver treats a trigger that has no layout box as outside the viewport for ever. A trigger whose host is `display: contents` (a ds-button host with display: contents, or a wrapper span with the id and display: contents around the button) reports isIntersecting false, so viewExited stays true and the tooltip never opens, on keyboard focus or on hover, and nothing says why. Run-2 build (6114): the tooltip opens on keyboard focus in both cases; new build (6112): shown false in both (r3-contents-6112.txt against r3-contents-6114.txt: 'ds-button host display:contents' and 'span wrapper display:contents around the button, id on the span'). Normal triggers, a svg with tabindex and a 0 x 0 focusable anchor still work."
    expected: "A trigger that is on screen but has no box of its own (display: contents) behaves as in run 2: the tooltip opens."
    repro: "node r3-contents.mjs with STORYBOOK_URL on each build."
    fix: "In onVisibility(), ignore the observer when getComputedStyle(trigger).display === 'contents' (it has no box to observe; the focused or hovered descendant is what the user sees), or observe the first child box. Keep closing for display: none, which the observer does report."
    ac: [tooltip-int-2, tooltip-int-3]
  - id: tooltip-qa-27
    type: improvement
    category: content
    source: "judgement (R13: docs describe what the component does)"
    where: { story: Placement, mode: light, device: desktop, file: packages/core/src/tooltip/tooltip.stories.ts:60 }
    observed: "Three strings still describe the old offset or omit the new rules: the Placement story description (tooltip.stories.ts:60, shown on the Docs page and in the story panel) says 'the tooltip sits `tooltip/offset` (8 px) away, so a focus ring is never covered'; the @cssprop line in ds-tooltip.ts:95 says '--ds-tooltip-offset - Gap between the trigger and the bubble' (it is now the gap to the arrow tip; the bubble is 5 px further when the arrow is on); the placement argTypes description in tooltip.stories.ts:30, the Near The Edge story comment (:97) and the class docblock in ds-tooltip.ts:70 say 'flips to the opposite side, then shifts' without the across-axis step. The spec, the ACs and tooltip.mdx are right."
    expected: "Docs match the block (08 · Spec, 2026-12-02): offset to the arrow tip, bubble 8 + 5 px, across-axis step."
    fix: "Reword the three strings (the Storybook controls table and Docs page are generated from them)."
```

---


## Run 2 · 2026-11-27 · commit c8770b4 (local, not pushed) · trigger `change` · verdict **pass-with-improvements**

Answer to run 1 (tooltip-log-2) as built in tooltip-log-3. Run on macOS with headless Chromium (Playwright) against side builds served on ports 6112 (c8770b4), 6113 (94db293, the "before" of the mixin) and 6114 (53e9512, the run-1 build, used as an A/B control); `apps/storybook/storybook-static` was not touched. VoiceOver was not started (see layer 4). This report keeps run 1 below as history; the front matter above lists what is still open after run 2 (run 1's findings as filed are in the last section).

### Layers

| Layer | Result |
|---|---|
| 1 Static | pass: typecheck, build and test forced (`turbo run typecheck build test --force`, 20 of 20 tasks, every package except the Storybook one); core 1320/1320 (run 1: 1305), react 16, theme 55, figma 92, docs-kit 24, motion 15; spec, AC, all three mini-log entries and this report valid against the schemas (ajv 2020). Spec unchanged since run 1; figma.readAt 2026-11-26T23:48Z is the same day as figma-properties.json recordedAt (date only), no live Figma comparison, no drift visible |
| 2 Accessibility tree and behaviour | pass: builder battery 62/62 (run 1: 45), story runtime 239 entries 0 failures, full AX tree of all six stories (one focusable named node per control, one tooltip node while open, no ancestor repeating a name except the tooltip role itself, as in run 1), keyboard path every story, axe 0 in both modes (battery) |
| 3 Visual matrix, zoom and reflow | pass-with-improvements: Overview x {light, dark} x {desktop, tablet, mobile} with the first tooltip open, Playground at 200 %, 400 % and 320 px, reduced motion (animation 0 s, none running); tooltip-qa-14 (story composition) and tooltip-qa-12 (400 % text, unchanged) remain |
| 4 Screen reader (VoiceOver, Guidepup) | not run: `voiceOver.detect()` is true, but run 1's start failed on macOS (EPERM, Guidepup preferences) and that is not ours to fix; this run did not retry because it would speak aloud and take the screen, and AX names and descriptions were read from the browser's accessibility tree instead (Chromium only; WebKit and Firefox are not installed for Playwright here, so the other engines were not checked). QA-owned scenarios stay in artifacts/qa-scripts/tooltip.sr.json |
| 5 Live site smoke | not run (c8770b4 is local, main is 2 commits ahead of origin; the deployed index.json has 232 entries and none for Tooltip) |

### Run-1 findings, verified on real output

| Finding | Result | Evidence |
|---|---|---|
| tooltip-qa-1 (a field's description replaced) | **fixed** | q17-field2.txt: 19 control cases, the AX description is the helper or error text then the tooltip text, once each: ds-field + input / textarea / select / checkbox / switch, with message, with `invalid` (error text), with counter ('Short. 10 of 20 characters Tooltip text'), `show-message=false` (tooltip only), radio group in a field; ds-input, ds-textarea, ds-select, ds-switch with their own `aria-description` ('Own description from the author Tooltip text'); checkbox own helper + author description ('Helper of checkbox Author desc Tooltip text'). The hidden `span[data-aria-own]` sits in the control's shadow root with display none; the full AX tree has the same roles and names with and without the tooltip (nodeDiff +[] -[] and equal line counts in every case); removing the tooltip restores the exact tree and removes the span. Dynamic: message and `invalid` changed after the tooltip was wired, `show-message` toggled, `purpose` description to label and back, the field replaced, the author's `aria-description` changed, removed and set again: all follow. Real form flow (q24-form-submit.txt): empty submit gives 'Please select an item in the list. T-select' and 'Please fill out this field. T-input', the same as without a tooltip plus the tooltip. 'inv=true' on a typed email value appears with and without the tooltip (native validity), not caused by it |
| tooltip-qa-2 (definition order) | **fixed** | q16-order.txt and q18-order2.txt: tooltip script first, last, in the middle, and field before input: all ten triggers (the eight controls, a field's input, an icon button) have refs 1 and the right description in every order; a trigger defined later is wired when it upgrades (x-late probe, q28). Side effect: tooltip-qa-18 |
| tooltip-qa-3 (covering the trigger at narrow widths) | **fixed** | q2-placement.txt: 720 of 720 cases clean (run 1: 72 failing), anchor and script, LTR and RTL. New wider grid q20-grid2.txt: 4032 cases (widths 280, 320, 360, 390, 480; narrow, input-sized and full-width triggers; medium and long labels; start, end, top, bottom; nine positions; both directions; both modes) 0 failing (the same grid on the run-1 build: 384 of 864 failing at 320, so the check has teeth). q3-stories-geo.txt: every Tooltip story at 320, 390, 834, 1440, LTR and RTL, anchor and script, Tab through each trigger: 96 combinations, 0 bad (cover, ring, outside viewport, sideways scroll). q22-shots.txt: Overview (12 tooltips) and Near The Edge (6) at 320 and 390: overlap 0, inside the viewport, arrow on the side the bubble is. Looked at: qa-near-the-edge-320-Left_no_roo.png and -Right_no_ro.png (bubble above the trigger, arrow down onto it), qa-overview-390-You_can_rena.png |
| tooltip-qa-4 (trigger removed or replaced) | **fixed** | q19-lifecycle.txt, anchor and script, native and ds trigger: hover-open then trigger removed closes it (top layer empty, no rAF), the relationship goes back to null / 0 on the detached trigger, the same node put back is wired again and hovers, a replacement with the same id is wired and hovers, replaced while open ends with one usable tooltip, the tooltip removed while open stops the loop, `for` changed to nothing while focus-open closes it and takes the relationship back. React 19 plain and StrictMode (react19.txt R9): trigger remounted by key change is described (desc 1) and a hover of 800 ms shows it; R7 unmount, R11 `for` change fine. Inside a shadow root (q21-regress-shadow.txt): trigger replaced, removed and added later are all followed |
| tooltip-qa-6 (press into a text control) | **fixed** | q6-behaviour.txt T7: real mouse click on ds-input, ds-textarea, ds-select, native input and the five other controls: shown false at 150 ms and true after 700 ms of hover. Keyboard: Tab into i1, i2 and back, three rounds, opens every time (q21 P5); click on a trigger then Tab at once to another opens the other (P1); click on a plain button then Shift+Tab to a trigger opens it (P2); Tab away and back 300 ms after a click opens (P3). A scripted click then Tab and Shift+Tab back inside 150 ms is suppressed (P4, by design, nobody types that fast) |
| tooltip-qa-7 (moving trigger) | **fixed** | q8-dynamic.txt C: trigger moved (300,300) to (700,60) with no scroll or resize: bubble centre follows (350.1 to 750.1 against trigger 750.2), arrow off-centre 0 px, in script mode and in anchor mode (qa-moved-trigger-script.png: bubble above the moved button, arrow on it) |
| tooltip-qa-8 (Overview names) | **fixed** | The Overview now uses ds-field; the full tree shows no generic node repeating 'Project name', no console warning from ds-input (q12 / ax-tree-all-stories.txt). The only 'problem' the helper reports is the open `purpose=label` tooltip node named like its button, identical to run 1 |
| tooltip-qa-9 (Button warning) | **fixed** | No console warning on any of the six stories or the Docs page; the real case (an icon-only ds-button with no label and no tooltip) still warns; a tooltip with a `for` that finds nothing warns once after a second |
| tooltip-qa-10 (Overview coverage) | **fixed** | Overview shows button, link, checkbox, radio, switch, field + input, field + textarea, field + select and four icon buttons; the first tooltip is open in every matrix capture (see tooltip-qa-14 for the layout) |
| tooltip-qa-11 (Escape on `open`) | **fixed** | q6 T5d: after Escape shown false, `open` property and attribute false, open false then true shows again. In React the prop the consumer holds is still true (react19.txt R13), as the wrapper is thin: note tooltip-qa-22 |
| tooltip-qa-13 (story paddings) | **fixed** | Playground at 320 px: 'Share' on one line (visual-playground-320.png); 320 px with 200 % text: overflow 0 on all four stories (q14-sx.txt) |
| tooltip-qa-12 (text size, scroller) | **partly** | Viewport part fixed; 400 % max-width unchanged (tooltip-qa-12); scroller part in script mode open (tooltip-qa-15) |
| tooltip-qa-5 (arrow against ring) | open, designer ruling | kept as a note-level bug, see the front matter |

### Regressions looked for

- **Mixin changes nothing without a tooltip**: 195 stories of Button, Link, Input, Textarea, Select, Checkbox, Radio, Switch, Field, Tabs, Dialog, Card, Alert, Toast, Avatar, Badge in the 94db293 build against c8770b4: the AX tree, every ds-* and native element's attributes and the aria-ref counts are identical, 195 of 195 (q10-mixin-compare.txt). With the no-reflection fallback simulated (the Element accessors removed before the page loads): ds-button, ds-input, native button still get the mirrored `aria-description`; removing the tooltip removes it (q23-fallback.txt; see note tooltip-qa-19 for a field).
- **The always-on MutationObserver**: no loops and no leaks, but a cost linear in the number of tooltips: tooltip-qa-17.
- **The per-frame tracking loop**: exactly one loop per open tooltip (60 requestAnimationFrame calls per second; focus and hover on the same trigger, set `open` twice, 60 Tab cycles, 200 open and close from code: still 60, never 120), 0 per second after every close, after the tooltip is removed while open, and after the trigger is removed. Idle cost while open, 3 s: script 4 to 5 ms, layout 0, no style recalculation (against 5 to 7 ms closed): negligible (q19 section C).
- **Closing when the trigger leaves the viewport**: page scroll out closes it (both modes), reopening needs focus to leave and come back (tooltip-qa-16); a trigger in a sticky header never closes and its tooltip stays clear of the header (V3: trigger y 4 to 44, bubble y 52 to 80, covers false, also after another 700 px of scroll); an `open`-from-code tooltip stays by design. A trigger that is `display: none` while hover-open closes at once; `visibility: hidden` or `hidden` leaves it open until the pointer moves, the same as the browser's own hover behaviour. Trigger clipped by its own scroller: tooltip-qa-15.
- **The 150 ms press window**: see tooltip-qa-6 above; nothing a keyboard user does is blocked.
- **Docs page and Storybook**: renders, 25 tooltips, no duplicate ids, every `for` resolves, no console errors; the text describes the old rules (tooltip-qa-16).

### Notes (no action needed, recorded for context; ids continue the numbering)

- **tooltip-qa-18**: a hyphenated tag that is never registered as a custom element (a typo, or a component whose script never loads) used to be described through the browser's own reflection; now `wire()` waits for `customElements.whenDefined` and describes nothing (q28-undefined.txt: x-never refs 0, no description, against 1 on the run-1 build; x-late, defined afterwards, is wired). Not a real trigger in practice; a way out would be to wire natively at once and let the mixin adopt on upgrade.
- **tooltip-qa-19**: in the no-reflection fallback the tooltip text is mirrored as `aria-description` only when the native element has none, so a field-wrapped control (which carries its helper text there) shows the helper text and the tooltip text is dropped (q23-fallback.txt FB1: textbox 'Email' described 'Helper'). This is the documented 'never over a value the control set'; the helper text, the important part, is kept.
- **tooltip-qa-20**: tooltip-log-3 says 17 new unit tests; the core suite grew from 1305 to 1320 (15: 14 in tooltip.test.ts, 1 in button.test.ts). The 17 new battery checks are right (45 to 62).
- **tooltip-qa-21**: the `for`-finds-nothing console.warn is not limited to development and fires after one second, so a trigger that legitimately renders later than that (a route that loads lazily) warns once; nothing breaks.
- **tooltip-qa-22**: React: after Escape on a tooltip with `open={true}` the element's `open` is false but the consumer's prop is still true; it has to go false then true to reopen (react19.txt R13). The wrapper is thin (R6) and nothing is dispatched; document it if it matters.
- **tooltip-qa-23**: the browser joins the control's own description and the tooltip text with a single space, so a helper without a full stop reads on as one phrase ('We never share it Tooltip text'). The Overview helpers end in a full stop; the order (helper first) is right.
- Carried from run 1, unchanged: the Escape rule, the 8 px gap and the pointer on the arrow, the href-less ds-link, `host.ariaDescribedByElements` answering from `aria-describedby` now (fixed by the builder as a getter change, checked in q16: ds-button and a native button both answer ['b']).

### For the designer

1. `visual-matrix` acceptance: look at artifacts/run2/visual-overview-*.png (the first tooltip is now open; see tooltip-qa-14, the bubble over the 'a description' caption), qa-overview-390-You_can_rena.png, qa-near-the-edge-320-*.png.
2. tooltip-qa-5 stays a ruling for you (notch of the 5 px arrow in the 6 px ring against moving the offset to 11).
3. tooltip-qa-16 needs a ruling: closing a tooltip when its trigger scrolls out of the viewport (the mini-log marks it unreviewed), and whether it should return when the trigger scrolls back while still focused.
4. screen-reader: VoiceOver (Safari and Chrome) and NVDA still not run; a ds-field with a tooltip (tooltip-qa-1) is the case to listen to: it should say the label, the helper text, then the tooltip text, once each.

Scripts and raw outputs: artifacts/qa-scripts/ (q1 to q29, README) and artifacts/run2/. artifacts/tooltip-battery.txt and artifacts/story-runtime.txt now hold run 2's output (copies in run2/; run 1: 45/45 and 239 entries, 0 failures).

### Run 2 findings as filed (front matter of run 2, kept verbatim)

```yaml
findings:
  - id: tooltip-qa-5
    type: bug
    severity: minor
    category: visual
    source: "AC tooltip-a11y-5, SC 2.4.11 Focus Not Obscured (Minimum)"
    where: { story: Placement, mode: light, device: desktop }
    observed: "Still open, unchanged from run 1 (a designer ruling, not re-litigated here): with the arrow on the arrow tip reaches 3 px from the trigger while the focus ring reaches 6 px, so the arrow notches the ring by about 3 px. The ring is never fully hidden (2.4.11 holds). The code of the arrow and the offset did not change between 53e9512 and c8770b4."
    expected: "AC tooltip-a11y-5: the ring stays fully visible."
    repro: "Placement story, Tab to 'top'; zoom the ring under the arrow (run 1: artifacts/qa-ring-arrow-top.png)."
    fix: "Designer ruling: keep the notch and reword the AC to the bubble box, or make tooltip/offset 11 (arrow included) in Figma."
    ac: [tooltip-a11y-5]
  - id: tooltip-qa-12
    type: improvement
    category: responsive
    source: "SC 1.4.4 Resize Text, judgement"
    where: { story: Overview, device: desktop }
    observed: "Run 1 had two parts. The viewport part is fixed (a trigger that leaves the viewport closes its tooltip; q8 E, q21 V1). Still open: tooltip/max-width stays a fixed 240 px while the text scales; at 400 % root text size the Overview checkbox tooltip is 240 x 408 px and covers its trigger (q13-textzoom.txt: text400 overview BAD, 14640 px2 over the trigger). 200 % (the SC 1.4.4 requirement), 320 px at 200 %, text spacing and 320 x 256 are all clear. The scroller half moved to tooltip-qa-15."
    expected: "A tooltip stays tied to its trigger (AC tooltip-bld-5: the arrow keeps pointing at the trigger)."
    fix: "Make the max width scale (min(240px, 20rem), or em based, token permitting)."
  - id: tooltip-qa-14
    type: improvement
    category: visual
    source: "judgement (the matrix must show the component clearly)"
    where: { story: Overview, mode: light, device: desktop, file: packages/core/src/tooltip/tooltip.stories.ts }
    observed: "The Overview story now opens its first tooltip, and that bubble (Copy link, below the first icon button) lies on the next section's caption: the words 'a description' are cut in half by the bubble's lower edge in all six matrix captures (visual-overview-light-desktop.png, -dark-mobile.png, -light-tablet.png). With the fields tooltips placed at the bottom, the bubble covers the field's own helper text: at 390 px the 'You can rename it later' bubble hides 'Shown on invoices.' except two words (qa-overview-390-You_can_rena.png), and at 320 px the 'Markdown works here' bubble (flipped to the top) hides the 'Notes' label of the textarea (qa-overview-320-Markdown_wor.png). No tooltip covers its own trigger or ring (q22: overlap 0 for every one of 12 tooltips at 320 and 390)."
    expected: "The matrix and the story show the tooltip next to its trigger without hiding the text the story is explaining (the helper text is the point of the field examples)."
    fix: "Give the icon row 32 px of space below it so the open bubble clears the caption, and place the field tooltips on the end side where there is room (desktop) or accept the overlap and say so in a story caption; the position does not change the accessibility result."
  - id: tooltip-qa-15
    type: improvement
    category: responsive
    source: "AC tooltip-bld-5 (the arrow keeps pointing at the trigger), SC 1.4.13 Content on Hover or Focus"
    where: { story: Playground, mode: light, device: desktop, file: packages/core/src/tooltip/ds-tooltip.ts:572 }
    observed: "The new rule closes a tooltip when its trigger leaves the viewport, but a trigger scrolled out of its own scroll container while still inside the viewport is not covered. Scroller at y 300 to 502, trigger scrolled to y 141 to 181 (clipped, invisible): with CSS anchor positioning Chromium hides the bubble itself (position-visibility, qa-scroller-clipped-trigger-anchor-bubble-hidden.png: nothing painted, elementFromPoint is the page), but in script mode (DsTooltip.anchorPositioning false: browsers without anchor positioning) the bubble stays on screen at y 105 to 133 with its arrow pointing at empty space (qa-scroller-clipped-trigger-script-bubble-floats.png, q27-scroller.txt: shown true, bubble y 105 to 133 in both modes). It closes only when the trigger leaves the viewport as well (scrollTop 500)."
    expected: "AC tooltip-bld-5; the builder's own rule: a tooltip pinned to nothing is worse than none (ds-tooltip.ts track() comment)."
    fix: "Use an IntersectionObserver on the trigger (it takes ancestor clipping into account) instead of the rect check in track(): close when the ratio is 0, in both modes."
  - id: tooltip-qa-16
    type: improvement
    category: ac
    source: "AC tooltip-int-6, tooltip-bld-5; SC 1.4.13 Content on Hover or Focus (persistent)"
    where: { story: Playground, mode: light, device: desktop, file: packages/core/src/tooltip/tooltip.ac.md }
    observed: "Two behaviours of c8770b4 are not in the spec, the ACs or the Docs page, and one contradicts them. (a) tooltip.spec.json (a11y persistent hint, line 392), AC tooltip-int-6 and the Docs page say the tooltip 'stays open until blur, mouse-out or Escape and never closes by itself'; it now also closes when the trigger scrolls out of the viewport (q21-regress-view.txt V1: focus-open, scroll the trigger out, shown false, focus still on the trigger). After scrolling back the tooltip does not return while the focus stays: it needs Shift+Tab, Tab (V1 'scrolled back ... shown false'). The mini-log lists the rule as an unreviewed decision. (b) placement: spec, AC tooltip-bld-5 and the Docs page say 'flips to the opposite side, then shifts along the edge'; the code now goes across to above or below before shifting (data-override rule, placeByScript order). Neither is wrong for users (the closing is within 1.4.13: the trigger is no longer on screen); the text is."
    expected: "Spec, ACs and docs describe what the component does (R13, 12 DoD)."
    fix: "Add both rules to the spec hints, to AC tooltip-int-6 ('or its trigger leaves the viewport') and tooltip-bld-5 ('then goes above or below'), to tooltip.mdx, and decide whether the tooltip should come back when the trigger scrolls back into view while it still has focus (the designer's call)."
    ac: [tooltip-int-6, tooltip-bld-5]
  - id: tooltip-qa-17
    type: improvement
    category: ux
    source: "judgement (performance of an always-on observer)"
    where: { story: Playground, mode: light, device: desktop, file: packages/core/src/tooltip/ds-tooltip.ts:327 }
    observed: "Every ds-tooltip with a for now keeps its own MutationObserver on the root (childList, subtree) for its whole life, where run 1's build disconnected it once the trigger was found. Each DOM mutation batch anywhere in that root then runs one callback per tooltip (getElementById). Measured on the same page, A/B: per mutation batch, run-1 build 0.000 to 0.001 ms at 4000 tooltips; c8770b4: 0.02 ms at 100 tooltips, 0.10 ms at 500, 0.35 ms at 1500, 1.05 ms at 4000 (q25-observer-6112.txt / -6114.txt). 200 add-and-remove row churns with 1500 tooltips: 102 to 114 ms against 0.3 ms (q21-regress-list-*.txt). Fine for a normal screen (tens of tooltips); linear in the number of tooltips for a long list with one tooltip per row. No loops: 0 callbacks while idle and through 12 Tabs and two hover cycles; no leak: 200 of 200 tooltips (native and ds-button triggers, opened and not) are garbage collected after removal, the same as before (q26-gc-*.txt)."
    expected: "Judgement: cost that does not grow with the number of tooltips."
    fix: "One shared observer per root (a WeakMap from root to the set of tooltips, resolving only the tooltips whose for or trigger is affected), or keep the per-tooltip observer but observe only while the trigger is missing, and watch the trigger's parent otherwise."
```

---

## Run 1 · 2026-11-26 · commit 53e9512 (local, not pushed) · trigger `build` · verdict **fail** (history)


Run on a macOS machine with headless Chromium (Playwright) against a side build of the Storybook of 53e9512 (served on port 6112) and, for the before/after comparison of the mixin, a side build of 94db293 (port 6113). `apps/storybook/storybook-static` was not touched. VoiceOver did not start (see layer 4), so nothing was spoken aloud on this run.

## Layers

| Layer | Result |
|---|---|
| 1 Static | pass (typecheck, build and test forced with `turbo --force` on every package except the Storybook one; core 1305/1305 incl. tooltip.test.ts, react 16, theme 55, figma 92, docs-kit 24, motion 15; spec, AC and mini-log valid against the schemas; Code Connect tests pass) |
| 2 Accessibility tree and behaviour | **fail** (builder battery 45/45 and story runtime 239 entries / 0 failures pass; own probes: tooltip-qa-1, -2, -4, -6, -8) |
| 3 Visual matrix, zoom and reflow | **fail** (tooltip-qa-3 at mobile widths and 320 px; tooltip-qa-5; matrix and zoom captures made, reduced motion pass) |
| 4 Screen reader (VoiceOver, Guidepup) | not run (macOS blocked Guidepup from writing VoiceOver preferences, EPERM: `Failed to mount Guidepup preferences`; setup preference is `1` and the assets cache exists, but the process this agent runs in lacks the permission; not ours to grant. QA-owned scenarios are in artifacts/qa-scripts/tooltip.sr.json, dry run valid; log artifacts/sr-safari-playground.txt) |
| 5 Live site smoke | not run (the commit is not pushed; the deployed Storybook index.json has 232 entries and none for Tooltip) |

## What passed (checked, not assumed)

- Hover opens at about 517 ms (not at 250 ms); closes 100 ms after leaving; hoverable by a slow or one-jump move; 120 and 254 ms after a close the next opens in 4 ms, at 386 ms the 500 ms delay is back; A to B directly opens B at once and closes A in the same frame; one tooltip at a time, also with two `open`.
- Focus opens at once; a mouse press on a button, link, checkbox, radio or switch does not (exception: tooltip-qa-6); Escape closes, focus stays, the key does not reach the page while the tooltip is open (document, window and body listeners saw nothing) and does reach it afterwards; it reopens on a new hover or focus; touch tap opens nothing; the tooltip stays open for the whole time hover or focus lasts.
- Placement, flip and shift: 720 grid cases (9 trigger positions x 4 placements x LTR/RTL x anchor/script x 5 viewport and text combinations): bubble always inside the viewport with 8 px margin, arrow on the trigger's span, gap 8 px; the only failures are tooltip-qa-3. Anchor and script agree. Top layer: transformed + overflow:hidden ancestor, a trigger in a scrolling container and a trigger in a scrolling Tabs row (`ds-tab`, arrow keys to a tab that scrolls into view) all place correctly.
- Accessibility tree for a native trigger and all eight ds-* controls, `description` and `label`, open and closed: description is exposed also while closed; `label` names the control, replacing an `aria-label` (documented); one focusable named node, exactly one `tooltip` node while open; the description of a checkbox with its own helper text is `own + tooltip`. ds-avatar (role image), ds-badge and ds-icon also get the description. Tooltip and trigger in the same shadow root work; document tooltip with a shadow trigger is unsupported (documented).
- Mixin before/after: 195 stories of Button, Link, Input, Textarea, Select, Checkbox, Radio, Switch, Field, Tabs, Dialog, Card, Alert, Toast, Avatar, Badge in the 94db293 build and the 53e9512 build: the AX tree, every ds-* and native element's attributes and the aria-refs counts are identical (q10-mixin-compare.txt). Without a tooltip nothing changes; the problems are only with one (tooltip-qa-1, -2).
- Forced colours: bubble 1 px solid CanvasText-equivalent border (rgb 0,0,0), Canvas background, arrow black, in light and dark; focus ring still visible (qa-forced-colors-*). Reduced motion: animation-duration 0 s and no running animation; normal 0.12 s. Contrast 15.77:1 both modes; axe 0 on six stories x two modes (builder battery). Dark mode screenshots look right: white bubble, dark label, ring visible.
- React 19 (plain and StrictMode): mount, text change, `purpose` switch, unmount, `for` change, `open` prop all behave; no console errors (except tooltip-qa-4 b and tooltip-qa-11).
- Docs page: renders, no duplicate ids across the 21 tooltips on it, every `for` resolves; text matches the behaviour except the claims fixed by the findings (ring "never covered", "finds it even when it renders later" for a replaced trigger). Console: no errors; six warnings (tooltip-qa-8, -9).

## Notes (no action needed, recorded for context)

- `host.ariaDescribedByElements` on a ds-* control now returns null even when the host carries an `aria-describedby` attribute (the native getter returns the resolved elements). Observable API change from the mixin, nothing in the tree changes.
- ds-link without `href` renders a span, so a tooltip on it is accepted (refs 1) but nothing is described (no native element). Consistent with "not a link".
- Pointer resting in the 8 px gap, over the arrow (pointer-events none), closes the tooltip after the 100 ms grace; matches the AC.
- A tooltip with a missing or wrong `for` does nothing and says nothing (no dev warning).
- Escape is swallowed whenever any tooltip is open, including one opened by hover only while focus is elsewhere (for example in a dialog): the first Escape then only closes the tooltip. By design (1.4.13) and documented.
- In React the `for` prop is set as a property, so no `for` attribute is present on the element.
- The matrix reading: Overview shows no open tooltip; this run added open captures. Anti-AI-look (01 §4): 0 hits; the bubble is plain, inverse pair, 4 px radius, no gradient or glow.

## For the designer

1. `visual-matrix` acceptance: look at artifacts/visual-overview-*.png together with qa-overview-open-*.png; the mobile one with the input tooltip (qa-overview-input-tooltip-390.png) is the failing case of tooltip-qa-3.
2. tooltip-qa-5 is a design question: the 5 px arrow in an 8 px offset covers 3 px of the 6 px focus ring. Keep the notch, or make the offset 11 (arrow included)?
3. screen-reader: VoiceOver (Safari and Chrome) and NVDA were not run; a 5-minute pass on Playground, Icon Button and Overview, plus a ds-field with a tooltip (tooltip-qa-1), is still open.

Scripts and raw outputs: artifacts/qa-scripts/ (q1 to q16, react entry, README) and artifacts/q*.txt.

### Run 1 findings as filed (front matter of run 1, kept verbatim)

```yaml
findings:
  - id: tooltip-qa-1
    type: bug
    severity: major
    category: a11y
    source: "SC 3.3.1 Error Identification, SC 1.3.1 Info and Relationships, SC 4.1.2 Name, Role, Value"
    link: https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html
    where: { story: Overview, mode: light, device: desktop, file: packages/core/src/internal/aria-refs.ts }
    observed: "A control inside a ds-field (or any ds-input / ds-textarea / ds-select / ds-switch with an aria-description) loses that description as soon as a tooltip describes it. Full AX tree, Chromium: ds-field label=Email description='We never share it' + ds-input: textbox|Email|Helper text without a tooltip, textbox|Email|Tooltip text with one. With error='Enter a valid email' (aria-invalid=true) the node is textbox|Email|Tooltip text|inv=true: the error message is no longer exposed anywhere. Same for field+textarea, field+select, field+switch, field+checkbox, and for a ds-input with an author aria-description ('Own description from the author' becomes 'Tooltip text'). Only a checkbox's own description element survives (checkbox|Agree|Helper text of the checkbox Tooltip text). Cause: ds-field and the controls give the native element an aria-description string; once the mixin adds ariaDescribedByElements the browser uses the elements and ignores aria-description. artifacts/q15-field.txt."
    expected: "AC tooltip-a11y-3: the native element is described by the tooltip 'next to the description or label the control already gives itself'. Cowork ruling 2026-11-10 (mixin: next to what the control already gives itself). A Field-wrapped control must still say its helper text and error (SC 3.3.1)."
    repro: "Storybook iframe, body: <ds-field label='Email' description='We never share it' error='Enter a valid email'><ds-input id='c' type='email' value='x'></ds-input></ds-field><ds-tooltip for='c'>Tooltip text</ds-tooltip>; read the textbox description in the AX tree (artifacts/q15-field.txt)."
    fix: "In the mixin, when the native element carries a control-supplied aria-description and external refs exist, expose that text as an element inside the shadow root (a visually hidden span) and list it first in ariaDescribedByElements, then drop the aria-description string; restore it when the external refs go. Add a battery case: ds-field + each control + tooltip, description and error both present once."
    ac: [tooltip-a11y-3, tooltip-a11y-1]
  - id: tooltip-qa-2
    type: bug
    severity: major
    category: a11y
    source: "SC 4.1.2 Name, Role, Value"
    link: https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html
    where: { story: Playground, mode: light, device: desktop, file: packages/core/src/tooltip/ds-tooltip.ts:359 }
    observed: "If ds-tooltip is defined before the control it points at, the control never gets the description. Static HTML with <ds-button id=b>, <ds-link id=l>, <ds-input id=i> each followed by a ds-tooltip, scripts loaded tooltip first (package.json exports allow @ds/core/tooltip and @ds/core/button separately): AX button|Go| , link|Link| , textbox|n| (no description), ariaDescribedByElements length 0,0,0. Loaded controls first: button|Go|Hint for button and so on, length 1,1,1. The tooltip wires the not-yet-upgraded element through the browser's own element reflection; on upgrade the mixin's accessor takes over with an empty store, so the relationship is lost and never repaired. artifacts/q16-order.txt."
    expected: "AC tooltip-a11y-1 and -3: the ds-* trigger gets ariaDescribedByElements and forwards it to its native element, whatever the load order."
    repro: "Bundle core/tooltip and core/button separately (esbuild, scratchpad), page with the markup above, add tooltip script first, then button; read the AX tree."
    fix: "Re-run wire() when the trigger upgrades (customElements.whenDefined(trigger.localName) in attach()), or let the mixin adopt a pre-upgrade value in connectedCallback by reading Element.prototype's own accessor (Object.getOwnPropertyDescriptor(Element.prototype, 'ariaDescribedByElements').get.call(this)). Add a test that defines the tooltip first."
    ac: [tooltip-a11y-1, tooltip-a11y-3]
  - id: tooltip-qa-3
    type: bug
    severity: major
    category: responsive
    source: "SC 2.4.11 Focus Not Obscured (Minimum), AC tooltip-a11y-5, tooltip-bld-3, tooltip-bld-5"
    link: https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html
    where: { story: Overview, mode: light, device: mobile }
    observed: "When neither horizontal side has room (placement start or end, a label that is wider than the free space, narrow viewport) the bubble stays on its side, is clamped into the viewport and lies on top of its own trigger and focus ring; the arrow then reports the wrong side. Measured with CSS anchor positioning and with the script, LTR and RTL. (a) Shipped Overview story at 390 px (the mobile device of the matrix): the ds-input's end tooltip 'Shown on invoices' overlaps the input by 2410 px2 (about 21 %), 3922 px2 at 320 px; qa-overview-input-tooltip-390.png shows the bubble over the right end of the input. (b) Near The Edge at 320 px: 'Left' and 'Right' tooltips cover their whole trigger and its ring (qa-nte-left-320.png: the 'Left' button is hidden). (c) Placement story at 200 % text and 320 px: 'start' and 'end' cover 768 px2 of their button. (d) 320 x 256 (400 % zoom height) the same for Overview and Near The Edge. Systematic grid (artifacts/q2-placement.txt): 72 of 720 trigger x placement x dir x mode cases cover the trigger, all with a 240 px label at 320 px wide and start or end; none with the short label or at 1200 px."
    expected: "AC tooltip-a11y-5: the bubble is 8 px from the trigger so the ring stays visible; SC 2.4.11: the focused trigger is not entirely hidden by the tooltip; tooltip-bld-3 / -bld-5: the arrow keeps pointing at the trigger."
    repro: "Storybook › Atoms/Tooltip › Overview, viewport 390 px (Device: mobile), Tab 8 times to the Project name input. Or Near The Edge at 320 px, Tab to 'Left'."
    fix: "When the preferred axis has no room on either side, fall back to the other axis (top or bottom) before shifting (position-try-fallbacks: flip-inline, flip-block, and the same in placeByScript), or narrow the bubble to the free space. Add a battery case with a 240 px label at 320 px for start and end. Change the Overview story so the input tooltip is not 'end' at mobile widths, or let the fix above handle it."
    ac: [tooltip-a11y-5, tooltip-bld-3, tooltip-bld-5, tooltip-rsp-1]
  - id: tooltip-qa-4
    type: bug
    severity: major
    category: a11y
    source: "AC tooltip-int-1, tooltip-a11y-1"
    where: { story: Playground, mode: light, device: desktop, file: packages/core/src/tooltip/ds-tooltip.ts:319 }
    observed: "The tooltip does not follow its trigger when it is removed or replaced. (a) Hover-open, then the trigger is removed (a list row re-renders): data-shown stays true for ever, also after the pointer moves away; only Escape or another tooltip clears it (anchor and script, q8 A). (b) The trigger is replaced by a new element with the same id (React key change, real React 19 plain and StrictMode, artifacts/react19.txt R9): the new trigger has ariaDescribedByElements 0 (no description) and hovering it for 800 ms shows nothing. The MutationObserver is only used until the first trigger is found."
    expected: "AC tooltip-int-1: it closes when the pointer leaves the trigger; tooltip-a11y-1: the trigger is described; docs say the tooltip 'finds' the trigger even when it renders later."
    repro: "q8-dynamic.mjs (A); react.mjs R9 (Button key change under a Tooltip for the same id)."
    fix: "Keep the observer on the root (or on the trigger's parent) while attached: if the trigger is no longer connected, hide and detach, and resolve again when an element with that id appears. Also hide on trigger removal."
    ac: [tooltip-int-1, tooltip-a11y-1]
  - id: tooltip-qa-5
    type: bug
    severity: minor
    category: visual
    source: "AC tooltip-a11y-5, SC 2.4.11 Focus Not Obscured (Minimum)"
    where: { story: Placement, mode: light, device: desktop }
    observed: "With the arrow on (the default) the arrow tip reaches 3 px from the trigger, but the focus ring reaches 6 px (outline 3 px, offset 3 px). Measured: trigger top 96, ring 90 to 93, arrow 88 to 93 (top placement); the arrow paints a notch about 6 px wide into the full thickness of the ring on every placement. qa-ring-arrow-top.png (4x). The ring is never fully hidden, so 2.4.11 is not failed, but the AC says the ring stays fully visible and the battery only measures the bubble box."
    expected: "AC tooltip-a11y-5: the ring stays fully visible (bubble 8 px from the trigger, ring reach 6 px). With the 5 px arrow the clear gap is 3 px."
    repro: "Placement story, Tab to 'top'; zoom the ring under the arrow."
    fix: "Either measure the arrow in the offset (bubble at offset + 5, a Figma change: ask Cowork) or accept the notch and reword the AC to the bubble box; add the arrow to the battery's ring check either way."
    ac: [tooltip-a11y-5]
  - id: tooltip-qa-6
    type: bug
    severity: minor
    category: ac
    source: "AC tooltip-int-3"
    where: { story: Overview, mode: light, device: desktop, file: packages/core/src/tooltip/ds-tooltip.ts:439 }
    observed: "A mouse press into a ds-input, ds-textarea, ds-select (and a native input) opens the tooltip at once, with no delay: focus-visible matches after a mouse press on a text control, so onFocusIn accepts it. Real mouse down and up, state at 150 ms: ds-input shown=true, ds-textarea true, ds-select true, native input true; button, link, checkbox, radio, switch shown=false (they open after the normal 500 ms hover). artifacts/q6-behaviour.txt T7."
    expected: "AC tooltip-int-3: a mouse press that focuses the trigger does not open it by focus alone."
    repro: "Overview, click into the Project name input: the tooltip shows immediately."
    fix: "Remember the last input modality (pointerdown before focusin within the same task) and ignore focus that follows a pointer press; or accept it and amend the AC (the tooltip opens anyway after 500 ms of hover)."
    ac: [tooltip-int-3]
  - id: tooltip-qa-7
    type: bug
    severity: minor
    category: ac
    source: "AC tooltip-bld-3, tooltip-bld-5"
    where: { story: Playground, mode: light, device: desktop, file: packages/core/src/tooltip/ds-tooltip.ts:517 }
    observed: "In the script fallback (DsTooltip.anchorPositioning = false) the bubble is only re-placed on scroll and resize. A trigger that moves while the tooltip is open (layout change above it, an accordion, a transition) leaves the bubble where it was: trigger moved from (300,300) to (700,60): bubble centre x 350, trigger centre x 750, arrow off-centre by 400 px, bubble 200 px away. With anchor positioning the bubble follows. artifacts/q8-dynamic.txt C."
    expected: "The bubble sits tooltip/offset from the trigger and the arrow points at it (AC bld-3)."
    repro: "q8-dynamic.mjs C, script mode."
    fix: "While open, watch the trigger and the bubble with a ResizeObserver plus a requestAnimationFrame check of the trigger's rect (or IntersectionObserver), and call place() when it changed."
    ac: [tooltip-bld-3, tooltip-bld-5]
  - id: tooltip-qa-8
    type: bug
    severity: minor
    category: a11y
    source: "SC 4.1.2 Name, Role, Value (the story must not show the pattern the component warns about), K12"
    where: { story: Overview, mode: light, device: desktop, file: packages/core/src/tooltip/tooltip.stories.ts:142 }
    observed: "The Overview story writes <ds-input aria-label='Project name'> (host attribute). The full tree has a second named node: generic 'Project name' as the parent of textbox 'Project name' (ax-tree rule 2 fails: ancestor repeats the name), and ds-input logs its own warning 'aria-label / aria-labelledby on the host also names the host, a second node beside the native input'. The builder's battery does not catch it because it counts focusable nodes only. artifacts/ax-tree-all-stories.txt (overview)."
    expected: "No ancestor repeats the name of a node below it (08 §5, QA agent layer 2); stories use the documented pattern (ds-field, or the ariaLabel property)."
    repro: "Storybook › Atoms/Tooltip › Overview, read the AX tree under the field section."
    fix: "Use the ariaLabel property (`.ariaLabel=${'Project name'}`) or wrap the input in a ds-field with a label; add singleAnnouncementProblems on Overview to the battery."
    ac: [tooltip-a11y-3]
  - id: tooltip-qa-9
    type: improvement
    category: ux
    source: "judgement"
    where: { story: Icon Button, file: packages/core/src/button/ds-button.ts:312 }
    observed: "ds-button's dev warning 'an icon with no label has no accessible name - set aria-label' fires five times on the Tooltip Docs page and in Icon Button / Overview, for the pattern the Tooltip docs recommend (purpose=label names the icon-only button). The check looks at ariaLabel only, not at ariaLabelledByElements (which this commit added to every control)."
    expected: "A documented, correct use should not warn."
    fix: "In DsButton.updated(), also skip the warning when ariaLabelledByElements is set, and re-check after the tooltip has wired (microtask)."
  - id: tooltip-qa-10
    type: improvement
    category: ac
    source: "AC tooltip-a11y-3 (stories: Overview)"
    where: { story: Overview }
    observed: "The AC lists Overview as the story for all eight controls, but Overview shows Button, Link, Checkbox and Input only; Textarea, Select, Radio and Switch have no story (they are covered by the browser battery only). Also the Overview matrix shows every tooltip closed, so the visual matrix says nothing about the bubble; the open captures in artifacts/qa-overview-open-*.png were made by this run."
    expected: "AC tooltip-a11y-3 and the matrix (08 §5) show the thing under test."
    fix: "Add the four controls to Overview, or give them a 'Controls' story; make the Overview open one tooltip (open attribute) so the matrix shows a bubble."
  - id: tooltip-qa-11
    type: improvement
    category: ux
    source: "AC tooltip-int-8, judgement"
    where: { story: Playground }
    observed: "Escape on a tooltip opened with `open` hides it but leaves open=true (property and reflected attribute), so state and screen disagree; in React with open={true} the prop stays true. Reopening needs open false then true (checked, q6 T5d, react19 R13). Also: the stuck hover tooltip of tooltip-qa-4 is only closable this way."
    expected: "The reflected attribute says what is on screen."
    fix: "On Escape set this.open = false (and dispatch nothing else), or document that Escape does not change `open`."
  - id: tooltip-qa-12
    type: improvement
    category: responsive
    source: "SC 1.4.4 Resize Text, judgement"
    where: { story: Overview, device: desktop }
    observed: "tooltip/max-width is a fixed 240 px while the text scales with the root font. At 400 % text size the 240 px bubble holds about four characters per line and becomes 408 px tall, covering its trigger (Overview checkbox, 1200 px wide, bubble box 163,8 to 403,416). Fine at 200 % (q13). Separately a tooltip whose trigger scrolls out of its scroller or of the viewport stays pinned at the viewport edge with the arrow pointing at nothing (qa-scroller-out-script.png; anchor mode places it off screen and then pins it after the next resize), while its focus or hover keeps it open."
    expected: "A tooltip stays tied to its trigger (AC bld-5: the arrow keeps pointing at the trigger)."
    fix: "Make the max width scale (min(240px, 20rem) or em based, token permitting) and hide the tooltip while its trigger is fully out of view (IntersectionObserver)."
  - id: tooltip-qa-13
    type: improvement
    category: responsive
    source: "SC 1.4.10 Reflow, K12"
    where: { story: Playground, device: mobile }
    observed: "Story layouts, not the component: Playground (and Without Arrow, Icon Button) wrap the trigger in padding 56px 96px, which at 320 px leaves 128 px; the ds-button 'Share' is squeezed to a column of single letters (visual-playground-320.png, visual-playground-zoom400.png). Overview has 8 px of horizontal overflow at 320 px with 200 % text (icon row not wrapping)."
    expected: "Stories reflow at 320 px (08 §2, SC 1.4.10)."
    fix: "Use padding-inline: min(96px, 8vw) and flex-wrap on the icon row."
```
