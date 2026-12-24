## 2026-12-24 · v0.1.0 · Safari speaks the options

<!-- {"id": "combobox-log-8", "date": "2026-12-24", "version": "0.1.0", "type": "fix", "by": "agent", "requestedBy": "qa", "specVersion": "0.1.0", "qa": "not-run", "breaking": false, "figma": "652:1934", "stories": ["Playground", "In A Field"], "tokens": {"added": [], "removed": [], "renamed": []}, "decisions": [{"kind": "rule", "status": "unreviewed", "summary": "On WebKit only, the active option's label is also written to hidden live regions (design-reviewer 2026-12-24)"}], "open": ["VoiceOver re-run on the Mac: Safari options, and Chrome speaking the first option on open", "Known gap in Safari: position, group, selected and disabled are not spoken"]} -->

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
