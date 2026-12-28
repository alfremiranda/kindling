## 2026-12-28 · v0.1.2 · Heard by VoiceOver

<!-- {"id":"badge-log-8","date":"2026-12-28","version":"0.1.2","type":"docs","by":"agent","requestedBy":"designer","specVersion":"0.2.0","qa":"pass-with-improvements","breaking":false,"figma":"342:4568","stories":[],"answers":[{"entry":"badge-log-7","answer":"Heard by VoiceOver in Safari and Chrome on 2026-12-28."}],"decisions":[],"open":["NVDA not run"]} -->

**What changed.** Nothing in the component. Pass in both browsers: "In stock" is read as plain text.

**Why.** The designer asked for the missing VoiceOver tests.

## 2026-12-24 · v0.1.2 · VoiceOver scenario written

<!-- {"id":"badge-log-7","date":"2026-12-24","version":"0.1.2","type":"docs","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"not-run","breaking":false,"figma":"342:4568","stories":[],"answers":[{"entry":"badge-log-6","answer":"Added badge.sr.json, a VoiceOver scenario written from the roles and names the component exposes, so the next Mac session covers it. Nothing in the component changed."}],"decisions":[],"open":["VoiceOver run on the Mac to calibrate the phrases"]} -->

**What changed.** Added badge.sr.json, a VoiceOver scenario written from the roles and names the component exposes, so the next Mac session covers it. Nothing in the component changed.

**Why.** Close the findings that need no design call.

## 2026-12-23 · v0.1.2 · Badge Overview: five equal columns (badge-qa-7)

<!-- {"id":"badge-log-6","date":"2026-12-23","version":"0.1.2","type":"fix","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"not-run","breaking":false,"stories":["Overview"],"answers":[{"entry":"badge-log-5","answer":"badge-qa-7 fixed: one grid of five columns per emphasis, so the plain and icon rows share columns"}],"decisions":[],"open":[]} -->

**What changed.** The Overview story lays each emphasis out as one grid of five max-content columns, so the plain row and the icon row line up; on a narrow screen it scrolls sideways inside the section instead of wrapping 4 + 1. Story only: no component, spec, token or test touched.

**Why.** badge-qa-7: the rows were content-sized and did not line up, and at 390 px the danger badge wrapped alone.

**Look at.** The Overview story, light and dark, desktop and mobile. Column left edges are equal in both rows (checked in Chromium); badge battery 75/75.

**QA.** Not re-run beyond the battery.

**Open.** None.

## 2026-12-23 · v0.1.1 · QA run 2: pass-with-improvements

<!-- {"id":"badge-log-5","date":"2026-12-23","version":"0.1.1","type":"docs","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"pass-with-improvements","breaking":false,"stories":["Overview","Custom Icon","Long Label","In Context"],"answers":[{"entry":"badge-log-4","answer":"badge-qa-4 and -5 fixed and verified; the Overview rows line up on desktop and tablet; one new improvement badge-qa-7 (columns, mobile wrap)"}],"decisions":[{"kind":"rule","status":"unreviewed","summary":"the root bun run test did not go green in this run (figma suite and the story-runtime step failed in the combined run); each passed on its own (figma 92, Badge unit 32, battery 75, story runtime 286 entries, 0 failures), so it is read as load or timeout, not a Badge fault"}],"open":["badge-qa-6 stays open as ruled","badge-qa-7 (Overview columns, mobile wrap) is an improvement","the run 1 artefact files are not on disk in this checkout","visual matrix glance and the parked VoiceOver run are the designer's"]} -->

**What changed.** QA artefacts only: `badge.qa.md` run 2 and `run2-*` captures in `artifacts/`. No component, story, test, spec or token was touched.

**Why.** badge-log-4 (2026-11-09) changed the Overview and added the empty-label warning.

**Look at.** `artifacts/run2-overview-light-desktop.png` and `run2-overview-dark-mobile.png`.

**QA.** Pass with improvements: typecheck 15/15, Badge battery 75/75, story runtime 0 failures, axe 0 in both modes, AX tree clean. Layers 4 and 5 not run.

## 2026-11-09 · v0.1.1 · Overview rows by icon; an empty label warns

<!-- {"id":"badge-log-4","date":"2026-11-09","version":"0.1.1","type":"fix","by":"agent","requestedBy":"designer","specVersion":"0.2.0","qa":"not-run","breaking":false,"figma":"342:4568","stories":["Overview"],"decisions":[{"kind":"rule","status":"accepted","summary":"badge-qa-4: the Overview has one row per icon variant with five tones across, so plain and icon badges line up"},{"kind":"rule","status":"accepted","summary":"badge-qa-5: a badge with no text warns once in development; the height decision stands (min-block-size size/component/xs, 24) and the badge grows with its label and never truncates, as ruled"}],"open":["badge-qa-6 (the faint edge of a subtle badge) is left, as ruled"]} -->

**What changed.** The Overview story is laid out in rows by icon variant; an empty badge warns once. The 24 px minimum height, the grow-never-truncate rule and the visual matrix are accepted by Cowork.

**Why.** Cowork's rulings of 2026-11-09.

**Look at.** The Overview.

**QA.** Not re-run.

## 2026-11-06 · v0.1.0 · Fixes from QA run 1

<!-- {"id":"badge-log-3","date":"2026-11-06","version":"0.1.0","type":"fix","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"pass-with-improvements","breaking":false,"stories":["Custom Icon","Long Label","In Context"],"answers":[{"entry":"badge-log-2","answer":"badge-qa-1, -2 and -3 fixed in code and docs; -4, -5 and -6 stay open as improvements"}],"decisions":[{"kind":"rule","status":"unreviewed","summary":"badge-qa-1: max-inline-size: 100% is removed from the host, so the host box and the painted pill agree; the badge grows with an unbreakable label and the containing element decides what happens when it is wider than the room (the criterion already said so). If the designer prefers truncation instead, that is a new label rule"},{"kind":"rule","status":"unreviewed","summary":"badge-qa-2: ::slotted(*) in the icon slot is held to size/icon/sm (16), so a slotted ds-icon no longer stays 20 px"},{"kind":"rule","status":"unreviewed","summary":"badge-qa-3: badge-cmp-1 and badge.mdx now say the badge does not make a line of 28 px or more taller, and that on a shorter line (body text at 16/24) the badge sets the line height; no negative margin was added"}],"open":["badge-qa-4 (Overview grid rows), badge-qa-5 (an empty label has no warning), badge-qa-6 (the faint edge of a subtle badge) stay open as improvements","the height decision, the visual matrix and the truncate-or-grow ruling for badge-qa-1 are the designer's"]} -->

**What changed.** Fixes from the first QA run: the host no longer clamps to its container while the pill paints wider (badge-qa-1), a slotted icon is held to 16 px (badge-qa-2), and the line-height claim in the criterion and the docs is made exact (badge-qa-3).

**Why.** badge-qa-1 and -2 were minor bugs; badge-qa-3 was a claim that was only true from a 28 px line up.

**Look at.** The Custom Icon and Long Label stories.

**QA.** Not re-run for these three small changes; typecheck, unit tests and the Badge battery pass.

## 2026-11-06 · v0.1.0 · First component-qa run: pass-with-improvements

<!-- {"id": "badge-log-2", "date": "2026-11-06", "version": "0.1.0", "type": "docs", "by": "agent", "requestedBy": "qa", "specVersion": "0.2.0", "qa": "pass-with-improvements", "breaking": false, "stories": ["Playground", "Custom Icon", "Long Label", "In Context", "Overview"], "answers": [{"entry": "badge-log-1", "answer": "QA run 1: no blocker or major; the five decisions hold (the height, vertical-align middle, forced colours, the matrix shape, no targetSize), with two minor bugs and four improvements recorded as badge-qa-1 to -6"}], "decisions": [{"kind": "rule", "status": "unreviewed", "summary": "neither the root bun run test nor a Storybook rebuild was run (instructed): the existing storybook-static was served on QA's own port 6102; typecheck 14/14, the core unit tests (901, Badge 31), the figma suite (56), the Badge battery (75/75) and the story runtime (158 entries) were run on their own"}, {"kind": "rule", "status": "unreviewed", "summary": "the Figma size comparison was not run (no Figma tools in this session); the code renders In stock at 63 x 24 subtle and 61 x 24 solid against 64 and 62 in the drawing, a one-pixel text-measure difference left for the designer"}, {"kind": "rule", "status": "unreviewed", "summary": "CHANGELOG.md was only added to: badge-log-1 is intact below this entry"}], "open": ["badge-qa-1 (minor bug): a label that cannot break paints a pill wider than its host box and covers the next cell; the host box and the painted box should agree", "badge-qa-2 (minor bug): a slotted ds-icon stays 20 px in a 16 px slot (the Custom Icon story)", "badge-qa-3: badge-cmp-1 and badge.mdx say the line never gets taller; true from a 28 px line up, +1.8 px at 16/24, +4 at 14/20", "badge-qa-4, -5, -6: Overview rows, empty label, the faint edge of a subtle badge", "the height decision (24 px from a minimum block size) is the designer's to confirm", "the visual matrix acceptance is the designer's; the VoiceOver run is parked (ruling A4); the live site once deployed"]} -->

**What changed.** QA artefacts only: new `badge.qa.md` (run 1) and logs, captures and scripts in `artifacts/`. No component, story, test, spec or token was touched.

**Why.** First QA run of the first Badge build (badge-log-1).

**Look at.** `artifacts/visual-overview-light-desktop.png` and `-dark-desktop.png`, `visual-long-grid-1fr-100px-col.png` (badge-qa-1), `visual-custom-icon-story.png` (badge-qa-2), `artifacts/run1-valign.txt` (badge-qa-3).

**QA.** Pass with improvements: typecheck 14/14, core tests 901/901, figma 56/56, Badge battery 75/75, story runtime 0 failures, axe 0 on every story in both modes, label contrast at least 5.79:1. Layer 4 not run (parked, ruling A4); layer 5 not run (not deployed).

---

## 2026-11-06 · v0.1.0 · First build of Badge

<!-- {"id":"badge-log-1","date":"2026-11-06","version":"0.1.0","type":"feature","by":"agent","requestedBy":"designer","specVersion":"0.2.0","qa":"not-run","breaking":false,"figma":"342:4568","stories":["Playground","Neutral","Info","Success","Warning","Danger","Solid","With Icon","Custom Icon","Long Label","In Context","Overview"],"tokens":{"added":[],"removed":[],"renamed":[]},"decisions":[{"kind":"rule","status":"unreviewed","summary":"the block's stateModel.variant is the tone, but the schema's stateModel.variant is for states (name const state, an enum of state names), so tone and emphasis are the matrix variant and the solid boolean and the spec has only the default state; recorded as the emphasis-axis flag"},{"kind":"tradeoff","status":"unreviewed","summary":"the block gives no token for the 24 px height and no vertical padding: built as a minimum block size of size/component/xs (24) with the label centred, so the badge keeps 24 whatever the line height; flagged as needsHumanReview part-visibility"},{"kind":"rule","status":"unreviewed","summary":"the block's targetSize min is null (not interactive) and the schema's target size starts at 24, so the key is left out of the spec and a not-interactive flag says why"},{"kind":"rule","status":"unreviewed","summary":"vertical-align is middle: sitting on the baseline made the 24 px box lift a 30 px heading line by 1 px, which the browser battery measured; the criterion says centred on the text of its line"},{"kind":"rule","status":"unreviewed","summary":"in forced colours both emphases keep a 1 px ButtonText border and ButtonText text, because the fills are replaced and the solid badge has no border of its own"},{"kind":"tradeoff","status":"unreviewed","summary":"icon true shows the tone's default glyph unless one ds-icon is slotted as icon; the default is the slot's fallback content, so a slotted icon replaces it and the glyph never doubles"}],"open":["QA for this build has not been run yet","the height decision (see decisions) is for Cowork to confirm","the live VoiceOver run is parked (ruling A4); no badge.sr.json yet","the live site for this build once it is pushed and deployed","the visual matrix (20 cells with and without the icon, light and dark) is the designer's to accept"]} -->

**What changed.** First build of Badge: `ds-badge` (React `Badge`), a short status label 24 px tall in five tones (neutral, info, success, warning, danger) and two emphases (subtle: a tinted fill with a hairline border; solid: a strong fill with none), with an optional leading icon (the tone's default glyph, or one slotted `ds-icon`). Plain inline text: not interactive, no role, no events; the label stays on one line; forced colours keep a border; no motion. The 25 `badge/*` tokens were synced in 4b8221e. Spec generated from the Figma 08 block (0.2.0) and the canvas (10 variants, 42 token rows, 16 criteria); 31 unit tests; a real-browser battery of 75 checks; Code Connect template and recording.

**Why.** Batch B of the launch queue starts with Badge.

**Look at.** The In Context story (heading, table, list), the Overview (20 cells), the height decision.

**QA.** Not run yet for this build. Typecheck, unit tests, figma suite 56 and the Badge battery pass.
