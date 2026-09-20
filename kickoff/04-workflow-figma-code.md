---
title: Figma ↔ code workflow
kindling_doc: 04
status: draft
audience: agents
last_reviewed: 2026-09-02
---

# Figma ↔ code workflow

> **Status: draft — first full version.** This document defines the loop between Figma and the repo: which direction is authoritative for what, which skill runs when, and how disagreement (drift) is found and resolved. Skills in `.claude/skills/` implement these steps; this document is their contract.

---

## 1. The loop in one picture

```
   DESIGNER ──"design a Button with all variants"──▶ design-figma-component ──▶ FIGMA component set (bound to tokens)
                                                                                    │
                                                            figma-specsheet CREATE ──▶ handoff frame (13 sections, 08·Spec block)
                                                                                    │
                                                          designer QA + tweaks in Figma ──▶ figma-specsheet RE-AUDIT
                                                                                    │
              ┌──────────────────────── push-to-figma ◀──────────────────────┐      │
              │                                                              │      ▼
   FIGMA ─────┤  sync-figma-tokens ──▶ packages/tokens ──▶ build ──▶ tokens.css, theme.css, …
  (design)    │                                                              │
              │  read-figma-component (parses the handoff frame) ──▶ <name>.spec.json ──▶ build-figma-component ──▶ 8 files + wrapper + Code Connect
              │                                    │                               │
              └──── drift report ◀─────────────────┴──── qa-component ◀────────────┘
                                                                                  │
                                                                     document-component ──▶ mini log, docs
```

Three ways in, one rule set:

- **A. Designer designs in Figma** → agent reads and builds (§2).
- **B. Designer asks the agent to design in Figma** → agent creates the component set, bound to tokens, following the foundations → designer QAs and tweaks in Figma → same read-and-build as A (§3). This is the everyday path.
- **C. Agent prototypes in code** (allowed for organisms and templates while building Lumen) → agent pushes the result into Figma for the designer to finish (§3.3).

Whichever way in, **Figma is the source of truth for design decisions once the designer has accepted it; the repo is the source of truth for behaviour.** Everything else is derived and must be reproducible from those two.

| Concern | Source of truth | Derived copies |
|---|---|---|
| Token values, modes, styles | Figma Variables + Styles | `packages/tokens/source/*.json`, generated CSS/TS |
| Component anatomy, variants, states, visual spec | Figma component set **inside its handoff frame** | `<name>.spec.json`, component styles |
| Role, keyboard map, focus model, orthogonal state model, behaviour, known gaps | the `08 · Spec` block in the handoff frame (written by `figma-specsheet`, edited by the designer) | `<name>.spec.json`, `<name>.ac.md` a11y section |
| Behaviour: keyboard, focus, events, a11y semantics | code (`<name>.ts`, `<name>.ac.md`) | Figma annotations (documented back by push) |
| Content: copy, examples | Figma (Lumen pages) for screens; `.mdx`/stories for components | — |
| Which code a Figma component maps to | `figma/code-connect/*.figma.ts` | Dev Mode snippet |

- W1. A derived copy is never edited by hand (AGENTS.md R3). If it is wrong, fix the source and regenerate.
- W2. A change that has no source of truth yet (a new component with no Figma; a Figma frame with no code) is **drift by definition** and is reported, not silently created in the other side — except through the explicit `design-figma-component`, `push-to-figma` and `build-figma-component` flows, which exist precisely to create the missing side on request.

---

## 2. Direction A — Figma → code

### 2.1 Tokens: `sync-figma-tokens`

Runs when the designer changes anything in `Primitives`, `Semantic`, `Component`, `Layout`, `Motion`, or in Text / Effect / gradient Fill Styles.

Steps the skill performs, in order:

1. Read all variable collections and their modes through the Figma MCP with a read-only `use_figma` script (`getLocalVariableCollectionsAsync` + `getVariableByIdAsync`; `get_variable_defs` only returns variables consumed by a given node and cannot read a whole file). Never by hand, never from screenshots.
2. Read Text Styles, Effect Styles and gradient Fill Styles (the **Styles path**, D9).
3. Write `packages/tokens/source/{primitives,semantic,component,layout,motion,typography,effects}.json` in DTCG format, one file per collection/style kind. Timing variables become DTCG `$type: "duration"` (seconds → `ms`); bezier Easing variables become `$type: "cubicBezier"`; spring Easing variables become `$type: "cubicBezier"` with the nearest curve as `$value` and the spring (`preset`, `bounce`, code `stiffness`/`damping`) under `$extensions.kindling.spring`.
4. Validate (§5). Any failure stops here with a report; nothing is built.
5. Run the token build (`bun run build` in `packages/tokens`).
6. Produce a **token diff** in designer vocabulary: added / removed / renamed / value-changed, grouped by collection, with the components affected by each change (from the spec files' `tokens` list).
7. If the diff contains a rename or a removal used by a component → this is a breaking change; show the diff and wait (R22). Otherwise apply, add a Changeset (`@<prefix>/tokens`), and report.

- W3. The Figma file key comes from `kindling.config.json` (`figma.fileKey`); a missing key stops the skill with a one-line instruction, not a guess.
- W4. Anything on the Figma `Archive` page is ignored (03 N17).
- W5. Local (unpublished) variables count. The sync reads the file, not the published library, so the designer does not have to publish to iterate.

### 2.2 Components: `figma-specsheet` → `read-figma-component` → `build-figma-component`

**Specsheet** (Alfredo's published skill, vendored) makes the Figma side correct and complete before anything is read. `Document figma component <Name>` builds the handoff frame: the component master inside it, anatomy, modes, variants, sizes, states matrix, token table, the `08 · Spec` YAML block, accessibility, content rules, do/don't, changelog. `Audit figma component <Name>` scores an existing frame against its rubric and, with `--apply`, fixes what the designer approves; after the designer edits the component, RE-AUDIT leads with what changed. It writes to Figma only.

**Read** turns one handoff frame into `<name>.spec.json`, validated by `kickoff/schemas/component-spec.schema.json`. It runs alone or as the first step of Build.

Read performs, in order:

1. Pre-flight: a handoff frame exists for the component and its last audit has no blockers (R13a). No frame → Read stops with "run `Document figma component <Name>` first". Blockers → Read stops and lists them. Then the canvas checks from `06-component-spec-template.md` §Pre-flight: variant properties named per 03 §2.4, every fill/stroke/effect/text bound, auto layout on. A failure is reported as a **spec gap** list; the skill stops.
2. Parse the `08 · Spec` block as facts: props, parts (public/internal), state model (variant states + orthogonal booleans + precedence), typography strategy, a11y (pattern, role, keyboard, focus), events, behaviour, content, flags. Then extract from the canvas only what the block does not carry: anatomy geometry, the variants × sizes × states matrix, per-part token bindings.
3. Map bindings to the token tiers: component token if the component's `Component` collection has the path, else semantic. A binding to a primitive is recorded as `modeInvariant: true` **only if** the spec block carries a `primitive-justified` flag for it (that is `figma-specsheet`'s mechanism, and it is the designer's confirmation); otherwise it is a spec gap (R1a).
4. Propose the full **component token list** for the variant × state matrix (F4); entries that don't exist in Figma yet are `needsToken` items — the report offers to create them in Figma via `push-to-figma` rather than inventing values (R4).
5. Draft the story plan (03 §3), the AC outline (07) and the a11y notes (08) from the anatomy.
6. Write the spec with `figma.readAt` set to the time of this read, and **re-record the component's property definitions** into `figma/code-connect/figma-properties.json` (snippet in `figma/code-connect/README.md`), setting its `recordedAt`. Read is already talking to Figma with a token-bearing session, and the Code Connect drift test (W14) fails when the recording is older than a spec's `readAt`. Then print the summary: properties, matrix, token list, `needsToken`, `needsHumanReview`.

**Build** consumes a spec with zero `needsToken` and zero unresolved `needsHumanReview` items and writes the eight files (03 §2.2), the React wrapper and the Code Connect file. Then it runs tests, Storybook build, `qa-component`, appends the mini log, adds Changesets for `core` and `react`.

- W6. Build MUST refuse a spec with open `needsToken` or `needsHumanReview` items (AGENTS.md R13/R21). "Fix it later" is not a state the loop has.
- W7. Build MUST NOT alter the spec. If building reveals a spec problem, it reports it and stops; the designer fixes Figma, Read runs again.
- W8. Read is idempotent: running it twice on an unchanged component produces an identical spec. A differing spec with no Figma change is a bug in Read.
- W8a. The `flags` list of the spec block is copied into the spec JSON untouched. Read never resolves a flag; it reports it. A stale `flags` block (audit newer than the block) is a pre-flight failure.

### 2.3 Screens (Lumen): design → code

Lumen pages are built from existing components only. The flow is `get_design_context` on the frame (via the Figma design-to-code skill) → map every node to a component or a template slot → report anything that is not a component (a **rogue element**) → build the page in `examples/lumen`.

- W9. A rogue element (a hand-drawn rectangle where a Card should be, a detached instance) is reported, not rebuilt as one-off code. The designer either replaces it with a component or requests a new one.

---

## 3. Direction B — agent → Figma

### 3.1 `design-figma-component` — the agent designs, the designer QAs

The designer describes what they want in plain language — *"a Button with primary, secondary, ghost and danger, three sizes, all states, light and dark"* — and the agent creates it **in Figma**, not in code. The output is a proper component set the designer can open, QA and tweak like any component they drew themselves. It then goes through Read → Build (§2.2) exactly as a hand-drawn one.

What the skill does, in order:

1. **Brief → matrix.** Turn the request into a variant × size × state matrix using the canonical names (03 §2.3–2.4) and the atomic placement test (05 §11). Missing information is asked once, in one message (default: all five interaction states, `sm/md/lg`, both modes).
2. **Token check.** Every color, spacing, radius, type and size the component needs must resolve to an existing semantic token (05). The component-token list for the matrix (F4) is created in the `Component` collection, aliased to the semantic tokens the skill proposes. Nothing is hardcoded in Figma; a fill without a variable binding is a failed output.
3. **Build in Figma** through the Figma MCP write path (`use_figma` + the `figma-generate-library` and `figma-use` skills). Kindling **overrides** that skill's variant cap (≈ 30): the full matrix is built, in batches, because every cell carries a component token. one component set, auto layout, variant properties named per 03 §6, every fill/stroke/effect/text bound, description filled with purpose + the story link placeholder, on the right atomic page.
4. **Self-QA** before handing over: the anti-"AI look" list (01 §4), the contrast pairs (05 F10–F14), touch targets, both modes rendered, no detached instances. Findings are fixed or listed.
5. **Document it**: run `figma-specsheet` CREATE on the new set so the handoff frame — and above all the `08 · Spec` block with the a11y pattern, keyboard map, focus model and state model — exists from the first minute. The agent fills the block from the APG pattern and the brief; anything it is unsure of goes into `flags`, not into a confident-looking guess.
   If `figma-specsheet` is not installed: write the `08 · Spec` YAML as a plain text layer named `Spec (minimal — needs figma-specsheet)` inside the component's section so nothing is lost, mark the set `needs-specsheet`, and say in the hand-over that Read will refuse the component until the skill runs (R13a). Never skip the spec content.
6. **Hand over**: a Figma link to the handoff frame, a screenshot of the states matrix, the token list created, the spec block's `flags`, and the list of decisions the agent made that the designer should look at first (typically: hover/active deltas, ghost/outline treatment, focus ring, disabled opacity vs colour).
7. **Wait.** The designer QAs and tweaks in Figma. The agent MUST NOT run Read/Build until the designer says the set is accepted. Tweaks the designer makes in Figma are the design; the agent's original choices are not preserved anywhere.

- W9a. The agent designs *within* the foundations: tokens, ramps, scales, states, naming. It does not invent new tokens to make a design work (R4) — if the brief needs one, it says so and offers to add it via the token flow.
- W9b. The agent's design is a proposal until accepted. `read-figma-component` on a set still marked `needs-review` (see W11) stops with "not accepted yet".
- W9c. Bulk requests ("all the atoms") run one component at a time with a hand-over after each, in the atomic build order (05 F40); never twelve sets in one pass.
- W9e. **Figma craft rules the agent MUST apply when it builds** (added from designer QA, 2026-09-03):
  - *Clip content* is **off** on preview/matrix frames, handoff sections and any frame that *contains* a component instance. Focus rings, shadows and touch-target extenders render outside the bounds; a clipping parent cuts them off silently. Turn clipping on only where the design needs it (scroll containers, image masks, avatars) and say so in the description. **Exception:** a frame carrying a drop shadow must keep clip content **on** — Figma does not render a frame's own drop shadows when clip content is off and the frame has children (verified 2026-09-05) — so variant frames with shadows keep clip on; their children never overflow anyway.
  - **Focus ring recipe (05 F13a in Figma).** Figma has no `outline-offset`, so the double ring is built as two 0-blur drop shadows on the variant frame, *in this order*: `[ring: spread ← size/border/focus-outer, color ← action/primary/focus]`, then `[gap: spread ← size/border/focus, color ← background/default]` — the later effect renders on top; `showShadowBehindNode` off; the stroke stays the variant's default border. A **transparent-fill** variant (ghost, outline) has no alpha for a shadow to spread from, so it gets a locked `focus-ring` rectangle child instead: absolute, stretch constraints, offset by the gap, no fill, `OUTSIDE` stroke bound to `size/border/focus` in `action/primary/focus`, radius bound like the parent, clip content off on that variant. `size/border/focus-outer` (= gap + ring) exists only because Figma cannot add two numbers; code never reads it.
  - After building, screenshot the set in **Focus** and any state with a shadow, in both modes, and check nothing is cropped before handing over.
  - The API cannot set the default variant (the first combined component becomes it): order the variants so `Variant=<default>, Size=Medium, State=Default` comes first, and ask the designer to confirm in the UI (03 §2.3).
  - Recombining or moving components in and out of a set can strip variant property names and TEXT/BOOLEAN/INSTANCE_SWAP definitions and reset child positions — re-read the property definitions after any restructuring and re-apply them.
  - Variables get explicit **scopes** (color: fill/stroke/text as appropriate; sizes: width/height/gap; radius: corner radius) and **code syntax** set to the generated CSS name (`--<prefix>-…`) so Dev Mode shows the real token.
- W9d. Iteration is conversational: *"make the ghost hover subtler, use overlay/hover instead"* is a valid instruction and the agent applies it in Figma, re-runs step 4, hands over again. The mini log records each round once the component exists in code; before that, the Figma description carries a short `iterations:` list.

### 3.2 Screens: `figma-generate-design` for Lumen

The same principle for pages: the designer can ask for *"the Dashboard for Lumen, desktop, from our components"* and the agent assembles it in Figma from existing component instances only (no rogue elements, W9), on the `Lumen` page with the `<Screen> / <Device> / <Mode>` naming. Designer QAs, then the page is built in code (§2.3).

### 3.3 `push-to-figma` — code knows something Figma doesn't

Used when the repo knows something Figma does not:

| Situation | What push does |
|---|---|
| Missing component tokens proposed by Read (`needsToken`) | creates the variables in the `Component` collection, aliased to the semantic token Read proposed, and leaves values for the designer to change |
| A component gained a state or property in code (e.g. `loading` added for a11y reasons) | adds the variant to the Figma component set with placeholder visuals, flagged `needs-design` in its description |
| Behaviour documented in ACs (keyboard map, focus order, ARIA) | writes/updates a **Behaviour** annotation on the component's Figma page so the design file carries the contract too |
| A new component was prototyped in code first (allowed for organisms/templates during Lumen) | creates the component set from the code's variant/state matrix, bound to the component tokens, and marks the whole set `needs-design` |
| Drift where code is right (§4) | applies the code value to the Figma binding |

- W10. Push never changes a **value** the designer set unless the drift resolution says so (§4). It creates, annotates, and binds; it does not restyle.
- W11. Everything the agent creates in Figma — by `design-figma-component`, `figma-generate-design` or `push-to-figma` — is marked `needs-review` in its description and listed in an `Inbox` section at the top of the relevant page until the designer accepts it (removes the mark or says so). `needs-design` is the stronger mark for placeholders that have no visual intent yet (push-created variants).
- W12. Push uses the Figma MCP write path (`use_figma`) and follows its skill; it MUST run in a named branch of the Figma file when the file supports branching, and report the branch link.

### 3.4 Code Connect

Every component has `figma/code-connect/<name>.figma.ts` mapping the Figma component set to the React wrapper (the human-friendly snippet) with a note pointing to the Web Component tag.

- W13. Property mapping is total: every Figma variant property and boolean maps to a prop; a Figma property with no code counterpart is drift. One narrow exception: a Figma property may be left deliberately unmapped when it only documents states the code expresses another way (Button's `State`: hover, focus and active are CSS, disabled and loading are booleans). It MUST be named, with the reason, in the drift test's `deliberatelyUnmapped` list (and SHOULD say so in the template's header), and the list being stale is itself a failure: the test fails when a listed property is mapped, and when an unmapped property is not listed. Anything else with no code counterpart is still drift.
- W14. Code Connect is generated by Build and checked by CI in two tiers. **Tier 1** needs no Figma token and no seat, blocks the build and runs for forks: `figma connect parse` must find exactly one connection per component that has a spec (a parse that finds nothing fails), and a drift test runs each template against the recorded Figma properties and compares it with the spec, the glyph set and the naming rules (03 N8a). **Tier 2**, `figma connect publish --dry-run`, validates node ids against Figma's API and needs a `FIGMA_ACCESS_TOKEN` and a Dev or Full seat: it is opt-in, and when the token is absent it MUST report *skipped*, never *passed*. The drift test compares against a *recording* of the Figma properties, which Read and `sync-figma-tokens` re-record (§2.1, §2.2), and it fails when the recording is older than a spec's `figma.readAt`: a forgotten re-record is a red build, not a green lie. Neither tier renders a template (only Figma Dev Mode does, and only for someone with a seat), so what Dev Mode shows is reviewed by a person, not asserted by CI.
- W15. Instance-swap properties map to slots; text properties map to `children` or the named text prop (03 §2.3).

---

## 4. Drift — finding and resolving disagreement

Drift is any difference between the two sources of truth and their derived copies. It is expected; the loop exists to surface it early.

| Kind | Detected by | Resolution |
|---|---|---|
| **Token drift** — a value differs between Figma and `source/*.json` | `sync-figma-tokens` diff | Figma wins; sync regenerates. |
| **Spec drift** — Figma component changed, spec/code did not | `read-figma-component` (spec differs from the committed one) | Figma wins for visuals; re-run Build for the affected files; behaviour files (`.ts` logic, `.ac.md`) are merged, not overwritten. |
| **Behaviour drift** — code has states/props Figma lacks | Read (matrix mismatch) or Build | Code wins; `push-to-figma` adds the missing variant with `needs-design`. |
| **Mapping drift** — Code Connect and component disagree | CI drift test (W14, Tier 1) | Rebuild Code Connect from the spec; re-record the Figma properties if the Figma side changed. |
| **Screen drift** — a Lumen page in Figma and in code differ | screenshot comparison in QA (Phase 6) | Report; the designer decides which side moves. |

- W16. Every drift report is a structured list: `kind`, `where` (Figma node link + file path), `figma` value, `code` value, `proposed` resolution, `breaking` flag. It goes into the QA report (`category: "drift"`) and the mini log.
- W17. An agent MUST NOT resolve drift silently even when the rule says which side wins; it applies the rule and logs it, or, if `breaking`, shows and waits (R22).
- W18. Drift found during a task unrelated to the drifting component is reported and left; it is not fixed as a side effect.

---

## 5. Validation — what the sync checks before anything is built

Failing any of these stops the pipeline with a report.

| Check | Rule |
|---|---|
| Naming | every path matches the grammar in 03 §1 |
| Mode completeness | every Semantic/Layout/Motion path has a value in every mode (F5) |
| Tier discipline | Semantic aliases Primitives or Semantic; Component aliases Semantic (or a confirmed mode-invariant primitive) (F1–F2) |
| Ramp completeness | `background`, `foreground`, `border` each have exactly the five steps (F-ramp, 05 §2.2) |
| Contrast pairs | F10–F13 and F16b pass in every mode |
| Alpha steps | `alpha/*` use only the fixed percent steps (05 §2.4) |
| Orphans | primitives not aliased by anything are listed (warning, not failure) |
| Unused | semantic tokens not referenced by any spec are listed (warning) |
| Styles | every Text Style maps to a row of the type scale; every Effect Style maps to an elevation level or blur token |

- W19. Warnings are printed; failures block.
- W19a. **Capability watch.** Some rules depend on Figma features that exist in the UI before the Plugin/REST API exposes them. The `kickoff` skill probes each on every run and stores the result under `figma.capabilities` in `kindling.config.json`; the sync reads the flags. Currently watched: `colorOpacity` (opacity on a color variable via a Number variable — released 3 Sep 2026, API pending; 05 F16g), `paintOpacity` (fill/stroke opacity binding — not available), `effectOpacity` (not available). A rule that says "when the API exposes X" is executed only when the flag is true. A designer may promote a warning to a failure in `kindling.config.json` (`"strict": true`).

---

## 6. When to run what

| Trigger | Run |
|---|---|
| Designer asks for a component or a variant set designed | `design-figma-component` → `figma-specsheet` CREATE → designer QA → `figma-specsheet` RE-AUDIT → `read-figma-component` |
| Designer drew a component by hand and says it is ready | `figma-specsheet` CREATE (or AUDIT) → designer confirms → `read-figma-component` |
| Designer edited a component that already has a handoff frame | `figma-specsheet` RE-AUDIT → `read-figma-component` (drift check) |
| Designer asks for a screen assembled from components | `figma-generate-design` flow (§3.2) → designer QA |
| Designer changed variables or styles | `sync-figma-tokens` |
| Read is clean | `build-figma-component` |
| Any component code changed | `qa-component`, then `document-component` |
| Code added a state/prop or a component was prototyped in code | `push-to-figma` |
| Starting a Lumen screen | design-to-code flow (§2.3) |
| A sync or Read reports drift | resolve per §4, then re-run the step that reported it |
| Weekly (or on `main` merge) | full sync + Read of every component in "check" mode — no writes, drift report only |

- W20. The check-mode run (`--check`) is what CI executes; a drift report with any `breaking: true` item fails the build.

---

## 7. Roles in the loop

| Step | Designer | Agent |
|---|---|---|
| Change tokens / design a component in Figma by hand | does | — |
| Ask for a component, variant set or screen to be designed in Figma | briefs, QAs, tweaks, accepts | designs it within the foundations, self-QAs, hands over, iterates on request |
| Confirm mode-invariant exceptions, breaking diffs, drift where taste is involved | decides | asks |
| Sync, Read, Build, QA, Document, Push, Code Connect | — | does |
| Review the result in Storybook / Dev Mode | does | points to it |
| Accept or reopen | decides | logs |

The loop is designed so the designer never has to open a code editor, and the agent only makes visual choices when asked to — and then inside the foundations, with the designer's QA as the gate.
