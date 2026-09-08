---
title: Phase 1 — Figma foundation file audit
kindling_doc: P1
status: passed
audience: agents, designer
last_reviewed: 2026-09-06
---

# Phase 1 — Figma foundation file · audit

**File:** `Kindling-Test` (`llucUVF9uhsKKOhCMVuSpx`) — promoted to the foundation file. The Plugin API cannot rename a file: the designer renames it to `<System name> — Design System` in the UI (03 §6). `kindling.config.json` already points at this key.

## Structure (00 Phase 1 checklist)

| Item | Required | Found | Result |
|---|---|---|---|
| Pages | Cover · Foundations · Atoms · Molecules · Organisms · Templates · Lumen · Archive | same, same order | ✔ |
| `Primitives` | one mode `value` | 157 variables, `value` | ✔ |
| `Semantic` | `light`, `dark` | 120 variables, both modes | ✔ |
| `Component` | one mode `value`, aliases Semantic | 91 variables (`button/*` 90 + `icon/*` 1) | ✔ (see transparent note) |
| `Layout` | `desktop`, `tablet`, `mobile` | 53 variables, three modes | ✔ |
| `Motion` | `default`, `reduced` | 11 variables (TIMING/EASING) | ✔ |
| Text Styles | `typography/<style>/<size>` bound to Layout variables | 11, all five properties bound (letter-spacing where a token exists) | ✔ |
| Effect Styles | `elevation/0–5`, `elevation/inner`, `effect/blur/sm|md`, colours bound to `color/shadow/*` | 9 | ✔ |
| Gradient fill styles | only when the brand owns one (05 F30) | 0 — template is neutral | ✔ by rule |
| `Foundations` page | nine sections in 03 §6 order, rendered from bindings | nine, re-stacked 2026-09-06; Size board now shows the four `size/border/*` tokens | ✔ |

## Token audit (script: resolve every variable in every mode, check tier direction, naming, scopes, code syntax, orphans)

- **Resolution:** 0 unresolved values, 0 dangling aliases, 0 alias loops, 0 missing mode values across 432 variables × their modes.
- **Tier direction:** Semantic → Primitives only ✔. Component → Semantic ✔, except **43 `button/*` tokens aliasing `color/transparent`** (a primitive). This is the pre-approved mode-invariant exception in 05 §2.5 (`color/transparent` needs no mode); Read records `modeInvariant: true` for them. Not a finding.
- **Naming:** 0 violations of `<category>/<concept>/<variant>/<state>` lowercase grammar.
- **Scopes:** every COLOR/FLOAT/STRING variable has explicit scopes. The 11 `Motion` variables report `ALL_SCOPES` because Figma's TIMING/EASING types reject `scopes` — recorded in 03 N5b; not a finding.
- **Code syntax:** every non-primitive variable carries `WEB` = `--ds-…` (prefix `ds` from `kindling.config.json`). Primitives are all `hiddenFromPublishing`.
- **Orphan primitives:** 44, all inside complete ramps/scales — hue ramp ends (`*/50`, `*/950`, `*/1000`, `brand/100`, `brand/900`, `green/600`, `gray/500`), `white`, `black`, unused `alpha/*` steps, `spacing/0|2|64|80|96|128`, `radius/0|2|4|8|24`, `opacity/8|16|48|80`. Kept by design (05 F8 twelve-step ramps; scales are the designer's menu). No orphan *semantic* or *component* token.

## Components present at promotion

- `Icon` (`63:560`, 22 glyphs) + `DS · Icon · Handoff` (`64:256`) — accepted by the designer 2026-09-06.
- `Button` (`8:1054`, 5 variants × 3 sizes × 6 states) + `DS · Button · Handoff` (`70:361`) — accepted 2026-09-06.
- Both handoff frames were hand-built; `figma-specsheet AUDIT` still to run (flag `needs-specsheet` in each `08 · Spec`).

## Designer to-do (UI only)

1. Rename the file to `Kindling — Design System` (or the product name once the kickoff interview runs).
2. Publish the library once the Phase 2 sync has read it (publishing is not required for the sync).

**Verdict: Phase 1 passes.** Proceed to Phase 2 (repo scaffold + first token sync).
