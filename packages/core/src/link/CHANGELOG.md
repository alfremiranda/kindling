## 2026-12-28 · v0.1.9 · Heard by VoiceOver

<!-- {"id":"link-log-15","date":"2026-12-28","version":"0.1.9","type":"docs","by":"agent","requestedBy":"designer","specVersion":"0.2.0","qa":"pass-with-improvements","breaking":false,"figma":"403:8598","stories":[],"answers":[{"entry":"link-log-14","answer":"Heard by VoiceOver in Safari and Chrome on 2026-12-28."}],"decisions":[],"open":["NVDA not run"]} -->

**What changed.** Nothing in the component; its VoiceOver scenario file was corrected. Pass 2/2 in both browsers: "link View all invoices" and "link Read the changelog (opens in a new tab)". The scenario now tabs to the link and reads only that.

**Why.** The designer asked for the missing VoiceOver tests.

## 2026-12-24 · v0.1.9 · VoiceOver scenario written

<!-- {"id":"link-log-14","date":"2026-12-24","version":"0.1.9","type":"docs","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"not-run","breaking":false,"figma":"403:8598","stories":[],"answers":[{"entry":"link-log-13","answer":"Added link.sr.json, a VoiceOver scenario written from the roles and names the component exposes, so the next Mac session covers it. Nothing in the component changed."}],"decisions":[],"open":["VoiceOver run on the Mac to calibrate the phrases"]} -->

**What changed.** Added link.sr.json, a VoiceOver scenario written from the roles and names the component exposes, so the next Mac session covers it. Nothing in the component changed.

**Why.** Close the findings that need no design call.

## 2026-12-02 · v0.1.9 · Link: contrast figures rounded down

<!-- {"id": "link-log-13", "date": "2026-12-02", "version": "0.1.9", "type": "docs", "by": "agent", "requestedBy": "qa", "specVersion": "0.2.0", "qa": "not-run", "breaking": false, "figma": "403:8598", "stories": [], "decisions": [], "open": ["QA pending"]} -->

**What changed.** The docs say at least 5.4:1 (the lowest measured is 5.43) and 7.5:1 hovered (7.59), so a figure never claims more than was measured (link-qa-19).

**Why.** Link QA run 5.

**Look at.** The stories named in the entry.

**QA.** Not run yet.

## 2026-12-02 · v0.1.8 · QA run 5 of link-log-11

<!-- {"id": "link-log-12", "date": "2026-12-02", "version": "0.1.8", "type": "docs", "by": "agent", "requestedBy": "qa", "specVersion": "0.2.0", "qa": "pass-with-improvements", "breaking": false, "figma": "403:8598", "stories": ["Playground", "Inline", "Standalone", "External", "With Icon", "Overview"], "answers": [{"entry": "link-log-11", "answer": "QA run 5 done: verdict pass-with-improvements. Nothing else changed: AX tree, host and inner attributes and Tab path of all six stories are identical to 94db293 in light and dark (12 of 12); axe 0; battery 29/29 (the flex-item exception included); story runtime 239/0; core 1328/1328, whole forced run 1530/1530. The Long text and layout section renders in light and dark and its claims hold on real output: a ds-link that is a flex or grid item with an unbroken string overflows (62 px in a 300 px box) until it has min-width: 0, plain span and a flex-item a overflow too, a short link beside wide text keeps its word. The contrast claim holds as rounded numbers on 64 real renders (lowest 5.4284 at rest on muted in light, 7.5852 hovered on muted in dark; nothing under 4.5); link-qa-19 (improvement): the docs print those minimums rounded up, so at least 5.43 is 0.002 over. link-qa-16 and -18 resolved. VoiceOver, Safari, Firefox and the live site did not run."}], "decisions": [{"kind": "tradeoff", "status": "unreviewed", "summary": "link-qa-19 is an improvement: the stated floors are the measured minimums rounded up, harmless against 4.5:1; the bus line for link-qa-18 says apply break-word + min-width: 0 while the build documents min-width: 0 for the page (as run 4 offered), the caller may confirm that reading with Cowork"}], "open": ["builder: link-qa-19 wording (5.4:1 / 7.5:1 or \"rounded\")", "designer: link-qa-6; run the VoiceOver scenarios (artifacts/qa-scripts/link.sr.json)", "optional improvements: link-qa-9, -10, -11, -12"]} -->

**What changed.** Nothing in the component: the QA run 5 report (`link.qa.md`), its artefacts (`artifacts/run5/`) and two QA scripts (`qa-scripts/l17-run5.mjs`, `l18-run5.mjs`).

**Why.** The docs section and contrast number of link-log-11 and the claim that nothing else changed need a QA run.

**Look at.** `artifacts/run5/docs-wrapping-dark.png` and `layout-*.png` (the flex and grid case, with and without min-width: 0).

**QA.** pass-with-improvements: no bug; one new improvement (link-qa-19), link-qa-16 and -18 resolved.

## 2026-12-02 · v0.1.7 · Link: the flex and grid note, and the contrast number

<!-- {"id": "link-log-11", "date": "2026-12-02", "version": "0.1.7", "type": "fix", "by": "agent", "requestedBy": "designer", "specVersion": "0.2.0", "qa": "not-run", "breaking": false, "figma": "403:8598", "stories": ["Inline"], "decisions": [{"kind": "rule", "status": "accepted", "summary": "Keep break-word, document min-width: 0 for flex and grid items (Cowork, 2026-12-02)"}, {"kind": "rule", "status": "accepted", "summary": "5.43:1 on muted is still over 4.5:1: the number is corrected in the docs, nothing changes (Cowork, 2026-12-02)"}], "open": ["QA pending"]} -->

**What changed.** link.mdx documents the cost of overflow-wrap: break-word (a flex or grid item with an unbroken string overflows until it has min-width: 0) and states the contrast as 5.43:1 or more; the battery has the flex-item case as a documented exception; the spec has an info flag that the block's 5.45 is 5.43 on muted.

**Why.** Cowork's rulings on link-qa-18 and link-qa-16 (2026-12-02). No component behaviour changed.

**Look at.** The Docs page, section Long text and layout.

**QA.** Not run yet.

## 2026-11-26 · v0.1.6 · Link: forwards ariaDescribedByElements and ariaLabelledByElements to its native element

<!-- {"id": "link-log-10", "date": "2026-11-26", "version": "0.1.6", "type": "feature", "by": "agent", "requestedBy": "designer", "specVersion": "0.2.0", "qa": "not-run", "breaking": false, "figma": "403:8598", "stories": [], "decisions": [{"kind": "rule", "status": "accepted", "summary": "The host takes ariaDescribedByElements and ariaLabelledByElements and forwards them to its native element, next to the description or label the control already gives itself, through one shared mixin on every ds-* control (Cowork, 2026-11-10; the Tooltip's tier 2)"}], "open": ["QA pending"]} -->

**What changed.** The host has `ariaDescribedByElements` and `ariaLabelledByElements` (the shared `AriaRefs` mixin, `internal/aria-refs.ts`) and hands them to its native element, next to its own description or label; where the browser has no element reflection the text is mirrored as `aria-description` or `aria-label`. Nothing is visible and no existing attribute or prop changed.

**Why.** A `<ds-tooltip>` cannot point `aria-describedby` into a shadow root; Cowork ruled on 2026-11-10 that every `ds-*` control gets the same contract, not only Button.

**Look at.** The Tooltip's Overview story; the Tooltip's tests for this control.

**QA.** Not run yet.

## 2026-11-26 · v0.1.5 · QA run 4 of the QA run 3 fixes

<!-- {"id": "link-log-9", "date": "2026-11-26", "version": "0.1.5", "type": "docs", "by": "agent", "requestedBy": "qa", "specVersion": "0.2.0", "qa": "pass-with-improvements", "breaking": false, "figma": "403:8598", "stories": ["Playground", "Inline", "Standalone", "External", "With Icon", "Overview"], "answers": [{"entry": "link-log-8", "answer": "QA run 4 done: verdict pass-with-improvements. link-qa-14 (the Code Connect recording older than the specs) is resolved: recordedAt 2026-11-26 with 17 sets, @ds/figma 88/88, the whole forced test run 1430/1430. link-qa-15 is resolved for the docs (link.mdx says to give external-label without brackets; the rendered Docs page shows it); a value that still carries brackets is still doubled, now documented. link-qa-17 is resolved (the spec flag is visited-one-colour and records the ruling). Battery 28/28, story runtime 232/0, axe 0 on 6 stories in both modes, the AX tree is identical to run 3. Not run: VoiceOver (not started, as asked), the visual matrix, the live site; QA could not read Figma, so the re-read of the 17 sets rests on the builder."}], "decisions": [], "open": ["designer: link-qa-18 (break-word and a documented min-width: 0, or the other trade), link-qa-16 (the 5.45 number), link-qa-6 (the ring's reach); run the VoiceOver scenarios (artifacts/qa-scripts/link.sr.json); accept the visual matrix", "optional improvements: link-qa-9, -10, -11, -12"]} -->

**What changed.** Nothing in the component: the QA run 4 report (`link.qa.md`), its artefacts (`artifacts/run4/`) and one QA script (`qa-scripts/l16-docs.mjs`).

**Why.** The fixes of link-log-8 and the Code Connect re-recording (link-qa-14, -15, -17) need a QA run before Batch D is pushed.

**Look at.** link-qa-18 (the flex and grid cost of break-word) and link-qa-16 (the 5.45 number), both for the designer.

**QA.** pass-with-improvements: no bug open; 7 improvements open (link-qa-6, -9, -10, -11, -12, -16, -18); link-qa-14, -15 and -17 resolved.

## 2026-11-26 · v0.1.4 · Link: QA run 3 documentation fixes

<!-- {"id": "link-log-8", "date": "2026-11-26", "version": "0.1.4", "type": "docs", "by": "agent", "requestedBy": "qa", "specVersion": "0.2.0", "qa": "not-run", "breaking": false, "figma": "403:8598", "stories": ["External"], "decisions": [], "open": ["QA pending"]} -->

**What changed.** The docs say to give external-label without brackets (link-qa-15); the stale visited flag in the spec records the ruling (link-qa-17).

**Why.** Fixes the findings of the last QA run.

**Look at.** The stories named in the entry.

**QA.** Not run yet.

## 2026-11-26 · v0.1.3 · QA run 3 of the 2026-11-10 rulings and the fixes of 35523e9

<!-- {"id": "link-log-7", "date": "2026-11-26", "version": "0.1.3", "type": "docs", "by": "agent", "requestedBy": "qa", "specVersion": "0.2.0", "qa": "fail", "breaking": false, "figma": "403:8598", "stories": ["Playground", "Inline", "Standalone", "External", "With Icon", "Overview"], "answers": [{"entry": "link-log-6", "answer": "QA run 3 done: verdict fail, for one major that is not a Link defect: at commit 2a31613 the @ds/figma drift test fails (figma-properties.json recorded 2026-11-09 is older than the readAt of six specs, Link's included; link-qa-14). The rulings hold: the darker link colour measured on real rendered surfaces (66 links on page, raised, subtle, muted, two cards, five alerts, five toasts, light and dark, real hover) is 5.43:1 or more at rest (lowest 5.428 on muted in light) and 7.59 or more hovered, nothing under 4.5, painted pixels equal the computed colours; visited keeps one colour (a native a turns purple in real Chrome, the ds-link does not); external-label defaults to the bracket-free words and the component draws the brackets (names 'Read the changelog (opens in a new tab)'); the underline rules hold. The fixes of 35523e9 are verified: link-qa-4 (0 of 271 widths orphan the icon, LTR and RTL), -5 (no-href is page text in forced colours), -13 (a table column keeps its whole word). Battery 28/28, story runtime 232/0, axe 0, core 1231/1231. New: link-qa-15 (an external-label that carries brackets is doubled), -16 (the stated 5.45:1 floor is 5.43 on muted), -17 (a stale spec flag), -18 (the unreviewed cost of break-word: an unbroken string in a flex or grid item overflows at 320 px). VoiceOver not run (macOS blocked Guidepup, EPERM); live site not run (nothing pushed)."}], "decisions": [{"kind": "rule", "status": "unreviewed", "summary": "link-qa-14 is rated major although no Link behaviour is wrong: the repository test that compares the Figma recording with the spec readAt is red at this commit, so the root test and CI fail; link-qa-18 is rated an improvement because plain text overflows the same way in a flex or grid item and every ordinary case passes at 320 px"}], "open": ["builder: re-record figma-properties.json for real and commit it (link-qa-14), then Link is pass-with-improvements", "designer: link-qa-18 (break-word and a documented min-width: 0, or the other trade), link-qa-16 (the 5.45 number), link-qa-6 (the ring's reach); run the VoiceOver scenarios (artifacts/qa-scripts/link.sr.json) from the app that holds the Guidepup permission; accept the visual matrix"]} -->

**What changed.** Nothing in the component: the QA run 3 report (`link.qa.md`), its artefacts (`artifacts/run3/`, the refreshed `visual-*.png`) and QA scripts (`qa-scripts/l13.mjs` to `l15.mjs`, `validate.mjs`, `link.sr.json`, `verify-sr-link.mjs`).

**Why.** The rulings of 2026-11-10 (darker link colour, visited, external-label) and the token sync need one QA run before Batch D is pushed; the fixes of 35523e9 had not been QA'd.

**Look at.** `artifacts/run3/qa-surfaces-light.png` and `qa-surfaces-dark.png` (the link on every surface), `artifacts/run3/qa-chrome-visited.png` (visited in real Chrome), then link-qa-14 (the Figma recording) and link-qa-18 (the flex and grid cost).

**QA.** fail: 1 major (link-qa-14, a repository check, not a Link defect), 4 new improvements, link-qa-2, -4, -5, -8 and -13 resolved.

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
