---
title: Component spec template
kindling_doc: 06
status: draft
audience: agents
last_reviewed: 2026-09-02
---

# Component spec template

> **Status: draft — first full version.** Built on top of `figma-specsheet`: the handoff frame *is* the Figma-side spec, and its `08 · Spec` YAML block is what `component-spec.schema.json` mirrors. This document adds only what the sheet leaves to the repo: the canvas pre-flight, the JSON mapping, the eight output files, and the `needsToken` / `needsHumanReview` gates.

A component is **buildable** when Read can produce a spec JSON with zero `needsToken` and zero unresolved `needsHumanReview` entries. Everything below exists to make that true.

---

## 1. Pre-flight — what Figma must have before Read runs

Read checks these in order and stops at the first group that fails, reporting every failure in that group as a **spec gap**.

### Group A — the sheet (from `figma-specsheet`)
- S1. A handoff frame exists for the component on its atomic page, and the component master lives inside it (03 §6). The `Spec (minimal — needs figma-specsheet)` fallback layer (04 §3.1 step 5) preserves content but does **not** satisfy S1 or 12 C1; the pilot (00 Phase 4) requires the skill.
- S2. The frame's last audit has no blocker-severity findings. (Read runs `Audit figma component <Name>` in dry-run mode itself if the audit is older than the component's last edit.)
- S3. The `08 · Spec` block parses as YAML and passes the block's own validation list (`references/spec-block.md` in the skill): props match Figma property names, every part has a `public` flag, `stateModel.booleans` covers every co-occurring state, `precedence` is stated where two true states share one visual, `a11y.pattern` is a real APG URL, `keyboard` is non-empty for anything interactive, `typography.strategy` is one of the two valid values, `flags` mirrors the current audit.

### Group B — the canvas
- S4. One component set, variant properties named per 03 §2.4 (`Variant`, `Size`, `State`, booleans in Title Case), values in the canonical vocabulary (03 §2.3).
- S5. Every fill, stroke, effect and text property on every variant is bound to a variable or a style. A literal value anywhere is a gap (R2). Exception: `transparent` / no fill.
- S6. Auto layout on every frame that has children; sizing is `hug` or `fill`, never fixed, except for icon boxes and the touch-target extender.
- S7. Both semantic modes render: switching the frame to `dark` changes every color-bound property. A property that does not change is either mode-invariant (must carry a `primitive-justified` flag) or a gap.
- S8. Every size variant's height equals a `size/component/*` token; every icon **instance** is bound to the `size/icon/*` token for its size (masters stay at 24, F27b); strokes equal a `size/border/*` token.
- S9. Text layers use a Text Style from the scale (05 §3.2) or typography variables per the block's `typography.strategy`; no detached text.
- S10. No detached instances, no hidden layers carrying meaning, nothing on `Archive` referenced.

### Group C — the description panel
- S11. Purpose sentence (what it is for, one line) and the Storybook link placeholder `storybook: pending` (Build replaces it).

---

## 2. What Read extracts, and from where

| Field in `<name>.spec.json` | Source | Notes |
|---|---|---|
| `name`, `tag`, `className`, `folder` | derived from the Figma set name via 03 §2.1 and `kindling.config.json` prefix | never typed |
| `layer` | atomic page the set sits on | `atom` · `molecule` · `organism` · `template` |
| `figma.node`, `figma.frame`, `figma.version` | handoff frame | frame = the sheet, node = the master |
| `props[]` | spec block `props` | name, type, values, default, note |
| `parts[]` | spec block `parts` | public/internal, tokenNamespace |
| `stateModel` | spec block `stateModel` | interaction variant, orthogonal booleans, precedence |
| `matrix[]` | canvas | every variant × size × state that exists as a Figma variant; used to generate stories and the component-token list |
| `anatomy[]` | canvas + `02 · Anatomy` section | part name, role in layout, slot or not |
| `tokens[]` | canvas bindings + `07 · Tokens` table | per part × property × variant × state: `path`, `tier`, `aliasOf`, `modeInvariant` |
| `typography` | spec block | strategy + bindings |
| `a11y` | spec block `a11y` | pattern, role, name, required attrs, keyboard, focus (+ optional `ring`), ARIA `states` contract (R8), target size (an integer, or `{min, note}` when a size reaches it via an extender), reduced motion |
| `events[]` | spec block `events` | name (`<prefix>-<verb>`), detail, when |
| `behavior[]` | spec block `behavior` | free text lines the ACs turn into criteria |
| `content` | spec block `content` + `10 · Content` | label rules, budget, RTL |
| `motion` | canvas prototype + `09-motion-guide.md` defaults | which state changes transition, with which duration/easing tokens |
| `responsive` | `Layout` mode differences on the canvas | what changes per device, if anything |
| `flags[]` | spec block `flags` | copied untouched (W8a) |
| `needsToken[]` | Read | matrix entries with no component token in the `Component` collection (F4) |
| `needsHumanReview[]` | Read | anything ambiguous: see §3 |
| `storyPlan[]` | Read | per 03 §3 |
| `acOutline[]` | Read | per `07-acceptance-criteria-template.md` §2 |

- T1. The spec JSON validates against `kickoff/schemas/component-spec.schema.json` or Read fails. No partial specs.
- T2. Read never writes to Figma. Missing component tokens are offered as a `push-to-figma` action, not created silently.

---

## 3. `needsHumanReview` — what stops Build

A `needsHumanReview` entry has `code`, `where`, `question`, `options[]`. Build refuses a spec with any unresolved entry (W6). The designer resolves them by answering in chat; Read re-runs and records the answer in the spec (`resolved: { by, answer, at }`).

| Code | Raised when |
|---|---|
| `ambiguous-variant` | a variant value is not in the canonical vocabulary and has no obvious mapping |
| `state-collision` | two states share identical visuals with no `precedence` entry |
| `part-visibility` | a repeated or stateful part has no `public` decision (sub-components rule) |
| `size-mismatch` | a size variant's height is not a `size/component/*` value |
| `mode-invariant-unjustified` | a binding to a primitive with no `primitive-justified` flag |
| `contrast-fail` | a pair fails F10–F14 / F16b in any mode |
| `a11y-pattern-unclear` | the block's pattern does not match the anatomy (e.g. role `button` on something that navigates) |
| `motion-undefined` | a state change with no transition decision and no default in `09` |
| `responsive-undefined` | the component visibly changes per device on the canvas but the block does not say how |
| `ai-look` | three or more hits from `01-principles.md` §4 on the component |

---

## 4. Output — the eight files (R13)

Produced by Build from the spec, in `packages/core/src/<name>/`:

| # | File | Generated from |
|---|---|---|
| 1 | `<prefix>-<name>.ts` | `anatomy`, `props`, `stateModel`, `tokens`, `a11y`, `events`, `motion`; styles inline, internal alias block from 05 F26 |
| 2 | `<name>.spec.json` | Read output, committed as-is |
| 3 | `<name>.stories.ts` | `storyPlan` + `matrix` (Playground first, Overview last) |
| 4 | `<name>.mdx` | purpose, usage, do/don't (from `11 · Do / Don't`), props table from `props`, a11y summary |
| 5 | `<name>.ac.md` | `acOutline` filled per `07` |
| 6 | `<name>.test.ts` | every AC with `testable: true` + axe run per story |
| 7 | `<name>.qa.md` | first `qa-component` run |
| 8 | `CHANGELOG.md` | first mini-log entry per `11` |

Plus `packages/react/src/<Name>/<Name>.tsx` (wrapper from `props` + `events`) and `figma/code-connect/<name>.figma.ts` (from `props` ↔ Figma property names, which the spec block guarantees are identical).

- T3. Build writes the Storybook URL back into the Figma description (`storybook: <url>`) and into the spec block's `links.storybook` via `push-to-figma`, and appends a line to the sheet's `12 · Changelog`.

---

## 5. Minimal example — Button

```json
{
  "name": "Button",
  "tag": "ds-button",
  "layer": "atom",
  "figma": { "node": "12:34", "frame": "12:30", "version": "1.0.0" },
  "specVersion": "1.0.0",
  "props": [
    { "name": "variant", "type": "enum", "values": ["primary","secondary","outline","ghost","danger"], "default": "primary" },
    { "name": "size", "type": "enum", "values": ["sm","md","lg"], "default": "md" },
    { "name": "disabled", "type": "boolean", "default": false },
    { "name": "loading", "type": "boolean", "default": false },
    { "name": "leading-icon", "type": "boolean", "default": false },
    { "name": "trailing-icon", "type": "boolean", "default": false },
    { "name": "full-width", "type": "boolean", "default": false }
  ],
  "parts": [],
  "anatomy": [{ "part": "root", "role": "root" }, { "part": "label", "role": "label" }, { "part": "leading", "role": "icon", "slot": "leading", "optional": true }],
  "matrix": [{ "variant": "primary", "size": "md", "state": "default" }, { "variant": "primary", "size": "md", "state": "hover" }],
  "stateModel": {
    "variant": { "name": "state", "values": ["default","hover","focus","active","disabled","loading"] },
    "booleans": [],
    "precedence": [{ "when": "loading", "renders": "loading over every other state", "note": "spinner always shows: it replaces the leading icon when leading-icon is true, otherwise it is prepended; the label stays for width; trailing icon stays" }]
  },
  "a11y": {
    "pattern": "https://www.w3.org/WAI/ARIA/apg/patterns/button/",
    "role": "button",
    "accessibleName": "the label; icon-only requires aria-label",
    "keyboard": [{ "keys": "Enter, Space", "action": "activate" }],
    "focus": { "model": "single", "initial": "n/a" },
    "targetSize": 44,
    "reducedMotion": "hover/active transitions drop to duration/instant"
  },
  "events": [{ "name": "ds-click", "detail": "{}", "when": "activated and not disabled/loading" }],
  "tokens": [
    { "part": "root", "property": "background", "variant": "primary", "state": "hover", "path": "button/background/primary/hover", "tier": "component", "aliasOf": "color/action/primary/hover", "modeInvariant": false }
  ],
  "flags": [],
  "needsToken": [],
  "needsHumanReview": []
}
```

(Abbreviated: the real file lists every matrix entry and token.)
