## 2026-12-21 · v0.1.0 · First build of Menu Item

<!-- {"id": "menu-item-log-1", "date": "2026-12-21", "version": "0.1.0", "type": "feature", "by": "agent", "requestedBy": "designer", "specVersion": "0.1.0", "qa": "not-run", "breaking": false, "figma": "602:12160", "stories": ["Playground", "Types", "Sizes", "States", "With Checkable Rows", "Long Label", "Overview"], "tokens": {"added": [], "removed": [], "renamed": []}, "decisions": [{"kind": "rule", "status": "unreviewed", "summary": "Menu Item has its own folder (menu-item) so folder equals spec name; layer molecule"}, {"kind": "rule", "status": "unreviewed", "summary": "the menu sets size on every row and reserve-indicator-space on action rows when any checkbox or radio exists"}, {"kind": "tradeoff", "status": "unreviewed", "summary": "the shortcut shows only when both show-shortcut and shortcut are set (the sheet lists both)"}], "open": ["QA not run"]} -->

**What changed.** First build of Menu Item: `ds-menu-item` (React `MenuItem`), one row: action, danger, checkbox or radio, md or sm; role by ElementInternals; disabled is aria-disabled, focusable and blocks activation; emits `ds-activate`.

**Why.** The Menu handoff sheets (605:1335, 602:12160) were accepted.

**Look at.** The Types, States and With Checkable Rows stories.

**QA.** Not run yet for this build (component-qa is run by the parent session).

**Open.** See the entry's open list.
