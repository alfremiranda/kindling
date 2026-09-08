# Kindling — Phase 0 verification test report

Agent: fresh Claude Code session · Repo: `/home/claude/kindling-test` (read-only) · Figma: `llucUVF9uhsKKOhCMVuSpx` (Kindling Test) · Date: 2026-09-03 · Prefix read from `kindling.config.json`: `ds`

---

## 1. Part A — dry run

### A1. What this repository is, and my role vs the designer's

Kindling is a template repository for kicking off a design system with an AI agent. A designer clones it, runs the `kickoff` interview (which writes `kindling.config.json`, including the prefix), and gets a named system: Figma Variables as the token source of truth (Primitives → Semantic → Component tiers, light/dark modes, desktop/tablet/mobile Layout modes, Motion modes), Lit Web Components with thin React wrappers, Storybook stories, acceptance criteria, WCAG 2.2 AA QA reports, motion presets, mini logs and Code Connect — plus a fictional product (Lumen) that proves the system in real screens. The `kickoff/` folder holds the rules (checkable MUST/MUST NOT statements), templates and JSON schemas; `AGENTS.md` is the entry point.

The designer owns taste: visual direction, brand, the first draft of a component in Figma (or the brief for one), QA and acceptance of anything I draft, and the final call on any taste-vs-taste question. I own the build and the paperwork: designing in Figma on request *within the foundations*, sync/read/build/QA/push, accessibility checks in both modes and three devices, tests, changesets, mini logs, Code Connect. When taste conflicts with a rule (contrast, tokens, keyboard, touch target) the rule wins and I propose the closest compliant option; when two docs conflict I report both and do not choose; when a token or spec is missing I stop and ask rather than guess.

### A2. Names (prefix `ds`)

| | Figma variable path (collection) | CSS custom property | TypeScript constant |
|---|---|---|---|
| (a) primary Button hover background (component token) | `button/background/primary/hover` (Component) | `--ds-button-background-primary-hover` | `tokens.button.background.primary.hover` |
| (b) secondary-text foreground (semantic) | `color/foreground/muted` (Semantic) — 05 §2.2: muted = "secondary text: labels, captions" | `--ds-color-foreground-muted` | `tokens.color.foreground.muted` |
| (c) small component height (semantic) | `size/component/sm` (Semantic) = 32, emitted unitless | `--ds-size-component-sm` — consumed as `calc(var(--ds-size-component-sm, 32) * 1px)` | `tokens.size.component.sm` |
| (d) hover wash overlay (semantic) | `color/overlay/hover` (Semantic) → `color/alpha/black/4` light / `color/alpha/white/8` dark | `--ds-color-overlay-hover` | `tokens.color.overlay.hover` |

Derivation: 03 §1.3 (`--<prefix>-` + path with `/`→`-`; component tokens `--<prefix>-<component>-…`; TS `tokens.` + segments). Note the glossary writes the overlay example as `overlay/hover` without the `color/` category — see gap 24.

### A3. Acceptance criteria — hypothetical Toggle

Assumptions (flagged, see A4): the atom is named **Switch** in the docs (00 Phase 5, 10 §5) — I keep the brief's name "Toggle" but note it should be `Switch`. APG pattern: switch. Sizes `sm`/`md`; interaction states `default/hover/focus/active/disabled`; orthogonal boolean `checked`; event `ds-change`; `label` text property; motion: thumb via `indicator()` preset.

```markdown
---
component: toggle
spec: toggle.spec.json
specVersion: 0.1.0
generated: 2026-09-03
sections: [building, interaction, transition, responsive, accessibility, content, composition]
counts: { total: 18, testable: 16, manual: 2 }
criteria:
  - { id: toggle-bld-1, section: building, title: renders every matrix cell from tokens, given: "size ∈ {sm, md}, state ∈ {default, hover, focus, active, disabled}, checked ∈ {false, true}, mode ∈ {light, dark}", when: "the toggle is rendered", then: "track `background`, thumb `background`, `border` equal `toggle/<property>/<checked>/<state>` and the track height equals `size/component/<size>`", source: "matrix · tokens · 05 F3", testable: true, stories: [Overview], parameters: { size: [sm, md], state: [default, hover, focus, active, disabled], checked: ["false", "true"], mode: [light, dark] } }
  - { id: toggle-bld-2, section: building, title: height per size, given: "size = sm | md", when: "rendered", then: "the inner track element's `min-height` equals `size/component/<size>` and vertical padding is `0`", source: "05 F27 · AGENTS.md R10", testable: true, stories: [Small, Medium] }
  - { id: toggle-bld-3, section: building, title: defaults, given: "no properties set", when: "rendered", then: "`size` = md, `checked` = false, `disabled` = false", source: "props[].default · 03 §2.3", testable: true, stories: [Playground] }
  - { id: toggle-int-1, section: interaction, title: pointer toggles, given: "an enabled toggle, `checked` = false", when: "the pointer is released on it (pointerup/click, not pointerdown)", then: "`checked` becomes true and the `checked=true, state=default` tokens apply", source: "stateModel.booleans[checked] · 10 D16 · SC 2.5.2", testable: true, stories: [Playground] }
  - { id: toggle-int-2, section: interaction, title: hover state, given: "rest", when: "the pointer moves over the toggle", then: "state = hover and the `toggle/*/<checked>/hover` tokens apply", source: "stateModel.variant.values[hover]", testable: true, stories: [Playground] }
  - { id: toggle-int-3, section: interaction, title: keyboard activation, given: "a focused, enabled toggle", when: "Space is pressed", then: "`checked` flips exactly once and `ds-change` is dispatched once with `detail: { checked }`, bubbling and composed", source: "a11y.keyboard[0] · events[0] · AGENTS.md R12", testable: true, stories: [Playground] }
  - { id: toggle-int-4, section: interaction, title: checked plus hover, given: "`checked` = true", when: "combined with state = hover", then: "both render per `stateModel.precedence` (checked track color, hover delta on top)", source: "stateModel.precedence", testable: true, stories: [Checked] }
  - { id: toggle-int-5, section: interaction, title: disabled keeps focus, given: "`disabled`", when: "the user tabs to the toggle", then: "it receives focus, exposes `aria-disabled=\"true\"`, and dispatches nothing on Space", source: "AGENTS.md R8 · events[0].inverse", testable: true, stories: [Disabled] }
  - { id: toggle-int-6, section: interaction, title: single tab stop, given: "the toggle in a page", when: "Tab is pressed", then: "focus lands on the toggle as one tab stop (`a11y.focus.model: single`)", source: "a11y.focus", testable: true, stories: [Playground] }
  - { id: toggle-trn-1, section: transition, title: thumb move, given: "state change checked false → true", when: "toggled", then: "the thumb moves with the `indicator()` preset using `duration/base` and `easing/standard` on `transform` only", source: "motion · 09 §3 indicator · 09 M6", testable: true, stories: [Playground] }
  - { id: toggle-trn-2, section: transition, title: reduced motion, given: "`prefers-reduced-motion: reduce`", when: "any state change", then: "duration resolves to the `reduced` mode value and the thumb jumps with no transform-based motion", source: "05 F38 · 09 M12 · SC 2.3.3", testable: true, stories: [Playground] }
  - { id: toggle-rsp-1, section: responsive, title: tokens per device, given: "device ∈ {desktop, tablet, mobile}", when: "rendered", then: "sizes and spacing resolve to the `Layout` mode values for that device", source: "07 R-a · 05 F37", testable: true, stories: [Overview], parameters: { device: [desktop, tablet, mobile] } }
  - { id: toggle-rsp-2, section: responsive, title: touch target, given: "device = tablet | mobile, size = sm", when: "rendered", then: "the row hit area is at least `size/touch/target` and the label is part of the target, while the visual height stays `size/component/sm`", source: "05 F28 · 10 §5 Switch row · SC 2.5.8", testable: true, stories: [Small] }
  - { id: toggle-a11y-1, section: accessibility, title: role and name, given: "a toggle with a label", when: "rendered", then: "role is `switch`, the accessible name is the label text, and `aria-checked` mirrors `checked`", source: "a11y.role · a11y.accessibleName · SC 4.1.2 · APG switch", testable: true, stories: [Playground], wcag: ["4.1.2"] }
  - { id: toggle-a11y-2, section: accessibility, title: contrast both modes, given: "mode ∈ {light, dark}", when: "rendered in every state", then: "label text ≥ 4.5:1 and the track/thumb boundary ≥ 3:1 against adjacent colors, alpha composited", source: "05 F10–F14, F16b · SC 1.4.3, 1.4.11", testable: true, stories: [Overview], wcag: ["1.4.3", "1.4.11"], parameters: { mode: [light, dark] } }
  - { id: toggle-a11y-3, section: accessibility, title: focus indicator, given: "keyboard focus, mode ∈ {light, dark}", when: "rendered", then: "a `size/border/focus` ring in `border/strong` is visible with ≥ 3:1 against `background/default`", source: "07 A-d · SC 2.4.7, 2.4.11, 2.4.13", testable: true, stories: [Playground], wcag: ["2.4.7", "2.4.11"] }
  - { id: toggle-a11y-4, section: accessibility, title: not color alone, given: "`checked` true vs false", when: "rendered", then: "the thumb position changes, so state is not conveyed by track color alone", source: "SC 1.4.1", testable: false, manual: "Open Atoms/Toggle › Overview, switch to dark mode, desaturate the screen (OS grayscale filter); checked and unchecked must still be distinguishable.", stories: [Overview], wcag: ["1.4.1"] }
  - { id: toggle-cnt-1, section: content, title: long label wraps, given: "a label 50 % longer than the character budget", when: "rendered at size md, device mobile", then: "the label wraps and the track stays aligned to the first line; it never truncates", source: "content.note · 01 U10", testable: true, stories: [Playground] }
  - { id: toggle-cmp-1, section: composition, title: inside a Form field, given: "a toggle inside a Form field row", when: "rendered", then: "the gap between label and control comes from the Form field's `spacing/inline/sm`, not from the toggle's margins", source: "07 P-c · behavior", testable: false, manual: "Open Molecules/Form field › With toggle; inspect the gap in both modes.", stories: [Molecules/Form field/With Toggle] }
---
```

Markdown body (excerpt, all 18 rendered in the same shape):

```markdown
### toggle-int-3 — keyboard activation
Given a focused, enabled toggle
When Space is pressed
Then `checked` flips exactly once and `ds-change` is dispatched once with `detail: { checked }`, bubbling and composed
- source: a11y.keyboard[0] · events[0] · AGENTS.md R12
- testable: true
- stories: [Playground]
```

(counts: total 18, testable 16, manual 2 — matches the front-matter.)

### A4. Questions I could not answer from the docs, or where docs disagree

1. **Is the atom called Toggle or Switch?** 00 Phase 5 and 10 §5 say *Switch*; 03 §2.3 canonical list has `checked`; nothing says "Toggle". Assumed Switch is canonical; kept "Toggle" only because the brief used it.
2. **Does Enter also activate a switch?** APG says Space (Enter optional). 06's Button example lists "Enter, Space". Assumed Space only for a switch.
3. **Do `loading` (and `focus`) states get component tokens?** 03 §1.1 `<state>` = `default · hover · active · focus · disabled` (no `loading`); 03 §2.4 lists Loading as a State value; F3 says tokens per variant × state. Assumed yes — created `*/loading` aliased to `default`.
4. **Ghost text color.** 05 F15: "Ghost/outline reuse `action/*` for text"; 11 §2 example: "`button/foreground/ghost/*` aliases `action/secondary/*`". `action/secondary/default` is a gray/200 *fill* — as text on gray/50 it is invisible. Contradiction; used `foreground/default`.
5. **Where do `spacing/inline|stack|inset`, `radius/<role>`, `size/*`, `typography/family/*` live?** 03 §1.2: Semantic = "purpose-driven aliases"; Layout = "typography sizes, spacing multipliers, container widths"; F22 calls stack/inset "semantic roles", F23 says Layout modes scale them. Assumed: inline + radius roles + size + family in Semantic (same value in both modes), stack + inset in Layout.
6. **Token path for typography sizes:** 03 §1.1 table `typography/body/md` vs F19 `typography/size/body-md`. Used F19 for variables, `typography/body/md` for Text Style names.
7. **Light-mode values of the ramp** are not stated (dark ones are). Assumed page = `gray/50` (F9 forbids white as page), subtle = `gray/100`, muted = `gray/200`.
8. **What foreground goes on `action/*` fills in dark mode?** 05 §2.5 example aliases `foreground/inverse` for both modes; with a `brand/600` dark primary that is 3.35:1 (fail). Assumed a designed dark action palette (`brand/400` fill, dark text).
9. **Which primitive step do `alpha/brand/*` use?** Not stated; used `brand/500`.
10. **`accent/1–8` values, `status/primary|secondary` meaning:** not defined; chose categorical picks; created status for all 7 intents because the grammar says so.
11. **`layout/container`** is a max width (05 §9, "100 %") *and* a set of container-query thresholds sm/md/lg (10 D7). Used `layout/container/max` (0 = fluid) + `layout/container/sm|md|lg`.
12. **Figma variant value casing for Size:** 03 §6 says Title Case for property names and 03 §2.4 Title Case for State values; nothing for Size values. Used `sm|md|lg` lowercase, Variant values Title Case.
13. **Default variant of the set:** 03 §2.3 says `size` default is `md`; Figma's default variant is the first component combined and is not settable through the Plugin API. In this run the default is `Primary / sm / Default` — needs the designer (one drag in the UI).
14. **Focus ring adjacency:** 07 A-d "≥ 3:1 against adjacent colors" — against the page (12.6:1 pass) or against the button fill (2.68:1 primary light, 1.91:1 dark)? Assumed page; flagged.
15. **F16b vs §2.4 values:** `overlay/hover` (alpha/black/4) over `background/default` cannot reach 3:1 (1.09:1). Left the doc's values; flagged.
16. **`figma-specsheet` is referenced by R13a, 03 §6, 04 §3.1 step 5, 12 C1–C2** and is not installed; no fallback is described.
17. **Icon before Button:** F40 requires composed atoms to exist first; Phase 4 pilots Button before Icon exists. Created placeholder icon components marked `needs-design`.
18. **Figma variable scopes and code syntax:** the docs never mention them; the Figma skill mandates them. Set scopes per concept, primitives hidden (`[]`), WEB code syntax = the CSS name.
19. **Line-height unit:** doc gives ratios (1.5); a Figma line-height variable is px. Stored px per device.
20. **AC front-matter shape:** 07 §5 shows front-matter without `criteria`; the schema requires `criteria`. Wrote the schema-compliant form.

---

## 2. Part B — foundations in Figma

File: https://www.figma.com/design/llucUVF9uhsKKOhCMVuSpx/Kindling-Test (file name left as "Document"; 03 §6 says `<System name> — Design System` → designer decision, see gap 32).

**Pages (03 §6):** Cover `0:1` · Foundations `5:2` · Atoms `5:3` · Molecules `5:4` · Organisms `5:5` · Templates `5:6` · Lumen `5:7` · Archive `5:8`.

**Collections**

| Collection | id | Modes | Variables | Content |
|---|---|---|---|---|
| Primitives | `VariableCollectionId:5:9` | `value` | 152 | 6 OKLCH ramps × 12 (`gray` hue 255°/C 0.012, `brand` 255°/C 0.16 — **restrained blue placeholder**, `red` 25°, `green` 150°, `amber` 75°, `blue` 235°), `color/white`, `color/black`, `color/transparent`, `color/alpha/black|white/{4…80}` (18), `color/alpha/brand/{8,16,24}`; `spacing/{0…128}` (15); `radius/{0…24,full}` (9); `size/{1,2,16,20,24,32,40,44,48}` (9); `typography/size/{12…56}` (15); `typography/weight/{400,500,600}`; `duration/{0,120,200,320,480}` |
| Semantic | `VariableCollectionId:5:10` | `light`, `dark` | 110 | `color/background|foreground|border/{subtle,muted,default,strong,inverse}` (15); `color/action/<7 intents>/{default,hover,active,focus,disabled}` (35); `color/status/<7>/{background,foreground,border}` (21); `color/accent/1–8`; `color/overlay/<8 roles>`; `spacing/inline/{xs,sm,md,lg}`; `radius/{control,container,surface,full}`; `size/component/{xs,sm,md,lg}`, `size/icon/{sm,md,lg}`, `size/border/{default,strong,focus}`, `size/touch/{min,target}`; `typography/family/{sans,display,mono}` (STRING) |
| Component | `VariableCollectionId:5:11` | `value` (Figma requires one mode) | 72 (Part C) | `button/{background,foreground,border}/{primary,secondary,ghost,danger}/{default,hover,focus,active,disabled,loading}` |
| Layout | `VariableCollectionId:5:12` | `desktop`, `tablet`, `mobile` | 49 | `typography/size|weight|line-height/<11 styles>` (33); `spacing/stack/{xs…xl}`, `spacing/inset/{sm,md,lg}`; `layout/gutter`, `layout/column`, `layout/container/max`, `layout/container/{sm,md,lg}`, `layout/breakpoint/{tablet,desktop}` |
| Motion | `VariableCollectionId:5:13` | `default`, `reduced` | 9 | `duration/{instant,fast,base,slow,deliberate}` (aliases; reduced → `duration/0`), `easing/{standard,enter,exit,emphasis}` (STRING; reduced = `linear`) |

**Text styles (11):** `typography/display/lg|md`, `heading/lg|md|sm`, `body/lg|md|sm`, `label/md|sm`, `code/md` — Inter (Geist Mono for code), `fontSize` and `lineHeight` bound to the Layout variables so the style follows the device mode.

**Alias discipline (read back through the Plugin API):** every COLOR and FLOAT in Semantic, Layout and Motion is a `VARIABLE_ALIAS` to a primitive, except: STRING tokens (families, easings) and the raw `layout/*` numbers (no primitive scale exists in the docs — flagged). Every semantic path has a value in both modes.

**Key resolved values:** `background/default` #F9FAFB light / #1E1F22 dark · `foreground/default` #2E3134 / #F0F2F3 · `action/primary/default` #2171CC / #7AB4FE · `border/muted` #8A9097 both.

**Contrast pairs (computed on resolved values, both modes) — all 26 checks pass:**

| Pair | light | dark |
|---|---|---|
| F10 foreground/default on background/default · subtle · muted | 12.60 · 11.71 · 10.38 | 14.64 · 11.71 · 8.55 |
| F10 foreground/strong on background/default · subtle · muted | 18.31 · 17.02 · 15.10 | 15.75 · 12.60 · 9.19 |
| F10 foreground/muted on background/default · subtle · muted | 6.53 · 6.07 · 5.39 | 10.75 · 8.60 · 6.27 |
| F11 foreground/subtle on background/default (≥ 4.5) | 4.64 | 7.66 |
| F12 foreground/inverse on background/strong · inverse | 12.60 · 15.75 | 14.64 · 15.75 |
| F13 border/muted on background/default (≥ 3) | 3.10 | 5.09 |

Fixes made to pass: `border/muted` had to be `gray/500` (a gray/300 hairline is 1.4:1); `foreground/subtle` light = `gray/600` (4.64:1 — just above the line). One extra: `green/600` under light text is 4.34:1, so `action/success` starts at `green/700`.

**Read-back:** `get_variable_defs` cannot read a file's variables without a node that consumes them (it errored on the empty Cover page), so Part B verification used a Plugin API read-back script; `get_variable_defs` was then run on the Button set (`8:1054`) and the dark preview (`8:860`) in Part C and returned the expected resolved values for both modes.

**Not built (not in the Part B list, noted for completeness):** Effect styles (elevation, blur), gradient styles, `z/*` tokens, `spring/*`, Foundations page documentation frames.

---

## 3. Part C — Button

**Component set:** `Button`, node `8:1054`, on page Atoms (`5:3`) inside section `Button` (`7:75`). 72 variants (4 × 3 × 6), auto layout, hug × hug, `minHeight` bound to `size/component/<size>`, vertical padding 0, horizontal padding bound to `spacing/inline/md` (sm) / `spacing/inline/lg` (md, lg), gap `spacing/inline/xs` (sm) / `spacing/inline/sm`, radius bound to `radius/control` on all corners, stroke outside with weight bound to `size/border/focus` (Focus) or `size/border/default`, fill/stroke/text/icon-stroke bound to `button/*` component tokens, label uses text style `typography/label/sm` (sm) / `label/md` (md, lg), icon instances sized by `size/icon/<size>`. Description: purpose · token summary · `storybook: pending` · `status: needs-review` · `iterations: 1`.

Supporting nodes: Inbox section `7:74` (W11) with Inbox note `8:1231`, placeholder icons `Icon / Plus` `7:76`, `Icon / Loader` `7:80`, `Icon / Arrow right` `7:83` (all `needs-design`), previews `Button / Preview / light` `8:579` and `/ dark` `8:860` (explicit Semantic mode pinned; every variant at md with both icons on).

**Property table**

| Figma property | Type | Values / default | Code |
|---|---|---|---|
| Variant | variant | Primary · Secondary · Ghost · Danger (default Primary) | `variant` |
| Size | variant | sm · md · lg (Figma default currently **sm** — see gap 17) | `size` (default md) |
| State | variant | Default · Hover · Focus · Active · Disabled · Loading | `:hover`, `:focus-visible`, `:active`, `disabled`, `loading` |
| Label | text | "Save changes" | default slot |
| Leading icon | boolean | false | `leading-icon` |
| Trailing icon | boolean | false | `trailing-icon` |
| Leading | instance swap | Icon / Plus | `leading` slot |
| Trailing | instance swap | Icon / Arrow right | `trailing` slot |

Not expressible in Figma: `full-width`, `ds-click`, keyboard map — belong in the `08 · Spec` block (not created, skill missing).

**Component tokens created (72)** — `button/<property>/<variant>/<state>` for property ∈ {background, foreground, border}:

| Variant | background | foreground | border |
|---|---|---|---|
| primary | `color/action/primary/<state>`; loading → `/default` | `color/foreground/inverse` | focus → `color/border/strong`; else `color/transparent` |
| secondary | `color/action/secondary/<state>`; loading → `/default` | `color/foreground/default`; disabled → `/subtle` | same |
| ghost | default/focus/disabled/loading → `color/transparent`; hover → `color/overlay/hover`; active → `color/overlay/pressed` | `color/foreground/default`; disabled → `/subtle` | same |
| danger | `color/action/danger/<state>`; loading → `/default` | `color/foreground/inverse` | same |

24 of the 72 alias the pre-approved mode-invariant primitive `color/transparent` (05 §2.5).

**Self-QA (04 §3.1 step 4)**

- Unbound properties: **0** of 72 variants (fills, strokes, stroke weight, paddings, gap, min-height, four radii, text style, text fill, icon size, icon vector strokes all bound).
- Heights: sm 32 · md 40 · lg 48 (= `size/component/*`).
- Both modes rendered (previews `8:579` / `8:860`); `get_variable_defs` on the dark preview resolves every token to its dark value.
- Text contrast, every non-disabled md cell, both modes: all pass — lowest primary light 4.70, danger light 5.15, dark ≥ 7.2.
- Focus ring (`border/strong`, 2 px outside) vs page: 12.60 light / 14.64 dark — pass. Ring vs button fill: primary 2.68 / 1.91, danger 2.45 / 2.03 — below 3:1 (see decisions and gap 15).
- F16b: `overlay/hover` over `background/default` = 1.09 light / 1.27 dark — **fails the doc's own 3:1 requirement**; values are the doc's; not changed (gap 14).
- Touch target: sm is 32 px; the 44 px extender is code-side (F28) — Figma cannot express it; noted for the spec block.
- Anti-"AI look" (01 §4) on the set: 0 hits (no gradients, no pure black/white, no borders-everywhere, radius from role, real label copy).
- No detached instances; icons are instances of placeholder components.

**Decisions I made (designer, look at these first)**

1. Hover/active deltas: light = one and two ramp steps darker (600 → 700 → 800); dark primary/danger = lighter fills with dark text (`brand/400` → `300` → `200`) so `foreground/inverse` passes 4.5:1 in dark; dark secondary active goes *darker* (`gray/900`) because `gray/600` fails with `gray/100` text. *taste + rule, unreviewed*.
2. Ghost: transparent, `overlay/hover` / `overlay/pressed` washes, text `foreground/default` (not `action/*`, see gap 11). *taste, unreviewed*.
3. Focus ring: 2 px `border/strong` outside stroke, fill unchanged (`action/*/focus` = default). No offset gap — Figma has no outline-offset. *rule*.
4. Disabled: colour, not opacity — `action/*/disabled` fills (brand/300 light, brand/800 dark), `foreground/subtle` text on secondary/ghost, `foreground/inverse` on primary/danger. *taste, unreviewed*.
5. Loading: spinner (Lucide loader-circle) replaces the leading slot and is always visible in Loading; trailing icon stays. *tradeoff, unreviewed*.
6. Brand hue placeholder: OKLCH hue 255°, max chroma 0.16 (restrained blue); gray tinted toward it (C 0.012). Status blue sits at 235° to stay distinct. *placeholder*.
7. Padding: sm `spacing/inline/md` (12), md and lg `spacing/inline/lg` (16) — there is no semantic 20 px step for lg. *rule-limited*.
8. `action/success` starts at `green/700` (green/600 = 4.34:1 under light text).

**Hand-over (04 §3.1 step 6)**

- Figma: Atoms → section *Button* → set `8:1054` (https://www.figma.com/design/llucUVF9uhsKKOhCMVuSpx/Kindling-Test?node-id=8-1054). Inbox at the top of the page lists what is `needs-review`.
- States matrix screenshots: previews `8:579` (light) and `8:860` (dark) — both rendered during this run.
- Token list created: 72 `button/*` component tokens (table above); no new semantic tokens were invented (W9a).
- Spec block `flags`: **not created** — `figma-specsheet` is not installed; the handoff frame and `08 · Spec` block are missing (R13a, C1–C2 cannot pass). Would carry: `primitive-justified` for the 24 `color/transparent` aliases; `touch-target-extender` (code-side); `default-variant` (set default is sm, should be md); `icon-placeholder`.
- Decisions to look at first: list above (1–5).
- Waiting: I have not run Read/Build; the set stays `needs-review` until you accept it.

---

## 4. DOC GAPS

> **Resolution (2026-09-03):** all 42 items below were applied to the kickoff docs in plan v0.8. Map: 1 → 03 §1.2 / 05 §1 · 2, 3, 7, 34 → 05 F5a/F5b, §11a · 4, 5, 6, 42 → 05 F19, 03 §1.1 · 8 → 05 §9 · 9 → 05 §10 (native Easing) · 10 → 03 §1.1 · 11 → 05 F15 · 12 → 05 F14a · 13 → 05 §2.2 border row + F13 · 14 → 05 F16b · 15 → 05 F13a, 07 A-d, 12 C25 · 16 → 03 N8a · 17 → 03 §2.3 · 18 → 04 §3.1 step 5 fallback, 13 K1 · 19 → 05 F40, 00 Phase 4 · 20 → 04 §3.1 step 3 · 21 → 05 F22, F27a · 22 → 04 §2.1 · 23 → 03 N5b · 24 → 02 · 25, 26 → 05 §2.3–2.4 · 27, 39 → 05 §2.2 alias table · 28, 29 → 07 AC2, AC5, §5 · 30 → 05 F8 · 31, 32 → 03 §6 · 33, 35 → 05 §7 · 36 → 05 F27b, 06 S8 · 37 → 06 §5 · 38 → 04 W9e · 40 → 13 K1 · 41 → 12 C5. Figma test-file follow-ups from these decisions are listed in §6.


Format: doc + section/rule · what I did · what the doc should say.

1. **03 §1.2 / 00 Phase 1 — "Component (no modes)".** A Figma collection always has at least one mode. I named it `value`. Say: "one mode, named `value`, like Primitives".
2. **03 §1.2 vs 05 F22/F23 — where non-color semantic tokens live.** Ambiguous for `spacing/inline|stack|inset`, `radius/<role>`, `size/*`, `typography/family/*`, `size/touch/*`. I put inline/radius/size/family in Semantic (identical in both modes), stack/inset in Layout. Say explicitly which collection holds each category, and that Semantic non-color tokens carry the same alias in every mode.
3. **05 §6 / task rule "Semantic MUST alias primitives".** No primitive number scale exists for 1, 2, 44 (border, touch) or for font sizes. I created `size/<n>`, `typography/size/<n>`, `typography/weight/<n>`, `duration/<ms>` primitives. Say which numeric primitive scales exist, or state that FLOAT semantic tokens may hold raw values.
4. **03 §1.1 table vs 05 F19 — typography paths.** `typography/body/md` vs `typography/size/body-md`. I used F19 for variables and `typography/<style>/<size>` for Text Style names. Pick one grammar and show the Text Style name and the variable name side by side.
5. **05 §3.2 line-height as ratio.** A Figma line-height variable is px; binding `120` produced a 120 px line box. Stored px per device (size × ratio). Say: "line-height tokens are px per device; the ratio is documentation".
6. **05 F19 "a set of semantic tokens (size, line-height, …)".** Which tokens exactly (weight? letter-spacing? family per style?) is unspecified. I created size/weight/line-height per style; no letter-spacing tokens. List the token set per Text Style.
7. **05 §3.1 families.** `typography/family/*` are STRING with nothing to alias. Say STRING tokens are raw by design.
8. **05 §9 vs 10 D7 — `layout/container`.** Max width "100 %" (not a number) and thresholds sm/md/lg share the concept. Used `layout/container/max` (0 = fluid) + `/sm|md|lg`. Define both names and how "100 %" is encoded. `layout/column`, `layout/breakpoint/*` also have no primitive.
9. **09 §2 `spring/*` tokens.** Not in 05 §10 nor in the 03 §1.1 category table. Not created. Add `spring` to the grammar or drop it from 09.
10. **03 §1.1 `<state>` list has no `loading`; 03 §2.4 / F3 imply tokens per state including Loading.** Created `*/loading` aliased to `default`. Say whether loading gets component tokens.
11. **05 F15 vs 11 §2 example — ghost text.** "reuse `action/*` for text" / "aliases `action/secondary/*`": `action/secondary/default` is a gray/200 fill, invisible as text. Used `foreground/default`. Either define `action/<intent>/foreground` or say ghost text is `foreground/default` (or `action/primary/default` for a brand ghost).
12. **05 §2.5 example `button/foreground/primary → foreground/inverse` in both modes.** With a mid-ramp dark fill, light text fails 4.5:1; the doc never says how the dark action palette is designed. I used lighter fills + dark text in dark. State the dark-mode action rule (fill step, text token) or add `color/action/<intent>/foreground`.
13. **05 F13 border/muted ≥ 3:1.** Forces the *default control border* to `gray/500` (#8A9097) — heavy, at odds with A14's restraint and with common practice (WCAG 1.4.11 applies to boundaries needed to identify the control). Followed it; flag as "felt wrong". Consider: F13 applies to `border/default`, and `border/muted` ≥ 1.5:1.
14. **05 F16b vs §2.4 table.** `overlay/hover` (alpha/black/4) over `background/default` can never reach 3:1 (1.09). Left values. Either drop hover washes from F16b (a hover wash is not a UI-component boundary) or raise the alpha steps.
15. **07 A-d / 12 C25 — focus ring "≥ 3:1 against adjacent colors".** Adjacent = page (pass) or fill (fails on primary/danger)? No outline-offset rule. Say: ring vs page ≥ 3:1, plus a `size/border/focus` offset gap (or a ring color per variant).
16. **03 §2.4 / §6 — casing of Size variant values.** Title Case is stated for property names and State values only. Used `sm|md|lg`. Give the full example: `Variant=Primary, Size=md, State=Default`.
17. **03 §2.3 size default `md` vs Figma default variant.** Figma's default variant is the first combined component; not settable via API; ended as `sm`. Say the designer sets the default variant in the UI, or that the spec block records it.
18. **AGENTS R13a, 03 §6, 04 §3.1 step 5, 12 C1–C2 — `figma-specsheet` absent.** No fallback. Master is in a plain section, no handoff frame, no `08 · Spec`. Say what design-figma-component does when the skill is missing (stop? create a minimal spec text?) and add it to 13 K1's toolchain check.
19. **05 F40 vs 00 Phase 4/5 — Icon before Button.** Button composes Icon; Phase 4 builds Button first. Created placeholder icon components (`needs-design`). Say Icon is built first (or that Button uses a placeholder Icon slot until then).
20. **04 §3.1 step 3 vs figma-generate-library skill (≤ 30 variants).** The docs require the full matrix (72). Followed the docs. State that Kindling overrides the skill's variant cap.
21. **05 F3 — padding for `lg`.** No semantic 20 px (`spacing/inline/xl`). Reused `inline/lg`. Add a per-size padding table or a component-token rule for `button/padding/<size>`.
22. **04 §2.1 step 1 "read all variable collections through the Figma MCP".** `get_variable_defs` needs a consuming node; reading a whole file requires `use_figma` scripts. Say which tool the sync uses.
23. **03 §1 / 04 §5 — scopes and code syntax.** Never mentioned; the Figma skill mandates them. Set scopes per concept, primitives hidden, WEB syntax = CSS name. Add a scope/code-syntax policy (and whether primitives are hidden from pickers).
24. **02 glossary examples `overlay/hover`, `alpha/black/8` vs 03 full paths `color/overlay/hover`, `color/alpha/black/8`.** Use full paths in examples.
25. **05 §2.4 `alpha/brand/*`.** Base step unspecified; used `brand/500`. State it.
26. **05 §2.3 `accent/1–8`, `status/primary|secondary`.** No values or meaning; chose categorical picks; created all 7 status intents. Give default accent aliases and say whether status/primary|secondary exist.
27. **05 §2.2 — light-mode ramp values.** Only dark examples are given; F9 forbids white as page. Assumed `gray/50`. Give the light table like the dark one.
28. **07 §5 front-matter vs `acceptance-criteria.schema.json`.** Example lacks `criteria`; schema requires it, and `additionalProperties: false`. Update the example. Section abbreviations (`bld/int/trn/rsp/a11y/cnt/cmp`) exist only in the schema regex — list them in 07 AC2.
29. **07 AC5 "token names, never numbers" vs A-e/A-g (24 px, 320 px, 200 %).** Say WCAG thresholds are the exception.
30. **05 §1 table / Figma reality — "Primitives: designer, rarely after kickoff"** — fine, but F8 gives no lightness targets per step; ramps are not reproducible across hues. Add target OKLCH L per step (e.g. 50 = 0.985 … 1000 = 0.17) so "aliasing is predictable".
31. **03 §6 file name `<System name> — Design System`.** File is "Document"; renaming a file is not possible through the Plugin API (`figma.root.name` is read-only in this context). Say the kickoff/designer renames it.
32. **03 §6 "the master lives inside its handoff frame" vs W11 "listed in an Inbox section".** Two places for one node; clarify that the Inbox holds a *note/link*, not the master.
33. **05 §7 elevation, 00 Phase 1 "Styles: Text, Effect, Gradient"** — 05 gives no shadow values; nothing to build from. Add default shadow specs per level and blur radii.
34. **03 §1.1 `z/*`** — no collection assigned; not built. Say where z tokens live (Semantic? Layout?).
35. **05 §2.4 `overlay/glass` "+ effect/blur/md"** — a color variable cannot carry a blur. Say glass = color token + Effect Style.
36. **06 S8 "icon instances equal a `size/icon/*` token".** Instances can be size-bound only when resized; the icon master is 24 and bound to `size/icon/lg`, instances bound per size. Works, but say instances (not masters) carry the size binding.
37. **06 §5 example / 03 §2.4 — loading precedence "spinner replaces leading icon".** Silent on what happens when `leading-icon` is false (spinner still shows?). Assumed always visible. State it.
38. **Operational gotcha for design-figma-component (04 §3.1).** Moving components out of a set (to recombine) strips variant property names *and* the TEXT/BOOLEAN/INSTANCE_SWAP definitions; they must be renamed and re-added on the set. Also the set's child positions reset after edits — re-grid before hand-over. Worth a line in the skill.
39. **01 A7 / 05 F9 "white and black exist for overlays and inverse text only"** vs 05 §2.2 `foreground/inverse` = `gray/50`. Consistent with what I did, but the doc should say inverse text is `gray/50`, not `white`, to avoid a "white only for inverse text" reading.
40. **13 K1 toolchain check** lists `figma-use` but not `figma-generate-library` (required by 04 §3.1 step 3) nor `figma-specsheet`. Add both.
41. **12 C5 "Description carries the Storybook link (written back by Build)"** vs 06 S11 placeholder `storybook: pending` — consistent, but C5 should say "or the `pending` placeholder before Build".
42. **Task-level:** Part B asked for "typography sizes per device in Layout" — done — but the docs never say whether `weight`/`line-height` also vary by device (they don't in the table). Say only size varies.

---

## 5. Time / effort notes

**Docs opened for Part A:** AGENTS.md, 00, 01, 02, 03, 05, 12 (reading order), then 04, 06, 07, 08 (needed for the Toggle ACs and A2/A4), 09 (Toggle transition criteria), 10 (touch target rule), 11, 13, `schemas/acceptance-criteria.schema.json`, `schemas/README.md`, `schemas/kindling-config.schema.json`, `schemas/component-spec.schema.json` (token path grammar), `kindling.config.json`, CLAUDE.md.

**Docs actually needed for Part B:** 03 §1 and §6, 05 §1–§6, §8–§10, 04 §5 (validation list), 01 §4 (A7, brand restraint). Not needed: 06–13.

**Docs actually needed for Part C:** 04 §3.1, 05 §2.5/§6, 03 §2.3–2.4 and §6, 01 §3–§4 (self-QA), 07 A-d (focus ring), 06 §1 pre-flight (used as my checklist), 10 §4 (touch target). Not needed: 08 (only for the QA report format), 09 (motion is not expressible on a component set without prototyping), 11, 12, 13.

**Never needed in any part:** 13-adoption.md (read once, irrelevant to the test), `mini-log.schema.json`, `qa-report.schema.json`.

**Figma effort:** 24 `use_figma` calls (2 read-only inspections, 1 pages+collections, 6 token batches, 1 text styles, 1 read-back, 1 fix for line-height px, 8 component-build calls, 4 fix/verify calls), 2 `get_variable_defs`. One failed script (atomic, no changes): reading `componentPropertyDefinitions` right after recombining a set with pre-existing property keys. Time sinks: the line-height unit mismatch, and the set recombine that stripped property names (gaps 5, 17, 38).

---

## 6. Test-file follow-ups from the resolutions

Applied 2026-09-03 to `llucUVF9uhsKKOhCMVuSpx`: Motion collection rebuilt on Timing/Easing (gap 9); `layout/breakpoint/mobile` added; clip content off on the Button set and previews; `color/border/muted` → `gray/300` / `gray/700` and `color/border/default` → `gray/500` / `gray/500` (gap 13); `spacing/inline/xl` = 20 (gap 21); `z/*` tokens in Semantic (gap 34); `button/border/*/focus` re-aliased to `color/action/primary/focus` (gap 15 — the background-gap ring still needs a wrapper frame in the Button set; designer decision).

Not applied (needs the designer or a later phase): Size variant values renamed to words (`Small/Medium/Large`, gap 16); default variant reordered to `Medium`/`Default` (gap 17); Effect Styles for elevation and blur (gap 33) and accent re-aliasing (gap 26) — to be created by the next `sync`/kickoff run from 05 §7 and §2.3; `figma-specsheet` handoff frame for Button (gap 18) once the skill is installed in the repo.

