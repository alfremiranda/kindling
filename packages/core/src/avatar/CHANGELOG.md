## 2026-12-28 · v0.1.11 · Heard by VoiceOver

<!-- {"id":"avatar-log-27","date":"2026-12-28","version":"0.1.11","type":"docs","by":"agent","requestedBy":"designer","specVersion":"0.5.0","qa":"pass-with-improvements","breaking":false,"figma":"396:8223","stories":[],"answers":[{"entry":"avatar-log-26","answer":"Heard by VoiceOver in Safari and Chrome on 2026-12-28."}],"decisions":[],"open":["NVDA not run"]} -->

**What changed.** Nothing in the component; its VoiceOver scenario file was corrected. Pass 2/2 in both browsers. Each person is read once by name and place ("Marta Lima image 3 of 5"), the tile as "2 more image 5 of 5", and each status after the name ("Alfredo Miranda, away image"). Nobody hears "empty group". The scenario file was corrected: it expected comma-separated parts and forbade the word "group", which is in the page title.

**Why.** The designer asked for the missing VoiceOver tests.

## 2026-12-24 · v0.1.11 · QA run 11 of the larger status dot (avatar-log-25)

<!-- {"id": "avatar-log-26", "date": "2026-12-24", "version": "0.1.11", "type": "docs", "by": "agent", "requestedBy": "qa", "specVersion": "0.5.0", "qa": "pass", "breaking": false, "figma": "396:8223", "stories": ["Status", "Group", "Overview"], "answers": [{"entry": "avatar-log-25", "answer": "QA run 11: verdict pass. Dot 12 px at md and 16 px at lg, ring 2 px, a quarter of the box off the corner at every size, circle and square, LTR and RTL; shapes on the grid with whole-pixel strokes; RTL clock still an L; greyscale and forced colours distinct; dot contrast 6.1:1 light and 10.2:1 dark; groups show every dot on top and unclipped; battery 51/51, story runtime 0 failures, axe 0, core tests 1499/1499."}], "decisions": [], "open": ["VoiceOver and the live site did not run (Linux sandbox)", "root bun run test exits 1 at the storybook step in the sandbox (test-storybook runner), the browser batteries pass when run by hand"]} -->

**What changed.** Nothing in the component: independent QA of commit 6e932f3, verdict **pass**, no new findings. Report in `avatar.qa.md` (Run 11), artifacts `artifacts/run11-*.png` and `artifacts/qa-scripts/run11/`.

**Why.** Trigger change after avatar-log-25.

**Look at.** `artifacts/run11-status-light-ltr.png`, `run11-status-dark-rtl.png`, `run11-group-light-ltr.png`.

**QA.** pass. VoiceOver, NVDA and the live site did not run.

## 2026-12-24 · v0.1.11 · Avatar: a larger status dot at md and lg, away as a clock

<!-- {"id": "avatar-log-25", "date": "2026-12-24", "version": "0.1.11", "type": "feature", "by": "agent", "requestedBy": "designer", "specVersion": "0.5.0", "qa": "pending", "breaking": false, "figma": "396:8223", "stories": ["Status", "Overview"], "decisions": ["Alfredo: increase the dot size so the status reads better; md 12 and lg 16 use existing primitives (size/12, size/16), a 14 would need a new primitive"], "open": ["lg instances in Figma scale the 12 px master (2.67 px strokes); the lg rule is a code grid of 2 px strokes"]} -->

**What changed.** `avatar/status/size-md` 10 to 12 (`size/12`), `size-lg` 12 to 16 (`size/16`); xs and sm unchanged. The shapes sit on a grid of the dot (a twelfth at md, a sixteenth at lg), 2 px strokes: away is a clock with two hands (an L, `::before` and `::after`), busy a bar, offline a hole. Supersedes the geometry of avatar-log-23. Figma: Status master 12 px, Glyph and Glyph 2 layers, size variables re-aliased, handoff sheet at spec 0.5.0.

**Why.** Alfredo asked for a bigger dot so the status reads; the shape needed room, and away read as a bar.

**Look at.** Storybook `Atoms/Avatar` Status and Overview; Figma 396:8223.

**QA.** pending.

## 2026-12-24 · v0.1.10 · Avatar: QA run 10 of avatar-log-23

<!-- {"id": "avatar-log-24", "date": "2026-12-24", "version": "0.1.10", "type": "docs", "by": "agent", "requestedBy": "qa", "specVersion": "0.4.0", "qa": "pass-with-improvements", "breaking": false, "figma": "396:8223", "stories": [], "decisions": [], "open": ["VoiceOver and Figma drift not run"]} -->

**What changed.** QA run 10 written to avatar.qa.md. md and lg shape geometry measured separately; lg unaffected by the md rules; battery 49/49; axe 0.

**Why.** QA of avatar-log-23.

**Look at.** `artifacts/run10-status-shapes-*.png`.

**QA.** pass-with-improvements.

## 2026-12-24 · v0.1.10 · Avatar: bolder md shapes, lg back to its first geometry (avatar-qa-32)

<!-- {"id": "avatar-log-23", "date": "2026-12-24", "version": "0.1.10", "type": "fix", "by": "agent", "requestedBy": "designer", "specVersion": "0.4.0", "qa": "pending", "breaking": false, "figma": "396:8223", "stories": ["Status", "Overview"], "decisions": ["Alfredo: thicken the md shapes; coordinator: lg stays at its first geometry, md between the first and the thick one"], "open": ["Figma Glyph layers hold the md geometry; lg is a code rule (instance override in Figma)"]} -->

**What changed.** md: away hand 30% by 50% of the dot, busy bar 60% by 30%, offline hole 50%. lg: back to hand 20% by 40%, bar 60% by 20%, hole 40%, now its own rule. Supersedes avatar-log-21 for lg. Figma Glyph layers (the 10 px master) hold the md geometry.

**Why.** Thicker shapes at md only were asked for; the last change also thickened lg and made the away hand read as a block.

**Look at.** Storybook `Atoms/Avatar` Status; Figma 396:8223.

**QA.** pending.

## 2026-12-24 · v0.1.11 · QA run 9 of Avatar (HEAD ee5be27)

<!-- {"id": "avatar-log-22", "date": "2026-12-24", "version": "0.1.11", "type": "docs", "by": "agent", "requestedBy": "qa", "specVersion": "0.4.0", "qa": "pass-with-improvements", "breaking": false, "figma": "396:8223", "stories": ["Status"], "decisions": [], "open": []} -->

**What changed.** QA run 9 written to avatar.qa.md. Thicker shapes verified at md and lg in light, dark, RTL, greyscale and forced colours; xs and sm none; axe 0; battery 49/49; core 1499/1499. avatar-qa-31 and -32 resolved.

**Why.** QA of avatar-log-21.

**Look at.** `artifacts/run9-status-shapes-*.png`.

**QA.** pass-with-improvements.

## 2026-12-24 · v0.1.10 · Avatar: thicker status shapes (avatar-qa-32)

<!-- {"id": "avatar-log-21", "date": "2026-12-24", "version": "0.1.10", "type": "fix", "by": "agent", "requestedBy": "designer", "specVersion": "0.4.0", "qa": "pass-with-improvements", "breaking": false, "figma": "396:8223", "stories": ["Status", "Overview"], "decisions": ["Alfredo: thicken the md shapes"], "open": []} -->

**What changed.** The shapes on the status dot are thicker: away hand 40% by 50% of the dot, busy bar 60% by 40%, offline hole 60% (were 20% by 40%, 60% by 20%, 40%). One geometry in percent, so lg is thicker too. Figma Glyph layers match.

**Why.** At 1x the 2 px strokes at md were readable but small.

**Look at.** Storybook `Atoms/Avatar` Status; Figma 396:8223.

**QA.** pending.

## 2026-12-23 · v0.1.9 · QA run 8 of Avatar (status shapes, uncommitted tree)

<!-- {"id": "avatar-log-20", "date": "2026-12-23", "version": "0.1.9", "type": "docs", "by": "agent", "requestedBy": "qa", "specVersion": "0.3.0", "qa": "pass-with-improvements", "breaking": false, "figma": "396:8223", "stories": [], "decisions": [], "open": ["avatar-qa-31 battery has no shape checks", "avatar-qa-32 md glyph is 2 px", "VoiceOver and Figma drift not run"]} -->

**What changed.** QA run 8 written to avatar.qa.md. Shapes verified at md and lg in light, dark, greyscale, RTL and forced colours; absent at xs and sm; axe 0; battery 42/42; avatar-qa-9 accepted.

**Why.** QA of avatar-log-19.

**Look at.** `artifacts/qa-status-shapes-*.png`.

**QA.** pass-with-improvements.

## 2026-12-23 · v0.1.8 · Avatar: a shape on the status dot (avatar-qa-9)

<!-- {"id": "avatar-log-19", "date": "2026-12-23", "version": "0.1.8", "type": "feature", "by": "agent", "requestedBy": "designer", "specVersion": "0.3.0", "qa": "pass-with-improvements", "breaking": false, "figma": "396:8223", "stories": ["Status", "Overview"], "decisions": ["Alfredo chose a shape per status at md and lg; xs and sm stay colour only"], "open": ["token sync done as a one-token edit, not a full read; Tokens table in the handoff lacks an avatar/status/glyph row"]} -->

**What changed.** At md and lg the away dot shows a clock hand, busy a bar and offline a hole; online stays plain. xs and sm are unchanged. New token `avatar/status/glyph` (page colour). In Figma the Away, Busy and Offline variants of Avatar Status (396:8223) got a `Glyph` layer bound to the new variable.

**Why.** avatar-qa-9 (SC 1.4.1): the dots differed by colour only. Supersedes the 2026-11-10 colour-only ruling for md and lg.

**Look at.** Storybook `Atoms/Avatar` Status and Overview, md and lg; Figma 396:8223.

**QA.** pending.

## 2026-12-23 · v0.1.7 · QA run 7 of Avatar (HEAD f5275b4)

<!-- {"id": "avatar-log-17", "date": "2026-12-23", "version": "0.1.7", "type": "docs", "by": "agent", "requestedBy": "qa", "specVersion": "0.3.0", "qa": "pass-with-improvements", "breaking": false, "figma": "396:8344", "stories": [], "decisions": [], "open": ["avatar-qa-30 duplicate mini-log id avatar-log-15 and avatar-qa-29 (no battery check) to fix; avatar-qa-9 needs the designer", "VoiceOver and the live site did not run"]} -->

**What changed.** Nothing in the component: independent QA (trigger change) on HEAD f5275b4, no avatar file changed since 5a7f3b9. Verdict pass-with-improvements. typecheck, build, core 1448/1448, avatar battery 42/42, story runtime 286/0, test-storybook 262/262, axe 0 in both modes, visual 9/9. One new finding in `avatar.qa.md`: avatar-qa-30 (two entries share the id avatar-log-15). avatar-qa-28 resolved, avatar-qa-29 partly.

**Why.** The run 6 QA was on an uncommitted tree; confirming it still holds on the committed tree.

**Look at.** `avatar.qa.md` run 7; `artifacts/visual-overview-*.png`.

**QA.** pass-with-improvements. VoiceOver and the live site not run.

## 2026-12-19 · v0.1.7 · QA run 6 of Avatar (cached image, initials)

<!-- {"id": "avatar-log-16", "date": "2026-12-19", "version": "0.1.7", "type": "docs", "by": "agent", "requestedBy": "qa", "specVersion": "0.3.0", "qa": "pass-with-improvements", "breaking": false, "figma": "396:8344", "stories": [], "decisions": [], "open": ["avatar-qa-28 (mini-log entry malformed) and avatar-qa-29 (no test for the cached path) to fix; avatar-qa-9 needs the designer", "VoiceOver and the live site did not run"]} -->

**What changed.** Nothing in the component: independent QA (trigger change, working tree on b742ea6). Verdict pass-with-improvements. Cached image, punctuation-skipping initials and the two-character cap behave as described (real Chromium probe). Battery 42/42, story runtime 247/0, axe 0, visual 9/9, core 1355/1355. 2 findings in `avatar.qa.md`: avatar-qa-28 and avatar-qa-29, both improvements improvement.

**Why.** Independent QA of the builder's fix.

**Look at.** `avatar.qa.md` run 6; `artifacts/visual-overview-*.png`.

**QA.** pass-with-improvements. VoiceOver and the live site not run.

## 2026-12-19 · v0.1.7 · Avatar: cached image, initials (avatar-qa-10, avatar-qa-11)

<!-- {"id": "avatar-log-18", "date": "2026-12-19", "version": "0.1.7", "type": "fix", "by": "agent", "requestedBy": "designer", "specVersion": "0.3.0", "qa": "pass-with-improvements", "breaking": false, "figma": "396:8344", "stories": [], "decisions": [], "open": ["avatar-qa-9 status dot is colour only (designer)"]} -->

**What changed.** An image already complete in the cache shows at once (no frame of initials). Initials skip leading punctuation; an explicit `initials` is capped at two whole characters (one at xs).

**Still open.** The status dot is colour-only (avatar-qa-9): needs a design decision from Alfredo.

**QA.** Unit tests pass (core 1355/1355). Full component-qa: see the PR.

## 2026-12-11 · v0.1.7 · Avatar: spec re-read from Figma (block 0.3.0)

<!-- {"id": "avatar-log-15", "date": "2026-12-11", "version": "0.1.7", "type": "docs", "by": "agent", "requestedBy": "designer", "specVersion": "0.3.0", "qa": "not-run", "breaking": false, "figma": "396:8344", "stories": [], "decisions": [], "open": []} -->

**What changed.** `avatar.spec.json` and `avatar.ac.md` regenerated from the Figma 08 block (now 0.3.0, read 2026-12-11; 3944 characters, 62 lines, checked against Figma). The group lines now come from Figma, not from hand edits, and say the same thing as the code. No component change. Closes avatar-qa-25.

**Why.** Cowork, 2026-12-11: the blocks on disk were stale.

**Look at.** `avatar.spec.json` `behavior` and `group`.

**QA.** Not needed (paperwork only).

## 2026-12-11 · v0.1.7 · Avatar: a VoiceOver scenario guards the Group

<!-- {"id": "avatar-log-14", "date": "2026-12-11", "version": "0.1.7", "type": "docs", "by": "agent", "requestedBy": "qa", "specVersion": "0.2.0", "qa": "not-run", "breaking": false, "figma": "396:8344", "stories": ["Group", "Status"], "decisions": [], "open": ["the step counts are an assumption until the first real VoiceOver run on Alfredo's Mac calibrates them"]} -->

**What changed.** `avatar.sr.json`: two scenarios for `verify-sr.mjs avatar` (real VoiceOver in Safari and Chrome, local only). Group: the first row's four avatars are each named and spoken as an image, the tile is "2 more", and "empty group" or "group" is never heard. Status: the four statuses are spoken with the name. The dry run passes.

**Why.** avatar-qa-27: the 2026-12-10 failure ("empty group", an anonymous picture avatar) could only be heard, so it needed a guard of its own.

**Look at.** `packages/core/src/avatar/avatar.sr.json`.

**QA.** Not run (VoiceOver is on Alfredo's Mac).

## 2026-12-11 · v0.1.7 · QA run 5 of the Group accessibility fix (avatar-log-12, uncommitted tree on 457a8df)

<!-- {"id": "avatar-log-13", "date": "2026-12-11", "version": "0.1.7", "type": "docs", "by": "agent", "requestedBy": "qa", "specVersion": "0.2.0", "qa": "pass-with-improvements", "breaking": false, "figma": "396:8344", "stories": ["Group", "Overview"], "answers": [{"entry": "avatar-log-12", "answer": "QA run 5 done: verdict pass-with-improvements. In every Group tree (the story, light and dark, LTR and RTL, every type, size and shape) each avatar is a nameless listitem holding one image that carries the name, picture avatars included; the tile is listitem \"N more\"; nothing repeats a name; axe 0; a standalone avatar is unchanged. One minor bug (docs, spec and a test title still say the item keeps its name) and five improvements. The tile \"N more\" has the tree shape that VoiceOver read as an empty group and nobody has heard it: listen to it first."}], "decisions": [], "open": ["avatar-qa-24 (minor: avatar.mdx:75, ds-avatar-group.ts:8, avatar.spec.json:558 and a test title still say 'keeps its name')", "avatar-qa-23 (hear the '2 more' tile in VoiceOver), -25 (spec hand edit, Figma 08 block), -26, -27 (no avatar.sr.json)", "avatar-qa-9 to -15 and -21 stay open; avatar-qa-19 resolved", "VoiceOver, NVDA and the live site did not run"]} -->

**What changed.** Nothing in the component: independent QA of avatar-log-12 (trigger change, nothing pushed), verdict **pass-with-improvements**. Checked against a side build served on port 6118 (storybook-static untouched): typecheck 14/14 forced, core 1332/1332 (avatar 29/29), react 16/16, figma 92/92, Avatar battery 42/42, story runtime 239 entries and 0 failures, axe 0 on all 8 Avatar stories in light and dark, visual matrix 9/9. The Group story's tree from the root: 18 of 18 avatar items are a nameless list item holding one image with the name (picture, initials, icon, status-only, square, failed picture), the 5 tiles are list items named "N more", no ancestor repeats a name, nothing is focusable. 52 probe checks (types, sizes, LTR and RTL, light and dark, moves in and out, rename, decorative, max) all pass. A standalone avatar is unchanged (same tree as run 4 in every story without a group).

**Why.** Independent QA after the VoiceOver spot check of 2026-12-10 (Avatar Group, major) and its fix.

**Look at.** `avatar.qa.md` (Run 5), `artifacts/run5-ax-tree-all-stories.txt` (Group section), `artifacts/run5-qa-story-group-dark-rtl.png`, `artifacts/visual-*.png` for the matrix, scripts in `artifacts/qa-scripts/run5/`.

**QA.** Verdict pass-with-improvements. Open: avatar-qa-24 (minor, docs and spec wording), avatar-qa-23 (the "N more" tile is unheard in VoiceOver), -25 to -27, and the older improvements. VoiceOver, NVDA, Firefox and the live site did not run; I did not read Figma.

## 2026-12-11 · v0.1.7 · Avatar: inside a group the image carries the name, the item is a plain list item

<!-- {"id": "avatar-log-12", "date": "2026-12-11", "version": "0.1.7", "type": "fix", "by": "agent", "requestedBy": "designer", "specVersion": "0.2.0", "qa": "not-run", "breaking": false, "figma": "396:8344", "stories": ["Group"], "decisions": [{"kind": "rule", "status": "unreviewed", "summary": "In a group the host stays role=listitem with no name of its own; the .root inside takes role=img and aria-label = name (+ \", status\"), never aria-hidden, for image, initials and icon types alike. A decorative avatar stays hidden"}], "open": ["QA pending", "Alfredo re-listens to atoms-avatar--group in VoiceOver after the push"]} -->

**What changed.** A screen reader read each avatar in a group as an "empty group" (a list item with a name and no image inside), and an image avatar had no name at all. The list item now holds an image that carries the name: "Marta Lima, image, 3 of 5". The "+N" tile has the same shape (an item holding an image named "2 more"), done now so it is not read as an empty group either (avatar-qa-23). Standing alone an avatar is unchanged. The battery reads the real accessibility tree: every list item holds one named image, including an image avatar, an initials avatar with a status and an icon avatar.

**Why.** Cowork, VoiceOver spot check of 2026-12-10 (Avatar Group, major).

**Look at.** The Group story with VoiceOver in Safari.

**QA.** Not run yet.

## 2026-12-02 · v0.1.6 · Avatar: the Overview shows the four statuses and the Group at every size

<!-- {"id": "avatar-log-11", "date": "2026-12-02", "version": "0.1.6", "type": "docs", "by": "agent", "requestedBy": "designer", "specVersion": "0.2.0", "qa": "not-run", "breaking": false, "figma": "396:8344", "stories": ["Overview"], "decisions": [], "open": ["QA pending"]} -->

**What changed.** The Overview story has a status row for online, away, busy and offline at every size, and the Group at xs, sm, md and lg. No component change.

**Why.** Cowork reviewed the live Overview and asked for it (to-code, 2026-12-02).

**Look at.** The Overview story.

**QA.** Not run yet.

## 2026-11-26 · v0.1.5 · Avatar: a unit test for direct children only

<!-- {"id": "avatar-log-10", "date": "2026-11-26", "version": "0.1.5", "type": "fix", "by": "agent", "requestedBy": "qa", "specVersion": "0.2.0", "qa": "not-run", "breaking": false, "figma": "396:8344", "stories": ["Group"], "decisions": [], "open": ["QA pending"]} -->

**What changed.** avatar-cmp-4 now has a unit test: an avatar wrapped in a link is not grouped, not counted by max and has no ring (avatar-qa-19).

**Why.** Fixes the findings of the last QA run.

**Look at.** The stories named in the entry.

**QA.** Not run yet.

## 2026-11-26 · v0.1.4 · QA run 4 of the Code Connect re-recording and the Avatar docs (commit e6b11cf)

<!-- {"id": "avatar-log-9", "date": "2026-11-26", "version": "0.1.4", "type": "docs", "by": "agent", "requestedBy": "qa", "specVersion": "0.2.0", "qa": "pass-with-improvements", "breaking": false, "figma": "396:8344", "stories": ["Group", "Overview", "Playground"], "answers": [{"entry": "avatar-log-8", "answer": "QA run 4 done: verdict pass-with-improvements. avatar-qa-22 is resolved (figma-properties.json recordedAt 2026-11-26, figma tests 88/88 forced) and avatar-qa-20 is resolved (avatar.mdx now describes options that exist; the old sentence is gone from the source and the built docs). Battery 40/40, story runtime 232/0, axe 0 on all 8 Avatar stories in both modes, visual 9/9, the AX tree of every story identical to run 3."}], "decisions": [], "open": ["avatar-qa-19 (minor: no test or story for avatar-cmp-4)", "avatar-qa-9 to -15 and -21 (improvements) stay open", "VoiceOver (no avatar scenario file), NVDA and the live site did not run"]} -->

**What changed.** Nothing in the component: narrow independent QA of commit e6b11cf (trigger change, nothing pushed), verdict **pass-with-improvements**. Checked against a side build served on port 6113 (storybook-static untouched): typecheck 14/14 forced, core 1232/1232, react 16/16, figma 88/88 (was 86/88), Avatar battery 40/40, story runtime 232 entries and 0 failures, axe 0 on all 8 Avatar stories in light and dark, visual matrix 9/9, the full accessibility tree of every story identical to run 3. avatar-qa-22 (major, recording older than the specs) and avatar-qa-20 (docs) are resolved.

**Why.** Confirm the fixes of avatar-log-8 and the builder's re-read of the Figma properties.

**Look at.** `avatar.qa.md` (Run 4), `artifacts/run4-qa-story-group-dark-rtl.png`, `artifacts/visual-*.png` for the matrix, scripts in `artifacts/qa-scripts/run4/`.

**QA.** Verdict pass-with-improvements. Open: avatar-qa-19 (minor), avatar-qa-9 to -15 and -21. I did not read Figma (the re-read is the builder's). VoiceOver, NVDA, Firefox and the live site did not run.

## 2026-11-26 · v0.1.4 · Avatar: QA run 3 documentation fix

<!-- {"id": "avatar-log-8", "date": "2026-11-26", "version": "0.1.4", "type": "docs", "by": "agent", "requestedBy": "qa", "specVersion": "0.2.0", "qa": "not-run", "breaking": false, "figma": "396:8344", "stories": ["Group"], "decisions": [], "open": ["QA pending"]} -->

**What changed.** The docs no longer suggest a link inside the avatar's own markup, which is impossible (avatar-qa-20).

**Why.** Fixes the findings of the last QA run.

**Look at.** The stories named in the entry.

**QA.** Not run yet.

## 2026-11-26 · v0.1.3 · QA run 3 of the Cowork rulings (Avatar)

<!-- {"id": "avatar-log-7", "date": "2026-11-26", "version": "0.1.3", "type": "docs", "by": "agent", "requestedBy": "qa", "specVersion": "0.2.0", "qa": "fail", "breaking": false, "figma": "396:8344", "stories": ["Sizes", "Group", "Playground"], "answers": [{"entry": "avatar-log-6", "answer": "QA run 3 done: verdict fail, for one reason outside the Avatar code (avatar-qa-22: figma-properties.json recorded 2026-11-09 is older than the specs' readAt of 2026-11-26, 2 of 88 figma tests fail for Avatar, Card, Dialog, Link, Tabs and Toast). The rulings hold: avatar-qa-3 is resolved (initials in px, same size at root font 100, 200 and 400 %, never clipped in any story, light or dark, LTR or RTL, tile too); direct children only behaves as documented (avatar-qa-7 resolved by ruling); avatar-qa-16, -17 and -18 verified resolved."}], "decisions": [], "open": ["avatar-qa-22 (major): re-record figma-properties.json from Figma", "avatar-qa-19 (no test or story for avatar-cmp-4) and avatar-qa-20 (docs say to put a link inside the avatar's own markup; there is no slot) to fix", "avatar-qa-21 (xs MW under text spacing), -9 to -15 stay open", "VoiceOver (no avatar scenario file), NVDA and the live site did not run"]} -->

**What changed.** Nothing in the component: independent QA of commit 2a31613 (trigger change, nothing pushed), verdict **fail**, for one major that is not Avatar code (avatar-qa-22, the Figma properties recording is older than the specs' readAt). Checked in real Chromium against a side build served on port 6113: the initials and the +N tile are 12 / 12 / 14 / 18 px at every root font size from 100 to 400 % and never clipped in the Sizes, Group, Overview and Playground stories (light, dark, LTR, RTL); a wrapped avatar is left out of the group as documented; the listitem role and the colour-only status are as accepted. Typecheck 14/14 forced, core 1231/1231, react 16/16, figma 86/88, battery 40/40, story runtime 232/0, axe 0, visual 9/9. Two minor bugs (no test or story for avatar-cmp-4; the docs name a place for the link that does not exist) and one improvement.

**Why.** Independent QA after the Cowork rulings of 2026-11-10 (avatar-log-6).

**Look at.** `avatar.qa.md` (Run 3), `artifacts/run3-qa-textzoom-rootfont400.png`, `artifacts/run3-qa-group-tile-rootfont200.png`, `artifacts/run3-qa-story-group-dark-rtl.png`, `artifacts/run3-qa-group-wrapped-link.png`, `artifacts/visual-*.png` for the matrix; scripts in `artifacts/qa-scripts/run3/`.

**QA.** Verdict fail (one major, drift). VoiceOver, NVDA, Firefox and the live site did not run.

## 2026-11-26 · v0.1.3 · Avatar: Cowork rulings of 2026-11-10 (initials scale with the box, direct children)

<!-- {"id": "avatar-log-6", "date": "2026-11-26", "version": "0.1.3", "type": "fix", "by": "agent", "requestedBy": "designer", "specVersion": "0.2.0", "qa": "not-run", "breaking": false, "figma": "396:8344", "stories": ["Sizes", "Group", "Playground"], "decisions": [{"kind": "rule", "status": "accepted", "summary": "Initials scale with the box (ruled 2026-11-10) (Cowork, 2026-11-10)"}, {"kind": "rule", "status": "accepted", "summary": "Group takes direct children only, documented (Cowork, 2026-11-10)"}, {"kind": "rule", "status": "accepted", "summary": "Avatar role listitem inside a group accepted (Cowork, 2026-11-10)"}, {"kind": "rule", "status": "accepted", "summary": "Status colour-only in forced colours accepted (Cowork, 2026-11-10)"}], "open": ["QA pending"]} -->

**What changed.** The initials are sized in px (the label tokens times 1 px) so they scale with the box and not with text zoom or the root font size. The group documents direct ds-avatar children only; an avatar wrapped in a link is not part of the group. The listitem role on the avatar itself and colour-only status in forced colours are accepted (a glyph in the dot at lg is logged as an idea).

**Why.** Cowork's rulings of 2026-11-10 (Batches B, C and D).

**Look at.** The stories named in the entry.

**QA.** Not run yet.

## 2026-11-09 · v0.1.2 · Avatar: QA run 2 fixes

<!-- {"id":"avatar-log-5","date":"2026-11-09","version":"0.1.2","type":"fix","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"fail","breaking":false,"figma":"396:8344","stories":["Playground","Types","Sizes"],"decisions":[{"kind":"rule","status":"unreviewed","summary":"avatar-qa-16: an avatar the consumer has hidden is not counted by max or the +N tile; avatar-qa-17: undelivered observer records are handled before the group's observer is disconnected; avatar-qa-18: the +N count reads +N in a right-to-left page"}],"open":["avatar-qa-3 (initials at large text) and -7, -9 to -15 stay open or asked of Cowork"]} -->

**What changed.** The three small findings of QA run 2.

**Why.** avatar-qa-16, -17, -18.

**Look at.** The stories in the report.

**QA.** Not re-run for these small fixes.

## 2026-11-09 · v0.1.1 · QA run 2 of the Avatar fixes (commit 256d422)

<!-- {"id":"avatar-log-4","date":"2026-11-09","version":"0.1.1","type":"docs","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"fail","breaking":false,"figma":"396:8344","stories":["Playground","Types","Sizes","Shapes","Status","Decorative","Group","Overview"],"answers":[{"entry":"avatar-log-3","answer":"QA run 2 done: verdict fail, because avatar-qa-3 (initials clipped at 200 % root font, the only major left, open on purpose) is unchanged. Verified fixed in plain DOM and in real React 19: avatar-qa-1 (undefined or null name and initials), -2 (status validated, dot colour follows data-status), -4 (grouped and folded are properties; an avatar moved between groups or out is reset, one same-task edge), -5 (isolated group, --ds-avatar-z, a consumer's hidden and styles kept), -6 (the +N tile readable for 9 to 1234 at every size), -8 (max below 1 shows one avatar); -11 partly (whole graphemes). No regression in the group overlap, ring, RTL, status dots, React 19 conditional children, moving between groups, folded lazy images or the tile at xs."}],"decisions":[],"open":["avatar-qa-3 (major, designer ruling), -7, -9, -10, -12 to -15 as before","new: avatar-qa-16 (max and the +N count include consumer-hidden avatars), -17 (an avatar moved out in the same task as its group's removal stays grouped), -18 (the tile reads N+ in right-to-left)","VoiceOver (Safari and Chrome), NVDA and the live site did not run"]} -->

**What changed.** Nothing in the component: independent QA run 2 (trigger change, commit 256d422, nothing pushed). The built Storybook was served, not rebuilt; Avatar tests 28/28, battery 39/39, story runtime 232 entries, axe 0, visual matrix 9/9 clear.

**Why.** Re-verify every finding of run 1 on the fixed build and look for regressions in the group.

**Look at.** `avatar.qa.md` (the table of run 1 findings against run 2), `artifacts/run2-qa-story-group-dark-rtl.png` (the tile reads "2+"), `artifacts/qa-textzoom-rootfont200.png` (avatar-qa-3, still cut), `artifacts/qa-scripts/run2/` to re-run the probes.

**QA.** Verdict fail (one major, avatar-qa-3). VoiceOver and the live site did not run.

## 2026-11-09 · v0.1.1 · Avatar: QA run 1 fixes

<!-- {"id":"avatar-log-3","date":"2026-11-09","version":"0.1.1","type":"fix","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"fail","breaking":false,"figma":"396:8344","stories":["Playground","Types","Sizes"],"decisions":[{"kind":"rule","status":"unreviewed","summary":"avatar-qa-1: an undefined or null name or initials is empty, not a crash (React name={user?.name}); avatar-qa-2: a missing or unknown status is none, never a green dot, and the dot colour follows the validated status"},{"kind":"rule","status":"unreviewed","summary":"avatar-qa-4, -5: grouped and folded are properties, so an avatar moved into or out of a group is put right; the group is its own stacking context, gives each avatar its stack place as --ds-avatar-z instead of inline z-index/position/hidden, and a consumer's hidden stays hidden"},{"kind":"rule","status":"unreviewed","summary":"avatar-qa-6, -8, -11: the +N tile pads its text past the overlap and widens for a long count; max below 1 or odd shows at least one avatar; the initials are whole graphemes (Intl.Segmenter)"}],"open":["avatar-qa-3 (initials clipped by px boxes at 200% root font: scale the text with the box, grow the box, or fall back to the icon: a designer call), -7 (avatars wrapped in a link inside a group), -9 (status by colour only for sighted users), -12, -13, -14, -15 are open or asked of Cowork"]} -->

**What changed.** The three majors that need no design ruling (a crash on an undefined name, an unvalidated status, and the group's overwriting of its children) and the cheap minors of QA run 1.

**Why.** avatar-qa-1, -2, -4, -5, -6, -8, -11.

**Look at.** The Group story, and an Avatar with a missing name in React.

**QA.** Run 2 next.

## 2026-11-09 · v0.1.0 · QA run 1 of the first Avatar build

<!-- {"id":"avatar-log-2","date":"2026-11-09","version":"0.1.0","type":"docs","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"fail","breaking":false,"figma":"396:8344","stories":["Playground","Types","Sizes","Shapes","Status","Decorative","Group","Overview"],"answers":[{"entry":"avatar-log-1","answer":"QA run 1 done: verdict fail, for three major bugs (avatar-qa-1 name or initials undefined or null throws and blanks the avatar, which is what React passes for a missing name; avatar-qa-2 an undefined or unknown status draws the online-green dot and the name has no status; avatar-qa-3 the initials are clipped when the root font is 200 %). The rest held: derived type with src loading, failing, changing, slow or cleared; the lazy image; the name through ElementInternals; the avatar in a link or a button; the group as list and listitems with N more; the dot on the bottom end and bottom start in RTL; contrast; forced colours; reduced motion; React 19 development and production with StrictMode."}],"decisions":[],"open":["avatar-qa-1 to -3 (major) and -4 to -8 (minor) to fix; avatar-qa-9 (a visible second cue for the status) and avatar-qa-7 (clickable avatars in a group) need the designer","VoiceOver (Safari and Chrome), NVDA and the live site did not run"]} -->

**What changed.** Nothing in the component: independent QA of the first Avatar and AvatarGroup build (trigger build, commit a8c19af plus d9f08d4, nothing pushed), verdict **fail** because of three major findings. 15 findings in `avatar.qa.md`: 3 major, 5 minor bugs (a group does not clean up an avatar that leaves it or re-role one that arrives already rendered; it overwrites the children's `hidden` and inline position and z-index, and the z-index leaks above a sticky header; the +N tile hides the plus for counts of 10 and more; wrapped avatars are not part of the group; max below 1), 7 improvements (status is colour only visually; cached image flash; initials from graphemes; forced colours and print; ring on raised surfaces; spec and Code Connect drift). Checked in real Chromium and real React 19: derived type and lazy loading with a local image server, names and the full accessibility tree of every story, the avatar in links and buttons, the group (attach, move, remove, max, dynamic children, RTL), the dot, contrast, forced colours, print, text zoom, 320 px, 200 and 400 % viewport zoom, reduced motion, undefined props. Avatar tests 22/22, battery 39/39, story runtime 232 entries, Code Connect 88/88, axe 0 on the story root.

**Why.** Independent QA of the first build (trigger build).

**Look at.** `avatar.qa.md`, `artifacts/qa-textzoom-rootfont200.png` (the initials cut at 200 % text), `artifacts/qa-group-tile-plus12-clipped-plus.png` (the +12 tile), `artifacts/qa-group-zindex-over-sticky-header.png`, `artifacts/visual-overview-*.png` for the matrix, and `artifacts/qa-scripts/README.txt` to re-run the probes.

**QA.** Verdict fail (three major). VoiceOver, Safari, Firefox and the live site did not run.

## 2026-11-09 · v0.1.0 · Avatar and AvatarGroup: image, initials or icon, four sizes, two shapes, a status

<!-- {"id":"avatar-log-1","date":"2026-11-09","version":"0.1.0","type":"feature","by":"agent","requestedBy":"designer","specVersion":"0.2.0","qa":"not-run","breaking":false,"figma":"396:8344","stories":["Playground","Types","Sizes","Shapes","Status","Decorative","Group","Overview"],"decisions":[{"kind":"rule","status":"unreviewed","summary":"The type is derived, not a prop: the image once src has loaded (the initials stay until then and when it fails), else the initials (initials, or the first letters of the first and last word of name, one letter at xs), else the user icon. The lazy image is laid out but transparent until it loads, because a display:none lazy image never loads"},{"kind":"rule","status":"unreviewed","summary":"Role and name through ElementInternals: img named by name with the status after a comma (\"Alfredo Miranda, online\"; a status alone, or \"Avatar\", when there is no name); decorative: role none and aria-hidden. Not focusable"},{"kind":"rule","status":"unreviewed","summary":"ds-avatar-group (the Figma Avatar Group set): a list; each avatar in it takes role listitem itself (a wrapper cannot be added around a slotted element, so it loses the img role there: asked of Cowork), the +N tile is a listitem named \"N more\"; it sets size, rings each avatar (avatar/group/ring), overlaps by avatar/group/overlap-<size> with a logical negative margin and puts the first on top with z-index; max defaults to 4"},{"kind":"rule","status":"unreviewed","summary":"The status dot is placed with logical insets (bottom end; bottom-left in right-to-left), not a transform. Code Connect does not read Type (derived) and writes a name and the initials"}],"open":["QA pending","the status words are English only: a status-label prop later, as Alert has dismiss-label (asked of Cowork)"]} -->

**What changed.** The Avatar component from the Figma sets 396:8344 (Avatar), 399:8376 (Avatar Group) and 396:8223 (Status), block 0.2.0: `ds-avatar`, `ds-avatar-group`, the React `Avatar` and `AvatarGroup`, stories, docs, 15 criteria, a Code Connect template and a browser battery.

**Why.** Batch D, second component.

**Look at.** The Overview, the Status story with a screen reader, and the Group in a right-to-left page.

**QA.** Not run yet.
