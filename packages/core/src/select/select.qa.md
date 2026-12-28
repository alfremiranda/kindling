---
component: select
specVersion: 0.2.0
run: "2026-12-28T22:30:00Z"
trigger: change
verdict: pass-with-improvements
automated:
  tests: 1558/1558
  axe: 0
  contrast: pass
  tokens: pass
  modes: pass
  devices: pass
  reducedMotion: pass
  codeConnect: pass
manual: [screen-reader, visual-matrix, keyboard-review, live-site]
aiLook: { hits: 0, verdict: pass, codes: [] }
dod: [C7, C8, C9, C10, C11, C14, C15, C17, C18, C19, C20, C22, C23, C25, C26, C27, C30, C31, C32, C33]
artifacts:
  - artifacts/visual-overview-light-desktop.png
  - artifacts/visual-overview-light-tablet.png
  - artifacts/visual-overview-light-mobile.png
  - artifacts/visual-overview-dark-desktop.png
  - artifacts/visual-overview-dark-tablet.png
  - artifacts/visual-overview-dark-mobile.png
  - artifacts/visual-overview-reduced-motion.png
  - artifacts/visual-playground-zoom200.png
  - artifacts/visual-playground-320.png
  - artifacts/visual-summary.json
  - artifacts/visual-filled-vs-empty-light.png
  - artifacts/visual-filled-vs-empty-dark.png
  - artifacts/visual-text-zoom-100.png
  - artifacts/visual-text-zoom-200.png
  - artifacts/select-computed-measurements.txt
  - artifacts/keyboard-select-playground.txt
  - artifacts/ax-tree-all-stories.json
  - artifacts/browser-battery-select.txt
  - artifacts/select-overview-measurements.txt
  - artifacts/mutation-select-run3.txt
  - artifacts/visual-overview-light-320.png
  - artifacts/visual-overview-dark-320.png
  - artifacts/select-hover-fill-measurements.txt
  - artifacts/visual-hover-fill-light-rest.png
  - artifacts/visual-hover-fill-light-hover.png
  - artifacts/visual-hover-fill-dark-rest.png
  - artifacts/visual-hover-fill-dark-hover.png
findings:
  - id: select-qa-1
    type: improvement
    category: rule
    source: "judgement · build request"
    observed: "The build request said the options go through the default slot. In Chromium 153 slotted options project nothing into a native select, so a slot renders an empty control. ds-select clones the host's option / optgroup children into the shadow select and keeps them in sync with a MutationObserver. The consumer API is the one asked for (options as children of the element); only the mechanism differs."
    expected: "The guardrail names a mechanism that works."
    fix: "Reword the guardrail wherever it says the options are slotted (component-guardrails and 07's slot pattern) to say the children are mirrored, and why. Cost of mirroring: a one-frame delay after a child changes, and option elements the consumer holds a reference to are not the ones the user sees."
    ac: [select-cmp-2]
    where: { file: "packages/core/src/select/ds-select.ts" }
  - id: select-qa-2
    type: improvement
    category: ac
    source: "select-int-2 · SC 2.4.7"
    observed: "The criterion said the focus ring is drawn on keyboard focus and not on a mouse click. A native select matches :focus-visible after a mouse click in Chromium 153, so the ring appears on click exactly as on a plain <select>. Suppressing it would need a script-side pointer heuristic that the platform does not need for any other control."
    expected: "The criterion describes behaviour the component can guarantee."
    fix: "Reworded to parity with a plain select (checked in the browser run: same outline as a bare select after a click). If the designer wants no ring on click, that is a design decision with a script cost; say so and it is a small change."
    ac: [select-int-2]
    where: { story: Focus }
  - id: select-qa-3
    type: improvement
    category: a11y
    source: "SC 3.3.1 · SC 4.1.2"
    observed: "Two criteria in the spec need ds-field, which is not built: aria-describedby pointing at the error message (a11y.states), and the label association as it will really be made (the stories use a real <label for> in Playground and aria-label elsewhere). The component sets aria-invalid and takes its name from label-for or aria-label, but nothing yet exercises the pair."
    expected: "An invalid select is announced with its message."
    fix: "Add the pairing test when ds-field is built; until then it is a manual step in the screen-reader pass."
    ac: [select-a11y-2]
  - id: select-qa-4
    type: improvement
    category: a11y
    source: "08 §5 · C24"
    observed: "Escape closing the open list, and the announcement of the list itself, were not checked. Under Playwright the native popup cannot be closed with Escape, and a plain <select> behaves identically, so a failing check would say nothing about ds-select."
    expected: "Every key in a11y.keyboard is confirmed."
    fix: "Left as a manual keyboard-review (with the screen-reader pass). Space opens and Tab closes are covered automatically."
    ac: [select-a11y-6]
  - id: select-qa-5
    type: improvement
    category: rule
    source: "W13-W14 Code Connect dry-run"
    observed: "select.figma.ts is a v2 template (Label to label, Size to sm/md/lg, State deliberately unmapped) with four Select cases in the drift test, green locally; `figma connect parse` runs in the CI figma job, and Dev Mode rendering is not verifiable on this plan."
    expected: "Code Connect Tier 1 passes for Select in CI."
    fix: "Tier 1 RESOLVED: the CI job 'figma · Code Connect parse + drift' is green for 96007ad (run 40596017997, re-run 3 of component-qa). Dev Mode rendering of the snippet still needs a Dev/Full seat and is not verifiable on this plan."
  - id: select-qa-6
    type: improvement
    category: drift
    source: "11 §5"
    observed: "Figma `12 · Changelog` on the Select handoff frame (220:1201) does not carry this build's headline, and no document-component step exists to push it."
    expected: "The Figma changelog headline matches CHANGELOG.md's latest entry (11 §5, C35)."
    fix: "Push the select-log-3 headline once document-component exists."
    drift: { kind: screen, figma: "220:1201 · 12 · Changelog", code: "packages/core/src/select/CHANGELOG.md", proposed: "Add the select-log-3 headline to Figma's changelog block.", breaking: false }
  - id: select-qa-7
    type: bug
    severity: minor
    category: ac
    source: "12 C16 · select-bld-1 · 05 R18"
    where: { story: Overview, mode: light, device: desktop, file: "packages/core/src/select/select.stories.ts" }
    observed: "First run: select.stories.ts was not touched by d3886e7, so Overview still draws 6 cells per size (default, hover, focus, filled, disabled, error: 18 ds-select, read from the DOM in both modes) against the 30 cells of the spec matrix (3 sizes x 5 states x has-value false / true). Missing: hover, focus and error with a value, a disabled with no value, and nothing shows hover on a filled select at all (Hover story and Overview hover are both empty). The cells carry no captions, so in the PNGs the hover cell cannot be told from the default one except by its darker border, and 'filled' from 'hover' by the text. select-bld-1 (status: changed) names Overview and lists state x has-value x mode. Same shape as input-qa-1, which Input fixed in d17958b; there Overview now has 33 captioned cells. Re-run on 96007ad: RESOLVED, judged from the real PNGs (all nine, plus my own 320 px captures) and from the DOM. Overview now has 30 figure cells with a figcaption in both modes (10 a size, in the order default, default · has value, hover, hover · has value, focus, focus · has value, error, error · has value, disabled, disabled · has value), 30 ds-select, 30 distinct accessible names ('Country, sm hover · has value' and so on), 30 focusable named nodes and 30 Tab stops, 6 exposed as invalid (the error cells) and no more. Each cell's computed border equals its token in both modes (0 mismatches of 30 per mode: default, filled, hover, focus, error, disabled), and 'has value' cells carry value br, the others none. Hover with a value and focus with a value, which did not exist, are drawn and correct; the disabled empty cell is drawn. Layout: 4 columns at 1440 (rows of four, the last row two), 2 at 834, 1 at 390 and at 320; 0 px horizontal overflow at 320, 390, 834 and 1440 in both modes; 0 overlapping cells; the focus ring is not clipped at the left edge (artifacts/select-overview-measurements.txt, visual-overview-light-320.png, visual-overview-dark-320.png)."
    expected: "C16: Overview renders every matrix cell in both modes; select-bld-1 lists has-value in its given. 30 cells per mode, each readable without its caption (compare input-qa-12)."
    repro: "Storybook › Atoms/Select › Overview; count ds-select (18) against select.spec.json matrix (30, 15 with booleans: [has-value])."
    fix: "Resolved in 96007ad. Not asked for and not needed: a separate Hover-with-value story; Overview draws it."
    ac: [select-bld-1]
  - id: select-qa-8
    type: improvement
    category: ac
    source: "08 Q13 · select.spec.json stateModel.precedence[1] (has-value AND hover renders hover)"
    where: { file: "apps/storybook/scripts/verify-select-browser.mjs" }
    observed: "First run: the new precedence row (has-value AND hover renders hover) holds in the browser: I measured a real mouse hover on a filled md select, border rgb(66, 69, 74) before and rgb(46, 49, 52) during in light (rgb(226, 229, 232) to rgb(240, 242, 243) in dark), both equal to select/border/hover, and the same for focus, error and disabled on a filled select (artifacts/select-computed-measurements.txt). But no check in the battery or the unit suite asserts it. The battery's hover check runs on an empty select and its filled cells are read at rest; select-bld-1 and select-int-3 assert the filled rule as source text only. The outcome depends on source order (select.is-filled and select:hover have the same specificity and hover comes second, ds-select.ts:165-173), which is what the comment says and what nothing tests. Read, not mutated: a swap of the two blocks would pass both suites. Re-run on 96007ad: RESOLVED, and mutation-tested. The battery now has one check per mode (verify-select-browser.mjs, 'has-value precedence: filled at rest, hover over it, error stays under hover, disabled stays under hover, focus beats filled') with a real mouse and a real Tab: light rest rgb(66, 69, 74), hover rgb(46, 49, 52), error rgb(169, 19, 31), disabled rgb(173, 177, 184), focus rgb(17, 90, 169); dark rest rgb(226, 229, 232), hover rgb(240, 242, 243), error rgb(254, 191, 185), disabled rgb(98, 102, 108), focus rgb(179, 212, 255); each equal to the token read from the page. Mutation: swapping the select.is-filled and select:hover blocks in a copy of the built bundle fails both modes of that check (hover stays rgb(66, 69, 74) / rgb(226, 229, 232); battery 58/60). CORRECTION to my first run: I wrote that a swap would pass both suites. It would not pass the unit suite: select.test.ts:467-471 ('source order is precedence', present since a00fd3d) fails on a swap, which I confirmed on a scratch copy of packages/core (1 failed, 140 passed). What was missing was the rendered check, which now exists (artifacts/mutation-select-run3.txt)."
    expected: "Each row of stateModel.precedence has a check that fails when it breaks (08 Q13)."
    fix: "Resolved in 96007ad (battery check, both modes). The unit assertion on rule order already existed."
    ac: [select-int-3]
  - id: select-qa-9
    status: resolved
    type: improvement
    category: visual
    source: "judgement · same as input-qa-3 · builder's note in spec precedence"
    where: { story: Filled, mode: dark, device: desktop }
    observed: "Open, designer's call. Hover border (foreground/default) against the filled border (border/emphasis), from computed colours of the rendered controls: 1.36:1 in light (rgb(46, 49, 52) on rgb(66, 69, 74)) and 1.13:1 in dark (rgb(240, 242, 243) on rgb(226, 229, 232)). Both borders against the page: filled 9.21:1 / 13.03:1, hover 12.52:1 / 14.67:1, so no success criterion is at stake. In the dark Overview the hover and filled cells cannot be told apart by eye (artifacts/visual-filled-vs-empty-dark.png); in light the step is a hairline. The same pair makes the new empty-versus-filled step small too: filled against default border is 1.99:1 light, 1.70:1 dark, with the text colour doing most of the work. Select and Input share the tokens, so one decision covers both. Re-run on 96007ad, still open: the Overview now draws hover with a value next to default with a value, captioned (artifacts/visual-overview-dark-desktop.png, 2nd and 4th cells of each row): in light the step is a hairline, in dark I cannot tell the two borders apart by eye; the captions are now what tells them apart."
    expected: "A hover state a user can perceive on a filled control in both modes."
    fix: "Designer: accept it, or make border/emphasis one step weaker than foreground/default in dark, or add a second hover cue (a fill step). Not a code change until decided. [2026-12-23 QA] RESOLVED on the working tree (select/background/hover = color/background/subtle). Measured in a real browser (artifacts/select-hover-fill-measurements.txt, visual-hover-fill-*.png): filled select rest fill rgb(249,250,251) -> hover rgb(240,242,243) light (1.07:1), rgb(30,31,34) -> rgb(46,49,52) dark (1.26:1), plus the hover border step (12.52:1 / 14.67:1 against page); hover is now distinct from filled by fill and border in both modes, seen in the screenshots. The fill step alone is faint in light; the designer chose it."
  - id: select-qa-10
    type: improvement
    category: ac
    source: "select-bld-8 · 08 Q13"
    where: { file: "packages/core/src/select/select.test.ts" }
    observed: "First run: select-bld-8 is asserted against the source text of the stylesheet (the custom properties and the three font declarations) and the spec's bindings; no Chromium check reads the computed font. I measured it: at sm the inner select is Inter 14px / 20px line height / weight 400, at md and lg 16px / 24px / 400, each equal to a reference element carrying .ds-type-body-sm or .ds-type-body-md (family, weight, size, line height and letter spacing all equal), and the option elements inherit the same font; min-height stays the token (32 / 40 / 48; rendered height 32 / 40 / 48, with and without a value; clientHeight 30 / 38 / 46 equals scrollHeight, so no clipping). At 200 % text size (root 32 px) the controls grow with the text (sm 42, md 50, lg 50 px) and nothing clips (artifacts/visual-text-zoom-200.png). The battery's size check (sizes, padding, chevron) still passes with the new line height, as it should. Re-run on 96007ad: RESOLVED, and mutation-tested. The battery now has 'the value text is typography/body/sm at sm and body/md at md and lg (computed font-size, line-height, weight)', reading the token values from the page: sm 14px/20px/400, md and lg 16px/24px/400. Mutation: pointing the select typography at label/md in a copy of the built bundle fails it ('s: 14px/17px/500 want 14/20/400 | m: 14px/17px/500 want 16/24/400 | l: ...'; battery 59/60); the unit suite also fails that mutation on a scratch copy (2 failed, 139 passed). The check does not assert the rendered height against size/component/*; the existing size check does (heights 32 / 40 / 48), which is enough."
    expected: "A criterion about how the text renders is asserted on the rendered text."
    fix: "Resolved in 96007ad (battery check)."
    ac: [select-bld-8]
  - id: select-qa-11
    status: resolved
    type: improvement
    category: motion
    source: "judgement · input-qa-6 · input-trn-1 · select-trn"
    where: { story: Hover }
    observed: "Open, designer's call, builder's own open item (select-log-8). Select animates border-color over duration/fast (ds-select.ts:158-160; the battery re-measured it as 0s under reduced motion) and Input, by its 08 block, has none. With the filled border and the hover step now shared, the two controls differ only in how the change arrives."
    expected: "One hover feel across form controls, or a recorded reason for the difference."
    fix: "Designer to choose: add the transition to Input or remove it from Select at the next change. [2026-12-23 QA] RESOLVED: Select now transitions border-color, background-color over duration/fast (ds-select.ts:159) and Input does the same (ds-input.ts:190); reduced motion measured 0s on Select. One hover feel across the two."
  - id: select-qa-12
    type: improvement
    category: drift
    source: "AGENTS R3 / 12 C34 · select-log-8 (spec edited without a recorded Read)"
    where: { file: "packages/core/src/select/select.spec.json" }
    observed: "Re-run on 96007ad: the wording half is RESOLVED (behavior[0] now reads 'options are mirrored into it and kept in sync, not re-implemented'; spec still validates). Still open, and now in the other direction: that line was edited in the spec by hand, so select.spec.json again differs from the Figma 08 · Spec block (which I cannot read from here) until the block is changed to match or the next Read regenerates the spec; figma.readAt was not moved, which is correct for a hand edit. First run, unchanged: not verifiable from this session (no Figma tools): the spec's 30 matrix ids (15 new 314:xxxx ids for the has-value cells) were not checked against component set 214:1255. figma.readAt is 2026-10-27T21:00:00Z, a round time, and figma/code-connect/figma-properties.json is dated 2026-10-27 with no time, so drift by date is indeterminate; that recording does list Has value false / true and the five State options the spec states, and the 30 ids are distinct (30 cells, 15 with booleans). select-log-8 does not say whether Read was run or the spec was edited by hand. Separately, behavior[0] still said the options 'are projected' (now fixed, above)."
    expected: "The spec is a parse of the Figma 08 · Spec block, not a hand edit (08 Q2 / 12 C34); behavior[0] describes the mechanism used."
    fix: "At the next Read pass of Select (the Cowork re-audit of the handoff is announced in the bus) regenerate the spec from the block and record that it was a Read; the projected wording goes with it."
    drift: { kind: screen, figma: "214:1255 · Select component set, 30 variants", code: "packages/core/src/select/select.spec.json", proposed: "Regenerate select.spec.json from the Figma 08 · Spec block at the next Read pass, and change behavior[0] in the block to the mirrored wording so Figma and code agree.", breaking: false }
  - id: select-qa-13
    type: improvement
    category: rule
    source: "AGENTS R23"
    where: { file: ".changeset" }
    observed: "96007ad changes files under packages/core (select.stories.ts, select.spec.json, input.stories.ts, two CHANGELOG.md files, two qa.md files) and adds no changeset; select-log-10 does not say why. The pending changeset input-component-and-shared-borders.md already names the Select change, and none of these files is in the published bundle (stories and spec are not shipped), so no version bump is lost."
    expected: "R23: every change to packages/* adds a Changeset, or the mini log records why none is needed."
    fix: "Add one line to select-log-10 (or a patch changeset for @ds/core) saying the story and spec edits ride on the pending changeset."
  - id: select-qa-14
    status: resolved
    type: improvement
    category: a11y
    source: "08 Q13 · select-log-13 · AGENTS R23"
    where: { file: "packages/core/src/select/select.test.ts" }
    observed: "select-log-13 (2026-11-26) added ariaDescribedByElements and ariaLabelledByElements through the AriaRefs mixin (ds-select.ts:2, :57). select.test.ts has no assertion for either property; only dialog.test.ts and tooltip.test.ts mention them. I checked it in Chromium on the built Playground: setting ariaDescribedByElements to one element on the host reaches the inner select (length 1) and aria-invalid stays unset. So it works; nothing in Select's own suite would fail if the mixin were unwired."
    expected: "A contract added to a control has a check that fails when it breaks (08 Q13)."
    fix: "Add a Select case (describedby and labelledby reach the inner select; text mirrored to aria-description / aria-label where reflection is absent), or a shared test over every ds-* control."
  - id: select-qa-15
    status: resolved
    type: bug
    severity: major
    category: motion
    source: "08 Q13 · select-trn-1 · battery verify-select-browser.mjs:407"
    where: { file: "apps/storybook/scripts/verify-select-browser.mjs" }
    observed: "Battery run on the working tree: 59/60, exit 1. FAIL 'default motion: border-color transitions over duration/fast' with {dur: 0.12s, prop: 'border-color, background-color'}. The assertion at line 407 requires prop === 'border-color'; the component now transitions both properties, as intended. Duration is correct; the check is stale."
    expected: "The battery asserts the shipped contract: border-color and background-color over duration/fast (and 0s under reduced motion, which passes)."
    fix: "Builder: update the assertion (and its name) to include background-color. Not loosened by QA (08 Q13)."
    ac: [select-trn-1]
  - id: select-qa-16
    status: accepted
    type: improvement
    severity: minor
    category: visual
    source: "docs/rulings.md 2026-12-23 Field hover fill ('error and disabled keep their fills')"
    where: { file: "packages/core/src/select/ds-select.ts", story: Error }
    observed: "Disabled keeps fill and border under hover (rgb(226,229,232) light, rgb(66,69,74) dark: unchanged). Error keeps its border but NOT its fill: the error rule sets only --_bd, so :hover's --_bg wins; measured error bg rgb(249,250,251) -> rgb(240,242,243) light and rgb(30,31,34) -> rgb(46,49,52) dark on hover. Select has no read-only state (no property), so that clause does not apply."
    expected: "Ruling says error keeps its fill under hover."
    fix: "Either set --_bg: var(--ds-select-background-default) in the error rule (and add the unit assertion), or have the designer confirm that a hover fill on an error select is intended and amend the ruling wording."
  - id: select-qa-17
    status: resolved
    type: improvement
    severity: minor
    category: drift
    source: "AGENTS R3 / 12 C34"
    where: { file: "packages/core/src/select/select.spec.json" }
    observed: "figma.readAt was moved to 2026-12-23T20:40:00Z while the select/background/hover path and aliasOf were edited; figma/code-connect/figma-properties.json is recorded 2026-12-22. I did not re-read the Figma 08 block, so I cannot confirm the spec is a parse of it (it only records component properties, which the change does not touch)."
    expected: "readAt moves only with a recorded Read of the block."
    fix: "Confirm the Figma 08 block carries select/background/hover and that a Read produced the edit; otherwise revert readAt."
    # re-run 22:00Z: builder states the hover variable and token rows were added in Figma on 2026-12-23 and readAt bumped after; component set otherwise unchanged. QA has no Figma tools, still cannot confirm; readAt (2026-12-23T20:40Z) is newer than figma-properties.json (2026-12-22) though no property changed, so no property drift. Left open, minor, for the designer to eyeball the 08 block.
    # 2026-12-24 Figma read (node 223:1544, the Select 08 block): the variable select/background/hover exists in the file's variables, but the 08 block text lists only select/border/hover (no select/background/* row). So the spec's background/hover token row comes from the variables, not from the block. Needs the designer to add the row to the block (or a push-to-figma run); not edited here.
    # 2026-12-24 Figma read: the 08 block carries no token rows at all (tokens live in the 07 Tokens table). That table (222:1346) already has the select/background/hover row (color/background/subtle), 14 rows in all; only its caption still said Thirteen, now Fourteen (222:1443). The spec's background/hover token matches the table. Resolved.
---

# Select — QA report

## This run — component-qa, 2026-12-28T22:30Z, trigger change, commit 23159f2 (change under test: the chevron's inset-inline-end now centres it under Input's clear button)

**Verdict: pass-with-improvements** (no new findings; select-qa-17 stays open from before). Run in a cloud container (Linux, headless Chromium).

- Static: pass. typecheck 15/15, build 8/8 (forced); `@ds/core` vitest 1558/1558. Spec/AC schemas and Figma drift not re-validated this run (no Figma access; the commit touches neither spec nor tokens).
- Browser: pass. select battery 60/60 (axe 0 on 11 stories, both modes), story runtime 287 entries / 0 failures, combobox 58/58, input 60/60, field 61/61, run against the built Storybook.
- Harness note, not a component finding: `bun run test` for `@kindling-ds/storybook` fails in this container because `test-storybook` throws "Cannot access 'StorybookTestRunnerError' before initialization" on every story. The batteries pass when run directly. Environment issue; not checked on a normal machine.
- Alignment measured in Chromium (Select Overview vs Input Overview clear buttons): chevron centre from the host's right edge is 17 / 21 / 21 px for sm / md / lg; Input's clear button centre is 17 / 21 / 21 px. Equal at all three sizes (the 0.5 px gap to the builder's figures is the box reference). RTL not measured.
- Visual: 9/9 clear, no horizontal overflow, no running animation under reduced motion. Viewed: light desktop, dark mobile, Playground at 320. Chevron inside padding, no clipping, ring uncut, no AI-look hits. Other captures produced, not individually viewed.
- Screen reader (VoiceOver/Guidepup): not run (needs macOS). Live site (Chrome extension): not run (no chrome tools). NVDA/Firefox: not run (platform).
- Manual left: screen-reader, visual-matrix, live-site.

## This run — component-qa, 2026-12-23T22:00Z, trigger change, uncommitted working tree (re-run after the builder's fix of select-qa-15 and decisions on -16 and -17)

Headless Chromium on Linux; no VoiceOver started. Nothing in the component was edited.

**Verdict: pass-with-improvements.** select-qa-15 resolved (battery now asserts `border-color, background-color` over duration/fast; 60/60, exit 0). select-qa-16 accepted (error keeps its border and takes the hover fill; the ruling and changeset now say so, docs/rulings.md 2026-12-23). select-qa-17 stays open, minor: I have no Figma tools and cannot confirm the 08 block carries select/background/hover.

| Layer | Result |
|---|---|
| 1 Static | pass: typecheck 15/15, build 8/8, core suite 1482/1482 (24 files). `bun run test` at repo level failed in the storybook package only because the stale python server on 6007 (cwd deleted by the rebuild) served nothing; not a component failure, battery re-run by hand on a fresh server. Spec readAt newer than figma-properties.json (2026-12-22) with no property change: select-qa-17. Schema validation not re-run |
| 2 Tree and behaviour | pass: battery 60/60 (axe included), verify-story-runtime 286 entries 0 failures. Reduced motion: transition-duration 0s, animation none. Full-tree/keyboard sweeps not re-run (no markup change) |
| 3 Visual | not re-shot (no layout change); hover screenshots from the previous run stand |
| 4 Screen reader | not run (Linux, no VoiceOver) |
| 5 Live site | not run (not deployed; no chrome) |

Not done: a fresh error-hover measurement (my ad-hoc script used a wrong story id); the previous run's measurement stands (error fill changes on hover, border unchanged), consistent with the accepted ruling. A stale python http.server (pid 3897) still holds 127.0.0.1:6007 with a deleted directory; I did not stop it (not mine). I served the build on 6017 and stopped that.

---

## Previous run — component-qa, 2026-12-23T21:30Z, trigger change, uncommitted working tree (change under test: select/background/hover applied on :hover, background-color added to the transition; fixes select-qa-9 and -11)

Headless Chromium on Linux; no VoiceOver started. Nothing in the component was edited.

**Verdict: fail.** The change works and resolves select-qa-9 and select-qa-11, but the Select browser battery exits 1 (select-qa-15, stale assertion, major) and error loses its fill under hover against the ruling (select-qa-16, minor). select-qa-17 (spec readAt) minor.

| Layer | Result |
|---|---|
| 1 Static | pass with drift note: typecheck, build and core suite 1482/1482 clean (the first build attempt failed on a Storybook step and passed on re-run; not reproduced); spec readAt newer than figma-properties.json (select-qa-17) |
| 2 Tree and behaviour | fail: battery 59/60 (select-qa-15); axe 0 on 11 stories x 2 modes; verify-story-runtime 286 entries, 0 failures |
| 3 Visual | pass for the change: hover vs rest screenshots light and dark looked at; reduced motion 0s. Full 30-cell matrix, 200 % zoom and 320 px not re-shot (no layout change) |
| 4 Screen reader | not run (Linux, no VoiceOver) |
| 5 Live site | not run (change not deployed; no chrome) |

Measured: filled select fill rest to hover 1.07:1 light, 1.26:1 dark, with the border step; disabled unchanged under hover; error border unchanged, fill changes (select-qa-16); reduced motion transition-duration 0s.

---

## Previous run — component-qa, 2026-12-23T17:50Z, trigger change, commit f5275b4 (change under test: select-log-13, ariaDescribedByElements / ariaLabelledByElements forwarding)

Headless Chromium on Linux; no VoiceOver was started. Nothing in the component was edited.

**Verdict: pass-with-improvements.** New finding select-qa-14 (no Select test for the forwarding). Older open findings (-3, -4, -6, -9, -11, -12, -13) are unchanged and not re-argued.

| Layer | Result |
|---|---|
| 1 Static | pass: typecheck 15/15, storybook build ok, select unit suite 141/141. The full `bun run test` run was not clean here: the first run collided with a leftover server on port 6007, so I re-ran the select battery (60/60) and verify-story-runtime (286 entries, 0 failures) by hand against the built Storybook; the other components' batteries and the theme/figma suites were not re-run. figma.readAt (2026-10-28) is older than the recording (2026-12-22): no drift by the stated rule. Spec/ACs/mini-log schema validation was not re-run |
| 2 Tree and behaviour | pass: battery 60/60 incl. axe 0 on 11 stories x 2 modes; forwarding checked by hand on Playground |
| 3 Visual | pass: Overview x {light, dark} x {desktop, tablet, mobile}, 30 ds-select each, 0 px overflow; I looked at dark mobile (no clipping, rings intact). The other five PNGs were measured, not looked at. 200 % zoom and 320 px not re-shot |
| 4 Screen reader | not run (Linux, no VoiceOver) |
| 5 Live site | not run (no chrome) |

Note: hover/rest borders now read rgb(14,15,17) / rgb(66,69,74) light and rgb(249,250,251) / rgb(201,204,209) dark (token sync since the last run); the precedence check still passes against the page's tokens. select-qa-9 stands.

---

## Previous run — component-qa, 2026-10-27T22:50Z, trigger change, commit 96007ad (change under test: the fixes for select-qa-7, -8, -10 and the spec wording of -12)

Independent of the builder; nothing in the component, stories, tests, specs, tokens, CI or kickoff was edited. macOS, headless Chromium 153 through Playwright, the Storybook built by `bun run build --force`. `bun run test --force` serves on the fixed port 6007 (free at the time); every other step used its own port (6391 for the built Storybook, 6392 and 6393 for two mutated copies, free ports for the scripts that serve themselves) and the only other http-server on the machine (port 5174) was left alone. All servers of mine are stopped. No speech was produced, VoiceOver was not started, Guidepup setup and macOS settings were not touched. One browser tab was opened on the live site and closed.

**Verdict: pass-with-improvements.** The three fixes do what they say and each new battery check fails when it should. select-qa-7 (Overview), -8 (precedence in the browser) and -10 (computed font) are **resolved**; select-qa-5 (Code Connect Tier 1 on CI) is resolved. Open, none of them bugs: -1 to -4 and -6 (unchanged), -9 and -11 (designer calls), -12 (the Figma-id check, and now a spec line edited by hand), -13 (new, R23: no changeset). No blocker, no major, no minor bug. One correction to my own first run is recorded under select-qa-8.

| Layer | Result |
|---|---|
| 1 Static | pass |
| 2 Accessibility tree and behaviour (Chromium) | pass |
| 3 Visual matrix, zoom, reflow, reduced motion | pass |
| 4 Screen reader (VoiceOver, Guidepup) | not run (held for the designer) |
| 5 Live site smoke | pass (storybook-deploy for 96007ad is green; Chrome tools present) |

### 1 Static — pass

- `bun run typecheck --force` 12/12, `bun run build --force` 6/6, `bun run test --force` 12/12 (1 m 53 s): `@ds/core` 502 tests, figma drift 34, motion 15, docs-kit 24, tokens 0 failures; Storybook test-runner 74/74, story runtime 80 entries 0 failures, Button 85/85, **Select 60/60** (was 57: the two new checks, one of them per mode), Field 57/57, Input 49/49, screen-reader matcher 17/17. `cd packages/core && bunx vitest run src/select`: **141/141** (unchanged: the diff adds no unit test). The Select battery log is `artifacts/browser-battery-select.txt`.
- CI for 96007ad (run 40596017997): all five jobs green, including `figma · Code Connect parse + drift`, so Tier 1 for Select is confirmed on CI (select-qa-5). `storybook-deploy` 40596018038 is green.
- Schemas (Ajv 2020-12 with formats): `select.spec.json`, `select.ac.md` (counts 49 / 37 / 12 equal the list; every story named exists in the build; ids equal `acOutline`), the front matter of this file, all ten mini-log entries `select-log-1` to `select-log-10` (plus the one I add), and the Field, Button and Input reports validate.
- Diff read in full: `select.stories.ts` (STATES now 10 entries with a shared `V = { value: 'br' }`, a `<figure>` and `<figcaption>` per cell, grid `repeat(auto-fit, minmax(min(280px, 100%), 1fr))`), `verify-select-browser.mjs` (+38 lines, two checks), `select.spec.json` (behavior[0], one line), `input.stories.ts` (the same column minimum). `ds-select.ts` is not in the diff. No colour literal or raw pixel value in the story beyond the caption's `12px` font size, which was already there.
- Spec against Figma: **not verifiable here (no Figma tools)**, see select-qa-12. By date, indeterminate as before (`figma.readAt` 2026-10-27T21:00:00Z against a recording dated 2026-10-27). The spec was edited by hand in one line (behavior[0]); `readAt` was correctly left alone.
- R23: no changeset in this commit (select-qa-13, improvement).

### 2 Accessibility tree and behaviour — pass

- **Full-tree sweep of my own** (`artifacts/ax-tree-all-stories.json`): the 11 Select stories and the 11 Field stories (each slots a real `ds-select`), light and dark, **44 of 44 clean**. (My first-run note said 12 Field stories and 46; the built index holds 11, so that was a miscount, not a story that disappeared.) The whole tree from the root via CDP `Accessibility.getFullAXTree` and the `lib/ax-tree.mjs` rules, plus a real Tab walk: focusable named nodes equal the Tab stops equal the controls (1 per single-control story, 2 in the two Form Submit stories, **30 in Select Overview**, 15 in Field Overview); no ancestor repeats a name or description; no unnamed focusable node; no `aria-*` on any `ds-select` or `ds-field` host; `invalid` only on the combobox and only where a story sets it (Select Error 1, Select Overview 6 = the six error cells, Field Error 1, Field Overview 3); Tab leaves the page after the last control, no trap. The 30 Overview names are distinct and say what the cell is ('Country, sm hover · has value').
- **axe**, my own run scoped to `#storybook-root` with real layout and contrast: 0 violations on all 44; the battery's own pass (11 Select stories x 2 themes) also 0.
- **Battery 60/60** including the two new checks, console clean. Highlights beyond the previous run: precedence per mode with a real mouse and a real Tab (select-qa-8) and the computed font per size (select-qa-10), both read from the tokens on the page, not hard-coded.
- **Mutation of the new assertions** (`artifacts/mutation-select-run3.txt`; the mutations were applied to copies of the built Storybook and to a scratch copy of `packages/core`, never to the repository):
  - *M1, swap the `select.is-filled` and `select:hover` rules.* Battery 58/60: the precedence check fails in light (hover stays rgb(66, 69, 74), the filled border, instead of rgb(46, 49, 52)) and in dark (rgb(226, 229, 232) instead of rgb(240, 242, 243)). The unit suite fails it too (`source order is precedence`, 1 failed of 141) — which I had said it would not (see select-qa-8).
  - *M2, select typography back to `label/md`.* Battery 59/60: `s: 14px/17px/500 want 14/20/400 | m: 14px/17px/500 want 16/24/400 | l: 14px/17px/500 want 16/24/400`. Unit suite: 2 failed of 141.
  - Both assertions fail when they should, and the unmutated build passes.
- **Computed measurements re-run** (`artifacts/select-computed-measurements.txt`): unchanged from the first run, as it should be with no component change (empty `select/border/default`, filled `select/border/filled`, real hover = `select/border/hover`, Tab focus = `select/border/focus` with a 3px ring, error and disabled keep their borders under hover; sm Inter 14/20/400, md and lg 16/24/400, equal to the `.ds-type-body-*` classes; heights 32 / 40 / 48 with and without a value; contrast hover against filled 1.36:1 light and 1.13:1 dark, which is select-qa-9).
- **Keyboard** (`artifacts/keyboard-select-playground.txt`, both modes): same sequence and results as the first run. Tab lands on the inner select with `:focus-visible` and the focus border; type-ahead `c` selects Canada, once, and the colour and border switch to the filled ones on leaving; Space, Alt+ArrowDown and Enter as a plain select does; Tab leaves, no trap. ArrowUp, ArrowDown, Home and End leave the value alone from a closed select in headless Chromium on macOS, as on a bare select. Escape is still the manual pass (select-qa-4).

### 3 Visual matrix, zoom and reflow — pass

`node apps/storybook/scripts/verify-visual.mjs select`: 9/9 clear, 0 px horizontal overflow, no running animation under reduced motion. I looked at all nine images, at my own 320 px captures of Overview (`visual-overview-light-320.png`, `-dark-320.png`) and at `artifacts/select-overview-measurements.txt` (DOM measurements at 320, 390, 834 and 1440, both modes).

- **Overview desktop 1440, light and dark.** Three sections (sm, md, lg), ten captioned cells each, four columns with the last row two cells (error with a value ends row two, the two disabled cells are alone on row three). Pairs stay in reading order: default and default · has value, hover and hover · has value, focus pair, error pair, disabled pair. Everything is legible; the captions are small (12px) and grey but readable; the placeholder 'Choose a country' and the value 'Brazil' differ, so empty against filled is clear. Focus rings are drawn whole with their gap (pale blue in dark), error is red (pale red in dark), disabled is a muted fill with dimmed text and chevron. Nothing is clipped, nothing overlaps (0 overlapping cells in the DOM check).
- **Border per cell, measured** (not just seen): 30 of 30 computed borders equal their token in light and in dark, and each cell's has-value matches its caption. In dark the empty default and the empty hover are separable (grey against near-white), but hover with a value cannot be told from default with a value by eye (select-qa-9, unchanged, designer call).
- **Tablet 834**: two columns of five, no clipping. **Mobile 390**: one column of ten per size, ring not clipped at the page edge, chevron at the inset. **320 px**: one column, the control and its ring fit (left margin 44 px, right 44 px), 0 px overflow, the previous 4 px overflow is gone (column minimum `min(280px, 100%)`).
- `visual-playground-320.png`: label and 240px control fit. `visual-playground-zoom200.png` (640px at 2x): scaled together, nothing clipped. `visual-overview-reduced-motion.png`: identical to the default capture.
- Anti-"AI look" (01 §4): 0 hits. Captions are plain text, no gradients, glass or glow, no decoration added.
- Not tested: text spacing (SC 1.4.12), a real 400 % zoom, `forced-colors`.

### 5 Live site smoke — pass

`storybook-deploy` for 96007ad is green (run 40596018038). In a new tab, `https://alfremiranda.github.io/kindling/iframe.html?viewMode=story&id=atoms-select--overview`, read through `javascript_tool`: 30 `figure` cells and 30 `ds-select`, the computed border of each equals its token (0 mismatches of 30; default rgb(109, 114, 121), filled rgb(66, 69, 74), hover rgb(46, 49, 52), focus rgb(17, 90, 169), error rgb(169, 19, 31), disabled rgb(173, 177, 184)), value-text font sm 14px/20px/400 and md and lg 16px/24px/400, no horizontal scroll at the browser's width (1480). On `atoms-select--filled`, a real Tab key: focus on `DS-SELECT` then `SELECT`, `:focus-visible` true, border rgb(17, 90, 169) equals the focus token, 3px solid outline, accessible name 'Country', no `aria-invalid`, no `aria-*` on the host. Read-only use of the Chrome tools: no form submitted, nothing outside the site opened. The tab was closed.

### Layers not run

- **Screen reader (VoiceOver, Guidepup): not run (held for the designer).** `verify-sr.mjs` was not started. The diff touches no markup or ARIA (stories, a battery, one spec line), and the Select-in-Field path is covered by Field's three scenarios, which stay as they were.
- Firefox, WebKit, NVDA: not run (platform).

### Manual — left for the designer

- **screen-reader**: the held layer; Playground and Field in error, both modes.
- **visual-matrix**: the nine PNGs plus the two 320 px Overview captures are in `artifacts/`. The matrix is now complete (30 cells, captioned): accept it, with select-qa-9 in mind (hover with a value against default with a value in dark).
- **keyboard-review**: Escape closing the open list, and the arrow keys changing the value inside the native popup (select-qa-4).

### Not checked

The 30 Figma variant ids against component set 214:1255 and the Figma 08 · Spec block's behavior[0] wording (no Figma tools); Code Connect Tier 2 and Dev Mode; the React wrapper at runtime; Firefox and Safari rendering; text spacing and forced-colors; VoiceOver and NVDA; the unit suite was mutation-tested only for the two mutations above.

---


---

## Previous run — component-qa, 2026-10-27T22:35Z, trigger change, commit 5862e96 (change under test: d3886e7)

Independent of the builder; nothing in the component, stories, tests, specs, tokens, CI or kickoff was edited. macOS, headless Chromium 153 through Playwright, the Storybook built by `bun run build --force` and served locally. `bun run test --force` serves on the fixed port 6007 (free at the time); every other step used its own free port. No speech was produced, VoiceOver was not started, Guidepup setup and macOS settings were not touched.

**Verdict: pass-with-improvements.** The change does what it says: the filled border, the body text styles at each size, the new hover and disabled aliases, and nothing else moved. One minor bug (select-qa-7: Overview was not updated and draws 18 of the 30 matrix cells) and five improvements. No blocker, no major. select-qa-9 (hover against filled contrast, 1.36:1 light and 1.13:1 dark) is a designer call shared with Input (input-qa-3).

| Layer | Result |
|---|---|
| 1 Static | pass |
| 2 Accessibility tree and behaviour (Chromium) | pass |
| 3 Visual matrix, zoom, reflow, reduced motion | pass (select-qa-7 minor; select-qa-9 design call) |
| 4 Screen reader (VoiceOver, Guidepup) | not run (held for the designer) |
| 5 Live site smoke | not run (commit not deployed: local, `origin/main` is `99cebcd`; the Chrome tools are present) |

#### 1 Static — pass

- `bun run typecheck --force` 12/12, `bun run build --force` 6/6, `bun run test --force` 12/12: `@ds/core` 502 tests, figma drift 34, tokens, motion and docs-kit green; Storybook test-runner 74/74, story runtime 80 entries 0 failures, Button 85/85, **Select 57/57** (was 55), Field 57/57, Input 49/49, screen-reader matcher 17/17. `cd packages/core && bunx vitest run src/select`: **141/141** (was 117). The Select battery log is `artifacts/browser-battery-select.txt`.
- Schemas (Ajv 2020-12 with formats, run from outside the repo): `select.spec.json`, `select.ac.md` (counts 49 / 37 / 12 equal the list), the new front matter of this file, all eight mini-log entries (`select-log-1` to `select-log-8`, plus the one I add) and the Field, Button and Input reports validate.
- Rule checks on d3886e7: the stylesheet change is three custom properties per size and three font declarations; no colour literal, no raw `px`, tokens by name (`--ds-typography-*-body-*`, `--ds-select-border-filled`), no primitive; `label-md` no longer appears. The comment on source order (default, filled, hover, error, focus, disabled) matches the order of the rules. Spec: 13 `select/*` token paths equal the 13 `--ds-select-*` names in the stylesheet (test asserts it); `typography.bindings` sm / md / lg is body-sm / body-md / body-md. The changeset `input-component-and-shared-borders.md` names the Select change (R23).
- Spec against Figma: **not verifiable here (no Figma tools)**, see select-qa-12. What I could check: the 30 matrix ids are distinct, 15 carry `booleans: [has-value]`, and `figma/code-connect/figma-properties.json` records the Select properties as Size x 3, State x 5 and Has value false / true, equal to the spec. `figma.readAt` (2026-10-27T21:00:00Z) against the recording (2026-10-27, no time): indeterminate.
- Code Connect Tier 1: `figma connect parse` finds Select (`select.figma.ts` to `packages/react/src/Select/Select.tsx`, Size mapped, State and Has value deliberately unmapped); drift test passes. Tier 2 needs a token and seat: not run.

#### 2 Accessibility tree and behaviour — pass

- **Full-tree sweep of my own** (`artifacts/ax-tree-all-stories.json`): the 11 Select stories and the 12 Field stories (each slots a real `ds-select`), light and dark, 46 of 46 clean. The whole tree from the root via CDP `Accessibility.getFullAXTree` and the `lib/ax-tree.mjs` rules, plus a real Tab walk: focusable named nodes equal the Tab stops equal the controls (1 per single-control story, 2 in the two Form Submit stories, 18 in Select Overview, 15 in Field Overview); no ancestor repeats a name or description; no unnamed focusable node; no `aria-*` on any `ds-select` host (and none on `ds-field`); `invalid` appears only on the combobox and only where a story sets it (Error 1, Overview 3 = the error cells, Field Error 1, Field Overview 3), never in Required, Form Submit or any story that is not in error; Tab leaves the page after the last control, no trap.
- **axe**, my own run scoped to `#storybook-root` with real layout and contrast: 0 violations on all 23 stories in both modes; the battery's own pass (11 Select stories x 2 themes) also 0. (Unscoped, axe reports landmark, heading and region rules on the Storybook iframe page itself, which is not the component.)
- **The change, measured in the browser** (`artifacts/select-computed-measurements.txt`):
  - *Border.* Empty is `select/border/default` (light rgb(109, 114, 121), dark rgb(173, 177, 184)); with a value it is `select/border/filled` (rgb(66, 69, 74) / rgb(226, 229, 232), equal to `color/border/emphasis`). Real mouse hover on a filled select: `:hover` true and the border becomes `select/border/hover` (rgb(46, 49, 52) / rgb(240, 242, 243), equal to `color/foreground/default`). Tab focus on a filled select: `:focus-visible`, border `select/border/focus`, 3px ring in `color/action/primary/focus`. Error with a value stays the error border, also under hover; disabled with a value stays `select/border/disabled` (equal to `color/foreground/disabled`: rgb(173, 177, 184) / rgb(98, 102, 108)), also under hover. All in both modes.
  - *Text.* Inner select, sm: Inter 14px, line height 20px, weight 400, letter spacing normal; md and lg: 16px / 24px / 400. Each equals a reference element with `.ds-type-body-sm` / `.ds-type-body-md` on family, weight, size, line height and letter spacing; the option elements inherit the same. The old style was label/md 14px / 17px / weight 500, so the value is lighter and, at md and lg, larger. Placeholder and value use the same style; only the colour differs.
  - *Height.* `min-height` equals `size/component/sm|md|lg` (32 / 40 / 48) and the rendered height is the same with and without a value; no `min-height` on `:host`, vertical padding 0; `clientHeight` equals `scrollHeight` (30 / 38 / 46), so the larger line height clips nothing. At 200 % text size (root 32px) the controls grow with the text (42 / 50 / 50 px) and descenders (gjpqy) are not cut (`artifacts/visual-text-zoom-200.png`).
  - *Contrast* from computed colours: value text on the page 12.52 / 14.67 (light / dark), placeholder 6.54 / 10.23, filled border 9.21 / 13.03, hover border 12.52 / 14.67, default border 4.64 / 7.66; all above 4.5 and 3. Hover against filled: **1.36:1 light, 1.13:1 dark** (select-qa-9). Filled against default border: 1.99 / 1.70. Disabled stays exempt.
- **Nothing else moved**: Field + Select (Field battery 57/57, the 12 Field stories in the sweep), the option list (native popup; the options carry the control's colours and the body font), the F28 extender (the battery's 9 checks at 390, 800 and 1400 px pass: sm +6, md +2, lg none, none at 1400; a tap on the extender focuses and opens), `ds-change` once per change, disabled keeps focus and blocks the list, form participation, accessible name. The 17-line change to `ds-select.ts` touches only fonts and the filled border; the diff was read in full.
- **Keyboard** (`artifacts/keyboard-select-playground.txt`, both modes): Tab lands on the inner select with `:focus-visible` and the focus border; type-ahead (`c`) selects Canada, fires `ds-change` once and switches the text colour and, on leaving, the border to filled; Space opens the native list; Tab closes it and leaves; Alt+ArrowDown and Enter on a focused select behave as the platform does; Tab again leaves, no trap. On macOS, headless Chromium opens the popup on ArrowDown and does not change the value from a closed select; the same sequence on a bare `<select>` beside it gives identical results, so ArrowUp, ArrowDown, Home and End are at parity with a plain select but their effect on the value cannot be confirmed headless. Escape is left for the manual pass (select-qa-4).
- Console: no errors or page errors during the battery.

#### 3 Visual matrix, zoom and reflow — pass, one minor finding

`node apps/storybook/scripts/verify-visual.mjs select`: 9/9 clear, 0 px horizontal overflow, no running animation under reduced motion. I looked at all nine images and at my own filled-versus-empty and text-zoom captures.

- **Overview desktop (1440), light and dark.** Three groups, sm / md / lg, six cells each (five on the first row, error wrapping to a second), no captions. Everything is legible, nothing clipped. The filled cell (4th) has the visibly darker border and the darker value text beside the grey placeholder; hover (2nd, forced) and focus (3rd, ring with its gap, pale blue in dark) are right; error is red (pale red in dark), disabled a muted fill with dimmed text and chevron. In dark, the forced-hover empty cell and the filled cell have near-identical borders (select-qa-9). **Only 18 of the 30 matrix cells are drawn** (select-qa-7).
- **Tablet (834)**: two rows of three per size, no clipping or overlap. **Mobile (390)**: one column, all 18 stacked, ring not clipped at the page edge, the chevron aligned at the inset.
- **Filled against empty** (`visual-filled-vs-empty-light.png`, `-dark.png`; sm, md, lg, then error with a value and disabled with a value): at every size the value reads one weight lighter than the old label style and larger at md and lg; the chevron stays centred on the text; padding is unchanged; the filled border reads clearly darker than the empty one in light, and about one step lighter in dark.
- `visual-playground-320.png`: label and 240px control fit, no horizontal scroll. `visual-playground-zoom200.png` (640px at 2x): scaled together, nothing clipped. `visual-overview-reduced-motion.png`: identical to the default capture.
- Anti-"AI look" (01 §4): 0 hits. No gradients, glass or glow; radius is the control role; hover is a token border change with no transform.
- Not tested: text spacing (SC 1.4.12), a real 400 % zoom, `forced-colors`.

### Layers not run

- **Screen reader (VoiceOver, Guidepup): not run (held for the designer).** `verify-sr.mjs` was not started. Select's scenarios (Field's Required, Form Submit and Form Submit Fallback cover the Select-in-Field path) are unchanged by this diff, which touches no markup or ARIA.
- **Live site smoke: not run (commit not deployed).** The Chrome tools are present, but 5862e96 and d3886e7 are local and the deployed Storybook does not carry the change.
- Firefox, WebKit, NVDA: not run (platform).

### Manual — left for the designer

- **screen-reader**: the held layer; Playground and Field in error, both modes.
- **visual-matrix**: the nine PNGs are in `artifacts/`. Accept after select-qa-7 is fixed (the matrix is incomplete) and with select-qa-9 in mind.
- **keyboard-review**: Escape closing the open list, and the arrow keys changing the value inside the native popup (select-qa-4).

### Not checked

The 30 Figma variant ids against component set 214:1255 (no Figma tools); Code Connect Tier 2; the React wrapper at runtime; Firefox and Safari rendering; text spacing and `forced-colors`; mutation testing of the new assertions (select-qa-8 and select-qa-10 are by reading, not by mutation, because I do not edit the component); the hover-on-filled cell in Storybook (it does not exist, select-qa-7), measured on my own fixture instead.

---

## Earlier run — component-qa, 2026-09-21T16:05Z, trigger build

Kept as recorded: verdict pass-with-improvements, 117/117 tests, findings select-qa-1 to select-qa-6 (all still listed in the front matter above; qa-1 and qa-2 were accepted in the bus (to-code, Select build review), qa-4 stays manual, and qa-3, qa-5 and qa-6 were not re-examined by this run beyond the Code Connect parse). Headings are demoted one level.

**Verdict: pass-with-improvements.** No blockers or majors. Six improvements are open below; qa-1 and qa-2 are judgement calls that changed what a document says, and the designer should read them.

### Automated

- **Unit tests** — 117/117 (`cd packages/core && bunx vitest run src/select`; 265 in `@ds/core`). One `describe` per testable criterion id in `select.ac.md`. happy-dom has no layout, no `:hover`, no `@media` and no ElementInternals, so styling criteria are asserted against the token references in `static styles`, cross-checked with the real `tokens.css` / `motion.css` and with `select.spec.json` (exactly the 12 `select/*` tokens, no more, no fewer), and ElementInternals is a stub that records what the component sends it. It was mutation-tested with 21 mutations (native `disabled` in place of `aria-disabled`, the key block removed, Enter or Tab wrongly blocked, hover and disabled tokens swapped, a raw colour, the label sync removed, `ds-change` fired when unchanged, while disabled and non-composed, `delegatesFocus` off, the breakpoint moved, `aria-invalid` removed, the form value not cleared when disabled, the extender opening a disabled select, mousedown and input not swallowed, the ring offset removed). All are caught except one that is equivalent: dropping `syncControlState(); return;` from the disabled branch of `handleChange` changes nothing observable, because the value has just been reverted and the equality guard on the next line returns anyway. Removing the whole branch is caught.
- **Contrast (SC 1.4.3, 1.4.11)** — pass. Placeholder and value text ≥ 4.5:1 on the fill, default / hover / focus / error borders ≥ 3:1 against `background/default`, the chevron ≥ 3:1 on the fill, in light and dark. Disabled is exempt (inactive component) and checked to stay inside the 1.5–3:1 "reads as disabled" band (F12a). Focus ring ≥ 3:1 against `background/default`, `/subtle` and `/muted` in both modes.
- **Tokens (R1, R2, R5)** — pass. No colour literal, no raw `px` outside the `calc(… * 1px)` wrapper, no primitive token; every `var()` fallback equals the value the token build emits.
- **axe** — 0 violations, twice: in happy-dom on 8 configurations × 2 modes, and in real Chromium on all 11 stories × 2 themes with real layout and real colour contrast.
- **Full repo, forced (no cache)** — `bun run typecheck --force` 12/12, `bun run build --force` 6/6, `bun run test --force` 12/12; `@ds/figma` drift test 26/26; storybook test-runner 12 suites / 49 tests; story runtime "53 entries checked · 0 failures".

### Real browser (Chromium via Playwright, built Storybook, 55 checks, all pass)

`apps/storybook/scripts/verify-select-browser.mjs`, run from the storybook `test` script (exit codes of all four batteries are combined, checked by feeding it a failing fourth). Mutation-tested against the built bundle: native `disabled` fails 6 checks, the key block removed fails 1, the hover token pointed at the default fails 3, the label sync removed fails 4.

One defect was found by CI, not locally: the axe step waited a fixed 80 ms after each story loaded, but Storybook's a11y addon runs its own axe pass in the story iframe shortly after render, and axe-core refuses to start while another run is in flight. On a fast laptop the wait was enough; on the CI runner the harness crashed with "Axe is already running". `CPU_THROTTLE=4 node scripts/verify-select-browser.mjs` reproduces it; the step now waits for the addon's pass and retries on the collision, and the battery passes at 1×, 4× and 8× throttle. Button's battery has the same shape and passes at 6× throttle, so it is not known to be affected.

- **Computed colours equal the tokens** for background, border, text and chevron in default, filled, error and disabled, in both modes, and on real `:hover` and Tab focus.
- **Focus** — Tab lands on the inner select, the ring is `3px solid` in `color/action/primary/focus` with a `3px` offset, error plus focus keeps the error border and draws the ring, and a mouse click draws the same outline as a bare `<select>` (select-qa-2).
- **Sizes** — heights, inline padding, gap and chevron size from tokens; width independent of the chosen value; a long option is clipped inside the control; Overview has no horizontal overflow at 320 px.
- **Options** — options and optgroups mirrored, the placeholder is a hidden disabled first option, options added or removed later appear.
- **`ds-change`** — one event per real change, none on re-selecting the current option, none while disabled.
- **Disabled (R8)** — `aria-disabled="true"`, no native attribute, keeps keyboard focus (Tab lands, next Tab leaves), Space / Enter / Alt+ArrowDown / arrows / type-ahead / Home / End neither open the list nor change the value, a click focuses without opening.
- **Form** — `name` submitted, `required` blocks and clears, reset restores the initial value, a disabled select is not submitted.
- **Accessible name** — from `<label for>` (its text is copied), from `aria-label`, never from the placeholder, and it follows edits to the label text.
- **Hit area (F28)** — at 390, 800 and 1400 px: `sm` and `md` extended to 44 on tablet and mobile, `lg` never, nothing extended at 1400.
- **Reduced motion** — with `prefers-reduced-motion: reduce` forced, the hover transition duration is `0s`; the chevron never animates.

### Anti-"AI look" (01 §4)

0 hits, judged from the rendered Overview in light and dark. No gradients, glass or glow; the radius is the `control` role; hover is a token border change with no transform; the disabled cell is dimmed, not blurred.

### Manual — left for the designer

- **screen-reader** — VoiceOver or NVDA on Playground: is the select announced with its label, "dimmed" when disabled, "invalid" when in error; how the open list reads.
- **keyboard-review** — Escape closes the open list (select-qa-4).
- **visual-matrix** — Overview × light/dark × desktop/tablet/mobile. Desktop light and dark were looked at; tablet and mobile captures were not taken.
- **zoom-review** — a real 200 % browser zoom. Checked here only as the viewport-width equivalent.

### Not checked

`figma connect parse` and Dev Mode rendering (select-qa-5), whether Figma's changelog carries this build's headline (select-qa-6), the React wrapper's runtime behaviour (it typechecks and builds; no test renders it, `createComponent` being the same call Icon and Button use, so C12 is not asserted), the platform's FACE handling of a disabled form-associated custom element (only Chromium was run), and the pairing with `ds-field` (select-qa-3).
