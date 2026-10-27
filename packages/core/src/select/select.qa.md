---
component: select
specVersion: 0.2.0
run: "2026-10-27T22:35:00Z"
trigger: change
verdict: pass-with-improvements
automated:
  tests: 141/141
  axe: 0
  contrast: pass
  tokens: pass
  modes: pass
  devices: pass
  reducedMotion: pass
  codeConnect: pass
manual: [screen-reader, visual-matrix, keyboard-review]
aiLook: { hits: 0, verdict: pass, codes: [] }
dod: [C7, C8, C9, C10, C11, C14, C15, C17, C18, C19, C20, C22, C23, C25, C26, C27, C30, C31, C32, C33]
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
  - artifacts/visual-filled-vs-empty-light.png
  - artifacts/visual-filled-vs-empty-dark.png
  - artifacts/visual-text-zoom-100.png
  - artifacts/visual-text-zoom-200.png
  - artifacts/select-computed-measurements.txt
  - artifacts/keyboard-select-playground.txt
  - artifacts/ax-tree-all-stories.json
  - artifacts/browser-battery-select.txt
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
  - id: select-qa-7
    type: bug
    severity: minor
    category: ac
    source: "12 C16 · select-bld-1 · 05 R18"
    where: { story: Overview, mode: light, device: desktop, file: "packages/core/src/select/select.stories.ts" }
    observed: "select.stories.ts was not touched by d3886e7, so Overview still draws 6 cells per size (default, hover, focus, filled, disabled, error: 18 ds-select, read from the DOM in both modes) against the 30 cells of the spec matrix (3 sizes x 5 states x has-value false / true). Missing: hover, focus and error with a value, a disabled with no value, and nothing shows hover on a filled select at all (Hover story and Overview hover are both empty). The cells carry no captions, so in the PNGs the hover cell cannot be told from the default one except by its darker border, and 'filled' from 'hover' by the text. select-bld-1 (status: changed) names Overview and lists state x has-value x mode. Same shape as input-qa-1, which Input fixed in d17958b; there Overview now has 33 captioned cells."
    expected: "C16: Overview renders every matrix cell in both modes; select-bld-1 lists has-value in its given. 30 cells per mode, each readable without its caption (compare input-qa-12)."
    repro: "Storybook › Atoms/Select › Overview; count ds-select (18) against select.spec.json matrix (30, 15 with booleans: [has-value])."
    fix: "Add a has-value twin of every state in Overview (hover and focus forced, error with a value, disabled with and without), captioned like Input's, with a placeholder text that differs from the chosen value. Add Hover with a value to the story plan or draw it only in Overview."
    ac: [select-bld-1]
  - id: select-qa-8
    type: improvement
    category: ac
    source: "08 Q13 · select.spec.json stateModel.precedence[1] (has-value AND hover renders hover)"
    where: { file: "apps/storybook/scripts/verify-select-browser.mjs" }
    observed: "The new precedence row (has-value AND hover renders hover) holds in the browser: I measured a real mouse hover on a filled md select, border rgb(66, 69, 74) before and rgb(46, 49, 52) during in light (rgb(226, 229, 232) to rgb(240, 242, 243) in dark), both equal to select/border/hover, and the same for focus, error and disabled on a filled select (artifacts/select-computed-measurements.txt). But no check in the battery or the unit suite asserts it. The battery's hover check runs on an empty select and its filled cells are read at rest; select-bld-1 and select-int-3 assert the filled rule as source text only. The outcome depends on source order (select.is-filled and select:hover have the same specificity and hover comes second, ds-select.ts:165-173), which is what the comment says and what nothing tests. Read, not mutated: a swap of the two blocks would pass both suites."
    expected: "Each row of stateModel.precedence has a check that fails when it breaks (08 Q13)."
    fix: "In the battery: on a filled select, real hover equals select/border/hover, Tab focus equals select/border/focus, error equals select/border/error, disabled equals select/border/disabled, in both modes. Add a unit assertion that the select.is-filled rule precedes select:hover in static styles."
    ac: [select-int-3]
  - id: select-qa-9
    type: improvement
    category: visual
    source: "judgement · same as input-qa-3 · builder's note in spec precedence"
    where: { story: Filled, mode: dark, device: desktop }
    observed: "Open, designer's call. Hover border (foreground/default) against the filled border (border/emphasis), from computed colours of the rendered controls: 1.36:1 in light (rgb(46, 49, 52) on rgb(66, 69, 74)) and 1.13:1 in dark (rgb(240, 242, 243) on rgb(226, 229, 232)). Both borders against the page: filled 9.21:1 / 13.03:1, hover 12.52:1 / 14.67:1, so no success criterion is at stake. In the dark Overview the hover and filled cells cannot be told apart by eye (artifacts/visual-filled-vs-empty-dark.png); in light the step is a hairline. The same pair makes the new empty-versus-filled step small too: filled against default border is 1.99:1 light, 1.70:1 dark, with the text colour doing most of the work. Select and Input share the tokens, so one decision covers both."
    expected: "A hover state a user can perceive on a filled control in both modes."
    fix: "Designer: accept it, or make border/emphasis one step weaker than foreground/default in dark, or add a second hover cue (a fill step). Not a code change until decided."
  - id: select-qa-10
    type: improvement
    category: ac
    source: "select-bld-8 · 08 Q13"
    where: { file: "packages/core/src/select/select.test.ts" }
    observed: "select-bld-8 is asserted against the source text of the stylesheet (the custom properties and the three font declarations) and the spec's bindings; no Chromium check reads the computed font. I measured it: at sm the inner select is Inter 14px / 20px line height / weight 400, at md and lg 16px / 24px / 400, each equal to a reference element carrying .ds-type-body-sm or .ds-type-body-md (family, weight, size, line height and letter spacing all equal), and the option elements inherit the same font; min-height stays the token (32 / 40 / 48; rendered height 32 / 40 / 48, with and without a value; clientHeight 30 / 38 / 46 equals scrollHeight, so no clipping). At 200 % text size (root 32 px) the controls grow with the text (sm 42, md 50, lg 50 px) and nothing clips (artifacts/visual-text-zoom-200.png). The battery's size check (sizes, padding, chevron) still passes with the new line height, as it should."
    expected: "A criterion about how the text renders is asserted on the rendered text."
    fix: "Add to the battery: computed font-size, weight and line-height of the inner select at sm, md, lg equal the body-sm / body-md token values, and the rendered height still equals size/component/*."
    ac: [select-bld-8]
  - id: select-qa-11
    type: improvement
    category: motion
    source: "judgement · input-qa-6 · input-trn-1 · select-trn"
    where: { story: Hover }
    observed: "Open, designer's call, builder's own open item (select-log-8). Select animates border-color over duration/fast (ds-select.ts:158-160; the battery re-measured it as 0s under reduced motion) and Input, by its 08 block, has none. With the filled border and the hover step now shared, the two controls differ only in how the change arrives."
    expected: "One hover feel across form controls, or a recorded reason for the difference."
    fix: "Designer to choose: add the transition to Input or remove it from Select at the next change."
  - id: select-qa-12
    type: improvement
    category: drift
    source: "AGENTS R3 / 12 C34 · select-log-8 (spec edited without a recorded Read)"
    where: { file: "packages/core/src/select/select.spec.json" }
    observed: "Not verifiable from this session (no Figma tools): the spec's 30 matrix ids (15 new 314:xxxx ids for the has-value cells) were not checked against component set 214:1255. figma.readAt is 2026-10-27T21:00:00Z, a round time, and figma/code-connect/figma-properties.json is dated 2026-10-27 with no time, so drift by date is indeterminate; that recording does list Has value false / true and the five State options the spec states, and the 30 ids are distinct (30 cells, 15 with booleans). select-log-8 does not say whether Read was run or the spec was edited by hand. Separately, behavior[0] still says the options 'are projected', which select-qa-1 settled as mirrored (the bus ruling says the text is fixed at the next Read pass)."
    expected: "The spec is a parse of the Figma 08 · Spec block, not a hand edit (08 Q2 / 12 C34); behavior[0] describes the mechanism used."
    fix: "At the next Read pass of Select (the Cowork re-audit of the handoff is announced in the bus) regenerate the spec from the block and record that it was a Read; the projected wording goes with it."
    drift: { kind: screen, figma: "214:1255 · Select component set, 30 variants", code: "packages/core/src/select/select.spec.json", proposed: "Regenerate select.spec.json from the Figma 08 · Spec block at the next Read pass.", breaking: false }
---

# Select — QA report

## This run — component-qa, 2026-10-27, trigger change, commit 5862e96 (change under test: d3886e7)

Independent of the builder; nothing in the component, stories, tests, specs, tokens, CI or kickoff was edited. macOS, headless Chromium 153 through Playwright, the Storybook built by `bun run build --force` and served locally. `bun run test --force` serves on the fixed port 6007 (free at the time); every other step used its own free port. No speech was produced, VoiceOver was not started, Guidepup setup and macOS settings were not touched.

**Verdict: pass-with-improvements.** The change does what it says: the filled border, the body text styles at each size, the new hover and disabled aliases, and nothing else moved. One minor bug (select-qa-7: Overview was not updated and draws 18 of the 30 matrix cells) and five improvements. No blocker, no major. select-qa-9 (hover against filled contrast, 1.36:1 light and 1.13:1 dark) is a designer call shared with Input (input-qa-3).

| Layer | Result |
|---|---|
| 1 Static | pass |
| 2 Accessibility tree and behaviour (Chromium) | pass |
| 3 Visual matrix, zoom, reflow, reduced motion | pass (select-qa-7 minor; select-qa-9 design call) |
| 4 Screen reader (VoiceOver, Guidepup) | not run (held for the designer) |
| 5 Live site smoke | not run (commit not deployed: local, `origin/main` is `99cebcd`; the Chrome tools are present) |

### 1 Static — pass

- `bun run typecheck --force` 12/12, `bun run build --force` 6/6, `bun run test --force` 12/12: `@ds/core` 502 tests, figma drift 34, tokens, motion and docs-kit green; Storybook test-runner 74/74, story runtime 80 entries 0 failures, Button 85/85, **Select 57/57** (was 55), Field 57/57, Input 49/49, screen-reader matcher 17/17. `cd packages/core && bunx vitest run src/select`: **141/141** (was 117). The Select battery log is `artifacts/browser-battery-select.txt`.
- Schemas (Ajv 2020-12 with formats, run from outside the repo): `select.spec.json`, `select.ac.md` (counts 49 / 37 / 12 equal the list), the new front matter of this file, all eight mini-log entries (`select-log-1` to `select-log-8`, plus the one I add) and the Field, Button and Input reports validate.
- Rule checks on d3886e7: the stylesheet change is three custom properties per size and three font declarations; no colour literal, no raw `px`, tokens by name (`--ds-typography-*-body-*`, `--ds-select-border-filled`), no primitive; `label-md` no longer appears. The comment on source order (default, filled, hover, error, focus, disabled) matches the order of the rules. Spec: 13 `select/*` token paths equal the 13 `--ds-select-*` names in the stylesheet (test asserts it); `typography.bindings` sm / md / lg is body-sm / body-md / body-md. The changeset `input-component-and-shared-borders.md` names the Select change (R23).
- Spec against Figma: **not verifiable here (no Figma tools)**, see select-qa-12. What I could check: the 30 matrix ids are distinct, 15 carry `booleans: [has-value]`, and `figma/code-connect/figma-properties.json` records the Select properties as Size x 3, State x 5 and Has value false / true, equal to the spec. `figma.readAt` (2026-10-27T21:00:00Z) against the recording (2026-10-27, no time): indeterminate.
- Code Connect Tier 1: `figma connect parse` finds Select (`select.figma.ts` to `packages/react/src/Select/Select.tsx`, Size mapped, State and Has value deliberately unmapped); drift test passes. Tier 2 needs a token and seat: not run.

### 2 Accessibility tree and behaviour — pass

- **Full-tree sweep of my own** (`artifacts/ax-tree-all-stories.json`): the 11 Select stories and the 12 Field stories (each slots a real `ds-select`), light and dark, 46 of 46 clean. The whole tree from the root via CDP `Accessibility.getFullAXTree` and the `lib/ax-tree.mjs` rules, plus a real Tab walk: focusable named nodes equal the Tab stops equal the controls (1 per single-control story, 2 in the two Form Submit stories, 18 in Select Overview, 15 in Field Overview); no ancestor repeats a name or description; no unnamed focusable node; no `aria-*` on any `ds-select` host (and none on `ds-field`); `invalid` appears only on the combobox and only where a story sets it (Error 1, Overview 3 = the error cells, Field Error 1, Field Overview 3), never in Required, Form Submit or any story that is not in error; Tab leaves the page after the last control, no trap.
- **axe**, my own run scoped to `#storybook-root` with real layout and contrast: 0 violations on all 23 stories in both modes; the battery's own pass (11 Select stories x 2 themes) also 0. (Unscoped, axe reports landmark, heading and region rules on the Storybook iframe page itself, which is not the component.)
- **The change, measured in the browser** (`artifacts/select-computed-measurements.txt`):
  - *Border.* Empty is `select/border/default` (light rgb(109, 114, 121), dark rgb(173, 177, 184)); with a value it is `select/border/filled` (rgb(66, 69, 74) / rgb(226, 229, 232), equal to `color/border/emphasis`). Real mouse hover on a filled select: `:hover` true and the border becomes `select/border/hover` (rgb(46, 49, 52) / rgb(240, 242, 243), equal to `color/foreground/default`). Tab focus on a filled select: `:focus-visible`, border `select/border/focus`, 3px ring in `color/action/primary/focus`. Error with a value stays the error border, also under hover; disabled with a value stays `select/border/disabled` (equal to `color/foreground/disabled`: rgb(173, 177, 184) / rgb(98, 102, 108)), also under hover. All in both modes.
  - *Text.* Inner select, sm: Inter 14px, line height 20px, weight 400, letter spacing normal; md and lg: 16px / 24px / 400. Each equals a reference element with `.ds-type-body-sm` / `.ds-type-body-md` on family, weight, size, line height and letter spacing; the option elements inherit the same. The old style was label/md 14px / 17px / weight 500, so the value is lighter and, at md and lg, larger. Placeholder and value use the same style; only the colour differs.
  - *Height.* `min-height` equals `size/component/sm|md|lg` (32 / 40 / 48) and the rendered height is the same with and without a value; no `min-height` on `:host`, vertical padding 0; `clientHeight` equals `scrollHeight` (30 / 38 / 46), so the larger line height clips nothing. At 200 % text size (root 32px) the controls grow with the text (42 / 50 / 50 px) and descenders (gjpqy) are not cut (`artifacts/visual-text-zoom-200.png`).
  - *Contrast* from computed colours: value text on the page 12.52 / 14.67 (light / dark), placeholder 6.54 / 10.23, filled border 9.21 / 13.03, hover border 12.52 / 14.67, default border 4.64 / 7.66; all above 4.5 and 3. Hover against filled: **1.36:1 light, 1.13:1 dark** (select-qa-9). Filled against default border: 1.99 / 1.70. Disabled stays exempt.
- **Nothing else moved**: Field + Select (Field battery 57/57, the 12 Field stories in the sweep), the option list (native popup; the options carry the control's colours and the body font), the F28 extender (the battery's 9 checks at 390, 800 and 1400 px pass: sm +6, md +2, lg none, none at 1400; a tap on the extender focuses and opens), `ds-change` once per change, disabled keeps focus and blocks the list, form participation, accessible name. The 17-line change to `ds-select.ts` touches only fonts and the filled border; the diff was read in full.
- **Keyboard** (`artifacts/keyboard-select-playground.txt`, both modes): Tab lands on the inner select with `:focus-visible` and the focus border; type-ahead (`c`) selects Canada, fires `ds-change` once and switches the text colour and, on leaving, the border to filled; Space opens the native list; Tab closes it and leaves; Alt+ArrowDown and Enter on a focused select behave as the platform does; Tab again leaves, no trap. On macOS, headless Chromium opens the popup on ArrowDown and does not change the value from a closed select; the same sequence on a bare `<select>` beside it gives identical results, so ArrowUp, ArrowDown, Home and End are at parity with a plain select but their effect on the value cannot be confirmed headless. Escape is left for the manual pass (select-qa-4).
- Console: no errors or page errors during the battery.

### 3 Visual matrix, zoom and reflow — pass, one minor finding

`node apps/storybook/scripts/verify-visual.mjs select`: 9/9 clear, 0 px horizontal overflow, no running animation under reduced motion. I looked at all nine images and at my own filled-versus-empty and text-zoom captures.

- **Overview desktop (1440), light and dark.** Three groups, sm / md / lg, six cells each (five on the first row, error wrapping to a second), no captions. Everything is legible, nothing clipped. The filled cell (4th) has the visibly darker border and the darker value text beside the grey placeholder; hover (2nd, forced) and focus (3rd, ring with its gap, pale blue in dark) are right; error is red (pale red in dark), disabled a muted fill with dimmed text and chevron. In dark, the forced-hover empty cell and the filled cell have near-identical borders (select-qa-9). **Only 18 of the 30 matrix cells are drawn** (select-qa-7).
- **Tablet (834)**: two rows of three per size, no clipping or overlap. **Mobile (390)**: one column, all 18 stacked, ring not clipped at the page edge, the chevron aligned at the inset.
- **Filled against empty** (`visual-filled-vs-empty-light.png`, `-dark.png`; sm, md, lg, then error with a value and disabled with a value): at every size the value reads one weight lighter than the old label style and larger at md and lg; the chevron stays centred on the text; padding is unchanged; the filled border reads clearly darker than the empty one in light, and about one step lighter in dark.
- `visual-playground-320.png`: label and 240px control fit, no horizontal scroll. `visual-playground-zoom200.png` (640px at 2x): scaled together, nothing clipped. `visual-overview-reduced-motion.png`: identical to the default capture.
- Anti-"AI look" (01 §4): 0 hits. No gradients, glass or glow; radius is the control role; hover is a token border change with no transform.
- Not tested: text spacing (SC 1.4.12), a real 400 % zoom, `forced-colors`.

## Layers not run

- **Screen reader (VoiceOver, Guidepup): not run (held for the designer).** `verify-sr.mjs` was not started. Select's scenarios (Field's Required, Form Submit and Form Submit Fallback cover the Select-in-Field path) are unchanged by this diff, which touches no markup or ARIA.
- **Live site smoke: not run (commit not deployed).** The Chrome tools are present, but 5862e96 and d3886e7 are local and the deployed Storybook does not carry the change.
- Firefox, WebKit, NVDA: not run (platform).

## Manual — left for the designer

- **screen-reader**: the held layer; Playground and Field in error, both modes.
- **visual-matrix**: the nine PNGs are in `artifacts/`. Accept after select-qa-7 is fixed (the matrix is incomplete) and with select-qa-9 in mind.
- **keyboard-review**: Escape closing the open list, and the arrow keys changing the value inside the native popup (select-qa-4).

## Not checked

The 30 Figma variant ids against component set 214:1255 (no Figma tools); Code Connect Tier 2; the React wrapper at runtime; Firefox and Safari rendering; text spacing and `forced-colors`; mutation testing of the new assertions (select-qa-8 and select-qa-10 are by reading, not by mutation, because I do not edit the component); the hover-on-filled cell in Storybook (it does not exist, select-qa-7), measured on my own fixture instead.

---

## Previous run — component-qa, 2026-09-21T16:05Z, trigger build

Kept as recorded: verdict pass-with-improvements, 117/117 tests, findings select-qa-1 to select-qa-6 (all still listed in the front matter above; qa-1 and qa-2 were accepted in the bus (to-code, Select build review), qa-4 stays manual, and qa-3, qa-5 and qa-6 were not re-examined by this run beyond the Code Connect parse). Headings are demoted one level.

**Verdict: pass-with-improvements.** No blockers or majors. Six improvements are open below; qa-1 and qa-2 are judgement calls that changed what a document says, and the designer should read them.

### Automated

- **Unit tests** — 117/117 (`cd packages/core && bunx vitest run src/select`; 265 in `@ds/core`). One `describe` per testable criterion id in `select.ac.md`. happy-dom has no layout, no `:hover`, no `@media` and no ElementInternals, so styling criteria are asserted against the token references in `static styles`, cross-checked with the real `tokens.css` / `motion.css` and with `select.spec.json` (exactly the 12 `select/*` tokens, no more, no fewer), and ElementInternals is a stub that records what the component sends it. It was mutation-tested with 21 mutations (native `disabled` in place of `aria-disabled`, the key block removed, Enter or Tab wrongly blocked, hover and disabled tokens swapped, a raw colour, the label sync removed, `ds-change` fired when unchanged, while disabled and non-composed, `delegatesFocus` off, the breakpoint moved, `aria-invalid` removed, the form value not cleared when disabled, the extender opening a disabled select, mousedown and input not swallowed, the ring offset removed). All are caught except one that is equivalent: dropping `syncControlState(); return;` from the disabled branch of `handleChange` changes nothing observable, because the value has just been reverted and the equality guard on the next line returns anyway. Removing the whole branch is caught.
- **Contrast (SC 1.4.3, 1.4.11)** — pass. Placeholder and value text ≥ 4.5:1 on the fill, default / hover / focus / error borders ≥ 3:1 against `background/default`, the chevron ≥ 3:1 on the fill, in light and dark. Disabled is exempt (inactive component) and checked to stay inside the 1.5–3:1 "reads as disabled" band (F12a). Focus ring ≥ 3:1 against `background/default`, `/subtle` and `/muted` in both modes.
- **Tokens (R1, R2, R5)** — pass. No colour literal, no raw `px` outside the `calc(… * 1px)` wrapper, no primitive token; every `var()` fallback equals the value the token build emits.
- **axe** — 0 violations, twice: in happy-dom on 8 configurations × 2 modes, and in real Chromium on all 11 stories × 2 themes with real layout and real colour contrast.
- **Full repo, forced (no cache)** — `bun run typecheck --force` 12/12, `bun run build --force` 6/6, `bun run test --force` 12/12; `@ds/figma` drift test 26/26; storybook test-runner 12 suites / 49 tests; story runtime "53 entries checked · 0 failures".

### Real browser (Chromium via Playwright, built Storybook, 55 checks, all pass)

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

### Anti-"AI look" (01 §4)

0 hits, judged from the rendered Overview in light and dark. No gradients, glass or glow; the radius is the `control` role; hover is a token border change with no transform; the disabled cell is dimmed, not blurred.

### Manual — left for the designer

- **screen-reader** — VoiceOver or NVDA on Playground: is the select announced with its label, "dimmed" when disabled, "invalid" when in error; how the open list reads.
- **keyboard-review** — Escape closes the open list (select-qa-4).
- **visual-matrix** — Overview × light/dark × desktop/tablet/mobile. Desktop light and dark were looked at; tablet and mobile captures were not taken.
- **zoom-review** — a real 200 % browser zoom. Checked here only as the viewport-width equivalent.

### Not checked

`figma connect parse` and Dev Mode rendering (select-qa-5), whether Figma's changelog carries this build's headline (select-qa-6), the React wrapper's runtime behaviour (it typechecks and builds; no test renders it, `createComponent` being the same call Icon and Button use, so C12 is not asserted), the platform's FACE handling of a disabled form-associated custom element (only Chromium was run), and the pairing with `ds-field` (select-qa-3).
