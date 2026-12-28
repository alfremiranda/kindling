## 2026-12-22 · v0.1.0 · First build of Listbox

<!-- {"id": "listbox-log-1", "date": "2026-12-22", "version": "0.1.0", "type": "feature", "by": "agent", "requestedBy": "designer", "specVersion": "0.1.0", "qa": "not-run", "breaking": false, "figma": "653:2350", "stories": ["Overview"], "tokens": {"added": ["listbox/* (17)"], "removed": [], "renamed": []}, "decisions": [{"kind": "rule", "status": "unreviewed", "summary": "ds-listbox-group element added to carry role=group and its label, as ds-menu-group does"}], "open": ["QA not run", "screen-reader and live-site layers not run"]} -->

**What changed.** First build of `ds-listbox` and `ds-listbox-group` (React `Listbox`, `ListboxGroup`): the popup surface of a combobox, role listbox, scrolling past listbox/max-height, plus the 17 `listbox/*` tokens.

**Why.** The Listbox sheet (653:2350) was reviewed.

**Look at.** The Overview and Open stories, light and dark, and RTL.

**QA.** Not run yet for this build (component-qa is run by the parent session).

**Open.** See the entry's open list.

## 2026-12-22 · v0.1.1 · Listbox popup corner 16 to 12

<!-- {"id": "listbox-log-2", "date": "2026-12-22", "version": "0.1.1", "type": "fix", "by": "agent", "requestedBy": "designer", "specVersion": "0.1.0", "qa": "not-run", "breaking": false, "figma": "653:2350", "stories": ["Open"], "tokens": {"added": [], "removed": [], "renamed": []}, "decisions": [{"kind": "rule", "status": "unreviewed", "summary": "popup corners are radius/container (12), not radius/surface (16), so a popup reads as the same family as the 6px field and rows (designer, 2026-12-22)"}], "open": []} -->

**What changed.** `listbox/radius` aliases `radius/container` (12) instead of `radius/surface` (16); the code fallback is 12.

**Why.** The designer saw the Combobox list rounder than the field and the rows (6). Menu and Combobox popups stay matched.

**Look at.** The Open story, light and dark.

**QA.** Not run for this change beyond the browser batteries.

**Open.** None.

## 2026-12-28 · v0.1.2 · Listbox border lighter

<!-- {"id": "listbox-log-3", "date": "2026-12-28", "version": "0.1.2", "type": "tokens", "by": "designer", "requestedBy": "designer", "specVersion": "0.1.0", "qa": "not-run", "breaking": false, "figma": "647:1947", "stories": ["Overview", "Open"], "tokens": {"added": [], "removed": [], "renamed": []}, "decisions": [{"kind": "rule", "status": "accepted", "summary": "listbox/border aliases color/border/subtle; the edge of the popup is decorative and exempt from WCAG 1.4.11"}], "open": []} -->

**What changed.** `listbox/border` aliases `color/border/subtle` (gray 200 light, gray 800 dark) instead of `color/border/default`. The Combobox list shows it too. The field's own border is unchanged.

**Why.** The designer changed the variable in Figma. Cards, dialogs and toasts already use the same edge.

**Look at.** Listbox Overview and Open, and an open Combobox, light and dark.

**QA.** Not run yet for this change.

**Open.** None.
