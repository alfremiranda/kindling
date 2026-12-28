## 2026-12-21 · v0.1.0 · First build of Menu

<!-- {"id": "menu-log-1", "date": "2026-12-21", "version": "0.1.0", "type": "feature", "by": "agent", "requestedBy": "designer", "specVersion": "0.1.0", "qa": "not-run", "breaking": false, "figma": "605:1335", "stories": ["Playground", "Small", "Groups", "With Checkable Rows", "Open", "Near The Edge", "Right To Left", "In Context", "Overview"], "tokens": {"added": [], "removed": [], "renamed": []}, "decisions": [{"kind": "rule", "status": "unreviewed", "summary": "popover=manual with own light dismiss so close reasons (escape, outside, select, tab, trigger) are exact; the sheet says popover=auto and lists four reasons, 'trigger' is added"}, {"kind": "rule", "status": "unreviewed", "summary": "ds-menu-group element added to carry role=group and its label (the sheet's Group label is not a public part): flag group-element"}, {"kind": "tradeoff", "status": "unreviewed", "summary": "aria-haspopup and aria-expanded are set on the slotted trigger and on the inner button of a ds-* trigger: flag trigger-aria"}, {"kind": "rule", "status": "unreviewed", "summary": "anchor-name lives on the host (light-DOM anchor names are not visible inside the shadow tree), so the host must hug the trigger"}, {"kind": "rule", "status": "unreviewed", "summary": "disabled rows are reachable by arrows and skipped by typeahead; initial focus is the first (ArrowUp: last) enabled row"}], "open": ["QA not run", "group-element and trigger-aria need a human call"]} -->

**What changed.** First build of Menu: `ds-menu` (React `Menu`), a popover list opened from a trigger (APG Menu Button) with roving tabindex, typeahead, wrap, Home/End, Escape/Tab/outside close, CSS anchor positioning with a script fallback that flips, plus `ds-menu-group`.

**Why.** The Menu handoff sheets (605:1335, 602:12160) were accepted.

**Look at.** The Groups, With Checkable Rows and Near The Edge stories, light and dark, and RTL.

**QA.** Not run yet for this build (component-qa is run by the parent session).

**Open.** See the entry's open list.

## 2026-12-21 · v0.1.0 · QA run on Menu

<!-- {"id": "menu-log-2", "date": "2026-12-21", "version": "0.1.0", "type": "fix", "by": "agent", "requestedBy": "qa", "specVersion": "0.1.0", "qa": "fail", "breaking": false, "figma": "605:1335", "stories": ["Overview", "Open"], "tokens": {"added": [], "removed": [], "renamed": []}, "decisions": [], "open": ["menu-qa-1 major: Overview popups detach from triggers (host stretched by flex parent, anchor on host)", "menu-qa-2 improvement: Open story takes focus on load", "screen-reader and live-site layers not run"]} -->

**What changed.** QA run only; no component code touched. Verdict fail: one major bug (menu-qa-1), one improvement (menu-qa-2). Report in menu.qa.md.

**Look at.** Overview: both open popups sit 390 px below their triggers and overlap.

## 2026-12-22 · v0.1.0 · Fix Menu QA findings and align the spec with the rulings

<!-- {"id": "menu-log-3", "date": "2026-12-22", "version": "0.1.0", "type": "fix", "by": "agent", "requestedBy": "qa", "specVersion": "0.1.0", "qa": "not-run", "breaking": false, "figma": "605:1335", "stories": ["Overview", "Open"], "tokens": {"added": [], "removed": [], "renamed": []}, "decisions": [{"kind": "rule", "status": "unreviewed", "summary": "popover=manual with script-managed dismissal; close reasons escape, outside, select, tab, trigger (design-reviewer 2026-12-21)"}, {"kind": "rule", "status": "unreviewed", "summary": "public ds-menu-group carries role=group and the label; the menu owns aria-haspopup and aria-expanded on the trigger, no expanded prop on ds-button (design-reviewer 2026-12-21)"}, {"kind": "rule", "status": "unreviewed", "summary": "host is inline-block with align-self start so a stretching parent cannot move the anchor; open from code does not move focus; all rows disabled focuses the menu itself"}], "open": ["menu-qa-1 and menu-qa-2 fixed, QA re-run pending", "screen-reader and live-site layers not run"]} -->

**What changed.** menu-qa-1: the host now refuses to stretch (`block-size` and `inline-size: fit-content`, which switch off `align-items: stretch` while the parent's own alignment still places it), the Overview story wrapper aligns to the start, and the browser battery has a stretching-parent case. menu-qa-2: opening from code (the `open` attribute) no longer moves focus; a user open still focuses the first row. The inner button of a ds-* trigger loses `aria-haspopup` and `aria-expanded` when the menu is unwired. When every row is disabled, focus goes to the menu itself. A dev warning names a trigger that is not a button or ds-button. The spec, ACs (bld-7, int-7, int-8, int-9) and the Figma 08 block now carry the design-reviewer rulings; `tools/spec-pipeline/blocks/menu.yaml` and `menu-item.yaml` are written from them.

**Why.** QA failed the first build (menu-qa-1 major) and design-reviewer ruled on the ten build decisions.

**Look at.** Overview in light and dark: both popups sit just below their triggers. Open: nothing takes focus on load.

**QA.** Not re-run yet; component-qa runs again after this change.

**Open.** See the entry's open list.

## 2026-12-22 · v0.1.0 · QA re-run on Menu after the fixes

<!-- {"id": "menu-log-4", "date": "2026-12-22", "version": "0.1.0", "type": "fix", "by": "agent", "requestedBy": "qa", "specVersion": "0.1.0", "qa": "pass-with-improvements", "breaking": false, "figma": "605:1335", "stories": ["Overview", "Open"], "tokens": {"added": [], "removed": [], "renamed": []}, "decisions": [], "open": ["menu-qa-3 improvement: the two forced-open Overview menus overlap each other (story layout)", "screen-reader and live-site layers not run"]} -->

**What changed.** QA run only; no component code touched. menu-qa-1 and menu-qa-2 verified fixed. Verdict pass-with-improvements: one story-layout improvement (menu-qa-3). Report in menu.qa.md; the earlier fail verdict (menu-log-2) is replaced.

**Look at.** Overview: popups sit under their triggers but the Small menu still covers the right half of the Actions menu.

- menu-log-5 · 2026-12-22 · Overview story laid out in a grid so the two forced-open popups never overlap (menu-qa-3); verify-menu-browser checks it at desktop, tablet and mobile widths. No component code changed.

## 2026-12-22 · v0.1.1 · Menu popup corner 16 to 12

<!-- {"id": "menu-log-5", "date": "2026-12-22", "version": "0.1.1", "type": "fix", "by": "agent", "requestedBy": "designer", "specVersion": "0.1.0", "qa": "not-run", "breaking": false, "figma": "605:1335", "stories": ["Open"], "tokens": {"added": [], "removed": [], "renamed": []}, "decisions": [{"kind": "rule", "status": "unreviewed", "summary": "popup corners are radius/container (12), not radius/surface (16), so a popup reads as the same family as the 6px field and rows (designer, 2026-12-22)"}], "open": []} -->

**What changed.** `menu/radius` aliases `radius/container` (12) instead of `radius/surface` (16); the code fallback is 12.

**Why.** The designer saw the Combobox list rounder than the field and the rows (6). Menu and Combobox popups stay matched.

**Look at.** The Open story, light and dark.

**QA.** Not run for this change beyond the browser batteries.

**Open.** None.

## 2026-12-22 · v0.1.1 · QA run for popup radius 16 to 12

<!-- {"id": "menu-log-6", "date": "2026-12-22", "version": "0.1.1", "type": "fix", "by": "agent", "requestedBy": "qa", "specVersion": "0.1.0", "qa": "pass", "breaking": false, "figma": "605:1335", "stories": ["Open"], "tokens": {"added": [], "removed": [], "renamed": []}, "decisions": [], "open": ["screen-reader and live-site layers not run"]} -->

**What changed.** Nothing in the component; QA run only on a303f36.

**Why.** Trigger change: the popup radius moved from 16 to 12.

**Look at.** artifacts/radius-open-light.png and radius-open-dark.png.

**QA.** pass: computed popup radius 12px, rows 6px, no clipping, batteries green.

**Open.** VoiceOver and live-site layers not run.

## 2026-12-24 · v0.1.0 · Safari reads the rows

<!-- {"id": "menu-log-7", "date": "2026-12-24", "version": "0.1.0", "type": "fix", "by": "agent", "requestedBy": "designer", "specVersion": "0.1.0", "qa": "not-run", "breaking": false, "figma": "605:1335", "stories": ["Playground", "With Checkable Rows"], "tokens": {"added": [], "removed": [], "renamed": []}, "decisions": [{"kind": "tradeoff", "status": "unreviewed", "summary": "On WebKit the popup element is taken out and put back before each show, because VoiceOver in Safari is silent on a menu that was already in the page; found by comparing versions, the cause inside Safari is not known"}], "open": ["Hear the built component in Safari and Chrome"]} -->

**What changed.** In Safari, and in every browser on iOS, the popup is put into the page again each time the menu opens. Nothing else changes: focus, name, placement, events and other browsers are the same.

**Why.** VoiceOver in Safari said nothing when a menu without a labelled group opened or when focus moved in it. Compared on the Mac: this makes it read every row with its position.

**Look at.** Playground and With Checkable Rows in Safari with VoiceOver; menu-a11y-3.

**QA.** Unit tests 38/38 and the browser battery 52/52; component QA follows.

## 2026-12-25 · v0.1.0 · QA run for the Safari re-insertion

<!-- {"id": "menu-log-8", "date": "2026-12-25", "version": "0.1.0", "type": "fix", "by": "agent", "requestedBy": "qa", "specVersion": "0.1.0", "qa": "fail", "breaking": false, "figma": "605:1335", "stories": ["Playground", "With Checkable Rows"], "tokens": {"added": [], "removed": [], "renamed": []}, "decisions": [], "open": ["menu-qa-4: a moved menu has a dead trigger (older than this change)", "menu-qa-5: popup scroll position on open from code", "VoiceOver on the built component not run"]} -->

**What changed.** Nothing in the component; QA run only on 112640d.

**Why.** Trigger change: the popup is put into the page again on each open in WebKit.

**Look at.** menu.qa.md, menu-qa-4 and menu-qa-5.

**QA.** fail: a menu moved in the page no longer opens (menu-qa-4, older than this change). The re-insertion showed no functional regression with a Safari user agent.

**Open.** menu-qa-4, menu-qa-5, and VoiceOver on the built component.

## 2026-12-24 · v0.1.0 · A moved menu keeps working

<!-- {"id": "menu-log-9", "date": "2026-12-24", "version": "0.1.0", "type": "fix", "by": "agent", "requestedBy": "qa", "specVersion": "0.1.0", "qa": "not-run", "breaking": false, "figma": "605:1335", "stories": ["Playground"], "tokens": {"added": [], "removed": [], "renamed": []}, "decisions": [{"kind": "rule", "status": "unreviewed", "summary": "A menu moved while open is shown again with focus back on its row and no second ds-open, as Combobox does"}, {"kind": "tradeoff", "status": "unreviewed", "summary": "menu-qa-5 accepted: in Safari a long menu opened from code starts at the top instead of its last scroll position"}], "open": ["Hear the built component in Safari and Chrome"]} -->

**What changed.** Moving a menu in the page (a re-sorted list, a keyed re-order) no longer leaves its trigger dead (menu-qa-4, there since the first build). Moved while open, it is shown again and focus goes back to its row. Opened while out of the page, it is shown once it is back instead of throwing an error.

**Look at.** menu-int-10.

**QA.** To be repeated.

## 2026-12-25 · v0.1.0 · QA re-run for the moved menu

<!-- {"id": "menu-log-10", "date": "2026-12-25", "version": "0.1.0", "type": "fix", "by": "agent", "requestedBy": "qa", "specVersion": "0.1.0", "qa": "fail", "breaking": false, "figma": "605:1335", "stories": ["Playground"], "tokens": {"added": [], "removed": [], "renamed": []}, "decisions": [], "open": ["menu-qa-6 major: a menu moved while open takes focus from a text field", "menu-qa-7 minor: focus lost when a row action moves the menu", "menu-qa-8 minor: typed text survives a move", "VoiceOver on the built component not run"]} -->

**What changed.** Nothing in the component; QA run only on c45be1c.

**Why.** Trigger change: a menu moved in the page is wired and shown again.

**Look at.** menu.qa.md, menu-qa-6 to menu-qa-8.

**QA.** fail: menu-qa-4 is fixed, but a menu moved or put back while open takes focus from a field the person is typing in (menu-qa-6).

**Open.** menu-qa-6, menu-qa-7, menu-qa-8, and VoiceOver on the built component.

## 2026-12-24 · v0.1.0 · A moved menu leaves other focus alone

<!-- {"id": "menu-log-11", "date": "2026-12-24", "version": "0.1.0", "type": "fix", "by": "agent", "requestedBy": "qa", "specVersion": "0.1.0", "qa": "not-run", "breaking": false, "figma": "605:1335", "stories": ["Playground"], "tokens": {"added": [], "removed": [], "renamed": []}, "decisions": [], "open": ["Hear the built component in Safari and Chrome"]} -->

**What changed.** A menu put back in the page while open takes focus only when nothing else has it (menu-qa-6). Moved as it closes, focus still goes to the trigger, and a menu with every row disabled gets its own focus back (menu-qa-7). Letters typed before a move are forgotten (menu-qa-8).

**Look at.** menu-int-10.

**QA.** To be repeated.

## 2026-12-25 · v0.1.0 · QA third check for the moved menu

<!-- {"id": "menu-log-12", "date": "2026-12-25", "version": "0.1.0", "type": "fix", "by": "agent", "requestedBy": "qa", "specVersion": "0.1.0", "qa": "pass-with-improvements", "breaking": false, "figma": "605:1335", "stories": ["Playground", "With Checkable Rows"], "tokens": {"added": [], "removed": [], "renamed": []}, "decisions": [], "open": ["menu-qa-9 minor: no row focused when a ds-open handler moves the menu", "menu-qa-10 minor: open = false reuses the previous close reason", "menu-qa-11 minor: a row clicked with the mouse is not the one focused after a move", "VoiceOver on the built component not run"]} -->

**What changed.** Nothing in the component; QA run only on bc713c1.

**Why.** Trigger change: a menu put back in the page leaves other focus alone.

**Look at.** menu.qa.md, menu-qa-9 to menu-qa-11.

**QA.** pass-with-improvements: menu-qa-6, menu-qa-7 and menu-qa-8 are fixed; three minor findings.

**Open.** menu-qa-9, menu-qa-10, menu-qa-11, and VoiceOver on the built component.

## 2026-12-28 · v0.1.0 · Three small focus fixes

<!-- {"id": "menu-log-13", "date": "2026-12-28", "version": "0.1.0", "type": "fix", "by": "agent", "requestedBy": "designer", "specVersion": "0.1.0", "qa": "not-run", "breaking": false, "figma": "605:1335", "stories": ["Playground", "With Checkable Rows"], "tokens": {"added": [], "removed": [], "renamed": []}, "decisions": [], "open": ["Hear the built component in Safari and Chrome"]} -->

**What changed.** A menu moved by its own `ds-open` handler has focus on its first row (menu-qa-9). Closing with `open = false` no longer repeats the reason, or the focus rule, of the close before (menu-qa-10). A row clicked with the mouse is the menu's current row, so arrows and a move continue from it (menu-qa-11).

**Look at.** menu-int-4, menu-int-10.

**QA.** Follows.

## 2026-12-28 · v0.1.0 · QA run for the three focus fixes

<!-- {"id": "menu-log-14", "date": "2026-12-28", "version": "0.1.0", "type": "fix", "by": "agent", "requestedBy": "qa", "specVersion": "0.1.0", "qa": "pass-with-improvements", "breaking": false, "figma": "605:1335", "stories": ["Playground", "Open"], "tokens": {"added": [], "removed": [], "renamed": []}, "decisions": [], "open": ["menu-qa-12 minor: show() on an open menu does nothing, then moves focus later", "menu-qa-13 improvement: an outer menu follows the rows of a menu inside it", "VoiceOver on the built component not run"]} -->

**What changed.** Nothing in the component; QA run only on 8c6ebc5.

**Why.** Trigger change: close reason, mouse-focused row, and focus when moved while opening.

**Look at.** menu.qa.md, menu-qa-12 and menu-qa-13.

**QA.** pass-with-improvements: menu-qa-9, menu-qa-10 and menu-qa-11 are fixed; one minor finding and one improvement.

**Open.** menu-qa-12, menu-qa-13, and VoiceOver on the built component.

## 2026-12-28 · v0.1.0 · Arrow keys on the trigger of an open menu

<!-- {"id": "menu-log-15", "date": "2026-12-28", "version": "0.1.0", "type": "fix", "by": "agent", "requestedBy": "qa", "specVersion": "0.1.0", "qa": "not-run", "breaking": false, "figma": "605:1335", "stories": ["Playground"], "tokens": {"added": [], "removed": [], "renamed": []}, "decisions": [], "open": ["Hear the built component in Safari and Chrome"]} -->

**What changed.** With the menu opened from code, Arrow Down and Arrow Up on its trigger, and `show()`, move focus to a row instead of doing nothing (menu-qa-12). A menu inside a menu no longer changes the outer menu's current row (menu-qa-13; nesting is still not supported).

**Look at.** menu-int-1, menu-int-10.

**QA.** Follows.

## 2026-12-28 · v0.1.0 · QA run for show() on an open menu

<!-- {"id": "menu-log-16", "date": "2026-12-28", "version": "0.1.0", "type": "fix", "by": "agent", "requestedBy": "qa", "specVersion": "0.1.0", "qa": "pass", "breaking": false, "figma": "605:1335", "stories": ["Playground", "Open"], "tokens": {"added": [], "removed": [], "renamed": []}, "decisions": [], "open": ["VoiceOver on the built component not run"]} -->

**What changed.** Nothing in the component; QA run only on 64036c2.

**Why.** Trigger change: arrow keys on the trigger of a menu opened from code.

**Look at.** menu.qa.md, the last section.

**QA.** pass: menu-qa-12 and menu-qa-13 are fixed; no new finding.

**Open.** VoiceOver on the built component.

## 2026-12-28 · v0.1.0 · Heard by VoiceOver

<!-- {"id":"menu-log-17","date":"2026-12-28","version":"0.1.0","type":"docs","by":"agent","requestedBy":"designer","specVersion":"0.1.0","qa":"pass","breaking":false,"figma":"605:1335","stories":[],"answers":[{"entry":"menu-log-16","answer":"Heard by VoiceOver in Safari and Chrome on 2026-12-28."}],"decisions":[],"open":["NVDA not run"]} -->

**What changed.** Nothing in the component. Pass 3/3 in both browsers: open, move and close; checkable rows; open with VoiceOver's own click. Safari reads "Edit selected menu item (1 of 5) menu Actions" and "Show grid selected checked menu item (4 of 8)", Chrome the same without "selected". The Safari fix of menu-a11y-3 is heard on the built component, and Menu Item is covered here.

**Why.** The designer asked for the missing VoiceOver tests.

## 2026-12-28 · v0.1.1 · Menu border lighter

<!-- {"id":"menu-log-18","date":"2026-12-28","version":"0.1.1","type":"tokens","by":"agent","requestedBy":"designer","specVersion":"0.1.0","qa":"not-run","breaking":false,"figma":"597:11980","stories":["Overview"],"tokens":{"added":[],"removed":[],"renamed":[]},"decisions":[{"kind":"rule","status":"accepted","summary":"menu/border aliases color/border/subtle, as listbox/border; the edge of the popup is decorative and exempt from WCAG 1.4.11"}],"open":[]} -->

**What changed.** `menu/border` aliases `color/border/subtle` (gray 200 light, gray 800 dark) instead of `color/border/default`, in Figma and in code.

**Why.** The designer made the Listbox border lighter and chose the same edge for the Menu.

**Look at.** The Menu Overview, light and dark.

**QA.** Not run yet for this change.

**Open.** None.

## 2026-12-28 · v0.1.1 · QA run for the lighter border

<!-- {"id": "menu-log-19", "date": "2026-12-28", "version": "0.1.1", "type": "fix", "by": "agent", "requestedBy": "qa", "specVersion": "0.1.0", "qa": "pass-with-improvements", "breaking": false, "figma": "597:11980", "stories": ["Overview", "Open"], "tokens": {"added": [], "removed": [], "renamed": []}, "decisions": [], "open": ["menu-qa-14"]} -->

**What changed.** Nothing in the component; QA run only on 7515cd1.

**Why.** Trigger change: the border now aliases `color/border/subtle`.

**Look at.** menu.qa.md, the last section.

**QA.** pass-with-improvements: the border is right in light, dark and forced colours. menu-bld-1 still cites 1.4.11.

**Open.** menu-qa-14.

## 2026-12-28 · v0.1.1 · menu-qa-14 closed

<!-- {"id":"menu-log-20","date":"2026-12-28","version":"0.1.1","type":"docs","by":"agent","requestedBy":"qa","specVersion":"0.1.0","qa":"pass","breaking":false,"stories":[],"answers":[{"entry":"menu-log-19","answer":"menu-bld-1 no longer cites WCAG 1.4.11 and says the border is decorative, with the real ratios."}],"decisions":[],"open":[]} -->

**What changed.** Nothing in the component. menu-bld-1 no longer cites WCAG 1.4.11 and says the border is decorative, with the real ratios.

**Why.** menu-qa-14, from the QA run of the lighter border.

**Look at.** menu.ac.md.

**QA.** pass: the finding is closed.

**Open.** None.
