> **Versioning.** `version` / `specVersion` on entries here are not their own counter — they mirror `AGENTS.md`'s own `**Version:**` header (kickoff/00-KICKOFF-PLAN.md §4). A repo-level rule change bumps `AGENTS.md`'s version in the same commit as its `kickoff/CHANGELOG.md` entry (this entry's `0.1.1` is that scheme's first tracked bump — `AGENTS.md` was `0.1` before it, read as `0.1.0`). Don't invent a separate number for this file.

## 2026-12-11 · v0.1.25 · working without Cowork

<!-- {"id":"kickoff-log-25","date":"2026-12-11","version":"0.1.25","type":"docs","by":"agent","requestedBy":"designer","specVersion":"0.1.25","qa":"not-run","breaking":false,"stories":[],"answers":[],"decisions":[{"kind":"rule","status":"accepted","summary":"AGENTS.md §9: design-reviewer decides a rule that conflicts with the Figma spec, a missing token or variant, and two kickoff documents that contradict; the designer (Alfredo) keeps breaking changes (R22), deletions of what the agent did not create and the §10 list. Agreed by Alfredo in session, 2026-12-11"},{"kind":"rule","status":"accepted","summary":"The .bus relay is retired: binding rulings live in docs/rulings.md, component-qa reads it as acceptance criteria, and QA verdicts go in the reply and the mini log (CLAUDE.md, agreed by Alfredo, 2026-12-11)"}],"open":[]} -->

**What changed.** `AGENTS.md` is 0.1.25: §10 (working without Cowork: design-reviewer as second pair of eyes, the rulings log, who pushes and who merges, what still goes to the designer), a note under §9 on who "the designer" is for each case, and rows 8 and 9 in §3 (`docs/cowork-handoff.md`, `docs/rulings.md`). New: `docs/cowork-handoff.md` and the `design-reviewer` subagent. `CLAUDE.md` and `component-qa` read `docs/rulings.md` instead of the bus.

**Why.** Cowork handed Kindling over to Claude Code on 2026-12-11; the designer manages it from one chat.

**Look at.** `AGENTS.md` §9 and §10, `docs/cowork-handoff.md`, `.claude/agents/design-reviewer.md`.

## 2026-11-06 · v0.1.24 · a scope key: the npm scope no longer has to equal the prefix

<!-- {"id":"kickoff-log-24","date":"2026-11-06","version":"0.1.24","type":"docs","by":"agent","requestedBy":"designer","specVersion":"0.1.24","qa":"not-run","breaking":false,"stories":[],"answers":[{"entry":"kickoff-log-23","answer":"ruling A6 (2026-10-27): a scope key, prefix kept; built behind one value (scope \"ds\" today), applied once the npm organisation is confirmed"}],"decisions":[{"kind":"rule","status":"unreviewed","summary":"`scope` is a top-level key of kindling.config.json (the npm organisation without the @) and falls back to the prefix; the older `publish.scope` (with an @, read by nothing) stays valid in the schema marked deprecated rather than being removed, so an existing config still validates"},{"kind":"rule","status":"unreviewed","summary":"the value stays \"ds\" for now, because the workspace packages are still @ds/*; the check that fails a template naming another scope also fails a workspace package that does not start with @<scope>/, so flipping the value without running apply-scope turns the figma job red"},{"kind":"tradeoff","status":"unreviewed","summary":"scripts/apply-scope.mjs rewrites live files and leaves history: CHANGELOG.md files, QA reports, kickoff/ documents, the lockfile (run bun install) and generated output (run tokens:build); it is a dry run unless --write; it was tested on a throwaway copy (60 files, 145 occurrences, no @ds/ left, JSON valid) but never run on this tree, and the full test chain was not run on a renamed copy because that needs a reinstall"},{"kind":"rule","status":"unreviewed","summary":"@ds/tokens gains an exported `scope` constant next to `prefix` (generated), so a story can print the real package name"}],"open":["the npm organisation is not confirmed (Alfredo): `kindling` if free, else `kindling-ds`; nothing is applied until then","apply the rename with node scripts/apply-scope.mjs <scope> --write, then bun install, tokens:build, typecheck, test, a Changeset and a kickoff log entry"]} -->

**What changed.** `kindling.config.json` has a `scope` key (today `"ds"`, the same as before) and the config schema knows it. `figma/tests/drift.ts` gets `packageScope(config)` and `checkPackageScope` follows it; the figma suite also fails a workspace package whose name does not start with `@<scope>/`. `packages/tokens/scripts/build.mjs`, the theme engine's CSS header and the Storybook helpers read the scope; `@ds/tokens` exports `scope`. `scripts/apply-scope.mjs` renames the packages when the value changes (a dry run unless `--write`). `kickoff/03` (Package row), `AGENTS.md` R0 and `kickoff/13` (K3 and section 4) say it. `AGENTS.md` is 0.1.24.

**Why.** Ruling A6: keep the short prefix (`<ds-button>`, `--ds-*`) and publish under an organisation name that is free on npm (`kindling`, or `kindling-ds`). Prepared behind one value and not applied: the organisation is not confirmed.

**Look at.** `kickoff/schemas/kindling-config.schema.json` (`scope`), `figma/tests/code-connect.test.ts` (the scope tests), and the dry run: `node scripts/apply-scope.mjs kindling`.

## 2026-10-28 · v0.1.23 · read-only joins the state order

<!-- {"id":"kickoff-log-23","date":"2026-10-28","version":"0.1.23","type":"docs","by":"agent","requestedBy":"designer","specVersion":"0.1.23","qa":"not-run","breaking":false,"stories":[],"answers":[{"entry":"kickoff-log-22","answer":"kickoff/03 section on state order now lists read-only after disabled, as Cowork ruled (C4, 2026-10-27)"}],"decisions":[],"open":[]} -->

**What changed.** One phrase of `kickoff/03-naming-conventions.md`: the state order is now default → hover → focus → active → disabled → read-only → loading. `AGENTS.md` is 0.1.23.

**Why.** kickoff-log-22 added `read-only` to the component-spec schema and left the order listing without it; Cowork's ruling C4 places it after `disabled`.

**Look at.** `kickoff/03-naming-conventions.md`, the line starting "Order everywhere".

## 2026-10-27 · v0.1.22 · component-spec schema accepts the read-only state

<!-- {"id":"kickoff-log-22","date":"2026-10-27","version":"0.1.22","type":"spec","by":"agent","requestedBy":"agent","specVersion":"0.1.22","qa":"not-run","breaking":false,"stories":[],"decisions":[{"kind":"rule","status":"unreviewed","summary":"component-spec.schema.json stateModel.variant.values gains read-only: Input's Figma State variant and its 08 spec block both carry Read-only (a focusable, selectable, non-editable state that is not disabled), and without the value a spec built from that block could not validate; the alternative, leaving it out of stateModel while the matrix lists it, would misstate the Figma spec"}],"open":["kickoff/03 section 176 lists the state order without read-only; where it sits in that order (after filled, before disabled in Figma) is for the designer"]} -->

**What changed.** One word in `kickoff/schemas/component-spec.schema.json`: `stateModel.variant.values` may now be `read-only`. `AGENTS.md` is 0.1.22.

**Why.** Input (Figma node 294:1822) has a `Read-only` State variant, and its `08 · Spec` block lists it in `stateModel.variant.values`. The enum stopped at `error`, so that spec would not validate.

**Look at.** The enum at `stateModel.variant.values`. Nothing else in the schema changed; every existing spec still validates.

**Decisions I made.** One, unreviewed: add the value to the schema rather than drop read-only from the spec's state model.

**Open.** `kickoff/03` still lists the state order without read-only (the Figma variants sit it after Error).

## 2026-10-27 · v0.1.21 · C29 follows 08 §5: the screen-reader pass is the agent's

<!-- {"id":"kickoff-log-21","date":"2026-10-27","version":"0.1.21","type":"docs","by":"agent","requestedBy":"designer","specVersion":"0.1.21","qa":"not-run","breaking":false,"stories":[],"answers":[{"entry":"kickoff-log-20","answer":"kickoff/12 C29 now names the agent for the screen-reader pass, as 08 section 5 does"}],"decisions":[{"kind":"rule","status":"accepted","summary":"C29 reads: the screen-reader pass is recorded in <name>.qa.md, by the agent (Guidepup, real VoiceOver in Safari and Chrome, local) with its logs in artifacts/, or as not run (reason) with the designer's own listen recorded instead; the designer accepts the logged result and listens only when a run is held or fails; the designer's ruling"}],"open":[]} -->

**What changed.** One row of `kickoff/12-definition-of-done.md`: C29 no longer says the screen-reader pass is done by the designer. It now matches `kickoff/08` §5 and Q14–Q15 as written in kickoff-log-20.

**Why.** kickoff-log-20 moved the screen-reader pass to the agent and left C29 saying the designer, so two documents disagreed; it was logged as open there.

**Look at.** `kickoff/12-definition-of-done.md`, row C29.

**Decisions I made.** One, the designer's, recorded as accepted.

**Result.** Docs only; no check run.

**Open.** Nothing.

---

## 2026-10-23 · v0.1.20 · The screen reader moves from the designer to the agent: real VoiceOver through Guidepup, local

<!-- {"id":"kickoff-log-20","date":"2026-10-23","version":"0.1.20","type":"docs","by":"agent","requestedBy":"designer","specVersion":"0.1.20","qa":"not-run","breaking":false,"stories":[],"decisions":[{"kind":"rule","status":"accepted","summary":"the screen-reader pass moves from 'designer does' to 'agent does (Guidepup, local)': real VoiceOver in real Safari and real Chrome, driven against a per-component scenario file, after every component build or fix; the designer keeps visual-matrix acceptance and the parts the agent could not run; the designer's decision"},{"kind":"rule","status":"accepted","summary":"the one-time `npx @guidepup/setup` changes macOS permissions, so the designer runs it and an agent never does and never touches TCC or System Settings; the designer's decision"},{"kind":"tradeoff","status":"unreviewed","summary":"whether VoiceOver automation is set up is read the way @guidepup/setup reads it, a read-only preference (`defaults read com.apple.VoiceOver4/default SCREnableAppleScript`), not from voiceOver.detect() and default(), which only say the OS has VoiceOver and are true on any Mac; the TCC grant is not read, so a missing grant surfaces as a VoiceOver error, which is a finding"},{"kind":"tradeoff","status":"unreviewed","summary":"the runner exits 3 for 'not run' (not macOS, Guidepup missing, not set up) so an agent can tell it from a failure (1), and it leaves the browser tabs it opened open, because closing them would need another macOS automation permission"},{"kind":"tradeoff","status":"unreviewed","summary":"spoken phrases are matched as whole comma-separated parts, case-insensitively, each `must` the stated number of times and in order, `mustNot` as a whole word inside any part; the matcher has no Guidepup dependency and is tested in CI against the designer's real buggy Chrome caption, which it rejects"},{"kind":"tradeoff","status":"unreviewed","summary":"kickoff/12 C29 ('screen-reader pass done by the designer') still says designer and now disagrees with 08 §5; it was not in the request, so it is left for a ruling"}],"open":["kickoff/12 C29 still names the designer for the screen-reader pass; reword when the first real Guidepup run has been seen","the Field scenario's after-submit expectations are derived from captions and live-site attributes and have not been heard; the first real run calibrates them"]} -->

**What changed.** `kickoff/08` §5 and §7: the screen-reader row now says the agent asserts the full accessibility tree and drives real VoiceOver in Safari and Chrome through Guidepup against `<name>.sr.json` (macOS, local, never CI), and the designer does what the agent marks `not run` plus NVDA and Firefox; the visual matrix stays the designer's to accept (new Q6a). §7 gains rows for the full-tree assertion, the screen reader and the live-site smoke, and Q14 and Q15 state that the `component-qa` subagent runs after every component build or fix, that `fail` means stop and report, and that a layer that cannot run is `not run (reason)`, never a failure. `CLAUDE.md` gets the matching line and the `qa-component` skill is filled in and points at the agent. The tooling is in `apps/storybook/scripts`: `verify-sr.mjs`, `verify-visual.mjs`, `lib/ax-tree.mjs`, `lib/sr-match.mjs`.

**Why.** Alfredo wants QA automated, including the screen reader, because the Field duplicate-node bug and the popup were found by hearing and reading real browsers, not by checks that read one element.

**Look at.** `kickoff/08-accessibility-and-qa.md` §5, §7, Q6a, Q14, Q15; `.claude/skills/qa-component/SKILL.md`.

**Decisions I made.** See the `decisions` array. The first two are the designer's, recorded as accepted; the rest are mine and *unreviewed*.

**Result.** Docs and tooling only: the matcher self-test is 17/17, the Field scenarios validate against the built Storybook, and no screen reader was run for this change.

**Open.** See the `open` array.

---

## 2026-09-21 · v0.1.19 · Select QA round 2: Code Connect template, `readAt` accepted, vendored divergence written down

<!-- {"id":"kickoff-log-19","date":"2026-09-21","version":"0.1.19","type":"spec","by":"agent","requestedBy":"designer","specVersion":"0.1.19","qa":"not-run","breaking":false,"stories":[],"decisions":[{"kind":"rule","status":"accepted","summary":"figma.readAt in component-spec.schema.json (kickoff-log-14) is accepted; the backfilled readAt values on Button and Icon stay unreviewed, being estimates from the commit that last touched each spec, not captured read times"},{"kind":"rule","status":"accepted","summary":"the vendored figma-specsheet copy is left as it is and its two divergences from this repo's rules (an APG-only a11y.pattern, and the older state list) are written down in figma-specsheet/VENDORED.md, so a specsheet audit that flags Select for them is understood as the copy being stale"},{"kind":"tradeoff","status":"unreviewed","summary":"a test that had been passing for the wrong reason was changed: 'fails for a stale recording' took its later date from Button's readAt plus two days, which stopped being later than recordedAt the day the recording moved forward; it now adds the two days to recordedAt. This is a fix to the test's fixture, not to what it asserts"}],"open":[]} -->

**What changed.** `figma/code-connect/select.figma.ts` (new) with its rules in `figma/tests/code-connect.test.ts`, `Select` in `figma/code-connect/figma-properties.json` and `recordedAt` moved to 2026-09-21. `kickoff-log-14`'s `figma.readAt` decision moved from *unreviewed* to *accepted*. `.claude/skills/figma-specsheet/VENDORED.md` gains a "Known divergences" section; `sync-figma-tokens` gains one Known Figma fact. `AGENTS.md` 0.1.18 → 0.1.19. Component-level detail is in `packages/core/src/select/CHANGELOG.md` (`select-log-2`).

**Why.** The Select spec could not be committed alone: with a spec and no template, `figma connect parse` finds 2 connections for 3 specs and the `figma` job goes red. Writing the template in the same landing keeps it green.

**Result.** `@ds/figma`: 26/26 (was 22): four Select mutation cases, one Select behaviour check, and the property-coverage and enum checks now cover Select's `Label`, `Size` and `State`. The recording was re-read from Figma for Button, Icon and Select and matched the previous one exactly, apart from the date.

**Look at.** `figma/code-connect/select.figma.ts` header for what is and is not mapped.

**Decisions I made.** See the `decisions` array.

**QA.** not-run.

**Open.** Nothing new.

---

## 2026-09-21 · v0.1.18 · Sync: six token descriptions lose their HTML escape

<!-- {"id":"kickoff-log-18","date":"2026-09-21","version":"0.1.18","type":"tokens","by":"agent","requestedBy":"designer","specVersion":"0.1.18","qa":"not-run","breaking":false,"stories":[],"decisions":[{"kind":"rule","status":"accepted","summary":"the six descriptions that held a literal '&gt;=3:1' (the 5 color/status/*/border-strong tokens and select/border/error) were fixed in Figma by the designer's session, not in the source (R3), and this sync carries the corrected text: '≥3:1', with the real character so nothing needs escaping"},{"kind":"tradeoff","status":"unreviewed","summary":"Figma now lists color/foreground/default before color/background/inverse in the Semantic collection; the lines file was patched by swapping those two lines to match, verified by Figma's own checksums. The DTCG output is keyed, so the order change does not appear in source/ or dist/"}],"open":[]} -->

**What changed.** `packages/tokens/source/semantic.json` (5 descriptions) and `component.json` (1 description): `&gt;=3:1` became `≥3:1`. Nothing else: no token added, removed or renamed, no value or alias changed. `AGENTS.md` 0.1.17 → 0.1.18. A Changeset for `@ds/tokens` (patch).

**How it was read.** `sync-figma-tokens` §1 through `use_figma`, read-only, two chunks (25,794 characters, 24 fewer than before: six times `&gt;=` → `≥`). The previous lines file was patched and checked against Figma's chunk checksums (chunk 0 = 5623718, chunk 1 = 4586352): both exact. The first patch did not match chunk 0; a per-line checksum comparison found the one cause, the two swapped Semantic variables above, and nothing else differed.

**Result.** `tokens:validate`: 0 failures, the same 42-orphan warning. `tokens:build`: 6/6, `build.mjs --check` clean, and `dist/` did not change (descriptions are not emitted). The `source/` diff is six changed lines.

**Look at.** `git diff packages/tokens/source`.

**Decisions I made.** See the `decisions` array. The reorder note is mine and *unreviewed*.

**QA.** not-run.

**Open.** Nothing. This closes the `&gt;` item left open in `kickoff-log-17`.

---

## 2026-09-20 · v0.1.17 · Sync: 5 `status/*/border-strong` and 12 `select/*` tokens

<!-- {"id":"kickoff-log-17","date":"2026-09-20","version":"0.1.17","type":"tokens","by":"agent","requestedBy":"designer","specVersion":"0.1.17","qa":"not-run","breaking":false,"stories":[],"decisions":[{"kind":"rule","status":"accepted","summary":"the sync added exactly the 17 tokens the design file was said to carry -- 5 Semantic color/status/<intent>/border-strong (700 light / 300 dark of each status ramp, the same steps as the foregrounds) and 12 Component select/* tokens -- and changed nothing else: Primitives, Layout and Motion are byte-identical, and the diff has no deletions"},{"kind":"rule","status":"accepted","summary":"status/*/border-strong exists because status/*/border is a ~1.4:1 hairline tint and cannot convey state (WCAG 1.4.11); the two are two roles, so the existing token was left alone rather than redefined for future Alert, Toast and Badge"}],"open":["the descriptions of the 5 border-strong tokens and of select/border/error hold a literal HTML entity, '&gt;=3:1', not '>=3:1': Figma itself stores it that way (the checksum of Figma's own read matches only the escaped text, 25818 chars, not the plain 25800), so it is a defect in the design file and R3 forbids hand-editing the source; fix it in Figma and re-sync","the audit of whether success, warning, info and neutral status ramps behave like danger was answered in the designer's own entry (internally consistent, the plain border is a hairline for all five) and is not repeated here"]} -->

**What changed.** `packages/tokens/source/semantic.json` (+5 tokens) and `component.json` (+12), and the rebuilt `packages/tokens/dist/*`. `AGENTS.md` 0.1.16 → 0.1.17. A Changeset for `@ds/tokens` (minor: new tokens).

**How it was read.** `sync-figma-tokens` §1 through `use_figma` (read-only), two chunks of the variables read (25,818 characters). Rather than retype 25 KB of the response, the previous synced lines file was patched with the 17 new lines and then checked against Figma's own chunk checksums (total 25818, chunk 0 = 5431982, chunk 1 = 4546411): all three match exactly. Text and Effect styles were not re-read; no style change was reported and none of the 17 tokens is a style.

**Result.** `tokens:validate`: 0 failures, the same 42-orphan-primitives warning as before. `tokens:build`: 6/6. The diff of `source/` is 124 insertions and no deletions, two files; `primitives.json`, `layout.json`, `motion.json` and both style files did not change. Dark and light values in `tokens.css` match the ramps named in the request (`border-strong` #a9131f / #febfb9 for danger).

**Look at.** `--ds-color-status-*-border-strong` and `--ds-select-*` in `packages/tokens/dist/tokens.css`.

**Decisions I made.** None; the tokens are the designer's. See the `decisions` array.

**QA.** not-run. Full test, typecheck and build results are in the bus report.

**Open.** The `&gt;` in six descriptions, above.

---

## 2026-09-20 · v0.1.16 · Widen `a11y.pattern` to native-control references and add `filled` and `error` to the state model

<!-- {"id":"kickoff-log-16","date":"2026-09-20","version":"0.1.16","type":"spec","by":"agent","requestedBy":"designer","specVersion":"0.1.16","qa":"not-run","breaking":false,"stories":[],"decisions":[{"kind":"rule","status":"accepted","summary":"component-spec a11y.pattern also accepts https://developer.mozilla.org/... and https://html.spec.whatwg.org/...: a native <select> has no APG pattern, and pointing at APG's combobox would satisfy the regex while instructing an implementer to build the roving-focus custom listbox the component deliberately does not build -- a spec that misleads is worse than one that fails validation; Input, Checkbox, Radio and Switch hit the same case next, so one change covers the family"},{"kind":"rule","status":"accepted","summary":"stateModel.variant.values gains exactly filled and error (was default, hover, focus, active, disabled, loading): re-expressing error as the invalid boolean and filled as value-presence would be tidier in isolation but would leave the Figma State axis carrying two values the spec does not, the design/code drift this pipeline exists to catch; Button already uses the axis for states that are not props (hover, focus and active are CSS-derived) and filled and error are the same kind of thing"},{"kind":"rule","status":"accepted","summary":"readonly and indeterminate are deliberately not pre-added: the component that needs them must prove it"}],"open":["the vendored figma-specsheet references (spec-block.md: 'a11y.pattern is a real APG URL', and its state values default, hover, focus-visible, active, disabled) were not edited -- they come from their own repo -- so an audit or the specsheet's own spec-block validation list may still flag an MDN or WHATWG pattern, or a filled/error state, until that skill is updated upstream"]} -->

**What changed.** Two additive edits to `kickoff/schemas/component-spec.schema.json`; nothing removed or narrowed. `AGENTS.md` 0.1.15 → 0.1.16.

- `a11y.pattern` accepts `https://developer.mozilla.org/…` and `https://html.spec.whatwg.org/…` beside the APG URLs. Checked against the new regex: the three accepted hosts match; `https://developer.mozilla.org.evil.com/…`, a bare host and a non-APG path do not.
- `stateModel.variant.values` gains `filled` and `error`.

**Why.** Select is a styled native `<select>` (the OS draws the option list, so keyboard, typeahead and mobile behaviour come from the platform), and its Figma `State` axis is Default / Hover / Focus / Filled / Disabled / Error. Both edits were decided before they were written; the reasoning is in the `decisions` array and is the part to keep.

**Verified, not assumed.** The schema is a valid draft 2020-12 document, and `button.spec.json` and `icon.spec.json` still validate against it. Widening a pattern and extending an enum are strictly permissive, and this confirms it.

**Look at.** `kickoff/schemas/component-spec.schema.json`, the `a11y.pattern` description.

**Decisions I made.** None beyond the wording of the `description`.

**QA.** not-run — schema only.

**Open.** See the `open` array: the vendored specsheet reference was not touched.

---

## 2026-09-20 · v0.1.15 · Word the `State` exception in `04` W13 and `12` C13; add Field to the component list

<!-- {"id":"kickoff-log-15","date":"2026-09-20","version":"0.1.15","type":"docs","by":"agent","requestedBy":"designer","specVersion":"0.1.15","qa":"not-run","breaking":false,"stories":[],"decisions":[{"kind":"rule","status":"accepted","summary":"04 W13 gets a narrow exception to total property mapping: a Figma property may be deliberately unmapped when it documents states the code expresses another way (Button's State); it must be named with a reason in the drift test's deliberatelyUnmapped list, and a stale list is itself a failure (the test fails when a listed property is mapped and when an unmapped one is not listed) -- the last clause is what stops the exception becoming a loophole; 12 C13 repeats the qualifier"},{"kind":"rule","status":"accepted","summary":"the two table rows reworded beyond the three named rules in kickoff-log-12 (04 section 4 Mapping drift, 08 section 5 Code Connect) are upheld: both named the dry-run as the CI check and would have contradicted the rewritten W14; kickoff-log-12's decision flips from unreviewed to accepted"},{"kind":"rule","status":"accepted","summary":"Field (<prefix>-field) joins the component list ahead of Input, Checkbox, Radio and Switch: label, helper text, error message, required marker and aria wiring live in one shared wrapper rather than being rebuilt inside every control; Select renders the control only and takes its label from Field"},{"kind":"tradeoff","status":"unreviewed","summary":"the request said to add Field to the Component Inventory in AGENTS.md, but AGENTS.md has no inventory; the component list lives in Phase 5 of kickoff/00-KICKOFF-PLAN.md, so it went there, and the plan's existing 'Form field (label + input + help + error)' molecule was replaced by it (same job, earlier position) rather than listed twice"}],"open":[]} -->

**What changed.** Wording, no rule removed.

- `kickoff/04-workflow-figma-code.md` W13 and `kickoff/12-definition-of-done.md` C13: a Figma property may be deliberately unmapped when it only documents states the code expresses another way; it must be named with a reason in the drift test's list, and a stale list fails the build. Closes the first `open` item of `kickoff-log-12`.
- `kickoff/00-KICKOFF-PLAN.md` Phase 5: Field (`<prefix>-field`) is an Atom built before Input, Checkbox, Radio and Switch; the old *Form field* molecule is folded into it and Select's entry says it takes its label from Field.
- `kickoff/CHANGELOG.md`: `kickoff-log-12`'s two-table-rows decision is now *accepted*, and it records the real lockfile footprint (79 packages, 344 lines), not the scoping estimate.
- `AGENTS.md` 0.1.14 → 0.1.15.

**Why.** W13 and C13 said the mapping is total; Button's `State` is a deliberate documentation-only variant and the drift test already handled it, so the rules contradicted what CI enforces. Worded narrowly: the exception has to be written down where the test can check it, both ways.

**Look at.** `kickoff/04-workflow-figma-code.md` W13.

**Decisions I made.** See the `decisions` array. Where Field is listed is mine and *unreviewed*.

**QA.** not-run — documentation.

**Open.** Nothing. Field has no Figma spec yet and is not built.

---

## 2026-09-20 · v0.1.14 · Tie the Code Connect recording to the skills and fail the drift test when it is stale

<!-- {"id":"kickoff-log-14","date":"2026-09-20","version":"0.1.14","type":"spec","by":"agent","requestedBy":"designer","specVersion":"0.1.14","qa":"not-run","breaking":false,"stories":[],"decisions":[{"kind":"rule","status":"accepted","summary":"the Code Connect recording (figma-properties.json) is no longer kept fresh by discipline: read-figma-component and sync-figma-tokens each carry an explicit re-record step, push-to-figma a reminder, and the drift test fails when recordedAt is earlier than a spec's timestamp -- a forgotten re-record becomes a red build instead of a green lie"},{"kind":"rule","status":"accepted","summary":"component-spec.schema.json gains an optional figma.readAt (date-time, when Read last read the component from Figma): specs had no timestamp of their own (only Icon's audit-time auditedAt), and the drift test needs one to compare with; additive, so every existing spec still validates. The drift test requires it, so a spec without one fails naming read-figma-component"},{"kind":"tradeoff","status":"unreviewed","summary":"freshness is compared in whole days because recordedAt is a date; a recording and a spec read on the same day are not called stale, so a same-day change after a Read still passes -- accepted as the honest limit of a tokenless check, stated in the README"},{"kind":"tradeoff","status":"unreviewed","summary":"readAt on Button and Icon is backfilled from the commit that last touched each spec file (Button 2026-09-19T21:16:57Z, Icon 2026-09-11T01:38:49Z), not from a recorded Figma read time, which was never captured; from the next Read on it is written by the skill"}],"open":["the test can only catch a recording older than a spec's readAt; a component set that changed in Figma with no Read since is caught by the next Read or Sync or not at all (nothing in CI can read Figma)","read-figma-component, push-to-figma are still stubs: the re-record and readAt steps are written into their contracts (and into 04 section 2.2), and sync-figma-tokens carries the step as section 8, but no executable skill performs them until the stubs are filled -- the drift test is what enforces them today"]} -->

**What changed.**

- `kickoff/schemas/component-spec.schema.json`: optional `figma.readAt` (date-time), written by Read. `button.spec.json` and `icon.spec.json` carry a backfilled value.
- `figma/tests/drift.ts` + `code-connect.test.ts`: `checkRecordingFresh`. It fails when `figma-properties.json`'s `recordedAt` is earlier than any spec's `readAt`, when a spec has no `readAt`, and when `recordedAt` is not a date. Tested against a stale recording, an undated spec, an unreadable date and a same-day pair; also run against the real files with `recordedAt` set back to 2026-09-01 (red, naming both specs) and restored.
- `kickoff/04-workflow-figma-code.md` §2.2 step 6 and W14, `.claude/skills/read-figma-component`, `sync-figma-tokens` (new §8) and `push-to-figma`: the re-record is an explicit step.
- `figma/code-connect/README.md`: what is enforced and what cannot be.
- `AGENTS.md` 0.1.13 → 0.1.14.

**Why.** `kickoff-log-12` called an unenforced re-record "the honest limit of a tokenless check". The limit is real, but an unenforced re-record is the silent-staleness failure this repo keeps finding: a green run that compared the templates with an old copy. The designer asked for it to be tied into the skills and for the test to fail when the recording is older than the newest spec's timestamp. Specs had no timestamp, hence `readAt`.

**Look at.** `figma/code-connect/README.md`, *`figma-properties.json` is a recording*, for what the test can and cannot see.

**Decisions I made.** The `decisions` array. Adding `readAt` to the schema, the whole-day comparison and the backfill are mine and *unreviewed*.

**QA.** not-run — no component behaviour changed. `@ds/figma` typecheck and tests green (22/22); specs and every changelog entry validate against their schemas.

**Open.** See the `open` array: the two limits above.

---

## 2026-09-20 · v0.1.13 · Make the templates' React package scope a checked part of the K3 rename

<!-- {"id":"kickoff-log-13","date":"2026-09-20","version":"0.1.13","type":"fix","by":"agent","requestedBy":"designer","specVersion":"0.1.13","qa":"not-run","breaking":false,"stories":[],"decisions":[{"kind":"rule","status":"accepted","summary":"13 K3 now says the package scope is also written literally in figma/code-connect/*.figma.ts (each template's imports and header) and that the rename must reach those files; a Code Connect template runs inside Figma and cannot read kindling.config.json, so it cannot derive the scope the way source code does (R0)"},{"kind":"rule","status":"accepted","summary":"the check is the enforcement and K3's wording follows it: the @ds/figma test fails if any template names a package scope other than @<prefix>/react from kindling.config.json, and if packages/react/package.json is not named that; the check is tested against a template a rename step missed, one that names no package, and a different configured prefix"}],"open":[]} -->

**What changed.** `kickoff/13-adoption.md` K3 now names `figma/code-connect/*.figma.ts` as a place the rename step must reach. `figma/tests/drift.ts` gains `checkPackageScope`, and `figma/tests/code-connect.test.ts` runs it on every template. `figma/code-connect/README.md` lists it as part of Tier 1. `AGENTS.md` 0.1.12 → 0.1.13.

**Why.** The Code Connect templates say `import { Button, Icon } from '@ds/react'`, and R0 says a system's prefix is never hardcoded. They cannot avoid it: a template runs inside Figma and cannot read `kindling.config.json`. So a starter whose rename step misses those two files ships a fork that silently keeps someone else's package scope in every snippet Dev Mode shows. Closes the second `open` item of `kickoff-log-12`.

**How it is checked.** The expected scope is `@<prefix>/react` with `<prefix>` read from `kindling.config.json`, compared with every `@…/react` the template names (imports and header comment) and with the name in `packages/react/package.json`. Run against the real templates it is green; with `@ds/react` replaced by `@acme/react` in a template it fails with the scope named.

**Look at.** `bun run --filter @ds/figma test`, the *templates name the configured React package* block. K3 is documentation, not a script, so this check is what makes the requirement real.

**Decisions I made.** See the `decisions` array. Both are the designer's ruling; wording is mine.

**QA.** not-run — no component changed. `@ds/figma` typecheck and tests green (19/19).

**Open.** Nothing.

---

## 2026-09-19 · v0.1.12 · Split the Code Connect check into two tiers in `04` W14, `08` K14 and `12` C13

<!-- {"id":"kickoff-log-12","date":"2026-09-19","version":"0.1.12","type":"docs","by":"agent","requestedBy":"designer","specVersion":"0.1.12","qa":"not-run","breaking":false,"stories":[],"decisions":[{"kind":"rule","status":"accepted","summary":"W14, K14 and C13 no longer name `figma connect publish --dry-run` as the CI check; Code Connect is checked in two tiers -- Tier 1 (parse finds one connection per component with a spec, plus a drift test against recorded Figma properties, the spec, the glyph set and 03 N8a) is tokenless and blocking, Tier 2 (publish --dry-run) is opt-in and reports skipped, never passed, when its token is absent"},{"kind":"rule","status":"accepted","summary":"why the dry-run cannot be the blocking check: it needs a FIGMA_ACCESS_TOKEN (without one it lists the files and exits 1; with a bad one it dies on a live 403 from Figma's API), Code Connect needs a Dev or Full seat on an Organization or Enterprise plan (this file's plan has none), and templates cannot be rendered locally (only Figma Dev Mode runs them) -- a fork has no secrets, so a blocking Tier 2 would be red or absent for everyone but its author, and here it would be permanently skipped"},{"kind":"rule","status":"accepted","summary":"two table rows that name the dry-run as the CI check were reworded with the three named rules, although only W14, K14 and C13 were named -- 04 section 4's Mapping drift row and 08 section 5's Code Connect row -- because left alone they would contradict the new W14 (AGENTS.md section 9); same call as the glossary edit in kickoff-log-10"}],"open":["W13 still reads 'every Figma property maps to a prop; one with no code counterpart is drift', and C13 repeats it, but Button's State is a deliberate documentation-only variant, left unmapped and listed as such in the drift test's expectations. The rule needs the exception worded (a fourth rule that assumes a total mapping); it was not edited here","The generated templates hold the package scope literally (`import { Button, Icon } from '@ds/react'` in each template's imports), which R0 says a system's prefix should never be; a template cannot read kindling.config.json, so the K3 rename step has to cover figma/code-connect/*.figma.ts or the templates must be regenerated after it"]} -->

**What changed.** Wording, no new rule and none removed.

- `kickoff/04-workflow-figma-code.md` W14: Code Connect is checked in two tiers. **Tier 1** is tokenless and blocking: `figma connect parse` must find exactly one connection per component with a spec (a parse that finds nothing fails) and a drift test runs each template against the recorded Figma properties and compares it with the spec, the glyph set and 03 N8a. **Tier 2**, `publish --dry-run`, is opt-in, needs a token and a Dev or Full seat, and reports *skipped*, never *passed*, without the token. Neither tier renders a template, so what Dev Mode shows is reviewed by a person.
- `kickoff/08-accessibility-and-qa.md` K14 and `kickoff/12-definition-of-done.md` C13: the same two tiers in checklist form.
- `kickoff/04-workflow-figma-code.md` §4 (Mapping drift row) and `kickoff/08-accessibility-and-qa.md` §5 (Code Connect row): the two other places that named the dry-run as the CI check.
- `AGENTS.md` 0.1.11 → 0.1.12.

**Why.** The rules named `figma connect publish --dry-run` as *the* check. Measured against `@figma/code-connect` 2.0.1, it cannot be a blocking check for a fork and cannot run in this repo at all: it needs `FIGMA_ACCESS_TOKEN` (without one it prints the files it would publish and exits 1; `--skip-validation` does not help; with a bad token it dies on a live 403 because the validation is an API call), Code Connect needs a Dev or Full seat on an Organization or Enterprise plan and this file's plan has none, and there is no local evaluator, so `parse` proves a template is structurally valid and nothing here proves what Dev Mode renders. Kindling is a starter people fork and forks have no secrets. Separately, a v1 dry-run over the old files exited 0 with `[]`; that is why Tier 1 asserts the parsed count and does not trust the exit code.

**Look at.** `kickoff/04-workflow-figma-code.md` W14 and `figma/code-connect/README.md`, which spells out what each tier does and what neither can verify.

**Decisions I made.** See the `decisions` array. The two-tier model is the designer's. Rewording the two table rows too was mine; the designer upheld it on 2026-09-20 (`kickoff-log-15`), so it is *accepted*.

**Footprint.** Adding `@figma/code-connect` to the `@ds/figma` workspace brought 79 new resolved packages (jsdom, ts-morph, esbuild-wasm, zod, glob@11, ora, …) and 344 changed lines in `bun.lock`; nothing already resolved was dropped or re-versioned, top-level `typescript` still resolves 5.9.3 (6.0.3 is scoped to code-connect) and `--frozen-lockfile` passes on bun 1.3.13 and 1.4.2. The scoping report had said the footprint was only `typescript@6.0.3`; that was too small and was corrected once the install was measured. Start the next dependency decision from these numbers, not from the estimate.

**QA.** not-run — documentation. The check itself is exercised by `bun run --filter @ds/figma test`.

**Open.** W13 needs the State exception worded, and the K3 rename must reach the templates' `@ds/react` imports; see the `open` array.

---

## 2026-09-19 · v0.1.11 · Emit the Layout tokens mobile-first, and make forced `data-device` complete (kindling#2)

<!-- {"id":"kickoff-log-11","date":"2026-09-19","version":"0.1.11","type":"tokens","by":"agent","requestedBy":"designer","specVersion":"0.1.11","qa":"not-run","breaking":false,"stories":[],"decisions":[{"kind":"rule","status":"accepted","summary":"the token build now emits Layout tokens mobile-first -- :root carries the mobile values, tablet and desktop are cumulative min-width additions at 768 and 1280 -- so tokens.css agrees with 10 D1 instead of contradicting it (kindling#2); each larger mode holds only the tokens that differ from the mode one step below it"},{"kind":"rule","status":"accepted","summary":"[data-device] blocks list every token that varies across ANY pair of modes, not the diff against one neighbour -- a forced mode has to undo whichever min-width blocks the real viewport applied, and the old desktop-base layout hid a leak in the same class: forcing tablet at a mobile width resolved mobile values for seven tokens where tablet equals desktop"},{"kind":"tradeoff","status":"accepted","summary":"closing the max-width/min-width gap changes what resolves at sub-pixel widths just under a breakpoint (1279.99px now tablet, was desktop; 767.99px now mobile, was tablet) -- inherent to the requested min-width 768 / 1280 target and invisible at integer widths"},{"kind":"rule","status":"accepted","summary":"verify-device-override.mjs was rewritten rather than adjusted: its regexes and its paired-media-block assumption were built around the desktop-base emission, and left as they were they would have passed a mobile-first file for the wrong reasons; it now simulates the cascade against per-mode values read from source/layout.json and fails if nothing exercises the override"}],"open":["Button's hit-area extender used @media (max-width: 1279.98px), itself a 10 D1 violation in component CSS; it is inverted to a mobile base with a min-width: 1280px undo in the separate fix(core) commit that follows this one (button-log-4), not here"]} -->

**What changed.** `packages/tokens/scripts/build.mjs` emits the Layout tokens in `dist/tokens.css` the way 10 D1 says CSS is written. Before: `:root` carried desktop, with `@media (min-width: 0px) and (max-width: 767.98px)` and `@media (min-width: 768px) and (max-width: 1279.98px)` demoting to mobile and tablet. After: `:root` carries mobile, `@media (min-width: 768px)` adds tablet and `@media (min-width: 1280px)` adds desktop, each holding only what differs from the step below. `packages/tokens/scripts/verify-device-override.mjs` is rewritten to guard the new shape and the cascade. Nothing outside `tokens.css` changed (`tokens.ts`, `theme.css`, `typography.css`, `motion.css`, `effects.css` are byte-identical).

**Two resolved values change, which is the part to read.**

- *Forced tablet at a mobile-width viewport.* The old `:root[data-device="tablet"]` block listed only the tokens that differ from desktop, so it omitted the seven where tablet equals desktop but not mobile: `spacing/stack/sm|md|lg`, `typography/size/heading-sm|body-lg`, `typography/line-height/heading-sm|body-lg`. With a viewport under 768 px the mobile `@media` block applied and nothing overrode it, so a forced tablet rendered those seven at their **mobile** values (12/16/24, 17, 17, 22, 26). It now resolves the tablet values (16/24/32, 18, 18, 23, 27). Real Chromium confirms both the old leak and the new value. Forced mobile and forced desktop are unchanged.
- *Sub-pixel gap under each breakpoint.* `max-width: 1279.98px` beside `min-width: 1280px`-as-implied left 1279.98 to 1280 unmatched, so 1279.99 px resolved desktop values; likewise 767.99 px resolved tablet. With `min-width` steps there is no gap: they now resolve tablet and mobile. Invisible at integer widths.

Everything else is identical: 56 width × forced-device cases at integer widths, compared old against new in real Chromium across all 21 device-varying tokens, differ only in the forced-tablet-at-narrow cases above.

**Why.** kindling#2. The issue predicted the cascade outcome was equivalent either way, so it was framed as template honesty, not a bug: a starter whose stated architecture contradicts its own generated output teaches the wrong pattern. That prediction was wrong. Doing it properly showed it was not only cosmetic: desktop-as-base is what hid an incomplete forced block, so this fix changed behaviour (a latent cascade bug fixed in passing). Whoever reads this next should not assume the emission direction is behaviour-neutral.

**Look at.** `packages/tokens/dist/tokens.css` from the `/* layout — mobile (base) */` comment to the last `:root[data-device]` block. Storybook › Atoms › Button and Icon, both themes, forced desktop, tablet and mobile: pixel-identical across devices, because neither reads a device-varying token (checked: none of the 21 appears in `ds-button.ts` or `ds-icon.ts`).

**Decisions.** See the `decisions` array, all *accepted* by the designer on 2026-09-19 after the two value changes were reported and reviewed: the mobile-first emission itself, the complete forced blocks, the sub-pixel change, and rewriting the guard instead of adjusting it. The `:root[data-device]` specificity workaround is still needed after the inversion (an `@media` block adds nothing to specificity), so it stays.

**QA.** not-run — no component changed. `bun run test --force`: tokens 0 failures (device cascade 104 width × forced-device cases, 52 with a conflicting real width), core 147/147, storybook 38 + runtime 41 entries + 72/72 browser checks. The guard was mutation-tested: a forced-tablet block missing one token, a forced block at bare-attribute specificity, and a gap between tablet and desktop each fail it, and the old generated file fails it on shape and on the base values.

**Open.** Button's extender used `max-width: 1279.98px`, itself a D1 violation in component code; it is fixed in the separate `fix(core)` commit that follows.

---

## 2026-09-19 · v0.1.10 · Distinguish a public *part* from a *sub-component* in `03` N9 and `07` P-a

<!-- {"id":"kickoff-log-10","date":"2026-09-19","version":"0.1.10","type":"docs","by":"agent","requestedBy":"designer","specVersion":"0.1.10","qa":"not-run","breaking":false,"stories":[],"decisions":[{"kind":"rule","status":"accepted","summary":"03 N9, 07 P-a and the glossary's Part row now separate a public sub-component (its own element, export and eight files) from a public part of a single element (a ::part() name or named slot, no export of its own); 07 gains P-d for the latter -- the docs were written with composite components in mind, and Button's root/label/leading/trailing are anatomy of one element, so reading them as four sub-components would have meant thirty-two files for one button"},{"kind":"rule","status":"accepted","summary":"the glossary's Part row was reworded as well although the designer named only 07 P-a and 03 N9 -- left alone it would still have defined a part as 'itself a component' and contradicted the new N9 (AGENTS.md section 9: two documents must not contradict)"}],"open":["The figma-specsheet skill's references/sub-components.md is vendored from its own repo and still frames public/internal as sub-component only; it was not edited here -- it should learn the same distinction upstream"]} -->

**What changed.** Three wording edits and one added criterion; no rule was added or removed.

- `kickoff/03-naming-conventions.md` N9: a public part is now one of two things. A **sub-component** is its own element (own export, handoff frame and eight files: `ds-tabs-item`). A **public part** of a single element is anatomy a consumer may address through `::part(<name>)` or a named slot, with no export of its own (`root`, `label`, `leading`, `trailing` on `ds-button`). An **internal** part is not exposed (Button's spinner). Renaming or removing a public part or slot is a breaking change (R22), as promoting internal → public already was.
- `kickoff/07-acceptance-criteria-template.md` §4.7: P-a now applies to sub-components only; new **P-d** covers a public part of one element (*addressable as `::part(<name>)` or `slot="<name>"`, internal anatomy not exposed*).
- `kickoff/02-glossary.md`, *Part* row: same distinction, so it stops defining a part as "itself a component".
- `AGENTS.md` 0.1.9 → 0.1.10.

**Why.** Building Button found that P-a and N9 were written for composite components. The spec marks `root`, `label`, `leading` and `trailing` public; read literally, that is four exports and thirty-two files for one button. The build read them as a `::part()` / named-slot surface and tested that reading (`button-cmp-1`); the designer upheld it and asked for the docs to say so, so the next component with named slots does not have to rediscover it.

**Look at.** `kickoff/03-naming-conventions.md` N9; `kickoff/07-acceptance-criteria-template.md` P-a and P-d.

**Decisions I made.** Two, both *rule, accepted*, in the `decisions` array: the wording itself (the designer's ruling), and the glossary edit, which was not asked for but would otherwise have contradicted N9.

**QA.** not-run — documentation. Button's `button-cmp-1` already tests the P-d reading.

**Open.** The vendored `figma-specsheet` skill (`references/sub-components.md`) still speaks only of sub-components; it belongs to its own repo, so it was not touched.

---

## 2026-09-19 · v0.1.9 · Correct `07` T-c: the spinner follows the shipped `ds-icon` loader (`duration/loop` + `easing/linear`), and stops under reduced motion

<!-- {"id":"kickoff-log-9","date":"2026-09-19","version":"0.1.9","type":"docs","by":"agent","requestedBy":"designer","specVersion":"0.1.9","qa":"not-run","breaking":false,"stories":[],"decisions":[{"kind":"rule","status":"accepted","summary":"07 T-c now says the loading spinner animates with duration/loop and easing/linear looped, and that under reduced motion the rotation stops and the static glyph remains (09 M12) -- the doc was stale against the shipped ds-icon loader, and Button's spinner is a ds-icon, so the same glyph must not spin at two speeds depending on which component renders it; the old 'pulses opacity' half was also internally impossible, because duration/loop resolves to 0 under reduced motion and leaves no duration to pulse over"}],"open":["Whether Button's leading/trailing icons should swap sides under dir=rtl is undecided; the Button spec's RTL/responsive decision stays marked taste/unreviewed until someone rules on it"]} -->

**What changed.** One line in `kickoff/07-acceptance-criteria-template.md` §4.3, criterion **T-c**. Before: *the spinner animates with `duration/slow` looped; under reduced motion it pulses opacity instead.* After: *the spinner animates with `duration/loop` and `easing/linear` looped; under reduced motion the rotation stops and the static glyph remains (09 M12).* `AGENTS.md` goes 0.1.8 → 0.1.9.

**Why.** Button's spinner is a `ds-icon` in its loading state, and Icon already ships `duration/loop` + `easing/linear` (`ds-icon.ts`). T-c was the stale side: the same glyph turning at two different speeds depending on which component renders it is exactly the drift a design system exists to prevent, and the component that ships is stronger evidence of intent than a doc line nobody had exercised. The designer chose to change T-c, not Icon or Button.

**The reduced-motion half is the one to guard.** "Pulses opacity" sounds like a reasonable reduced-motion affordance until you notice that `duration/loop` resolves to **0** under reduced motion (`motion.json`, and `ds-icon.ts` says the same in a comment) — there is no duration left to pulse over. So it was not merely inconsistent with the other sources; it was impossible. Every other source agrees the spinner stops: the token description, the shipped Icon, Button's approved `a11y.reducedMotion`, and 09 §4 ("static indicator preferred"). The pulse wording looks lifted from 09's *skeleton* row. Do not reintroduce a pulse here.

**Look at.** `kickoff/07-acceptance-criteria-template.md` line 80 (T-c). `kickoff/09-motion-guide.md` §4 reduced-motion table and M12 (unchanged, and consistent with the new wording).

**Decisions I made.** None beyond the designer's; wording is the designer-approved text verbatim. Recorded as *rule, accepted*.

**QA.** not-run — a documentation change. No other line in 07 or 09 referenced the spinner's duration or its reduced-motion behaviour, so nothing else needed reconciling.

**Open.** Whether Button's leading/trailing icons should swap under `dir=rtl` is still undecided; the RTL/responsive `taste` decision in Button's mini-log stays `unreviewed` on purpose ("upheld" is not "reviewed").

---

## 2026-09-19 · v0.1.8 · Extend `component-spec.schema.json` so the spec can carry the ARIA state contract, the focus-ring note and a target-size nuance

<!-- {"id":"kickoff-log-8","date":"2026-09-19","version":"0.1.8","type":"spec","by":"agent","requestedBy":"designer","specVersion":"0.1.8","qa":"not-run","breaking":false,"stories":[],"decisions":[{"kind":"rule","status":"accepted","summary":"extended the schema with optional a11y.states, a11y.focus.ring and an integer-or-{min,note} a11y.targetSize instead of trimming Button's spec block to fit -- R8 requires aria-disabled (not the disabled attribute) precisely to keep keyboard focus, so a spec format that cannot state that contract would quietly delete the accessibility requirements at the step meant to validate them"}],"open":["Known limitation: the spec block's `slots` list (e.g. the `default` slot and `accepts: Icon`) has no home in component-spec.schema.json, so it does not survive into the emitted spec JSON -- decide later whether `slots` earns a schema key or anatomy[] should absorb it"]} -->

**What changed.** `kickoff/schemas/component-spec.schema.json` gains three optional keys under `a11y`, and one existing key is widened:

- `a11y.states` — string. The ARIA state contract: which attribute each state sets (`aria-disabled`, `aria-busy`, `aria-hidden`).
- `a11y.focus.ring` — string. How the focus indicator is drawn (the double ring of 05 F13a).
- `a11y.targetSize` — was a bare integer (≥ 24); now an integer **or** `{ "min": integer ≥ 24, "note": string }`, so "44, and `sm` renders 32 visual + extender (05 F28)" survives as structured data instead of prose.

All three are optional and the integer form of `targetSize` is unchanged, so every existing spec stays valid. `kickoff/06-component-spec-template.md`'s `a11y` mapping row is updated to name them.

**Why.** Requested via `.bus/to-code.md`. Button's `08 · Spec` block states all three, and the Read validation found the schema had nowhere to put them (`additionalProperties: false`) — the alternative was trimming the block. The designer chose to extend: R8 requires `aria-disabled` rather than the HTML `disabled` attribute specifically to preserve keyboard focus, so a spec format unable to state that contract would drop the rule it exists to enforce, at exactly the step meant to validate it. Every component after Button now has a real place to put this.

**Look at.** `kickoff/schemas/component-spec.schema.json` (`a11y` → `focus.ring`, `states`, `targetSize`). `kickoff/06-component-spec-template.md` (mapping table, `a11y` row).

**Decisions I made.** None beyond the designer's; the shapes follow the Button block as authored — `states` and `ring` are strings because the block carries them as strings, and `targetSize` requires both `min` and `note` so the object form can never be a bare number in disguise. Recorded as *rule, accepted*.

**QA.** not-run — a schema/rules change, not a component change. Verified with ajv 8.18 (draft 2020-12, strict): `packages/core/src/icon/icon.spec.json` still validates unchanged; both `targetSize` forms and the new `a11y` keys validate; `{min}` without `note`, `min < 24`, a string, an extra key, and an object `states` are all rejected.

**Open.** Known limitation, logged not fixed: the spec block's `slots` list (Button's `default` slot and `accepts: Icon`) has no home in `component-spec.schema.json`, so it does not survive into the emitted spec JSON. Read maps `parts[]` → `anatomy[]` (part, role, slot, optional), which carries the slot *names* but not what a slot accepts. Later decision: either `slots` earns a schema key, or `anatomy[]` absorbs it.

---

## 2026-09-19 · v0.1.7 · Complete the Figma push round-trip; rebind Button's disabled foreground to `color.foreground.disabled`

<!-- {"id":"kickoff-log-7","date":"2026-09-19","version":"0.1.7","type":"tokens","by":"agent","requestedBy":"designer","specVersion":"0.1.7","qa":"not-run","breaking":false,"stories":["Foundations/Colors"],"decisions":[{"kind":"rule","status":"accepted","summary":"button/foreground/{primary,secondary}/disabled now follow color.foreground.disabled instead of color.foreground.inverse -- Figma's live Component collection already bound both this way, matching ghost and outline, so the repo's inverse binding (unchanged since the first scaffold commit) was the stale side, not Figma's"}],"open":[]} -->

**What changed.** Two things landed in the same sync, per `.bus/to-code.md`'s queued approvals:

1. `color/foreground/subtle` (light, `#6a6f76`) and `color/foreground/disabled` (dark, `#62666c`) — the two F5b exceptions from v0.1.4 and v0.1.6 — are now genuinely sourced from Figma's Semantic collection rather than surviving only as a local hand-edit. Alfredo pushed both raw values to Figma directly; this sync confirms the round-trip: `semantic.json` comes back with the same values, `$extensions.kindling.note` is gone (Figma has no such field — the intended, documented tradeoff of the note-conflict guard shipped in the prior commit), and the guard stayed silent because incoming now matches what the note recorded.
2. `button/foreground/{primary,secondary}/disabled` rebind from `{color.foreground.inverse}` to `{color.foreground.disabled}`, matching Figma's live Component collection. The repo had held `inverse` since the very first scaffold commit and had never been touched since; `ghost` and `outline` already used `disabled` in both places, so Figma's binding was the consistent one across all four variants and the repo was the stale side, not Figma.

Also picked up in the same sync, both harmless: `easing/linear`'s description gained two words ("is what stops it") — Figma's own field overwriting a slightly different local wording — and a real bug fix in the sync tooling itself (`read-variables.js`'s `conv()` didn't recognise Figma's `{color: VARIABLE_ALIAS, opacity: N}` shape for alpha/composite colors, producing `#NaNNaNNaN` for all 21 `color/transparent` + `color/alpha/*` primitives; fixed to emit the existing `EXPR:COMPOSE_COLOR:{base},<opacity%>` form, verified against a live Figma re-read and a byte-identical round-trip against all 21 tokens — committed separately as tooling, not a token change).

**Why.** Requested via `.bus/to-code.md`: the Figma push (approved earlier, landed by Cowork directly against the design file) needed its sync/verify half completed, and Alfredo separately decided the Button foreground-disabled question in Figma's favor once the inconsistency surfaced.

**Look at.** `packages/tokens/source/semantic.json` (`color.foreground.subtle` light, `color.foreground.disabled` dark — values unchanged, `note` extension removed). `packages/tokens/source/component.json` (`button.foreground.primary.disabled`, `button.foreground.secondary.disabled`). `packages/tokens/source/motion.json` (`easing.linear` description). `.claude/skills/sync-figma-tokens/scripts/read-variables.js` (separate commit).

**Decisions I made.** The rebinding decision itself was Alfredo's (`.bus/to-code.md`, "(b) decided — Figma is right, rebind the repo"), not mine — recorded here as the reasoning that produced it, not as independent judgement.

**Tokens.** `button/foreground/primary/disabled`: `{color.foreground.inverse}` → `{color.foreground.disabled}`. `button/foreground/secondary/disabled`: same change. `color/foreground/subtle` (light) and `color/foreground/disabled` (dark): values unchanged, now Figma-sourced.

**QA.** not-run — Button has no code yet (`packages/core` has no button directory); nothing consumes this binding to test against.

**Open.** F12a re-checked after rebuild: still 0 failures — the band was computed assuming disabled text on `action/*/disabled` fills is `foreground/disabled`, and primary/secondary are now actually bound that way, so the validator and the (future) component finally agree.

## 2026-09-17 · v0.1.6 · Fix dark `foreground/disabled`'s sub-1.5:1 floor misses; promote F12a's disabled band from warning to failure

<!-- {"id":"kickoff-log-6","date":"2026-09-17","version":"0.1.6","type":"a11y","by":"agent","requestedBy":"designer","specVersion":"0.1.6","qa":"not-run","breaking":false,"stories":["Foundations/Colors"],"decisions":[{"kind":"rule","status":"accepted","summary":"color/foreground/disabled (dark) is a raw hex value, not a primitive alias -- a deliberate, designer-directed F5b exception, because no gray ramp step lands inside the [1.5, 3]:1 band every disabled surface needs; the value is the midpoint of that band (OKLab a/b held fixed, L centred) rather than the nearest edge, on the designer's explicit instruction that minimality buys nothing on a single already-committed token and costs robustness"},{"kind":"rule","status":"accepted","summary":"F12a's disabled-contrast band (1.5-3:1) is promoted from a warning to a build failure on both bounds, and its surface set widens from background/default + action/*/disabled to also include background/subtle and background/muted -- a warning that sat unread (action/primary/disabled at 1.42:1) is the same as no check"}],"open":[]} -->

**What changed.** `color/foreground/disabled` (dark) was `gray/700` (`#575b61`), which sat under F12a's 1.5:1 floor against four of the eight disabled surfaces the sync already checked: `action/primary/disabled` (1.42:1), `action/success/disabled` (1.34:1), `action/warning/disabled` (1.43:1), `action/info/disabled` (1.39:1) — all warnings, none acted on. Widening the surface set to match F12a's actual promise ("every surface it can land on") added a fifth miss the old 8-surface check couldn't see: `background/muted` at 1.41:1.

Checked the gray ramp for a step that clears the whole band first, before computing anything: `gray/700` (`#575b61`, relative luminance 0.1037) is under the floor; `gray/600` (`#6d7279`, luminance 0.1667) clears the floor everywhere but breaks the 3:1 ceiling against `background/default` (2.99:1 → over). Neither existing step lands inside `[1.5, 3]:1` for every surface — the ramp's granularity is too coarse here, same category of gap as v0.1.4's `foreground/subtle` fix.

Computed the valid window directly: holding `gray/700`'s OKLab `a`/`b` fixed and moving `L` only, enumerated every distinct sRGB hex reachable across the range and kept the contiguous run where all ten surfaces (`background/default`, `background/subtle`, `background/muted`, and the seven `action/<intent>/disabled` fills) stay inside `[1.5, 3]:1`. Floor edge: `#5e6369` (`L` 0.4964, luminance 0.1232) — `background/muted` 1.588:1, `success/disabled` 1.511:1. Ceiling edge: `#656970` (`L` 0.5205, luminance 0.1404) — `background/default` 2.988:1. An initial proposal took the floor edge (smallest move off `gray/700`); the designer rejected minimality here specifically — it's one token either way, so "smallest move" buys nothing and only produces a lopsided result (`success/disabled` 0.011:1 of floor margin against `background/default`'s 0.281:1 of ceiling margin), fragile to the next intent added. Recomputed the midpoint of the same window: `L` 0.5073 (luminance 0.1318), which resolves to `#62666c`. All ten ratios at the midpoint:

| Surface | Contrast |
|---|---|
| `background/default` | 2.85:1 |
| `background/subtle` | 2.27:1 |
| `background/muted` | 1.67:1 |
| `action/primary/disabled` | 1.68:1 |
| `action/secondary/disabled` | 2.27:1 |
| `action/danger/disabled` | 1.79:1 |
| `action/success/disabled` | 1.59:1 |
| `action/warning/disabled` | 1.69:1 |
| `action/info/disabled` | 1.64:1 |
| `action/neutral/disabled` | 2.27:1 |

No gray ramp step lands at `L` 0.5073, so this is a deliberate, explicit F5b exception, recorded on the token via `$extensions.kindling.note` (same category of move as v0.1.4's `foreground/subtle` fix). Light `foreground/disabled` (`gray/400`) already sits inside the band against all ten surfaces (1.67–2.06:1) and is unchanged.

With every pair inside the band, F12a's check is promoted from `warn` to `fail` on both bounds in `validate.mjs`, and its surface set is widened to the ten above (previously eight; `background/subtle` and `background/muted` were the gap). A warning that sits unread is the same as no check — `action/primary/disabled` at 1.42:1 shipped unnoticed until Button's disabled fills were about to make it visible; now a future intent added outside the window fails the build immediately instead of waiting for a component to expose it.

**Why.** Requested via `.bus/to-code.md` (F5b exception approved in direction; midpoint over floor-edge on the designer's explicit correction — see the entry for the exact reasoning) as a follow-up to v0.1.5, which fixed the *element*-scoping question but left the *value* itself — the sub-1.5:1 floor misses `validate.mjs` had been warning about since before v0.1.4 — unresolved.

**Look at.** `packages/tokens/source/semantic.json` (`color.foreground.disabled`, dark). `packages/tokens/scripts/validate.mjs` (F12a: `warn` → `fail`, surface set widened). `kickoff/05-foundations.md` (F12a, F14a).

**Decisions I made.** Both listed in the front-matter `decisions` field — the F5b exception and the warn→fail promotion — are *rule, accepted*, made against the designer's explicit instructions in this task (`.bus/to-code.md`), not independent judgement calls. The midpoint-over-floor-edge correction itself was the designer's, not mine — recorded here as the reasoning that produced the shipped value, not as something I decided.

**Tokens.** `color/foreground/disabled` (dark): `{primitive.color.gray.700}` → `#62666c` (raw value). Light unchanged.

**QA.** not-run — a token-value and validation-rule change, not a component change; no `<name>.qa.md` applies.

**Open.** A specsheet audit was requested as the last step of this task but has no real target yet: Icon (the only shipped component) has no disabled state of its own (`icon.ac.md` icon-int-1: "the placing control owns hover/focus/active/disabled"), and Button — the component that will actually consume `foreground/disabled` and `action/*/disabled` — hasn't been built. Flagged in `.bus/to-cowork.md` rather than run against nothing.

---

## 2026-09-12 · v0.1.5 · State F12a's disabled-contrast exemption as element-scoped, not token-scoped; fix the Foundations/Colors demo bug it explained
<!-- {"id":"kickoff-log-5","date":"2026-09-12","version":"0.1.5","type":"a11y","by":"agent","requestedBy":"designer","specVersion":"0.1.5","qa":"not-run","breaking":false,"stories":["Foundations/Colors"],"decisions":[{"kind":"rule","status":"accepted","summary":"F12a and 08 K3 now state explicitly that the SC 1.4.3 disabled-text exemption belongs to the element (via aria-disabled=\"true\" or native disabled), not the token -- a checker grants it only when the attribute is actually present"}],"open":[]} -->

**What changed.** Foundations/Colors' Action-states table still failed axe's `color-contrast` rule on every disabled-state cell after the v0.1.4 token fix landed. Traced to a real, narrow cause: the demo renders `foreground/disabled` on a plain `<div>` with no `disabled`/`aria-disabled` attribute at all, so axe-core has no way to know the element represents disabled state and correctly (per WCAG) declines to exempt it from 1.4.3. Confirmed axe-core already implements this exemption precisely and narrowly — its `color-contrast` rule's own `matches` gate skips any element for which the shared `isDisabled()` commons check returns true (native `disabled` on form elements, or `aria-disabled="true"` on anything, checked up the ancestor chain) — this has shipped in axe-core since 2016 (dequelabs/axe-core#95); nothing needed configuring. An initial attempt to verify this empirically was itself wrong: `${st === 'disabled' ? 'aria-disabled="true"' : ''}` spliced into a Lit `html\`\`` template does not render as an attribute (Lit only binds `${}` inside a fixed attribute's value, not as raw template text), so the first test silently exercised markup identical to the unfixed original and appeared to show axe ignoring `aria-disabled`. Corrected to `aria-disabled="${st === 'disabled' ? 'true' : 'false'}"`, confirmed the attribute actually renders in real output, and confirmed axe passes clean: 10/10 suites, 18/18 tests.

F12a (05-foundations.md) and K3 (08-accessibility-and-qa.md) now state this explicitly and checkably: the exemption is the element's, not the token's, and a disabled-state element must carry the attribute for any checker to grant it. K3 cross-references 07 I-f as the durable, testable guard for real components (already required, already asserts `aria-disabled="true"` is exposed) and notes that hand-authored Foundations stories get no such AC automatically and need the attribute added by hand for the same reason.

**Why.** The token fix alone couldn't resolve this — the gap was in the demo's markup, not any token value, and it would have recurred identically on Button's own Overview story (which does carry `aria-disabled` per R8) if the underlying mechanism weren't understood and stated as a rule first.

**Look at.** `kickoff/05-foundations.md` (F12a). `kickoff/08-accessibility-and-qa.md` (K3, §3 note). `apps/storybook/stories/foundations/Colors.stories.ts` (Action table, `aria-disabled` binding).

**Decisions I made.** Stated in the front-matter `decisions` field — *rule, accepted*, made against the designer's explicit instruction, not independent judgement.

**Tokens.** None changed in this entry.

**QA.** not-run — a demo/docs fix and a rules clarification, not a component change; no `<name>.qa.md` applies.

**Open.** None.

---

## 2026-09-12 · v0.1.4 · Fix `color/foreground/subtle`'s contrast gap; state F8's ramp targets as a tolerance, not an exact value
<!-- {"id":"kickoff-log-4","date":"2026-09-12","version":"0.1.4","type":"fix","by":"agent","requestedBy":"designer","specVersion":"0.1.4","qa":"not-run","breaking":false,"stories":[],"decisions":[{"kind":"rule","status":"accepted","summary":"color/foreground/subtle (light) is a raw hex value, not a primitive alias -- a deliberate, designer-directed F5b exception, because no gray ramp step lands at the lightness this pairing needs without colliding with foreground/muted"},{"kind":"rule","status":"accepted","summary":"F10 narrowed: foreground/subtle is guaranteed against background/default and background/subtle only, not background/muted -- the gap is covered by verify-story-runtime.mjs's real-page axe run instead of the token-pair matrix"},{"kind":"rule","status":"accepted","summary":"F8's per-step lightness targets are now stated as nominal with a ±0.045 OKLab L tolerance, derived from the largest deviation actually observed across all six hues (green/400, Δ0.0406) rather than assumed exact"}],"open":[]} -->

**What changed.** `color/foreground/subtle` failed 4.5:1 against `background/subtle` (4.32:1, both modes were checked, only light failed) and `background/muted` (3.83:1 light, 4.47:1 dark) — the three failures the F10 coverage-gap closure (v0.1.3) surfaced. Investigated four resolution options before touching anything:

- **Move `background/muted` instead** — computed and rejected: the adjacent lighter primitive step collides exactly with `background/subtle`'s (light) or `background/strong`'s (dark) current value, doesn't clear the light failure it targets (stays at 4.315), and makes the dark failure worse (4.472 → 3.174) while introducing a new `foreground/muted`-on-`muted` failure.
- **Fix the ramp generator** — there is no generator to fix. `packages/tokens/source/primitives.json` stores raw hex, sourced from Figma (R3); `build.mjs` does no OKLCH conversion at all. Checked whether the ramp's actual OKLab lightness matches F8's stated targets anyway: it doesn't, by a small but real and strikingly consistent margin across all six hues (worst case ≈ 0.04 at step 400, tight clustering per step). Computed what snapping the whole relevant sub-ramp to F8's exact targets would do to the failing pairings: it doesn't clear light `subtle`-on-`subtle` (4.428, still under 4.5) and makes dark `subtle`-on-`muted` worse (4.067) — a real, separate, larger issue, but not one that resolves this decision on its own.
- **Permitted-pairing matrix (chosen)** — `foreground/subtle` is guaranteed against `background/default` and `background/subtle` only; `background/muted` (lightest foreground on darkest same-mode surface, the worst cell in the matrix) is explicitly not promised, matching how F12 already declines to promise `subtle`/`muted` text on `strong`/`inverse`. A full-codebase audit of every current `foreground/subtle` usage found none on `background/muted` today, so this costs nothing in existing-usage migration. The gap it reopens (nothing stops a *future* usage from putting `subtle` text on `muted`) is covered by `verify-story-runtime.mjs`, which runs axe against real rendered pages regardless of what the token matrix promises — token validation guarantees the pairings that exist; runtime axe catches the usages that don't respect them.

With `background/muted` out of scope, light `foreground/subtle` needed only a small nudge (not the larger one required to also clear `muted`): `#6d7279` → `#6a6f76` (light only; dark `#adb1b8` already clears both required backgrounds and is unchanged). No gray ramp step lands there, so this is a deliberate, explicit exception to F5b (semantic tokens alias a primitive) — recorded directly on the token via `$extensions.kindling.note`, same category of move as the earlier `motion.json` precedent.

Separately: closing the coverage gap in v0.1.3 raised a real question — does the ramp's *actual* OKLab lightness match F8's *stated* targets? Checked all six hues at all twelve steps: it doesn't, consistently, by up to ≈0.04. Confirmed this is not a code bug (no generator exists to have one) and not per-hue hand-tuning (the deviation is nearly identical across all six hues at each step — one conversion-methodology difference applied uniformly, not six independent decisions). F8 now states its targets as nominal with a stated tolerance (±0.045 OKLab L, derived from the largest deviation actually observed) rather than implying exact agreement; `validate.mjs` asserts every primitive against it, so a genuinely wrong future step (wrong ramp position, fat-fingered value) still gets caught while a conversion difference doesn't produce a permanent false alarm.

**Why.** Requested as the resolution to v0.1.3's open item, with an explicit gate: report the mechanism options and the exact before/after numbers before writing anything. Four separate lines of investigation (background-side move, generator fix, ramp-accuracy check, and the actual token fix) each needed real computed numbers rather than assumption before the decision was safe to make.

**Look at.** `packages/tokens/source/semantic.json` (`color.foreground.subtle`). `packages/tokens/scripts/validate.mjs` (F10 narrowing, new OKLab-tolerance check). `kickoff/05-foundations.md` (F8, F10). `apps/storybook/scripts/verify-story-runtime.mjs` (the runtime coverage this option now relies on, already shipped in v0.1.3's work).

**Decisions I made.** All three listed in the front-matter `decisions` field — bypassing F5b for this one token, narrowing F10's promise, and restating F8 as a tolerance — are *rule, accepted*, made against the designer's explicit instructions in this task, not independent judgement calls.

**Tokens.** `color/foreground/subtle` (light): `{primitive.color.gray.600}` → `#6a6f76` (raw value). Dark unchanged.

**QA.** not-run — this is a rules/token-value change, not a component change; no `<name>.qa.md` applies.

**Open.** The ramp-wide OKLab drift documented here is now tolerated, not fixed — a Figma-side ramp retune (or a `primitives.json` exception) that brings the ramp closer to F8's nominal targets is a legitimate future improvement, but isn't required by anything currently failing.

---

## 2026-09-11 · v0.1.3 · Close the F10/F11/F12a coverage gap the a11y CI gate found; fix the false-affordance eyebrow and the Foundations/Colors demo bugs it flagged
<!-- {"id":"kickoff-log-3","date":"2026-09-11","version":"0.1.3","type":"fix","by":"agent","requestedBy":"designer","specVersion":"0.1.3","qa":"not-run","breaking":false,"stories":["Foundations/Colors","Foundations/Typography"],"decisions":[{"kind":"rule","status":"accepted","summary":"F14a's coloured-intent disabled fills now specify foreground/disabled, not foreground/inverse — the documented pairing was the actual source of a 1.21:1 violation, not just an implementation bug"},{"kind":"rule","status":"accepted","summary":"F11 folded into F10: foreground/subtle is now checked against every background/* it may sit on, not background/default alone"}],"open":["packages/tokens/source/semantic.json's color/foreground/subtle is still under 4.5:1 against background/subtle and background/muted in both modes — a token-level fix is scoped and reported separately, held for designer sign-off before it lands"]} -->

**What changed.** The real `@storybook/test-runner` a11y gate (12 C20–C27) found four live WCAG 1.4.3 violations; each traced to a distinct root cause, fixed here, plus the enforcement gap that let all four ship unflagged:

- `ds-doc-hero`'s `.eyebrow` and `Typography.stories.ts`'s hand-written "Kindling" label both coloured a static text label with `action/primary/default` — an actionable-surface token on non-interactive text, a false affordance independent of the ratio. Both now use `foreground/muted`.
- `Colors.stories.ts`'s foreground-ramp demo rendered `foreground/disabled` as full-contrast sample text, the one ramp step SC 1.4.3 exempts and that is deliberately calibrated to fail a contrast check. It now renders as a swatch (name + value, no sample text), same convention as the Overlay/Shadow cards — visible in Foundations without claiming to be readable body text.
- `Colors.stories.ts`'s Action-states table picked text colour by intent first and state second, so every coloured intent's `disabled` cell got `foreground/inverse` (tuned for the saturated `default`/`hover`/`active` fills) instead of `foreground/disabled`, scoring as low as 1.21:1. State now decides first, for every intent — this exposed that the *documented* pairing (05 F14a) was wrong, not just the demo, so F14a, F12a and the §2.2 disabled paragraph are corrected to specify `foreground/disabled` on every `action/<intent>/disabled` fill.
- `validate.mjs`'s F10/F11 only ever checked `foreground/subtle` against `background/default`; folding F11 into an expanded F10 (every foreground emphasis step against every background/* it's permitted to sit on) immediately surfaced that `foreground/subtle` also fails `background/subtle` (4.32:1) and `background/muted` (3.83:1 light, 4.47:1 dark) — three real failures the old coverage never saw. F12a's disabled-text floor check is swept across every `action/<intent>/disabled` fill, not just `background/default`, and gains a `< 1.5:1` illegibility warning (no rule sets this floor yet, so it warns rather than fails).

**Why.** Requested after reviewing the CI gate's first real findings: each violation had a distinct, principled fix rather than a shared one, and the validator gap mattered immediately because Button — next in the build queue — ships `action/*/disabled` fills and would otherwise repeat the same undefined, unvalidated pairing.

**Look at.** `packages/docs-kit/src/hero/ds-doc-hero.ts` (`.eyebrow`). `apps/storybook/stories/foundations/Typography.stories.ts` (Paragraph section) and `Colors.stories.ts` (Emphasis ramp — foreground; Action table). `packages/tokens/scripts/validate.mjs` (F10/F11 fold, F12a sweep). `kickoff/05-foundations.md` §2.2 and F10–F12a, F14a.

**Decisions I made.** Corrected F14a's documented text pairing (`foreground/disabled`, not `foreground/inverse`, on coloured disabled fills) rather than leaving the demo fix as a one-off patch over a still-wrong rule — *rule, accepted*, since the demo bug and the doc's own prose were the same bug. Folded F11 into F10 rather than adding a fourth near-duplicate rule number — *rule, accepted*.

**Tokens.** No token values changed in this entry. `color/foreground/subtle`'s lightness is a known, scoped, separate follow-up — see Open.

**QA.** not-run — this is a rules/validator/demo-code change, not a new component; no `<name>.qa.md` applies.

**Open.** `color/foreground/subtle` (`packages/tokens/source/semantic.json`) is still under 4.5:1 against `background/subtle` and `background/muted` in both modes. `@ds/tokens`'s test script now fails on this (expected — the coverage gap is closed) until the token itself is adjusted; reported to the designer separately for sign-off on the value and the mechanism before it lands, per AGENTS.md R3.

---

## 2026-09-10 · v0.1.2 · State the Docs/autodocs convention explicitly (03 §3 N13a); drop the stray `autodocs` tag from Icon
<!-- {"id":"kickoff-log-2","date":"2026-09-10","version":"0.1.2","type":"fix","by":"agent","requestedBy":"designer","specVersion":"0.1.2","qa":"not-run","breaking":false,"stories":[],"decisions":[{"kind":"taste","status":"unreviewed","summary":"used fix(skills) rather than chore(skills) for the commit type — this corrects a defect in the documented convention that produced a real, repo-breaking bug (Storybook refused to index), not a behavior-neutral tooling change"}],"open":[]} -->

**What changed.** `kickoff/03-naming-conventions.md` §3 gains N13a: Docs is generated from `<name>.mdx`, never from a CSF `tags: ['autodocs']` — the two conflict and Storybook refuses to index the whole project, not just that component. `packages/core/src/icon/icon.stories.ts`'s stray `autodocs` tag (the actual cause of the failure) is removed, folded into the `feat(core)` commit that added Icon.

**Why.** Storybook failed to start the first time it ever loaded `icon.mdx` and `icon.stories.ts` together — the colocated-stories glob (this file's previous entry's sibling `chore(storybook)` commit) was the first thing to read both files as one component, and `tags: ['autodocs']` on the CSF collided with the hand-authored `<Meta of={...}/>` in the MDX. The convention was already implied (§3's story-order table says "Docs ← generated from `<name>.mdx`") but never stated as a rule forbidding the tag, so nothing caught it when the tag was added by mistake while building Icon. DoD C17 requires the Docs page to carry purpose, usage, do/don't, a props table, an a11y summary and the mini log — autodocs cannot produce any of that from a CSF file alone, so it was never the intended pattern to begin with.

**Look at.** `kickoff/03-naming-conventions.md` §3 (N13a). `packages/core/src/icon/icon.stories.ts` (tag removed). `.claude/skills/build-figma-component/SKILL.md` and `read-figma-component/SKILL.md` checked for the same assumption — both are Phase 2 stubs that already point to "03 §3" as the source of truth for story conventions, so neither needed its own template text changed; N13a is the single place this is now enforced for every future component.

**Decisions I made.** Used `fix(skills)` rather than `chore(skills)` for the commit type — *taste, unreviewed*.

**QA.** not-run — this is a rules/docs change, not a component change; no `<name>.qa.md` applies.

**Open.** None.

---

## 2026-09-09 · v0.1.1 · Loosen `component-spec.schema.json`'s a11y pattern regex to accept APG `practices/` URLs
<!-- {"id":"kickoff-log-1","date":"2026-09-09","version":"0.1.1","type":"fix","by":"agent","requestedBy":"agent","specVersion":"0.1.1","qa":"not-run","breaking":false,"stories":[],"decisions":[{"kind":"rule","status":"accepted","summary":"broadened the regex to accept W3C APG practices/ URLs instead of forcing Icon's spec onto a patterns/ URL that doesn't describe what it does — accessible-name guidance is a practice page, not a widget pattern"}],"open":[]} -->

**What changed.** `kickoff/schemas/component-spec.schema.json`'s `a11y.pattern` regex now accepts `https://www.w3.org/WAI/ARIA/apg/(patterns|practices)/...`, not only `apg/patterns/...`.

**Why.** Building Icon (`packages/core/src/icon/icon.spec.json`), its `a11y.pattern` cites the W3C APG's *Accessible Name and Description* guidance, which lives under `apg/practices/names-and-descriptions/` — that's general practice guidance, not a widget pattern, so the W3C's own URL structure never put it under `patterns/`. The old regex rejected this real, correct URL.

**Look at.** `kickoff/schemas/component-spec.schema.json` (`$defs` → the `a11y.pattern` property). `packages/core/src/icon/icon.spec.json` (`a11y.pattern`) is the spec that first exercised this.

**Decisions I made.** Broadened the schema rather than rewriting Icon's spec to cite a `patterns/` URL that doesn't match what Icon's accessibility guidance actually is — *rule, accepted*.

**QA.** not-run — this is a schema/rules change, not a component change; no `<name>.qa.md` applies.

**Open.** None.
