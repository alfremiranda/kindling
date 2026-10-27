---
component: input
specVersion: 0.2.0
run: "2026-10-27T22:01:00Z"
trigger: build
verdict: pass-with-improvements
automated:
  tests: 127/127
  axe: 0
  contrast: pass
  tokens: pass
  modes: pass
  devices: pass
  reducedMotion: pass
  codeConnect: pass
manual: [screen-reader, visual-matrix]
aiLook: { hits: 0, verdict: pass, codes: [] }
dod: [C7, C8, C9, C10, C11, C13, C14, C15, C17, C18, C19, C20, C22, C23, C24, C25, C26, C27, C28, C30, C31, C32, C33]
artifacts:
  - artifacts/visual-overview-light-desktop.png
  - artifacts/visual-overview-light-tablet.png
  - artifacts/visual-overview-light-mobile.png
  - artifacts/visual-overview-dark-desktop.png
  - artifacts/visual-overview-dark-tablet.png
  - artifacts/visual-overview-dark-mobile.png
  - artifacts/visual-overview-reduced-motion.png
  - artifacts/visual-playground-zoom200.png
  - artifacts/visual-playground-320.png
  - artifacts/visual-summary.json
  - artifacts/visual-number-hover-spinner.png
  - artifacts/ax-tree-all-stories.json
  - artifacts/browser-battery-input.txt
findings:
  - id: input-qa-1
    type: bug
    severity: minor
    category: ac
    source: "12 C16 · input-bld-1 · 05 R18"
    where: { story: Overview, mode: light, device: desktop }
    observed: "Overview draws 21 cells (7 states x 3 sizes). The spec matrix has 33. Not drawn: hover with a value, focus with a value, error with a value, disabled without a value (each at sm, md, lg = 12 cells). Error-with-value is the case the Figma Has value axis was added to make drawable (rubric F7), and it appears nowhere in Overview; only the second field of In A Field shows it. The computed-colour battery (24 comparisons per mode) does cover the tokens of those states, so the values are right; they are just not on the page the designer accepts the matrix from. The leading icon and clear button are also absent from Overview in every state except Filled."
    expected: "C16: Overview renders every matrix cell in both modes. input-bld-1 names Overview as its story and lists state x has-value x mode."
    repro: "Storybook › Atoms/Input › Overview; count the cells per size (7) against input.spec.json matrix (11 per size)."
    fix: "Add the four missing state x value combinations per size to Overview (a value on hover / focus / error, an empty disabled), or document in the spec why the matrix is drawn narrower. Keep each cell captioned."
    ac: [input-bld-1]
  - id: input-qa-2
    type: improvement
    category: ux
    source: "judgement · native parity (08 §5 keyboard)"
    where: { story: In A Field }
    observed: "Enter calls form.requestSubmit() with no submitter (ds-input.ts:485-489). Measured in Chromium against a native input in the same form. With a submit button: native order is change, then submit (submitter = the button); ds-input is ds-input, ds-input, submit (submitter = null), then ds-change. So the submit event arrives before ds-change, and the default button's formaction / formnovalidate / name / value are ignored. With two fields and no submit button: native does nothing (no implicit submission), ds-input submits. Disabled does not submit; read-only does, as native."
    expected: "A text input in a form behaves like a native one on Enter: commit first, submit through the form's default button, and only where the browser would submit implicitly."
    fix: "On Enter, dispatch the commit (ds-change) before submitting, call requestSubmit with the form's first submit button as the submitter when there is one, and skip the submit when the form has no submit button and more than one blocking field. The Chromium battery already proves the submit and the required / type-mismatch blocks; add the ordering and the two-field case."
  - id: input-qa-3
    type: improvement
    category: visual
    source: "judgement · builder's open item (input-log-1)"
    where: { story: Filled, mode: dark, device: desktop }
    observed: "Hover border (foreground/default) against the filled border (border/emphasis), measured from computed colours: 1.36:1 in light, 1.13:1 in dark. Hovering a filled input in dark mode changes the border by about one percent of luminance range; it is visible only as a hairline brightening. Hover on an empty field was not measured. No SC applies (hover is not a required indicator; the border is 9.2:1 / 13.0:1 on the background)."
    expected: "A hover state a user can perceive in both modes."
    fix: "Design call for the designer: either accept it, or make border/emphasis one step weaker than foreground/default in dark, or add a second hover cue (a fill step). Not a code change until decided."
  - id: input-qa-4
    type: improvement
    category: visual
    source: "input.spec.json stateModel.precedence[0] · input-int-15"
    where: { story: Disabled, mode: light, device: desktop }
    observed: "A disabled input that has keyboard focus draws input/border/focus, not input/border/disabled: computed border rgb(17, 90, 169) against the disabled token rgb(173, 177, 184), with the 3 px ring on top. The rule .root:has(input:focus-visible):not(.is-invalid) (specificity 0,3,1) outranks .root.is-disabled (0,2,0). The precedence says disabled wins over every other state; input-int-15 lists value, hover, error and read-only but not focus, so the AC does not catch it. The code comment says the ring staying visible is intended (R8, focus survives)."
    expected: "Either the border stays disabled and only the ring shows, or the spec says a focused disabled input takes the focus border."
    fix: "Designer to rule. If the border should stay disabled, add :not(.is-disabled) to the focus-border rule and add focus to input-int-15; if not, reword precedence[0] and input-int-15 in the spec."
  - id: input-qa-5
    type: improvement
    category: visual
    source: "judgement · code comment ds-input.ts:227"
    where: { story: Types, mode: light, device: desktop }
    observed: "type=number shows the browser's own spin buttons on hover, beside the clear button (see artifacts/visual-number-hover-spinner.png). The CSS comment at ds-input.ts:227 says the number spinners would be a second set of controls, but only ::-webkit-search-cancel-button and ::-webkit-search-decoration are hidden. The spinners are not focusable and not in the accessibility tree, so this is cosmetic. Figma draws no spinner."
    expected: "The code does what its comment says, or the spec says spinners stay."
    fix: "Hide ::-webkit-inner-spin-button and ::-webkit-outer-spin-button and set -moz-appearance: textfield, or delete the sentence from the comment and record the choice. Arrow-key stepping is native and unaffected."
  - id: input-qa-6
    type: improvement
    category: motion
    source: "judgement · input-trn-1 · select-trn"
    where: { story: Hover }
    observed: "Input declares no transition (input-trn-1, verified: transition and animation are 0s / none with reduced motion on and off). Select animates border-color over duration/fast (ds-select.ts:158-160). Side by side in one form the two controls change border differently on hover and focus. The builder noted this and followed the Input 08 block."
    expected: "One hover feel across form controls, or a recorded reason for the difference."
    fix: "Designer to choose: add the border-color transition to Input (and keep it under the reduced-motion token), or remove it from Select at the next Select change. Input-trn-1 is correct as written for the block as it stands."
    ac: [input-trn-1]
  - id: input-qa-7
    type: improvement
    category: a11y
    source: "08 §5 screen reader · 12 C29"
    observed: "There is no input.sr.json, so verify-sr.mjs has nothing to run for Input once the live VoiceOver layer is released. The accessibility tree through Chromium is clean (below) but what VoiceOver says is unrecorded."
    expected: "A scenario file with must / mustNot phrases, Field's as the reference: Tab into a labelled input, Tab to Clear and activate it (focus returns to the input), a filled input in a Field in error, a disabled input."
    fix: "Write input.sr.json before the held layer is run. Suggested mustNot: group, a second 'Email' for the host, 'invalid data' before submit."
---

# Input — QA report

**Verdict: pass-with-improvements.** One minor bug (Overview does not draw every matrix cell) and six improvements, two of which are design calls for the designer (qa-3 hover contrast in dark, qa-4 what a focused disabled input shows). No blocker or major. Two layers did not run: live VoiceOver (held by the designer) and the live-site smoke (the commit is not deployed).

Commit under test: `999d30b` (local; `origin/main` is `99cebcd`). Run on macOS, headless Chromium 153 via Playwright, built Storybook served from `storybook-static`. No speech was produced and no macOS setting was touched.

## Layers

| Layer | Result |
|---|---|
| 1 Static | pass |
| 2 Accessibility tree and behaviour (Chromium) | pass |
| 3 Visual matrix, zoom, reflow, reduced motion | pass (qa-1 minor) |
| 4 Screen reader (VoiceOver, Guidepup) | not run (held for the designer); no `input.sr.json` exists (qa-7) |
| 5 Live site smoke | not run (commit not deployed; the Chrome tools are present) |

### 1 Static — pass

- `bun run typecheck --force` 12/12, `bun run build --force` 6/6, `bun run test --force` 12/12 (core 500 tests, figma drift 34, storybook test-runner 74 + story runtime + the batteries). `cd packages/core && bunx vitest run src/input`: 127/127.
- Schemas (Ajv 2020-12, run here): `input.spec.json` valid; `input.ac.md` valid, `counts` 53 / 43 / 10 equal the list; mini log `input-log-1` valid; the previous Select, Field and Button reports valid.
- Spec vs the recorded Figma values (`figma/code-connect/figma-properties.json`): the 5 properties and options of component set 294:1822 match the spec (Size x 3, State x 6, Has value false / true, Leading icon, Clear button, Text). The matrix has 33 entries with 33 distinct `figmaNode` ids: 3 sizes x (5 states x 2 values + Read-only with a value). **I cannot read Figma from this session (no Figma tools), so the 33 ids were not checked against 294:1822 itself**; that needs a session with the Figma MCP. Drift by date is indeterminate: `figma.readAt` is `2026-10-27T21:43:37Z`, the recording is dated `2026-10-27` with no time.
- Code Connect Tier 1: `bunx figma connect parse` finds one Input connection (node 294-1822 to `packages/react/src/Input/Input.tsx`); the drift test passes. Tier 2 (`publish --dry-run`) needs a token and seat: not run.
- Rule checks: no colour literal and no raw `px` in `static styles` except `min(0px, …)` in the extender and the `@media (min-width: 1280px)` breakpoint (a media query cannot read a custom property; documented in the source and the same as Select) (K1, R2, R5); tokens `--ds-input-*` plus semantic ones, no primitive (K2); `aria-disabled`, no native `disabled` in the rendered DOM (K3, tested live); `min-height` on `.root`, vertical padding 0 (K4); `leading-icon` kebab-case (K5); events `ds-input` / `ds-change` / `ds-clear`, `bubbles` and `composed` (K6); eight files present, changeset present. The React wrapper (`createComponent`, three events mapped) typechecks and builds; **no test renders it**, so C12 is not asserted (same as Select).

### 2 Accessibility tree and behaviour — pass

- Builder's battery `verify-input-browser.mjs`: 42/42. Select 57/57, Field 57/57, Button 85/85, story runtime 80 entries 0 failures. Log kept at `artifacts/browser-battery-input.txt`.
- **My own full-tree sweep** (`artifacts/ax-tree-all-stories.json`): all 14 Input stories x light and dark, the whole tree from the root via CDP `Accessibility.getFullAXTree`, with `lib/ax-tree.mjs` rules plus my own. Every story passes: exactly one focusable named node per control (1 for the single-input stories, 2 for Filled, 7 for Types, 3 for In A Field, 24 for Overview = 21 inputs + 3 clear buttons); no ancestor repeats a name or description; no host carries `aria-label`, `aria-invalid`, `aria-disabled` or `aria-description`; no focusable node without a name; `invalid` is exposed only on textboxes and only in the stories that set it (Error 1, In A Field 1, Overview 3). In A Field in the real tree: `textbox "Email", description "We only use it to send the receipt."` and `textbox "Email", description "Enter an email like ana@company.com.", invalid`, the inner input carrying `aria-required="true"` and `aria-invalid="true"`, plus `button "Clear"`. Tab path per story equals the number of controls and then leaves; no trap (In A Field: input, input, Clear, out; Shift+Tab reverses).
- Probed by hand in Chromium: **clear button** by Space and Enter empties the value, returns focus to the native input, removes itself from the tree, and fires `ds-clear`, `ds-input`, `ds-change` once each (the tree afterwards is just the textbox). **Disabled**: Tab lands on it, `insertText`, select-all + Delete and Backspace leave `value` and the inner text at "ana", the next Tab leaves, Enter does not submit, nothing is submitted for it. **Read-only**: focusable, selectable, no clear, Enter submits as native. **Escape** clears a `type=search` field (value "", `ds-input` fired once, clear button gone) and leaves `type=text` alone. **Enter** submits from inside the shadow root; see qa-2 for how it differs from a native input.
- Hit area (F28), measured with `elementFromPoint` at 390, 834, 1279 and 1280 px: sm and md reach 44 px on tablet and mobile (and at 1279), lg stays 48, and at 1280 nothing is extended. The builder's 2 px fix holds (my probe overcounts each result by one pixel at its edge; the numbers match 44 / 44 / 48 / none once corrected).
- axe: 0 violations on every Input story in light and dark (battery, real contrast).
- Contrast, computed from the rendered token values (WCAG formula): light / dark. Placeholder on fill 6.54 / 10.23; value 12.52 / 14.67; read-only value on read-only fill 11.65 / 11.65; default border 4.64 / 7.66; filled border 9.21 / 13.03; hover 12.52 / 14.67; error 7.18 / 10.49; read-only border on its fill 4.32 / 6.08 and on the page 4.64 / 7.66; focus ring on `background/default`, `/subtle`, `/muted` 6.57, 6.11, 5.43 light and 10.81, 8.58, 6.32 dark; icon 6.54 / 10.23. Disabled text and border on the disabled fill 1.70 / 1.67 (exempt as an inactive component, `aria-disabled` present, K3). All thresholds met.
- Keyboard keys in `a11y.keyboard`: Tab / Shift+Tab, printable characters, Enter and Space on clear, Escape (search only): all confirmed.
- Console: no errors or page errors during the battery.

### 3 Visual matrix, zoom and reflow — pass, one minor finding

`node apps/storybook/scripts/verify-visual.mjs input`: 9/9 clear, 0 px horizontal overflow, no running animation under reduced motion. I looked at all nine images.

- Overview light and dark at desktop (1440), tablet (834), mobile (390): every cell is legible, borders and fills match their tokens (disabled is a muted fill with a grey border and dimmed text, error a red border, read-only a light fill with a grey border, filled adds a clear x at the inset). The 3 px focus ring with its background gap is not clipped in any cell, in either mode, and the ring in dark is a pale blue that reads clearly. At tablet and mobile the grid collapses to two columns and then one, with no clipping or overlap. The only visual issue is qa-1 (cells not drawn).
- `visual-playground-320.png`: the label and the input fit with no horizontal scroll. `visual-playground-zoom200.png` (640 px at 2x): text and the control scale together, nothing clipped.
- `visual-overview-reduced-motion.png`: identical to the default capture, as expected for a component with no motion (verified with the battery: transition 0s, animation none, both preferences).
- The placeholder in the Overview cells is a realistic email at 6.5:1, so an empty "default" cell and a filled one differ mainly by text colour and the clear x. That is the Figma convention and passes; mentioned because the matrix is the designer's acceptance point.
- Text spacing (SC 1.4.12) was not tested properly: an injected page stylesheet cannot reach the shadow root's own `line-height`, and I did not run a user stylesheet.

## Anti-"AI look" (01 §4)

0 hits, judged from the rendered Overview in both modes: no gradients, glass, glow or decorative shadow; the radius is the `control` role; hover is a token border change with no transform; the focus ring is the house double ring.

## Layers not run

- **Screen reader (VoiceOver, Guidepup): not run (held for the designer).** `verify-sr.mjs` was not run and `npx @guidepup/setup` was not touched. No scenario file exists for Input (qa-7). Listed under `manual`.
- **Live site smoke: not run (commit not deployed).** `origin/main` has no Input in the deployed Storybook.
- Firefox, WebKit and NVDA: not run (platform; only Chromium was used for the behaviour checks, including form-associated-element behaviour).

## Manual — left for the designer

- **screen-reader**: Safari + VoiceOver and Chrome + VoiceOver on Playground, Filled (Tab to Clear and activate it: does focus return to the field and is the field announced?), In A Field in error; and the same in NVDA / Firefox if a Windows machine is at hand. Held layer.
- **visual-matrix**: Overview x light / dark x desktop / tablet / mobile are in `artifacts/`. Note qa-1 (12 cells not drawn) and the two design calls qa-3 and qa-4 when accepting.

## Not checked

The 33 Figma variant ids against component set 294:1822 (no Figma tools in this session); Code Connect Tier 2; the React wrapper's runtime behaviour; Firefox and Safari; autofill, IME and a real mobile keyboard; text spacing with a user stylesheet (SC 1.4.12); 400 % zoom; `forced-colors`; the form-state restore callback; the pairing with `ds-field`'s counter (not built yet); two inputs closer than 12 px (the F28 extenders would overlap; the Field gaps in the stories are larger).
