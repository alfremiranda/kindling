---
component: icon
specVersion: 0.1.0
run: "2026-12-02T22:30:00Z"
trigger: change
verdict: fail
automated:
  tests: "1530/1530"
  axe: 2
  contrast: pass
  tokens: pass
  modes: pass
  devices: pass
  reducedMotion: pass
  codeConnect: pass
manual: [visual-matrix]
aiLook: { hits: 0, verdict: pass, codes: [] }
dod: [C1, C2, C3, C4, C7, C9, C10, C14, C15, C17, C18, C19, C20, C21, C22, C23, C30, C31, C32, C33]
artifacts:
  - packages/core/src/icon/artifacts/run1/ax-diff.txt
  - packages/core/src/icon/artifacts/run1/i1-run1.txt
  - packages/core/src/icon/artifacts/run1/i2-axe-dark.txt
  - packages/core/src/icon/artifacts/run1/i3-unknown.txt
  - packages/core/src/icon/artifacts/run1/new-glyphs-8x-dark.png
  - packages/core/src/icon/artifacts/run1/new-glyphs-8x-forced.png
  - packages/core/src/icon/artifacts/run1/new-glyphs-8x-light.png
  - packages/core/src/icon/artifacts/run1/story-runtime.txt
  - packages/core/src/icon/artifacts/run1/tests-summary.txt
  - packages/core/src/icon/artifacts/visual-overview-light-desktop.png
  - packages/core/src/icon/artifacts/visual-overview-light-tablet.png
  - packages/core/src/icon/artifacts/visual-overview-light-mobile.png
  - packages/core/src/icon/artifacts/visual-overview-dark-desktop.png
  - packages/core/src/icon/artifacts/visual-overview-dark-tablet.png
  - packages/core/src/icon/artifacts/visual-overview-dark-mobile.png
  - packages/core/src/icon/artifacts/visual-playground-zoom200.png
  - packages/core/src/icon/artifacts/visual-playground-320.png
  - packages/core/src/icon/artifacts/visual-overview-reduced-motion.png
  - packages/core/src/icon/artifacts/visual-summary.json
  - packages/core/src/icon/artifacts/qa-scripts/lib.mjs
  - packages/core/src/icon/artifacts/qa-scripts/i1-run1.mjs
  - packages/core/src/icon/artifacts/qa-scripts/i2-axe-dark.mjs
  - packages/core/src/icon/artifacts/qa-scripts/i3-unknown.mjs
findings:
  - id: icon-qa-1
    type: improvement
    category: rule
    source: "W13-W14 Code Connect dry-run"
    observed: "As first written this finding was wrong. It said the dry-run could not be run because @figma/code-connect was absent. The truth was worse: had the tool been installed, a v1 dry-run over these files exits 0 with `[]`, passing having parsed nothing. And the mapping it would have passed was defective: icon.figma.ts keyed figma.enum('Name', ...) by the code-side kebab-case ids (`chevron-down`) while the Figma values are sentence case (`Chevron down`), so every lookup missed and every icon would have rendered name={undefined}. The tool migrated that mapping 'successfully' too. It surfaced on 2026-09-19 only because the live component set was read; no tool flagged it."
    expected: "Code Connect in CI fails on a mapping that parses but disagrees with Figma, and fails when it parses nothing (W13-W15)."
    fix: "Done 2026-09-19 (icon-log-3): a v2 template keyed by Figma's own values, and Tier 1 wired in CI: `figma connect parse` with a parsed-count assertion, plus a mutation-tested drift test against recorded Figma values, the spec and glyphs.ts (Icon's kebab keys fail it). Tier 2, `figma connect publish --dry-run`, is deliberately not wired: it needs a Figma token and a Dev/Full seat this plan does not have."
  - id: icon-qa-2
    type: improvement
    category: rule
    source: judgement
    observed: "The Mac's sandboxed device_bash VM has no bun installed and a stale hoisted @types/node@12.20.55, so `tsc`/`vitest` there report node: import errors for files that typecheck and pass cleanly (13/13) in the cloud sandbox where `bun install` correctly resolved @types/node@^26.5.0 for packages/core."
    expected: "bun install has been run against the real Mac checkout so its own tsc/vitest match the verified-clean cloud sandbox result."
    fix: "Run `bun install` from a real terminal on the Mac (not through the restricted device_bash shell) before trusting a local `bun test`/`bun typecheck` there."
  - id: icon-qa-3
    type: improvement
    category: drift
    source: "11 §5"
    observed: "Figma `12 · Changelog` on the Icon handoff frame has not been updated with this build's headline; push-to-figma / document-component has not run yet."
    expected: "The Figma changelog headline matches CHANGELOG.md's latest entry (11 §5, C35)."
    fix: "Run document-component (or the equivalent push-to-figma step) once it exists, to push the 2026-09-09 v0.1.0 headline back to node 64:256."
    drift: { kind: screen, figma: "64:256 · 12 · Changelog", code: "packages/core/src/icon/CHANGELOG.md", proposed: "Push the v0.1.0 headline to Figma once document-component is wired up.", breaking: false }
  - id: "icon-qa-4"
    type: "bug"
    severity: "minor"
    category: "a11y"
    source: "SC 1.4.3 Contrast (Minimum); AGENTS R2 and R18 (a hardcoded colour in a story)"
    where:
      story: "Overview"
      mode: "dark"
      device: "desktop"
      file: "packages/core/src/icon/icon.stories.ts:73"
    observed: "axe reports color-contrast on the Icon Overview and Loader stories in dark: 'Element has insufficient color contrast of 3.4 (foreground color: #6d7279, background color: #1e1f22, font size: 9.8pt)'. The size captions (icon.stories.ts:86 `color: #6d7279`) and the loader note (line 73) hard-code a grey that is fine on the light page (about 4.8:1) and not on the dark one. Present at 94db293 too (run1/i2-axe-dark.txt) and no other component's story does it; the component itself and the new glyphs are clean (axe 0 on the glyph fixtures in both modes)."
    expected: "AC icon-a11y-4 (axe 0 in both modes); SC 1.4.3 4.5:1 for the text in a story; R2 and R18: colours from tokens, right in both modes."
    repro: "Open atoms-icon--overview with globals theme:dark and run axe, or `node packages/core/src/icon/artifacts/qa-scripts/i2-axe-dark.mjs`."
    fix: "Use a foreground/muted semantic token for the captions and the note instead of #6d7279 (and the same page background it sits on in both modes)."
    ac: ["icon-a11y-4"]
  - id: "icon-qa-5"
    type: "bug"
    severity: "minor"
    category: "rule"
    source: "AC icon-cnt-1; icon.spec.json behavior (\"unknown name renders nothing and logs a dev-only warning; never a broken box\")"
    where:
      story: "Playground"
      mode: "light"
      device: "desktop"
      file: "packages/core/src/icon/ds-icon.ts:107"
    observed: "A name that is an Object.prototype key is not 'unknown' to the lookup: `GLYPHS['constructor']` is a function, so `if (!body)` passes and `unsafeSVG(body)` throws 'unsafeSVG() called with a non-string value' from render. Real output, identical at 94db293 and HEAD: name 'constructor', 'toString', '__proto__', 'hasOwnProperty' and 'valueOf' each throw (i3-unknown.txt), with no warning logged and no empty box; every ordinary unknown name ('sunny', 'Sun', ' sun', '', 'dowload', 'sun-moon', 'arrow-down') behaves as specified: nothing rendered, one console warning, a 20 x 20 empty host, nothing in the AX tree, identical before and after this change. Also: removing the name attribute sets name to null and warns 'unknown icon name \"null\"' instead of using the default `plus` (same on both builds). Only reachable by feeding data as the name."
    expected: "icon-cnt-1: an unknown name renders nothing and warns, never throws."
    repro: "document.body.innerHTML = '<ds-icon name=\"constructor\"></ds-icon>' in any Storybook story: the render throws."
    fix: "Look up with `Object.hasOwn(GLYPHS, this.name)` (or a null-prototype table) so inherited keys are unknown."
    ac: ["icon-cnt-1"]
  - id: "icon-qa-6"
    type: "improvement"
    category: "content"
    source: "AC icon-bld-1; icon.mdx"
    where:
      story: "Docs"
      mode: "light"
      device: "desktop"
      file: "packages/core/src/icon/icon.mdx:15"
    observed: "Counts left behind: icon.mdx hero meta says '22 glyphs' (26 ship; it said 22 when 23 shipped); the icon-bld-1 criterion's `parameters.name` list has 22 names, without user, sun, moon and download, while its `given` text now says 'the 26 shipped Lucide ids'. The test of icon-bld-1 walks GLYPHS, so nothing fails."
    expected: "The docs and the criterion say what ships (26)."
    fix: "Change the hero meta to 26 glyphs (better: derive it from ICON_NAMES.length) and add the four names to the icon-bld-1 parameters."
  - id: "icon-qa-7"
    type: "improvement"
    category: "visual"
    source: "judgement; 08 §5 visual-matrix review"
    where:
      story: "Overview"
      mode: "light"
      device: "desktop"
      file: "packages/core/src/icon/icon.stories.ts:84"
    observed: "The Overview shows 26 glyphs in three rows with no names (visual-overview-light-desktop.png). Someone checking the three new ones against Figma has to count to the 24th, 25th and 26th, and the docs have no gallery that names them either."
    expected: "A designer reviewing a set can tell which glyph is which (the matrix is the manual pass)."
    fix: "Add the glyph id as a caption in a one-size grid (or a title attribute) in Overview."
  - id: "icon-qa-8"
    type: "improvement"
    category: "content"
    source: "judgement; glyphs.ts header \"verbatim from lucide-static v1.43.0\", icon.spec.json flags[icon-set-subset]"
    where:
      file: "packages/core/src/icon/glyphs.ts:6"
    observed: "Provenance could not be checked: lucide-static 1.43.0 is not installed. Against the only local Lucide copy (lucide 1.11.0, in the bun cache) sun matches exactly, download has the same three paths in a different order, and moon does not: the repo has `M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z` (the older crescent), lucide 1.11.0 has `M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401`. check-circle and calendar, shipped earlier, also differ from 1.11.0 in the same way, so the set follows an older revision; the builder says the Figma vectors are the same paths as the repo's. I could not read Figma, so whether the Figma moon is the older or the newer crescent is not confirmed by QA."
    expected: "'Verbatim' names one source; the glyph in code equals the glyph in Figma (05 F27a)."
    fix: "Name the Lucide revision the glyphs were taken from (the header says 1.43.0, which does not match), and have the designer glance at the moon in Figma against `artifacts/run1/new-glyphs-8x-light.png`."
---

# Icon — QA report

## Run 2 · 2026-12-02T22:30:00Z · trigger change (QA of icon-log-6, commit 78af3a0, HEAD 08b9568, nothing pushed; the sun, moon and download glyphs) · verdict fail

**Run line.** HEAD 08b9568 on port 6115 and a build of 94db293 on 6116 for comparison (both from side builds in the scratchpad, stopped at the end; `storybook-static` not touched). Chromium (Playwright) only. **VoiceOver was not started.** Figma was not read (no Figma tool in this session), so "the three new glyphs look like the Figma shapes" is **not verified by QA**.

**Verdict: fail**, by the rule that a layer that should pass does not: axe is not 0 on the Icon stories in dark (icon-qa-4, two story captions in a hard-coded grey, 3.4:1). It is a minor bug in story text, present at 94db293, not in the component or the new glyphs, and it is two colour values to fix. Everything about the three new glyphs passes. If the caller reads the rule as 'minor bugs in story chrome do not fail a component', this is pass-with-improvements; the rule as written says fail.

### Layers

| Layer | Result |
|---|---|
| 1 Static | **pass**. 20/20 tasks, core 1328/1328 (Icon 13), react 16, theme 55, motion 15, docs-kit 24, figma 92 = 1530/1530; typecheck 14/14. Spec, ACs, 6 mini-logs and this report valid. `figma-properties.json` records the Icon set with 26 names, `recordedAt` 2026-12-02; icon.spec.json `readAt` 2026-12-02T21:30:00Z; the drift test accepts the same day, so no drift. Not read live. |
| 2 AX tree and behaviour | **fail (icon-qa-4)**. `verify-story-runtime.mjs` 239/0. Overview renders 78 icons (26 x sm, md, lg), 26 distinct glyph markups, no empty svg, boxes 16, 20 and 24 px (`run1/i1-run1.txt`). Decorative icons (aria-hidden) are absent from the AX tree; named ones are `image "<label>"`, one node each, no focus stop, nothing exposed as invalid; checked for the three new glyphs decorative, named, and inside a button. axe 0 on Playground, Small, Medium, Large and the glyph fixtures in both modes, and **1 color-contrast each on Loader and Overview in dark** (story captions, also at 94db293). Total 2. AX and Tab path of every other story identical to 94db293 (`run1/ax-diff.txt`; the Overview differs only by having 78 not 69 icons; Loader by the scope name in its note). |
| 3 Visual, zoom, reflow | **pass**. `verify-visual.mjs icon` 9/9 clear (first run of this script for Icon: matrix, 200 % zoom, 320 px, reduced motion). The matrix, the 8x sheets of the new glyphs in light, dark and forced colours, and the mobile Overview looked at: nothing clipped; the 26 glyphs wrap cleanly at 390 px. |
| 4 Screen reader | **not run (VoiceOver not started; decorative and named icons are unchanged in behaviour, the designer passed them on 2026-09-12)** |
| 5 Live site | **not run (commit not pushed)** |

### The three new glyphs at 16, 20 and 24 (`run1/i1-run1.txt` I2, `run1/new-glyphs-8x-*.png`)

All nine instances: 16, 20 and 24 px boxes, viewBox 0 0 24 24, stroke currentColor, stroke-width 2 in 24-grid units, so 1.33, 1.67 and 2.00 px painted (the same scaling the Figma stroke note says), round caps and joins, fill none. Painted pixels equal the token: light rgb(46,49,52) on rgb(249,250,251) (about 12:1), dark rgb(240,242,243) on rgb(30,31,34) (18.7:1). Forced colours: stroke and ink become CanvasText (black on white in the emulation), still readable. By eye at 8x: the sun is a ring with eight rays, the rays on the 45-degree diagonals shorter than the straight ones as in Lucide; the moon is a plain crescent, closed shape; download is an arrow into an open tray with rounded lower corners. At 16 px the sun rays and the tray stay distinct. Whether these are **the same shapes as the Figma variants 480:3, 480:5 and 484:2351 is the builder's claim, not mine**; icon-qa-8 says what I could and could not compare against Lucide.

### The unknown name (`run1/i3-unknown.txt`)

18 names tried on both builds: the 13 ordinary unknown ones (including empty, wrong case, spaces, near misses) behave as before: nothing rendered, one warning, empty 20 x 20 host, no AX node, identical on 94db293 and HEAD. At 94db293 `sun`, `moon` and `download` were unknown and rendered nothing; now they render. The five prototype names throw (icon-qa-5, pre-existing).

### Findings

icon-qa-4 (minor bug, story captions fail contrast in dark), icon-qa-5 (minor bug, an Object.prototype name throws), icon-qa-6 (stale counts: "22 glyphs" in the docs, 22 names in the AC), icon-qa-7 (Overview has no glyph names), icon-qa-8 (provenance: moon differs from the local Lucide, header names an uninstalled version). icon-qa-1 to -3 (older process notes) are untouched.

### Left for the designer

Compare the three glyphs with the Figma vectors by eye (this run could not); `visual-matrix`.

### Not checked

Figma (live), VoiceOver, NVDA, Firefox, Safari, real Windows High Contrast, React wrapper rendering of the new names, lucide-static 1.43.0 (not installed).

---

## Run 1 · 2026-09-09 · trigger build (the original report, unchanged)

**Verdict: pass-with-improvements.** No blockers or majors. Three process/tooling improvements below, all outside the component's own behavior.

## Automated

- **Tests** — 13/13 pass (`bunx vitest run src/icon/icon.test.ts`), one `it` per testable AC id in `icon.ac.md` (icon-bld-1, icon-bld-2, icon-trn-1, icon-a11y-1/2/3/4, icon-cnt-1).
- **axe** — 0 violations across a decorative and a labelled instance, in both `light` and `dark` (`data-theme`).
- **Contrast** — verified programmatically against the real generated `packages/tokens/dist/tokens.css` (not hardcoded literals): `icon/foreground/default` vs `color/background/default` is ≥ 3:1 in both modes. This test is also the regression guard for the dark-mode token bug fixed this run (see *Decisions* in `CHANGELOG.md`) — it explicitly asserts the dark value differs from the light value.
- **Tokens** — `bun run build && node scripts/validate.mjs` in `packages/tokens`: 0 failures, 1 pre-existing unrelated warning (42 unaliased primitives). Rebuilt and re-validated after the `build.mjs` fix and the new `duration/loop` / `easing/linear` motion tokens.
- **Modes** — both `light` and `dark` covered by the contrast test and both axe runs; no full visual screenshot comparison was captured (see *Manual*, `visual-matrix`).
- **Devices** — skipped. Icon has no responsive behavior (`icon-rsp-1` is `notApplicable` in `icon.ac.md`); `size` is a code-only prop with no device binding.
- **Reduced motion** — pass. `duration/loop` resolves to `0ms` under `prefers-reduced-motion: reduce` in the real generated `motion.css`, stopping the loader's `@keyframes` rotation; asserted directly rather than via a rendered animation (happy-dom does not run CSS animations).
- **Code Connect** — skipped in this run. `figma/code-connect/icon.figma.ts` existed but nothing checked it, and its mapping was wrong (icon-qa-1, reworded 2026-09-19). Since `icon-log-3` the tokenless check runs in CI (`bun run --filter @ds/figma test`); Dev Mode rendering of the snippet is not verifiable on this plan.

## Manual — completed by designer

- **screen-reader** (2026-09-12) — VoiceOver pass on the Playground story, both `label` states. Decorative (no `label`) correctly skipped by VoiceOver — `aria-hidden` on the SVG holds. Labelled (`label` set) correctly announced with the label text as the accessible name, `role="img"`. Matches icon.mdx's Accessibility section and `icon.ac.md`'s icon-a11y AC ids.

## Manual (left for the designer)

- **visual-matrix** — Overview × {light, dark} × {desktop, tablet, mobile} screenshot matrix; not captured this run (no screenshot tooling invoked).

## Anti-"AI look"

0 hits against `01-principles.md` §4. Icon is a single glyph with no layout, color-fill, or type choices of its own to trip A1–A11 — colour, size and motion are entirely token-driven.

## Kindling rule checks (08 §3)

K1 (no literal visual values), K2 (component tokens, no primitives), K5 (kebab-case attributes — `leading-icon`-style n/a, but `name`/`size`/`label` are all plain attributes), K10 (eight required files + spec validate), K11 (testable↔test mapping), K12 (story order/content), K13 (mini log entry) all verified. K3/K4/K6 (disabled/min-height/events) are not applicable — Icon has no disabled state and dispatches no custom events. K7/K8/K9 partially covered by the automated section above; the full screenshot-based K7/K8 pass is the `visual-matrix` manual item.

## Open

See `CHANGELOG.md`'s `open` field: should the 22-glyph set grow ahead of demand, or wait for each new component to request its own icon?
