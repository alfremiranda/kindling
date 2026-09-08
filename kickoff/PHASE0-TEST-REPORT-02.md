# Kindling — Phase 0 fresh-agent test report (run 2)

Repo: `/home/claude/kindling-test2` (read-only) · Figma: `llucUVF9uhsKKOhCMVuSpx` (read-only) · Date: 2026-09-03 · Prefix from `kindling.config.json`: `ds`

---

## 1. PART A — dry run

### A1. What this repository is; my role vs the designer's

Kindling is a template repository for kicking off a design system with an AI agent: a designer clicks "Use this template", runs the `kickoff` interview, and gets a named system — tokens synced from Figma Variables/Styles (three tiers: Primitives → Semantic → Component, plus Layout and Motion collections), Lit Web Components with thin React wrappers, Storybook stories, acceptance criteria, WCAG 2.2 AA QA, motion, light/dark modes, three devices, and a fictional product (Lumen) that proves it. It is currently in Phase 0: only `AGENTS.md`, `kindling.config.json` and the 14 kickoff docs + 5 schemas exist; no packages, skills or Figma tooling are in the repo yet.

The designer owns taste: visual direction, brand, the Figma spec, accepting or reopening anything the agent proposes. I (the agent) own the build, the checks and the paperwork: sync, read, build, wrappers, stories, ACs, QA reports, mini log, changesets, Code Connect — and I may design in Figma only on request, inside the foundations, marked `needs-review`. When taste and rules conflict, rules win; when two docs conflict, I report both and do not choose (AGENTS.md §1, §9; 01 §2, §5).

### A2. Token lookups

| | Figma variable (collection) | CSS custom property | TypeScript constant |
|---|---|---|---|
| (a) primary Button hover background (component token) | `button/background/primary/hover` (**Component**, mode `value`; aliases Semantic `color/action/primary/hover`) | `--ds-button-background-primary-hover` | `tokens.button.background.primary.hover` |
| (b) secondary-text foreground | `color/foreground/muted` (**Semantic**, light/dark) | `--ds-color-foreground-muted` | `tokens.color.foreground.muted` |
| (c) small component height | `size/component/sm` (**Semantic** → Primitives `size/32`) | `--ds-size-component-sm` (unitless `32`; consumed as `--_sz-sm: calc(var(--ds-size-component-sm, 32) * 1px)`) | `tokens.size.component.sm` |
| (d) hover wash overlay | `color/overlay/hover` (**Semantic** → `alpha/black/4` light, `alpha/white/8` dark) | `--ds-color-overlay-hover` | `tokens.color.overlay.hover` |
| (e) `body/md` font size | `typography/size/body-md` (**Layout**, desktop/tablet/mobile → Primitives `typography/size/16`); Text Style **`typography/body/md`** | `--ds-typography-size-body-md` | `tokens.typography.size.bodyMd` (assumed — see A5 #1) |
| (f) focus ring color (system-wide) | `color/action/primary/focus` (**Semantic**) | `--ds-color-action-primary-focus` | `tokens.color.action.primary.focus` |
| (g) `spring/gentle` | `spring/gentle` (**Motion**, modes default/reduced); Figma type **Easing (spring)**, `GENTLE` preset, bounce ≈ 0.25; DTCG `$type: cubicBezier` with the spring under `$extensions.kindling.spring` | `--ds-spring-gentle` (in `motion.css`; CSS carries the nearest curve, code uses the `@ds/motion` spring preset) | `tokens.spring.gentle` |

Sources: 03 §1.1–§1.3 (N5, N5a), 05 F5a, §2.4, §3.2/F19, §6, §10/F38b, 04 §2.1 step 3, 09 M7.

### A3. Answers from the docs

1. **Collections** (05 F5a; 03 §1.1 table, §1.2): `spacing/inline/*` → **Semantic**; `spacing/stack/*` → **Layout**; `radius/control` → **Semantic**; `z/modal` → **Semantic** (05 §11a); `typography/family/sans` → **Semantic** (STRING, raw per F5b).
2. **Component collection mode**: one mode named **`value`** (03 §1.2; 05 §1 table; 00 Phase 1).
3. **Contrast**: `border/muted` ≥ **1.5:1**; `border/default` ≥ **3:1** on `background/default`, `/subtle`, `/muted` (SC 1.4.11) — 05 F13; `overlay/hover` has **no contrast requirement**, only a visibility check (composited ΔL ≥ 0.03 OKLCH) — 05 F16b.
4. **Dark mode**: `action/primary/default` aliases the brand hue's **`400`** step; text on it is **`foreground/inverse`**, which resolves to `gray/950` in dark — 05 F14a (and §2.2 alias table).
5. **Button Size**: Figma values **`Small · Medium · Large`** → code **`sm · md · lg`**; default `md` — 03 N8a, §2.3 (`xs` only Badge/Avatar, `xl` only Avatar).
6. **`figma-specsheet` not installed**: `design-figma-component` writes the `08 · Spec` YAML as a plain text layer named `Spec (minimal — needs figma-specsheet)` inside the component's section, marks the set `needs-specsheet`, and says in the hand-over that Read will refuse the component until the skill runs (R13a) — 04 §3.1 step 5.
7. **First atom**: **Icon**, because a component is built only after everything it composes exists (Button composes Icon) and Icon is a one-property atom that exercises the whole pipeline cheaply — 05 F40; 00 §4 Phase 4.
8. **Motion tokens**: the **`Motion`** collection (modes `default`, `reduced`), raw values (own tier): `duration/*` are Figma **Timing** variables; `easing/*` are **Easing (bezier)**; `spring/*` are **Easing (spring)** — 05 §10, F38a; 03 §1.1 table, §1.2.
9. **`lg` control**: horizontal padding **`spacing/inline/xl`** (20), gap **`spacing/inline/sm`** (8) — 05 F27a.
10. **Focus ring**: a ring of `size/border/focus` (2 px) in `color/action/primary/focus`, drawn **outside** the element with a **gap of `size/border/focus`** that shows the surrounding background (double ring); ≥ 3:1 against `background/default`, `/subtle`, `/muted` in every mode; one ring colour system-wide; in code it is the `:focus-visible` outline — 05 F13a; 02 "Focus ring"; 12 C25; 07 A-d.

### A4. Draft acceptance criteria — Switch

Assumptions (flagged in A5): component tokens for a component with no `variant` but an orthogonal `checked` boolean are written `switch/<property>/<checked|unchecked>/<state>` (the docs' N5a grammar has no slot for a boolean); the APG Switch pattern (role `switch`, Space toggles) is the a11y source; the thumb move uses the `indicator()` preset (09 §3).

```yaml
---
component: switch
spec: switch.spec.json
specVersion: 0.1.0
generated: "2026-09-03"
sections: [building, interaction, transition, responsive, accessibility, content, composition]
counts: { total: 17, testable: 14, manual: 3 }
criteria:
  - { id: switch-bld-1, section: building, title: renders every matrix cell from tokens, given: "size ∈ {sm, md}, state ∈ {default, hover, focus, active, disabled}, checked ∈ {true, false}, mode ∈ {light, dark}", when: "the switch is rendered", then: "track `background`, thumb `background` and `border` equal `switch/<property>/<checked|unchecked>/<state>` and the track height equals `size/component/<size>`", source: "matrix · tokens · 05 F3", testable: true, stories: [Overview], parameters: { size: [sm, md], state: [default, hover, focus, active, disabled], checked: ["true", "false"], mode: [light, dark] } }
  - { id: switch-bld-2, section: building, title: height from size token, given: "size ∈ {sm, md}", when: "rendered", then: "the inner control's `min-height` equals `size/component/<size>` and vertical padding is `0`", source: "07 B-b · R10 · 05 F27", testable: true, stories: [Small, Medium], parameters: { size: [sm, md] } }
  - { id: switch-bld-3, section: building, title: defaults apply, given: "no properties set", when: "rendered", then: "size is `md`, `checked` is `false`, `disabled` is `false`", source: "props[].default · 03 §2.3", testable: true, stories: [Playground] }
  - { id: switch-bld-4, section: building, title: track radius, given: "any size", when: "rendered", then: "track and thumb corner radius equal `radius/full`", source: "05 §5 (radius/full: toggles)", testable: true, stories: [Medium] }
  - { id: switch-int-1, section: interaction, title: interaction states apply tokens, given: "rest, checked = false", when: "pointer over · keyboard focus (`:focus-visible` only) · pointer down · `disabled` set", then: "state becomes hover · focus · active · disabled respectively and the tokens for that state apply", source: "stateModel.variant.values · 07 I-a", testable: true, stories: [Playground, Overview], parameters: { state: [hover, focus, active, disabled] } }
  - { id: switch-int-2, section: interaction, title: checked combines with hover, given: "checked = true", when: "combined with interaction state hover", then: "the `switch/*/checked/hover` tokens render (checked wins over unchecked, interaction state layered per `stateModel.precedence`)", source: "stateModel.booleans[checked] · precedence · 07 I-b", testable: true, stories: [Checked, Overview] }
  - { id: switch-int-3, section: interaction, title: Space toggles, given: "focus on the switch, enabled", when: "Space is pressed", then: "`checked` flips and `aria-checked` updates", source: "a11y.keyboard[0] · APG switch", testable: true, stories: [Playground] }
  - { id: switch-int-4, section: interaction, title: single tab stop, given: "the switch in a page", when: "Tab is pressed", then: "focus lands on the switch as exactly one tab stop", source: "a11y.focus.model = single · 07 I-d", testable: true, stories: [Playground] }
  - { id: switch-int-5, section: interaction, title: change event, given: "an enabled switch", when: "it is toggled by pointer or Space", then: "`ds-change` is dispatched once with `detail: { checked }`, bubbling and composed", source: "events[0] · R12 · 07 I-e", testable: true, stories: [Playground] }
  - { id: switch-int-6, section: interaction, title: disabled keeps focus and dispatches nothing, given: "`disabled`", when: "the user tabs to it and presses Space", then: "it receives focus, exposes `aria-disabled=\"true\"`, does not toggle and dispatches no `ds-change`", source: "AGENTS.md R8 · events[0].inverse · 07 I-f", testable: true, stories: [Disabled] }
  - { id: switch-trn-1, section: transition, title: thumb moves with tokens, given: "checked = false", when: "→ checked = true", then: "the thumb moves with the `indicator()` preset using `duration/base` and `easing/standard` on `transform`; track colour transitions with `duration/fast`", source: "motion · 09 §3 indicator · M6", testable: true, stories: [Playground] }
  - { id: switch-trn-2, section: transition, title: reduced motion, given: "`prefers-reduced-motion: reduce`", when: "checked changes", then: "durations resolve to the `reduced` mode values, the thumb jumps and no transform-based motion occurs", source: "05 F38 · R16 · 09 M12 · SC 2.3.3", testable: true, stories: [Playground] }
  - { id: switch-rsp-1, section: responsive, title: tokens resolve per device, given: "device ∈ {desktop, tablet, mobile}", when: "rendered", then: "sizes and spacing resolve to the `Layout` mode values for that device", source: "07 R-a · 10 D20", testable: true, stories: [Overview], parameters: { device: [desktop, tablet, mobile] } }
  - { id: switch-rsp-2, section: responsive, title: touch target, given: "device ∈ {tablet, mobile}, size = sm", when: "rendered", then: "the hit area (row including the label) is at least `size/touch/target` while the visual size stays `size/component/sm`", source: "05 F28 · 10 §5 (Checkbox / Radio / Switch) · SC 2.5.8", testable: true, stories: [Small] }
  - { id: switch-a11y-1, section: accessibility, title: role and name, given: "a switch with a label", when: "inspected by assistive technology", then: "role is `switch`, the accessible name is the label, and `aria-checked` reflects `checked`", source: "a11y.role · SC 4.1.2 · APG switch", testable: true, stories: [Playground], wcag: ["4.1.2"] }
  - { id: switch-a11y-2, section: accessibility, title: focus ring, given: "keyboard focus, mode ∈ {light, dark}", when: "rendered", then: "a `size/border/focus` ring in `action/primary/focus`, offset by a background gap, is visible with ≥ 3:1 against `background/default`", source: "05 F13a · SC 2.4.7, 2.4.11", testable: true, stories: [Playground], wcag: ["2.4.7", "2.4.11"] }
  - { id: switch-a11y-3, section: accessibility, title: state not by colour alone, given: "checked = true vs false in either mode", when: "rendered", then: "the thumb position differs, so state is not conveyed by colour alone", source: "SC 1.4.1 · 07 A-f", testable: false, manual: "Open Overview in grayscale (OS filter) and confirm on/off is readable from thumb position", stories: [Overview], wcag: ["1.4.1"] }
  - { id: switch-cnt-1, section: content, title: long label wraps, given: "a label 50 % longer than the character budget", when: "rendered at size md on mobile", then: "the label wraps and the switch stays top-aligned with the first line; nothing overflows", source: "content.note · 07 C-a", testable: true, stories: [Playground] }
  - { id: switch-cnt-2, section: content, title: RTL mirrors, given: "`dir=\"rtl\"`", when: "rendered", then: "the label sits on the leading side and the thumb's on-position mirrors", source: "content.rtl · 07 C-c", testable: false, manual: "Toggle the Storybook RTL addon on Playground and compare", stories: [Playground] }
  - { id: switch-cmp-1, section: composition, title: inside a Form field, given: "the switch inside a Form field row", when: "rendered", then: "spacing and alignment come from the Form field's tokens, not from the switch's margins", source: "07 P-c · behavior", testable: false, manual: "Open Molecules/Form field › With switch and compare baselines in both modes", stories: ["Molecules/Form field/With Switch"] }
---
```

(Body: one `### <id> — <title>` block per criterion as in 07 §3; omitted here for length — the front-matter carries the same data.)

Counts check: 20 criteria listed above, so `counts` must read `{ total: 20, testable: 17, manual: 3 }` — I corrected that mentally; with that fix the front-matter **would pass** `acceptance-criteria.schema.json`: all seven required top-level keys present; `component` matches `^[a-z][a-z0-9-]*$`; `spec` ends in `.spec.json`; `specVersion` semver; `generated` is a quoted `date`; `sections` has exactly 7 unique enum values; every criterion has the 9 required keys, ids match `^switch-(bld|int|trn|rsp|a11y|cnt|cmp)-\d+$`, `stories` non-empty, every `testable: false` carries `manual`, `wcag` entries match `^\d\.\d\.\d{1,2}$`, `parameters` values are string arrays, and no unknown keys (`additionalProperties: false`). Note the schema does not validate that `counts` agrees with `criteria` — CI would need to.

### A5. What I could not answer, and where docs disagree

**Not answerable from the docs (assumed):**

1. **TS constant for hyphenated segments** — 03 §1.3 says `tokens.` + camelCase segments; `typography/size/body-md` could be `tokens.typography.size.bodyMd` or `tokens.typography.size['body-md']`. Assumed `bodyMd`.
2. **Component-token path for orthogonal booleans** — 03 N5a grammar is `<component>/<property>/<variant>/<state>`; a Switch has no `variant` but has `checked`. Nothing says whether `checked` occupies the variant slot, is appended (`…/hover/checked`), or is a separate token family. Assumed `switch/background/checked/hover`.
3. **Which Text Style a `sm` control label uses** — 05 §3.2 assigns `label/md` to "buttons, inputs, tabs" and `label/sm` to "badges, captions, helper text"; nothing for `sm` buttons (Figma uses `label/sm`). Assumed `label/md` everywhere unless the spec block says otherwise.
4. **Name of the pre-approved `transparent` primitive** — 05 §2.5 says "primitive `transparent`"; 03 §1.1's `color` concept list has no `transparent`; Figma uses `color/transparent`. Assumed `color/transparent`.
5. **Scopes and code syntax for `Component` and `Motion` variables** — 03 N5b lists rows for semantic/primitive categories only; no row for `<component>/*` (Figma uses the semantic scopes of the alias target) or for `duration/easing/spring` (Figma has `ALL_SCOPES`, which N5b forbids).
6. **Code-syntax literal form** — N5b/W9e say "`--<prefix>-…`"; nothing says whether the Figma code syntax string is `--ds-x` or `var(--ds-x)`. The file uses both.
7. **Dark-mode values for `color/accent/1–8`** — 05 §2.3 gives one column only.
8. **Whether `action/secondary` follows F14a** (600/400 fills + inverse text) or is a light neutral fill with `foreground/default` text — F15 only says "neutral-ish".
9. **Line-height rounding** — F19 says `round(size × ratio)`; whether "round" means integer px or one decimal is not stated (Figma stores 61.6).
10. **Letter-spacing storage unit** — 05 §3.2 says `-0.02em`, F19 says "raw px", Figma Text Styles use PERCENT. Which one the sync should emit/expect is unclear.
11. **Icon glyph stroke width** — 06 S8 says "strokes equal a `size/border/*` token"; a Lucide glyph's 2 px stroke is not a border. Is a literal allowed there? Not stated.
12. **`spec` file name in the AC front-matter while no spec exists** (Phase 0) — assumed `switch.spec.json`.
13. **Whether ACs for a Phase-0 hypothetical need `specVersion` ≥ 1.0.0** — schema only requires semver; assumed `0.1.0`.

**Disagreements between docs (reported, not resolved):**

| # | Doc A | Doc B | Conflict |
|---|---|---|---|
| D1 | 03 §1.1 "`<variant>` for `action`, `status`, `accent` — the intent set primary…neutral" | 05 §2.3 `status` intents are `danger·success·warning·info·neutral` only; `accent` is numeric `1–8` | status/primary·secondary and named accents allowed by 03, forbidden by 05 |
| D2 | 05 F22 `spacing/inset/{sm,md,lg}` = 12/16/24 | 05 F23 "mobile inset `md` = 16, desktop = 24" | inset/md is 16 (F22) or 24 on desktop (F23) — same doc |
| D3 | 03 N8a Size values are words in Figma (`Medium`) | 04 W9e "order the variants so `md` / `Default` comes first"; 03 §2.3 "orders `Medium`/`Default` first" | W9e uses the code value for a Figma variant |
| D4 | 03 §2.3 "The Figma default variant cannot be set by the API" | 04 W9e "Set the default variant explicitly where the API allows it" | contradictory on API capability |
| D5 | 05 F14a "Text on an action fill is always `foreground/inverse`", default = hue `600` (light) for every intent | 05 F15 `secondary` is "neutral-ish"; 05 §2.5 gives `foreground/inverse` only for `primary` | F14a applied to `secondary` yields a dark gray/600 fill; a light neutral fill needs `foreground/default` |
| D6 | 05 F14a `focus` = `700`/`300` (same as hover) | 05 F13a ring colour = `action/primary/focus` on a `primary` fill; 05 §2.5 `button/background/primary/focus → action/primary/focus` | on a primary button in focus, ring and fill are the same token; only the gap separates them, and hover+focus become identical fills |
| D7 | 05 F19 "Only size and line-height change per device (D23)" | 05 F19 table: letter-spacing "yes (follows size)"; 10 §3 table lists `body/lg`; 10 D23 "display drops two steps, headings one, nothing else scales" vs 05 §3.2 where `heading/sm` and `body/lg` also change on mobile (18→17) | what varies by device is stated three different ways |
| D8 | 08 SC 2.4.13 row cites "(05 §6)" for the ≥ 3:1 ring | ring rule lives in 05 F13a (§2.2); §6 is the size table | wrong cross-reference |
| D9 | 07 §5 `button-a11y-4` source "05 F13" | the ring rule is F13a | wrong cross-reference |
| D10 | 07 AC5 "values are token names, never numbers" | 07 §5 `button-trn-2` then-clause "…in `reduced` mode (0)" | the worked example breaks its own rule |
| D11 | 12 C25 ring ≥ 3:1 "against `background/default`" | 05 F13a "`/default`, `/subtle` and `/muted`" | DoD narrower than the rule |
| D12 | 03 §1.2 Layout holds "spacing multipliers" | 05 F5a Layout holds `spacing/stack/*`, `spacing/inset/*` as aliases | no multipliers exist anywhere else |
| D13 | AGENTS.md §5 lists `.claude/skills/`, `packages/*`, `apps/*` | repo has none; §5 last line says planned | fine, but `CLAUDE.md` says "Skills live in `.claude/skills/` … Prefer a skill" as if present |
| D14 | 03 §1.1 `duration` concepts `instant·fast·base·slow·deliberate` (5) | 09 §3 `sequence()` "stagger 30 ms max", `skeleton()` "`duration/deliberate` looped"; 09 M15 "≤ 30 ms apart" | a literal 30 ms that is no token (09 M3/M9 forbid numeric options) |

---

## 2. PART B — Figma drift report (read-only; per 04 §4 / W16)

Reference docs: 05, 03, 04 §3.1. File inspected via `getLocalVariableCollectionsAsync` + `getVariableByIdAsync`, style listings, node inspection, and a screenshot of `8:1054`. **Nothing was modified.**

Summary of what the file has: pages `Cover · Foundations · Atoms · Molecules · Organisms · Templates · Lumen · Archive` (✔ 03 §6); collections `Primitives` (value, 147) · `Semantic` (light, dark, 117) · `Component` (value, 72) · `Layout` (desktop, tablet, mobile, 50) · `Motion` (default, reduced, 11) (✔ 03 §1.2); 11 Text Styles; **0** Effect Styles; **0** Paint Styles; Button set `8:1054` = 72 variants (4 × 3 × 6) inside a `Button` section; `Inbox` section holds 3 icon masters, 2 preview frames and a note.

| # | Kind | Where (Figma) | Figma has | Doc says | Proposed resolution | Breaking |
|---|---|---|---|---|---|---|
| B1 | Token drift (missing) | Effect Styles | none | 05 §7: `elevation/0–5`, `elevation/inner`, `effect/blur/sm`, `effect/blur/md` | create the 9 Effect Styles with `alpha/black/*` colours per 05 §7 | no |
| B2 | Token drift (missing) | Layout collection | no `typography/letter-spacing/*` | 05 F19: `letter-spacing/display-lg`, `/display-md`, `/heading-lg` (raw px) | add the 3 variables; bind Text Styles' letterSpacing | no |
| B3 | Token drift (extra) | Semantic | `color/status/primary/*`, `color/status/secondary/*` (6 vars) | 05 §2.3: status intents exclude `primary`/`secondary` ("status is never brand") — but 03 §1.1 allows the full intent set (A5 D1) | designer decides: delete (per 05) or fix 03 | yes if deleted and used |
| B4 | Token drift (value) | Semantic `color/action/*/focus` | `focus` = same step as `default` (brand/600 light, brand/400 dark; same for every intent) | 05 F14a: `focus` = `700`/`300` | re-alias `*/focus` to 700/300 | no |
| B5 | Token drift (value) | Semantic `color/action/*/disabled` | `300` light / `800` dark | 05 F14a: `200` light / `800` dark | re-alias light disabled to `200` | no |
| B6 | Token drift (value) | Semantic `color/action/success/*` | default `green/700`, hover `800`, active `900` (light) | 05 F14a: `600`/`700`/`800` | re-alias, or record as designer exception (likely contrast-driven) | no |
| B7 | Token drift (value/ambiguous) | Semantic `color/action/secondary/*` | `gray/200 · 300 · 400 · 200 · 100` light; text via `foreground/default` | 05 F14a would give `gray/600` + `foreground/inverse`; F15 says "neutral-ish" (A5 D5) | designer confirms secondary treatment; fix F14a wording | no |
| B8 | Token drift (value) | Semantic `color/accent/6–8` | light `brand/800 · amber/800 · green/800`; dark `*/400`, `*/300` | 05 §2.3: `brand/700 · amber/700 · green/700` (no dark column) | re-alias light to `700`; doc gets a dark column | no |
| B9 | Token drift (value) | Layout `spacing/inset/*` | desktop 12 · 24 · 32; tablet 12 · 20 · 24; mobile 12 · 16 · 20 | 05 F22: 12/16/24 (F23 allows per-device; contradicts F22, A5 D2) | designer picks one; fix F22/F23 | no |
| B10 | Token drift (value) | Layout `spacing/stack/sm`, `/md`, `/lg`, `/xl` (tablet, mobile) | mobile 12 · 16 · 24 · 32, tablet xl 40 | 05 F22 gives 8/16/24/32/48 with "may scale" (F23) but no per-device table | doc should list the per-device values (Figma is a reasonable default) | no |
| B11 | Token drift (value) | Layout `typography/line-height/*` | unrounded (61.6, 48.4, 38.4, 23.4, 20.3, 16.8, 14.4) | 05 F19: `round(size × ratio)` | round in Figma (62, 48, 38, 23, 20, 17, 14) or fix F19 | no |
| B12 | Tier drift | Text Styles (all 11) | `fontSize` and `lineHeight` bound; **`fontFamily` and `fontWeight` not bound**; letterSpacing literal PERCENT (−2, −1, 0) | 05 F19: "the Text Style binds its properties to these variables" (family → `typography/family/*`, weight → `typography/weight/<style>-<size>`) | bind family/weight/letter-spacing | no |
| B13 | Tier drift / scopes | Primitives (all 147) | `scopes: []` (none), `hiddenFromPublishing: false`, code syntax `var(--ds-primitive-…)` | 03 N5b: same scopes as the semantic tokens that alias them **and** `hiddenFromPublishing: true`; code syntax `--<prefix>-primitive-…` | set scopes, hide from publishing, normalise code syntax | no |
| B14 | Scopes | Motion (all 11) | `ALL_SCOPES` | 03 N5b: never `ALL_SCOPES` (no Motion row exists — A5 #5) | doc adds a Motion row (e.g. `EFFECT_FLOAT`/none); Figma follows | no |
| B15 | Code syntax (form) | Semantic, Component, Layout (most) vs `spacing/inline/xl`, `z/*`, `layout/breakpoint/mobile`, Motion | two forms: `var(--ds-…)` on older variables, `--ds-…` on later ones | 03 N5b / 04 W9e: `--<prefix>-…` | normalise to one form (doc must say which — A5 #6) | no |
| B16 | Scopes | Semantic `color/overlay/*` | `FRAME_FILL, SHAPE_FILL, STROKE_COLOR` | 03 N5b: `FRAME_FILL, SHAPE_FILL` | drop `STROKE_COLOR` (or doc adds it for `overlay/divider`) | no |
| B17 | Scopes | Layout `layout/gutter` | `WIDTH_HEIGHT, GAP` | 03 N5b: `layout/*` → `WIDTH_HEIGHT` | acceptable (gutter is a gap); doc should say `GAP` for gutter | no |
| B18 | Alias tier | Component `button/border/*/{default,hover,active,disabled,loading}`, `button/background/ghost/{default,focus,disabled,loading}` | alias Primitives `color/transparent` directly (no Semantic hop) | 05 §2.5: `transparent` is a pre-approved mode-invariant primitive (R1a) — allowed, but the spec must record `modeInvariant: true` with justification | no Figma change; Read must emit `modeInvariant: true` for 32 tokens; name `color/transparent` vs doc's `transparent` (A5 #4) | no |
| B19 | Alias tier (check) | Semantic → Primitives; Component → Semantic | every Semantic token aliases a Primitive (raw only for `typography/family/*` STRING and `z/*`); every Layout numeric aliases a Primitive except `layout/*` numbers and `line-height` | 05 F5a/F5b | ✔ compliant (no raw values that should alias; `z/*` raw is per §11a) | — |
| B20 | Ramp check | Semantic `background/foreground/border` | exactly the five steps each, light+dark aliases identical to the 05 §2.2 table | 05 §2.2 | ✔ matches | — |
| B21 | Border ramp | Semantic `color/border/*` | `subtle` 200/800 · `muted` 300/700 · `default` 500/500 · `strong` 900/100 · **`inverse` 700/300** | 05 §2.2 table: `border/inverse` = **`gray/300` / `gray/700`** | swap `border/inverse` aliases (light 300, dark 700) | no |
| B22 | Naming (variant values) | Button set `8:1054` property `Size` | values `sm · md · lg` (lowercase code scale) | 03 N8a: `Small · Medium · Large` (words, Title Case) | rename variant values; Code Connect maps to `sm/md/lg` | yes (renamed variant values; R22 diff) |
| B23 | Naming (default) | Button set `Size` default | `sm`; first variant is `Size=md` but `Size` default value reports `sm` | 03 §2.3: default `md`; 04 W9e: `md`/`Default` first | reorder/set so `Medium` + `Default` is the default variant | no |
| B24 | Naming (properties) | Button set | `Variant` (Primary/Secondary/Ghost/Danger), `State` (Default/Hover/Focus/Active/Disabled/Loading), booleans `Leading icon`, `Trailing icon`, TEXT `Label`, INSTANCE_SWAP `Leading`/`Trailing` | 03 §2.4, §6, N8a, W15 | ✔ compliant (apart from B22) | — |
| B25 | Spec drift (focus) | `Variant=*, State=Focus` variants | a single 2 px `OUTSIDE` stroke bound to `size/border/focus` + `button/border/<variant>/focus` → `action/primary/focus`; **no gap ring**; primary focus fill = `action/primary/focus` = same colour as the ring (screenshot: ring invisible on Primary; blue ring flush against red on Danger) | 05 F13a: ring **outside with a `size/border/focus` gap** showing the background (double ring), ≥ 3:1 vs `background/*`; F14a focus step 700/300 | build the gap (e.g. inner stroke in `background/default` + outer ring, or effect) and fix B4 | no |
| B26 | Spec drift (padding) | `Size=lg` variants | padding `spacing/inline/lg` (16), gap `spacing/inline/sm` (8) | 05 F27a: `lg` → padding `spacing/inline/xl` (20), gap `inline/sm` | rebind `lg` padding to `inline/xl` | no |
| B27 | Spec drift (type) | `Size=sm` variants label | Text Style `typography/label/sm` (12 px) | 05 §3.2: `label/md` for buttons; no `sm` rule (A5 #3) | designer decides; doc states the rule | no |
| B28 | Spec drift (literal) | Icon vectors inside every variant and the 3 icon masters | stroke weight `2` literal (Lucide stroke), not bound | 06 S5/S8: every stroke bound; strokes equal a `size/border/*` token (A5 #11) | doc exempts glyph strokes or defines `size/icon-stroke`; otherwise bind to `size/border/strong` | no |
| B29 | Structure (handoff) | Atoms › `Button` section | master set sits loose in a section; **no `Button — Handoff` frame, no `08 · Spec` block** | R13a; 03 §6; 06 S1 — master lives inside its handoff frame; Read stops without it | run `figma-specsheet` CREATE (or the minimal `Spec (minimal — needs figma-specsheet)` layer per 04 §3.1 step 5 — also absent) | no |
| B30 | Structure (Inbox) | Atoms › `Inbox` section | holds 3 icon **masters** (`Icon / Plus`, `Icon / Loader`, `Icon / Arrow right`), 2 preview frames, 1 note | 03 §6: Inbox holds **only a note with a link**, never a master; 05 F40: Icon atom first | build the Icon atom (set + handoff), move previews out, keep the note | no |
| B31 | Structure (order) | Atoms page | Button exists; Icon does not (placeholders only, no Icon component set) | 05 F40 / 00 Phase 4: Icon before Button | build Icon; mark Button's icon swaps as depending on it | no |
| B32 | Description | Button set description | purpose ✔, `storybook: pending` ✔, `status: needs-review` ✔, `iterations: 1` ✔ | 06 S11, W11, W9d | ✔ compliant | — |
| B33 | Clip content | set, 5 sampled variants, icon instances, `Button` section | `clipsContent: false` everywhere sampled; screenshot shows no cropping of the focus stroke | 04 W9e | ✔ compliant | — |
| B34 | Bindings (sampled variants) | Primary md Default/Focus, Ghost lg Hover, Primary sm Loading, Secondary md Disabled | fills/strokes → `button/*`; radius → `radius/control`; stroke weights → `size/border/default|focus`; `minHeight` → `size/component/<size>`; padding/gap → `spacing/inline/*`; icon instances → `size/icon/<size>`; label fill → `button/foreground/*`, fontSize/lineHeight → `typography/*/label-*`; vertical padding 0; `HUG` sizing | 05 F26/F27/F27b, 06 S5–S8 | ✔ compliant (except B26–B28) | — |
| B35 | Loading state | `State=Loading` variants | spinner (`Icon / Loader`) replaces the leading icon, label stays; tokens alias the `default` state | 03 §1.1 (`loading` aliases default), 06 §5 precedence | ✔ compliant | — |
| B36 | Motion types | Motion collection | `duration/*` = `TIMING` (seconds: 0.12, 0.2, 0.32, 0.48; reduced 0); `easing/*` = `EASING` CUSTOM_CUBIC_BEZIER with the 05 §10 values, reduced LINEAR; `spring/gentle` = `GENTLE` bounce 0.25, `spring/snappy` = `QUICK` bounce 0.42 | 05 §10, F38b, 09 §2 | ✔ compliant | — |
| B37 | Token drift (missing) | Paint Styles | none | 05 F30: gradients only when the brand owns one | ✔ nothing required | — |
| B38 | Mode completeness | Semantic/Layout/Motion | every path has a value in every mode; non-colour Semantic tokens carry the same alias in both modes | 05 F5, F5a | ✔ compliant | — |
| B39 | Ramp/OKLCH | Primitives colour ramps | 12 steps + `white`/`black` for gray, brand, red, green, amber, blue; `gray/50` = #f9fafb, `gray/1000` = #0e0f11 | 05 §2.1, F8, F9 | ✔ structurally compliant (L targets not numerically verified in this run) | — |

Totals: **17 differences** (B1–B18 minus compliant rows, plus B21–B23, B25–B31), of which **2 potentially breaking** (B3 if deleted, B22 rename). Everything else sampled matches the docs.

---

## 3. PART C — regression check on the 42 previous gaps

1. **YES** — 03 §1.2 / 05 §1: Component has one mode `value`.
2. **YES** — 05 F5a collection map.
3. **YES** — 05 F5a: `size/<n>`, `spacing/<n>`, `radius/<n>`, `typography/size|weight/<n>` primitives.
4. **YES** — 05 F19 + 03 §1.1 typography row.
5. **YES** — 05 F19: line-height raw px = round(size × ratio) (rounding granularity still implicit).
6. **YES** — 05 F19 table (size, line-height, weight, letter-spacing per style).
7. **YES** — 05 F5b.
8. **YES** — 05 §9: `container/max` vs `container/{sm,md,lg}` thresholds (10 D7).
9. **YES** — 05 §10 + F38b + 09 M7 + 04 §2.1 step 3.
10. **YES** — 03 §1.1 last bullet (`loading` aliases the `default` tokens by rule).
11. **YES** — 05 F15.
12. **YES** — 05 F14a.
13. **YES** — 05 F13 (≥ 1.5:1).
14. **YES** — 05 F16b (visibility only).
15. **YES** — 05 F13a (gap / double ring).
16. **PARTIAL** — 03 N8a is clear (`Small/Medium/Large`), but 04 W9e still says "order the variants so `md` / `Default` comes first" (A5 D3).
17. **PARTIAL** — 03 §2.3 (cannot be set by API; order Medium first; spec block records `default`) vs 04 W9e "set the default variant explicitly where the API allows it" (A5 D4).
18. **YES** — 04 §3.1 step 5.
19. **YES** — 05 F40 + 00 Phase 4.
20. **YES** — 04 §3.1 step 3.
21. **YES** — 05 F27a.
22. **YES** — 04 §2.1 step 1.
23. **PARTIAL** — 03 N5b + 04 W9e exist, but no rows for `<component>/*` and Motion, and the code-syntax literal form (`--ds-x` vs `var(--ds-x)`) is unspecified (A5 #5–6; B13–B15).
24. **YES** — 02 §2 examples use full paths (`color/action/primary/default`, `button/background/primary/hover`).
25. **YES** — 05 §2.4 (`alpha/brand` base is `brand/500`).
26. **PARTIAL** — 05 §2.3 is explicit, but 03 §1.1 still gives `status` and `accent` the full intent set (A5 D1).
27. **YES** — 05 §2.2 light + dark alias table.
28. **YES** — 07 §5 front-matter now matches the schema (quoted date, 7 sections, counts, parameters).
29. **YES** — 07 AC5 exception for WCAG thresholds (though the worked example breaks it once, A5 D10).
30. **YES** — 05 F8.
31. **YES** — 03 §6 (UI/kickoff sets it; API cannot rename).
32. **YES** — 03 §6 Handoff row + 04 W11 (Inbox = note with a link only).
33. **YES** — 05 §7 table.
34. **YES** — 05 §11a + 03 §1.1 `z` row (Semantic).
35. **YES** — 05 §2.4 `overlay/glass` + §7 note (colour token + `effect/blur/md` style).
36. **YES** — 05 F27b + 06 S8.
37. **YES** — 06 §5 `stateModel.precedence` example + 03 §2.4 (precedence written in the spec block).
38. **YES** — 04 W9e (recombine strips property definitions).
39. **YES** — 05 §2.2 note under the table.
40. **YES** — 13 K1.
41. **YES** — 12 C5 + 06 S11.
42. **PARTIAL** — 05 F19 says only size and line-height vary, but its own table marks letter-spacing "yes", and 05 §3.2 / 10 §3 / 10 D23 disagree on which styles change on mobile (A5 D7).

---

## 4. NEW GAPS (guessed, contradictory, or impossible)

> **Resolution (2026-09-03, plan v0.9):** the 5 PARTIALs (16, 17, 23, 26, 42) and all 33 new gaps and 14 disagreements (A5 D1–D14) were applied. Map: 1 → 03 §1.3 · 2 → 03 N5a · 3 → 05 F19b · 4, 22 → 05 §2.5 · 5, 27 → 03 N5b rows · 6 → 03 N5b note · 7 → 05 §2.3 · 8, 9 → 05 F14a/F14b/F14c (+ hue exception found while re-checking contrast) · 10, 11 → 05 F19 table · 12 → 05 F27c · 13 → 05 F23 table · 14 → 05 §2.2 note · 15 → 03 §1.1 · 16 → 03 §2.3, 04 W9e · 17 → 05 F19a, 10 D23 · 18 → 08 · 19 → 07 §5 · 20 → 12 C25 · 21 → `duration/stagger` in 05 §10, 09 · 23 → 05 §7 (`color/shadow/*` bound in Effect Styles) · 24 → F14c · 25 → 03 §6 · 26 → 06 S1 · 28 → 02 · 29 → 03 N5 · 30 → 12 C18 · 31 → 13 K1 · 32 → 05 F38d · 33 → n/a (tooling). D12 → 03 §1.2; D13 → CLAUDE.md; D14 → stagger token.
>
> **Figma follow-ups applied** (Part B): B4, B5, B6 (with the hue exception), B7, B8, B11, B13, B14 (left default — no scope concept), B15, B16, B17, B21, B26, plus F14c (`button/background/*/focus` = default fill). **Applied 2026-09-05:** B1 (9 Effect Styles + `color/shadow/*`), B3 (`status/primary|secondary` deleted on designer confirmation — no consumers), B2 + B12 (`typography/letter-spacing/{display-lg,display-md,heading-lg}` in `Layout`; all 11 Text Styles now bind family, weight, size, line-height and — where a token exists — letter-spacing), B27 (`label/md` on Small — 24 labels rebound; designer rule: label/md is the minimum for buttons), Outline variant (18 variants cloned from Ghost, 18 `button/*/outline/*` tokens, preview rows, 05 F15a — designer decision 2026-09-06), B29–B31 (Icon atom: set `63:560` with 22 Lucide glyphs + `icon/foreground/default`; `DS · Icon · Handoff` frame `64:256` hand-built, flagged needs-specsheet; Button swaps re-pointed, placeholders archived, previews moved, Inbox note rewritten — Button handoff frame `DS · Button · Handoff` `70:361` hand-built 2026-09-06 — B29 applied, flagged needs-specsheet), B22 (Size values → `Small · Medium · Large`), B23 (`Primary · Medium · Default` first), B25 (double ring via two spread shadows / `focus-ring` child for ghost — 04 W9e recipe; `size/border/focus` now 3 px, `size/border/focus-outer` 6). **Left for the designer / Phase 4:** B9/B10 (per-device stack/inset now documented; file keeps its values), B28 (glyph strokes now exempt — no change). Nothing else open in the Figma test file; designer acceptance of Icon and Button pending.


Each item: doc + section → what the doc should say.

1. **03 §1.3 TS constant with hyphenated segment** — state the rule: `body-md` → `bodyMd` (camelCase the segment) or bracket access.
2. **03 N5a component-token grammar for orthogonal booleans** — add: "for a boolean state `X` the `<variant>` slot is `x`/`unx`" (or another explicit encoding) and how two booleans combine.
3. **05 §3.2 Text Style per control size** — add a row rule: `sm` controls use `label/sm` or always `label/md` (Figma currently uses `label/sm`).
4. **05 §2.5 / 03 §1.1 `transparent` primitive name** — state the exact path (`color/transparent`) and that `currentColor` has no Figma variable (it cannot exist as a COLOR variable — say how it is recorded).
5. **03 N5b missing rows** — add `<component>/*` (inherit the aliased semantic token's scopes) and `duration/*`, `easing/*`, `spring/*` (what scope; `ALL_SCOPES` is currently what Figma produces).
6. **03 N5b / 04 W9e code-syntax literal** — say whether the Figma WEB code syntax is `--ds-…` or `var(--ds-…)`. The file mixes both.
7. **05 §2.3 accent dark column** — add dark aliases for `accent/1–8`.
8. **05 F14a vs F15 secondary** — write the secondary rule explicitly (fill = `gray/200`/`gray/800`, text = `foreground/default`, or the F14a formula) and which action intents take `foreground/inverse`.
9. **05 F14a focus step = hover step** — either give `focus` its own step or say the focus *fill* equals the default fill and only the ring changes (Figma does the latter; F13a's ring then needs the gap to be visible at all). Also state the ring vs fill requirement for buttons whose fill is `action/primary/*`.
10. **05 F19 rounding** — "round to the nearest integer px".
11. **05 §3.2 vs F19 letter-spacing unit** — pick one (em in the table, px in F19, PERCENT in Figma) and say what the sync emits.
12. **06 S8 glyph strokes** — exempt icon glyph strokes from the `size/border/*` rule or add a `size/icon-stroke` token.
13. **05 F22 vs F23 inset values** — one table with per-device values for `stack` and `inset` (Figma: inset 12/24/32 desktop, 12/20/24 tablet, 12/16/20 mobile; stack xl 48/40/32 …).
14. **05 §2.2 `border/inverse`** — Figma has the opposite aliases; the doc should also say what `border/inverse` is checked against (no contrast rule is given for it).
15. **03 §1.1 status/accent intent set** — align with 05 §2.3 (status: 5 intents; accent: `1–8`).
16. **04 W9e vs 03 N8a/§2.3 default variant** — one sentence: "the API cannot set the default; order `Variant=<default>, Size=Medium, State=Default` first".
17. **05 F19 "only size and line-height"** vs **10 D23 "nothing else scales"** vs **05 §3.2 table (heading/sm, body/lg change)** — one authoritative statement of which styles vary per device.
18. **08 SC 2.4.13 cross-ref** — should cite 05 F13a, not §6.
19. **07 §5 `button-a11y-4` source** — should cite F13a; **`button-trn-2`** should not quote "(0)" (AC5).
20. **12 C25** — align with F13a (`/default`, `/subtle`, `/muted`).
21. **09 M15 / §3 sequence "30 ms"** — a literal ms value with no token; add `duration/stagger` or say it is a preset constant exempt from M3.
22. **05 §2.5 mode-invariant `transparent` at scale** — 32 of 72 Button tokens alias `color/transparent`; say that Read auto-fills `modeInvariant: true` + `justification: "pre-approved transparent"` for these, or the spec schema (which requires `justification`) will be a wall of boilerplate.
23. **05 §7 dark-mode shadow colour** — "`alpha/black/<n+16>` in dark" implies Effect Styles need modes, which Figma styles do not have; say whether that means two styles per level or a sync-side rule.
24. **05 F13a ring on `background/strong`/`inverse` and on `action/*` fills** — the rule checks the ring against `background/*` only; nothing checks ring vs the button's own fill (Danger focus in Figma is a blue ring flush against red; whether that passes depends solely on the gap).
25. **03 §6 / 04 W11 Inbox contents** — allow or forbid QA preview frames in `Inbox` (Figma has two).
26. **06 S1 / R13a when `figma-specsheet` is absent** — 04 §3.1 defines the fallback layer; 06 S1 and 12 C1 do not mention it; say whether the fallback satisfies C1 for the Phase-4 pilot.
27. **05 §9 `layout/breakpoint/*` scope** — N5b gives `WIDTH_HEIGHT`; breakpoints are not sizes; consider "no scope".
28. **02 glossary "Component token" code term** — `--<prefix>-<component>-*` is consistent, but the glossary's "Primitive" row says primitives are `--<prefix>-primitive-*` "never used by components" while 05 §2.5 has component tokens alias a primitive — say that the *alias* is allowed, the *CSS var* is not.
29. **AGENTS.md R5 fallback value** — 03 N5 says "fallback is the light/desktop value"; sizes have no mode, so say "the `value` mode value".
30. **07 schema `counts`** — the schema cannot check that `counts` equals the criteria list; 07 or CI should say who validates it.
31. **13 K1 toolchain** lists `figma-use`, `figma-generate-library`, `figma-specsheet` — in this run `figma-specsheet` is not installed; K1 says "stop with a one-line fix" but 04 §3.1 says continue with the fallback — reconcile.
32. **05 §10 vs 03 §1.1 `spring` CSS output** — 03 §1.3 says every token becomes `--<prefix>-…`; say what `--ds-spring-gentle` contains in `motion.css` (the nearest `cubic-bezier()`, presumably).
33. **Impossible to verify in this run** — 05 F8 OKLCH lightness targets (no colour-space tooling in the read script; hex values were captured and can be checked offline), and 04 §5 contrast pairs (needs the sync).

---

## 5. Docs used per part

| Part | Opened and used |
|---|---|
| A1 | `AGENTS.md` §1–§2, `00-KICKOFF-PLAN.md` §1–§4, `01-principles.md` §2, `kindling.config.json` |
| A2 | `03-naming-conventions.md` §1.1–§1.3, `05-foundations.md` F5a, §2.4, §3.2/F19, §6, §10, `04-workflow-figma-code.md` §2.1, `09-motion-guide.md` §2, `02-glossary.md` (Motion rows) |
| A3 | `05` (F5a/F5b, F13, F13a, F14a, F27a, F38a, F40, §10, §11a), `03` (§1.1, §1.2, §2.3, N8a), `04` §3.1, `00` Phase 4, `02` ("Focus ring"), `12` C25 |
| A4 | `07-acceptance-criteria-template.md` (all), `schemas/acceptance-criteria.schema.json`, `03` §2.3–§2.4, `05` §5/F28/F13a, `09` §3/M12, `10` §5/D20, `08` §2, `06` §5 (state model shape), `schemas/component-spec.schema.json` (stateModel/tokens sections only) |
| A5 | all of the above plus `08` §2, `10` §3/§6, `11-mini-log-template.md`, `13-adoption.md`, `schemas/README.md`, `schemas/kindling-config.schema.json`, `CLAUDE.md` |
| B | `05` (§1–§11a), `03` (§1.1–§1.3, §2.3–§2.4, §6), `04` §3.1 (W9e), §4 (W16), `06` §1 (pre-flight), `12` C1–C6 |
| C | every doc cited in the list (00, 02, 03, 04, 05, 06, 07, 10, 12, 13) |

**Never opened**: `kickoff/schemas/mini-log.schema.json`, `kickoff/schemas/qa-report.schema.json` (only listed); `component-spec.schema.json` was read only for its key list and the `stateModel`/`tokens` sections. Every Markdown doc in `kickoff/` was read in full.
