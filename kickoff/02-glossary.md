---
title: Glossary
kindling_doc: 02
status: draft
audience: agents
last_reviewed: 2026-09-02
---

# Glossary

> **Status: draft — first full version.** The vocabulary is the contract between the designer and the agent. Add a row before you use a term that is not here.

Kindling speaks **design first**. When a concept has a design name, a Figma name and a code name, agents use the design name in conversation, in docs and in the mini log, and the code name only inside code. Where the names differ, say both the first time: *"the `size` variant (the `size` attribute in code)"*.

---

## 1. How to use this table

- G1. In replies, summaries, ACs, QA reports and mini logs: use the **Design term** column.
- G2. In source, stories, commit messages and file names: use the **Code term** column.
- G3. When reading or writing Figma: use the **Figma term** column and map it explicitly.
- G4. If a term you need is missing, add it here in the same task (keep the table alphabetical inside each section).
- G5. Never invent a fourth name. One concept, three names maximum.

---

## 2. Vocabulary

### System and structure

| Design term | Figma term | Code term | Definition | Example |
|---|---|---|---|---|
| **Atom** | Component (single) | `packages/core/src/<name>/` | Smallest usable piece; cannot be split without losing meaning. | Button, Input, Icon, Badge |
| **Molecule** | Component (composed of atoms) | same folder layout | A small group of atoms working as one unit. | Form field = Label + Input + Help text |
| **Organism** | Section / composed component | same folder layout | A distinct, self-contained section of an interface. | Navigation bar, Dialog, Data table |
| **Template** | Frame with layout grid, no real content | `packages/core/src/templates/` or story | Page-level skeleton: where things go, not what they say. | App shell, Auth layout |
| **Page** (Lumen screen) | Frame with real content | `examples/lumen/src/pages/` | A template filled with real content. Exists only in Lumen. | Dashboard, Settings |
| **Foundation** | Variables + Styles pages | `packages/tokens/` | The non-component layer: color, type, spacing, elevation, motion, layout. | — |
| **Design system** | Library file | the repo | Foundations + components + rules + docs, versioned together. | Kindling copy named by the designer |
| **Prefix** | — | `prefix` in `kindling.config.json` | The namespace the designer chose; every generated name derives from it. | `ds`, `acme` |

### Tokens

| Design term | Figma term | Code term | Definition | Example |
|---|---|---|---|---|
| **Token** | Variable | CSS custom property / TS constant | A named design decision with a value. | `color/action/primary/default` |
| **Primitive** | Variable in `Primitives` collection | `--<prefix>-primitive-*` (the CSS variable is never read by component code; a component *token* may alias a primitive only as a confirmed mode-invariant exception) | A raw value with no meaning yet. | `color/blue/600`, `spacing/16` |
| **Semantic token** | Variable in `Semantic` collection | `--<prefix>-*` | A primitive given a purpose. What components use. | `color/foreground/muted` |
| **Component token** | Variable in the `Component` collection | `--<prefix>-<component>-*` | Third tier: a per-component knob, aliasing a semantic token (or, as a confirmed exception, a primitive). What component code consumes first. | `button/background/primary/hover` |
| **Internal alias** | — | `--_name` inside `:host` | A private shorthand for a token inside one component's styles. Not a tier, not public. | `--_sz-md` |
| **Emphasis ramp** | the five `background`/`foreground` variants | `subtle · muted · default · strong · inverse` | The ordered set of emphasis levels every surface and text color is expressed in. | `color/foreground/muted` |
| **Disabled foreground** | `foreground/disabled` | `--<prefix>-color-foreground-disabled` | The one foreground role outside the ramp: text/icons of inactive controls, intentionally below 3:1 (05 §2.2, F12a). | `button/foreground/secondary/disabled` |
| **Overlay** | `color/overlay/*` variable | `--<prefix>-color-overlay-*` | A transparent semantic color for layers on unknown or varied backgrounds (hover wash, scrim, glass). Built from `alpha` primitives. | `color/overlay/hover` |
| **Opacity token** | `opacity/*` Number variable bound to layer opacity | `--<prefix>-opacity-*` (0–1) | Dims a whole non-text layer; distinct from an alpha colour, which tints a fill. | `opacity/dim` |
| **Alpha primitive** | `color/alpha/*` variable (transitional, 05 F16g) | `--<prefix>-primitive-color-alpha-*` | A base color at a fixed opacity step. Never consumed by components directly. Replaced by *color alias + opacity variable* once the API exposes color-variable opacity. | `color/alpha/black/8` |
| **Mode-invariant** | — | `modeInvariant: true` in spec | A component token whose value is deliberately the same in every mode (aliases a primitive). Needs designer confirmation. | brand color on a logo |
| **Alias** | Variable referencing another variable | `var(--…)` | A token whose value is another token. | Semantic → Primitive |
| **Mode** | Variable mode | `[data-theme]` / `[data-device]` attribute | A set of values a collection can switch between. | `light`, `dark`, `desktop` |
| **Collection** | Variable collection | a source JSON file | A group of variables that share modes. | `Primitives`, `Semantic`, `Component`, `Layout`, `Motion` |
| **Style** | Text / Effect / Fill style | generated CSS class or property | Multi-value decisions Figma cannot hold in a variable. | `typography/body-md`, `elevation/2` |
| **Token sync** | Export | `sync-figma-tokens` skill | Figma → `packages/tokens/source/*.json` → build. | — |
| **Token build** | — | `bun run build` in `packages/tokens` | Source JSON → `tokens.css`, `theme.css`, `tokens.ts`, `typography.css`, `effects.css`, `motion.css`. | — |
| **Missing token** | — | `needsToken` flag in spec | A value the design needs that no semantic token provides. Blocks the build (R4). | — |

### Components

| Design term | Figma term | Code term | Definition | Example |
|---|---|---|---|---|
| **Component** | Main component | `<prefix>-<name>` element / `<Prefix><Name>` React | A reusable, tokenised piece of UI with a spec, stories, ACs, QA and a log. | `<prefix>-button` |
| **Instance** | Instance | element in a page or story | One use of a component. | `<ds-button variant="primary">` |
| **Variant** | Variant property (value) | attribute value | A named visual alternative of the same component. | `variant="primary" \| "secondary" \| "ghost"` |
| **Property** | Component property | attribute / prop | A knob on the component: variant, size, boolean, text, instance-swap. | `size`, `leading-icon`, `label` |
| **Size** | `size` variant property | `size` attribute | The height class of a component, from `size/component/*` tokens. | `sm`, `md`, `lg` |
| **State** | `state` variant property or interactive state | CSS pseudo-class or attribute | How the component looks in response to interaction or data. | rest, hover, focus-visible, active, disabled, loading, error |
| **Rest** | `state=Default` | no pseudo-class | The component doing nothing. | — |
| **Focus ring** | Focus state | `:focus-visible` outline | The visible indicator that keyboard focus is here. Uses `size/border/focus`. | — |
| **Slot** | Instance-swap or nested text | `<slot>` | A place where the consumer puts their own content. | default slot, `icon` slot |
| **Handoff frame** | the `figma-specsheet` frame around the master | — | Thirteen-section documentation frame in Figma (anatomy, modes, variants, sizes, states, tokens, spec block, a11y, content, do/don't, changelog). Created and audited by `figma-specsheet`. | `Button — Handoff` |
| **Spec block** | `08 · Spec` text layer (YAML) | parsed into `<name>.spec.json` | The human-written half of the spec Figma cannot express: props, parts, state model, a11y, events, behaviour, flags. | — |
| **Spec** | the handoff frame + canvas | `<name>.spec.json` | Everything the agent needs to build the component; produced by `read-figma-component` from the handoff frame. | — |
| **Part** | sub-component in the set | `<prefix>-<component>-<part>` or a private class | A piece of a component. A **sub-component** is a part that is itself a component (its own element, export and sheet). A **public part** of one element is a `::part()` name or named slot consumers may address, with no export of its own. `internal` parts are neither. | Tab inside Tabs; `label` on Button |
| **Flag** (spec) | `flags:` in the spec block | `flags[]` in spec JSON | A known gap the spec admits to, with severity and code (e.g. `primitive-justified`). Never resolved by Read, only reported. | — |
| **Story** | — | `<name>.stories.ts` export | One rendered example in Storybook. | `Playground`, `Primary`, `Overview` |
| **Playground** | — | first story | The story with every property wired to controls. | — |
| **Overview** | — | last story | The matrix of variants × sizes × states. | — |
| **Acceptance criteria (ACs)** | — | `<name>.ac.md` | Observable, testable statements the component must satisfy. | "Given focus, when Space is pressed, then…" |
| **QA report** | — | `<name>.qa.md` | Findings from checks: bugs, improvements, a11y, AI-look. | — |
| **Mini log** | — | `CHANGELOG.md` in the component folder | The human-readable history of the component. | — |
| **Wrapper** | — | `packages/react/src/<Name>/` | The React component that renders the Web Component and forwards props and events. | `Button.tsx` |
| **Code Connect** | Dev Mode code snippet | `figma/code-connect/<name>.figma.ts` | The mapping that shows the real code for a Figma component in Dev Mode. | — |

### Layout and devices

| Design term | Figma term | Code term | Definition | Example |
|---|---|---|---|---|
| **Device** | `Layout` collection mode | breakpoint / `[data-device]` | One of the three target form factors. | desktop, tablet, mobile |
| **Breakpoint** | Frame width preset | `@media (min-width)` / container query | The width at which layout rules change. | see `10-multidevice.md` |
| **Viewport** | Frame size | Storybook viewport | The visible area being designed or tested. | — |
| **Density** | Spacing mode (optional) | spacing tokens | How tightly things are packed. | comfortable, compact |
| **Touch target** | — | `min-width/min-height` on the hit area | The area that accepts a tap; ≥ 24 px, ideally 44 px. | — |
| **Safe area** | — | `env(safe-area-inset-*)` | Screen edges reserved by the device (notch, home bar). | — |

### Motion

| Design term | Figma term | Code term | Definition | Example |
|---|---|---|---|---|
| **Transition** | Smart animate / prototype transition | CSS `transition` | State A → state B on the same element. | hover color change |
| **Animation** | Prototype interaction | WAAPI / Motion preset | A choreographed sequence, possibly across elements. | Dialog enter |
| **Duration** | Timing variable (`Motion` collection) | `duration/*` token → `ms` | How long a motion takes. | `duration/fast` = 120 ms |
| **Easing** | Easing variable (bezier) | `easing/*` token → `cubic-bezier()` | The speed curve of a motion. | `easing/standard` |
| **Spring** | Easing variable (spring preset or custom bounce) | `spring/*` token → library spring | A physics-based easing; no CSS equivalent, so code uses the motion library. | `spring/gentle` |
| **Preset** | — | `@<prefix>/motion` export | A named, reusable motion. | `enter`, `exit`, `emphasis` |
| **Reduced motion** | — | `prefers-reduced-motion` | The user's request for less movement; every motion has a reduced version. | — |

### Process

| Design term | Figma term | Code term | Definition | Example |
|---|---|---|---|---|
| **Kickoff** | — | `kickoff` skill | The interview that names and configures a new system. | — |
| **Sync** | — | `sync-figma-tokens` | Bring Figma tokens and styles into code. | — |
| **Read** | — | `read-figma-component` | Turn a Figma component into a spec. | — |
| **Build** | — | `build-figma-component` | Turn a spec into the eight files. | — |
| **QA** | — | `qa-component` | Run checks and write the report. | — |
| **Push** | — | `push-to-figma` | Update Figma from code. | — |
| **Drift** | — | diff between spec and code/Figma | Figma and code disagree. Found by Read or Push; resolved by the designer. | — |
| **Definition of done (DoD)** | — | `12-definition-of-done.md` | The checklist that decides "finished". | — |
| **Changeset** | — | `.changeset/*.md` | The versioning note for a package change. Not the mini log. | — |
| **Breaking change** | — | major bump | A change that makes existing instances stop working or look different without opt-in. | renamed variant |

---

## 3. Terms to prefer

Use the left column; the right column only inside code or when pairing.

| Say | Not |
|---|---|
| variant | modifier, flavour, type, kind |
| state | status (status is a *content* concept, e.g. a status badge) |
| property | prop, attribute, arg (unless in code) |
| token | variable (unless talking about Figma specifically), CSS var |
| mode | theme (a theme is a *set* of mode values; "light mode", not "light theme") |
| device | breakpoint (the device is the intent; the breakpoint is the implementation) |
| component | widget, element, control |
| story | example, demo |
| spec | ticket, requirements |
| the designer | the user, the client, the stakeholder |

## 4. Terms to avoid entirely

- "Pixel-perfect" — say *matches the spec*; the spec has tolerances.
- "Just" / "simply" — never describe work to the designer this way.
- "Legacy", "hack", "workaround" in docs — describe what it is and why it exists.
- "AI-generated" as a quality label — the QA report says *ai-look* with the specific pattern id.
