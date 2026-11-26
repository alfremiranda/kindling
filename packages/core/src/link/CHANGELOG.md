## 2026-11-26 · v0.1.3 · Link: Cowork rulings of 2026-11-10 (darker colour, external-label, visited)

<!-- {"id": "link-log-6", "date": "2026-11-26", "version": "0.1.3", "type": "fix", "by": "agent", "requestedBy": "designer", "specVersion": "0.2.0", "qa": "not-run", "breaking": false, "figma": "403:8598", "stories": ["Playground", "External", "Inline"], "decisions": [{"kind": "rule", "status": "accepted", "summary": "Link colour one step darker (token sync of 2026-11-10) (Cowork, 2026-11-10)"}, {"kind": "rule", "status": "accepted", "summary": "Visited: one colour, no token (Cowork, 2026-11-10)"}, {"kind": "rule", "status": "accepted", "summary": "external-label and underline rules accepted (Cowork, 2026-11-10)"}], "open": ["QA pending"]} -->

**What changed.** The link colour follows the token sync: link/foreground/default is color/action/primary/hover and link/foreground/hover is color/action/primary/active (5.45:1 or more on every surface). external-label defaults to "opens in a new tab" and the hidden text is drawn in brackets. Visited keeps the one link colour with no token; the inline and standalone underline rules are accepted. Two needsHumanReview items are closed.

**Why.** Cowork's rulings of 2026-11-10 (Batches B, C and D).

**Look at.** The stories named in the entry.

**QA.** Not run yet.

## 2026-11-09 · v0.1.2 · Link: QA run 2 fixes

<!-- {"id":"link-log-5","date":"2026-11-09","version":"0.1.2","type":"fix","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"fail","breaking":false,"figma":"403:8598","stories":["Playground","Inline","Standalone"],"decisions":[{"kind":"rule","status":"unreviewed","summary":"link-qa-4: the word joiner span is white-space: nowrap, so the external icon cannot wrap onto a line of its own; link-qa-5: no-href text is not link-coloured in forced colours either; link-qa-13: overflow-wrap is break-word, not anywhere, with max-inline-size 100% and a shrinkable label, so a link in a table cell or a flex row keeps its whole word as plain text does (an unbroken string in a flex item overflows until the page sets min-width: 0, as plain text does)"}],"open":["link-qa-2 (the token), -6, -8 and -9 to -12 stay open or asked of Cowork"]} -->

**What changed.** The icon orphan, the forced-colours no-href text and the narrow-column regression of the first fix.

**Why.** link-qa-4, -5, -13.

**Look at.** The stories in the report.

**QA.** Not re-run for these small fixes.

## 2026-11-09 · v0.1.1 · QA run 2 of the run 1 fixes

<!-- {"id":"link-log-4","date":"2026-11-09","version":"0.1.1","type":"docs","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"fail","breaking":false,"figma":"403:8598","stories":["Playground","Inline","Standalone","External","With Icon","Overview"],"answers":[{"entry":"link-log-3","answer":"QA run 2 done: verdict fail, because link-qa-2 (the link colour under 4.5:1 on tinted surfaces, a Figma token ruling asked of Cowork) is still open and is the only major left. Verified resolved: link-qa-1 (an unbroken string breaks at 320 px in 13 shapes, both widths, root font 200 %), -3 (the slot in one span keeps the spaces, width equal to plain text), -7 (no hover look after a tap, hover with a mouse still works). Partly resolved: link-qa-5 (no-href is plain text in light and dark; in forced colours it is still LinkText, because the forced-colors block still lists .text). Not fixed: link-qa-4 (the word joiner U+2060 is in the template and the accessible name is clean, but Chromium still breaks between it and the icon: 20 orphan widths from 238 px; white-space: nowrap on the joiner span holds it). New: link-qa-13 (minor): overflow-wrap: anywhere lowers the min-content width, so a short link in an auto-layout table or a shrinking flex row is squeezed to 17 to 38 px and broken mid-word; break-word with max-width: 100% is the candidate, at the cost of overflow for an unbroken string in a flex or grid cell. Battery 26/26, story runtime 232/0, axe 0, tests 1226/1226. VoiceOver, Safari, Firefox and the live site did not run."}],"decisions":[{"kind":"rule","status":"unreviewed","summary":"link-qa-13 is rated minor by Q7 (no AC or SC violated, a page can work around it with min-width or nowrap on the cell) though it is a regression of the link-qa-1 fix; link-qa-4 stays open because the unit test only checks that the joiner exists, not that the icon stays with the word"}],"open":["designer: link-qa-2 (link colour on tinted surfaces), link-qa-13 (anywhere or break-word), link-qa-8 (visited), link-qa-6 (the ring offset)","builder: link-qa-4 (nowrap on the joiner span), link-qa-5 forced-colours part (take .text out of the forced-colors block), a battery sweep for the icon orphan and a table and flex case, then QA run 3"]} -->

**What changed.** Nothing in the component: the QA run 2 report (`link.qa.md`), its artefacts (`artifacts/run2/`) and QA scripts (`qa-scripts/l9.mjs` to `l12.mjs`).

**Why.** The fixes of link-log-3 get a QA run before they count as done.

**Look at.** `artifacts/run2/qa-table-link-inline.png` (the new squeeze, link-qa-13) and `artifacts/run2/qa-icon-orphan-238.png` (the icon still alone, link-qa-4).

**QA.** fail: 1 major (link-qa-2, open on purpose), 3 minor bugs open or partly open (link-qa-4, -5, -13), 3 run 1 findings resolved (link-qa-1, -3, -7).

## 2026-11-09 · v0.1.1 · Link: QA run 1 fixes

<!-- {"id":"link-log-3","date":"2026-11-09","version":"0.1.1","type":"fix","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"fail","breaking":false,"figma":"403:8598","stories":["Playground","Inline","Standalone"],"decisions":[{"kind":"rule","status":"unreviewed","summary":"link-qa-1: the text and the no-href text break an unbroken string (overflow-wrap: anywhere); link-qa-3: the slot sits in one span so mixed content keeps its spaces in the inline-flex anchor; link-qa-4: a hidden word joiner keeps the external icon with the last word; link-qa-5: a link with no href is plain text in the surrounding colour; link-qa-7: hover styles only where there is hover (a tap leaves no hover look)"}],"open":["link-qa-2 (the link colour is 3.9 to 4.4:1 on tinted surfaces such as subtle, muted and the status surfaces: a Figma token call), -6, -8 (visited: needsHumanReview), -9, -10, -11, -12 are open or asked of Cowork"]} -->

**What changed.** The major that needs no design ruling (an unbroken string overflowing at 320 px) and the cheap minors of QA run 1.

**Why.** link-qa-1, -3, -4, -5, -7.

**Look at.** An unbroken URL in a link at 320 px, and a link after a tap on a phone.

**QA.** Run 2 next.

## 2026-11-09 · v0.1.0 · QA run 1 of the first build

<!-- {"id":"link-log-2","date":"2026-11-09","version":"0.1.0","type":"docs","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"fail","breaking":false,"figma":"403:8598","stories":["Playground","Inline","Standalone","External","With Icon","Overview"],"answers":[{"entry":"link-log-1","answer":"QA run 1 done: verdict fail, for two major bugs. The native-anchor behaviour holds in real Chromium (Tab and Shift+Tab, Enter and not Space, delegated focus, modifier and middle clicks, href changed, removed and added, the external name, download, the icon slot, wrapping, forced colours, reduced motion, React 19 with StrictMode); axe 0 on every story in both modes, the visual matrix is clear. The majors: an unbroken string as the text overflows its column and scrolls the page sideways at 320 px (link-qa-1; the battery runs that check at 1400 px, where it fits), and the link colour is under 4.5:1 on background/subtle, /muted and the four status surfaces in light (4.31 to 4.41, 3.86 on muted) (link-qa-2, a token call for the designer). Three minor bugs (a standalone link with an inline element loses its spaces, the external icon can wrap alone onto a line, an href-less link is painted as a link) and seven improvements (the 6 px ring and overflow, sticky hover on touch, the visited ruling, host aria-* not forwarded, print, the Card stretched-link recipe, battery gaps). The open item QA pending is closed; whether visited needs its own token stays open. VoiceOver, Safari, Firefox and the live site did not run."}],"decisions":[{"kind":"rule","status":"unreviewed","summary":"link-qa-2 (link text under 4.5:1 on subtle, muted and the status surfaces) is rated major although the page contrast the hand-off quoted (4.70 / 7.66) is right: SC 1.4.3 applies on every surface the text sits on, and F10 never listed action/primary/default as a text colour, so no check looked; the fix is a Figma token, for the designer"}],"open":["designer: link-qa-2 (link colour on tinted surfaces), link-qa-8 (visited: one colour or a token), link-qa-5 (an href-less link should look like text), link-qa-6 (the ring offset on inline links)","fix link-qa-1, -3, -4, -5 and the battery gaps (link-qa-12), then QA run 2"]} -->

**What changed.** Nothing in the component: the QA run 1 report (`link.qa.md`), its artefacts and QA scripts.

**Why.** A new component gets one QA run before it is done.

**Look at.** link-qa-1 (an unbroken string at 320 px) and link-qa-2 (link colour on subtle, muted and status surfaces), then `artifacts/qa-external-icon-orphan.png` and `artifacts/qa-standalone-mixed-content.png`.

**QA.** fail: 2 major, 3 minor, 7 improvements.

## 2026-11-09 · v0.1.0 · Link: inline and standalone, external, download

<!-- {"id":"link-log-1","date":"2026-11-09","version":"0.1.0","type":"feature","by":"agent","requestedBy":"designer","specVersion":"0.2.0","qa":"not-run","breaking":false,"figma":"403:8598","stories":["Playground","Inline","Standalone","External","With Icon","Overview"],"decisions":[{"kind":"rule","status":"unreviewed","summary":"A native <a href> in the shadow root with delegatesFocus; with no href the element renders its text and is not a link. Inline inherits the font and is always underlined (1 px, 2 px on hover, 3 px off the text); standalone uses label/md or label/sm, is underlined on hover and keyboard focus only and is at least size/component/xs (24 px) tall"},{"kind":"rule","status":"unreviewed","summary":"external: target=_blank rel=noopener, the external-link icon (not underlined) and a hidden \" (opens in a new tab)\" in the name; the words are translatable with a new code-only external-label prop (as Alert has dismiss-label). download passes through"},{"kind":"rule","status":"unreviewed","summary":"Visited and active have no style of their own, but the author colour (link/foreground/default) overrides the browser's visited colour, so a visited link keeps one colour: asked of Cowork (needsHumanReview). A wrapped link gets one merged outline in Chromium rather than a ring per line"}],"open":["QA pending","whether visited needs its own token"]} -->

**What changed.** The Link component from the Figma set 403:8598 (block 0.2.0): `ds-link`, the React `Link`, stories, docs, 16 criteria, a Code Connect template and a browser battery.

**Why.** Batch D, third component.

**Look at.** The Inline story with the keyboard (a link that wraps), and the External story with a screen reader.

**QA.** Not run yet.
