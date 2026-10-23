# CLAUDE.md

Read `AGENTS.md` first — it is the entry point and the rules. This file only holds Claude Code specifics.

- Skills live in `.claude/skills/`. `sync-figma-tokens` and `figma-specsheet` are real; the other six are stubs that point at the kickoff doc to follow by hand until their phase (each SKILL.md says which). Prefer a skill over ad-hoc steps.
- Use the Figma MCP for anything that reads or writes Figma. Never paste Figma values by hand — `sync-figma-tokens` reads through `use_figma` and verifies each chunk with a checksum.
- After any change to `packages/*`: run tests, add a Changeset, append the mini log (AGENTS.md R23).
- `bun run tokens:build` must be re-run and committed whenever `packages/tokens/source` changes; CI fails on drift (`build --check`).
- If a `.bus/` folder is present (local only, git-ignored), read `.bus/README.md` first and treat `.bus/to-code.md` as a work queue: check it at session start and after finishing any task, and write reports to `.bus/to-cowork.md` rather than only to the terminal.
- After any component build or fix, invoke the `component-qa` subagent (`.claude/agents/component-qa.md`, trigger `QA component <Name>`) and put its verdict and every failure in the bus report. A `fail` verdict means stop and report, not push. It never edits component code; its layers that need a Mac (VoiceOver through Guidepup) or the Chrome extension report `not run (reason)`, which is not a failure. The designer runs `npx @guidepup/setup` once; you never run it and never touch macOS permissions.
