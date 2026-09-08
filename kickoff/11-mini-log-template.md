---
title: Mini-log template
kindling_doc: 11
status: draft
audience: agents
last_reviewed: 2026-09-02
---

# Mini-log template

> **Status: draft — first full version.** The mini log is the human-readable history of one component: what changed, why, who asked, what to look at. It is written for the designer, in the designer's vocabulary, and it is the first thing an agent reads before touching a component it has not seen in this session.

---

## 1. What it is and isn't

| | Mini log (`CHANGELOG.md` in the component folder) | Changeset (`.changeset/*.md`) | Figma `12 · Changelog` (handoff frame) |
|---|---|---|---|
| Audience | the designer, then agents | package consumers | anyone reading the Figma file |
| Granularity | every iteration, including ones that ship nothing | only what changes the published package | design-side changes |
| Written by | the agent, every task (R23) | the agent, when `packages/*` changes | `figma-specsheet` / `push-to-figma` |
| Content | decision, reason, what to look at, open questions | one sentence + bump | one line per design change |

- L1. Every task that touches a component appends **one** entry, even if the change was reverted or rejected — the log records what was tried.
- L2. Entries are appended, never edited or removed. A correction is a new entry that references the old one.
- L3. Newest entry first (matches the Figma changelog).
- L4. Written in design vocabulary (02): *variant*, *state*, *token*, *mode*, *device*. Code identifiers only when the change *is* a code identifier (an event name, a prop rename).
- L5. Every entry validates against `kickoff/schemas/mini-log.schema.json` (front-matter per entry inside an HTML comment, so the Markdown stays readable).

---

## 2. Entry format

```markdown
## 2026-09-02 · v1.1.0 · Added `ghost` variant and `loading` state
<!-- {"id":"button-log-4","date":"2026-09-02","version":"1.1.0","type":"feature","by":"agent","requestedBy":"designer","specVersion":"1.1.0","qa":"pass-with-improvements","breaking":false,"figma":"12:34","stories":["Ghost","Loading","Overview"],"decisions":[{"kind":"taste","status":"unreviewed","summary":"ghost hover uses overlay/hover instead of a solid step"}],"open":["Should loading hide the trailing icon?"]} -->

**What changed.** Button now has a `ghost` variant (transparent background, `action/*` text, `overlay/hover` wash on hover) and a `loading` state (spinner replaces the leading icon; label stays for width).

**Why.** Requested for the Lumen settings page: secondary actions in a row read too heavy with `secondary`.

**Look at.** Storybook › Atoms/Button › *Ghost*, *Loading*, *Overview* (both modes; check mobile).
Figma › Atoms › Button — Handoff › 06 · States (row `ghost`).

**Decisions I made.** Ghost hover uses `overlay/hover` rather than a solid `background/subtle` so it works on any surface — *taste, unreviewed*.

**Tokens.** + `button/background/ghost/{default,hover,active,disabled}`, + `button/foreground/ghost/*` (aliases `action/secondary/*`).

**QA.** pass-with-improvements — 1 improvement: loading has no announcement (button-qa-2).

**Open.** Should loading hide the trailing icon as well? Spec says only the leading one.
```

### Fields

| Field | Values | Notes |
|---|---|---|
| `type` | `feature` · `fix` · `visual` · `a11y` · `tokens` · `docs` · `refactor` · `revert` · `spec` | `spec` = the Figma spec changed and code followed |
| `by` | `agent` · `designer` | who made the change |
| `requestedBy` | `designer` · `qa` · `drift` · `agent` | why it happened |
| `qa` | verdict of the QA run after the change | copied from `<name>.qa.md` |
| `breaking` | boolean | if true, the entry links the confirmed diff (R22) |
| `decisions[]` | `kind: taste | rule | tradeoff`, `status: unreviewed | accepted | reverted` | every choice the agent made that the designer did not explicitly ask for (01 C4) |
| `open[]` | questions for the designer | cleared by a later entry that answers them |

### Sections in the body, in order

**What changed** · **Why** · **Look at** · **Decisions I made** (omit only if none) · **Tokens** (added / removed / renamed, omit if none) · **QA** · **Open** (omit if none).

- L6. *Look at* always has a Storybook path and, for visual changes, a Figma path. An entry without a place to look is incomplete.
- L7. *Decisions I made* is the honesty section: everything the agent chose. An empty section on a change with any visual effect is suspicious and QA flags it.
- L8. Length: 5–15 lines. Detail lives in the spec, the ACs and the QA report; the log points to them.

---

## 3. First entry

Created by Build with `type: feature`, version `1.0.0`, and a *What changed* that lists the variants, sizes and states shipped, the spec version, and the Figma node. *Decisions I made* lists everything Read marked `needsHumanReview` and how it was resolved (with the designer's answers).

---

## 4. Designer entries

The designer can add entries too (from Figma edits, from a QA session). `document-component` offers to write them: *"You changed the ghost hover in Figma — log it as 'visual, by designer'?"* Designer entries have `by: designer` and typically no *Decisions I made*.

---

## 5. Where the log surfaces

- Rendered at the bottom of the component's docs page in Storybook (`<name>.mdx` includes it).
- The latest entry's *Open* questions are listed by `AGENTS.md` §8 step 4 in every task summary for that component.
- `document-component` pushes the headline of each entry to the Figma `12 · Changelog` section so both histories align.
- The kickoff `kickoff/CHANGELOG.md` (repo-level) follows the same format for changes to the rules themselves.
