# Running Kindling from the cloud (Claude Code on the web) — DRAFT, not yet tested

Status: drafted 2026-12-11 from `docs/cowork-handoff.md` §7 (whose sources are the Claude Code on the web docs). Nothing here has run in a cloud session yet; the first cloud session confirms or corrects it.

## What the designer (Alfredo) sets up once

1. **GitHub:** install the Claude GitHub App on `alfremiranda/kindling` (claude.ai/code → add repository). Do not use `/web-setup` unless the `gh` account `alfremiranda` is active locally, since it sends the local `gh` token.
2. **Branch rule (recommended):** protect `main` so a pull request cannot be merged without you. The cloud proxy does not limit which branch a push can update, so only a GitHub rule enforces "never merge without Alfredo".
3. **Figma:** add the Figma connector at claude.ai → Settings → Connectors. In cloud sessions its tools have different names from the local `mcp__figma__*`; `design-reviewer` lists both.
4. **Environment** (claude.ai/code → environment settings):
   - Network: **Limited** (the default). Add these hosts if the first run shows they are blocked: `cdn.playwright.dev` and `playwright.download.prss.microsoft.com` (Playwright's browser download), `fonts.googleapis.com` and `fonts.gstatic.com` (Storybook loads Geist from Google Fonts).
   - Setup script: paste the block below.

```bash
#!/usr/bin/env bash
# Kindling: cloud session setup. Installs dependencies and Playwright's Chromium.
set -euo pipefail
cd "${CLAUDE_PROJECT_DIR:-$PWD}"
# Bun is preinstalled; the docs warn it can have proxy problems, so fall back to npm.
bun install --frozen-lockfile || npm install
# The cloud image has Chrome with CHROME_PATH set, but our batteries call chromium.launch() without executablePath,
# so they still want Playwright's own Chromium (the locked version, installed from the package that depends on it).
( cd apps/storybook && bunx playwright install chromium ) || echo "Playwright Chromium not installed: browser checks will not run"
```

**Open (code change, not done yet):** if the Playwright download is blocked, add a shared launch helper in `apps/storybook/scripts/lib/` that passes `executablePath: process.env.CHROME_PATH` when it is set, and use it in every `verify-*.mjs`. Do this only after the first cloud run shows that it is needed.

## What works in the cloud and what does not

| Works | Does not |
|---|---|
| Build, unit tests, Storybook build, the Chromium batteries (once Playwright's browser is installed) | Real VoiceOver (macOS only): the release spot check stays on Alfredo's Mac |
| Figma reads and writes through the connector | Alfredo's own Chrome sign-ins (the Claude in Chrome extension) |
| Pushing branches; `gh api` | `gh pr` and `gh issue` (blocked in the cloud proxy): use `gh api` or the session's PR button |
| `.claude/agents` (component-qa, design-reviewer) and `.claude/skills` | Anything uncommitted: `.bus/`, `../kindling-wip/`, QA `artifacts/` |

Committed for the cloud: `docs/rulings.md`, `docs/cowork-handoff.md`, and the spec pipeline in `tools/spec-pipeline/` (generators and block cache).

## First cloud session checklist

1. The setup script ran: `bun --version`, `ls node_modules | head`, Playwright Chromium present.
2. `bun run typecheck` and `bun run test` pass (the same chain as locally).
3. A read-only Figma call works through the connector (for example the Studio page's top-level frames).
4. Push a branch, not `main`, and check `gh api repos/alfremiranda/kindling/actions/runs?head_sha=<sha>`.
5. Record what failed here and fix this file.
