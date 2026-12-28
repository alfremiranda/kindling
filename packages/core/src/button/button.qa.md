---
component: button
specVersion: 0.2.0
run: "2026-12-23T17:50:00Z"
trigger: change
verdict: pass-with-improvements
automated:
  tests: 143/143
  axe: 0
  contrast: pass
  tokens: pass
  modes: pass
  devices: pass
  reducedMotion: pass
  codeConnect: skipped
manual: [screen-reader, visual-matrix, zoom-review]
aiLook: { hits: 0, verdict: pass, codes: [] }
dod: [C7, C8, C9, C10, C11, C14, C15, C16, C17, C18, C19, C20, C21, C22, C23, C24, C26, C30, C31, C32, C33]
findings:
  - id: button-qa-3
    type: improvement
    category: responsive
    source: "05 F28 · 10 §5"
    observed: "The hit-area extender is in the mobile-first base and removed by one @media (min-width: 1280px) block, the Layout-mode boundary the token build uses, because CSS cannot read a custom property inside @media. The Storybook Device toolbar sets [data-device], which does not toggle it, so the extender can only be seen by resizing the viewport. The spec note now says `sm` and `md` (40 < 44); `lg` is never extended."
    expected: "Forcing a device in Storybook shows the extender."
    fix: "Known testing limitation, accepted. If a device-aware mechanism for component CSS ever exists (a token-driven touch-target size that differs per Layout mode would let the extender read it directly), switch to it. Until then resize the viewport, or rely on the browser check, which does."
    ac: [button-rsp-2]
    where: { device: tablet }
  - id: button-qa-4
    type: improvement
    category: rule
    source: "W13-W14 Code Connect dry-run"
    observed: "figma/code-connect/button.figma.ts was a v1 mapping that nothing in CI exercised. Read against the live file on 2026-09-19 its figmaProperty names were all correct (Variant, Size, Leading icon, Trailing icon), but it ignored two W15 requirements: the `Label` text property (hard-coded 'Save changes' instead of children) and the Leading / Trailing instance swaps (hard-coded `plus` / `arrow-right`). A v1 dry-run over it would have exited 0 with `[]`."
    expected: "Code Connect in CI fails on a mapping that parses but disagrees with Figma, and fails when it parses nothing (W13-W15)."
    fix: "Done 2026-09-19 (button-log-5): a v2 template mapping Label to children and both swaps through Icon's metadata, with `State` deliberately unmapped and said so in the file; covered by the Tier 1 check (see icon-qa-1). Not verifiable on this plan: Dev Mode rendering of the swap chain (getInstanceSwap to Icon's executeTemplate to metadata.props.name), which needs a Dev/Full seat."
  - id: button-qa-6
    type: improvement
    category: drift
    source: "11 §5"
    observed: "Figma `12 · Changelog` on the Button handoff frame (70:361) does not carry this build's headline, and this run did not read Figma, so whether the Size default now reads Medium is unknown; props[size].note in the spec still describes it as Small."
    expected: "The Figma changelog headline matches CHANGELOG.md's latest entry (11 §5, C35); once Size reads Medium, Read is re-run to drop the note."
    fix: "Run document-component once it exists; re-run read-figma-component after Alfredo confirms Size = Medium."
    drift: { kind: screen, figma: "70:361 · 12 · Changelog", code: "packages/core/src/button/CHANGELOG.md", proposed: "Push the button-log-3 headline once document-component exists; drop props[size].note after the Figma default reads Medium.", breaking: false }
  - id: button-qa-7
    status: resolved
    type: improvement
    category: rule
    source: "AGENTS.md R23 · button-log-8 · docs/rulings.md (Cowork 2026-11-10, aria refs on every ds-* control)"
    observed: "button-log-8 (v0.2.5) added ariaDescribedByElements / ariaLabelledByElements through the AriaRefs mixin (ds-button.ts:2, :61). It works: in real Chromium a cloned ds-button with ariaDescribedByElements=[p] exposes button name 'Go', description 'Saves the draft'; with ariaLabelledByElements=[span] the name is 'Named by ref'; the inner button carries ariaDescribedByElements.length 1 and no stray aria-description / aria-label, host has no aria-* attributes. But grep finds no mention of AriaRefs, aria-refs or ariaDescribedByElements in button.test.ts, button.ac.md, button.spec.json or button.stories.ts, so nothing in the repo guards the contract for Button (Dialog, Checkbox and Select have tests or QA scripts for it)."
    expected: "A contract added to a component has an AC id and a test (08 Q13); Button's version of the shared aria-refs contract is asserted."
    fix: "Add an AC (a11y category) and a test in button.test.ts for both properties, or a case in verify-button-browser.mjs that reads the AX tree as above; add the API to the spec's a11y block if the schema has a home for it."
    where: { story: Playground }
---

# Button — QA report

**Verdict: pass-with-improvements.** Re-run 2026-12-23 after v0.2.5 (aria refs forwarding). No blockers or majors. Four improvements are open (qa-3 a known limitation, qa-4 Code Connect, qa-6 Figma changelog drift, qa-7 the new aria-refs contract has no AC or test). The other three from the first build are resolved in the review pass (see *Resolved in review*).

## Automated

- **Unit tests** — 135/135 (`cd packages/core && bunx vitest run src/button`). One `describe` per testable criterion id in `button.ac.md`; the 7 `testable: false` ids are `button-int-6`, `int-7`, `rsp-1`, `a11y-6`, `cnt-1`, `cnt-3`, `cmp-7`. The suite is honest about what happy-dom cannot do (no layout, no `:hover`, no `@media`): styling criteria are asserted against the token references in `static styles`, cross-checked with the real `tokens.css` / `motion.css` and with `button.spec.json` (exactly the 90 `button/*` tokens the spec lists, no more, no fewer). It was mutation-tested: swapping the loading/disabled rule order, adding the native `disabled` attribute, and pointing the hover rule at the default token each fail the right tests.
- **Contrast (SC 1.4.3, 1.4.11)** — pass. For every variant × state except `disabled` (exempt as an inactive component), in light and dark: label ≥ 4.5:1 on its fill and any visible border ≥ 3:1, with alpha composited over `background/default` (F16b). Focus ring (`color/action/primary/focus`) ≥ 3:1 against `background/default` in both modes (SC 2.4.11). Dark mode inherits mode-invariant tokens from `:root`, as the cascade does.
- **Tokens (R1, R2, R5)** — pass. No colour literal, no raw `px` outside the `calc(… * 1px)` wrapper, no primitive token; every `var()` fallback equals the value the token build emits.
- **axe** — 0 violations, twice: in happy-dom on 12 configurations × 2 modes, and in real Chromium on all 20 stories × 2 modes with real layout and real colour contrast.
- **Full repo, forced (no cache)** — `bun run typecheck --force` 11/11, `bun run build --force` 6/6, `bun run test --force` 11/11; storybook test-runner 11 suites / 38 tests pass, story runtime "41 entries checked · 0 failures".

## Re-run 2026-12-23 (trigger: change, v0.2.5)

Linux headless run, no VoiceOver, no Chrome extension. Typecheck 15/15 forced. Unit tests 143/143 (`bunx vitest run src/button`). Storybook built (needs `STORYBOOK_DISABLE_TELEMETRY=1` in this sandbox, where the proxy refuses telemetry.vercel.com and `bun run build` exits 1 on the storybook package; environment, not code). `verify-button-browser.mjs` 85/85 (0 FAIL, incl. one named focusable node per story and axe 0 on 20 stories x light/dark), `verify-story-runtime.mjs` 286 entries, 0 failures, test-storybook 33 suites / 262 tests, `verify-visual.mjs button` 9/9 clear, reduced motion clear. Spec and all 8 mini-log entries validate against their schemas. Screenshots viewed (light desktop, dark mobile, 320 px): no clipping, focus rings intact, nothing off-token by eye. Screen-reader (Guidepup): not run (Linux, @guidepup not installed). Live site smoke: not run (no chrome tools). Figma drift: not checked (Figma not read); spec figma.readAt 2026-09-19 is older than the 2026-12-22 recording in figma-properties.json, so the spec is not newer than the recording, but whether Figma changed since is unknown.

## Real browser (Chromium via Playwright, built Storybook, 74 checks, all pass)

These are the checks happy-dom cannot make. The script is `apps/storybook/scripts/verify-button-browser.mjs` and runs from the storybook `test` script, so CI guards them. It was mutation-tested: removing the width reservation from the built bundle fails 7 of its checks.

- **Computed colours equal the tokens** for background, foreground and border on every variant in default, disabled and loading (45 cells × 2 modes), and on real `:hover`, `:active` and `:focus-visible` for every variant (× 2 modes).
- **Focus ring** is `3px solid` in `color/action/primary/focus` with a `3px` offset on keyboard focus, and is not drawn after a mouse click.
- **Keyboard** — Tab lands on the inner `<button>` once, Enter and Space each dispatch exactly one `ds-click`, the next Tab leaves, Shift+Tab steps back over it. A disabled button still takes keyboard focus (R8), dispatches nothing, and lets no native `click` reach the host. `disabled` + `loading` renders the disabled tokens with both ARIA attributes true.
- **Form relay** — `type="submit"` submits the ancestor form, `type="reset"` resets it, a disabled submit does nothing.
- **Sizes** — height 32 / 40 / 48, `min-height` on the button and none on the host, vertical padding 0, inline padding 12 / 16 / 20, gap 4 / 8 / 8, radius 6, border 1, label typography `14px / 17px / 500`; slotted icons measure 16 / 20 / 24.
- **Slots** — a slot that is off reserves no width of its own; a spinner is a `ds-icon` loader, 1 s, `linear`, infinite, in the label colour.
- **Loading keeps the width (button-cmp-4)** — idle and loading widths are identical at `sm`, `md` and `lg`, with no icon, a leading icon, a trailing icon and both (e.g. `md`, no icon: 155.8 px idle and loading; it was 127.8 → 155.8). An idle button with no leading icon reserves the spinner's box, `(size/icon/<size> + gap) / 2` on each side of the label, so the label stays centred; while busy the spinner sits at the padding edge.
- **Reduced motion** — with `prefers-reduced-motion: reduce` forced, the spinner's animation duration is `0s` and the button's transition duration is `0s`; there is no opacity pulse (07 T-c as corrected in 0.1.9).
- **Hit area (F28)** — at 800, 390 and 1279 px `sm` is 32 visual and hittable 6 px beyond each edge (44), `md` 40 visual and 2 px beyond each edge, `lg` never extended; at 1280 and 1400 px nothing is extended. The extender is the mobile-first base and one `min-width: 1280px` block removes it (10 D1); forcing `data-device` still does not toggle it, checked at 800 px (desktop forced: still extended) and 1400 px (mobile and tablet forced: still not).
- **Content and reflow** — a long label with spaces wraps inside a 200 px container, an unbreakable 70-character label stays inside it, `full-width` fills the container, and Overview has no horizontal overflow at 320 px or 640 px.

Two real defects were found by this pass and fixed before this report: the extender was 1 px short on each side (it was measured from the padding box, not the border box), and an unbreakable long label blew the button out to 527 px inside a 200 px container. Both now have wiring assertions in `button.test.ts` and are covered by the browser run.

## Resolved in review (0.2.1)

- **button-qa-1** — 03 N9, 07 P-a and the glossary's *Part* now distinguish a *public part* (a `::part()` / named-slot surface on one element) from a *sub-component* (its own export and eight files); 07 gained P-d for the former, which is what `button-cmp-1` tests. Kickoff 0.1.10.
- **button-qa-2** — loading keeps the width. `behavior[2]` won; `precedence[0]` and the spec's targetSize note were reworded so the two lines stop disagreeing. `button.spec.json` changed (5 lines) against the approved baseline; nothing structural.
- **button-qa-5** — the browser battery moved into the repo (above).

## Anti-"AI look" (01 §4)

0 hits on the Overview story in both modes. No gradients, glass or glow; `A7` clear (dark is `#1e1f22` / `#f9fafb`, not an inversion of black and white); radius is the `control` role; hover is a token colour change with no transform (A19). Inter is the system's own sans token, not a choice made here.

## Manual — left for the designer

- **screen-reader** — VoiceOver or NVDA on Playground and Overview: does a disabled button read as "dimmed", does a loading one announce as busy, does an icon-only button read its `aria-label`. The `aria-label` is set on `<ds-button>` and mirrored onto the inner `<button>`; axe is clean, but only a real screen reader says what a user hears.
- **visual-matrix** — Overview × light/dark × desktop/tablet/mobile captured 2026-12-23 in `artifacts/visual-*.png`; designer glances at them.
- **zoom-review** — a real 200 % browser zoom. Checked here only as the viewport-width equivalent (no overflow at 320 and 640 px).

## Not checked

Code Connect rendering in Dev Mode (not verifiable on this plan; the tokenless check is wired since `button-log-5`, `button-qa-4`), whether Figma's Size default now reads Medium, the Figma `12 · Changelog` headline, and the React wrapper's runtime behaviour (it typechecks; no test renders it — `createComponent` is the same call Icon uses). The Figma `08 · Spec` block still carries the pre-review wording of `behavior[2]`, `precedence[0]` and the target-size note; the repo's spec now differs from it until that is pushed.

## 2026-12-28 · VoiceOver run

VoiceOver on macOS, driven by Guidepup (`verify-sr.mjs`), in Safari and Chrome on the designer's Mac.

- Pass 2/2 in both browsers: "Save changes button", and disabled "Save changes dimmed button", reached with Tab. The first run failed because the scenario pressed Tab once too often and left the page; the scenario was corrected, the component was not changed.
- NVDA and Firefox: not run (platform).
