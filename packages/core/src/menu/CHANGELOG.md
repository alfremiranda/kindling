## 2026-12-21 · v0.1.0 · First build of Menu

<!-- {"id": "menu-log-1", "date": "2026-12-21", "version": "0.1.0", "type": "feature", "by": "agent", "requestedBy": "designer", "specVersion": "0.1.0", "qa": "not-run", "breaking": false, "figma": "605:1335", "stories": ["Playground", "Small", "Groups", "With Checkable Rows", "Open", "Near The Edge", "Right To Left", "In Context", "Overview"], "tokens": {"added": [], "removed": [], "renamed": []}, "decisions": [{"kind": "rule", "status": "unreviewed", "summary": "popover=manual with own light dismiss so close reasons (escape, outside, select, tab, trigger) are exact; the sheet says popover=auto and lists four reasons, 'trigger' is added"}, {"kind": "rule", "status": "unreviewed", "summary": "ds-menu-group element added to carry role=group and its label (the sheet's Group label is not a public part): flag group-element"}, {"kind": "tradeoff", "status": "unreviewed", "summary": "aria-haspopup and aria-expanded are set on the slotted trigger and on the inner button of a ds-* trigger: flag trigger-aria"}, {"kind": "rule", "status": "unreviewed", "summary": "anchor-name lives on the host (light-DOM anchor names are not visible inside the shadow tree), so the host must hug the trigger"}, {"kind": "rule", "status": "unreviewed", "summary": "disabled rows are reachable by arrows and skipped by typeahead; initial focus is the first (ArrowUp: last) enabled row"}], "open": ["QA not run", "group-element and trigger-aria need a human call"]} -->

**What changed.** First build of Menu: `ds-menu` (React `Menu`), a popover list opened from a trigger (APG Menu Button) with roving tabindex, typeahead, wrap, Home/End, Escape/Tab/outside close, CSS anchor positioning with a script fallback that flips, plus `ds-menu-group`.

**Why.** The Menu handoff sheets (605:1335, 602:12160) were accepted.

**Look at.** The Groups, With Checkable Rows and Near The Edge stories, light and dark, and RTL.

**QA.** Not run yet for this build (component-qa is run by the parent session).

**Open.** See the entry's open list.
