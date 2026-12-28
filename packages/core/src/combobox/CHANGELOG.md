## 2026-12-28 · v0.2.0 · Combobox: chevron centred under Input's clear button

<!-- {"id": "combobox-log-18", "date": "2026-12-28", "version": "0.2.0", "type": "fix", "by": "agent", "requestedBy": "designer", "specVersion": "0.1.0", "qa": "pass", "breaking": false, "figma": "652:1934", "stories": [], "decisions": [{"kind": "rule", "status": "unreviewed", "summary": "Chevron centre = Input clear-button centre (gap + half of size/component/xs), not the text inset"}], "open": []} -->

**What changed.** The chevron now sits on the same centre line as Input's clear (x) button at every size: its gap plus half of `size/component/xs`, less half the icon. Select was 4 to 12px further in, Combobox 4 to 7px.

**Why.** Alfredo, testing Kindling in a small flow: the x and the chevron should align, and moving the chevron looked better than moving the x.

**Look at.** Storybook › Combobox › Overview, both modes, next to Input.

**QA.** pass. VoiceOver and live site not run.

**Figma.** Masters updated to match: the chevron sits in a 24px slot (`size/component/xs`) and the box's right padding is `spacing/inline/xs` (small) or `spacing/inline/sm` (medium, large). Measured chevron centre from the edge: 17 / 21 / 21 px. No new token. Handoff-sheet wording not re-read.

**Open.** None.

## 2026-12-24 · v0.2.0 · QA notes closed, Safari gap accepted

<!-- {"id": "combobox-log-17", "date": "2026-12-24", "version": "0.2.0", "type": "docs", "by": "agent", "requestedBy": "qa", "specVersion": "0.1.0", "qa": "pass-with-improvements", "breaking": false, "figma": "652:1934", "stories": ["Playground", "Preselected"], "tokens": {"added": [], "removed": [], "renamed": []}, "decisions": [{"kind": "rule", "status": "unreviewed", "summary": "A selected option stays active on open; Safari not speaking it until the next move is an accepted known gap (design-reviewer 2026-12-24)"}], "open": []} -->

**What changed.** combobox-qa-16 to -19 are resolved: the docs name the Safari gap for a selected option, combobox-a11y-7 reads one way, the Figma sheet and the spec say the same, and the VoiceOver scenarios say which checks are known gaps. combobox-qa-8 is accepted. No component code changed.

## 2026-12-24 · v0.2.0 · QA: opening with no option highlighted

<!-- {"id": "combobox-log-16", "date": "2026-12-24", "version": "0.2.0", "type": "docs", "by": "agent", "requestedBy": "qa", "specVersion": "0.1.0", "qa": "pass-with-improvements", "breaking": false, "figma": "652:1934", "stories": ["Playground", "Preselected"], "tokens": {"added": [], "removed": [], "renamed": []}, "decisions": [], "open": ["combobox-qa-8: option active on open not read", "combobox-qa-16 to combobox-qa-19: docs gap, wording of combobox-a11y-7, Figma spec block, VoiceOver scenarios for a known gap"]} -->

**What changed.** Nothing in the component. QA of combobox-log-15: it behaves as ruled.

**Why.** Re-run after a change.

**Look at.** combobox.qa.md, first section.

**QA.** Pass with improvements. VoiceOver not run (needs a Mac).

## 2026-12-24 · v0.2.0 · Opens with no option highlighted when nothing is selected

<!-- {"id": "combobox-log-15", "date": "2026-12-24", "version": "0.2.0", "type": "fix", "by": "agent", "requestedBy": "designer", "specVersion": "0.1.0", "qa": "not-run", "breaking": false, "figma": "652:1934", "stories": ["Playground"], "tokens": {"added": [], "removed": [], "renamed": []}, "decisions": [{"kind": "rule", "status": "unreviewed", "summary": "With nothing selected the list opens with no active option; the first arrow key enters it (design-reviewer 2026-12-24)"}], "open": ["combobox-qa-8: an option reached by Home, End or a letter while opening is not read until the next move"]} -->

**What changed.** With nothing selected, the list opens with no option highlighted. The first arrow key goes to the first option (up: the last); Enter and Space do nothing until an option is active, and Tab closes without a change. With a value, nothing changes.

**Why.** VoiceOver never read an option made active while the list opened, so the first one was skipped in silence. Heard fixed in Safari and Chrome (run 5).

**Look at.** Playground, with and without VoiceOver; combobox-int-1 to -5.

**QA.** Unit tests and the battery (56/56) pass; component QA follows.

## 2026-12-24 · v0.2.0 · Heard by VoiceOver

<!-- {"id": "combobox-log-14", "date": "2026-12-24", "version": "0.2.0", "type": "docs", "by": "agent", "requestedBy": "designer", "specVersion": "0.1.0", "qa": "pass-with-improvements", "breaking": false, "figma": "652:1934", "stories": ["Playground", "Preview", "In A Field"], "tokens": {"added": [], "removed": [], "renamed": []}, "decisions": [], "open": ["The option that is active when the list opens is not read: Safari always, Chrome when nothing is selected"]} -->

**What changed.** Nothing in the component. Safari now reads the option you move to. The option that is active on open is still not read (Safari always, Chrome with nothing selected).

**Why.** Re-run after combobox-log-10.

## 2026-12-24 · v0.2.0 · One close event for every open

<!-- {"id": "combobox-log-13", "date": "2026-12-24", "version": "0.2.0", "type": "fix", "by": "agent", "requestedBy": "qa", "specVersion": "0.1.0", "qa": "pass-with-improvements", "breaking": false, "figma": "652:1934", "stories": ["Playground"], "tokens": {"added": [], "removed": [], "renamed": []}, "decisions": [], "open": ["combobox-qa-7 and combobox-qa-8: VoiceOver re-run on the Mac"]} -->

**What changed.** A combobox that closes while it is taken out of the page fires `ds-close` again, and one that is moved while open does not fire `ds-open` twice (combobox-qa-15).

**Why.** Found by the QA re-check (combobox-log-12), introduced by combobox-log-11.

**Look at.** combobox.test.ts (combobox-qa-11, -15).

**QA.** Unit tests and the battery pass. The verdict is the re-check's; this fix was checked by its tests only.

## 2026-12-24 · v0.2.0 · QA re-check of the QA fixes

<!-- {"id": "combobox-log-12", "date": "2026-12-24", "version": "0.2.0", "type": "fix", "by": "agent", "requestedBy": "qa", "specVersion": "0.1.0", "qa": "pass-with-improvements", "breaking": false, "figma": "652:1934", "stories": ["Playground"], "tokens": {"added": [], "removed": [], "renamed": []}, "decisions": [], "open": ["combobox-qa-7 and combobox-qa-8: VoiceOver re-run on the Mac", "combobox-qa-15 minor, regression: ds-close is lost when the combobox closes while leaving the page"]} -->

**What changed.** Nothing in the component; QA re-check of 56e848c. combobox-qa-10 to combobox-qa-14 are resolved.

**Why.** combobox-log-11 asked for a re-check.

**Look at.** combobox.qa.md, combobox-qa-15.

**QA.** pass-with-improvements: battery 52/52, unit tests 86/86. VoiceOver, the live site and the visual matrix were not run.

**Open.** See the entry's open list.

## 2026-12-24 · v0.2.0 · QA fixes: Edge on iOS, moved while open

<!-- {"id": "combobox-log-11", "date": "2026-12-24", "version": "0.2.0", "type": "fix", "by": "agent", "requestedBy": "qa", "specVersion": "0.1.0", "qa": "not-run", "breaking": false, "figma": "652:1934", "stories": ["Playground"], "tokens": {"added": [], "removed": [], "renamed": []}, "decisions": [], "open": ["combobox-qa-7 and combobox-qa-8: VoiceOver re-run on the Mac", "QA re-check of combobox-qa-10 to combobox-qa-14"]} -->

**What changed.** Edge on iOS is told the options too (qa-10). A combobox moved in the page while open shows its popup again (qa-11). The hidden text is emptied when the active option goes away, and a key that lands on the option the pointer was on is still said (qa-12). Mini-log id and the scenario note corrected (qa-13, qa-14).

**Why.** Findings of the QA run of combobox-log-9.

**Look at.** combobox.test.ts, webkit.test.ts.

**QA.** Unit tests and the battery (52/52) pass; re-check follows.

## 2026-12-24 · v0.1.0 · QA run for the Safari announcer

<!-- {"id": "combobox-log-9", "date": "2026-12-24", "version": "0.1.0", "type": "fix", "by": "agent", "requestedBy": "qa", "specVersion": "0.1.0", "qa": "pass-with-improvements", "breaking": false, "figma": "652:1934", "stories": ["Playground", "In A Field"], "tokens": {"added": [], "removed": [], "renamed": []}, "decisions": [], "open": ["combobox-qa-7 and combobox-qa-8: hear the fix with VoiceOver on the Mac, Safari and Chrome", "combobox-qa-10 minor: Edge on iOS is not recognised as WebKit", "combobox-qa-11 minor: removed and put back while open, the popup is hidden but the state says open", "combobox-qa-12 to 14 improvements: announcer edge cases, duplicate log id, stale scenario note"]} -->

**What changed.** Nothing in the component; QA run only on 1f155d8.

**Why.** Trigger change: Safari speaks the options.

**Look at.** combobox.qa.md, findings 7 to 14.

**QA.** pass-with-improvements: battery 52/52, unit tests 83/83, axe 0. The Safari path was checked in Chromium with a Safari user agent; VoiceOver has not run on the fixed code.

**Open.** See the entry's open list.

## 2026-12-24 · v0.2.0 · Safari speaks the options

<!-- {"id": "combobox-log-10", "date": "2026-12-24", "version": "0.2.0", "type": "fix", "by": "agent", "requestedBy": "qa", "specVersion": "0.1.0", "qa": "not-run", "breaking": false, "figma": "652:1934", "stories": ["Playground", "In A Field"], "tokens": {"added": [], "removed": [], "renamed": []}, "decisions": [{"kind": "rule", "status": "unreviewed", "summary": "On WebKit only, the active option's label is also written to hidden live regions (design-reviewer 2026-12-24)"}], "open": ["VoiceOver re-run on the Mac: Safari options, and Chrome speaking the first option on open", "Known gap in Safari: position, group, selected and disabled are not spoken"]} -->

**What changed.** In Safari the combobox says the option it opens on and each option you move to, through hidden live regions (label only, never on hover, emptied on close). Nothing changes in other browsers. The active option is pointed at two frames after the popup opens. The In A Field story shows its own helper text again.

**Why.** The first VoiceOver run (Safari 27, macOS 27, 2026-12-24) never heard an option in Safari in 3 of 3 tries; Chrome read them, except the first one on open.

**Look at.** Playground in Safari with VoiceOver; combobox-a11y-7.

**QA.** Unit tests and the browser battery (52/52) pass; component QA follows.

**Open.** See the entry's open list.

## 2026-12-22 · v0.1.0 · First build of Combobox

<!-- {"id": "combobox-log-1", "date": "2026-12-22", "version": "0.1.0", "type": "feature", "by": "agent", "requestedBy": "designer", "specVersion": "0.1.0", "qa": "not-run", "breaking": false, "figma": "652:1934", "stories": ["Playground", "Small", "Groups", "Preselected", "Disabled Option", "Disabled", "Invalid", "Open", "Long List", "Right To Left", "Near The Edge", "In A Field", "Overview"], "tokens": {"added": [], "removed": [], "renamed": []}, "decisions": [{"kind": "rule", "status": "unreviewed", "summary": "activedescendant focus: DOM focus stays on the combobox, the one deliberate difference from Menu (design-reviewer 2026-12-22)"}, {"kind": "rule", "status": "unreviewed", "summary": "outside click or blur closes without changing the value, Tab commits (deviates from the APG blur-commits example)"}, {"kind": "rule", "status": "unreviewed", "summary": "aria-activedescendant uses ARIA element reflection across the shadow boundary; flag element-reflection"}], "open": ["QA not run", "screen-reader and live-site layers not run"]} -->

**What changed.** First build of `ds-combobox` (React `Combobox`), the select-only combobox: activedescendant focus model, script-managed popover with close reasons escape, outside, select, tab and trigger, type-ahead, CSS anchor positioning with a script fallback, `ds-change`, `ds-open` and `ds-close`, and form value.

**Why.** Public DS component per Alfredo (2026-12-22); the Combobox, Listbox and Listbox Option sheets (652:1934, 653:2350, 654:2668) were reviewed.

**Look at.** The Overview and Open stories, light and dark, and RTL.

**QA.** Not run yet for this build (component-qa is run by the parent session).

**Open.** See the entry's open list.

## 2026-12-22 · v0.1.0 · QA run (build)

<!-- {"id": "combobox-log-2", "date": "2026-12-22", "version": "0.1.0", "type": "fix", "by": "agent", "requestedBy": "qa", "specVersion": "0.1.0", "qa": "fail", "breaking": false, "figma": "652:1934", "stories": ["Overview", "In A Field"], "tokens": {"added": [], "removed": [], "renamed": []}, "decisions": [], "open": ["combobox-qa-1 major: In A Field host keeps aria-label and aria-description beside the inner combobox (duplicate name and description)", "combobox-qa-2 major: combobox, listbox and listbox-option specs and ACs fail schema validation", "combobox-qa-3 improvement: four Overview comboboxes all named Fruit", "combobox-qa-4 improvement: battery lacks ArrowUp, closed Home/End, Page keys, Tab-commits value", "screen-reader and live-site layers not run"]} -->

**What changed.** Nothing in the component; QA run only (verdict fail, see combobox.qa.md).

**Why.** Trigger build.

**Look at.** In A Field accessibility tree; schema validation output.

**QA.** fail: two major, two improvements.

**Open.** See the entry's open list.

## 2026-12-22 · v0.1.0 · QA re-run (change)

<!-- {"id": "combobox-log-4", "date": "2026-12-22", "version": "0.1.0", "type": "fix", "by": "agent", "requestedBy": "qa", "specVersion": "0.1.0", "qa": "pass", "breaking": false, "figma": "652:1934", "stories": ["Overview", "In A Field"], "tokens": {"added": [], "removed": [], "renamed": []}, "decisions": [], "open": ["screen-reader and live-site layers not run"]} -->

**What changed.** Nothing in the component; QA re-run only on c717459 (verdict pass).

**Why.** Trigger change: combobox-qa-1 to 4 were fixed.

**Look at.** combobox.qa.md; the visual matrix in artifacts.

**QA.** pass: all four earlier findings resolved, no new ones.

**Open.** VoiceOver and live-site layers not run.

## 2026-12-22 · v0.1.1 · QA run for popup radius 16 to 12

<!-- {"id": "combobox-log-5", "date": "2026-12-22", "version": "0.1.1", "type": "fix", "by": "agent", "requestedBy": "qa", "specVersion": "0.1.0", "qa": "pass", "breaking": false, "figma": "652:1934", "stories": ["Open"], "tokens": {"added": [], "removed": [], "renamed": []}, "decisions": [], "open": ["screen-reader and live-site layers not run"]} -->

**What changed.** Nothing in the component; QA run only on a303f36.

**Why.** Trigger change: the popup radius moved from 16 to 12.

**Look at.** artifacts/radius-open-light.png and radius-open-dark.png.

**QA.** pass: computed popup radius 12px, rows 6px, no clipping, batteries green.

**Open.** VoiceOver and live-site layers not run.

## 2026-12-22 · v0.2.0 · Combobox: optional preview

<!-- {"id": "combobox-log-6", "date": "2026-12-22", "version": "0.2.0", "type": "feature", "by": "agent", "requestedBy": "designer", "specVersion": "0.1.0", "qa": "not-run", "breaking": false, "figma": "647:11741", "stories": ["Preview"], "tokens": {"added": ["size/12", "size/36", "combobox/preview/width", "combobox/preview/height"], "removed": [], "renamed": []}, "decisions": [{"kind": "rule", "status": "unreviewed", "summary": "optional decorative Preview area 36x12, reserved whenever on, aria-hidden, consumer content via slot=preview, mirrored into the trigger; gap is the control's own gap (md 8, sm 4) so no gap token (design-reviewer 2026-12-22)"}], "open": ["QA not run for this change yet"]} -->

**What changed.** New boolean `preview`: reserves a 36 by 12 area before the value, copies the selected option's `slot="preview"` content into the trigger (no ids, aria-hidden), and turns `preview` on for its options.

**Why.** Studio's Neutral picker needs a colour preview in the field and the list; it drew the trigger's with a styling workaround. Approved by the designer on 2026-12-22 from the Figma draft.

**Look at.** The Preview story, light and dark.

**QA.** Browser battery 48/48; component-qa run after this entry.

**Open.** None.

## 2026-12-22 · v0.2.0 · QA run for Preview

<!-- {"id": "combobox-log-7", "date": "2026-12-22", "version": "0.2.0", "type": "fix", "by": "agent", "requestedBy": "qa", "specVersion": "0.1.0", "qa": "fail", "breaking": false, "figma": "647:11741", "stories": ["Preview"], "tokens": {"added": [], "removed": [], "renamed": []}, "decisions": [], "open": ["label getter includes Lit comment markers (combobox-qa-5)", "Kindling swatch uses non-existent tokens (combobox-qa-6)", "screen-reader and live-site layers not run"]} -->

**What changed.** Nothing in the component; QA run only on f4f67a9.

**Why.** Trigger change: optional preview.

**Look at.** artifacts/preview-open-light.png (trigger reads '?lit$...$Slate').

**QA.** fail: battery 48/48, axe 0, tests green, but the option label picks up Lit comment markers: trigger text and combobox AX value are wrong in the Preview story (combobox-qa-5, major); Kindling swatch is empty (combobox-qa-6, minor).

**Open.** Fix the label getter; VoiceOver and live-site layers not run.

## 2026-12-22 · v0.2.0 · QA re-run for Preview fixes

<!-- {"id": "combobox-log-8", "date": "2026-12-22", "version": "0.2.0", "type": "fix", "by": "agent", "requestedBy": "qa", "specVersion": "0.1.0", "qa": "pass", "breaking": false, "figma": "647:11741", "stories": ["Preview"], "tokens": {"added": [], "removed": [], "renamed": []}, "decisions": [], "open": ["screen-reader and live-site layers not run"]} -->

**What changed.** Nothing in the component; QA re-run on bc71809.

**Why.** Verify combobox-qa-5 (label read Lit markers) and combobox-qa-6 (empty Kindling swatch).

**Look at.** artifacts/qa2-preview-open-light.png.

**QA.** pass: both findings resolved; battery 50/50, axe 0, trigger and AX value read 'Slate'.

**Open.** VoiceOver and live-site layers not run.

## 2026-12-28 · v0.2.0 · QA run for the chevron alignment

<!-- {"id": "combobox-log-14", "date": "2026-12-28", "version": "0.2.0", "type": "fix", "by": "agent", "requestedBy": "qa", "specVersion": "0.1.0", "qa": "pass", "breaking": false, "figma": "647:11741", "stories": ["Overview"], "tokens": {"added": [], "removed": [], "renamed": []}, "decisions": [], "open": ["screen-reader and live-site layers not run"]} -->

**What changed.** Nothing in the component; QA run only on 23159f2.

**Why.** Trigger change: the chevron margin now centres it under Input's clear button.

**Look at.** artifacts/visual-overview-light-desktop.png (chevron inset from the border, aligned across cells).

**QA.** pass: battery 58/58, story runtime 287/0, axe clean, visual 9/9 no overflow; no new findings.

**Open.** VoiceOver and live-site layers not run.
