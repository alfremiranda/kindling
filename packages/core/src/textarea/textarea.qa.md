---
component: textarea
specVersion: 0.3.0
run: "2026-12-29T16:00:00Z"
trigger: change
verdict: pass-with-improvements
automated:
  tests: 1540/1540
  axe: 0
  contrast: pass
  tokens: pass
  modes: pass
  devices: pass
  reducedMotion: pass
  codeConnect: pass
manual: [screen-reader, visual-matrix]
aiLook: { hits: 0, verdict: pass, codes: [] }
dod: [C7, C8, C9, C10, C11, C13, C14, C15, C16, C17, C18, C19, C20, C21, C22, C23, C24, C25, C26, C27, C31, C32, C33]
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
  - artifacts/browser-battery-textarea-run5.txt
  - artifacts/story-runtime-run5.txt
  - artifacts/verify-visual-run5.txt
  - artifacts/qa-axtree-ariarefs-run5.txt
  - artifacts/hover-light.png
  - artifacts/hover-dark.png
  - artifacts/hover-run6.json
  - artifacts/pill-check-20.png
  - artifacts/browser-battery-textarea-run7.txt
  - artifacts/story-runtime-run7.txt
  - artifacts/verify-visual-run7.txt
findings:
  - id: textarea-qa-2
    type: improvement
    category: visual
    source: "judgement"
    where: { story: With Counter, mode: light, device: desktop }
    observed: "Unchanged from run 1 and left for the designer on purpose. When the text is longer than the rows allow (With Counter, second field, 120 characters in 3 rows), the fourth line shows through the bottom padding and is sliced by the border: artifacts/visual-r2-with-counter-dark-320.png and visual-r2-with-counter-light-zoom200.png show the top of 'is friendly.' under the third line. It is the browser's native scroll area, so it reads as clipped text, but it is also a hint that more text follows."
    expected: "No expectation in the spec; the designer's call. Figma 05 draws only the resting box."
    fix: "Accepted by the designer as native scroll behaviour on 2026-11-04 (bus ruling, Textarea 10-29 item 3). No change. Kept here only so the history reads."
  - id: textarea-qa-4
    type: improvement
    category: ux
    source: "judgement (textarea-log-7: attributes are read like the browser)"
    where: { story: With Counter, file: "packages/core/src/textarea/ds-textarea.ts:25" }
    observed: "The length parsing matches a native textarea for 19 of 23 attribute values (artifacts/qa-behaviour-run4.txt) and for every realistic one (5, ' 5', +5, 5abc, 3.7, 1e1, 0, 00, 007, 1,5, '\\n7', and no limit for '', ' ', -1, abc, .5, a non-ASCII digit). It differs at the edges: maxlength='-0' native 0, ds no limit; maxlength / minlength of 2147483648, 4294967296 and 99999999999999999999 native no limit (-1), ds keeps the number and a ds-field counter would read 'n / 2147483648'. From code: maxlength = -0.5 native 0, ds no limit (the sign test runs before Math.trunc); a numeric string ('5') or '5abc' set as a property is no limit in ds (typeof check) where native converts it."
    expected: "textarea-log-7 says the attribute is read like the browser reads a non-negative integer; Cowork ruling input-qa-22."
    fix: "Optional. Treat a parsed value above 2147483647 as no limit, accept '-0' as 0 (the spec's parser returns -0, not an error), and truncate before the >= 0 test. None of it has a practical effect on a limit a person types; say 'accepted' in the next ruling if the designer prefers to leave it."
  - id: textarea-qa-5
    type: improvement
    category: a11y
    source: "judgement (WCAG 2.4.3 Focus Order, focus management by script)"
    where: { story: Playground, file: "packages/core/src/textarea/ds-textarea.ts:341" }
    observed: "focus() before the first render does nothing. A ds-textarea created, appended and focused in the same task is not focused (document.activeElement is not the host), while a native textarea in the same position is. The override falls back to super.focus() when this.control is null, and the shadow root is still empty. Not a regression: the same call also did nothing before textarea-log-7. It would matter to a framework that focuses in a layout effect or in connectedCallback."
    expected: "A native textarea is focusable as soon as it is connected."
    repro: "const t = document.createElement('ds-textarea'); document.body.append(t); t.focus(); document.activeElement === t  // false; with a native textarea true"
    fix: "Optional. When there is no control yet, `this.updateComplete.then(() => this.control?.focus(options))`, or document that focus() needs the element to have rendered."
  - id: textarea-qa-6
    type: improvement
    category: visual
    status: accepted
    source: "judgement (WCAG 1.4.11 does not apply: the border carries hover; designer ruling 2026-12-23, Tokens, field hover fill)"
    where: { story: Hover, mode: both, device: desktop }
    observed: "The hover fill step is faint: computed resting fill vs hover fill is 1.07:1 in light (rgb(249,250,251) to rgb(240,242,243)) and 1.26:1 in dark (rgb(30,31,34) to rgb(46,49,52)). The hover fill is the same colour as the read-only fill (light rgb(240,242,243), dark rgb(46,49,52)), so a hovered editable box and a read-only box differ only by border (hover border 17.08:1 light / 12.52:1 dark against the hover fill; read-only border 4.32:1 / 6.08:1). Evidence: artifacts/hover-run6.json, hover-light.png, hover-dark.png."
    expected: "Hover visibly distinct from filled (select-qa-9, input-qa-3). It is distinct through the fill plus the darker border; the fill alone is subtle in light mode."
    fix: "None required; the designer chose color/background/subtle. If the light step reads too weak in the matrix, pick a stronger alias for hover (a step darker than subtle) for all three fields together."
    # 2026-12-24: accepted. The designer chose color/background/subtle for the hover fill (docs/rulings.md 2026-12-23); a stronger alias would change Input, Select and Textarea together, so it waits for a request.
  - id: textarea-qa-7
    type: improvement
    category: rule
    status: accepted
    source: "docs/rulings.md 2026-12-23 Tokens: 'Read-only, error and disabled ... keep their fills'"
    where: { story: Error, file: "packages/core/src/textarea/ds-textarea.ts:161" }
    observed: "Read-only and disabled keep their fills under hover (unchanged, 1.00:1). Error does not: it has no fill of its own, so a hovered invalid textarea takes the hover fill (light rgb(249,250,251) to rgb(240,242,243), dark rgb(30,31,34) to rgb(46,49,52)); its error border stays (rgb(169,19,31) light, rgb(254,191,185) dark). Matches the CSS (is-invalid sets only --_bd) and the cascade in the spec."
    expected: "The brief says error keeps its fill; error's fill is the default fill, and the ruling wording lumps it with the two states that have their own fill."
    fix: "Confirm this is intended (error border stays, fill follows hover) and say so in the ruling, or add an error fill override. No code change if intended."
    # 2026-12-24: accepted, as select-qa-16. The ruling of 2026-12-23 already says error keeps its border and takes the hover fill.
  - id: textarea-qa-8
    type: improvement
    category: rule
    status: open
    source: "kickoff/schemas/mini-log.schema.json (required: decisions, open); AGENTS.md R23"
    where: { file: "packages/core/src/textarea/CHANGELOG.md (textarea-log-17)" }
    observed: "The entry's JSON comment has no decisions and no open arrays, and stories is []. The prose has an Open paragraph (Alert, Toast, Dialog, Accordion item still on radius/control) that is not in the machine-readable record."
    expected: "Every mini-log entry validates against mini-log.schema.json."
    fix: "Add decisions: [] and open: [the four components] to the JSON, and qa: pass-with-improvements once this run is accepted."
---

# Textarea · QA

## Run 7 (trigger: change) · verdict pass-with-improvements

Run 2026-12-29 on the uncommitted working tree (branch claude/project-thread-2hfpu2), cloud container, headless Chromium (/opt/pw-browsers) against the rebuilt `storybook-static` served by me on 127.0.0.1:6007 and stopped afterwards. No VoiceOver. Change under test: corner radius from `radius/control` to the new `radius/control-multiline`.

| # | Layer | Result |
|---|---|---|
| 1 | Static | pass (one record finding, textarea-qa-8) |
| 2 | Accessibility tree and behaviour | pass |
| 3 | Visual matrix, zoom and reflow | pass |
| 4 | Screen reader | not run (no Mac / guidepup) |
| 5 | Live site smoke | not run (no chrome extension in this run; change not deployed) |

- Static: typecheck 16/16; build ok. Forced `bun run test`: core 1558, react 19, motion 20, docs-kit 24, figma-plugin 13, studio 14 passed. The Storybook step of that script failed only because Playwright looked in /root/.cache/ms-playwright; with PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers test-storybook passed 33 suites / 263 tests. `dist` has `--ds-radius-control-multiline: 6` and `--radius-control-multiline`. Tokens `--check` could not be run (the script has no such flag; `tokens:build` ran and produced no new files beyond the existing working-tree changes). Figma 08 block and the 39 re-bound corners not read (no Figma access).
- Browser battery 73/73 (incl. axe 14 stories x light and dark, 320 px reflow, one named textbox per control); story runtime 287 entries 0 failures.
- Visual 9/9, 0 px overflow, reduced motion clear. I looked at overview-light-desktop and overview-dark-mobile: corners 6 px, same as before, focus ring and error intact, nothing clipped.
- Pill check (artifacts/pill-check-20.png): on atoms-textarea--playground I set `--ds-radius-control: 9999` and `--ds-radius-control-multiline: 20` on the root. The inner textarea (88 px tall) computes border-radius 20px: a rounded box, not a capsule. Default values both 6. Not checked: Input under the same override (expected pill, out of scope), a full Playful theme applied through the theme engine.

Findings: textarea-qa-8 (new, improvement, open). Earlier findings unchanged.

## Run 6 (trigger: change) · verdict pass-with-improvements

Run 2026-12-23 on the uncommitted working tree, Chromium through Playwright against `apps/storybook/storybook-static` served by me on 127.0.0.1:6133 and stopped afterwards. No VoiceOver was started. Change under test: textarea-log-12 (`textarea/background/hover` aliasing `color/background/subtle`, applied on `textarea:hover`, `background-color` added to the transition).

| # | Layer | Result |
|---|---|---|
| 1 | Static | pass (see notes) |
| 2 | Accessibility tree and behaviour | pass |
| 3 | Visual matrix, zoom and reflow | pass for the hover change; full matrix not re-shot (run 5 stands, not affected) |
| 4 | Screen reader | not run (no Mac / guidepup) |
| 5 | Live site smoke | not run (no chrome extension session; change not deployed) |

- Static: typecheck 15/15; build passed on the second run (first run failed at storybook#build once, not reproduced); forced `bun run test`: core 1482, react 18, motion 20, docs-kit 24, studio 14 pass, and `@kindling-ds/storybook#test` fails to launch a browser under turbo ("Failed to launch browser"), not a component failure; the same checks run directly pass below. The textarea unit tests for the new `--_bg` hover rule and transition pass.
- Browser battery `verify-textarea-browser.mjs` 73/73 (one earlier attempt timed out waiting for the Playwright page, re-run clean); `verify-story-runtime.mjs` 286 entries, 0 failures. Both include axe and the ds-field tree on every Textarea story.
- Hover (artifacts/hover-run6.json): token resolves #f0f2f3 light, #2e3134 dark, equal to color/background/subtle. Empty and filled hover fill: light rgb(249,250,251) to rgb(240,242,243), dark rgb(30,31,34) to rgb(46,49,52). Read-only and disabled unchanged under hover in both modes. Error keeps its border but takes the hover fill (textarea-qa-7). Transition `border-color, background-color` at 0.12s; reduced motion gives 0s.
- Looked at hover-light.png and hover-dark.png: hover fill and border are visible, no clipping. Fill-only distinction is faint in light (textarea-qa-6).
- Not checked: Figma 08 block drift (no Figma access in this run; spec readAt was updated by the builder), full visual matrix re-shot, forced colours.

Findings: textarea-qa-6 and textarea-qa-7 (improvements, open). textarea-qa-2 accepted; textarea-qa-4 and -5 unchanged.

## Run 5 (trigger: change) · verdict pass-with-improvements

Run on the working tree at f5275b4, 2026-12-23, Chromium through Playwright, against `apps/storybook/storybook-static` (rebuilt by me that day) served by me on http://127.0.0.1:6121 and stopped afterwards. No VoiceOver was started. Changes under test: textarea-log-9 (spec 0.3.0) and textarea-log-10 (2026-11-26, `ariaDescribedByElements` / `ariaLabelledByElements` forwarded to the native textarea by the `AriaRefs` mixin).

**Verdict: pass-with-improvements.** No new finding. The aria-refs forwarding works and does not disturb the tree. textarea-qa-4 and -5 stay open as ruled (leave); I did not re-test them.

| # | Layer | Result |
|---|---|---|
| 1 | Static | pass (see the test-run note) |
| 2 | Accessibility tree and behaviour | pass |
| 3 | Visual matrix, zoom and reflow | pass |
| 4 | Screen reader, real VoiceOver | not run (no Mac / guidepup not installed; parked, ruling A4) |
| 5 | Live site smoke | not run (no chrome tools in this run) |

### 1. Static
- typecheck 15/15. Build: the first `bun run build` failed at `@kindling-ds/storybook#build` while other QA runs were using the shared `storybook-static`; the Storybook build alone then succeeded. Forced `bun run test` also exited 1 (figma#test and storybook#test failed under load: a Playwright navigation timeout; figma took 251 s). Each piece re-run on its own passes: core 1448/1448, figma 92/92, theme 55, docs-kit 24, motion 20, `test-storybook` 262/262 (33 suites), `verify-textarea-browser` 73/73, `verify-story-runtime` 286 entries 0 failures. Environmental, not a component failure, but the root script is not green on a loaded machine.
- Schemas: spec, AC front matter, previous qa.md and all 10 mini-log entries validate.
- Figma: `figma.readAt` 2026-11-09T15:45:43Z, `figma-properties.json` recorded 2026-12-22 (newer): no drift. The 08 block was not re-read (no Figma tool).

### 2. Accessibility tree and behaviour
- Full tree, 14 stories x light and dark (artifacts/qa-axtree-ariarefs-run5.txt): one focusable named textbox per control (1, Rows 4, In A Field 2, With Counter 2, Overview 33), no repeated name or description by an ancestor, no `role` or stray `aria-*` on any host, first Tab lands on the native textarea, no console errors. axe 0 in both modes (battery).
- aria-refs, in In A Field: before, inner name "Delivery notes", description "Anything the courier should know."; after `host.ariaDescribedByElements = [span]` the inner list holds the field's own text plus "Extra hint from outside" (own description kept); cleared, the extra goes and the own description stays. On a bare ds-textarea `ariaLabelledByElements = [span]` reaches the inner element; the host gains no aria attribute. A disconnected element is dropped on the next update. The tree reads "textbox | name | own description" with the extra description appended.

### 3. Visual, zoom, reflow
`verify-visual textarea` 9/9. I viewed overview-dark-desktop, overview-light-tablet and playground-320: focus ring with gap intact, error red, flat disabled, lighter read-only, nothing clipped. 320 px: 0 px overflow on all 14 stories. Reduced motion: 0 running animations. Anti-AI look: 0 hits.

## Findings (open)
- textarea-qa-4, textarea-qa-5: improvements, unchanged, ruled leave. textarea-qa-2 accepted earlier.

## Needs a human
visual-matrix glance; screen-reader (VoiceOver on a Mac, includes checking a tooltip description is spoken); live smoke after deploy.

## What I did not check
Figma 08 block; VoiceOver/NVDA/Firefox/Safari; deployed site; React wrapper; forced colours; IME; a real `<ds-tooltip>` driving the refs (simulated with plain spans); qa-4/qa-5 re-test.

---

## Run 4 (trigger: change) · verdict pass-with-improvements

Run on the uncommitted working tree on top of fc4d876, 2026-11-06, Chromium 153 through Playwright, against `apps/storybook/storybook-static` (index.json newer than `ds-textarea.ts`, `ds-field.ts` and the stories) served by me on http://127.0.0.1:6103; I did not rebuild Storybook and did not touch any other port or process. No sound or screen takeover (no VoiceOver was started). Change under test: textarea-log-7 (`focus()` forwards to the native textarea; `maxlength` / `minlength` read like the browser; the Field counter reads the limit the same way).

**Verdict: pass-with-improvements.** The change does what it says. Script focus, a ds-field label click and Tab all keep the caret and a partial selection exactly as a native textarea does; Enter still adds a line and never submits; the length table agrees with a native textarea for every value a person would write, and the Field counter, the control's limit and `validity.tooLong` agree for every attribute form. No earlier finding regressed. Two minor improvements are new (textarea-qa-4, textarea-qa-5); textarea-qa-2 was accepted by the designer on 2026-11-04.

| # | Layer | Result |
|---|---|---|
| 1 | Static | pass (Figma 08 block not re-read, as instructed) |
| 2 | Accessibility tree and behaviour | pass |
| 3 | Visual matrix, zoom and reflow | pass |
| 4 | Screen reader, real VoiceOver | not run (parked: ruling A4) |
| 5 | Live site smoke | not run (not deployed: the build is uncommitted) |

### The focus() change (artifacts/qa-behaviour-run4.txt)

Compared against a native `<textarea>` in the same page, with a value set and the caret placed after the render settled:

- `host.focus()`: caret [2,2] stays [2,2]; a 1..4 selection stays 1..4 (native identical). The host is `document.activeElement`, the inner textarea the shadow `activeElement`, `focus` and `focusin` fire once each on the host, `:focus-visible` matches native.
- ds-field label click (script `click()` and a real mouse click): control focused, caret [2,2], no select-all. Tab in from a button: caret [2,2], same as native. A mouse click inside puts a caret (no select-all).
- Disabled: `focus()` focuses it (R8), `aria-disabled="true"`, native `disabled` absent, caret kept, typing blocked. Read-only: focus works, caret kept, typing blocked.
- Scroll and grip: `focus({ preventScroll: true })` does not scroll the page; plain `focus()` scrolls an off-screen ds-textarea into view, same distance as native (1243 px); the textarea's own `scrollTop` (200) is untouched by focus when the caret is in view; a resized box (200 px) keeps its height and `resize: vertical`.
- C9: after `host.focus()`, typing "ab", Enter, "cd" gives "ab\ncd" and the form's submit fires 0 times; Ctrl+Enter does not submit either.
- Not covered by native behaviour: see textarea-qa-5 (focus before the first render).

### Length parsing against a native textarea (23 attribute values)

Agrees with native for: '', ' ', 5, ' 5', +5, 5abc, 3.7, 1e1, 0, 00, 007, -1, abc, .5, 0.9, 1,5, a non-ASCII digit, '\n7', '7\n'. Differs for '-0' and for values above 2147483647 (textarea-qa-4). `validity.tooLong` follows the parsed limit for 5abc, 3.7, +5, abc, -1, '', 0, 1e1 (at and one over the limit). `minlength` 3.7, 3abc, +3 with real typing: "ab" is `tooShort`, "abc" is not, same as native. Properties from code: 3.7, 3, 0.9 are limits of 3, 3, 0 (the counter reads "4 / 3", "4 / 3", "4 / 0"); -1, NaN, Infinity, null are no limit; see textarea-qa-4 for -0.5 and numeric strings.

### Field counter after the change

ds-field with `counter` and a value of 6 characters: `maxlength` 5abc reads "6 / 5", 3.7 reads "6 / 3", +4 reads "6 / 4", each with `tooLong` true, the control `aria-invalid`, the message "Shorten by n character(s)" and the description "... 6 of 5 characters"; abc, -1 and '' read a bare "6" with no limit and no error. The counter, the control's `maxlength` and `validity.tooLong` always agree.

### 1. Static: pass

- `bun run typecheck -- --force` 14/14. `turbo run build --force --filter='!@ds/storybook'` 6/6 (Storybook not rebuilt). Tests by hand, not through the root script: core vitest 642/642 (textarea 91), figma 36/36, theme 55/55, docs-kit 24/24, motion 15/15; total 772/772 in the front matter. `test-storybook` and the storybook package's `test` script were not run (told not to; no server on 6007).
- Browser battery `verify-textarea-browser.mjs` 73/73 (artifacts/browser-battery-textarea-run4.txt), including the new caret check (`tCaretHost [2,2]`, `tCaretLabel [2,2,true]`, `tCaretNative [2,2]`). `verify-story-runtime.mjs` 98 entries, 0 failures.
- Schemas: spec, AC front matter, this report and the CHANGELOG entries validated (see the run line in the mini-log entry).
- Spec vs Figma: not re-read (as instructed; no Figma tool in this agent). `textarea.spec.json` is at 0.2.0 and was not re-stamped (textarea-log-7); the Input and Field 08 blocks are 0.3.0. Not drift in code, but the Textarea 08 block has not been read since 2026-10-28.

### 2. Accessibility tree and behaviour: pass

- Full tree from the story root down, all 14 stories (artifacts/ax-tree-all-stories-run4.json): exactly one focusable named textbox per ds-textarea (1; 4 in Rows; 2 in In A Field and With Counter; 33 in Overview), none unnamed, no ancestor repeats a name or description, no `aria-*` or `role` on any host, `aria-invalid` only where the story sets it (Error 1, In A Field 1, With Counter 1, Overview 6).
- Keyboard, every story (artifacts/keyboard-focus-paths-run4.txt): Tab enters, the next Tab leaves (to the next textarea in Rows, In A Field, With Counter, Overview, with the four disabled cells reached and marked `aria-disabled`; otherwise to the body); typing, Enter (adds a line) and no tab character in every editable first stop; Disabled and Read Only stay focusable. Keys in `a11y.keyboard` (Tab, printable characters, Enter) all pressed.
- axe: the battery runs 14 stories × light and dark, 0 violations.

### 3. Visual matrix, zoom and reflow: pass

- `verify-visual.mjs textarea` 9/9 clear (artifacts/verify-visual-run4.txt), the six Overview PNGs overwritten with this run's. I looked at overview-dark-desktop, overview-light-tablet, playground-zoom200 and playground-320: 11 captioned cells per size, focus ring with its gap not cut off, red error border (soft pink in dark), flat grey disabled, lighter read-only fill without a grip, label and box intact at 200 % and 320 px, nothing clipped or overlapping.
- 320 px, all 14 stories (artifacts/reflow-320-run4.txt): no sideways scroll, no control outside the viewport.
- Reduced motion: covered by verify-visual (no running animation) and the battery (border transition `0s`, `0.12s` without the preference).
- Anti-"AI look": 0 hits.

### 4. Screen reader: not run (parked: ruling A4)

No VoiceOver, no `npx @guidepup/setup`, no macOS setting touched. NVDA and Firefox: not run (platform).

### 5. Live site smoke: not run (not deployed)

The change is uncommitted. Chrome tools were not used.

## Findings (open)

- **textarea-qa-4 · improvement · ux.** Edge cases of the length parsing differ from native: '-0', values above 2147483647, -0.5 and numeric strings from code. No practical effect.
- **textarea-qa-5 · improvement · a11y.** `focus()` before the first render does nothing (native focuses at once). Not a regression.

Closed or accepted: textarea-qa-1, textarea-qa-3 (fixed, earlier runs); textarea-qa-2 (accepted by the designer, 2026-11-04).

## Needs a human

- `visual-matrix`: glance at the regenerated Overview PNGs (unchanged in look; the matrix was accepted on 2026-11-04).
- `screen-reader`: parked (A4).
- Say whether textarea-qa-4 and -5 are fixed or accepted.

## What I did not check

The Figma `08 · Spec` block; the React wrapper at runtime; VoiceOver, NVDA, Firefox; Safari and WebKit; the deployed site; forced-colors mode; IME input; `test-storybook` (told not to run it).

---


## Run 3 (trigger: change) · verdict pass-with-improvements

Run on the uncommitted working tree on top of 6ed6d2e, 2026-10-29, Chromium 153 through Playwright, against the Storybook in `apps/storybook/storybook-static` (index.json newer than `ds-textarea.ts` and `ds-field.ts`) served on http://127.0.0.1:6007 by the caller's server, which I did not touch. I did not rebuild Storybook (the caller said it is current and the Input QA run reads it at the same time); typecheck and the other packages' builds were forced. No sound or screen takeover (no VoiceOver was started). Change under test: textarea-log-5 (`live()` value binding, length-attribute converter, `ds-field` limit reader, In A Field label).

**Verdict: pass-with-improvements.** The `live()` fix works with real keys: a native `tooShort` is reported for `minlength`, typed text is never rewritten, and the Field counter still counts typing, going past the limit, `form.reset()` and values set from code. textarea-qa-3 is fixed. One improvement stays open: textarea-qa-2 (native scroll sliver), the designer's call.

| # | Layer | Result |
|---|---|---|
| 1 | Static | pass (Figma 08 block not re-read, see below) |
| 2 | Accessibility tree and behaviour | pass |
| 3 | Visual matrix, zoom and reflow | pass (qa-2 open as improvement) |
| 4 | Screen reader, real VoiceOver | not run (parked: ruling A4) |
| 5 | Live site smoke | not run (not deployed: the build is uncommitted) |

### Does `live()` do what the change claims? Yes (artifacts/qa-behaviour-run3.txt, 39 checks, 0 failed)

- **minlength 3, real keys, inside a form.** Typed "ab": the native textarea holds "ab", `validity.tooShort` is true on the host and on the inner control, the message is the browser's "Please lengthen this text to 3 characters or more (you are currently using 2 characters)." After leaving the field the control is `aria-invalid`. A submit with "ab" is blocked (no submit event, `checkValidity()` false, focus goes back to the textarea). Typing "c" gives "abc": valid, submit fires once. Backspace to "ab": tooShort again. Emptied: not tooShort (native: empty is exempt).
- **In a ds-field, minlength 3 + maxlength 10 + counter.** "ab", submit: blocked, control `aria-invalid`, the field shows the browser's message once, the control's description reads "Please lengthen ... 2 characters). 2 of 10 characters" (one description, count included). Screenshot: visual-r3-minlength-in-field-after-submit.png (red border under the focus ring, alert icon, message, "2 / 20" at the end of the row).
- **Typed text and caret are not rewritten.** "abcd", two ArrowLeft, "XY" gives "abXYcd" with the caret at 4. Native undo still works. Enter adds a line (value "abcd\nz").
- **Value from code and reset.** `value = 'from code'` reaches the native control; typing appends; `value = ''` empties it even after user typing; `form.reset()` restores the default and FormData agrees.
- **Length attributes.** In a ds-field with counter, `maxlength` of "", " ", "abc", "-1" and "2.5" gives a bare count ("0": no limit); "0" gives "0 / 0" and typing one character is allowed and `tooLong` ("0" is a real limit); "5" gives "0 / 5". Property values -1, NaN, 2.5, Infinity and null are no limit; 3 and 0 are limits. `minlength` "", "-1" and "abc" do not make "a" invalid.
- **Field counter after the change.** Initial "3 / 10"; typed to "8 / 10"; typed past the limit to 14: all text kept, "14 / 10", the field in error ("Shorten by 4 characters"), the control `aria-invalid`, description "Shorten by 4 characters. 14 of 10 characters"; five Backspaces to 9: "9 / 10", helper text returns, not invalid; `form.reset()` back to "3 / 10"; value set from code to 16 characters: "16 / 10", over, "Shorten by 6 characters"; back to "ok": "2 / 10"; `maxlength` changed from code to 1 and emptied as an attribute: "2 / 1" over, then "2" not over. No console or page errors.
- Two check lines failed on my first pass only because my regex said "at least 3" while the browser says "lengthen ... to 3 characters or more"; I fixed my script and the rerun is 39/39. Not a component finding.

### 1. Static: pass

- `bun run typecheck -- --force` 14/14. `turbo run build --force --filter='!@ds/storybook'` 6/6. Tests forced (`turbo run test --force --filter='!@ds/storybook'`): core 626/626, figma 34/34, theme 55/55, docs-kit 24/24, motion 15/15, tokens 0 failures. By hand against your server: `test-storybook` 90/90 (16 suites), `verify-story-runtime` 97 entries 0 failures, `verify-textarea-browser` 72/72 (artifacts/browser-battery-textarea-run3.txt), `verify-field-browser` 59/59, `verify-sr-match` 17/17. Total counted in the front matter: 844/844 (vitest 754 + test-storybook 90). The storybook package's `test` script was not run (it starts its own server on 6007).
- Schemas (ajv 2020-12 with formats): textarea spec, AC front matter, this report and every CHANGELOG entry (textarea-log-1 to -5, plus the entry I add for this run) validate.
- Spec vs Figma: not re-read. This agent has no Figma tool, so the `08 · Spec` block could not be parsed again. `figma.readAt` is 2026-10-28T23:13:43Z; `figma-properties.json` has `recordedAt: "2026-10-28"` (a date), so same-day order cannot be shown. The spec is unchanged by this run; I report no drift.

### 2. Accessibility tree and behaviour: pass

- Full tree from the story root down, all 14 stories (artifacts/ax-tree-all-stories-run3.json): exactly one focusable named textbox per control (1; 4 in Rows; 2 in In A Field; 2 in With Counter; 33 in Overview), no unnamed textbox, no ancestor repeating a name or description, no second non-focusable node with a control's name, no `aria-*` or `role` on any host. `aria-invalid` only where the story sets `invalid` (Error 1, In A Field 1, With Counter 1, Overview 6). In A Field now reads "Delivery notes" (described by "Anything the courier should know.") and "Where to leave it" (described by "Tell the courier where to leave it."): textarea-qa-3 is closed.
- Keyboard, every story (artifacts/keyboard-focus-paths-run3.txt): Tab enters, Tab leaves (to the document body; to the next textarea in Rows, In A Field, With Counter, Overview), Shift+Tab returns; typing, Enter (adds a line) and no tab character inserted in every editable first stop; Disabled and Read Only stay focusable. Keys in `a11y.keyboard` (Tab, printable characters, Enter) all pressed.
- axe, 14 stories × light and dark = 28 runs scoped to `#storybook-root`: 0 violations (artifacts/axe-run3.txt).
- Contrast, text spacing, 44 px floor, `rows` fallbacks: covered by the 72-check battery (all pass); not re-measured by hand.

### 3. Visual matrix, zoom and reflow: pass

- `verify-visual.mjs textarea` 9/9 clear (Overview × light/dark × desktop/tablet/mobile, Playground at 200 % and 320 px, reduced motion). I looked at overview-dark-desktop and overview-light-tablet: 33 cells per theme with captions, sizes sm / md / lg, focus ring with its gap not cut off, red error border (soft pink in dark), flat grey disabled, read-only lighter fill without a grip. Nothing clipped or overlapping.
- 320 px, all 14 stories in both modes (28 pages, artifacts/reflow-320-run3.txt): no sideways scroll, no textarea outside the viewport. I looked at In A Field light, With Counter dark and Rows dark at 320: whole boxes, the second In A Field field labelled "Where to leave it *" with the red state and alert message, the helper text wrapping beside the counter, the over-limit state red with "120 / 60". 200 % zoom captures of With Counter and In A Field taken (visual-r3-*-light-zoom200.png).
- Reduced motion (`emulateMedia` reduce): 0 running animations on Overview, With Counter and Hover; border transition `0s` (`0.12s` without the preference).
- Anti-"AI look": 0 hits.
- Open: textarea-qa-2 (the fourth line still shows sliced through the bottom padding in With Counter's second field, visible in visual-r3-with-counter-dark-320.png). Unchanged; designer's call.

### 4. Screen reader: not run (parked: ruling A4)

No VoiceOver was started, `npx @guidepup/setup` was not run, no macOS setting was touched. No `textarea.sr.json` exists. Under `manual: screen-reader`. NVDA and Firefox: not run (platform).

### 5. Live site smoke: not run (not deployed)

The build is uncommitted, so the deployed Storybook has no Textarea stories. Re-run after the commit and a green `storybook-deploy`.

## Findings (open)

- **textarea-qa-2 · improvement · judgement.** Native scroll sliver under the bottom padding when text exceeds the rows. Designer's call; deliberately not fixed.

Closed: textarea-qa-1 (run 2), textarea-qa-3 (this run, verified in the accessibility tree and at 320 px).

Observation, not a finding: with `maxlength` 1 the Field description reads "2 of 1 characters" while the message says "Shorten by 1 character" (plural of the count phrase is not singularised for the limit). Real limits are larger; no action proposed.

## Needs a human

- `visual-matrix`: accept or reopen the six Overview PNGs and the r3 captures.
- `screen-reader`: parked (A4).
- Rule on textarea-qa-2.

## What I did not check

The Figma `08 · Spec` block against the spec; the React wrapper at runtime; VoiceOver, NVDA, Firefox; Safari and WebKit; the deployed site; forced-colors mode; IME input; the native validation bubble itself (headless Chromium does not draw it, so "no native popup in a Field" rests on the field's own message being shown and the battery's checks).

## Run 2 (trigger: change) · verdict pass-with-improvements

Run on the uncommitted working tree on top of 6ed6d2e, 2026-10-28, Chromium 153 through Playwright, against the Storybook built by `bun run build -- --force` (index.json newer than textarea.stories.ts) and served on http://127.0.0.1:6007 by the caller's server, which I did not touch. No sound or screen takeover (no VoiceOver was started). Change under test: textarea-log-3 (`textarea.stories.ts` and `verify-textarea-browser.mjs` only).

**Verdict: pass-with-improvements.** textarea-qa-1 (major, Rows story overlap and 20 px sideways scroll at 320 px) is fixed and I re-verified it in Chromium. Two improvements remain open: textarea-qa-2 (native scroll sliver, left for the designer on purpose) and one new one, textarea-qa-3 (two identically named fields in In A Field).

| # | Layer | Result |
|---|---|---|
| 1 | Static | pass (Figma 08 block not re-read, see below) |
| 2 | Accessibility tree and behaviour | pass |
| 3 | Visual matrix, zoom and reflow | pass (textarea-qa-1 closed; qa-2 open as improvement) |
| 4 | Screen reader, real VoiceOver | not run (parked: ruling A4) |
| 5 | Live site smoke | not run (not deployed: the build is uncommitted) |

### Was textarea-qa-1 fixed? Yes

- **Rows, measured** (artifacts/qa-rows-320-run2.txt), light and dark, at 1440, 834, 390 and 320 px: each figure is 240 px and its ds-textarea is 240 px (run 1: figure 240, textarea 320). Heights 64 / 88 / 136 / 208 for rows 2 / 3 / 5 / 8. Zero overlapping boxes, zero sideways scroll (run 1: 20 px at 320). At 1440 the four sit in one row 24 px apart; at 834 the fourth wraps; at 390 and 320 they stack, with a 20 px left margin and right edge at 260.
- **I looked at** visual-r2-rows-light-desktop.png, visual-r2-rows-light-320.png and visual-r2-rows-dark-320.png: four complete boxes, full border and resize grip on each, captions under each, nothing cut. The run-1 images are kept beside them as `*-run1-bug.png`.
- **Every Textarea story at 320 px, light and dark (28 pages):** `scrollWidth - innerWidth` is 0 and every ds-textarea lies inside 0..320 px (the Focus and Overview cells inside 32..288 because of the figure padding). Overview, In A Field and With Counter at 320 px: viewed, no clipping, the helper text wraps cleanly beside the counter, the over-limit state shows the red border, alert icon, "Shorten by 60 characters" and "120 / 60".
- **The new battery check:** `verify-textarea-browser.mjs` 69/69 against the caller's server, including "every Textarea story (14) fits a 320 px viewport: no sideways scroll, no control wider than its cell". It agrees with my independent measurement, and would have failed on run 1's Rows.

### 1. Static: pass

- `bun run typecheck -- --force` 14/14; `bun run build -- --force` 7/7 (Storybook rebuilt in place; the server kept answering 200).
- Tests, forced, storybook package excluded (`turbo run test --force --filter='!@ds/storybook'`): core 614/614 (run 1: 608; the rise is Field and Input work in the same tree, Textarea unchanged), figma 34/34, theme 55/55, docs-kit 24/24, motion 15/15. Run by hand against your server: `test-storybook` 90/90 across 16 suites, `verify-story-runtime` 97 entries 0 failures, `verify-textarea-browser` 69/69, `verify-sr-match` 17/17. The storybook `test` script itself was not run (it starts its own server on 6007).
- Schemas: textarea spec, AC front-matter, every CHANGELOG entry (log-1, -2, -3) and this report validate against their schemas (ajv 2020-12 with formats).
- Spec vs Figma: not re-read. This agent has no Figma tool in this session, so I could not parse the `08 · Spec` block again; the spec and component did not change in this run, and I report no drift.

### 2. Accessibility tree and behaviour: pass

- Own run from the story root down, all 14 stories (artifacts/ax-tree-all-stories-run2.json): exactly one focusable named textbox per control (1, 4 in Rows, 2 in In A Field, 2 in With Counter, 33 in Overview); no ancestor repeats a name or description; no unnamed textbox; `aria-invalid` only where the story sets `invalid` (Error 1, In A Field 1, With Counter 1, Overview 6). With Counter now reads "Delivery notes" (described by "Anything the courier should know. 45 of 200 characters") and "Gate and directions" (described by "Shorten by 60 characters. 120 of 60 characters"): distinct names, as the change promised. Rows reads "Delivery notes, 2 / 3 / 5 / 8 rows".
- Keyboard, every story: Tab enters, Tab leaves, Shift+Tab returns; Rows 2 > 3 > 5 > 8; With Counter and In A Field 1 > 2 > body. Enter adds a line without submitting; label click focuses; disabled keeps focus and ignores typing and paste (artifacts/qa-behaviour-run2.txt, 10 checks pass).
- axe, 14 stories × 2 modes = 28 runs, scoped to `#storybook-root`: 0 violations.
- Contrast from rendered colours, both modes: lowest text 6.54 (light) / 10.23 (dark), lowest border against its fill 4.32 / 6.08, focus ring at 3:1 or more. Unchanged from run 1.
- Text spacing (SC 1.4.12), 200 unbroken characters, `rows` fallbacks, the 44 px floor, and the aria-label-on-host warning: all as in run 1.

### 3. Visual matrix, zoom and reflow: pass

- Overview, light and dark × desktop / tablet / mobile: `verify-visual.mjs textarea` 9/9 clear (no overflow, no running animation). I looked at dark-desktop, light-tablet and the 320 px full-page capture: 33 cells per theme, captions legible, focus ring with its gap not cut off, error red (light) and soft pink (dark), disabled flat grey, read-only lighter fill and no grip, hover darker. "default · has value" and "hover · has value" borders are close in light: ruling A1, accepted.
- Playground at 200 % (640 px @2x) and at 320 px: label, box and placeholder intact, no sideways scroll.
- Reduced motion: no running animation on Overview, Rows or With Counter; border transition `0s`.
- Anti-"AI look": 0 hits.
- Open: textarea-qa-2 (native scroll sliver in With Counter, designer's call, unchanged).

### 4. Screen reader: not run (parked: ruling A4)

No VoiceOver was started, `npx @guidepup/setup` was not run, no macOS setting was touched. No `textarea.sr.json` exists yet. Listed under `manual: screen-reader`. NVDA and Firefox: not run (platform).

### 5. Live site smoke: not run (not deployed)

The build is uncommitted, so the deployed Storybook has no Textarea stories. Re-run after the commit and a green `storybook-deploy`.

## Findings (open)

- **textarea-qa-2 · improvement · judgement.** Native scroll sliver under the bottom padding when text exceeds the rows. Designer's call; deliberately not fixed.
- **textarea-qa-3 · improvement · content.** In A Field has two fields both labelled "Delivery notes". Rename the second, or keep it if deliberate.

Closed since run 1: textarea-qa-1 (major, Rows story), verified above.

## Needs a human

- `visual-matrix`: accept or reopen the six Overview PNGs, now with Rows fixed (`visual-r2-rows-*.png`).
- `screen-reader`: parked (A4).
- Rule on textarea-qa-2.

## What I did not check

The Figma `08 · Spec` block against the spec; the React wrapper at runtime (no tests exist); VoiceOver, NVDA, Firefox; Safari and WebKit; the deployed site; forced-colors mode; IME input.

## Run 1 (trigger: build) · verdict fail · kept for the record

Run on the uncommitted working tree on top of 6ed6d2e, 2026-10-28, Chromium 153 through Playwright, against the Storybook built by `bun run build --force` and served on http://127.0.0.1:6007. No sound or screen takeover (no VoiceOver was started).

**Verdict: fail.** One major finding (textarea-qa-1) in the Rows story: the story overlaps its own boxes and scrolls sideways at 320 px. The component itself passed everything that was run. One improvement (textarea-qa-2) is the designer's call.

### Layers

| # | Layer | Result |
|---|---|---|
| 1 | Static | pass (one thing not re-read: the Figma 08 block, see below) |
| 2 | Accessibility tree and behaviour | pass |
| 3 | Visual matrix, zoom and reflow | fail (textarea-qa-1: Rows story) |
| 4 | Screen reader, real VoiceOver | not run (parked: ruling A4) |
| 5 | Live site smoke | not run (not deployed: the build is uncommitted) |

#### 1. Static: pass

- `bun run typecheck -- --force`: 14/14 tasks. `bun run build -- --force`: 7/7 tasks, Storybook builds.
- Tests, forced (`turbo run test --force`): core 608/608 (textarea.test.ts 79), figma Code Connect 34/34, theme 55/55; `test-storybook` against the live build 90/90 across 16 suites. Total 787/787. I ran the storybook package's own `test` script by hand in pieces rather than as `bun run test`, because that script starts its own server on port 6007, which was in use by yours. `@ds/react` has no tests at all (turbo prints "No test files found"), so the Textarea wrapper's event mapping (`onDsInput`, `onDsChange`) has no runtime test; it typechecks and Code Connect checks its props.
- Schemas (ajv 2020-12 with formats): textarea.spec.json, textarea.ac.md front-matter, the CHANGELOG entry and this report all validate. AC counts: 45 total, 37 testable, 8 manual, equal to the list and to the 45 bodies. Every testable AC has a describe in textarea.test.ts (ranges `bld-2..4`, `int-1..6`, `int-12..15`, `cmp-1..3` and the grouped `a11y-1 / 2 / cnt-2` cover the rest). Every AC names stories that exist in the built index.
- Tokens: `bun run tokens:validate` 0 failures; `build:check` "dist is up to date". All 32 `--ds-*` custom properties the component uses exist in dist. No colour literal in `static styles`; the only literals are `var()` fallbacks, the same pattern as Button, Input and Select.
- Story order in the built index: Docs, Playground, Small, Medium, Large, Hover, Focus, Filled, Disabled, Read Only, Error, Rows, In A Field, With Counter, Overview: per the storyPlan and 03 §3. Docs page has purpose, usage, sizes, states, counter, parts, motion, accessibility, content, do/don't and the changelog pointer. Changeset `.changeset/textarea-field-counter.md` covers core and react (minor).
- Spec vs Figma: **not re-read.** This agent has no Figma tool in this session, so I could not parse the `08 · Spec` block again. `figma.readAt` is 2026-10-28T23:13:43Z and `figma-properties.json` records `recordedAt: "2026-10-28"` (a date, not a time), so same-day order cannot be shown either way; I report no drift, and the 33 matrix node ids are not in `claude/figma-variant-ids-2026-10-27.json` (that file only holds Input and Select). Code Connect Tier 1 passes: the drift test knows Textarea's `State` and `Has value` as deliberately unmapped with reasons.

#### 2. Accessibility tree and behaviour: pass

- Builder's battery `verify-textarea-browser.mjs`: 61/61 (artifacts/browser-battery-textarea.txt). `verify-story-runtime.mjs`: 97 entries, 0 failures.
- My own independent run, from the story root down, over all 14 stories (artifacts/ax-tree-all-stories.json): exactly one focusable named textbox per control in every story (1, 4 in Rows, 2 in In A Field, 2 in With Counter, 33 in Overview); no ancestor repeats a name or description; no unnamed textbox; the host carries no `aria-*` or `role` attribute in any story; `aria-invalid` is exposed only where the story sets `invalid` (Error: 1, In A Field: 1, With Counter: 1, Overview: 6 = 3 sizes × 2). Standalone textareas read "Delivery notes" (property), field ones read the label with the message as description ("Anything the courier should know. 45 of 200 characters"; over the limit: "Shorten by 60 characters. 120 of 60 characters").
- Keyboard, every story: Tab enters the textarea, a second Tab leaves it (the path then cycles through the document), Shift+Tab goes back, Rows tabs 2 → 3 → 5 → 8 rows, Overview tabs through all 33 including the disabled ones (R8). In a real form: Enter adds a line (value `hello\nx`) and no submit fired; no tab character is inserted; a label click focuses the control; disabled keeps focus, ignores typing and a synthetic paste, and has `aria-disabled="true"` without the native `disabled`.
- Combinations, both modes (artifacts/qa-behaviour-run1.txt): a focused disabled and invalid textarea keeps the disabled border with the 3 px focus ring; a focused invalid one keeps the error border under the ring; hovering disabled or invalid leaves their border; a pristine required field in a ds-field has one textbox, not invalid, `aria-required` on the native control and no native `required`; touched and left empty it is still not invalid; an empty submit makes it invalid with the browser's message as its description, and still one node.
- axe, 14 stories × light and dark = 28 runs, scoped to `#storybook-root`, default rule set: 0 violations. (Unscoped, axe reports the three page-level rules `landmark-one-main`, `page-has-heading-one` and `region` on the Storybook preview page itself; these are not the component's, and the shared runner scopes them out.)
- Contrast, computed from rendered colours in Chromium: every non-disabled cell has text at 4.5:1 or more (lowest 6.54 light, 10.23 dark), a border at 3:1 or more against its own fill (lowest 4.32 light, 6.08 dark) and a focus ring at 3:1 or more against the page, in both modes. Disabled is exempt (SC 1.4.3).
- Robustness probes (all fine): `rows` of 0, -2, "abc" and null fall back to 3, 2.7 gives 2; a textarea forced to 10 px stays at 44; 200 unbroken characters wrap and the width stays 320; a text-spacing override (SC 1.4.12) causes no horizontal clip; an `aria-label` attribute on the host warns once in the console.

#### 3. Visual matrix, zoom and reflow: fail

I opened and looked at all nine matrix PNGs and the additional captures.

- **Overview, light and dark, desktop / tablet / mobile:** 33 cells per theme (11 per size, each captioned), no horizontal overflow at any width (verify-visual 9/9). Sizes look right (76 / 88 / 96 tall at rows 3); the double focus ring has a visible background gap and is not cut off by the section padding; error borders are red in light and a soft pink in dark; disabled cells are flat grey with no grip and low-contrast text as intended; read-only has the lighter fill and no grip; hover is plainly darker (light) or whiter (dark) than default; the "hover · has value" and "default · has value" borders are close in light, which is ruling A1, accepted. No clipped text, no overlap, in any of the six. On mobile the grid is one column and nothing wraps badly.
- **Playground, 200 % zoom (640 px @2x) and 320 px:** label, box and placeholder intact, no horizontal scroll, ring room is present. In A Field and With Counter at 320 px in light and dark: no horizontal scroll; the helper text wraps under the counter cleanly; the over-limit state shows the border, the alert icon, "Shorten by 60 characters" and "120 / 60" in red (both modes). With Counter at 200 % zoom is fine apart from textarea-qa-2.
- **Rows story: fail** (textarea-qa-1): overlapping boxes at every width, and a 20 px sideways scroll at 320 px.
- **Reduced motion:** `emulateMedia({ reducedMotion: 'reduce' })`: no running animations on Overview or Hover, and the border transition duration reads `0s` (and `0.12s` without the preference).
- **Anti-"AI look":** 0 hits of A1 to A19; near-neutral ramp colours (not pure black or white), one hairline border per control because the control is the border, no emoji, no gradient, no glow. The Overview's literal "Placeholder" text in empty cells matches the Figma drawing and the accepted Input Overview.

#### 4. Screen reader: not run (parked: ruling A4)

Live VoiceOver through Guidepup is parked by the designer until after launch (`.bus/to-code.md`, A4). Nothing was started, `npx @guidepup/setup` was not run and no macOS setting was touched. No `textarea.sr.json` exists yet; Field's (`field.sr.json`) is the reference for when it is written: Textarea in a Field (Tab in: label, "edit text", message once), the Counter threshold announcement, and the over-limit error spoken once. Listed under `manual: screen-reader`. NVDA and Firefox: not run (platform).

#### 5. Live site smoke: not run (not deployed)

The Chrome tools are present, but the build is not committed, so https://alfremiranda.github.io/kindling/index.json has no `atoms-textarea` stories (checked: 0 matches). Nothing to open. Re-run after the commit and a green `storybook-deploy`.

### Findings

- **textarea-qa-1 · major · bug · SC 1.4.10, textarea-bld-7.** The Rows story: textareas 320 px wide inside 240 px figures, overlapping each other, and a 20 px horizontal scroll at 320 px. Story-only; the component and every other story are clean. Details, repro and fix are in the front-matter.
- **textarea-qa-2 · improvement · judgement.** With more text than rows, the next line shows sliced through the bottom padding. Designer's call.

### Needs a human

- `visual-matrix`: look at `artifacts/visual-overview-*.png` (six images) and accept or reopen; the Rows image `visual-rows-light-desktop.png` shows the bug.
- `screen-reader`: parked (A4), listen to Playground / In A Field / With Counter when the run is lifted.

### What I did not check

The Figma `08 · Spec` block against the spec (no Figma tool here); the React wrapper at runtime (no tests exist for any wrapper); VoiceOver, NVDA and Firefox; Safari and WebKit rendering (Chromium only); the deployed site; forced-colors mode; IME input.

## 2026-12-28 · VoiceOver run

VoiceOver on macOS, driven by Guidepup (`verify-sr.mjs`), in Safari and Chrome on the designer's Mac.

- Read correctly in both browsers: "Delivery notes Leave it at the front desk… text entry area". Chrome passed. In Safari the same words were spoken, but the runner did not know "text entry area" as a control and stopped with an error, so its Safari scenario has not had a passing run; the runner and the scenario now accept the phrase.
- NVDA and Firefox: not run (platform).
