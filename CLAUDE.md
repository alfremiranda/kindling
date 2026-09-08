# CLAUDE.md

Read `AGENTS.md` first — it is the entry point and the rules. This file only holds Claude Code specifics.

- Skills live in `.claude/skills/`. `sync-figma-tokens` and `figma-specsheet` are real; the other six are stubs that point at the kickoff doc to follow by hand until their phase (each SKILL.md says which). Prefer a skill over ad-hoc steps.
- Use the Figma MCP for anything that reads or writes Figma. Never paste Figma values by hand — `sync-figma-tokens` reads through `use_figma` and verifies each chunk with a checksum.
- After any change to `packages/*`: run tests, add a Changeset, append the mini log (AGENTS.md R23).
- `bun run tokens:build` must be re-run and committed whenever `packages/tokens/source` changes; CI fails on drift (`build --check`).
