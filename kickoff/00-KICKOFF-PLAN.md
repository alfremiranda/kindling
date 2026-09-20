# Kindling — Design System Kickoff Plan v0.9

**Status:** Draft for approval · **Owner:** Alfredo · **Date:** 2026-09-02
**Purpose:** A public, open-source design-system starter that a designer kicks off with an AI agent — from Figma to a working front-end — and owns end-to-end. Usable in a fresh project or dropped into an ongoing one. The primary reader of the documentation is an agent; the primary owner is a designer.

**Changed in v0.9:** second fresh-agent run (`PHASE0-TEST-REPORT-02.md`): 37/42 original gaps confirmed resolved, 5 partial + 33 finer gaps + 14 cross-doc disagreements fixed; Figma test file brought in line at token level. Phase 0 verification complete.
**Changed in v0.8:** Phase 0 fresh-agent test run against a real Figma file (`PHASE0-TEST-REPORT-01.md`); all 42 documentation gaps resolved across 02–13 (collection map F5a/F5b, light+dark alias table, border/focus contrast rules F13/F13a, dark action rule F14a, typography grammar F19, layout tokens, elevation values, scopes policy N5b, Size value words N8a, `figma-specsheet` fallback, Icon before Button); native Figma Timing/Easing motion tokens.
**Changed in v0.7:** `figma-specsheet` (Alfredo's published skill) joins the stack as the Figma-side documentation step; `read-figma-component` parses its `08 · Spec` block; the spec schema is derived from it (D17).
**Changed in v0.6:** agent-designs-in-Figma is a first-class path (D16): new `design-figma-component` skill, Phase 4 pilot starts from a brief, not a hand-drawn Button.
**Changed in v0.5:** Component token collection is a first-class third tier (D14); five-step emphasis ramp for background/foreground (D15).
**Changed in v0.4:** prefix is user-chosen (D13, AGENTS.md R0), `kindling.config.json` added.
**Changed in v0.3:** name chosen — **Kindling**; open points 2–6 resolved.
**Changed in v0.2:** agent-first documentation (D11), public template repo (D12), onboarding skill, repo hygiene for open source, Lumen moved to `examples/`, open point 5 resolved.

---

## 1. Decisions taken (change any of them before Phase 0 starts)

| # | Decision | Why |
|---|---|---|
| D1 | **New repo, new Figma file.** The current `v1` repo is reference only; nothing is copied blindly. | You asked for a from-scratch start. We borrow patterns that proved themselves (size-token alias block, `aria-disabled`, Playground/Overview story order), not code. |
| D2 | **Core in Web Components (Lit) + thin React wrappers.** | "React, web" in your stack. WC core means the same component works in React today and in anything else tomorrow — the "ongoing project" requirement. React stays the ergonomic layer. |
| D3 | **Docs live in the repo (Markdown) + Storybook (MDX).** No separate docs site in v1. | Your stack list has no docs site; Storybook 10 already renders MDX docs, and Markdown in the repo is what Claude Code reads. One place, not two. |
| D4 | **Atomic Design as taxonomy, flat folders as file layout.** | Atoms/Molecules/Organisms/Templates/Pages drive the Storybook sidebar, the Figma pages and the docs. Files stay `packages/core/src/button/` — no "is a Card a molecule?" refactors. |
| D5 | **Motion: native first, one library for orchestration.** CSS transitions + Web Animations API inside components; **Motion** (MIT, vanilla API + React API) for sequences, layout and page transitions. GSAP evaluated as alternative in Phase 3 with sources. | Smallest footprint, works in Lit and React, honours `prefers-reduced-motion` by design. |
| D6 | **Modes:** `light` + `dark` from day one, implemented as Figma Variable modes and `[data-theme]` in code, with the pipeline built for N modes (high-contrast, brand B, …). | "Start with two, open to more." |
| D7 | **Devices:** desktop / tablet / mobile as Figma Variable modes for typography + spacing, and as breakpoints in code. Mobile-first CSS. | Point 10. |
| D8 | **A fictional product validates the system.** Working name **"Lumen"** — a small web app (sign-in, dashboard, a create/edit form flow, a settings page) built in Figma and in code, responsive. | Components in isolation hide the real bugs. Four screens are enough to exercise every atom and molecule plus layout, modes and devices. Name and domain are yours to change. |
| D9 | **Token source of truth = Figma Variables (DTCG JSON export).** Gradients, shadows, blur and text styles are synced from Figma **Styles**, since Variables cannot hold them. | Point 2. Two sync paths, one output. |
| D10 | **Communication verbatim is designer-first.** Docs, skills and Claude Code output use design vocabulary (variant, state, spec, token, mode) and translate to engineering terms in a glossary, not the other way round. | The system is "by and for designers". |
| D11 | **Agent-first documentation.** Every doc is written to be executed by an agent, then read by a human — not the reverse. Concretely: one `AGENTS.md` at the root (the cross-tool standard read by Claude Code, Codex, Cursor, Copilot…) with `CLAUDE.md` as a thin pointer; rules stated as checkable statements ("MUST / MUST NOT", one per line), templates as fill-in files with frontmatter, checklists that yield pass/fail, and a JSON schema for component specs, ACs and QA reports so agents produce structured output. Human-facing prose (README, guides) is generated *from* these sources, never maintained separately. | You will run this through an agentic workflow; ambiguity in prose becomes a wrong component. Machine-checkable rules also let CI enforce what the docs say. |
| D12 | **Public GitHub template repository, MIT licensed.** "Use this template" → new repo → open it with an agent → run the `kickoff` skill → the agent interviews the designer (product, domain, brand, modes, devices, icon set, type) and scaffolds a named system in minutes. No client data, no private tokens, neutral visuals, Figma community file linked. | "For everyone to kick off a product design." A template repo (not a fork) gives clean history and no upstream coupling; the interview replaces reading docs as the entry point. |
| D13 | **The prefix is the designer's choice.** One value in `kindling.config.json` drives element tags, React names, CSS variables, events and package scope. Placeholder `ds` until the interview sets it. | A public template must not brand every generated file with the template's name; teams own their namespace. |
| D14 | **Three token tiers, all first-class: Primitives → Semantic → Component.** A `Component` collection in Figma holds per-component knobs (`button/background/primary/hover`). They alias semantic tokens by default (inheriting modes); aliasing a primitive directly is a flagged, confirmed, mode-invariant exception. Code consumes component tokens where they exist, semantic otherwise, primitives never. | Designer control and variety per component without destabilising the semantic layer; explicit variant × state tokens make specs machine-readable. Cost (token count) is handled by generating the collection by rule, not by hand. |
| D15 | **Five-step emphasis ramp** for `color/background/*` and `color/foreground/*`: `subtle · muted · default · strong · inverse`, with AA-guaranteed pairings between the two. | Four steps were not enough to express tertiary text, tinted surfaces and inverse surfaces without ad-hoc tokens. |
| D16 | **The agent can design in Figma on request.** "Build a Button with all variants in Figma" produces a real component set bound to tokens; the designer QAs and tweaks; then the normal Read → Build runs. Everything the agent creates in Figma is marked `needs-review` until accepted. | This is how designers work with agents today; the loop must start from a brief as naturally as from a drawing. Keeps the designer as the gate, not the draftsperson. |
| D17 | **`figma-specsheet` is the Figma-side documentation step.** Every component in Figma gets a handoff frame (13 sections: anatomy, modes, variants, sizes, states, tokens, `08 · Spec` YAML, accessibility, content, do/don't, changelog) created and audited by the [figma-specsheet](https://github.com/alfremiranda/figma-specsheet) skill. `read-figma-component` parses the handoff frame — above all the spec block — instead of inferring from the canvas. Vendored into `.claude/skills/figma-specsheet/` pinned to a release, with an update script. | It already solves the hardest part of handoff (the half Figma cannot express: role, keyboard map, focus model, orthogonal states, behaviour, flags) and is designed for exactly this pipeline position. Building a parallel spec would be waste. |

---

## 2. What "done" looks like

The starter is done when a designer can, without an engineer:

1. Design a component in Figma using semantic and component tokens only — never primitives directly.
2. Ask Claude Code to build it → gets code, stories, ACs, a11y report, a mini log and a Code Connect mapping.
3. QA it in Storybook on desktop/tablet/mobile and light/dark.
4. Iterate in either direction (change in Figma → code updates; change in code → Figma documents it).
5. Assemble the fictional product's four screens from those components, in Figma and in the browser.
6. Fork the repo for a new client, swap tokens in Figma, run one sync, and inherit everything.

And a stranger on GitHub can:

7. Click "Use this template", open the repo with any agent, and get a working, named design system from the `kickoff` interview alone — without reading a single doc first.
8. Point their agent at any Figma component and get the same eight-file output, the same QA report, the same mini log, because the rules are machine-checkable and CI enforces them.

---

## 3. Repo structure

```
kindling/                          # github.com/alfremiranda/kindling
├── AGENTS.md                      # ← ENTRY POINT FOR ANY AGENT. Rules, map of the repo, what to read when.
├── CLAUDE.md                      # 3 lines: "read AGENTS.md", Claude-specific notes only
├── README.md                      # human landing page: what it is, 5-minute start, screenshots, links
├── LICENSE (MIT) · CONTRIBUTING.md · CODE_OF_CONDUCT.md · SECURITY.md
├── .github/
│   ├── workflows/                 # ci (lint, test, a11y, token validation), release (changesets), storybook deploy
│   ├── ISSUE_TEMPLATE/            # component request · bug (uses the QA report schema) · token change
│   └── PULL_REQUEST_TEMPLATE.md   # mirrors 12-definition-of-done
├── kickoff/                       # ← THE KICKOFF FOLDER. Agent-executable rules + templates. Phase 0.
│   ├── 00-KICKOFF-PLAN.md         # this document
│   ├── 01-principles.md           # manifesto, "break the AI look" anti-pattern list, designer ownership
│   ├── 02-glossary.md             # verbatim: design term ↔ code term ↔ Figma term (agents use design terms)
│   ├── 03-naming-conventions.md   # tokens, components, props, variants, stories, files, branches, commits
│   ├── 04-workflow-figma-code.md  # the two-way loop, Code Connect, who owns what, when to sync
│   ├── 05-foundations.md          # atomic taxonomy, token tiers, modes, breakpoints, type, spacing, elevation, motion
│   ├── 06-component-spec-template.md      # what a Figma component must have before it is buildable
│   ├── 07-acceptance-criteria-template.md # AC template: building · interaction · transition · responsive · a11y
│   ├── 08-accessibility-and-qa.md # WCAG 2.2 AA checklist with SC refs, QA actions, bug/improvement report format
│   ├── 09-motion-guide.md         # durations, easings, choreography, reduced motion, library usage
│   ├── 10-multidevice.md          # breakpoints, density, touch targets, layout rules per device
│   ├── 11-mini-log-template.md    # per-component iteration log format
│   ├── 12-definition-of-done.md   # pass/fail checklist per component / screen / release (CI reads it)
│   ├── 13-adoption.md             # fresh project vs ongoing project: how to drop the system in
│   └── schemas/                   # JSON Schema: component-spec (derived from figma-specsheet's 08·Spec), acceptance-criteria, qa-report, mini-log
├── .claude/skills/                # Claude Code skills (each also readable as plain Markdown by other agents)
│   ├── kickoff/                   # NEW — interviews the designer, names the system, scaffolds tokens + Figma file
│   ├── design-figma-component/    # brief → component set IN FIGMA, bound to tokens, for designer QA
│   ├── figma-specsheet/           # VENDORED (pinned) from github.com/alfremiranda/figma-specsheet — handoff frame + 08·Spec block
│   ├── sync-figma-tokens/         # Variables + Styles → DTCG JSON → build
│   ├── read-figma-component/      # parses the handoff frame (08·Spec) + canvas → spec JSON, token validation, story plan
│   ├── build-figma-component/     # component, wrapper, stories, ACs, mini log, Code Connect
│   ├── qa-component/              # a11y + AC checks → qa-report JSON + Markdown
│   ├── document-component/        # updates docs + mini log after an iteration
│   └── push-to-figma/             # code → Figma (new component or drift fix)
├── packages/
│   ├── tokens/                    # DTCG source + Style Dictionary v4 → css / ts / tailwind theme
│   ├── core/                      # Lit web components (ds-*)
│   ├── react/                     # React wrappers
│   └── motion/                    # motion tokens + helpers (WAAPI + Motion presets)
├── apps/
│   └── storybook/                 # Storybook 10: Foundations · Atoms · Molecules · Organisms · Templates · Examples
├── examples/
│   └── lumen/                     # the fictional product — proves the system; template users delete or replace it
├── figma/
│   ├── code-connect/              # *.figma.ts mappings
│   └── file-structure.md          # how the Figma file is organised (pages, collections, modes) + community file link
├── package.json · turbo.json · bunfig.toml · .changeset/ · .env.example (FIGMA_TOKEN)
```

Package scope, element prefix, CSS variable prefix and event prefix all derive from one value — `prefix` in `kindling.config.json` — chosen by the designer in the `kickoff` interview (AGENTS.md R0). The template ships with the placeholder `ds`; docs write `<prefix>`. Nothing is published from the template. `apps/*`, `examples/*` and `kickoff/*` are never published. Secrets never live in the repo — Figma access comes from the agent's own MCP connection or `.env`.

**Why `AGENTS.md` and not only `CLAUDE.md`:** AGENTS.md is the vendor-neutral convention now read by most coding agents; keeping the rules there and pointing `CLAUDE.md` at it means a Cursor or Codex user gets the same system. Skills stay in `.claude/skills/` because that is where Claude Code loads them, but each `SKILL.md` is plain Markdown any agent can follow manually.

---

## 4. Phases

Each phase ends with a verification step you approve before the next starts ("small steps, solid builds").

### Phase 0 — Kickoff folder (documentation first) · ~this week
Write `AGENTS.md`, the 14 kickoff documents and the four JSON schemas. Rules are written as checkable statements; templates as fill-in files. This is the deliverable you asked for; everything after is built *from* these docs.
**Verify (agent test, not just a read-through):** give a fresh Claude Code session only the repo and ask it to explain the system, name a token, and draft ACs for a hypothetical Toggle. If it guesses or contradicts a doc, the doc is fixed — not the answer. You approve after that test passes.

### Phase 1 — Figma foundation file
New Figma file. Pages: Cover · Foundations · Atoms · Molecules · Organisms · Templates · Lumen · Archive.
Variable collections: `Primitives` · `Semantic` (modes: light, dark) · `Component` (one mode `value`; aliases Semantic) · `Layout` (modes: desktop, tablet, mobile) · `Motion` (default, reduced).
Styles: Text, Effect (shadows, blur), Gradient fills. Naming exactly as `03-naming-conventions.md`.
**Verify:** token audit — every semantic token resolves, both modes complete, no orphan primitives *outside the complete ramps and scales* (a 12-step ramp keeps its unused ends by design, 05 F8; unused scale steps are reported, not deleted). Result: `PHASE1-FIGMA-AUDIT.md`.

### Phase 2 — Repo scaffold + token pipeline
Bun + Turborepo monorepo, Style Dictionary v4, Storybook 10, Changesets, GitHub Actions, MIT license, issue/PR templates, `.env.example`, the eight skills as stubs plus the vendored `figma-specsheet`. Repo created as a GitHub **template repository**, public from the first commit (nothing private is ever added, so nothing has to be scrubbed later).
First sync: Figma Variables + Styles → `tokens/source/*.json` → `tokens.css`, `theme.css` (Tailwind v4 `@theme`), `tokens.ts`, `typography.css`, `effects.css`, `motion.css`.
**Verify:** Foundations stories in Storybook (Colors, Typography, Spacing, Elevation, Motion) render both modes and three devices from generated files only.

### Phase 3 — Motion + multidevice infrastructure
`@<prefix>/motion`: duration/easing tokens, WAAPI helpers, Motion presets (enter, exit, emphasis, layout), `prefers-reduced-motion` handling. Breakpoint utilities, container queries pattern, touch-target rules.
Motion library comparison (Motion vs GSAP vs native only) written with sources; decision recorded.
**Verify:** a Motion story shows every preset; a Responsive story shows breakpoints; Storybook viewport addon configured for the three devices.

### Phase 4 — Pilot component: Icon, then Button, end to end
The full loop, starting from a **brief**. First **Icon** (one property, Lucide set, sizes bound to `size/icon/*`) as a cheap dry run of every step; then **Button**: `design-figma-component` creates the Button set in Figma → `figma-specsheet` CREATE builds its handoff frame → Alfredo QAs and tweaks (component and sheet) → `figma-specsheet` RE-AUDIT → `read-figma-component` → `build-figma-component` → stories (Playground → variants → sizes → states → Overview) → ACs → a11y QA report → mini log → Code Connect → React wrapper → `push-to-figma` round-trip test.
**Verify:** every item in `12-definition-of-done.md` ticks green. Templates are corrected from what we learned before any other component is built.

### Phase 5 — Component set (atomic order)
Atoms: Button, Icon, Field (`<prefix>-field`: the shared wrapper for label, helper text, error message, required marker and aria wiring; built before Input, Checkbox, Radio and Switch, which all depend on it), Input, Textarea, Checkbox, Radio, Switch, Badge, Avatar, Link, Spinner, Divider.
Molecules: Select (a styled native `<select>` that renders the control only; it takes its label from Field), Card, Toast, Tooltip, Tabs, Breadcrumb, Pagination.
Organisms: Dialog, Navigation bar, Sidebar, Data table (light), Form (composed).
Templates: App shell (desktop/tablet/mobile), Auth layout, Settings layout.
Built in batches of 3–4; each batch is QA'd before the next.
**Verify:** Overview story per component, a11y report clean, ACs passing, mini log started.

### Phase 6 — Lumen, the fictional product
Four screens designed in Figma from the library, then built in `examples/lumen` with `@<prefix>/react`. Desktop, tablet, mobile; light and dark.
**Verify:** screens in Figma and browser match (Code Connect + screenshot comparison); no hardcoded values in `examples/lumen`; a11y audit of each screen.

### Phase 7 — `kickoff` skill + adoption kit
The onboarding interview: product name, domain, brand direction, modes, devices, icon set, type pairing, target framework. It renames the package scope, seeds tokens, creates the Figma file from the community template, and writes the first mini log. `13-adoption.md` tested twice: scaffolding a fresh app, and dropping the packages into an existing app (Neto is the candidate).
**Verify:** both adoption paths work from the docs alone.

### Phase 8 — Public launch
README with screenshots and a 5-minute start, Figma community file published, Storybook deployed (GitHub Pages), first tagged release, "Use this template" tested from a clean GitHub account with a different agent (Cursor or Codex) to prove `AGENTS.md` is enough.
**Verify:** a stranger's dry run — someone who has never seen the repo kicks off a system following only the README and the interview.

---

## 5. How your 10 points map

| Your point | Where it lives |
|---|---|
| 1 Claude Code ↔ Figma both ways, Code Connect | `04-workflow`, skills `sync/read/build/push`, `figma/code-connect/`, Phases 1–4 |
| 2 Scaffold + sync tokens/styles/gradients/effects | `05-foundations`, Phase 2 pipeline (Variables + Styles paths) |
| 3 Stories, ACs, mini log, AC template | `06`, `07`, `11`, Phase 4 pilot fixes the templates |
| 4 A11y rules, QA, bug/improvement reports with WCAG refs | `08-accessibility-and-qa`, skill `qa-component` |
| 5 UX/UI best practices in component creation | `01-principles`, `06-component-spec-template` (usage, do/don't, content rules) |
| 6 Creativity, break the "AI look" | `01-principles` (explicit anti-patterns list), Lumen as the proving ground |
| 7 Motion library | `09-motion-guide`, `@<prefix>/motion`, Phase 3 comparison |
| 8 Atomic foundations | `05-foundations`, Storybook + Figma page structure, Phase 5 order |
| 9 Light + dark, open to more | D6, `05-foundations`, Phase 1 modes |
| 10 Multidevice | D7, `10-multidevice`, Phase 3, Lumen screens |

---

## 6. Open points — all resolved as of v0.3

1. ~~Repo name~~ — resolved: **Kindling** — "the small dry stuff you use to start a fire". Repo `alfremiranda/kindling` (free), workspace scope `@<prefix>/*`. Tagline candidate: *Kindling — start the fire, own the flame.*
2. ~~Fictional product~~ — resolved: **Lumen**, four screens.
3. ~~Icon set~~ — resolved: **Lucide** (ISC).
4. ~~Type~~ — resolved: a **free variable font** (OFL) shipped by default; the `kickoff` skill offers to swap it.
5. ~~Publishing~~ — resolved: the template does not publish packages. Each copy is self-contained (workspace packages); `13-adoption.md` explains publishing under your own scope.
6. ~~Agents~~ — resolved: README states "any agent that reads AGENTS.md". Claude Code is the reference agent; no per-vendor guides.

---

## 7. Next concrete step

Write `AGENTS.md` first — it is the entry point and forces us to decide what an agent needs to know in what order. Then `01-principles.md` and `02-glossary.md`, which set the voice every other doc inherits, then `03-naming-conventions.md`, which every skill depends on. Delivered one or two at a time for review.
