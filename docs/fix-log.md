# Kindling fix log

*Kindling's own repo; remove in a fork.*

A two-week log, **Dec 21 2026 to Jan 4 2027**. Every time Alfredo asks for a correction to something an agent made, one row records whether the agent broke a rule that already existed or followed the rules and the rules were wrong or missing. Procedure: AGENTS.md §10, "Fix log (Dec 21 to Jan 4)".

Tags:

- **agent**: a rule existed and the agent broke it. Rule column quotes it (AGENTS.md R-number, kickoff doc and section, or the `docs/rulings.md` line by date and area).
- **system**: the agent followed the rules and the rules were wrong or missing. Rule column says "none found", or names the rule that was wrong. Fix to the system column says what would have prevented it (ruling, token, Figma component description or doc change).

Status is `open`, or `applied` with date and commit. If the same rule is broken twice, say so in the row.

| # | Date | Where (component + Figma node, story or doc) | What was wrong | Tag | Rule | Fix to the system | Status |
|---|------|----------------------------------------------|----------------|-----|------|-------------------|--------|
| 1 | 2026-12-21 | Divider `602:11129`, Menu Item `602:12160`, Menu `605:1335` handoff sheets | New sheets looked different from the existing ones: hand-built header row, gray hero panel behind the sets, pinned anatomy figure with numbers, spec text inside a gray card, property rows stuck at 100px, 20px section gaps, tables in 01 not 04. | system | none found. `figma-specsheet/references/frame-template.md` (01 hero, 02 "The pins are the whole point") prescribes the hero panel and Callout Pins, which the Accordion and Button sheets do not use. | Ruling: new sheets copy the latest approved sheet's (Accordion) structure exactly; extras need Alfredo's OK. Also update the vendored frame-template.md or mark it superseded. | applied 2026-12-21 (2a3dd78): ruling plus frame-template.md override |

| 2 | 2026-12-22 | Combobox list `647:1947`, Menu `605:1335` | The Combobox list had 16px corners beside a 6px field and 6px rows; it looked inconsistent. | system | none found. No ruling said which radius a popup surface takes, so the agent aliased the Menu's `radius/surface`. | Ruling 2026-12-22 · Popups: popup surfaces use `radius/container` (12). Applied to `menu/radius` and `listbox/radius`. | open || N | 2026-12-29 | Studio Motion artboard Presets (Enter, Exit, Emphasis) and `@kindling-ds/motion` | Lively presets only blinked in the built Studio: minified CSS writes `460ms` as `.46s`, and the code read it as 0.46 ms. The package had the same bug. | system | none found. No rule said how to read duration tokens from computed style. | Fixed in `toMs()` (motion package, patch changeset) and Studio uses it. Candidate ruling: read token durations only through `toMs()`. | open |
