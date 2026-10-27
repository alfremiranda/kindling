---
title: Definition of done
kindling_doc: 12
status: draft
audience: agents
last_reviewed: 2026-09-02
---

# Definition of done

> **Status: draft — first full version.** Three checklists — component, screen, release — each a list of pass/fail items with an id, the rule it enforces, and who checks it (`ci`, `agent`, `designer`). "Done" means every item passes; there is no "done except". CI reads the `ci` items; `qa-component` reads the `agent` items; the designer's items are recorded in the mini log.

Items are written so that an agent can answer *pass* or *fail* without judgement. If an item needs judgement, it belongs to the designer.

---

## 1. Component

A component is done when all of the following pass. The agent reports the list with ✔/✘ at the end of every task (AGENTS.md §8).

### Figma
| Id | Item | Rule | Checked by |
|---|---|---|---|
| C1 | Handoff frame exists, master inside it, last `figma-specsheet` audit has no blockers | R13a, 06 S1–S2 | agent |
| C2 | `08 · Spec` block parses and passes its validation list | 06 S3 | agent |
| C3 | Every fill/stroke/effect/text bound to a variable or style; both modes render | 06 S5, S7 | agent |
| C4 | Component tokens exist for every matrix cell (background, foreground, border, shadow) | F3–F4 | ci (token validation) |
| C5 | Description carries the Storybook link written back by Build (or the `storybook: pending` placeholder before Build has run) | 06 T3, 06 S11 | agent |
| C6 | Nothing left marked `needs-review` / `needs-design` for this component | W11 | designer |

### Spec and files
| Id | Item | Rule | Checked by |
|---|---|---|---|
| C7 | `<name>.spec.json` validates; zero `needsToken`; zero unresolved `needsHumanReview` | T1, W6 | ci |
| C8 | The eight files exist; wrapper and Code Connect file exist | R13, 03 §2.2 | ci |
| C9 | Names derive from the folder name and the prefix; no hardcoded prefix | R0, N7 | ci (lint) |
| C10 | No literal visual values in `static styles`; internal alias block present for size tokens | R2, R5, F26 | ci (lint) |
| C11 | `aria-disabled` not `disabled`; `min-height` on inner element; kebab-case booleans; events `<prefix>-<verb>` bubbling + composed | R8, R10–R12 | ci (lint + tests) |
| C12 | React wrapper forwards every prop and every event, cleans up listeners | R6, R12 | ci (tests) |
| C13 | Code Connect Tier 1 passes (parse finds one connection per component; drift test); every Figma property maps to a prop, or is named in the drift test's `deliberatelyUnmapped` list with a reason (W13) | W13–W14 | ci |

### Stories
| Id | Item | Rule | Checked by |
|---|---|---|---|
| C14 | Story order and names exact: Playground first, variants, sizes, states, Overview last | 03 §3 | ci (story lint) |
| C15 | Real content in every story except Playground | N13, 01 U10 | agent |
| C16 | Overview renders every matrix cell in both modes | R18 | ci (screenshot matrix) |
| C17 | Docs page (`.mdx`) has purpose, usage, do/don't, props table, a11y summary, mini log | 06 §4 | agent |

### Acceptance criteria and tests
| Id | Item | Rule | Checked by |
|---|---|---|---|
| C18 | `<name>.ac.md` validates; all seven sections present (or explicitly not applicable); `counts` equals the criteria list (the schema cannot check this; CI does) | AC4 | ci |
| C19 | Every `testable: true` AC has a test with the same id; every `false` has a manual line | AC2, K11 | ci |
| C20 | All tests pass | — | ci |
| C21 | Every AC maps to at least one story | AC7 | ci |

### Accessibility and QA
| Id | Item | Rule | Checked by |
|---|---|---|---|
| C22 | axe: zero violations on every story, both modes | 08 A-h | ci |
| C23 | Contrast pairs pass in every mode, alpha composited | F10–F14, F16b | ci (token validation) |
| C24 | Keyboard pass recorded: every key in `a11y.keyboard` works; no trap | 08 SC 2.1.1–2.1.2 | ci (tests) + agent |
| C25 | Focus ring per 05 F13a: `size/border/focus` ring in `action/primary/focus` with a background gap, ≥ 3:1 against `background/default`, `/subtle` and `/muted` in both modes | SC 2.4.7, 2.4.11, 05 F13a | ci |
| C26 | Touch target ≥ 44 on tablet/mobile stories | R17, F28 | ci |
| C27 | Reduced-motion story renders with zero transforms | R16, M12 | ci |
| C28 | Three devices captured; per-component responsive rule (10 §5) holds | R19, D20 | ci (screenshots) + agent |
| C29 | Screen-reader pass recorded in `<name>.qa.md`: the agent's run (Guidepup, real VoiceOver in Safari and Chrome, local) with its logs in `artifacts/`, or `not run (reason)` with the designer's own listen recorded instead | 08 §5, Q14–Q15 | agent (the designer accepts the logged result and listens only when a run is held or fails) |
| C30 | `<name>.qa.md` verdict is `pass` or `pass-with-improvements` — no `blocker`/`major` open | Q2, Q8 | ci |
| C31 | Anti-"AI look" hits < 3 | 01 §4 | agent |

### Paperwork
| Id | Item | Rule | Checked by |
|---|---|---|---|
| C32 | Mini-log entry appended for this change, with *Look at* and *Decisions I made* | R23, L6–L7 | ci (schema) + agent |
| C33 | Changeset added for `core` and `react` (and `tokens` if tokens changed) | R23, N15 | ci |
| C34 | Commits follow Conventional Commits with the right scope | R24 | ci |
| C35 | Figma `12 · Changelog` has the matching headline | 11 §5 | agent |
| C36 | Designer has looked at the Overview screenshot matrix and accepted (mini-log entry `by: designer` or an explicit "accepted" in chat logged by the agent) | 08 Q6 | designer |

---

## 2. Screen (Lumen page or template)

| Id | Item | Rule | Checked by |
|---|---|---|---|
| S1 | Figma frames exist for `<Screen> / {desktop, tablet, mobile} / {light, dark}` with the `Layout` mode pinned | D27 | agent |
| S2 | Built from component instances only; zero rogue elements | W9 | agent |
| S3 | No literal visual values in page code; spacing from `stack`/`inset` tokens | R2, F22 | ci (lint) |
| S4 | Renders at three viewports + 320 px reflow + 200 % zoom with no loss | SC 1.4.4, 1.4.10 | ci (screenshots) |
| S5 | Primary action is in thumb reach on mobile; one primary action per view | D19, U1 | agent |
| S6 | axe: zero violations per route, both modes | 08 §7 | ci |
| S7 | Focus order matches reading order; skip link present; landmarks present | SC 1.3.2, 2.4.1 | ci (tests) |
| S8 | Real content from `examples/lumen/src/content/`; no lorem ipsum, no placeholder metrics | U10, A17 | agent |
| S9 | Anti-"AI look" hits < 3 for the screen | 01 §4 | agent |
| S10 | Figma vs browser screenshot comparison reviewed; drift logged or resolved | 04 §4 | designer |
| S11 | Mini-log entry under `examples/lumen/CHANGELOG.md` | L1 | ci (schema) |

---

## 3. Release (a version of the packages)

| Id | Item | Rule | Checked by |
|---|---|---|---|
| R1 | Every component in the release passes §1; every Lumen screen passes §2 | — | ci |
| R2 | Token sync in `--check` mode reports zero `breaking` drift | W20 | ci |
| R3 | Full `figma-specsheet` audit of every component has no blockers | R13a | agent |
| R4 | Changesets consumed; versions bumped; `CHANGELOG.md` per package generated | N15 | ci |
| R5 | Breaking changes (if any) have a migration note in the changeset body and were confirmed by the designer | R22 | designer |
| R6 | Storybook builds and deploys; Foundations stories reflect the generated token files | F41 | ci |
| R7 | `AGENTS.md` version and the kickoff docs' `last_reviewed` are current; no doc contradicts another (agent test from Phase 0) | 00 §4 | agent |
| R8 | `README.md` regenerated from kickoff sources; links resolve | D11 | ci (link check) |
| R9 | Tag pushed; release notes in the designer's vocabulary | — | ci |

---

## 4. How CI reads this file

- E1. Each table row's `Id` is stable; CI jobs are named after them (`dod:C22`). A job that does not map to an Id here is not a gate.
- E2. `Checked by: ci` items fail the pipeline. `agent` items are asserted by `qa-component` and written into the QA report as `dod: [C15, C17, …]`. `designer` items are satisfied by a mini-log entry with `by: designer` (or an agent entry quoting the designer's acceptance) — CI checks the entry exists, not the judgement.
- E3. The PR template mirrors §1 as a checklist; the agent fills it from the QA report, never by hand.
- E4. Adding a rule to any kickoff doc requires adding or updating a row here in the same change; a rule with no DoD row is advisory, not enforced.
