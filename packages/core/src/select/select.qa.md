---
component: select
specVersion: 0.2.0
run: "2026-09-21T16:05:00Z"
trigger: build
verdict: pass-with-improvements
automated:
  tests: 117/117
  axe: 0
  contrast: pass
  tokens: pass
  modes: pass
  devices: pass
  reducedMotion: pass
  codeConnect: skipped
manual: [screen-reader, visual-matrix, keyboard-review, zoom-review]
aiLook: { hits: 0, verdict: pass, codes: [] }
dod: [C7, C8, C9, C10, C11, C14, C15, C17, C18, C19, C20, C22, C23, C25, C26, C27, C30, C31, C32, C33]
findings:
  - id: select-qa-1
    type: improvement
    category: rule
    source: "judgement · build request"
    observed: "The build request said the options go through the default slot. In Chromium 153 slotted options project nothing into a native select, so a slot renders an empty control. ds-select clones the host's option / optgroup children into the shadow select and keeps them in sync with a MutationObserver. The consumer API is the one asked for (options as children of the element); only the mechanism differs."
    expected: "The guardrail names a mechanism that works."
    fix: "Reword the guardrail wherever it says the options are slotted (component-guardrails and 07's slot pattern) to say the children are mirrored, and why. Cost of mirroring: a one-frame delay after a child changes, and option elements the consumer holds a reference to are not the ones the user sees."
    ac: [select-cmp-2]
    where: { file: "packages/core/src/select/ds-select.ts" }
  - id: select-qa-2
    type: improvement
    category: ac
    source: "select-int-2 · SC 2.4.7"
    observed: "The criterion said the focus ring is drawn on keyboard focus and not on a mouse click. A native select matches :focus-visible after a mouse click in Chromium 153, so the ring appears on click exactly as on a plain <select>. Suppressing it would need a script-side pointer heuristic that the platform does not need for any other control."
    expected: "The criterion describes behaviour the component can guarantee."
    fix: "Reworded to parity with a plain select (checked in the browser run: same outline as a bare select after a click). If the designer wants no ring on click, that is a design decision with a script cost; say so and it is a small change."
    ac: [select-int-2]
    where: { story: Focus }
  - id: select-qa-3
    type: improvement
    category: a11y
    source: "SC 3.3.1 · SC 4.1.2"
    observed: "Two criteria in the spec need ds-field, which is not built: aria-describedby pointing at the error message (a11y.states), and the label association as it will really be made (the stories use a real <label for> in Playground and aria-label elsewhere). The component sets aria-invalid and takes its name from label-for or aria-label, but nothing yet exercises the pair."
    expected: "An invalid select is announced with its message."
    fix: "Add the pairing test when ds-field is built; until then it is a manual step in the screen-reader pass."
    ac: [select-a11y-2]
  - id: select-qa-4
    type: improvement
    category: a11y
    source: "08 §5 · C24"
    observed: "Escape closing the open list, and the announcement of the list itself, were not checked. Under Playwright the native popup cannot be closed with Escape, and a plain <select> behaves identically, so a failing check would say nothing about ds-select."
    expected: "Every key in a11y.keyboard is confirmed."
    fix: "Left as a manual keyboard-review (with the screen-reader pass). Space opens and Tab closes are covered automatically."
    ac: [select-a11y-6]
  - id: select-qa-5
    type: improvement
    category: rule
    source: "W13-W14 Code Connect dry-run"
    observed: "select.figma.ts is a v2 template (Label to label, Size to sm/md/lg, State deliberately unmapped) with four Select cases in the drift test, green locally; `figma connect parse` runs in the CI figma job, and Dev Mode rendering is not verifiable on this plan."
    expected: "Code Connect Tier 1 passes for Select in CI."
    fix: "Confirm on the CI run for this commit; a Dev/Full seat is needed to see the snippet in Dev Mode."
  - id: select-qa-6
    type: improvement
    category: drift
    source: "11 §5"
    observed: "Figma `12 · Changelog` on the Select handoff frame (220:1201) does not carry this build's headline, and no document-component step exists to push it."
    expected: "The Figma changelog headline matches CHANGELOG.md's latest entry (11 §5, C35)."
    fix: "Push the select-log-3 headline once document-component exists."
    drift: { kind: screen, figma: "220:1201 · 12 · Changelog", code: "packages/core/src/select/CHANGELOG.md", proposed: "Add the select-log-3 headline to Figma's changelog block.", breaking: false }
---

# Select — QA report

**Verdict: pass-with-improvements.** No blockers or majors. Six improvements are open below; qa-1 and qa-2 are judgement calls that changed what a document says, and the designer should read them.

## Automated

- **Unit tests** — 117/117 (`cd packages/core && bunx vitest run src/select`; 265 in `@ds/core`). One `describe` per testable criterion id in `select.ac.md`. happy-dom has no layout, no `:hover`, no `@media` and no ElementInternals, so styling criteria are asserted against the token references in `static styles`, cross-checked with the real `tokens.css` / `motion.css` and with `select.spec.json` (exactly the 12 `select/*` tokens, no more, no fewer), and ElementInternals is a stub that records what the component sends it. It was mutation-tested with 21 mutations (native `disabled` in place of `aria-disabled`, the key block removed, Enter or Tab wrongly blocked, hover and disabled tokens swapped, a raw colour, the label sync removed, `ds-change` fired when unchanged, while disabled and non-composed, `delegatesFocus` off, the breakpoint moved, `aria-invalid` removed, the form value not cleared when disabled, the extender opening a disabled select, mousedown and input not swallowed, the ring offset removed). All are caught except one that is equivalent: dropping `syncControlState(); return;` from the disabled branch of `handleChange` changes nothing observable, because the value has just been reverted and the equality guard on the next line returns anyway. Removing the whole branch is caught.
- **Contrast (SC 1.4.3, 1.4.11)** — pass. Placeholder and value text ≥ 4.5:1 on the fill, default / hover / focus / error borders ≥ 3:1 against `background/default`, the chevron ≥ 3:1 on the fill, in light and dark. Disabled is exempt (inactive component) and checked to stay inside the 1.5–3:1 "reads as disabled" band (F12a). Focus ring ≥ 3:1 against `background/default`, `/subtle` and `/muted` in both modes.
- **Tokens (R1, R2, R5)** — pass. No colour literal, no raw `px` outside the `calc(… * 1px)` wrapper, no primitive token; every `var()` fallback equals the value the token build emits.
- **axe** — 0 violations, twice: in happy-dom on 8 configurations × 2 modes, and in real Chromium on all 11 stories × 2 themes with real layout and real colour contrast.
- **Full repo, forced (no cache)** — `bun run typecheck --force` 12/12, `bun run build --force` 6/6, `bun run test --force` 12/12; `@ds/figma` drift test 26/26; storybook test-runner 12 suites / 49 tests; story runtime "53 entries checked · 0 failures".

## Real browser (Chromium via Playwright, built Storybook, 55 checks, all pass)

`apps/storybook/scripts/verify-select-browser.mjs`, run from the storybook `test` script (exit codes of all four batteries are combined, checked by feeding it a failing fourth). Mutation-tested against the built bundle: native `disabled` fails 6 checks, the key block removed fails 1, the hover token pointed at the default fails 3, the label sync removed fails 4.

One defect was found by CI, not locally: the axe step waited a fixed 80 ms after each story loaded, but Storybook's a11y addon runs its own axe pass in the story iframe shortly after render, and axe-core refuses to start while another run is in flight. On a fast laptop the wait was enough; on the CI runner the harness crashed with "Axe is already running". `CPU_THROTTLE=4 node scripts/verify-select-browser.mjs` reproduces it; the step now waits for the addon's pass and retries on the collision, and the battery passes at 1×, 4× and 8× throttle. Button's battery has the same shape and passes at 6× throttle, so it is not known to be affected.

- **Computed colours equal the tokens** for background, border, text and chevron in default, filled, error and disabled, in both modes, and on real `:hover` and Tab focus.
- **Focus** — Tab lands on the inner select, the ring is `3px solid` in `color/action/primary/focus` with a `3px` offset, error plus focus keeps the error border and draws the ring, and a mouse click draws the same outline as a bare `<select>` (select-qa-2).
- **Sizes** — heights, inline padding, gap and chevron size from tokens; width independent of the chosen value; a long option is clipped inside the control; Overview has no horizontal overflow at 320 px.
- **Options** — options and optgroups mirrored, the placeholder is a hidden disabled first option, options added or removed later appear.
- **`ds-change`** — one event per real change, none on re-selecting the current option, none while disabled.
- **Disabled (R8)** — `aria-disabled="true"`, no native attribute, keeps keyboard focus (Tab lands, next Tab leaves), Space / Enter / Alt+ArrowDown / arrows / type-ahead / Home / End neither open the list nor change the value, a click focuses without opening.
- **Form** — `name` submitted, `required` blocks and clears, reset restores the initial value, a disabled select is not submitted.
- **Accessible name** — from `<label for>` (its text is copied), from `aria-label`, never from the placeholder, and it follows edits to the label text.
- **Hit area (F28)** — at 390, 800 and 1400 px: `sm` and `md` extended to 44 on tablet and mobile, `lg` never, nothing extended at 1400.
- **Reduced motion** — with `prefers-reduced-motion: reduce` forced, the hover transition duration is `0s`; the chevron never animates.

## Anti-"AI look" (01 §4)

0 hits, judged from the rendered Overview in light and dark. No gradients, glass or glow; the radius is the `control` role; hover is a token border change with no transform; the disabled cell is dimmed, not blurred.

## Manual — left for the designer

- **screen-reader** — VoiceOver or NVDA on Playground: is the select announced with its label, "dimmed" when disabled, "invalid" when in error; how the open list reads.
- **keyboard-review** — Escape closes the open list (select-qa-4).
- **visual-matrix** — Overview × light/dark × desktop/tablet/mobile. Desktop light and dark were looked at; tablet and mobile captures were not taken.
- **zoom-review** — a real 200 % browser zoom. Checked here only as the viewport-width equivalent.

## Not checked

`figma connect parse` and Dev Mode rendering (select-qa-5), whether Figma's changelog carries this build's headline (select-qa-6), the React wrapper's runtime behaviour (it typechecks and builds; no test renders it, `createComponent` being the same call Icon and Button use, so C12 is not asserted), the platform's FACE handling of a disabled form-associated custom element (only Chromium was run), and the pairing with `ds-field` (select-qa-3).
