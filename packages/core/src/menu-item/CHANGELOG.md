## 2026-12-21 · v0.1.0 · First build of Menu Item

<!-- {"id": "menu-item-log-1", "date": "2026-12-21", "version": "0.1.0", "type": "feature", "by": "agent", "requestedBy": "designer", "specVersion": "0.1.0", "qa": "not-run", "breaking": false, "figma": "602:12160", "stories": ["Playground", "Types", "Sizes", "States", "With Checkable Rows", "Long Label", "Overview"], "tokens": {"added": [], "removed": [], "renamed": []}, "decisions": [{"kind": "rule", "status": "unreviewed", "summary": "Menu Item has its own folder (menu-item) so folder equals spec name; layer molecule"}, {"kind": "rule", "status": "unreviewed", "summary": "the menu sets size on every row and reserve-indicator-space on action rows when any checkbox or radio exists"}, {"kind": "tradeoff", "status": "unreviewed", "summary": "the shortcut shows only when both show-shortcut and shortcut are set (the sheet lists both)"}], "open": ["QA not run"]} -->

**What changed.** First build of Menu Item: `ds-menu-item` (React `MenuItem`), one row: action, danger, checkbox or radio, md or sm; role by ElementInternals; disabled is aria-disabled, focusable and blocks activation; emits `ds-activate`.

**Why.** The Menu handoff sheets (605:1335, 602:12160) were accepted.

**Look at.** The Types, States and With Checkable Rows stories.

**QA.** Not run yet for this build (component-qa is run by the parent session).

**Open.** See the entry's open list.

## 2026-12-22 · v0.1.0 · Align the Menu Item spec with the rulings

<!-- {"id": "menu-item-log-2", "date": "2026-12-22", "version": "0.1.0", "type": "fix", "by": "agent", "requestedBy": "designer", "specVersion": "0.1.0", "qa": "not-run", "breaking": false, "figma": "602:12160", "stories": ["Types", "States"], "tokens": {"added": [], "removed": [], "renamed": []}, "decisions": [{"kind": "rule", "status": "unreviewed", "summary": "size is a Menu property: inside a menu it overrides the row's own; the shortcut shows only when show-shortcut and shortcut are both set and is aria-hidden (design-reviewer 2026-12-21)"}], "open": ["QA of Menu Item still to run"]} -->

**What changed.** Spec text only: the size rule, the shortcut hint (aria-hidden, the consumer binds the key and sets `aria-keyshortcuts`), disabled behaviour, and the source path in the 08 block and `tools/spec-pipeline/blocks/menu-item.yaml`. No component code changed.

**Why.** design-reviewer ruled on the Menu build decisions on 2026-12-21.

**Look at.** The Menu Item sheet 08 and 09.

**QA.** Not run yet for Menu Item.

**Open.** See the entry's open list.

## 2026-12-22 · v0.1.0 · QA run for Menu Item

<!-- {"id": "menu-item-log-3", "date": "2026-12-22", "version": "0.1.0", "type": "fix", "by": "agent", "requestedBy": "qa", "specVersion": "0.1.0", "qa": "pass-with-improvements", "breaking": false, "stories": ["Playground", "Types", "Sizes", "States", "With Checkable Rows", "Long Label", "Overview"], "tokens": {"added": [], "removed": [], "renamed": []}, "decisions": [], "open": ["menu-item-qa-1: disabled indicator keeps its colour in forced colours (minor)", "menu-item-qa-2: Overview Small surface stretches (story layout)", "menu-item-qa-3: designer ruling on a focused disabled row's fill versus menu-item-int-3", "VoiceOver and live-site smoke not run"]} -->

**What changed.** No component change. QA report written (menu-item.qa.md, artifacts/).

**Why.** QA component Menu Item, commit 6eb323a.

**Look at.** menu-item.qa.md and artifacts/focus-*.png, forced-colors-states.png.

**QA.** pass-with-improvements: tests 1409/1409, axe 0 on the component, tree, R8, reserve alignment, focus without layout shift, zoom, reflow, reduced motion and contrast pass. One minor bug, two improvements. VoiceOver and live smoke not run.

**Open.** See the entry's open list.

## 2026-12-22 · v0.1.0 · Fix the Menu Item QA findings

<!-- {"id": "menu-item-log-4", "date": "2026-12-22", "version": "0.1.0", "type": "fix", "by": "agent", "requestedBy": "qa", "specVersion": "0.1.0", "qa": "pass-with-improvements", "breaking": false, "figma": "602:12160", "stories": ["States", "Overview"], "tokens": {"added": [], "removed": [], "renamed": []}, "decisions": ["A keyboard-focused disabled row keeps the hover fill plus the inset focus stroke (stays focusable per R8); pointer hover and pressed fills stay absent on disabled rows. Builder call, design-reviewer pending."], "open": ["VoiceOver and live-site smoke not run", "no menu-item.sr.json scenario file"]} -->

**What changed.** menu-item-qa-1: in forced colours a disabled row's check and dot now use GrayText like its label. menu-item-qa-2: the Overview story wrapper aligns to the start, so the Small surface hugs its rows. menu-item-qa-3: AC menu-item-int-3 now says pointer hover and pressed fills are absent on a disabled row, while a keyboard-focused one keeps the focus fill and inset stroke (WCAG 2.4.7).

**Why.** QA component Menu Item, commit 6eb323a.

**Look at.** The States story (disabled checked row in forced colours) and Overview.

**QA.** Verdict stays pass-with-improvements. Not re-run by component-qa: the battery covers the three fixes (verify-menu-browser.mjs).

**Open.** VoiceOver, live-site smoke, and a `menu-item.sr.json` scenario file.

## 2026-12-22 · v0.1.0 · QA re-run for Menu Item

<!-- {"id": "menu-item-log-5", "date": "2026-12-22", "version": "0.1.0", "type": "fix", "by": "agent", "requestedBy": "qa", "specVersion": "0.1.0", "qa": "pass", "breaking": false, "stories": ["Playground", "Types", "Sizes", "States", "With Checkable Rows", "Long Label", "Overview"], "tokens": {"added": [], "removed": [], "renamed": []}, "decisions": [], "open": ["VoiceOver and live-site smoke not run", "no menu-item.sr.json scenario file"]} -->

**What changed.** No component change. QA re-run at 736368a; menu-item.qa.md replaced (verdict pass).

**Why.** Confirm menu-item-qa-1, -2, -3 after 4af47aa.

**Look at.** menu-item.qa.md, artifacts/forced-colors-states.png, overview-*.png.

**QA.** pass: tests 1409/1409, menu battery 48/48, story runtime 0 failures, axe 0 component violations, all three findings fixed.

**Open.** VoiceOver, live-site smoke, menu-item.sr.json.
