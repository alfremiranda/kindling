---
title: Accessibility and QA
kindling_doc: 08
status: draft
audience: agents
last_reviewed: 2026-09-02
---

# Accessibility and QA

> **Status: draft — first full version.** WCAG 2.2 AA is the floor (AGENTS.md R14). This document is the checklist `qa-component` runs, the manual passes it asks for, and the report it writes. Every finding cites a success criterion (SC) by number and name, with a link, so the designer can read the rule, not just the verdict.

Reference: WCAG 2.2 — https://www.w3.org/TR/WCAG22/ · Understanding docs — https://www.w3.org/WAI/WCAG22/Understanding/ · APG patterns — https://www.w3.org/WAI/ARIA/apg/patterns/

---

## 1. What QA is

`qa-component` runs after Build and after every change to a component. It does four things, in order, and writes one report:

1. **Automated checks** — tests from the ACs, axe on every story, token and contrast validation, both modes, three devices.
2. **Rule checks** — the checklist in §2 (WCAG), §3 (Kindling rules), §4 (anti-"AI look").
3. **Manual passes** — the four passes in §5, performed by the agent where it can (keyboard, zoom, reduced motion, screenshots) and listed for the designer where it cannot (screen reader on real AT).
4. **Report** — `<name>.qa.md`, validated by `kickoff/schemas/qa-report.schema.json`, with bugs, improvements and a verdict.

- Q1. QA never fixes. It reports; fixes are separate tasks that go through the normal loop (and the mini log). Exception: an automated formatting fix with no visual or behavioural effect.
- Q2. A component is not done with an open `bug` of severity `blocker` or `major` (12-definition-of-done).
- Q3. A finding without an SC or rule id is not a finding; it is an opinion, and it goes under `improvement` with `source: judgement`.

---

## 2. WCAG 2.2 AA checklist — by success criterion

Only the SCs a component library can affect. Each row: how the agent checks it, and what passes.

### Perceivable

| SC | Name | Check | Pass |
|---|---|---|---|
| 1.1.1 | Non-text Content | every icon, spinner, avatar image | decorative icons `aria-hidden`; meaningful ones have a name; icon-only controls have `aria-label` |
| 1.3.1 | Info and Relationships | form controls, groups, tables, lists | label ↔ control association (`for`/`id` or `aria-labelledby`); groups use `fieldset`/`role=group`; tables use real `th` |
| 1.3.2 | Meaningful Sequence | DOM order vs visual order | Tab order matches reading order; no `order`/`flex-direction: reverse` that breaks it |
| 1.3.5 | Identify Input Purpose | inputs for personal data | `autocomplete` token present where applicable |
| 1.4.1 | Use of Color | status, invalid, selected, links in text | a second cue exists: icon, text, underline, border, weight |
| 1.4.3 | Contrast (Minimum) | every text/background pair, both modes | ≥ 4.5:1 (≥ 3:1 for ≥ 24 px or ≥ 18.66 px bold); alpha composited (05 F16b) |
| 1.4.4 | Resize Text | 200 % browser zoom | nothing clipped or overlapping; units are `rem`/`em` for type |
| 1.4.10 | Reflow | 320 px width / 400 % zoom | no horizontal scroll except data tables and code |
| 1.4.11 | Non-text Contrast | borders, focus rings, icons, state indicators | ≥ 3:1 against adjacent colors |
| 1.4.12 | Text Spacing | override line-height 1.5, spacing 0.12em, word 0.16em, paragraph 2em | no loss of content |
| 1.4.13 | Content on Hover or Focus | tooltips, popovers | dismissible (Esc), hoverable (pointer can move onto it), persistent until dismissed |

### Operable

| SC | Name | Check | Pass |
|---|---|---|---|
| 2.1.1 | Keyboard | every interaction | reachable and operable by keyboard alone; matches `a11y.keyboard` in the spec |
| 2.1.2 | No Keyboard Trap | dialogs, menus, editors | focus can always leave (Esc, Tab out, close control) |
| 2.1.4 | Character Key Shortcuts | single-key shortcuts | none, or only when the component has focus, or remappable |
| 2.2.1 | Timing Adjustable | toasts, auto-dismiss | auto-dismiss ≥ 5 s, pausable on hover/focus, or persistent for errors |
| 2.2.2 | Pause, Stop, Hide | loops, spinners, carousels | anything moving > 5 s can be paused |
| 2.3.1 | Three Flashes | any animation | nothing flashes > 3×/s |
| 2.3.3 | Animation from Interactions | all motion | disabled or reduced under `prefers-reduced-motion` (R16) |
| 2.4.3 | Focus Order | composite components, dialogs | logical order; dialogs trap and return focus |
| 2.4.4 | Link Purpose | links, "Read more" | the accessible name says where it goes |
| 2.4.6 | Headings and Labels | labels, headings inside components | descriptive, not "Input" |
| 2.4.7 | Focus Visible | every focusable | visible indicator on `:focus-visible` in both modes |
| 2.4.11 | Focus Not Obscured (Minimum) | sticky bars, toasts | focused element not fully hidden by other content |
| 2.4.13 | Focus Appearance | focus ring | ≥ 2 px thick (`size/border/focus` = 3 px), ≥ 3:1 change, background gap (05 F13a) — AAA, adopted as house rule |
| 2.5.1 | Pointer Gestures | drag, swipe, pinch | single-pointer alternative exists |
| 2.5.2 | Pointer Cancellation | press interactions | action on `up`, not `down`; cancellable |
| 2.5.3 | Label in Name | visible label vs accessible name | accessible name contains the visible text |
| 2.5.7 | Dragging Movements | sliders, reorder | keyboard or button alternative |
| 2.5.8 | Target Size (Minimum) | every target | ≥ 24×24 CSS px; house rule 44 on tablet/mobile (R17, F28) |

### Understandable

| SC | Name | Check | Pass |
|---|---|---|---|
| 3.2.1 | On Focus | focusing a control | no context change |
| 3.2.2 | On Input | changing a value | no automatic submit/navigation unless announced |
| 3.2.6 | Consistent Help | help affordances | same place, same order across screens (Lumen) |
| 3.3.1 | Error Identification | invalid state | error text present, associated (`aria-describedby`), `aria-invalid` |
| 3.3.2 | Labels or Instructions | inputs | visible label; placeholder is never the label |
| 3.3.3 | Error Suggestion | validation | error text says how to fix |
| 3.3.7 | Redundant Entry | multi-step forms (Lumen) | previously entered data is prefilled or selectable |
| 3.3.8 | Accessible Authentication (Minimum) | sign-in (Lumen) | no cognitive test; paste allowed; password managers work |

### Robust

| SC | Name | Check | Pass |
|---|---|---|---|
| 4.1.2 | Name, Role, Value | every component | role from the APG pattern in the spec; name computed; state exposed (`aria-expanded`, `aria-selected`, `aria-checked`, `aria-disabled`, `aria-invalid`, `aria-busy` for loading) |
| 4.1.3 | Status Messages | toasts, live validation, loading | `role=status`/`alert` or `aria-live`, without moving focus |

- Q4. Shadow DOM: names and relationships that cross the shadow boundary are verified in the test (`aria-labelledby` cannot cross it; use `aria-label`, `ElementInternals`, or slot the label in). This is the most common WC-specific failure and is checked explicitly.
- Q5. Form controls use `ElementInternals` (form-associated custom elements) so native `label`, `form` submission, validation and `autocomplete` work — SC 1.3.1, 1.3.5, 3.3.1.

---

## 3. Kindling rule checks

Beyond WCAG, QA verifies the house rules that CI cannot fully see:

| Id | Check | Rule |
|---|---|---|
| K1 | no literal visual values in `static styles` | R2 |
| K2 | component tokens used where they exist; no primitives | R1 |
| K3 | `aria-disabled="true"` (not native `disabled`) is present **in the rendered DOM** whenever the component is in its disabled state — checked via 07 I-f's AC, not by code review alone | R8 |
| K4 | `min-height` on inner element, no vertical padding | R10 |
| K5 | kebab-case boolean attributes | R11 |
| K6 | events `<prefix>-<verb>`, `bubbles + composed`; React wrapper cleans up listeners | R12 |
| K7 | both modes rendered and screenshot-compared for every Overview cell | R18 |
| K8 | three devices rendered; touch target extension on tablet/mobile | R19, F28 |
| K9 | reduced-motion mode renders with zero transforms | R16 |
| K10 | the eight files exist and the spec validates | R13 |
| K11 | every AC with `testable: true` has a test; every `false` has a manual line | AC2 |
| K12 | story order and names per 03 §3; real content outside Playground | N10–N13 |
| K13 | mini log has an entry for this change | R23 |
| K14 | Code Connect Tier 1 passes (parse finds one connection per component; drift test); Tier 2 dry-run passes where a token and a seat exist | W14 |

K3 is the durable guard for F12a's disabled-text contrast exemption, not an advisory style preference: the exemption belongs to the *element*, not the token, and a checker (axe-core's `color-contrast` rule included) only grants it to an element that actually carries `aria-disabled="true"` or native `disabled` — a disabled-looking element that merely uses `foreground/disabled` without the attribute is a real, unflagged-by-color-alone 1.4.3 failure, not an exempt one. This is why 07 I-f is required, not optional, for every component with a disabled state: it's the one AC that actually renders the component and asserts the attribute is present, rather than trusting that using the right token implies the right markup. A hand-authored Foundations story is not generated through this pipeline and gets no automatic AC — if a story renders "looks disabled" styling, it needs the attribute added by hand for the same reason a component needs it.

---

## 4. Anti-"AI look" pass

Run `01-principles.md` §4 against the component's Overview story and, for organisms and templates, against a rendered example. Record each hit as `category: ai-look`, `code: A<n>`. Three or more hits → `ai-look: fail` (finding severity `major`). Also record the UX baseline (§3 of 01) misses as `category: ux`, `code: U<n>`.

---

## 5. Manual passes

The agent performs what it can with a headless browser and screenshots; the rest is listed for the designer under `manual` in the report with exact steps.

| Pass | Agent does | Designer does |
|---|---|---|
| **Keyboard** | tabs through every story; records the focus path; presses every key in `a11y.keyboard`; checks Esc/trap on overlays | reviews the recorded path for surprises |
| **Screen reader** | asserts the full accessibility tree (role, name, state; one named focusable node per control, no ancestor repeating a name or description) per story; **drives real VoiceOver in Safari and in Chrome through Guidepup** against the component's `<name>.sr.json` scenarios and checks what it *says* (macOS, local only, never CI) | what the agent marks `not run` (Guidepup not set up on the machine) and NVDA / Firefox, which have no runner here: a 5-minute pass on Playground and Overview |
| **Zoom and reflow** | renders at 200 % and at 320 px; screenshots | glances at the screenshots |
| **Reduced motion** | renders with the media feature forced; asserts no transforms | — |
| **Modes and devices** | screenshot matrix: Overview × {light, dark} × {desktop, tablet, mobile} | looks at the matrix — this is the visual QA moment |
| **Real content** | swaps in the long-string and RTL examples from the spec's `content` | — |

- Q6. The screenshot matrix is attached to the report (`artifacts/`), and the designer's visual QA is recorded as a mini-log entry when they accept or reopen.
- Q6a. The agent produces the matrix, the zoom and 320 px captures (`verify-visual.mjs`) and looks at every image; the designer keeps the visual acceptance of the matrix. The screen-reader pass is the agent's: the designer sees it in the report (the spoken phrases are saved in `artifacts/sr-<browser>-<scenario>.txt`) and does the part the agent could not run.

---

## 6. The report — `<name>.qa.md`

Front-matter validated by `qa-report.schema.json`; body is readable Markdown. Findings are `bug` (the component violates a rule, AC or SC) or `improvement` (it passes, but could be better). Severity for bugs only.

```yaml
---
component: button
specVersion: 1.0.0
run: "2026-09-02T14:10:00Z"   # quoted: YAML would otherwise parse it as a Date
trigger: build                 # build | change | scheduled | manual
verdict: fail                  # computed (Q8): pass | pass-with-improvements | fail
automated: { tests: 36/36, axe: 0, contrast: pass, tokens: pass, modes: pass, devices: pass, reducedMotion: pass, codeConnect: pass }
manual: [screen-reader]        # passes left for the designer
aiLook: { hits: 1, verdict: pass, codes: [A13] }
dod: [C15, C17, C24, C28, C31] # definition-of-done items this run asserted
artifacts: [artifacts/button/overview-matrix.png]
findings:
  - id: button-qa-1
    type: bug
    severity: major                # blocker | major | minor
    category: a11y                 # a11y | rule | ac | ai-look | ux | drift | visual | motion | responsive | content
    source: "SC 2.4.7 Focus Visible"
    link: https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html
    where: { story: Ghost, mode: dark, device: desktop }
    observed: "Focus ring composites to 2.6:1 on background/default in dark."
    expected: "≥ 3:1 (SC 1.4.11) — 05 F13a."
    repro: "Storybook › Atoms/Button › Ghost › toggle dark › Tab to the button."
    fix: "Ring uses action/primary/focus with the background gap (F13a); re-check."
    ac: [button-a11y-4]
  - id: button-qa-2
    type: improvement
    category: ux
    source: "01 U8"
    observed: "Loading state gives no announcement."
    expected: "aria-busy=true and a visually hidden 'Loading' status (SC 4.1.3)."
    fix: "Add aria-busy and a status region inside the shadow root."
---
```

- Q7. `severity`: `blocker` = cannot be used by some users (keyboard trap, no name, contrast < 3:1, target < 24 px); `major` = violates an AC/SC but has a workaround; `minor` = cosmetic or edge-case.
- Q8. `verdict` is computed: any `blocker`/`major` bug → `fail`; only `minor` or improvements → `pass-with-improvements`; nothing → `pass`.
- Q9. Every `bug` lists the ACs it maps to; a bug with no AC means the ACs are incomplete — QA adds a `proposedAc` line and `07` is regenerated.
- Q10. Improvements are the backlog. They are not silently implemented; the designer picks.
- Q11. Findings for screens (Lumen) use the same schema with `component: lumen/<screen>`.

---

## 7. Automation map

| Layer | Tool | Runs on |
|---|---|---|
| Unit + a11y tree + keyboard | Vitest + `@open-wc/testing` + Testing Library user-event | every AC with `testable: true` |
| axe | `axe-core` via Storybook test runner | every story, both modes |
| Contrast + token validation | token build (`sync-figma-tokens` validation, 04 §5) | every sync and CI |
| Visual matrix | Storybook test runner screenshots (Playwright) | Overview × modes × devices; diffed against the last accepted run |
| Zoom / reflow | Playwright viewport + zoom | Playground |
| Reduced motion | Playwright `emulateMedia` | Playground + overlays |
| Code Connect | Tier 1: `figma connect parse` + drift test (tokenless). Tier 2: `figma connect publish --dry-run` (opt-in; token + Dev/Full seat) | CI |
| Full accessibility tree | `scripts/lib/ax-tree.mjs` through a CDP session: one named focusable node per control, no ancestor repeating a name or description, nothing exposed as invalid before its state | every story, in each component's browser battery; also CI |
| Screen reader | Guidepup + real VoiceOver in real Safari and Chrome, `verify-sr.mjs <name>` against `<name>.sr.json` (the matcher is tested in CI by `verify-sr-match.mjs`) | macOS, local, after every component build or fix; never CI |
| Live-site smoke | Claude in Chrome (`mcp__claude-in-chrome__*`) against the deployed Storybook | when the session has the tools; otherwise `not run` |
| Lumen screens | Playwright + axe per route | Phase 6 |

- Q12. CI runs the automated layer on every PR and blocks on `fail`. Manual passes are recorded by the designer in the mini log, not by CI.
- Q13. A test that cannot express an AC is a reason to mark the AC `testable: false`, never a reason to weaken the AC.
- Q14. After every component build or fix the `component-qa` subagent (`.claude/agents/component-qa.md`, skill `qa-component`) runs the layers above and writes `<name>.qa.md`; its verdict goes into the bus report. A `fail` verdict means stop and report, not push. It never edits component code.
- Q15. A layer that cannot run on the machine ends `not run (reason)`, never silently skipped and never a failure: no macOS or no Guidepup set-up for the screen reader (`verify-sr.mjs` exits 3), no Chrome extension for the live-site smoke. Set-up that changes macOS permissions (`npx @guidepup/setup`) is the designer's to run, once; an agent never runs it.
