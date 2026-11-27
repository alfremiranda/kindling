---
name: qa-component
description: Runs the accessibility and acceptance-criteria checks against a built component (tests, axe, full accessibility tree, keyboard, visual matrix and zoom, real VoiceOver through Guidepup, live-site smoke) by invoking the component-qa subagent, and writes the qa-report (JSON front matter + Markdown).
---

# Skill: qa-component

**Trigger:** `QA component <Name>`. Also after **every** component build or fix, before reporting to the bus (CLAUDE.md).

**Do:** invoke the `component-qa` subagent (`.claude/agents/component-qa.md`) with the component's folder name, the trigger (`build` or `change`) and the commit under test. That file is the contract: it lists the five layers, what the agent may write (the component's `<name>.qa.md`, its `artifacts/`, one mini-log entry) and what it never touches (component source, stories, tests, specs, tokens, CI, kickoff docs). An agent that cannot invoke subagents follows the same layers by hand.

**Read first:** kickoff/08-accessibility-and-qa.md (§5 manual passes, §7 automation map) · kickoff/schemas/qa-report.schema.json · kickoff/12-definition-of-done.md · 01 §4 anti-AI-look list

**The layers and the commands behind them** (from the repo root):

| # | Layer | Command | Where it runs |
|---|---|---|---|
| 1 | Static | `bun run typecheck --force` · `bun run build --force` · `bun run test --force` · schema validation | anywhere |
| 2 | Accessibility tree and behaviour | `node apps/storybook/scripts/verify-<name>-browser.mjs` (reads the full tree through `scripts/lib/ax-tree.mjs`: one named focusable node per control, no ancestor repeating a name or description) | headless Chromium; also CI |
| 3 | Visual matrix, zoom, reflow | `bun run --filter @kindling-ds/storybook qa:visual <name>` → PNGs in `packages/core/src/<name>/artifacts/`; the agent **looks at every image** | headless Chromium |
| 4 | Screen reader | `bun run --filter @kindling-ds/storybook qa:sr <name>` (real VoiceOver in Safari then Chrome, Guidepup, scenarios in `<name>.sr.json`; `--dry-run` validates without starting VoiceOver) | **macOS, local only, never CI** |
| 5 | Live-site smoke | the `mcp__claude-in-chrome__*` tools, when the session has them | local |

Build the Storybook first (`bun run storybook:build`): layers 3 and 4 serve `storybook-static/`.

**Exit codes of `qa:sr`:** `0` every check passed; `1` a check failed or VoiceOver errored (a finding); `2` usage, no build, malformed scenario file; **`3` not run** (not macOS, Guidepup missing, or VoiceOver automation not set up): report the layer `not run (reason)` and list `screen-reader` under `manual`. It is not a failure. The designer runs `npx @guidepup/setup` and `npx @guidepup/setup install` once (the second downloads the VoiceOver preference assets into `~/Library/Caches/guidepup`; without them VoiceOver cannot be started); **never run either without the designer's say-so, never touch macOS permissions (TCC) or System Settings.** VoiceOver speaks aloud and takes the screen while layer 4 runs, and is stopped in `finally`.

**Verdict:** `fail` on any blocker or major finding or any `must` / `mustNot` mismatch; `pass-with-improvements` on minor findings only; `pass` on none. A `fail` means stop and report, not push. A failing check is a finding, never a reason to loosen a test (08 Q13).
