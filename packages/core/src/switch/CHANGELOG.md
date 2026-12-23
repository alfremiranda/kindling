## 2026-12-23 · v0.1.4 · Third component-qa run of Switch: verdict pass-with-improvements

<!-- {"id":"switch-log-8","date":"2026-12-23","version":"0.1.4","type":"docs","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"pass-with-improvements","breaking":false,"stories":["Playground","Hidden Label","With Description","Settings List","In A Form","Overview"],"answers":[{"entry":"switch-log-7","answer":"QA run 3 done: ariaDescribedByElements and ariaLabelledByElements reach the native input next to the own description and label, one switch node, no host aria. switch-qa-11 (switch-log-5) is fixed. No new finding"}],"decisions":[{"kind":"tradeoff","status":"unreviewed","summary":"the root bun run test did not complete cleanly in this environment (a token-test race during a forced build, then ERR_CONNECTION_REFUSED on 6007 in the storybook step); the Switch battery 58/58, story runtime 286/286 and core unit tests 342/342 were run directly against a static build on port 6112, and the tokens test passes alone"},{"kind":"tradeoff","status":"unreviewed","summary":"my 200 percent zoom capture was over-scaled and is not evidence; only the scrollWidth check stands for 200 percent"}],"open":["switch-qa-6 to -10 remain improvements (see switch.qa.md)","the Enter decision is still the designer's to tick","VoiceOver run and live site not run","the visual matrix is the designer's to accept (gap changes in switch-log-6)"]} -->

**What changed.** Nothing in the component: this is the QA record. Verdict pass-with-improvements, no new finding.

**Why.** Trigger change, after switch-log-5, -6 and -7.

**QA.** Battery 58/58, story runtime 286/0, unit tests 342, tree sweep clean in both modes, aria-refs forwarding verified. Report: `packages/core/src/switch/switch.qa.md` (run 3 on top).

## 2026-11-26 · v0.1.4 · Switch: forwards ariaDescribedByElements and ariaLabelledByElements to its native element

<!-- {"id": "switch-log-7", "date": "2026-11-26", "version": "0.1.4", "type": "feature", "by": "agent", "requestedBy": "designer", "specVersion": "0.2.0", "qa": "not-run", "breaking": false, "figma": "333:4257", "stories": [], "decisions": [{"kind": "rule", "status": "accepted", "summary": "The host takes ariaDescribedByElements and ariaLabelledByElements and forwards them to its native element, next to the description or label the control already gives itself, through one shared mixin on every ds-* control (Cowork, 2026-11-10; the Tooltip's tier 2)"}], "open": ["QA pending"]} -->

**What changed.** The host has `ariaDescribedByElements` and `ariaLabelledByElements` (the shared `AriaRefs` mixin, `internal/aria-refs.ts`) and hands them to its native element, next to its own description or label; where the browser has no element reflection the text is mirrored as `aria-description` or `aria-label`. Nothing is visible and no existing attribute or prop changed.

**Why.** A `<ds-tooltip>` cannot point `aria-describedby` into a shadow root; Cowork ruled on 2026-11-10 that every `ds-*` control gets the same contract, not only Button.

**Look at.** The Tooltip's Overview story; the Tooltip's tests for this control.

**QA.** Not run yet.

## 2026-11-09 · v0.1.3 · Label-to-description gap

<!-- {"id":"switch-log-6","date":"2026-11-09","version":"0.1.3","type":"fix","by":"agent","requestedBy":"designer","specVersion":"0.2.0","qa":"not-run","breaking":false,"figma":"333:4257","stories":["Overview"],"decisions":[{"kind":"rule","status":"accepted","summary":"the 2 px label-to-description gap is spacing/stack/2xs; it was missing"},{"kind":"rule","status":"accepted","summary":"switch/track/off-hover now aliases color/border/strong (token-only, from the token re-sync), so the hover track no longer turns black in light mode or white in dark"}],"open":["QA has not been re-run"]} -->

**What changed.** The label and its description are 2 px apart. The off-hover track takes `color/border/strong` from the re-sync, with no code change.

**Why.** Cowork's rulings and Chrome review of 2026-11-09.

**Look at.** A Switch hovered off, in both modes.

**QA.** Not re-run.

## 2026-11-06 · v0.1.2 · Removing the aria-label attribute clears the name (switch-qa-11)

<!-- {"id":"switch-log-5","date":"2026-11-06","version":"0.1.2","type":"fix","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"not-run","breaking":false,"figma":"333:4257","stories":["Hidden Label"],"answers":[{"entry":"switch-log-4","answer":"switch-qa-11 is fixed in code; documenting the property form is left to the docs sentence below"}],"decisions":[{"kind":"rule","status":"unreviewed","summary":"removing the aria-label, aria-description or aria-required attribute clears the matching property: the attribute is taken off the host once it is mirrored, so a framework that drops the prop (aria-label undefined in React) calls removeAttribute on an attribute that is not there and no callback fires; removeAttribute is overridden to clear the property, and the component's own strip uses the base method so it does not clear what it just mirrored"}],"open":["QA re-run for this last change has not been done; a unit test covers it","switch-qa-6 to -10 as recorded in switch.qa.md","the Enter decision is for Cowork to confirm"]} -->

**What changed.** `removeAttribute('aria-label')` (or `aria-description`) clears the name or description again, so a framework that drops the prop stops announcing a stale name. One unit test (Switch 54).

**QA.** Not re-run for this one change; the unit test covers it.

## 2026-11-06 · v0.1.1 · Second component-qa run of Switch: verdict pass-with-improvements

<!-- {"id":"switch-log-4","date":"2026-11-06","version":"0.1.1","type":"docs","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"pass-with-improvements","breaking":false,"figma":"333:4257","stories":["Hidden Label","Playground","In A Form","Overview"],"answers":[{"entry":"switch-log-3","answer":"QA run 2 done: switch-qa-1 to -5 are resolved with real probes (attribute, property, set after mount, before upgrade, React-style, changed, toggled; held and modified Enter; history Back both ways; gap 12 measured). Open: -6 to -10 as recorded, one new improvement -11"}],"decisions":[{"kind":"rule","status":"unreviewed","summary":"switch-qa-11 is an improvement, not a bug: since the attribute is stripped from the host, removing it (a framework dropping aria-label) no longer clears the name; the name goes with el.ariaLabel = null. An edge case with a documented workaround"},{"kind":"tradeoff","status":"unreviewed","summary":"the track-to-label gap of 12 was not read again in Figma (no Figma tools in this run); it is accepted because the rendered row widths now match the drawing's 135 and 117 to 0.6 px"},{"kind":"tradeoff","status":"unreviewed","summary":"no root bun run test and no Storybook rebuild: the existing storybook-static was served on QA's own port 6102; Switch, Checkbox and Radio unit tests (204) and tsc for core and react ran alone"}],"open":["switch-qa-6 to -11 are improvements (see switch.qa.md)","the Enter decision is still the designer's to tick","the live VoiceOver run is parked (ruling A4); the live site once pushed and deployed","the visual matrix is the designer's to accept (the label moved 4 px with the 12 px gap)"]} -->

**What changed.** Nothing in the component: this is the QA record of the re-run. Verdict pass-with-improvements. The major and both minors from run 1 are resolved, so are the two improvements the fixes covered.

**Why.** Trigger change, after switch-log-3.

**QA.** Battery 57/57, story runtime 145 entries 0 failures, tree sweep clean, axe 0. Report: `packages/core/src/switch/switch.qa.md` (run 2 on top).

## 2026-11-06 · v0.1.1 · Fixes from the first QA run (fail): the host as a second named node, held Enter, Back, the gap

<!-- {"id":"switch-log-3","date":"2026-11-06","version":"0.1.1","type":"fix","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"not-run","breaking":false,"figma":"333:4257","stories":["Hidden Label","Playground"],"answers":[{"entry":"switch-log-2","answer":"switch-qa-1 (major), -2, -3, -4 and -5 are fixed; -6 to -10 are left as recorded"}],"decisions":[{"kind":"rule","status":"unreviewed","summary":"switch-qa-1: aria-label, aria-description (and aria-required) given as attributes are mirrored onto the native input and then taken off the host, because left there the browser exposes the host as a second named node above the control; the value stays in the property. The attribute is the documented form and the one the React wrapper uses, and every earlier check used the property form, so none saw it"},{"kind":"rule","status":"unreviewed","summary":"switch-qa-3: the form value carries a state string, on or off, as its second argument, so a history Back restores a box, radio or switch that the user turned off even when the markup had it on; the restore callbacks read that string"},{"kind":"rule","status":"unreviewed","summary":"switch-qa-2/-4: a held Enter toggles once (key repeat is ignored) and Enter with Ctrl, Cmd, Alt or Shift does nothing"},{"kind":"rule","status":"unreviewed","summary":"switch-qa-5: the gap between the track and the label is spacing/inline/md (12), read from the Figma layout (itemSpacing bound to spacing/inline/md on the Switch variants); my 8 was inferred and wrong. Checkbox and Radio were read too: their gap is spacing/inline/sm (8)"}],"open":["QA re-run for these fixes has not been done yet","switch-qa-6 to -10 (see switch.qa.md)","the Enter decision is for Cowork to confirm"]} -->

**What changed.** The major of the first run: `aria-label` as an attribute no longer leaves a named generic host above the switch. Also: a held Enter toggles once, modified Enter does nothing, a switch turned off comes back off after Back, and the track-to-label gap is 12 as Figma binds it. Unit tests 53; the battery checks the attribute form and the gap (57).

**Why.** component-qa fail; stop, fix, QA again.

**QA.** Re-run pending.

## 2026-11-06 · v0.1.0 · First component-qa run of Switch: verdict fail

<!-- {"id":"switch-log-2","date":"2026-11-06","version":"0.1.0","type":"docs","by":"agent","requestedBy":"qa","specVersion":"0.2.0","qa":"fail","breaking":false,"figma":"333:4257","stories":["Playground","Small","Medium","On","Hover","Focus","Disabled","With Description","Label Start","Hidden Label","Long Label","Settings List","In A Form","Overview"],"answers":[{"entry":"switch-log-1","answer":"QA run 1 done: verdict fail (1 major, 2 minor bugs, 7 improvements). Decision 1 (Enter) is acceptable as built, with held and modified Enter fixed; decision 2 (inset-inline-start, RTL) verified; decision 3 (gap 8) probably 12 by the Figma layer widths, to confirm in Figma; decisions 4 and 5 verified. The VoiceOver run is parked (ruling A4) and the live site not deployed."}],"decisions":[{"kind":"rule","status":"unreviewed","summary":"switch-qa-1 is rated major, not minor: the attribute form of aria-label, the documented way to name a hidden-label switch, leaves a second named generic node (the Field duplicate-group class) and AC switch-a11y-1 says no ARIA on the host; it has a workaround (the property form), which is why it is not a blocker. The same pattern exists in Checkbox and was not caught there"},{"kind":"rule","status":"unreviewed","summary":"switch-qa-2 (held Enter) and switch-qa-3 (a default-on switch turned off is restored on after history back) are rated minor as edge cases (Q7); the second is a pattern shared with Checkbox and Radio"},{"kind":"tradeoff","status":"unreviewed","summary":"neither the root `bun run test` nor a Storybook rebuild was run: the existing storybook-static was served on QA's own port 6102; typecheck of core and react ran alone with tsc --noEmit, the Switch unit tests and the figma suite alone through vitest; no Figma tools in this run, so the 8 px gap (switch-qa-5) is judged by arithmetic from the layer widths"}],"open":["switch-qa-1, -2 and -3 are bugs to fix before push; -4 to -10 are improvements (see switch.qa.md)","confirm the track-to-label gap in Figma (switch-qa-5)","the Enter decision is still the designer's to tick (needsHumanReview a11y-pattern-unclear)","the live VoiceOver run is parked (ruling A4); no switch.sr.json yet","the live site once pushed and deployed","the visual matrix (32 cells, light and dark) is the designer's to accept"]} -->

**What changed.** Nothing in the component: this is the QA record of the first build. Verdict fail: one major bug (a named generic host node when `aria-label` or `aria-description` is given as an attribute), two minor bugs (held Enter toggles on every repeat; a default-on switch turned off is restored on after history back), seven improvements. Unit tests 49/49, battery 56/56, story runtime 145 entries clean, axe 0 on 14 stories and 6 compositions in light and dark, 9 visual captures with 0 overflow.

**Why.** Independent QA after the first build (trigger build).

**Look at.** `switch.qa.md`, `switch-qa-1` first; the forced-colours captures and the focus-ring close-ups in `artifacts/`.

**QA.** Fail until `switch-qa-1`, `-2` and `-3` are fixed; then a re-run.

## 2026-11-06 · v0.1.0 · First build of Switch

<!-- {"id":"switch-log-1","date":"2026-11-06","version":"0.1.0","type":"feature","by":"agent","requestedBy":"designer","specVersion":"0.2.0","qa":"not-run","breaking":false,"figma":"333:4257","stories":["Playground","Small","Medium","On","Hover","Focus","Disabled","With Description","Label Start","Hidden Label","Long Label","Settings List","In A Form","Overview"],"tokens":{"added":[],"removed":[],"renamed":[]},"decisions":[{"kind":"rule","status":"unreviewed","summary":"the block says Enter toggles a switch (APG allows it). A native checkbox does not toggle on Enter, so ds-switch handles Enter itself and cancels the keydown, so Enter toggles and never submits a form from the switch; flagged as needsHumanReview a11y-pattern-unclear"},{"kind":"rule","status":"unreviewed","summary":"the thumb is positioned with inset-inline-start and transitions that property, so right-to-left mirrors it (off at the right end, on at the left) with no translate or left/right in the styles"},{"kind":"tradeoff","status":"unreviewed","summary":"the gap between the track and the label is spacing/inline/sm (8); the block does not name it and the Figma drawing is read from the layer widths (md 135, sm 117), so it is inferred, and the label/description gap is 0 as in Checkbox (Figma's primitive spacing/2 has no semantic token)"},{"kind":"rule","status":"unreviewed","summary":"in forced colours the track is outlined with a ButtonText thumb when off, Highlight with a HighlightText thumb when on, and GrayText when disabled, built in from the start after the Checkbox and Radio findings"},{"kind":"rule","status":"unreviewed","summary":"a switch has no invalid, required or error state (the block: it applies immediately), so ds-field does not mark it and a required group does not apply to it; ds-field already leaves a switch's own label as its name"},{"kind":"tradeoff","status":"unreviewed","summary":"the track is 20 tall at sm, under 24; a labelled row is as tall as the label line as drawn, and the extender gives 44 below 1280 px, the same spacing exception as Checkbox and Radio sm (SC 2.5.8)"}],"open":["QA for this build has not been run yet","the Enter decision (see decisions) is for Cowork to confirm","the label-to-description gap needs a token or a ruling (as Checkbox and Radio)","the live VoiceOver run is parked (ruling A4); no switch.sr.json yet","the live site for this build once it is pushed and deployed","the visual matrix (32 cells, light and dark) is the designer's to accept"]} -->

**What changed.** First build of Switch: `ds-switch` (React `Switch`), a setting that applies at once: a native `<input type=checkbox role=switch>` visually hidden under a drawn track and thumb inside a `<label>` whose whole row is the hit area; sm (32 by 20) and md (40 by 24); off and on, hover, focus and disabled; a label at the end or at the start of the row (the settings row: label first, switch at the far end, filling its container), a description and `hide-label` with a dev warning; form-associated; `ds-change` with `{ checked }`; Space and Enter toggle; the thumb slides on the inline axis over `duration/fast`, mirrored in right-to-left; forced colours built in. The 18 `switch/*` tokens were already synced. Spec generated from the Figma 08 block (0.2.0) and the canvas (32 variants, 38 token rows, 25 criteria); 49 unit tests; a real-browser battery of 56 checks; Code Connect template and recording.

**Why.** Batch A of the launch queue ends with Switch.

**Look at.** The Settings List and Label Start stories, the Overview (32 cells), the Enter decision.

**QA.** Not run yet for this build. Typecheck, unit tests, figma suite 52 and the Switch battery pass.
