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
