## 2026-12-28 · v0.1.8 · Heard by VoiceOver

<!-- {"id":"card-log-17","date":"2026-12-28","version":"0.1.8","type":"docs","by":"agent","requestedBy":"designer","specVersion":"0.2.0","qa":"pass-with-improvements","breaking":false,"figma":"366:6223","stories":[],"answers":[{"entry":"card-log-16","answer":"Heard by VoiceOver in Safari and Chrome on 2026-12-28."}],"decisions":[],"open":["NVDA not run"]} -->

**What changed.** Nothing in the component. Pass in both browsers: "heading level 3 Kindling Pro", the description, "Upgrade button". Safari also names the article first ("Kindling Pro article"), so the title is heard twice, by design. Only the Playground was heard, not the clickable card.

**Why.** The designer asked for the missing VoiceOver tests.

## 2026-12-24 · v0.1.8 · VoiceOver scenario written

<!-- {"id":"card-log-16","date":"2026-12-24","version":"0.1.8","type":"docs","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"not-run","breaking":false,"figma":"366:6223","stories":[],"answers":[{"entry":"card-log-15","answer":"Added card.sr.json, a VoiceOver scenario written from the roles and names the component exposes, so the next Mac session covers it. Nothing in the component changed."}],"decisions":[],"open":["VoiceOver run on the Mac to calibrate the phrases"]} -->

**What changed.** Added card.sr.json, a VoiceOver scenario written from the roles and names the component exposes, so the next Mac session covers it. Nothing in the component changed.

**Why.** Close the findings that need no design call.

## 2026-12-11 · v0.1.8 · Card: spec re-read from Figma

<!-- {"id": "card-log-15", "date": "2026-12-11", "version": "0.1.8", "type": "docs", "by": "agent", "requestedBy": "designer", "specVersion": "0.2.0", "qa": "not-run", "breaking": false, "figma": "366:6223", "stories": [], "decisions": [], "open": []} -->

**What changed.** `card.spec.json` and `card.ac.md` regenerated from the Figma 08 block (read 2026-12-11; 3154 characters, 62 lines, checked against Figma). The hover line now comes from Figma: both variants take `card/border/hover`, Elevated as a 1px ring on top of `elevation/3`. No component change. Closes the paperwork half of card-qa-28.

**Why.** Cowork, 2026-12-11: the blocks on disk were stale.

**Look at.** `card.spec.json` `behavior[0]`.

**QA.** Not needed (paperwork only).

## 2026-12-11 · v0.1.9 · QA run 6 of card-log-13

<!-- {"id": "card-log-14", "date": "2026-12-11", "version": "0.1.9", "type": "docs", "by": "agent", "requestedBy": "qa", "specVersion": "0.2.0", "qa": "pass-with-improvements", "breaking": false, "figma": "366:6223", "stories": ["Clickable"], "answers": [{"entry": "card-log-13", "answer": "QA run 6 done: verdict pass-with-improvements. The 1px card/border/hover ring on a hovered Elevated clickable card closes card-qa-20: on the real Clickable story the pixel outside the left edge goes from rgb(25, 26, 28) to rgb(164, 166, 170) in dark and from rgb(238, 239, 240) to rgb(80, 84, 89) in light (run 5: a step of 6 of 255 in dark). Nothing shifts (every box, the sibling card and the document size identical at rest and hovered), the media does not cover the ring, no clipping ancestor in the story or the Docs page (a parent with overflow hidden and no padding clips it, as it clips any shadow), Outlined hover unchanged, forced colours step Outlined and Elevated to Highlight at 1 px, reduced motion 0 s, hover:none no change, the AX tree identical hovered and at rest. Battery 44/44, story runtime 239/0, axe 0, 1534/1534 forced, nine visual captures clear. New: card-qa-27 (the ring sits under the shadows, so it is tinted and uneven: dark bottom edge 4.97:1 against 10.23:1 for the token; ring first fixes it) and card-qa-28 (spec behavior[0], the token row, the story comment and the mini-log note lag behind). card-qa-24 and card-qa-26 were already fixed. VoiceOver, Safari, Firefox, the live site did not run."}], "decisions": [{"kind": "tradeoff", "status": "unreviewed", "summary": "card-qa-27 and -28 are improvements: the ring is clearly visible at 4.97:1 or more on every side and the spec lag is paperwork; the ruling said a 1px border and the build draws a ring outside the box, which is the same look without growing the box"}], "open": ["builder (optional): card-qa-27, -28, -25", "designer: a glance at run6/dpr2-dark-elevated-hover.png and dpr2-light-elevated-hover.png; card-qa-14, -15, -16, -10; visual-matrix and screen-reader"]} -->

**What changed.** Nothing in the component: the QA run 6 report (`card.qa.md`), its artefacts (`artifacts/run6*`) and three QA scripts (`qa-scripts/run6-*.mjs`). Verdict **pass-with-improvements**: the Elevated hover ring is clearly visible in dark and light, shifts nothing, and card-qa-20 is closed. Two small improvements (card-qa-27, -28).

**Why.** The Elevated hover ring of card-log-13 needed an independent check.

**Look at.** `artifacts/run6/dpr2-dark-elevated-rest.png` against `dpr2-dark-elevated-hover.png`, `focus-and-hover-dark-elevated.png`, `forced-dark-elevated-hover.png`, and card-qa-27 in `card.qa.md`.

**QA.** pass-with-improvements. VoiceOver not run, live site not run, no live Figma read.

## 2026-12-11 · v0.1.8 · Card: an Elevated card gains a 1px card/border/hover ring on hover

<!-- {"id": "card-log-13", "date": "2026-12-11", "version": "0.1.8", "type": "fix", "by": "agent", "requestedBy": "designer", "specVersion": "0.2.0", "qa": "not-run", "breaking": false, "figma": "366:6223", "stories": ["Clickable"], "decisions": [{"kind": "rule", "status": "unreviewed", "summary": "Elevated hover = elevation/3 plus a 1px card/border/hover ring (both modes), so it reads in dark. The ring is a spread shadow, not a border: the box does not grow and nothing shifts. No mode-specific token"}], "open": ["QA pending", "the Card block on disk (kindling-wip/blocks/card.yaml) still has the old hover line until Cowork syncs it", "in forced colours the ring (a shadow) is dropped, but the Highlight edge still shows on hover (card QA run 6)"]} -->

**What changed.** Hovering a clickable Elevated card adds a 1px `card/border/hover` ring on top of `elevation/3`. Closes card-qa-20.

**Why.** Cowork ruling of 2026-12-11.

**Look at.** The Clickable story, Elevated card, hovered, in dark.

**QA.** Not run yet.

## 2026-12-02 · v0.1.7 · Card: the two Clickable cards have different link names

<!-- {"id": "card-log-12", "date": "2026-12-02", "version": "0.1.7", "type": "fix", "by": "agent", "requestedBy": "qa", "specVersion": "0.2.0", "qa": "not-run", "breaking": false, "figma": "366:6223", "stories": [], "decisions": [], "open": ["QA pending"]} -->

**What changed.** The Elevated card in the Clickable story is called Kindling Team, so the two links are not announced alike (card-qa-26). Not done: card-qa-25 (a hidden link still starts the hover) and card-qa-20 (dark Elevated hover: a designer's judgement).

**Why.** Card QA run 5.

**Look at.** The stories named in the entry.

**QA.** Not run yet.

## 2026-12-02 · v0.1.6 · QA run 5 of card-log-10

<!-- {"id": "card-log-11", "date": "2026-12-02", "version": "0.1.6", "type": "docs", "by": "agent", "requestedBy": "qa", "specVersion": "0.2.0", "qa": "pass-with-improvements", "breaking": false, "figma": "366:6223", "stories": ["Clickable"], "answers": [{"entry": "card-log-10", "answer": "QA run 5 done: verdict pass-with-improvements. card-qa-21, -22 and -23 (a and b) are fixed and checked in real Chromium: nested cards in all three combinations (only the card under the pointer reacts; a plain card inside a clickable one no longer shows the outer hover and a press there does nothing), an anchor without href does not react, a link added or removed under a resting pointer is picked up, an inner card removed, hidden or moved under a resting pointer lets the outer hover come back. The earlier probes H1 to H10 hold or improved. No leak: 100 cards add 100 observers and 5 listeners each, 2000 DOM moves add nothing, removal returns to baseline. A real hover:none device: a mouse event sets the class but the CSS is gated, a tap sets nothing; touch then mouse, pen, forced colours on the real Clickable story all as intended. Clickable shows both variants, hovered in light and dark. card-qa-20 (dark Elevated hover, step 6 of 255) is still open as asked, and card-qa-24 unchanged. New: card-qa-25 (a hidden a[href] in the title still counts), card-qa-26 (the two Clickable cards have the same link name). Battery 44/44, story runtime 239/0, axe 0 on 9 stories in both modes, 1530/1530 forced. VoiceOver, Safari, Firefox, the live site did not run."}], "decisions": [{"kind": "tradeoff", "status": "unreviewed", "summary": "card-qa-25 and -26 are improvements: a hidden link on purpose and a demo with two identically named links; card-qa-20 stays open as a designer judgement"}], "open": ["designer: card-qa-20 (dark Elevated hover), card-qa-14, -15, -16, -10; visual-matrix and screen-reader", "builder (optional): card-qa-24, -25, -26"]} -->

**What changed.** Nothing in the component: the QA run 5 report (`card.qa.md`), its artefacts (`artifacts/run5*`) and four QA scripts (`qa-scripts/run5-*.mjs`).

**Why.** The new hover logic (syncHover) and the Clickable story change of card-log-10 need a QA run.

**Look at.** `artifacts/run5/clickable-dark-hover-second.png` against `clickable-dark-rest.png` (card-qa-20, for the designer) and `hover-nested-light.png`.

**QA.** pass-with-improvements: no bug; card-qa-21, -22, -23 resolved; card-qa-20 and -24 open; two new improvements.

## 2026-12-02 · v0.1.5 · Card: the hover answers only to a real link, and only to the card under the pointer

<!-- {"id": "card-log-10", "date": "2026-12-02", "version": "0.1.5", "type": "fix", "by": "agent", "requestedBy": "designer", "specVersion": "0.2.0", "qa": "not-run", "breaking": false, "figma": "366:6223", "stories": ["Clickable"], "decisions": [{"kind": "rule", "status": "accepted", "summary": "Fix the cheap card-qa findings; leave card-qa-20 to a design glance (Cowork, 2026-12-02)"}], "open": ["QA pending"]} -->

**What changed.** An anchor with no href is not a link, so it no longer starts the hover (card-qa-23); a link added or removed under a resting pointer is picked up (the observer watches href); over a card inside it the outer card does not react (card-qa-21); the Clickable story shows Outlined and Elevated side by side (card-qa-22). Three unit tests.

**Why.** Cowork, 2026-12-02: fix the cheap ones. card-qa-20 (the dark Elevated hover is faint) is a judgement for the designer and is not changed.

**Look at.** The Clickable story, hovered in light and dark.

**QA.** Not run yet.

## 2026-11-26 · v0.1.4 · Card: QA run 4 fix (forced-colours hover only where there is hover)

<!-- {"id": "card-log-9", "date": "2026-11-26", "version": "0.1.4", "type": "fix", "by": "agent", "requestedBy": "qa", "specVersion": "0.2.0", "qa": "not-run", "breaking": false, "figma": "366:6223", "stories": ["Clickable"], "decisions": [], "open": ["QA pending"]} -->

**What changed.** The forced-colours hover edge is inside @media (hover: hover) like the normal hover (card-qa-24).

**Why.** Fixes the findings of the last QA run.

**Look at.** The stories named in the entry.

**QA.** Not run yet.

## 2026-11-26 · v0.1.3 · Fourth component-qa run of Card: verdict pass-with-improvements

<!-- {"id": "card-log-8", "date": "2026-11-26", "version": "0.1.3", "type": "docs", "by": "agent", "requestedBy": "qa", "specVersion": "0.2.0", "qa": "pass-with-improvements", "breaking": false, "figma": "366:6223", "stories": ["Clickable"], "answers": [{"entry": "card-log-7", "answer": "Fourth component-qa run of Card: verdict pass-with-improvements. card-qa-18 (Code Connect recording) is fixed: recordedAt 2026-11-26, @ds/figma 88/88, core 1232/1232. card-qa-17 is fixed in real Chromium: a card moved in the DOM while hovered no longer keeps the hover (card, list item, detached and reattached, hidden), and the hover returns when the pointer is over it. card-qa-19 is fixed: in forced colours, light and dark, both variants step from CanvasText to Highlight under the pointer, 1 px, no shift, no reaction without a link, ring and hover readable together. Battery 44/44, story runtime 232 clean, axe 0 on 9 stories in both modes, nine visual captures clear. New: card-qa-24 (the forced-colours hover rule is outside @media (hover: hover), so a pen on a hover:none device can set it)."}], "decisions": [{"kind": "tradeoff", "status": "unreviewed", "summary": "card-qa-24 is an improvement, not a bug: the case needs a pen or mouse on a device that cannot hover, in forced colours, and ends on the next pointerleave"}], "open": ["designer: card-qa-20 (dark Elevated hover), card-qa-21 (nested clickable cards), card-qa-22 (no story shows the Elevated hover), card-qa-23 (a without href, a link added later)", "VoiceOver not run (no card.sr.json), live site not run (commit not pushed), real Windows High Contrast and a live Figma comparison not done, the visual matrix is the designer to accept"]} -->

**What changed.** Nothing in the component: independent QA of card-log-7 (trigger change). The three findings of run 3 are fixed and checked in a real browser: the Code Connect recording (card-qa-18, major, figma tests 88/88), the stuck hover after a DOM move (card-qa-17) and the forced-colours hover, now Highlight (card-qa-19). One new improvement (card-qa-24).

**Why.** Narrow re-verification after the fixes of commit e6b11cf.

**Look at.** `card.qa.md` (Run 4), `artifacts/run4/story-clickable-dark-forced-hover.png`, `artifacts/run4/forced-light-focus-and-hover.png`, `artifacts/run4-probe.txt`.

**QA.** pass-with-improvements. VoiceOver not run, live site not run, no live Figma comparison.

## 2026-11-26 · v0.1.3 · Card: QA run 3 fixes (stuck hover, forced colours)

<!-- {"id": "card-log-7", "date": "2026-11-26", "version": "0.1.3", "type": "fix", "by": "agent", "requestedBy": "qa", "specVersion": "0.2.0", "qa": "not-run", "breaking": false, "figma": "366:6223", "stories": ["Clickable"], "decisions": [{"kind": "rule", "status": "unreviewed", "summary": "Hover is a class set from pointerenter and pointerleave, mouse and pen only"}], "open": ["QA pending"]} -->

**What changed.** A card taken out of the page while hovered drops the hover (card-qa-17). In forced colours the hover edge is Highlight (card-qa-19). Hover is set from the pointer events, because :host(:has(a:hover)) does not match in Chromium.

**Why.** Fixes the findings of the last QA run.

**Look at.** The stories named in the entry.

**QA.** Not run yet.

## 2026-11-26 · v0.1.2 · Third component-qa run of Card: verdict fail

<!-- {"id":"card-log-6","date":"2026-11-26","version":"0.1.2","type":"docs","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"fail","breaking":false,"figma":"366:6223","stories":["Clickable","Overview"],"answers":[{"entry":"card-log-5","answer":"Third component-qa run of Card: verdict fail, for one reason outside the hover. The hover works as ruled in a real browser: the Outlined border steps to card/border/hover and the Elevated shadow to elevation/3, only under (hover: hover), mouse and pen but not touch, no pressed state, no reaction without a link in the card own title, no layout shift, 120 ms and 0 ms under reduced motion, in light, dark, list items and React 19; battery 44/44, story runtime 232 clean, axe 0, core tests 1231/1231, nine visual captures clear, AX tree identical hovered and at rest. Major: the @ds/figma Code Connect recording (2026-11-09) is older than the Card spec readAt (2026-11-26T17:27:48Z), 2 of 88 figma tests fail, six components affected (card-qa-18). Minor bug: a hover stays on after the card is moved in the DOM (card-qa-17). Improvements: no hover in forced colours (card-qa-19), the dark Elevated hover is faint (card-qa-20), outer cards hover while the pointer is on a nested card (card-qa-21), no story shows the Elevated hover (card-qa-22), an anchor without href or a link added later is not tracked (card-qa-23)."}],"decisions":[{"kind":"rule","status":"unreviewed","summary":"card-qa-18 is a major drift finding because it turns the figma test suite red, although it is repo-wide and not Card behaviour"},{"kind":"tradeoff","status":"unreviewed","summary":"card-qa-19 to -23 are improvements: the ruling asked for tokens under (hover: hover) and the build does that; forced colours, dark Elevated and nested cards are judgement calls"}],"open":["card-qa-18: re-record figma/code-connect/figma-properties.json (Avatar, Card, Dialog, Link, Tabs, Toast) and update recordedAt","card-qa-17: clear linkHover on disconnect","designer: card-qa-20 (dark Elevated hover), card-qa-19 (forced colours), card-qa-21 (nested clickable cards)","VoiceOver not run (no card.sr.json), live site not run (commit not pushed), the visual matrix is the designer to accept"]} -->

**What changed.** Nothing in the component: independent QA of card-log-5 (trigger change), verdict **fail**. The hover on a clickable card works as ruled and passes the real-browser checks in both modes, list items, React 19 and reduced motion. The fail is one major drift finding: the Code Connect recording is older than the re-read specs (card-qa-18), which turns the figma tests red for six components. One minor bug (a stuck hover after a DOM move, card-qa-17) and five improvements (card-qa-19 to -23).

**Why.** Independent check of the Cowork rulings of 2026-11-10 for Card.

**Look at.** `card.qa.md` (Run 3), `artifacts/run3/hover-elevated-dark-rest.png` against `hover-elevated-dark-hover.png`, `artifacts/run3/hover-nested-light.png`, `artifacts/run3/forced-dark-elevated-hover.png`.

**QA.** fail. VoiceOver not run, live site not run, no live Figma comparison.

## 2026-11-26 · v0.1.2 · Card: Cowork rulings of 2026-11-10 (hover on a clickable card)

<!-- {"id": "card-log-5", "date": "2026-11-26", "version": "0.1.2", "type": "feature", "by": "agent", "requestedBy": "designer", "specVersion": "0.2.0", "qa": "not-run", "breaking": false, "figma": "366:6223", "stories": ["Clickable", "Overview"], "decisions": [{"kind": "rule", "status": "accepted", "summary": "Hover on a clickable card (Outlined border, Elevated elevation/3), no pressed state (Cowork, 2026-11-10)"}, {"kind": "rule", "status": "accepted", "summary": "card/border/hover token from the sync of 2026-11-10 (Cowork, 2026-11-10)"}], "open": ["QA pending"]} -->

**What changed.** A clickable card (a stretched title link) now answers the pointer, only where there is hover: the Outlined border steps to card/border/hover (color/border/strong) and the Elevated shadow to elevation/3. There is no pressed state. qa-6 kept, qa-8 accepted. Needs-human-review items are closed.

**Why.** Cowork's rulings of 2026-11-10 (Batches B, C and D).

**Look at.** The stories named in the entry.

**QA.** Not run yet.

## 2026-11-09 · v0.1.1 · First recheck of Card after QA run 1: verdict pass-with-improvements

<!-- {"id":"card-log-4","date":"2026-11-09","version":"0.1.1","type":"docs","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"pass-with-improvements","breaking":false,"figma":"366:6223","stories":["Clickable","Long Content","In A List","Overview"],"answers":[{"entry":"card-log-3","answer":"Second component-qa run of Card: verdict pass-with-improvements. Both majors are fixed and checked in a real browser: a press in the empty part of the footer row, beside a button or in the gap between two, follows the stretched link while the buttons keep their own click (card-qa-1); an unbroken string in the body wraps in a 280 px block, an inline-block, a column flex and in flex and grid rows of 600 px, and the page does not scroll sideways at 320 px (card-qa-2). Also resolved: an inner card rings alone (card-qa-3), clearing or filling the text of the title or the description updates the rows, also with React 19 (card-qa-4), the scoped recipe lets only the title link take the card (card-qa-5), a bare picture is the page's to size (card-qa-7), one ring and no link outline (card-qa-9), a card anywhere inside an li has no role (card-qa-11), the ring tokens are in the spec (card-qa-12). Battery 41/41, story runtime 205 entries clean, axe 0 on 9 stories in light and dark, core tests 1127/1127, Code Connect 76/76, nine visual captures clear. New: card-qa-15 (the Long Content story has no body case and the docs' position: relative sentence leaves out the description) and card-qa-16 (an emptied body element keeps its row: 73 px against 89 px)."}],"decisions":[{"kind":"rule","status":"unreviewed","summary":"card-qa-15 and card-qa-16 are improvements, not bugs: the body case is covered by the battery and the unit test, and an empty body element may be a sized placeholder, so keeping its row is defensible"},{"kind":"tradeoff","status":"unreviewed","summary":"card-qa-11 stays a plain closest(\"li\") rule: a card in a section inside a list item has no role either, which is the unusual case and the simpler rule; not raised as a finding"}],"open":["card-qa-6 (1 px shift between outlined and elevated; Figma draws it the same way), card-qa-8 (the card boundary is 1.1 to 1.7:1) and card-qa-13 (no hover state for a clickable card) are design calls; card-qa-14 is story art","card-qa-15 and card-qa-16 are minor improvements for the builder","VoiceOver (Safari and Chrome) not run, no card.sr.json yet, so card-qa-10 (the title said by the article, the heading and the link) is not listened to; live site not run (commit not pushed); the visual matrix is the designer's to accept"]} -->

**What changed.** Nothing in the component: independent QA of card-log-3 (trigger change), verdict **pass-with-improvements**. Both majors of run 1 (the dead zone in the footer row, the unwrapped body) and the five minor bugs are resolved and checked in a real browser; two new improvements (card-qa-15, card-qa-16); card-qa-6, -8 and -13 stay with the designer.

**Why.** The fixes in card-log-3 needed an independent check.

**Look at.** `card.qa.md` (Run 2, "Every finding of run 1, re-checked"), `artifacts/run2/qa-focus-light-outlined.png` and `qa-nested-focus.png` for the ring, `artifacts/run2/qa-long-body-280.png` for the wrapped body, and the visual matrix.

**QA.** pass-with-improvements. VoiceOver not run, live site not run, no Figma comparison beyond the block copy.

## 2026-11-09 · v0.1.1 · Card: QA run 1 fixes

<!-- {"id":"card-log-3","date":"2026-11-09","version":"0.1.1","type":"fix","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"fail","breaking":false,"figma":"366:6223","stories":["Clickable","Long Content"],"decisions":[{"kind":"rule","status":"unreviewed","summary":"card-qa-1: the footer row no longer blocks the stretched link: only its controls sit above it (pointer-events none on the row, auto and z-index 1 on the slotted controls)"},{"kind":"rule","status":"unreviewed","summary":"card-qa-2: the body wraps an unbroken string and the card may shrink in a grid or flex cell (min-inline-size 0)"},{"kind":"rule","status":"unreviewed","summary":"card-qa-3, -4, -11: an inner card's title link rings the inner card only; clearing or filling the text of a slotted element updates the rows (a MutationObserver, since slotchange does not fire); a card anywhere inside a list item has no role. card-qa-5, -9: the documented CSS is scoped to the title and removes the link's own outline, spec lists the ring tokens (card-qa-12); card-qa-7: the AC now says a bare picture is the page's to size"}],"open":["card-qa-6 (elevated has no border, so its content is 1 px further out than outlined's: the Figma set draws it the same way), card-qa-8 and -13 (the card's boundary contrast and a hover state for a clickable card) are design questions for the designer","QA run 2 pending"]} -->

**What changed.** The two majors and the cheap minors of QA run 1: a footer that blocked the stretched link, a body that did not wrap, nested cards, text changes, the documented CSS, the ring tokens in the spec.

**Why.** card-qa-1 and -2 (major), -3, -4, -5, -7, -9, -11, -12.

**Look at.** The Clickable story (press beside the footer button).

**QA.** Run 2 next.

## 2026-11-09 · v0.1.0 · First component-qa run of Card: verdict fail

<!-- {"id": "card-log-2", "date": "2026-11-09", "version": "0.1.0", "type": "docs", "by": "agent", "requestedBy": "qa", "specVersion": "0.2.0", "qa": "fail", "breaking": false, "figma": "366:6223", "stories": ["Playground", "Clickable", "In A List", "Long Content", "Overview"], "answers": [{"entry": "card-log-1", "answer": "First component-qa run of Card: verdict fail. Two major bugs (card-qa-1 the empty part of the footer row is inert on a clickable card; card-qa-2 an unbroken string in the body is clipped or blows out a flex/grid track), five minor bugs (card-qa-3 to -7) and seven improvements (card-qa-8 to -14). Battery 39/39, story runtime 197 clean, axe 0 on 9 stories in both modes, core tests 1085/1085, Code Connect 71/71, nine visual captures clear, real React 19 clean."}], "decisions": [{"kind": "rule", "status": "unreviewed", "summary": "card-qa-1 and card-qa-2 are rated major (an AC is violated, there is a workaround in page CSS): the footer row is raised as a whole instead of its buttons, and the body has no overflow-wrap while the title and description do"}, {"kind": "tradeoff", "status": "unreviewed", "summary": "card-qa-8 (the card boundary is 1.1 to 1.7:1 in every variant and mode) is an improvement, not a bug: a card is not a control and its content identifies it, but a stretched-link card's whole surface is the target; the designer decides whether a clickable card needs a stronger border"}, {"kind": "rule", "status": "unreviewed", "summary": "card-qa-10 (article, heading and link all carry the title) is not a bug: card-a11y-1 asks for the article to be named by the title; the listen is left to the VoiceOver pass"}], "open": ["card-qa-1 and card-qa-2 (major) block done; card-qa-3 to -7 are minor bugs", "VoiceOver (Safari and Chrome) not run, no card.sr.json yet; live site not run (commit not pushed)", "the visual matrix is the designer's to accept; card-qa-6, -8 and -13 and the spec's needsHumanReview (documented CSS vs an href prop) are design calls"]} -->

**What changed.** Nothing in the component: this is the QA record of the first build (card-log-1). Verdict fail. The empty part of the footer row does not follow the stretched link (card-qa-1), and an unbroken string in the body is clipped in a block container or blows a flex/grid track out (card-qa-2); both are major. Minor: nested cards ring twice, an emptied title or description keeps its row, the documented `ds-card a::after` lets a link in the description take over the card, outlined and elevated shift content by 1 px, a bare `picture > img` is not covered. Unit tests 1085/1085 (Card 22), Code Connect 71/71, battery 39/39, story runtime 197 entries clean, axe 0 on 9 stories in light and dark, the nine visual captures clear, real React 19 clean.

**Why.** Independent QA of the first build (trigger build).

**Look at.** `card.qa.md`, card-qa-1 and card-qa-2; `artifacts/qa-long-body-280.png`, `qa-focus-dark-outlined.png`, `qa-nested-focus.png`, `run1-edge.txt`.

**QA.** fail. VoiceOver not run, live site not run, no Figma comparison beyond the block copy.

## 2026-11-09 · v0.1.0 · Card: outlined and elevated, media, title, description, body, footer

<!-- {"id":"card-log-1","date":"2026-11-09","version":"0.1.0","type":"feature","by":"agent","requestedBy":"designer","specVersion":"0.2.0","qa":"not-run","breaking":false,"figma":"366:6223","stories":["Playground","Outlined","Elevated","Without Media","One Action","Clickable","In A List","Long Content","Overview"],"decisions":[{"kind":"rule","status":"unreviewed","summary":"The card is a plain surface: it renders no link or button and takes no focus. A clickable card is one link in the title stretched over the card; a shadow component cannot style an anchor inside a slotted heading, so the two lines of CSS (::after inset 0 against the card, which is position: relative) are documented for the page, and the footer sits above the link (position: relative, z-index 1). The card draws the F13a double ring around itself while a title link has keyboard focus"},{"kind":"rule","status":"unreviewed","summary":"Role: article named by the title (aria-labelledby set on the host unless the page gave aria-label or aria-labelledby); inside a li or role=listitem the role is none and no name is set. The slotted heading takes the card's title style whatever its level"},{"kind":"rule","status":"unreviewed","summary":"Elevated has the elevation/2 shadow and no border (and a 1 px system border in forced colours, as outlined does); the content padding is spacing/inset/md on every side while the media runs edge to edge; rows with nothing in them take no room"}],"open":["the Figma block says an `a` on the title with ::after; whether the card should render the link itself from an `href` prop is a design question (needsHumanReview)","a picture needs its own img sized by the page"]} -->

**What changed.** The Card component from the Figma set 366:6223 (block 0.2.0): `ds-card` with the `variant` prop and the `media`, `title`, `description`, default and `footer` slots, the React `Card`, stories, docs, 16 criteria, a Code Connect template and a browser battery.

**Why.** Batch C, first component.

**Look at.** The Clickable story (press anywhere, then Tab to see the ring), and the Overview in both themes.

**QA.** Not run yet.
