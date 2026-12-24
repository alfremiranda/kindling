---
component: combobox
specVersion: 0.1.0
run: '2026-12-24T18:39:02Z'
trigger: change
verdict: pass-with-improvements
automated:
  tests: 86/86
  axe: 0
  contrast: pass
  tokens: pass
  modes: pass
  devices: pass
  reducedMotion: pass
manual: [screen-reader, visual-matrix]
aiLook:
  hits: 0
  verdict: pass
dod: [C22, C31]
artifacts:
  - packages/core/src/combobox/artifacts/visual-overview-light-desktop.png
  - packages/core/src/combobox/artifacts/visual-overview-light-tablet.png
  - packages/core/src/combobox/artifacts/visual-overview-light-mobile.png
  - packages/core/src/combobox/artifacts/visual-overview-dark-desktop.png
  - packages/core/src/combobox/artifacts/visual-overview-dark-tablet.png
  - packages/core/src/combobox/artifacts/visual-overview-dark-mobile.png
  - packages/core/src/combobox/artifacts/visual-playground-zoom200.png
  - packages/core/src/combobox/artifacts/visual-playground-320.png
  - packages/core/src/combobox/artifacts/visual-overview-reduced-motion.png
  - packages/core/src/combobox/artifacts/visual-summary.json
  - packages/core/src/combobox/artifacts/radius-open-light.png
  - packages/core/src/combobox/artifacts/radius-open-dark.png
  - packages/core/src/combobox/artifacts/preview-closed-light.png
  - packages/core/src/combobox/artifacts/preview-closed-dark.png
  - packages/core/src/combobox/artifacts/preview-open-light.png
  - packages/core/src/combobox/artifacts/preview-open-dark.png
  - packages/core/src/combobox/artifacts/preview-open-rtl.png
  - packages/core/src/combobox/artifacts/preview-open-zoom200.png
  - packages/core/src/combobox/artifacts/preview-320.png
  - packages/core/src/combobox/artifacts/preview-sm-open.png
  - packages/core/src/combobox/artifacts/preview-groups-open.png
  - packages/core/src/combobox/artifacts/preview-long-list-open.png
  - packages/core/src/combobox/artifacts/qa3-safari-ltr-1200.png
  - packages/core/src/combobox/artifacts/qa3-safari-rtl-320.png
  - packages/core/src/combobox/artifacts/qa4-edge-probe.txt
findings:
  - id: combobox-qa-1
    type: bug
    severity: major
    category: a11y
    source: "4.1.2 Name, Role, Value; QA layer 2 rule (no ancestor repeats the name or description)"
    where: { story: "In A Field", file: "packages/core/src/combobox/ds-combobox.ts" }
    observed: "Re-run on c717459: RESOLVED. Battery check 'in a Field: exactly one node carries the name' reads [[combobox, Favourite fruit]]: one named node, host no longer repeats name or description. First run: Full AX tree of In A Field exposes two named nodes: generic \"Favourite fruit\" [description \"Helper text\"] (the ds-combobox host, which keeps aria-label and aria-description set by ds-field) and, inside it, combobox \"Favourite fruit\". The ancestor repeats both the name and the description of the control. ds-select in ds-field exposes only the one combobox node (atoms-field--required: combobox:Country [Choose where we ship your order.]). This is the class of the Field duplicate-group bug; whether VoiceOver speaks it is not verified (layer 4 not run)."
    expected: "Exactly one named, described node per control; the Field pattern moves name and description to the inner control and leaves the host without them (see Select and Field)."
    repro: "Open molecules-combobox--in-a-field, read Accessibility.getFullAXTree; compare with atoms-field--required."
    fix: "After reading aria-label / aria-description from the host into the inner combobox, remove them from the host (or mark the host presentational), as ds-select does; add the ancestor-repeat assertion to verify-combobox-browser.mjs."
    ac: ["combobox-cmp-1", "combobox-a11y-1"]
  - id: combobox-qa-2
    type: bug
    severity: major
    category: rule
    source: "kickoff/schemas component-spec and acceptance-criteria schemas; 12 Definition of done (static layer)"
    where: { file: "packages/core/src/combobox/combobox.spec.json" }
    observed: "Re-run on c717459: RESOLVED. validate.mjs: ok for combobox, listbox and listbox-option (spec, ac, mini-logs, qa). First run: tools/spec-pipeline/validate.mjs combobox listbox listbox-option reports INVALID for all three specs and all three ACs. combobox spec: stateModel.variant.values[3]='open' not in enum; a11y.focus.model='activedescendant' not in enum (single, roving-tabindex, trap, none). listbox spec: token property 'min-width' and 'max-height' not in enum; focus.model 'activedescendant'. listbox-option spec: stateModel value 'active disabled' not in enum; token property 'padding-x' not in enum; focus.model. combobox ac: id 'combobox-res-1' does not match the (bld|int|trn|rsp|a11y|cnt|cmp) pattern (must be 'rsp'). listbox and listbox-option ac: 3 sections, schema needs at least 7. Mini-logs are valid (3/3). Menu and Select validate."
    expected: "Spec, ACs and mini-log entries validate against their schemas (static layer)."
    repro: "NODE_PATH=$PWD/node_modules/.bun/yaml@2.9.0/node_modules node tools/spec-pipeline/validate.mjs combobox listbox listbox-option"
    fix: "Builder or designer: either conform the files (rename AC id to combobox-rsp-1, map values to enum values) or propose the schema additions (activedescendant focus model, open state, min-width/max-height/padding-x token properties, fewer AC sections for part components) as a designer ruling. QA did not change schemas or files. Note validate.mjs needs the yaml module on NODE_PATH from the repo root."
    ac: ["combobox-a11y-2"]
  - id: combobox-qa-3
    type: improvement
    category: content
    source: "judgement; WCAG 2.4.6 Headings and Labels"
    where: { story: "Overview" }
    observed: "Re-run on c717459: RESOLVED. Overview labels are now 'Fruit, open', 'Fruit, small', 'Fruit, invalid', 'Fruit, disabled' (combobox.stories.ts:121-124). First run: Overview has four comboboxes, all named \"Fruit\" (AX tree: combobox:\"Fruit\" x4), so a screen reader user cannot tell them apart; Playground, Small, Groups and others use the same name."
    expected: "Distinct accessible names for distinct controls on one page."
    fix: "Give each Overview cell a distinct label (Open, Small, Invalid, Disabled)."
  - id: combobox-qa-4
    type: improvement
    category: ac
    source: "spec a11y.keyboard; 08 Q13"
    where: { file: "apps/storybook/scripts/verify-combobox-browser.mjs" }
    observed: "Re-run on c717459: RESOLVED. Battery is 44/44 and now asserts ArrowUp open, closed Home, PageUp clamped and Tab commits value (banana). First run: The battery does not exercise ArrowUp-to-open, Home/End on the closed trigger, Page Up/Page Down, or that Tab commits the active option (it asserts only 'Tab closes'). QA drove them by hand on Playground and all behave per the spec: ArrowUp opens on the last option, closed Home/End open on first/last, PageDown/PageUp move by 10 (clamped), Tab commits (value=banana)."
    expected: "Every key in a11y.keyboard asserted by the battery."
    fix: "Add those key checks and the Tab-commits value assertion."
  - id: combobox-qa-5
    type: bug
    severity: major
    category: a11y
    source: "listbox-option label getter must ignore preview content (change brief); 4.1.2 Name, Role, Value; 1.3.1"
    where: { story: "Preview", file: "packages/core/src/listbox-option/ds-listbox-option.ts:186-193" }
    observed: "Re-run on bc71809: RESOLVED. Trigger text is 'Slate', combobox AX value 'Slate' (name 'Neutral'), no 'lit$' in the page text, light and dark; battery 50/50 with the two new checks; listbox-option unit tests 39/39. First run: The option label getter adds node.textContent for every child node that is not a slot=preview element. For a Comment node textContent is its data, so the Lit marker comment that renders before the preview span is added to the label. In Preview every Lit-rendered option reads '?lit$712458892$Kindling', '?lit$712458892$Slate', '?lit$712458892$Stone'; only the plain 'No preview' option is right. The trigger shows the garbage in light, dark, RTL, 200% zoom and sm (artifacts/preview-open-light.png, preview-open-dark.png, preview-open-rtl.png, preview-open-zoom200.png, preview-sm-open.png). The AX tree combobox node has value '?lit$436162840$Slate' (name 'Neutral' is fine), so a screen reader would speak it. Type-ahead and the default option value (value || label) use the same label. The 48 battery checks and axe pass because the battery measures box sizes and the one named node, not the trigger text; unit tests run in happy-dom without Lit markers. The preview itself exposes nothing (aria-hidden span, copy has no ids; tree has one combobox, one listbox, four options)."
    expected: "Label is the option text only; the trigger shows 'Slate', the combobox value is 'Slate'."
    repro: "Open molecules-combobox--preview; read the trigger text, or Accessibility.getFullAXTree and look at the combobox value."
    fix: "In the label getter skip non-text, non-element nodes (only nodeType 1 and 3 count; textContent of a Comment must not be added). Add a battery/unit check that the trigger text equals the selected option's visible text in the Preview story and that the combobox AX value has no 'lit$'."
    ac: ["combobox-cmp-1"]
  - id: combobox-qa-6
    type: improvement
    severity: minor
    category: content
    source: "judgement; the Preview story should show four swatches"
    where: { story: "Preview", file: "packages/core/src/combobox/combobox.stories.ts:111" }
    observed: "Re-run on bc71809: RESOLVED. The Kindling swatch now draws (literal hex), light, dark, RTL and 320 viewed (artifacts/qa2-preview-open-*.png). First run: The Kindling option draws no swatch (empty reserved area in the list). Its strip uses var(--ds-color-gray-100/300/600/900); no --ds-color-gray-* custom property exists in packages/tokens/dist, so the fills are invalid and transparent."
    expected: "Every option with preview content shows its swatch (the Kindling row is the one that demonstrates the design system's own neutral)."
    fix: "Use a token that exists (check theme.css) for the Kindling strip."
  - id: combobox-qa-7
    type: improvement
    status: resolved # 2026-12-24: Safari reads the option you move to; the option active on open stays under combobox-qa-8
    category: a11y
    source: "4.1.2 Name, Role, Value; 4.1.3 Status Messages; ruling 2026-12-24 Combobox"
    where: { story: "Playground", file: "packages/core/src/combobox/ds-combobox.ts" }
    observed: "The Safari fix has not been heard yet. On the designer's Mac, before the fix, VoiceOver in Safari read name, value and expanded/collapsed but never an option (3 of 3 runs): a major bug at that point. In Chromium under a Safari user agent the fix writes what the ruling asks for (polite 'Apple' on open, then assertive 'Banana', 'Elderberry'), but that shows text in a live region, not speech. Logged without a severity because the fixed code has no observed failure; if the re-run still hears no option, this is a major bug."
    expected: "VoiceOver in Safari says the option active on open and each option moved to (scenarios open-move-choose and preview-is-silent)."
    repro: "On the Mac: bun run storybook:build, then node apps/storybook/scripts/verify-sr.mjs combobox."
    fix: "Re-run VoiceOver on the Mac (planned); resolve only when it is heard."
    ac: ["combobox-a11y-7"]
  - id: combobox-qa-8
    type: improvement
    category: a11y
    source: "4.1.2 Name, Role, Value"
    where: { story: "Playground", file: "packages/core/src/combobox/ds-combobox.ts" }
    observed: "Re-run 2026-12-24 (91a7ee7): STILL OPEN, narrowed in run 5 to a list opened with End, Home or a letter, and to a selected option in Safari; opening with nothing selected is fixed. Before run 5: the option active on open is not read: Safari with or without a value, Chrome when nothing is selected. Before the fix, VoiceOver in Chrome read 'Banana (2 of 5)' on a move but not 'Apple' on open. The fix now points ariaActiveDescendantElement at the option two frames after open; headless Chromium confirms it is set after open, but not that VoiceOver speaks it. Not heard yet."
    expected: "Chrome speaks the option active on open."
    repro: "Same VoiceOver run as combobox-qa-7, in Google Chrome; mark 'open' must contain Apple."
    fix: "Re-run VoiceOver on the Mac (planned)."
    status: open
    ac: ["combobox-a11y-2"]
  - id: combobox-qa-9
    type: bug
    severity: minor
    category: content
    source: "combobox-cmp-1"
    where: { story: "In A Field", file: "packages/core/src/combobox/combobox.stories.ts" }
    observed: "Found by VoiceOver on 2026-12-24: the story read 'Helper text' because it set a helper attribute ds-field does not have. RESOLVED in 1f155d8: the tree now exposes one combobox 'Favourite fruit', description 'Pick one.', repeated by no ancestor. Not heard again yet."
    expected: "The field's own helper text describes the combobox."
    repro: "Open molecules-combobox--in-a-field and read the combobox description in the accessibility tree."
    status: resolved
    ac: ["combobox-cmp-1"]
  - id: combobox-qa-10
    type: bug
    severity: minor
    category: a11y
    source: "ruling 2026-12-24 Combobox (WebKit only); combobox-a11y-7"
    where: { story: "Playground", file: "packages/core/src/internal/webkit.ts" }
    observed: "Re-check on 56e848c: RESOLVED. With the EdgiOS user agent, ArrowDown twice writes 'Banana' to the assertive region. First run: isWebKit() is false for Edge on iOS, which is WebKit: the 'Edg' in the exclusion also matches 'EdgiOS'. With that user agent both regions stay empty after open and ArrowDown. The function's own comment says it covers every browser on iOS; the unit test covers Chrome on iOS only."
    expected: "Every WebKit browser gets the announcer."
    repro: "Chromium with user agent '... AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 EdgiOS/140.0.0.0 Mobile/15E148 Safari/604.1'; Playground; ArrowDown twice; read .announce."
    fix: "Drop Edg from the exclusion (desktop and Android Edge also carry 'Chrome'), and add an EdgiOS case to webkit.test.ts."
    status: resolved
    ac: ["combobox-a11y-7"]
  - id: combobox-qa-11
    type: bug
    severity: minor
    category: a11y
    source: "4.1.2 Name, Role, Value; combobox-a11y-2"
    where: { story: "Playground", file: "packages/core/src/combobox/ds-combobox.ts:352-366" }
    observed: "Re-check on 56e848c: RESOLVED. Removed and put back while open, also within the two frames: open, aria-expanded, a shown popup and the active option Apple agree. The fix loses ds-close in other cases, see combobox-qa-15. First run: Removed and put back while open, the combobox stays open=true and aria-expanded=true but the popup is not shown, and arrow keys move (and announce) options nobody can see. The stuck popup is older than this change. New with it: if removed within the two-frame wait, ariaActiveDescendantElement stays unset after reconnecting, until the next key move or render (the pending frame is cancelled and never rescheduled). Escape then reopen recovers. In Chromium a focused combobox closes by its focusout on removal; with that event suppressed it gets stuck too. WebKit's own event behaviour was not tested."
    expected: "After reconnecting, the state and the popup agree: closed, or shown again with the active option set."
    repro: "Playground, trigger not focused: const h = document.querySelector('ds-combobox'), p = h.parentNode; h.show(); await h.updateComplete; h.remove(); p.append(h). Read h.open (true), .popup:popover-open (no match), trigger.ariaActiveDescendantElement (null)."
    fix: "Close on disconnect, or reconcile again in connectedCallback; add a unit test."
    status: resolved
    ac: ["combobox-a11y-2"]
    proposedAc: "Given an open combobox, when it is removed from the page and put back, then aria-expanded, the popup and the active option agree."
  - id: combobox-qa-12
    type: improvement
    category: a11y
    source: "judgement; combobox-a11y-7"
    where: { story: "Playground", file: "packages/core/src/combobox/ds-combobox.ts" }
    observed: "Re-check on 56e848c: RESOLVED. (1) The region is empty after the active option is removed; (2) End, hover Apple, Home writes 'Apple'. First run: Two edge cases leave the announcer behind the active option on WebKit. (1) Removing the active option while open leaves its label in the region (active null, region 'Banana') until the next move or close. (2) If the pointer already made an option active, a key landing on that same option says nothing: End, hover Apple, Home leaves the region on 'Elderberry'."
    expected: "The region never holds an option that is gone; a key press that lands on an option not yet spoken says it."
    repro: "Safari user agent, Playground, focus: (1) ArrowDown twice, remove ds-listbox-option[active]; (2) ArrowDown, End, hover Apple, Home."
    fix: "Clear the regions when setActive(null) runs; remember the last option spoken and compare with that for keyboard moves."
    status: resolved
    ac: ["combobox-a11y-7"]
  - id: combobox-qa-13
    type: improvement
    category: rule
    source: "R23 mini log"
    where: { file: "packages/core/src/combobox/CHANGELOG.md" }
    observed: "Re-check on 56e848c: RESOLVED. The Safari entry is combobox-log-10 at v0.2.0 and no id repeats. First run: The id combobox-log-8 is used twice: the 2026-12-24 Safari entry and the 2026-12-22 QA re-run for Preview. The validator does not catch duplicate ids. The Safari entry also says v0.1.0, after entries at v0.2.0."
    expected: "One id per entry."
    fix: "Builder: renumber the Safari entry (combobox-log-10 is free) and check its version; consider a uniqueness check in validate.mjs."
    status: resolved
  - id: combobox-qa-14
    type: improvement
    category: content
    source: "judgement; ruling 2026-12-24 Combobox"
    where: { file: "packages/core/src/combobox/combobox.sr.json" }
    observed: "Re-check on 56e848c: RESOLVED. The note gives the 2026-12-24 run and the known Safari gaps, and no longer mentions Cherry. First run: The note still says it was written before the first VoiceOver run and that Cherry is 'said as dimmed'. The run has happened, and in Safari a disabled state is a known gap that is not spoken. No scenario reaches Cherry."
    expected: "The note matches what is known."
    fix: "Update the note with the Mac re-run."
    status: resolved
  - id: combobox-qa-15
    type: bug
    status: resolved # 2026-12-24, combobox-log-13: unit test for the event pairs
    severity: minor
    category: rule
    source: "combobox-int-5; events ds-close"
    where: { story: "Playground", file: "packages/core/src/combobox/ds-combobox.ts:370" }
    observed: "REGRESSION of 56e848c. disconnectedCallback now sets shown = false, so the close step in reconcile() is skipped when the combobox closes while leaving the page. ds-close never fires and the option keeps its active attribute until the next open. Seen in Chromium, each compared with the commit before, which fired ds-close: (C5) focused and open, then moved: ends closed, events ds-open only (before: ds-close outside); (C6) focused and open, then removed for good: the same; (C7) a ds-change handler that moves the combobox: ds-open, ds-change, no ds-close (before: ds-close select); (C3, C4) hide() while it is out of the page: the same. A combobox moved while open without focus fires ds-open a second time with no ds-close between. State, aria-expanded and the popup are right in all of them."
    expected: "Each ds-open is followed by one ds-close, and a closed combobox has no active option."
    repro: "Playground: focus the trigger, ArrowDown, then from code document.body.append(document.querySelector('ds-combobox')). Listen for ds-open and ds-close: only ds-open fires. Or packages/core/src/combobox/artifacts/qa4-edge-probe.txt, C3 to C7."
    fix: "Keep shown as it is on disconnect and correct it in connectedCallback only when open is still true, or run the close step (active option, ds-close) for a combobox that closed while leaving. On a re-show after a move, do not fire ds-open again. Add unit tests for the event pairs."
    ac: ["combobox-int-5"]
---

# Combobox QA

## 2026-12-24 · Short re-check of the QA fixes (trigger change, commit 56e848c)

Verdict: pass-with-improvements. combobox-qa-10 to -14 resolved with their original repros. One new minor bug, a regression of this commit: ds-close is lost when the combobox closes while leaving the page (combobox-qa-15). combobox-qa-7 and -8 stay open until VoiceOver is heard on the Mac.

1. Static: pass, reduced scope. Core typecheck pass; unit tests 86/86 (combobox, listbox, listbox-option, internal); schemas valid. No build, no full suite.
2. Tree and behaviour: pass, with the finding. Battery 52/52 on the existing Storybook build (port 6033). Ten own probes, run on this commit and on the one before it (artifacts/qa4-edge-probe.txt).
3. Visual: not run (by request, no visual change). The image paths above are from earlier runs.
4. Screen reader: not run (Linux).
5. Live site: not run (outside this re-check).

## 2026-12-24 · QA run for the Safari announcer (trigger change, commit 1f155d8)

Verdict: pass-with-improvements. No blocker or major seen in the fixed code; two minor bugs open (combobox-qa-10, combobox-qa-11). **The fix itself has not been heard**: VoiceOver last ran before it (combobox-qa-7 and combobox-qa-8 stay open until it is heard on the Mac; no option spoken there would be a major bug and a fail). Headless Chromium on Linux; the WebKit path was driven with a Safari user agent, not in Safari.

1. Static: pass, reduced scope. Core typecheck pass; unit tests 83/83 (combobox, which also covers listbox and listbox-option, and internal); schemas valid. Not run, left to CI: the full suite and the builds. Figma drift not verified: the spec's readAt is 2026-12-22, the properties file 2026-12-23, and Figma was not read.
2. Tree and behaviour: pass, with findings. Battery 52/52, axe 0 on 14 stories in both modes. Full tree under a Safari user agent on all 14 stories: one focusable named node per control, no ancestor repeating a name or description, invalid only on Invalid and the invalid Overview cell; Tab reaches each control once. verify-story-runtime not run (left to CI).
   - Holds: value changed while open, fast open and close, preselected, type-ahead on a closed combobox (hit, no hit, two letters), opening by mouse, disabled option, groups, preview, in a Field, opened from code without focus (silent), pointer resting where the popup opens.
   - ariaActiveDescendantElement: set in every case tried except a reconnect inside the two-frame wait (combobox-qa-11). If animation frames never fire (simulated), it stays unset on open and the next key move sets it.
3. Visual: pass. 9/9 without overflow, reduced motion clean; all nine images viewed (eight of them on one reduced contact sheet), nothing clipped or overlapping. With a 115-character option announced at 1200 and 320 px, LTR and RTL, page and control sizes are the same before and after, and the hidden text is not visible.
4. Screen reader: not run on this code (Linux). Last run 2026-12-24 on the designer's Mac, BEFORE this fix, as reported to QA (macOS 27.0.1, Safari 27.0.1, Chrome 159, Guidepup 0.39; logs not seen here). Safari: name, value and expanded/collapsed, never an option (3 of 3). Chrome: "Banana (2 of 5)", but not "Apple" on open. Preview silent, as intended. In A Field: "Helper text", a story bug, now fixed (combobox-qa-9). NVDA and Firefox: not run (platform).
5. Live site: not run (commit not deployed).

## 2026-12-22 · Re-run for the Preview fixes (trigger change, commit bc71809)

Verdict: pass. combobox-qa-5 and combobox-qa-6 resolved; no new findings. Headless Chromium on Linux; no VoiceOver started.

1. Static: pass. typecheck pass. Forced `bun run test`: 13 of 15 tasks in the full parallel run; `figma#test` and storybook `verify-story-runtime` failed only under load (same as earlier runs); alone: figma 92/92, story runtime 286 entries, 0 failures. Listbox Option and Combobox unit tests 39/39 (includes the comment-marker test). Not re-validated: schema validation, Figma readAt drift.
2. Tree and behaviour: pass. verify-combobox-browser 50/50 (axe 0 in both modes, plain trigger/label text, no marker text in AX value). Own full-tree read of Preview, light and dark: one combobox, name 'Neutral', value 'Slate'; no 'lit$' in page text.
3. Visual: pass. Viewed Preview closed and open light and dark, RTL, 320 (no horizontal scroll) and 200% zoom capture: trigger reads 'Slate', all three swatches (Kindling, Slate, Stone disabled dimmed) draw, 'No preview' aligns, RTL mirrors, active-row ring not clipped. Overview matrix and sm not regenerated or re-viewed this run (unchanged since the previous run).
4. Screen reader (VoiceOver): not run (Linux). NVDA and Firefox: not run (platform).
5. Live site: not run (no chrome tools used).

Artifacts: artifacts/qa2-preview-{closed,open}-{light,dark}.png, qa2-preview-open-rtl.png, qa2-preview-320.png, qa2-preview-open-zoom200.png.

## 2026-12-22 · QA run for the optional Preview (trigger change, commit f4f67a9)

Verdict: fail (one major finding, combobox-qa-5; one minor, combobox-qa-6). Headless Chromium on Linux; no VoiceOver started.

1. Static: pass. typecheck pass, build pass, forced `bun run test`: core 1447/1447, react 18, studio 14, figma 92 all pass. In the full parallel run `figma#test` failed once and the storybook suite hit EADDRINUSE on 6007 (a stale http-server of the session held the port) and a 404 console error on foundations-overview docs; neither relates to this change. Not re-validated by me this run: schema validation and Figma readAt drift (no Figma read).
2. Tree and behaviour: fail. verify-combobox-browser 48/48 (axe 0 on 14 stories incl. Preview, both modes; preview 36x12, copy aria-hidden, no ids, trigger 40 high, gap 8, area kept with no selection and for an option without content, disabled option full colour). verify-story-runtime 286 entries, 0 failures. Own tree read of Preview: one combobox (name Neutral, focusable), one listbox, four options, nothing from the preview exposed, no ancestor repeating the name. But the combobox value is '?lit$...$Slate' (combobox-qa-5).
3. Visual: fail on the same bug. verify-visual 9/9 no overflow, reduced motion clean. I looked at Preview closed/open light and dark, RTL, 200% zoom, 320 (no horizontal scroll), sm, and Groups and Long List with previews injected on some options. Layout is right in all: sm trigger 32 high (unchanged), preview 36x12, gap 4, options 24 high; in Group and Long List rows with and without a preview line up their labels; RTL mirrors the area to the right of the text; the disabled Stone swatch is at full colour. What is wrong is the trigger text ('?lit$...$Slate') and the missing Kindling swatch (combobox-qa-6). Other matrix images (Overview) regenerated, not individually viewed.
4. Screen reader (VoiceOver): not run (Linux). NVDA and Firefox: not run (platform).
5. Live site: not run (no chrome tools used).

Listbox Option: same bug lives in its label getter (finding 5); its tokens and 24-high rows are fine.

## Earlier runs

Re-run 2026-12-22, trigger change, commit c717459. Verdict: pass (all four earlier findings resolved, no new ones). No VoiceOver ran on this machine; no screen reader was started.

## Layers

1. Static: pass. typecheck pass, build pass, forced `bun run test`: 13 of 15 tasks passed; `figma#test` and storybook `verify-story-runtime` failed only in the full parallel run (load and timeout, same as the first run); each passes alone (figma 92/92, story runtime 285 entries/0 failures). validate.mjs: all ok. Spec to Figma drift: not verified (no generator for combobox; `readAt` vs date-only `recordedAt` not comparable), unchanged from the first run.
2. Tree and behaviour: pass. verify-combobox-browser 44/44 including axe 0 on 13 stories in both modes and the one-named-node check in a Field. Own full-tree reading was not repeated beyond that battery check.
3. Visual: pass. 9/9 without overflow, reduced motion clean. I viewed dark tablet (both popups fit, active row stroke, error and disabled correct). The other eight images were regenerated but not individually viewed this run; the designer should glance at the matrix.
4. Screen reader (VoiceOver): not run (Linux; no `combobox.sr.json` scenario file). NVDA and Firefox: not run (platform).
5. Live site: not run (no chrome tools used).

## 2026-12-22 · QA run for the popup radius change (trigger change, commit a303f36)

Verdict unchanged: pass. No new findings. Headless Chromium on Linux; no VoiceOver started.

- Static: typecheck pass, build pass (forced), storybook:build pass. Forced `bun run test`: all unit suites pass; in the full parallel run `figma#test` failed (timeout under load; passes alone, 92/92) and two `no console or page errors` checks failed on a 404 in the input/textarea batteries, which pass when run alone against the rebuilt storybook-static. Not related to this change.
- Tree and behaviour: pass. verify-combobox-browser 44/44, verify-story-runtime 285 entries, 0 failures (axe in both modes included).
- Radius (computed, open story, light and dark): ds-listbox.popup border-radius 12px; ds-listbox-option 6px; trigger 6px. Rows and field unchanged.
- Visual: verify-visual 9/9 clear, no overflow, reduced motion clean. Viewed radius-open-light (combobox) and radius-open-dark (menu): the 12px corners are clean, the inset active-row stroke on the first row is not clipped, the last row sits inside the clip with no cut corner.
- Not checked: the other matrix images individually, Figma variable re-alias (not read from Figma), VoiceOver, live site.

## 2026-12-24 · VoiceOver re-run after the fixes

VoiceOver on macOS 27.0.1, Guidepup 0.39 (`verify-sr.mjs`), Safari 27.0.1 and Chrome 159.0.8154.113, commit 91a7ee7 (merged as PR 39).

- **Safari speaks the option you move to**: "Banana" after Arrow Down, once. Before the fix nothing was read (3 of 3).
- Chrome reads "Banana (2 of 5)" and, with a value, "Slate (2 of 4)" on open.
- In A Field reads its helper text ("Pick one.") in both; the preview is silent in both.
- **Still open: the option that is active when the list opens.** Safari does not read it, with or without a value ("Slate" and "Apple" not heard). Chrome does not read it when nothing is selected ("Apple" not heard). VoiceOver only says "You are currently on a selectable list item". Setting the active option two frames after opening did not change that. The next arrow key is read.
- 5 of 8 scenarios pass; the 3 failures are all this one gap.

## 2026-12-24 · VoiceOver run 5, opening with no active option

VoiceOver on macOS 27.0.1, Guidepup 0.39, Safari 27.0.1 and Chrome 159, commit 535c5fa.

- **Opening is read in both browsers**: "expanded list Fruit 5 items", then "Apple" and "Banana" with Arrow Down (Chrome adds "(1 of 5)"), then the chosen value.
- Open: when End or a letter opens the list, the option it lands on is not read in either browser ("You are currently on a selectable list item"). Documented as a known gap (ruling 2026-12-24).
- Without the Safari announcements (a throwaway version), Safari read no option at all, so they stay.
- Changing when the active option is set (150 or 600 ms, polite or assertive) made no difference in run 4.

