# Kindling fix log

*Kindling's own repo; remove in a fork.*

A two-week log, **Dec 21 2026 to Jan 4 2027**. Every time Alfredo asks for a correction to something an agent made, one row records whether the agent broke a rule that already existed or followed the rules and the rules were wrong or missing. Procedure: AGENTS.md §10, "Fix log (Dec 21 to Jan 4)".

Tags:

- **agent**: a rule existed and the agent broke it. Rule column quotes it (AGENTS.md R-number, kickoff doc and section, or the `docs/rulings.md` line by date and area).
- **system**: the agent followed the rules and the rules were wrong or missing. Rule column says "none found", or names the rule that was wrong. Fix to the system column says what would have prevented it (ruling, token, Figma component description or doc change).

Status is `open`, or `applied` with date and commit. If the same rule is broken twice, say so in the row.

| # | Date | Where (component + Figma node, story or doc) | What was wrong | Tag | Rule | Fix to the system | Status |
|---|------|----------------------------------------------|----------------|-----|------|-------------------|--------|
