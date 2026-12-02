## 2026-12-02 · v0.3.3 · QA run 3 of icon-log-8 (the run-2 fixes)

<!-- {"id": "icon-log-9", "date": "2026-12-02", "version": "0.3.3", "type": "docs", "by": "agent", "requestedBy": "qa", "specVersion": "0.1.0", "qa": "pass-with-improvements", "breaking": false, "figma": "63:560", "stories": ["Overview", "Loader"], "answers": [{"entry": "icon-log-8", "answer": "QA run 3 done, verdict pass-with-improvements. icon-qa-4 closed: axe 0 on all 6 Icon stories in light and dark (the run-2 build gives 2); measured caption contrast 6.54:1 light and 10.23:1 dark with --ds-color-foreground-muted. icon-qa-5 closed: constructor, toString, valueOf, hasOwnProperty, __proto__ and five more inherited keys, as an attribute or set after the element exists, render nothing, one warning each, no throw, no console error. icon-qa-6 half done: the Docs page says 26 glyphs, but icon.ac.md icon-bld-1 parameters.name still lists 22 names (user, sun, moon, download missing). icon-qa-8: the header note is accurate for sun, moon and download; whether they equal the Figma vectors is for the designer to compare by eye (8x sheets in artifacts/run3); the lucide-static 1.43.0 claim for the older glyphs is still unverifiable. New: icon-qa-9 (removing the name attribute warns 'unknown icon name null' instead of defaulting to plus, improvement). icon-qa-7 left as the improvement it is. 1534/1534 tests forced, typecheck and build clean, story runtime 239/0, visual 9/9, Code Connect recording 26 names, no drift. VoiceOver and the live site did not run. Note: bun run build and bun run test rewrite apps/storybook/storybook-static; QA ran them."}], "decisions": [], "open": ["builder: icon-qa-6 (add user, sun, moon, download to the icon-bld-1 parameters in icon.ac.md), icon-qa-9 (optional), icon-qa-7", "designer: compare sun, moon and download with Figma 480:3, 480:5, 484:2351 by eye; accept the visual matrix"]} -->

**What changed.** Nothing in the component: the QA run 3 report (`icon.qa.md`), its artefacts (`artifacts/run3/`, `artifacts/qa-scripts/r3-*.mjs`) and the refreshed visual matrix images.

**Why.** icon-log-8 fixed the findings of run 2; this checks them on real output.

**Look at.** `artifacts/run3/new-glyphs-8x-light.png` (sun, moon, download at 16, 20, 24 px) against Figma 480:3, 480:5 and 484:2351; `artifacts/visual-overview-dark-desktop.png` for the captions.

**QA.** pass-with-improvements: icon-qa-4 and icon-qa-5 closed, icon-qa-6 half done (AC parameter list), 1 new improvement (icon-qa-9).

## 2026-12-02 · v0.3.2 · Icon: the fixes of the 2026-12-02 QA run

<!-- {"id": "icon-log-8", "date": "2026-12-02", "version": "0.3.2", "type": "fix", "by": "agent", "requestedBy": "qa", "specVersion": "0.1.0", "qa": "not-run", "breaking": false, "figma": "63:560", "stories": [], "decisions": [], "open": ["QA pending"]} -->

**What changed.** Story captions use the muted foreground token instead of a grey that failed contrast in dark (icon-qa-4); a name that every object has (constructor, toString, __proto__) renders nothing and warns instead of throwing (icon-qa-5); the docs say 26 glyphs (icon-qa-6); the glyphs.ts header says where sun, moon and download came from (icon-qa-8). Not done: names under the Overview glyphs (icon-qa-7, improvement).

**Why.** Icon QA run 2 (fail by the written rule: axe on two stories in dark).

**Look at.** The stories named in the entry.

**QA.** Not run yet.

## 2026-12-02 · v0.3.1 · QA run 2 of icon-log-6 (sun, moon, download)

<!-- {"id": "icon-log-7", "date": "2026-12-02", "version": "0.3.1", "type": "docs", "by": "agent", "requestedBy": "qa", "specVersion": "0.1.0", "qa": "fail", "breaking": false, "figma": "63:560", "stories": ["Overview", "Loader"], "answers": [{"entry": "icon-log-6", "answer": "QA run 2 done: verdict fail on one rule, axe: the Icon Overview and Loader stories have a colour-contrast violation in dark (icon-qa-4, minor: story captions in a hard-coded #6d7279, 3.4:1; it is also at 94db293 and is not in the component or the new glyphs). The new glyphs pass: Overview renders 26 glyphs at 16, 20 and 24 px (78 icons, 26 distinct markups), strokes 1.33, 1.67 and 2.00 px in the token colour in light, dark and forced colours, decorative ones absent from the AX tree, named ones one image node each, axe 0 on the glyph fixtures in both modes; figma tests 92/92, 1530/1530 forced. An unknown name behaves exactly as before. Also found, pre-existing: names such as constructor or toString throw from render (icon-qa-5, minor); stale counts (icon-qa-6: 22 glyphs in the docs and 22 names in the AC); no names under the Overview glyphs (icon-qa-7); moon differs from the local Lucide 1.11.0 copy and the header names an uninstalled version (icon-qa-8). QA could not read Figma, so that the new shapes equal the Figma vectors rests on the builder. VoiceOver and the live site did not run."}], "decisions": [{"kind": "rule", "status": "unreviewed", "summary": "the verdict is fail by the rule that axe must be 0 on every story in both modes; the cause is two story captions, not the component, so the caller may read it as pass-with-improvements (icon-qa-4 is rated a minor bug, icon-qa-5 a minor bug)"}], "open": ["builder: icon-qa-4 (caption colour from a token), icon-qa-5 (Object.hasOwn), icon-qa-6 (26 in the docs and AC), icon-qa-7, icon-qa-8", "designer: compare the three new glyphs with Figma by eye, accept the visual matrix"]} -->

**What changed.** Nothing in the component: the QA run 2 report (`icon.qa.md`), its artefacts (`artifacts/run1/`, the first visual matrix for Icon) and QA scripts (`artifacts/qa-scripts/`).

**Why.** The three new glyphs of icon-log-6 need a QA run; Icon had never had a visual matrix.

**Look at.** `artifacts/run1/new-glyphs-8x-light.png` (the three glyphs at 16, 20 and 24 px, also -dark and -forced) and `artifacts/visual-overview-dark-desktop.png`.

**QA.** fail on axe (story captions, pre-existing): 2 minor bugs, 3 improvements.

## 2026-12-02 · v0.3.0 · The sun, moon and download glyphs

<!-- {"id": "icon-log-6", "date": "2026-12-02", "version": "0.3.0", "type": "feature", "by": "agent", "requestedBy": "designer", "specVersion": "0.1.0", "qa": "not-run", "breaking": false, "figma": "63:560", "stories": [], "decisions": [{"kind": "rule", "status": "accepted", "summary": "Sun, Moon and Download join the set (Lucide sun, moon, download, verbatim geometry; Figma Icon variants 480:3, 480:5, 484:2351), added for the Studio (Cowork, 2026-12-02)"}], "open": ["QA pending"]} -->

**What changed.** `ds-icon name="sun"`, `"moon"` and `"download"` (Lucide, ISC; 26 of ~1500), three Figma Icon variants, three Icon Code Connect entries (`Sun`, `Moon`, `Download`). The geometry was compared with the Figma vectors: the same paths.

**Why.** The Studio needs a theme toggle and a download action; Cowork added the three variants in Figma.

**Look at.** The Icon Overview story.

**QA.** Not run yet.

## 2026-11-09 · v0.2.0 · The user glyph

<!-- {"id":"icon-log-5","date":"2026-11-09","version":"0.2.0","type":"feature","by":"agent","requestedBy":"designer","specVersion":"0.1.0","qa":"not-run","breaking":false,"figma":"63:560","stories":[],"decisions":[{"kind":"rule","status":"unreviewed","summary":"the 23rd glyph is Lucide user, verbatim (a circle and a shoulder path): Avatar's fallback glyph, Figma Icon 395:2. Added before Avatar in its own commit, as ordered"}],"open":["the Icon QA report predates this glyph; the added entry is one path in glyphs.ts and one Figma variant"]} -->

**What changed.** The `user` glyph (Lucide `user`, ISC) joins the set, 23 of ~1500: `ds-icon name="user"`, a Figma Icon variant (395:2) and an Icon Code Connect entry (`User` to `user`). The drift test's recording of Icon's variants now has 23 names.

**Why.** Avatar's fallback is a person glyph, and the queue asks for it first, in its own commit.

**Look at.** The Icon Overview story.

**QA.** Not run for this one-glyph addition.

## 2026-09-20 · v0.1.1 · Spec gains `figma.readAt` (backfilled)

<!-- {"id":"icon-log-4","date":"2026-09-20","version":"0.1.1","type":"spec","by":"agent","requestedBy":"designer","specVersion":"0.1.0","qa":"pass-with-improvements","breaking":false,"figma":"63:560","stories":[],"decisions":[{"kind":"tradeoff","status":"unreviewed","summary":"icon.spec.json gains figma.readAt = 2026-09-11T01:38:49Z, backfilled from the commit that last touched icon.spec.json (2026-09-10 local), because no Figma read time was ever captured for it; the Code Connect drift test now compares it with figma-properties.json's recordedAt (kickoff-log-14)"}],"open":[]} -->

**What changed.** `icon.spec.json` carries `figma.readAt`, the time the component was last read from Figma. Nothing else in the spec, and no component file, changed; the version stays 0.1.1.

**Why.** The Code Connect drift test fails when `figma-properties.json` was recorded before a spec was read from Figma (`kickoff-log-14`). Specs had no timestamp of their own. The value is backfilled from the commit that last touched icon.spec.json (2026-09-10 local), not from a captured read time; from the next Read it is written by the skill.

**Look at.** `figma/tests/drift.ts` `checkRecordingFresh`.

**Decisions I made.** The backfill source is mine and *unreviewed*.

**QA.** Unchanged. `@ds/figma` tests green; the spec validates against `component-spec.schema.json`.

**Open.** Nothing.

---

## 2026-09-19 · v0.1.1 · Code Connect mapping fixed: keys are Figma's values, not the code ids

<!-- {"id":"icon-log-3","date":"2026-09-19","version":"0.1.1","type":"fix","by":"agent","requestedBy":"designer","specVersion":"0.1.0","qa":"pass-with-improvements","breaking":false,"figma":"63:560","stories":[],"decisions":[{"kind":"rule","status":"accepted","summary":"recorded as a fix, not a port: the v1 Icon mapping shipped wrong -- it keyed figma.enum('Name', ...) by kebab-case ids that are not Figma's values, so every lookup missed -- and no check caught it"},{"kind":"rule","status":"accepted","summary":"Icon's template exposes its resolved glyph id as metadata.props.name so a parent template (Button's Leading / Trailing swaps) reads the icon name from the swapped instance instead of hard-coding one"},{"kind":"tradeoff","status":"unreviewed","summary":"the 22 Figma-value keys are written out by hand, in the same order as glyphs.ts, and checked by the drift test rather than derived at run time: a template cannot import glyphs.ts, and 'derive the key from the id' would put the rule inside the thing being checked"}],"open":["Dev Mode rendering of the snippet is not verifiable on this plan (no Dev/Full seat); a forker with a seat can confirm it","visual-matrix (Overview × light/dark × desktop/tablet/mobile screenshot matrix) still not captured"]} -->

**What changed.** `figma/code-connect/icon.figma.ts` is a Code Connect v2 template and its `Name` mapping is fixed. The old mapping keyed the lookup by the code-side ids (`chevron-down`, `arrow-right`, …) while the Figma variant values are sentence case (`Chevron down`, `Arrow right`, `X`, …), so for every real Figma value the lookup missed and the snippet would have shown `name={undefined}`. All 22 Figma values now map to the 22 ids in `glyphs.ts`.

**Why.** It shipped wrong. It parsed, the migration tool carried it across "successfully", and no check compared it with Figma; it surfaced only because the live component set was read. `icon-qa-1` said the dry-run "has never been run"; the truth was that it would have passed while parsing nothing. That finding's wording is corrected in this pass.

**Look at.** `figma/code-connect/icon.figma.ts`. The snippet appears in Figma Dev Mode, which this plan cannot open, so it has not been seen there.

**Decisions I made.** See the `decisions` array. Recording this as a fix and exposing `metadata.props.name` are the designer's direction; writing the keys out by hand is mine and *unreviewed*.

**Tokens.** None.

**QA.** pass-with-improvements, unchanged (`icon-qa-1` reworded, not closed). The `figma` CI job now compares the template with the recorded Figma values and `glyphs.ts` and asserts the mapping is total (22 Figma values, 22 distinct ids, all in `glyphs.ts`). Mutation-tested: putting the old kebab-case keys back fails it, as do dropping an entry and mapping a value to a glyph that does not exist.

**Open.** See the `open` array.

---

## 2026-09-12 · v0.1.0 · Screen-reader QA pass completed (VoiceOver)
<!-- {"id":"icon-log-2","date":"2026-09-12","version":"0.1.0","type":"a11y","by":"designer","requestedBy":"designer","specVersion":"0.1.0","qa":"pass-with-improvements","breaking":false,"stories":["Playground"],"decisions":[],"open":["visual-matrix (Overview × light/dark × desktop/tablet/mobile screenshot matrix) still not captured"]} -->

**What changed.** `icon.qa.md`'s `manual` list drops `screen-reader` — verified directly by the designer with VoiceOver against the Playground story, both `label` states: decorative (no `label`) is correctly skipped (`aria-hidden` holds), labelled (`label` set) is correctly announced with the label as the accessible name (`role="img"`). No behavior change to the component; this is a manual-QA completion, not a code change.

**Why.** The automated pass could confirm the ARIA wiring exists (axe, the component's own tests) but not that a real screen reader actually announces it the way the spec intends — that check was left for the designer in the original QA report.

**Look at.** `packages/core/src/icon/icon.qa.md` (`manual`, new "Manual — completed by designer" section).

**QA.** pass-with-improvements — unchanged from the original run; this entry only closes one of its two manual items. `visual-matrix` is still open.

**Open.** `visual-matrix` (Overview × {light, dark} × {desktop, tablet, mobile} screenshot matrix) has not been captured.

---

## 2026-09-09 · v0.1.0 · First build: 22 Lucide glyphs, three sizes, decorative-by-default a11y
<!-- {"id":"icon-log-1","date":"2026-09-09","version":"0.1.0","type":"feature","by":"agent","requestedBy":"designer","specVersion":"0.1.0","qa":"pass-with-improvements","breaking":false,"figma":"63:560","stories":["Playground","Small","Medium","Large","Loader","Overview"],"decisions":[{"kind":"rule","status":"accepted","summary":"loader spin uses a native CSS @keyframes, not a @ds/motion preset — single-element non-orchestrated loops are native-CSS territory per 09-motion-guide.md M1/M2"},{"kind":"taste","status":"unreviewed","summary":"unknown name renders nothing + a dev console.warn rather than a fallback glyph, so a typo'd name is silent in production and loud in dev"}],"open":["Should the glyph set grow past the 22 Lucide ids already shipped, or wait for a real consumer request per name?"]} -->

**What changed.** First build of Icon: a single Lucide glyph on the 24-grid, three sizes (`size/icon/sm|md|lg`), and an optional `label` for standalone status use (decorative/`aria-hidden` when empty, `role="img"` + `aria-label` when set). Ships with the 22 glyphs in the Figma component set (`plus`, `minus`, `x`, `check`, `chevron-{down,up,left,right}`, `arrow-{left,right}`, `search`, `info`, `alert-circle`, `alert-triangle`, `check-circle`, `loader`, `eye`, `calendar`, `trash`, `external-link`, `copy`, `more-horizontal`). `loader` spins continuously and stops under *prefers-reduced-motion*. Spec version 0.1.0, Figma node 63:560 (handoff frame `64:256`).

**Why.** Icon is the Phase 4 pilot component — the first full run of the Figma → spec → build → test → QA pipeline end to end, and the atom every other v1 component (Button, Input, Badge, …) composes.

**Look at.** Storybook › `packages/core/src/icon` › *Playground*, *Small*, *Medium*, *Large*, *Loader*, *Overview* (both modes).
Figma › DS · Icon — Handoff (node `64:256`), sections `09 · Accessibility`, `10 · Content`, `11 · Do / Don't`.

**Decisions I made.** Loader animation is native CSS (`@keyframes ds-icon-spin` reading `duration/loop` + `easing/linear`) rather than a `@ds/motion` preset — a single-element, non-orchestrated loop is native-CSS territory per the motion guide, not a case for the JS-driven preset library. Unknown `name` values render nothing and log a `console.warn` rather than falling back to a placeholder glyph, so a bad name fails loud in development without breaking layout in production — *taste, unreviewed*.

**Tokens.** No new tokens added for Icon itself (`icon/foreground/default` and the `size/icon/*` / `size/border/*` tokens already existed). Fixed a pre-existing bug in `packages/tokens/scripts/build.mjs`: the dark-mode CSS pass only re-emitted changed `semantic` tokens, so a component-tier token with no mode block of its own (like `icon/foreground/default`, which just aliases `color/foreground/default`) froze at its light-mode value in dark mode — `#2e3134` on `#1e1f22` is 1.26:1, failing SC 1.4.11 outright. The dark pass now also re-emits changed `component` tokens; this affects every future component-tier color alias, not just Icon. Also added the `duration/loop` and `easing/linear` motion tokens the loader needed.

**QA.** pass-with-improvements — see `icon.qa.md`. No blockers or majors; findings are process gaps (Code Connect dry-run tooling and Figma changelog push not wired into this repo yet; the Mac's sandboxed dev shell needs a real `bun install` before its own `tsc`/`vitest` runs clean).

**Open.** Should the glyph set grow past these 22 as new components need icons not in this set, or wait for each request individually?
