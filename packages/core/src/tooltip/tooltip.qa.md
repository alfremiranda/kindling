---
component: tooltip
specVersion: 0.3.0
run: "2026-11-27T01:00:21Z"
trigger: change
verdict: pass-with-improvements
automated:
  tests: 1320/1320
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
  - packages/core/src/tooltip/artifacts/run2/visual-overview-light-desktop.png
  - packages/core/src/tooltip/artifacts/run2/visual-overview-light-tablet.png
  - packages/core/src/tooltip/artifacts/run2/visual-overview-light-mobile.png
  - packages/core/src/tooltip/artifacts/run2/visual-overview-dark-desktop.png
  - packages/core/src/tooltip/artifacts/run2/visual-overview-dark-tablet.png
  - packages/core/src/tooltip/artifacts/run2/visual-overview-dark-mobile.png
  - packages/core/src/tooltip/artifacts/run2/qa-overview-open-light-desktop.png
  - packages/core/src/tooltip/artifacts/run2/qa-overview-open-light-mobile.png
  - packages/core/src/tooltip/artifacts/run2/qa-overview-open-dark-desktop.png
  - packages/core/src/tooltip/artifacts/run2/qa-overview-open-dark-tablet.png
  - packages/core/src/tooltip/artifacts/run2/qa-overview-open-dark-mobile.png
  - packages/core/src/tooltip/artifacts/run2/visual-playground-zoom200.png
  - packages/core/src/tooltip/artifacts/run2/visual-playground-zoom400.png
  - packages/core/src/tooltip/artifacts/run2/visual-playground-320.png
  - packages/core/src/tooltip/artifacts/run2/visual-overview-reduced-motion.png
  - packages/core/src/tooltip/artifacts/run2/qa-overview-390-You_can_rena.png
  - packages/core/src/tooltip/artifacts/run2/qa-overview-390-Copy_link.png
  - packages/core/src/tooltip/artifacts/run2/qa-overview-390-Markdown_wor.png
  - packages/core/src/tooltip/artifacts/run2/qa-overview-390-Business_add.png
  - packages/core/src/tooltip/artifacts/run2/qa-overview-320-You_can_rena.png
  - packages/core/src/tooltip/artifacts/run2/qa-overview-320-Markdown_wor.png
  - packages/core/src/tooltip/artifacts/run2/qa-overview-320-Business_add.png
  - packages/core/src/tooltip/artifacts/run2/qa-near-the-edge-320-Left_no_roo.png
  - packages/core/src/tooltip/artifacts/run2/qa-near-the-edge-320-Right_no_ro.png
  - packages/core/src/tooltip/artifacts/run2/qa-near-the-edge-390-Left_no_roo.png
  - packages/core/src/tooltip/artifacts/run2/qa-near-the-edge-390-Right_no_ro.png
  - packages/core/src/tooltip/artifacts/run2/qa-moved-trigger-anchor.png
  - packages/core/src/tooltip/artifacts/run2/qa-moved-trigger-script.png
  - packages/core/src/tooltip/artifacts/run2/qa-scroller-clipped-trigger-script-bubble-floats.png
  - packages/core/src/tooltip/artifacts/run2/qa-scroller-clipped-trigger-anchor-bubble-hidden.png
  - packages/core/src/tooltip/artifacts/run2/qa-forced-colors-light-0.png
  - packages/core/src/tooltip/artifacts/run2/qa-forced-colors-dark-3.png
  - packages/core/src/tooltip/artifacts/run2/tooltip-battery.txt
  - packages/core/src/tooltip/artifacts/run2/story-runtime.txt
  - packages/core/src/tooltip/artifacts/run2/static-forced.txt
  - packages/core/src/tooltip/artifacts/run2/ax-tree-all-stories.txt
  - packages/core/src/tooltip/artifacts/run2/q10-mixin-compare.txt
  - packages/core/src/tooltip/artifacts/run2/q17-field2.txt
  - packages/core/src/tooltip/artifacts/run2/q18-order2.txt
  - packages/core/src/tooltip/artifacts/run2/q16-order.txt
  - packages/core/src/tooltip/artifacts/run2/q2-placement.txt
  - packages/core/src/tooltip/artifacts/run2/q20-grid2.txt
  - packages/core/src/tooltip/artifacts/run2/q3-stories-geo.txt
  - packages/core/src/tooltip/artifacts/run2/q22-shots.txt
  - packages/core/src/tooltip/artifacts/run2/q19-lifecycle.txt
  - packages/core/src/tooltip/artifacts/run2/q8-dynamic.txt
  - packages/core/src/tooltip/artifacts/run2/q6-behaviour.txt
  - packages/core/src/tooltip/artifacts/run2/q21-regress-view.txt
  - packages/core/src/tooltip/artifacts/run2/q21-regress-press.txt
  - packages/core/src/tooltip/artifacts/run2/q21-regress-shadow.txt
  - packages/core/src/tooltip/artifacts/run2/q21-regress-list-6112.txt
  - packages/core/src/tooltip/artifacts/run2/q21-regress-list-6114.txt
  - packages/core/src/tooltip/artifacts/run2/q25-observer-6112.txt
  - packages/core/src/tooltip/artifacts/run2/q25-observer-6114.txt
  - packages/core/src/tooltip/artifacts/run2/q26-gc-6112.txt
  - packages/core/src/tooltip/artifacts/run2/q26-gc-6114.txt
  - packages/core/src/tooltip/artifacts/run2/q27-scroller.txt
  - packages/core/src/tooltip/artifacts/run2/q28-undefined.txt
  - packages/core/src/tooltip/artifacts/run2/q23-fallback.txt
  - packages/core/src/tooltip/artifacts/run2/q24-form-submit.txt
  - packages/core/src/tooltip/artifacts/run2/q13-textzoom.txt
  - packages/core/src/tooltip/artifacts/run2/q14-sx.txt
  - packages/core/src/tooltip/artifacts/run2/q11-forced-docs.txt
  - packages/core/src/tooltip/artifacts/run2/react19.txt
  - packages/core/src/tooltip/artifacts/run2/q9-trees.txt
  - packages/core/src/tooltip/artifacts/qa-scripts/README.txt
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
---

# Tooltip QA report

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
