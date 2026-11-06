---
title: Adoption
kindling_doc: 13
status: draft
audience: agents
last_reviewed: 2026-09-02
---

# Adoption

> **Status: draft — first full version.** How a designer starts with Kindling: from nothing (a fresh product), or into a product that already exists. Both paths are driven by the `kickoff` skill; this document is its script and the rules it must respect. It also covers publishing under your own scope and taking updates from a newer Kindling.

---

## 1. Fresh project — "Use this template"

### 1.1 Steps (human)

1. On GitHub: **Use this template** → name the repo (the product or the system, e.g. `acme-design-system`).
2. Open the new repo with an agent that reads `AGENTS.md` (Claude Code is the reference).
3. Say: **"kick off"** (or `/kickoff`). Answer the interview (§3). About ten minutes.
4. Open the Figma file the interview created (or connected), and Storybook (`bun run dev` — the agent runs it).
5. Say: **"design a Button with all variants in Figma"**. QA it. Say "accepted". Say "build it". The first component exists end to end.

### 1.2 What the agent does (skill `kickoff`)

| Step | Action | Rule |
|---|---|---|
| K1 | Read `AGENTS.md` and this document; verify the toolchain: Bun, Figma MCP connected with write access, skills `figma-use` and `figma-generate-library` — **stop** with a one-line fix if any is missing; `figma-specsheet` — **warn** and continue (04 §3.1 step 5 has the fallback; Read will refuse components until it is installed) | — |
| K2 | Run the interview (§3); write every answer to `kindling.config.json`; nothing else is written until the config validates against `kindling-config.schema.json` | R0 |
| K3 | Rename: package scope, element prefix, CSS prefix, event prefix, React prefix, from `prefix`; system name in README, Storybook title, Figma file name. The package scope (`scope`, or the prefix when none is set) is also written literally in `figma/code-connect/*.figma.ts` (each template's `imports` and header), because a Code Connect template runs inside Figma and cannot read `kindling.config.json`: the rename MUST reach those files, and `bun run --filter @ds/figma test` fails if a template names a scope other than `@<scope>/react` | R0, 03 |
| K4 | Figma: create a new file from the Kindling community template (or connect an existing one — §2) and write the file key to the config; pin the collections and modes the interview chose; apply the brand primitives (hues, font, radius scale) to the `Primitives` collection | 05, 04 §2.1 |
| K5 | Run `sync-figma-tokens`; token validation must pass clean (04 §5) before anything else is generated | R13 (token validation gate) |
| K6 | Build `Foundations/*` stories from the generated files and start Storybook | F41 |
| K7 | Lumen: keep, rename, or delete `examples/lumen` per the interview; if kept, replace its content file with the product's fictional content | D8 |
| K8 | Write the first repo-level mini-log entry (`kickoff/CHANGELOG.md`): every interview answer and every decision made | L1 |
| K9 | Report: what exists now, the Figma link, the Storybook URL, and the one next step ("design your first component in Figma, or ask me to") | AGENTS.md §8 |

- A1. The kickoff never invents brand values. Where the interview answer is "not yet", the neutral defaults stay and are listed as *placeholders* in the config (`"placeholders": ["brand hue", "display font"]`) so every later task can remind the designer.
- A2. The kickoff is re-runnable: answering again updates the config and re-applies K3–K6; it never deletes components already built (breaking renames go through R22).

---

## 2. Ongoing project — dropping the system into an existing product

The product already has code, probably its own CSS, maybe a Figma file. Kindling coexists; it does not demand a rewrite.

### 2.1 Steps (human)

1. Create the design-system repo from the template as in §1 (the system lives in its own repo; the product consumes it).
2. In the interview, answer **"existing product"** and give the product repo path or URL, and the existing Figma file if any.
3. Install into the product: `bun add @<prefix>/tokens @<prefix>/core @<prefix>/react` (from a published scope, §4, or a local path / git dependency while iterating).
4. Load the tokens once at the product's root (`import '@<prefix>/tokens/tokens.css'`) and set `<html data-theme>`.
5. Start with one screen or one component family; the rest of the product keeps its old styles until replaced.

### 2.2 What the agent does

| Step | Action | Rule |
|---|---|---|
| E1 | **Inventory** the product: frameworks, CSS approach (global CSS, modules, Tailwind, CSS-in-JS), existing component names, existing Figma library, existing tokens (CSS variables, Tailwind config, Style Dictionary). Written to `kickoff/adoption-inventory.md` in the design-system repo | — |
| E2 | **Token mapping**: propose a mapping from existing values to Kindling primitives and semantic tokens (nearest ramp step, spacing scale, radius role); list values with no clean mapping as `unmapped` for the designer; never silently round | R4, F7 |
| E3 | **Figma**: if a library exists, `figma-specsheet` AUDIT on its components to find what is reusable; propose which components to migrate first (the atoms Lumen would need); create the Kindling collections beside the existing ones, never rename the existing ones | 04, W10 |
| E4 | **Coexistence CSS**: generate `tokens.css` scoped so it cannot clash — Kindling variables are `--<prefix>-*`, typography classes `.<prefix>-type-*`; Web Components are shadow-DOM isolated by design; the React wrappers accept `className` for layout only | P2, R6 |
| E5 | **Bridge layer** (optional, the designer decides): a small `legacy-map.css` that aliases the product's old variables to Kindling tokens (`--old-brand: var(--<prefix>-color-action-primary-default)`) so old screens pick up the new palette without edits | — |
| E6 | **First slice**: build one component family (typically Button + Input + Form field) and one screen; both go through the normal loop and DoD | 12 |
| E7 | **Migration log**: `kickoff/adoption-inventory.md` tracks each old component → Kindling component with status `pending · mapped · replaced · retired` | — |

- A3. The product repo is never edited by the design-system agent except through the `legacy-map.css` and the install steps the designer approves. Product screens are the product team's (or the product agent's) work; the design system ships components and tokens.
- A4. Tailwind: the product can keep its own Tailwind config; `theme.css` from `@<prefix>/tokens` is imported *additively* (Tailwind v4 `@theme` merges), so Kindling utilities exist beside the old ones until the old ones are removed.
- A5. Two Figma files (old + Kindling) are acceptable during migration; the Kindling file is the source of truth for anything already migrated, and `sync-figma-tokens` reads only the Kindling file.
- A6. **Known gap:** `@<prefix>/core`'s `package.json` publishes `"files": ["dist"]`, and `tsc` cannot compile `.mdx` — so `bun add @<prefix>/core` (step 3) does not bring a component's docs page with it, only the Lit component and its Storybook stories (which `tsc` does compile into `dist/`, `.stories.ts` being plain TypeScript). Every `.mdx` currently only works because Kindling's own Storybook reads it straight from workspace `src/`. Not fixed yet — the adopting team gets the component and its stories, not its Docs page, until this is.

---

## 3. The interview

Asked one question at a time, each with a default and the option "not yet". Every answer lands in `kindling.config.json`.

| # | Question | Config key | Default |
|---|---|---|---|
| 1 | Product or system name? | `name` | repo name |
| 2 | Prefix for elements, CSS variables, events and packages? (2–6 lowercase letters) | `prefix` | `ds` |
| 3 | Fresh product or existing product? (existing → repo path/URL, Figma file) | `mode`, `product` | fresh |
| 4 | Figma: create a new file from the template, or connect an existing one? (file key) | `figma.fileKey` | create |
| 5 | Modes to start with? | `modes` | `[light, dark]` |
| 6 | Devices? | `devices` | `[desktop, tablet, mobile]` |
| 7 | Brand hue (a hex or a description) and gray warmth? | `brand.hue`, `brand.gray` | neutral placeholder |
| 8 | Type: keep the default variable font, or name another (OFL/free)? Display family? | `type.sans`, `type.display` | Inter Variable / none |
| 9 | Radius personality: sharp / soft / round? (maps to the radius roles) | `radius.personality` | soft |
| 10 | Icon set | `icons` | `lucide` |
| 11 | Keep Lumen as the example product, rename it, or delete it? | `example` | keep |
| 12 | Strict validation (warnings fail the build)? | `strict` | false |
| 13 | Anything you never want to see? (appended to `01-principles.md` §4 as designer lines) | — | — |

- A6. Questions 7–9 are the only visual questions; they set primitives, not semantic decisions. Everything else the designer does in Figma.
- A7. The agent shows the effect of 7–9 before committing: a rendered swatch strip and a type sample in the reply (or a Storybook link) and asks "keep?".

---

## 4. Publishing under your own scope

The template never publishes. When a system needs to be consumed from another repo:

1. Choose the npm scope (`@<prefix>` if free, otherwise `@<org>`); set `kindling.config.json` → `scope` (the name without the @; `publish.scope` is deprecated) and run `node scripts/apply-scope.mjs <scope>` (a dry run) and then with `--write`, which rewrites the package names; the prefix (`<ds-button>`, `--ds-*`) does not change.
2. Registry: GitHub Packages (private, free with the repo) or npm (public). The `release` workflow is pre-configured for both; set the secret named in `.github/workflows/release.yml`.
3. Changesets drive versions; `bun run release` on `main` publishes what changed.

- A8. Until publishing is set up, consuming repos use a git dependency or a local path (`"@ds/core": "link:../design-system/packages/core"`); the agent proposes which.

---

## 5. Taking updates from a newer Kindling

Template repos have no upstream link, so updates are manual by design:

- A9. `kickoff/UPSTREAM.md` records the Kindling version the copy started from. The `kickoff` skill has an `--update` mode: it fetches the newer Kindling, diffs `kickoff/`, `AGENTS.md`, `.claude/skills/` and `packages/tokens/build/` (the pipeline, not the tokens), and proposes a merge — rules and skills are usually safe to take; token *values* and components are never overwritten.
- A10. `figma-specsheet` is updated the same way, pinned to a release, via `scripts/update-specsheet.sh`.

---

## 6. Uninstalling

Because tokens are CSS variables and components are custom elements, removal is additive in reverse: drop the imports, delete the `legacy-map.css`, and the old styles are still there. Nothing in Kindling rewrites the product's own files (A3), so there is nothing to undo.
