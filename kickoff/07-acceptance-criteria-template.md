---
title: Acceptance criteria template
kindling_doc: 07
status: draft
audience: agents
last_reviewed: 2026-09-02
---

# Acceptance criteria template

> **Status: draft — first full version.** Acceptance criteria (ACs) are the observable promises a component makes. They are written *before* the component is built (from the spec), turned into tests where possible, and checked by `qa-component` after every change. If a behaviour is not an AC, it is not guaranteed.

---

## 1. Rules

- AC1. One criterion = one observable outcome, in **Given / When / Then**. If a criterion needs "and" in its *Then*, split it.
- AC2. Every criterion has an `id` (`<name>-<section>-<n>` with section abbreviations `bld · int · trn · rsp · a11y · cnt · cmp`, e.g. `button-int-3`), a `source` (which spec field or rule it comes from), and `testable: true | false`. `true` means `<name>.test.ts` contains a test with the same id. `false` requires a `manual:` line saying how a human checks it.
- AC3. ACs are written in the designer's vocabulary (02): *variant*, *state*, *token*, *mode*, *device*. Code identifiers appear only inside backticks when a token or event name is the fact being asserted.
- AC4. Every section below is present; a section that does not apply says `Not applicable — <reason>` rather than being omitted (the `figma-specsheet` "absent vs undocumented" rule).
- AC5. Values in ACs are **token names**, never numbers (`duration/fast`, not `120 ms`). The test resolves the token. Exception: WCAG thresholds (`4.5:1`, `3:1`, `24 px`, `320 px`, `200 %`) are quoted as numbers because they are the law, not the design.
- AC6. ACs derive from the spec; a change to the spec regenerates the affected criteria and marks the rest `unchanged`. Hand-edits go in the spec block or the principles, not here.
- AC7. Each criterion maps to at least one story (`stories:` list), so QA can *see* what the test asserts.

The file `<name>.ac.md` has YAML front-matter validated by `kickoff/schemas/acceptance-criteria.schema.json` and a Markdown body rendered in the docs page.

---

## 2. Sections, in order

| # | Section | Answers | Typical sources |
|---|---|---|---|
| 1 | **Building** | Does it render right, from tokens, in every variant × size × mode? | `matrix`, `tokens`, 05 |
| 2 | **Interaction** | Does it respond right to pointer, keyboard and assistive tech? | `stateModel`, `a11y.keyboard`, `a11y.focus`, `events` |
| 3 | **Transition** | Does it move right between states, and not at all under reduced motion? | `motion`, 09 |
| 4 | **Responsive** | Does it behave right on desktop, tablet and mobile? | `responsive`, 10 |
| 5 | **Accessibility** | Does it meet WCAG 2.2 AA and the APG pattern, with the SC cited? | `a11y`, 08 |
| 6 | **Content** | Does it handle real text: long, empty, RTL, truncation? | `content`, 01 U10–U12 |
| 7 | **Composition** | Does it work inside the components and layouts it is meant for? | `parts`, `layer`, `behavior` |

---

## 3. Criterion template

```markdown
### <id> — <short title>
Given <precondition: variant/state/mode/device/content>
When <event: pointer, key, prop change, viewport change, data change>
Then <one observable outcome, in token or spec terms>
- source: <spec field or rule, e.g. stateModel.precedence[0] · 05 F10 · 08 SC 2.4.7>
- testable: true | false
- manual: <only when testable is false — how to check by hand>
- stories: [<StoryName>, …]
```

---

## 4. Generation rules per section

Read's `acOutline` and Build's `<name>.ac.md` apply these mechanically. Numbers in brackets are minimum counts, not targets.

### 4.1 Building
- B-a. For every entry in `matrix`: *Given variant V, size S, state T, mode M — When rendered — Then every color/size/type/radius property equals its token in `tokens[]`.* Generated as **one parameterised criterion** with the matrix as data, not one criterion per cell. [1]
- B-b. For every size: *Then the inner element's `min-height` equals `size/component/<S>` and vertical padding is `0`.* [1 per size]
- B-c. *Given no props — Then the defaults from `props[].default` apply.* [1]
- B-d. *Given `full-width` — Then the component fills the container's inline axis; otherwise it hugs content.* [1 if the prop exists]
- B-e. *Given a slot is filled / empty — Then the layout adapts without reserved gaps.* [1 per slot]

### 4.2 Interaction
- I-a. For every interaction state in `stateModel.variant.values`: *Given rest — When <trigger> — Then state = T and the tokens for T apply.* Triggers: hover → pointer over; focus → keyboard focus (`:focus-visible` only, not mouse click); active → pointer down or key down; disabled → `disabled` prop; loading → `loading` prop. [1 per state]
- I-b. For every orthogonal boolean: *Given boolean X — When combined with interaction state T — Then both render per `precedence`.* [1 per boolean, at least with `hover`]
- I-c. For every key in `a11y.keyboard`: *Given focus on <part> — When <keys> — Then <action>.* [1 per key row]
- I-d. `a11y.focus.model`: *Given the component in a page — When Tab is pressed — Then focus lands per `initial`, and the component is <one|n> tab stop(s).* [1]
- I-e. For every event: *Given <when> — Then `<prefix>-<verb>` is dispatched once with `detail` shape, bubbling and composed.* And its inverse: *Given disabled or loading — Then no event is dispatched.* [2 per event]
- I-f. *Given disabled — When focused via keyboard — Then focus is received and `aria-disabled="true"` is exposed (R8).* [1 if disabled exists]

### 4.3 Transition
- T-a. For every state change listed in `motion`: *Given state A — When → B — Then the transition uses `duration/<x>` and `easing/<y>` on <properties>.* [1 per listed change]
- T-b. *Given `prefers-reduced-motion: reduce` — When any state change — Then duration resolves to the `reduced` mode value and no transform-based motion occurs (F38, R16).* [1]
- T-c. *Given loading — Then the spinner animates with `duration/loop` and `easing/linear` looped; under reduced motion the rotation stops and the static glyph remains (09 M12).* [1 if loading exists]
- T-d. Enter/exit for overlays (`open` boolean): *uses the `enter` / `exit` presets from `@<prefix>/motion`; focus moves in on enter and returns on exit.* [2 if `open` exists]

### 4.4 Responsive
- R-a. *Given device D (via viewport) — Then sizes, spacing and type resolve to the `Layout` mode D values.* [1 parameterised over devices]
- R-b. *Given tablet or mobile — Then the hit area is at least `size/touch/target` even when the visual size is smaller (F28).* [1 for interactive components]
- R-c. For each entry in `responsive`: *Given D — Then <the described change>.* [1 each]
- R-d. *Given a narrow container (container query) on desktop — Then the component behaves as on mobile (F36).* [1 if the component has responsive behaviour]

### 4.5 Accessibility
Every criterion here cites the WCAG 2.2 success criterion or APG requirement in `source`.
- A-a. *Then role is `a11y.role` and accessible name is computed as `a11y.accessibleName`* — SC 4.1.2. [1]
- A-b. For each `requiredAttrs` line: *Then <attr> is present with the right value in the right state.* — SC 4.1.2. [1 each]
- A-c. *Given each mode — Then text contrast ≥ 4.5:1 and non-text (border, focus ring, icon) ≥ 3:1* — SC 1.4.3, 1.4.11; alpha colors composited (F16b). [1 parameterised over modes]
- A-d. *Given keyboard focus — Then the ring per 05 F13a is visible: `size/border/focus` in `action/primary/focus`, offset by a background gap, ≥ 3:1 against `background/default`* — SC 2.4.7, 2.4.11. [1]
- A-e. *Then the target is ≥ 24×24 CSS px on every device* — SC 2.5.8. [1]
- A-f. *Then nothing conveys meaning by color alone* (status, invalid) — SC 1.4.1. [1 where applicable]
- A-g. *Given 200 % zoom / 320 px width — Then no content or functionality is lost* — SC 1.4.4, 1.4.10. [1]
- A-h. *Then axe reports zero violations on every story.* [1]
- A-i. *Given the `reducedMotion` line in the spec — Then it holds* — SC 2.3.3. [1]

### 4.6 Content
- C-a. *Given a label of <budget> + 50 % — Then it <truncates with tooltip | wraps> per `content.note`, never overflows.* [1]
- C-b. *Given an empty label with an icon — Then `aria-label` is required and the build warns without it.* [1 if icon-only is possible]
- C-c. *Given `dir="rtl"` — Then leading/trailing swap and keyboard semantics mirror per `content.rtl`.* [1]
- C-d. For data components: *Given zero, one, many items — Then empty, single and list states render per spec.* [3 where applicable]

### 4.7 Composition
- P-a. For each public **sub-component** (a part that is its own element, `<prefix>-<component>-<part>`): *Then it is importable on its own and documented separately.* [1 per sub-component]
- P-b. For each `behavior` line: *turned into a Given/When/Then; if it cannot be, it becomes `testable: false` with a manual check.* [1 per line]
- P-c. *Given the component inside <parent it is designed for> — Then spacing and alignment come from the parent's tokens, not the child's margins.* [1]
- P-d. For each public **part** of a single element (a `::part()` name or a named slot, with no export of its own): *Then it is addressable as `::part(<name>)` or `slot="<name>"`, and anatomy the spec marks internal is not exposed.* [1 per public part]

---

## 5. Worked example — Button (excerpt)

```yaml
---
component: button
spec: button.spec.json
specVersion: 1.0.0
generated: "2026-09-02"   # dates are quoted strings so YAML parsers do not turn them into Date objects
sections: [building, interaction, transition, responsive, accessibility, content, composition]
counts: { total: 41, testable: 36, manual: 5 }
criteria:
  - { id: button-bld-1, section: building, title: renders every matrix cell from tokens, given: "variant ∈ {primary, secondary, outline, ghost, danger}, size ∈ {sm, md, lg}, state ∈ {default, hover, focus, active, disabled, loading}, mode ∈ {light, dark}", when: "the button is rendered", then: "`background`, `foreground`, `border` equal `button/<property>/<variant>/<state>` and height equals `size/component/<size>`", source: "matrix · tokens · 05 F3", testable: true, stories: [Overview], parameters: { variant: [primary, secondary, outline, ghost, danger], size: [sm, md, lg], state: [default, hover, focus, active, disabled, loading], mode: [light, dark] } }
  # … one entry per criterion below; the Markdown body is rendered from this list
---
```

### button-bld-1 — renders every matrix cell from tokens
Given variant ∈ {primary, secondary, outline, ghost, danger}, size ∈ {sm, md, lg}, state ∈ {default, hover, focus, active, disabled, loading}, mode ∈ {light, dark}
When the button is rendered
Then `background`, `foreground`, `border` equal `button/<property>/<variant>/<state>` and height equals `size/component/<size>`
- source: matrix · tokens · 05 F3
- testable: true
- stories: [Overview]

### button-int-3 — keyboard activation
Given a focused, enabled button
When Enter or Space is pressed
Then `ds-click` is dispatched exactly once
- source: a11y.keyboard[0] · events[0]
- testable: true
- stories: [Playground]

### button-int-7 — disabled keeps focus
Given `disabled`
When the user tabs to the button
Then it receives focus, exposes `aria-disabled="true"`, and dispatches nothing on Enter/Space
- source: AGENTS.md R8 · events[0].inverse
- testable: true
- stories: [Disabled]

### button-trn-2 — reduced motion
Given `prefers-reduced-motion: reduce`
When state changes default → hover
Then the transition duration resolves to `duration/fast` in `reduced` mode and no transform is applied
- source: motion · 05 F38 · SC 2.3.3
- testable: true
- stories: [Playground]

### button-rsp-2 — touch target on mobile
Given device = mobile, size = sm
When rendered
Then the hit area is ≥ `size/touch/target` while the visual height stays `size/component/sm`
- source: 05 F28 · SC 2.5.8
- testable: true
- stories: [Small]

### button-a11y-4 — focus indicator
Given keyboard focus, mode ∈ {light, dark}
When rendered
Then a `size/border/focus` ring in `action/primary/focus`, offset by a background gap, is visible with ≥ 3:1 against `background/default`
- source: 08 · SC 2.4.7, 2.4.11 · 05 F13a
- testable: true
- stories: [Playground]

### button-cnt-1 — long label
Given a label 50 % longer than the character budget
When rendered at size md, device mobile
Then the label wraps to two lines and the button grows; it never truncates
- source: content.note
- testable: true
- stories: [Playground]

### button-cmp-2 — inside a Form field row
Given a button beside an Input in a Form field
When rendered
Then both align on `size/component/md` and the gap is `spacing/inline/sm` from the Form field, not from the button
- source: behavior · composition
- testable: false
- manual: open Molecules/Form field › With action; compare baselines in both modes
- stories: [Molecules/Form field/With Action]
