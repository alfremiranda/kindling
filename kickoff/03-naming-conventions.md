---
title: Naming conventions
kindling_doc: 03
status: draft
audience: agents
last_reviewed: 2026-09-02
---

# Naming conventions

> **Status: draft — first full version.** Every name an agent writes is derived from a rule here. If a name cannot be derived, the rule is missing — add it, don't improvise.

`<prefix>` everywhere below is the value of `prefix` in `kindling.config.json` (AGENTS.md R0). Examples use `ds`.

---

## 1. Tokens

### 1.1 Path grammar (Figma and source JSON)

```
<category>/<concept>/<variant>/<state>
```

- N1. Lowercase, forward-slash separated, ASCII only, no spaces, no abbreviations except the size scale (`xs sm md lg xl 2xl`).
- N2. Segments are ordered general → specific. Omit trailing segments that don't apply; never leave a gap.
- N3. Numbers in a path are values on a scale, not indexes: `spacing/16` is 16 px, `radius/8` is 8 px, `color/blue/600` is the 600 step.
- N4. The same path exists in every mode of its collection. A token missing in `dark` is a build error.

| Category | Concepts | Example path |
|---|---|---|
| `color` | `background`, `foreground`, `border`, `action`, `status`, `accent`, `overlay`, and primitive-only `alpha` | `color/action/primary/hover` |
| `spacing` | scale value | `spacing/24` |
| `radius` | scale value or role: `control`, `container`, `surface`, `full` | `radius/control` |
| `size` | `component`, `icon`, `border`, `touch` | `size/component/md` |
| `typography` | Text Styles: `typography/<style>/<size>` (`display`, `heading`, `body`, `label`, `code`); variables: `typography/<family|size|weight|line-height|letter-spacing>/<style>-<size>`; primitives `typography/size/<n>`, `typography/weight/<n>` (05 F19) | Text Style `typography/body/md` ↔ variable `typography/size/body-md` |
| `elevation` | scale `0`–`5` + `inner` | `elevation/2` |
| `duration` | `instant`, `fast`, `base`, `slow`, `deliberate` — Figma **Timing** variables | `duration/fast` |
| `easing` | `standard`, `enter`, `exit`, `emphasis` — Figma **Easing** variables (bezier) | `easing/enter` |
| `spring` | `gentle`, `snappy` — Figma **Easing** variables (spring) | `spring/gentle` |
| `layout` | `container`, `gutter`, `column`, `breakpoint` | `layout/gutter` |
| `z` | `base`, `dropdown`, `sticky`, `overlay`, `modal`, `toast` — Semantic collection (05 §11a) | `z/modal` |
| `opacity` | `hidden`, `faint`, `dim`, `full` (Semantic); primitives `opacity/<n>` in percent — layer opacity only (05 §2.4a) | `opacity/dim` |
| `<component>` (Component collection) | `background`, `foreground`, `border`, `shadow`, then optional `padding`, `gap`, `radius`, `height` | `button/background/primary/hover` |

**Color concept grammar:** `color/<concept>/<variant>/<state>`

- `<concept>`: `background` · `foreground` · `border` · `action` · `status` · `accent` · `overlay`
- `<variant>` for `background`, `foreground`, `border` — the **emphasis ramp**, always these five in this order: `subtle` · `muted` · `default` · `strong` · `inverse`
- `<variant>` for `action` — the **intent set**: `primary` · `secondary` · `danger` · `success` · `warning` · `info` · `neutral`; for `status` — `danger` · `success` · `warning` · `info` · `neutral` only (05 §2.3); for `accent` — `1` … `8`
- `<variant>` for `overlay` — the **overlay roles**: `hover` · `pressed` · `selected` · `divider` · `skeleton` · `scrim` · `glass` · `on-image`
- `alpha` (Primitives only): `color/alpha/<black|white|brand>/<percent>` with fixed percent steps (see `05-foundations.md` §2.4)
- `<state>` for semantic `action/*`: `default` · `hover` · `active` · `focus` · `disabled`
- `<state>` for **component** tokens: the component's full interaction-state list, including `loading` (which aliases the `default` state's tokens by rule until the designer diverges)

### 1.2 Collections and modes

| Collection | Modes | Holds |
|---|---|---|
| `Primitives` | `value` (single) | raw ramps and scales |
| `Semantic` | `light`, `dark` (+ any the designer adds) | purpose-driven aliases |
| `Component` | one mode, `value` (a Figma collection always has at least one; modes are inherited through the Semantic aliases) | per-component knobs: `<component>/<property>/<variant>/<state>` |
| `Layout` | `desktop`, `tablet`, `mobile` | per-style typography variables, `spacing/stack|inset/*`, `layout/*` (05 F5a) |
| `Motion` | `default`, `reduced` | durations (Timing), easings and springs (Easing) — raw values, own tier (05 F38a) |

### 1.3 Generated names

| Target | Rule | Example (`prefix: ds`) |
|---|---|---|
| CSS custom property | `--<prefix>-` + path with `/` → `-` | `--ds-color-action-primary-hover` |
| Primitive CSS property | `--<prefix>-primitive-` + path | `--ds-primitive-color-blue-600` (never consumed by components) |
| Component token CSS property | `--<prefix>-` + component + path | `--ds-button-background-primary-hover` |
| Tailwind `@theme` key | Tailwind namespace + path tail | `--color-action-primary-hover` |
| TypeScript constant | `tokens.` + segments; a hyphenated segment is camelCased | `tokens.color.action.primary.hover`, `tokens.typography.size.bodyMd` |
| Typography class | `.<prefix>-type-` + style | `.ds-type-body-md` |
| Mode attribute | `data-theme="<mode>"` on `html` | `<html data-theme="dark">` |
| Device attribute (when forced) | `data-device="<device>"` | `<html data-device="mobile">` |

- N5. Size tokens are emitted unitless; consumers wrap with `calc(var(--…, <fallback>) * 1px)` (AGENTS.md R5). Fallback is the token's `value`-mode value (sizes have no modes).
- N5b. **Scopes and code syntax** (set on every variable, by the skills, never left at `ALL_SCOPES`):

| Category | Figma scopes | Code syntax (WEB) |
|---|---|---|
| `color/background/*`, `color/status/*/background`, `color/overlay/*` | `FRAME_FILL`, `SHAPE_FILL` | `--<prefix>-…` |
| `color/foreground/*`, `color/status/*/foreground` | `TEXT_FILL`, `SHAPE_FILL` | same |
| `color/border/*`, `color/status/*/border` | `STROKE_COLOR` | same |
| `color/action/*`, `color/accent/*` | `FRAME_FILL`, `SHAPE_FILL`, `TEXT_FILL`, `STROKE_COLOR` | same |
| `spacing/*` | `GAP` (+ padding is `GAP` in Figma's picker) | same |
| `radius/*` | `CORNER_RADIUS` | same |
| `size/component|icon|touch/*` | `WIDTH_HEIGHT` | same |
| `size/border/*` | `STROKE_FLOAT` | same |
| `typography/size/*` · `/weight/*` · `/line-height/*` · `/letter-spacing/*` · `/family/*` | `FONT_SIZE` · `FONT_WEIGHT` · `LINE_HEIGHT` · `LETTER_SPACING` · `FONT_FAMILY` | same |
| `layout/container/*`, `layout/column` | `WIDTH_HEIGHT` | same |
| `layout/gutter` | `GAP` | same |
| `layout/breakpoint/*`, `z/*` | `[]` (no scope — not a design property) | same |
| `opacity/*` | `OPACITY` | same |
| `<component>/*` | the scopes of the semantic token it aliases | `--<prefix>-<component>-…` |
| `duration/*`, `easing/*`, `spring/*` (Timing/Easing) | Figma has no scope concept for these types; leave the default | same |
| `color/overlay/divider` | add `STROKE_COLOR` to the overlay scopes | same |
| Primitives (all) | same scopes as the semantic tokens that alias them, **and** `hiddenFromPublishing: true` so pickers in consuming files show only semantic and component tokens | `--<prefix>-primitive-…` |
| `duration/*` · `easing/*` · `spring/*` (Figma TIMING / EASING types) | **none — the Plugin API rejects `scopes` on these types** (`Cannot set scopes on this variable type`); they show `ALL_SCOPES` and that is not a finding | `--<prefix>-duration-…` |

  The WEB code syntax is the bare property name (`--ds-color-action-primary-hover`), never wrapped in `var()`.
- N5a. Component token grammar: `<component>/<property>/<variant>/<state>`; `<property>` from `background · foreground · border · shadow · padding · gap · radius · height`; `<variant>` and `<state>` exactly as the component's Figma variant values, lowercase. A component with no variants omits the segment (`divider/border/default`). **Orthogonal booleans** (03 §2.4) that change colour occupy the `<variant>` slot as `<name>` / `un<name>` when the component has no visual variant (`switch/background/checked/hover`, `switch/background/unchecked/hover`); when both exist the boolean is a fifth segment (`tabs-item/background/primary/hover/selected`). Two booleans combine in the order of `stateModel.booleans`.
- N6. Component-internal aliases are `--_<short>` and live only inside `:host`: `--_sz-md`, `--_ico-md`, `--_bw`, `--_bw-focus`, `--_rad`. Never exposed as public API.

---

## 2. Components

### 2.1 Names

| Target | Rule | Example |
|---|---|---|
| Design / Figma name | Title Case noun, singular | `Button`, `Form field`, `Data table` |
| Figma page | atomic layer | `Atoms`, `Molecules`, `Organisms`, `Templates`, `Lumen` |
| Element tag | `<prefix>-` + kebab-case | `<ds-form-field>` |
| Class | `<Prefix>` + PascalCase | `DsFormField` |
| React export | `<Prefix>` + PascalCase | `DsFormField` (also re-exported as `FormField` from the package index) |
| Folder | kebab-case, matches tag without prefix | `packages/core/src/form-field/` |
| Package | `@<scope>/tokens` · `@<scope>/core` · `@<scope>/react` · `@<scope>/motion`; `<scope>` is `kindling.config.json` → `scope`, or the prefix when there is none | `@ds/core` (scope `ds`) |

- N7. One component per folder; the folder name is the single source for every derived name.
- N8. No abbreviations in component names (`Navigation bar`, not `Navbar`; `Data table`, not `Table` if it does more than a table).
- N8a. Values of `Variant` and `State` are Title Case words in Figma and lowercase in code; values of `Size` are **words** in Figma (`Extra small · Small · Medium · Large · Extra large`) and the scale in code (`xs · sm · md · lg · xl`). A full variant name reads `Variant=Primary, Size=Medium, State=Default`. Code Connect carries the mapping.
- N9. Sub-components of a component are named `<component>-<part>`: `ds-tabs`, `ds-tabs-item`, `ds-tabs-panel`. A part is **public** or **internal**, and a public part is one of two things. A public **sub-component** is a part that is its own element: its own export, its own handoff frame, its own eight files (`ds-tabs-item`). A public **part** of a single element is anatomy a consumer may rely on and address from outside, through `::part(<name>)` or a named slot, with no export or file set of its own (`root`, `label`, `leading` and `trailing` on `ds-button`). An **internal** part is a private class or element inside the parent's module, documented in the parent's sheet, and not exposed (Button's spinner). The spec block's `parts[].public` decides whether a part is a surface consumers may rely on; whether it is a sub-component is decided by whether it is its own element. Promoting internal → public, and renaming or removing a public part or slot, is a breaking change (R22).

### 2.2 The eight files

Every component folder `packages/core/src/<name>/` contains exactly these, plus a React wrapper and a Code Connect file elsewhere:

| # | File | Purpose |
|---|---|---|
| 1 | `<prefix>-<name>.ts` | The Lit component, styles inline in `static styles` |
| 2 | `<name>.spec.json` | Output of `read-figma-component`, validated by schema |
| 3 | `<name>.stories.ts` | Storybook stories (order in §3) |
| 4 | `<name>.mdx` | Docs page for Storybook (usage, do/don't, props table) |
| 5 | `<name>.ac.md` | Acceptance criteria |
| 6 | `<name>.test.ts` | Vitest: ACs turned into tests, plus axe |
| 7 | `<name>.qa.md` | Latest QA report |
| 8 | `CHANGELOG.md` | The mini log |

Outside the folder: `packages/react/src/<Name>/<Name>.tsx` and `figma/code-connect/<name>.figma.ts`.

### 2.3 Properties

| Kind | HTML attribute | TS property | React prop | Rule |
|---|---|---|---|---|
| Enum (variant, size) | `variant="primary"` | `variant: 'primary'` | `variant="primary"` | lowercase values, no abbreviations except size scale |
| Boolean | `leading-icon` | `leadingIcon: boolean` | `leadingIcon` | attribute kebab-case, property camelCase (R11); default is always `false` |
| Text | `label="Save"` | `label: string` | `label` | — |
| Slot | `<span slot="icon">` | — | `children` / `slots` | slot names are single lowercase words |
| Event | — | `<prefix>-<verb>` | `on<Verb>` | verb in present tense: `change`, `close`, `select`, `dismiss` |

**Canonical property names** (use these; do not invent synonyms):

- `variant` — the visual alternative. Values per component, drawn from: `primary` `secondary` `tertiary` `ghost` `outline` `danger` `link`.
- `size` — `sm` `md` `lg` (`xs` only for Badge/Avatar, `xl` only for Avatar). Default `md`. The Figma default variant cannot be set by the API (it is the first combined component): the `design-figma-component` skill orders `Variant=<default>, Size=Medium, State=Default` first, the designer confirms it in the UI, and the spec block records `default` per prop.
- `disabled` — boolean; renders `aria-disabled` (R8).
- `loading` — boolean; shows spinner, blocks interaction.
- `invalid` — boolean; error state on form controls. Never `error` as a boolean (error is the message).
- `label`, `description`, `help-text`, `error-text` — text properties on form controls, in that visual order.
- `leading-icon`, `trailing-icon` — boolean flags that reveal the `leading` / `trailing` slots.
- `full-width` — boolean; fills the container's inline axis.
- `open` — boolean; visibility of Dialog, Popover, Toast, Tooltip.
- `value`, `checked`, `selected` — form state, mirroring native semantics.

### 2.4 States

Two kinds, never mixed (the *orthogonal states* rule from `figma-specsheet`):

- **Interaction states** are mutually exclusive and live in one Figma variant property named `State`: `Default`, `Hover`, `Focus`, `Active`, `Disabled`, `Loading` (Title Case in Figma, lowercase in code, `focus` = `:focus-visible`).
- **Orthogonal states** can co-occur with an interaction state or with each other, so each is its **own boolean property**: `selected`, `checked`, `invalid`, `open`, `unread`, `indeterminate`. A tab can be `selected` *and* `hover`; that is two properties, not a `Selected-hover` value.
- When two true booleans collapse to one visual, the precedence is written in the spec block (`stateModel.precedence`), never left to the builder.

Order everywhere (Figma variants, stories, ACs, QA): **default → hover → focus → active → disabled → read-only → loading**, then the orthogonal booleans in the order **selected/checked → invalid → open → other**. Only the states the component has.

---

## 3. Stories

Storybook title = atomic layer + component: `Atoms/Button`, `Molecules/Form field`, `Organisms/Dialog`, `Templates/App shell`, `Foundations/Color`, `Examples/Lumen/Dashboard`.

Story order and names, exactly:

```
Docs            ← generated from <name>.mdx
Playground      ← every property wired to controls
<Variant…>      ← one per variant, named as the variant value in Title Case: Primary, Secondary, Ghost
Small / Medium / Large      ← only if size exists
Disabled / Loading / Invalid / …   ← only the states that exist
With Icon, With Description …      ← optional composition stories, "With <thing>"
Overview        ← full matrix variants × sizes × states, both modes
```

- N10. No prefixes: `Small`, not `Size Small`; `Disabled`, not `State Disabled`.
- N11. `Playground` first, `Overview` last, always.
- N12. Story exports in code are PascalCase of the story name: `export const WithIcon`.
- N13. Real content in every story except Playground (01-principles U10).
- N13a. Docs is generated from `<name>.mdx`, never from a CSF `tags: ['autodocs']`. The two conflict — a CSF file tagged `autodocs` while an `.mdx` for the same stories also declares `<Meta of={...}/>` makes Storybook refuse to index the whole project, not just that component. `<name>.mdx` is required because Docs must carry purpose, usage, do/don't, a props table, an a11y summary and the mini log (06 §4, DoD C17) — autodocs cannot produce any of that from a CSF file alone.

---

## 4. Files and folders

| Thing | Case | Example |
|---|---|---|
| Folders | kebab-case | `form-field/` |
| TS/TSX source | kebab-case for WC, PascalCase for React | `ds-button.ts`, `Button.tsx` |
| Stories, tests, specs | kebab-case + suffix | `button.stories.ts`, `button.test.ts`, `button.spec.json` |
| Docs (Markdown/MDX) | kebab-case | `button.mdx` |
| Kickoff docs | two-digit number + kebab-case | `07-acceptance-criteria-template.md` |
| Schemas | kebab-case + `.schema.json` | `qa-report.schema.json` |
| Skills | kebab-case folder + `SKILL.md` | `.claude/skills/read-figma-component/SKILL.md` |
| Generated token files | fixed names | `tokens.css`, `theme.css`, `tokens.ts`, `typography.css`, `effects.css`, `motion.css` |

---

## 5. Git

### 5.1 Branches

```
<type>/<scope>-<short-description>
```

`feat/core-select` · `fix/tokens-letter-spacing` · `docs/kickoff-principles` · `chore/storybook-viewports`

### 5.2 Commits — Conventional Commits

```
<type>(<scope>): <imperative, lowercase, no period>
```

| Type | Use |
|---|---|
| `feat` | new component, variant, token, story |
| `fix` | behaviour or visual correction |
| `docs` | kickoff docs, MDX, README, mini log only |
| `chore` | tooling, config, deps |
| `refactor` | no behaviour change |
| `test` | tests only |
| `ci` | workflows |

| Scope | Covers |
|---|---|
| `tokens` | `packages/tokens` |
| `core` | `packages/core` |
| `react` | `packages/react` |
| `motion` | `packages/motion` |
| `storybook` | `apps/storybook` |
| `lumen` | `examples/lumen` |
| `figma` | `figma/` (Code Connect, file structure) |
| `kickoff` | `kickoff/` docs and schemas |
| `skills` | `.claude/skills` |
| `ci` | `.github` |

- N14. One concern per commit. A component build is at least three commits: `feat(core)`, `feat(react)`, `chore(storybook)` — plus `docs(core)` for the mini log if it is not in the same commit.
- N15. Breaking changes: `feat(core)!: rename button variant tertiary to ghost` and a `BREAKING CHANGE:` footer. Requires the diff + confirmation step (R22).

### 5.3 Changesets

File name is auto-generated; the body is one sentence in the designer's vocabulary: *"Button: added `ghost` variant and `loading` state."* Bump: `patch` for fixes, `minor` for additions, `major` for breaking.

---

## 6. Figma file

| Thing | Rule | Example |
|---|---|---|
| File name | `<System name> — Design System` — set by the designer or the `kickoff` skill through the UI; the Plugin API cannot rename a file | `Acme — Design System` |
| Pages | `Cover` · `Foundations` · `Atoms` · `Molecules` · `Organisms` · `Templates` · `Lumen` · `Archive` | — |
| Component set | Title Case, singular (2.1); the master lives **inside its handoff frame** (`figma-specsheet`), never loose on the page | `Button` |
| Handoff frame | as `figma-specsheet` names it; one per public component, on the component's atomic page. The page's `Inbox` section holds the **note with links** to items awaiting review and the QA preview frames, never a master | `Button — Handoff` |
| Variant properties | Title Case: `Variant`, `Size`, `State`; booleans as `Leading icon` | — |
| Frames on Lumen page | `<Screen> / <Device> / <Mode>` | `Dashboard / Mobile / Dark` |
| Sections | Title Case, one per component or foundation | `Elevation` |
| `Foundations` page | one Section per foundation, in this order, each rendered **from bound variables/styles** (never typed values): `Color · Primitives` · `Color · Semantic` (light and dark frames with explicit modes) · `Typography` · `Spacing` · `Radius` · `Size` · `Elevation` · `Opacity` · `Motion`. The sections are the Figma counterpart of the `Foundations/*` Storybook stories (05 F41); `push-to-figma` rebuilds them after a token change | `Color · Semantic` |
| Archive | anything replaced; never delete | — |

- N16. Component descriptions in Figma hold the plain-language purpose and a link to the Storybook story; `read-figma-component` copies it into the spec.
- N17. Anything on `Archive` is ignored by every skill.

---

## 7. Lumen (the example product)

- Routes: kebab-case, `/sign-in`, `/dashboard`, `/projects/new`, `/settings`.
- Pages: `examples/lumen/src/pages/<route>.tsx` in PascalCase: `SignIn.tsx`.
- Content is fictional but specific (01-principles A17); names, emails and numbers come from `examples/lumen/src/content/` so they can be swapped in one place.
