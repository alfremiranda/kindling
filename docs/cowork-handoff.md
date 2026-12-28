# Cowork → Claude Code handoff (2026-12-11)

From today Claude Code runs Kindling end to end: design in Figma, build, QA, and the design calls Cowork used to answer. Alfredo manages everything from one chat. This file is the state of the world on the day of the handoff. Read it once after `AGENTS.md`; keep it up to date or retire it into the docs it points to.

## 1. Roles after the handoff

| Who | Owns |
|---|---|
| **Alfredo** | Direction and taste: new visual directions, anything that changes how the product looks or what it is for, launch decisions, merges, account switches, publishing. |
| **Claude Code (you)** | Figma design work (components, handoff sheets, Studio screens), build, tests, QA, routine design and a11y rulings — decided with the **design-reviewer** subagent as your second pair of eyes (`.claude/agents/design-reviewer.md`). |
| **component-qa** subagent | Independent QA of each built component (unchanged). |
| **design-reviewer** subagent | Independent review of your design decisions, rulings, Figma work and handoff sheets *before* you act on them or ask Alfredo. It replaces Cowork's review role. |

**Question budget:** the single source is `AGENTS.md` §9 and §10 (who decides what, and when to ask Alfredo). In short: Alfredo for direction/taste, launch, breaking changes, deletions, merges, account switches and publishing; design-reviewer for everything else, logged in `docs/rulings.md`.

**Pushing:** Claude Code commits and pushes to `main` after a component-qa pass (as for all 19 components). Merging: Alfredo's standing rule (2026-12-19) is that Claude merges a PR once every check passes and there are no conflicts; the Changesets "Version Packages" PR and anything that publishes to npm stay his.

## 2. Where things stand

- **Components:** all 19 built (the 18 below plus Accordion, 2026-12-17), QA'd, pushed (head `f08536c`, 2026-12-11): Icon, Button, Select, Field, Input, Textarea, Checkbox, Radio, Switch, Badge, Alert, Toast, Card, Dialog, Tooltip, Tabs, Avatar, Link. npm scope `@kindling-ds` applied (element prefix stays `ds-`). First npm release 2026-12-28.
- **Open on components:**
  - storybook-deploy red on `f08536c` (GitHub "No artifacts named github-pages"; three attempts). The previous red, on 2026-11-27, cleared on the next push.
  - After the deploy is green: Alfredo re-listens to **Avatar · Group** with VoiceOver (expect "Marta Lima, image, 3 of 5", "2 more, image"). All other screen-reader checks for this release passed on 2026-12-10.
  - `avatar.sr.json` to write (avatar-qa-27). Card leftovers logged as improvements.
- **Theme engine:** `@kindling-ds/theme` 0.1.1 on npm, presets approved.
- **npm:** first release 2026-12-28 (core, react, tokens 0.5.0; motion 0.3.0; docs-kit 0.2.3; theme 0.1.1). Org `kindling-ds`, npm owner `alfredomiranda`, 2FA on. `PUBLISH_PACKAGES=true` is set, so **merging the "Version Packages" PR publishes**: every release needs Alfredo's OK. The `NPM_TOKEN` secret expires on 2027-01-04 and npm is retiring that kind of token; set up trusted publishing before the next release.

## 3. Figma map (file `llucUVF9uhsKKOhCMVuSpx`)

Pages: Atoms `5:3` (all components + handoff sheets), `_docs-kit` `87:5`, **Studio `480:2`**.

| Component | Set | Handoff sheet |
|---|---|---|
| Button | 8:1054 | 70:361 |
| Icon | 63:560 | 64:256 |
| Select | 214:1255 | 220:1201 |
| Field | 246:1628 | 253:1564 |
| Input | 294:1822 | 300:1854 |
| Textarea | 303:2284 | 316:2348 |
| Checkbox | 320:3003 | 324:3103 |
| Radio | 327:3663 | 327:3665 |
| Switch | 333:4257 | 335:5224 |
| Badge | 342:4568 | 345:4573 |
| Alert | 348:5185 | 350:5103 |
| Toast | 359:5719 | 361:5700 |
| Card | 366:6223 | 368:6234 |
| Dialog | 372:6735 | 373:6615 |
| Tooltip | 378:7284 | 383:7226 |
| Tab / Tabs | 387:7526 / 387:7586 | 391:7727 |
| Avatar / Status / Group | 396:8344 / 396:8223 / 399:8376 | 400:8365 |
| Link | 403:8598 | 406:8571 |
| Accordion / Accordion Item | 573:275 / 573:202 | 574:90 |

The table lists the handoff **sheets** (outer frames). In `packages/core/src/<name>/<name>.spec.json`, `figma.frame` is the sheet for 13 components and the 08 · Spec text node for five: Card 368:6369, Dialog 373:6712, Tabs 391:7848, Avatar 400:8732, Link 406:8830 (checked 2026-12-11). Both are correct; do not "fix" one into the other without changing the Read step.

Collections: Primitives, Semantic `VariableCollectionId:5:10` (light/dark), Layout (desktop/tablet/mobile), Component `VariableCollectionId:5:11` (one mode, aliases only).

## 4. How Cowork built handoff sheets (keep the pattern)

0. Entry point: the skill `figma-specsheet` (`Document figma component <Name>` / `Audit figma component <Name>`). The recipe below is the pattern it must produce. Run design-reviewer on the result.
1. Clone the most recent sheet (Link `406:8571` is the latest template). Remove the cloned component set and every instance of it; insert the real set into `01 · Component`.
2. Sections `00`–`12`: Header (Meta Row), Component, Anatomy (**`_docs/Anatomy Row` 377:7055** table, tokens in Geist Mono), Modes (light + dark frames with explicit Semantic mode), Variants, Sizes, States, Tokens (`_docs/Token Row`, Flag `primitive-justified` where a component token aliases a primitive — and the Figma variable description must start with `primitive-justified:`), **08 · Spec** (the YAML block your Read step parses — this is the contract), Accessibility (`_docs/Contrast Result` rows computed with WCAG relative luminance in both modes + `Keyboard Row`s), Content, Do/Don't (`_docs/Guidance Card`), Changelog.
3. Sweep: leftover wording from the cloned sheet, frames wider than the sheet (1280 wide, 64 padding → 1152 content), fixed-height rows that clip, and **clip content off** wherever shadows, blurs or focus rings would be cut (Alfredo's standing rule).
4. Figma gotchas met: cloned variants lose component-property references (re-link); `setProperties` on a nested instance after a variant swap can drop text overrides; text styles with `setRangeFontName` become mixed (re-apply with `setTextStyleIdAsync`); a resized auto-layout frame stops hugging (set `layoutSizingVertical='HUG'`); Figma cannot bind negative gaps or text-decoration thickness (document the raw value).
5. Icon strokes: `2 × size / 24` (1.33 at 16, 1.67 at 20). New glyphs: clone an existing icon variant and set `vectorPaths` in the 24-grid (Lucide geometry).

## 5. Kindling Studio — design in progress (page `480:2`)

**Decided (Alfredo):** keep the prototype layout — floating inspector left (Design / Export tabs), canvas of artboards, Checks panel top-right, Light/Dark switch bottom-right. Four artboards: Checkout, Components (all 18), Dashboard, Settings + open Dialog. **Desktop only for MVP**; below 1024 px a polite "open on a larger screen" page with preview + share link. Selector rule: more than four options → a selector; **Corners (5 options) stays segmented** as the exception. Neutral uses a selector **with the shade bar preview**.

**Built:**
- `Studio · Design` `481:4` (1440×900) and `Studio · Export` `484:1426`.
- Artboard components: Checkout `482:212`, Dashboard `482:301`, Settings `482:546`, Components `483:491`.
- Studio-only components (section `480:7`): Color Field `480:8`, Neutral Chip `480:25` (now unused), Preset Card `480:47`, Stepper `480:51`, Check Row `480:72` (Result=Pass|Fail, booleans Light fails / Dark fails), **Swatch Select `533:2414`** and **Swatch Menu `533:2509`** (both Preview=Palette|Font), **Mode Switch `538:7445`** (Pressed=Light|Dark; every preview switch on the page is an instance, the Design and Export ones `539:7462` / `539:7469` since 2026-12-11).
- `Studio · States` section `533:2520` (2026-12-11, Claude Code, reviewed twice by design-reviewer): accent too light `533:2524`, check fails (defensive) `533:2636`, font select open `533:2748`, preview dark `533:2860`, paste rejected `533:2972`, Neutral select open `533:7414`. Each has a note above it. Rulings: `docs/rulings.md` Log, 2026-12-11 · Studio.
- Icons added for the Studio: Sun, Moon, Download (in code since `78af3a0`).

**Still to design (in this order):**
1. ~~States~~ done 2026-12-11 (see above). Inspector density settled: Kindling Small, 32 px (rulings, 2026-12-11 · Studio).
2. ~~The "open on a larger screen" page (< 1024 px).~~ done 2026-12-16: `Studio · Small screen` `553:7470` (Mobile `553:7471`, Tablet `553:8471`, Dark `556:19772`), with an "Open the editor anyway" Link (rulings, 2026-12-16 · Studio).
3. ~~A Studio handoff sheet like the component ones~~ done 2026-12-16: `DS · Studio · Handoff` `554:8769` on the Studio page (moved from Atoms 2026-12-22, right of the artboards) (sections 00–14, open items in 13). It covers (behaviour of the inspector, theme code `theme/1`, paste and its messages, export formats, share link = theme in the URL, autosave per browser, checks list and how they are computed, the pickers as an APG select-only combobox, the preview switch).
4. ~~Then build `apps/studio` (GitHub Pages) from Kindling components.~~ built 2026-12-16 in `apps/studio` (Vite + TypeScript on `@kindling-ds/theme` and `@kindling-ds/core`); deployed under `/studio/` of the Storybook Pages site. See `apps/studio/README.md`.

**Open from the second review (do with step 3):**
- A Design screen frame with Semantic dark on the whole frame (the Studio chrome follows the OS): check menu elevation, fail icons, info helper and the paste error there.
- Inspector frames should scroll vertically; on `481:4` the Scale stepper `481:254` is cut by 2 px at the bottom.
- The theme code display breaks a hex mid-value ("#21|71CC"): draw breaks after commas; in code `<wbr>` after each comma, `overflow-wrap: anywhere` as the last resort.
- Copy has an icon and Paste does not (no paste glyph; no new glyphs before launch): drop Copy's icon or accept the mismatch.
- Undo after a paste (it replaces the autosaved theme): a "Theme loaded" Toast with an Undo action.
- The open Headings/Neutral triggers show no open state (Select is native, no precedent): say so in the handoff sheet.
- **For Alfredo, later:** Corners and Shadows (and Design/Export) are drawn with Segmented Tabs but choose a value with no panels, so they behave as a radio group. If that needs a new segmented-radio component, it is a scope question for Alfredo.

Product plan and decisions: `kindling-v0.1-launch-plan.md`, a doc in Alfredo's Claude Project "Design System" (not a repo path; the untracked `claude/` folder holds the Studio prototype and briefs and is not committed); prototype https://claude.ai/artifact/D2daj9fygNB1NroWR3H7g8.

## 6. Rulings and the bus

`.bus/` is retired. It is git-ignored, so it does not exist in cloud sessions. Before your next task, **export every designer/Cowork ruling that is still binding** from `.bus/to-code.md` into a committed log, `docs/rulings.md` (one line each: date · component · ruling), and point `component-qa` at it instead of the bus. From now on rulings — yours with design-reviewer, or Alfredo's — go straight into `docs/rulings.md`.

## 7. Running from the cloud (Claude Code on the web)

Feasible, with these conditions (sources: code.claude.com/docs/en/claude-code-on-the-web, /cloud-environments, /mcp, /mobile):

- **Repo access:** install the Claude GitHub App on `alfremiranda/kindling` (public template repo since 2026-12-12), or run `/web-setup`. Pushes and PRs work; `gh pr`/`gh issue` are blocked in the cloud proxy — use `gh api` or the session's PR button. `/web-setup` sends the local `gh` token, so run it only with `alfremiranda` active and with Alfredo's word. `main` should get a GitHub branch rule: the cloud proxy does not limit which branch a push updates, so only a rule enforces "never merge".
- **Environment:** set a setup script in the claude.ai/code environment: `bun install` (Bun is present but the docs warn about proxy issues — fall back to npm if it fails), Chrome is preinstalled and `CHROME_PATH` is already set, so Playwright uses it instead of downloading browsers. Network "Limited" plus any extra hosts the batteries need (e.g. Google Fonts).
- **Figma:** add the Figma MCP as a claude.ai connector; it then works in cloud sessions. Its tool names there differ from the local ones (`mcp__figma__*`), so agent tool lists name both.
- **Persistence:** each cloud session starts from a fresh clone. Anything not committed and pushed is gone: `.bus/`, `../kindling-wip/` (block cache, generator scripts) and `packages/core/src/*/artifacts/` (QA evidence) do not exist there. The rulings log (`docs/rulings.md`) and the spec generators with their block cache (`tools/spec-pipeline/`) are committed as of 2026-12-11; the setup draft is `docs/cloud-setup.md`.
- **Not possible in the cloud:** real VoiceOver (macOS only) and Alfredo's Chrome sign-ins. Keep the release screen-reader spot check as a manual step on his Mac.
- **Subagents** in `.claude/agents/` load in cloud sessions; **mobile:** the Claude app's Code tab starts and steers cloud sessions.

## 8. Alfredo's standing rules

The single source is `AGENTS.md` §10. Summary: Small steps: propose, do, verify. Flag, don't guess. Show reasoning and cite trusted references (MDN, W3C, WAI-ARIA APG, official docs). Clip content off in Figma where shadows/rings would be cut. Never publish to npm. Never merge a PR or switch the gh account without Alfredo's word. Never change macOS permissions. Don't delete nodes or files you didn't create.
