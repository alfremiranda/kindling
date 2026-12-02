---
component: icon
specVersion: 0.1.0
run: "2026-12-02T23:25:00Z"
trigger: change
verdict: pass-with-improvements
automated:
  tests: "1534/1534"
  axe: 0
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
  - packages/core/src/icon/artifacts/run3/i1-run1.txt
  - packages/core/src/icon/artifacts/run3/r3-fixes.txt
  - packages/core/src/icon/artifacts/run3/r3-ax.txt
  - packages/core/src/icon/artifacts/run3/r3-docs.txt
  - packages/core/src/icon/artifacts/run3/r3-null-name.txt
  - packages/core/src/icon/artifacts/run3/story-runtime.txt
  - packages/core/src/icon/artifacts/run3/new-glyphs-8x-light.png
  - packages/core/src/icon/artifacts/run3/new-glyphs-8x-dark.png
  - packages/core/src/icon/artifacts/run3/new-glyphs-8x-forced.png
  - packages/core/src/icon/artifacts/qa-scripts/lib3.mjs
  - packages/core/src/icon/artifacts/qa-scripts/r3-fixes.mjs
  - packages/core/src/icon/artifacts/qa-scripts/r3-unchanged.mjs
  - packages/core/src/icon/artifacts/qa-scripts/r3-ax.mjs
  - packages/core/src/icon/artifacts/qa-scripts/r3-docs.mjs
  - packages/core/src/icon/artifacts/qa-scripts/r3-null.mjs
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
  - id: "icon-qa-6"
    type: "improvement"
    category: "content"
    source: "AC icon-bld-1"
    where:
      file: "packages/core/src/icon/icon.ac.md:9"
    observed: "Half fixed. The docs now say what ships: the rendered Docs page hero meta reads '26 glyphs' (icon.mdx:15; run3/r3-docs.txt). The icon-bld-1 criterion is still stale: its `parameters.name` list in icon.ac.md has 22 names, and the four missing are user, sun, moon and download (checked by diffing it against the keys of glyphs.ts, 26), while its `given` text says 'the 26 shipped Lucide ids' (lines 9 and 23). The commit did not touch icon.ac.md. The test of icon-bld-1 walks GLYPHS, so nothing fails."
    expected: "The criterion says what ships (26), as its own given text and the docs do."
    fix: "Add user, sun, moon and download to icon-bld-1 parameters.name in icon.ac.md (and regenerate or hand-sync it the way the other criteria are)."
    ac: ["icon-bld-1"]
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
    source: "judgement; glyphs.ts header, icon.spec.json flags[icon-set-subset]"
    where:
      file: "packages/core/src/icon/glyphs.ts:6"
    observed: "The header now says sun, moon and download were taken from the Figma vectors (480:3, 480:5, 484:2351) and that moon is the classic crescent that newer Lucide releases redraw; that is accurate against what QA found in run 2 (lucide 1.11.0 draws a different moon) and the provenance gap for those three is closed. Still open: the same header says every other glyph is 'verbatim from lucide-static v1.43.0', which is not installed and which QA could not check (check-circle and calendar also differ from the 1.11.0 copy). And whether the Figma vectors equal the shapes in code is not verified by QA (no Figma tool): by eye at 8x (run3/new-glyphs-8x-*.png) the sun is a ring with eight rays, the four diagonal ones shorter, the moon a closed crescent with its tips pointing up-right and the lower-left curve full, download an arrow into an open tray with rounded lower corners; the designer must put these next to nodes 480:3, 480:5 and 484:2351."
    expected: "The glyph in code equals the glyph in Figma (05 F27a); the header names one real source."
    fix: "Designer compares the three glyphs with Figma by eye; builder names the revision the older glyphs actually came from, or says 'revision unknown'."
  - id: "icon-qa-9"
    type: "improvement"
    category: "rule"
    source: "AC icon-bld-2 (name defaults to plus); icon.spec.json props[name].default"
    where:
      story: "Playground"
      mode: "light"
      device: "desktop"
      file: "packages/core/src/icon/ds-icon.ts:107"
    observed: "Removing the name attribute from an element that had one sets `name` to null, not the default: on 75ae9f5 `el.removeAttribute('name')` leaves name null, nothing renders and the console warns 'unknown icon name \"null\"' (run3/r3-null-name.txt); an element created without the attribute does default to plus with the glyph. Setting name to null or undefined by property does the same (r3-fixes.txt B2). Seen in run 2 and mentioned there inside icon-qa-5; it was not part of that fix and is a different path (an attribute removed, not an inherited key). Only reachable by code that clears the attribute."
    expected: "icon-bld-2: no name means plus. icon-cnt-1 stays true either way (nothing breaks, one warning)."
    fix: "Optional: treat null/undefined as the default in render (`this.name ?? 'plus'`), or leave it and document that a cleared name is unknown. Not a blocker; no test covers it."
---

# Icon — QA report

## Run 3 · 2026-12-02T23:25:00Z · trigger change (narrow re-verification of icon-log-8, the fixes of run 2; commit 75ae9f5, local, not pushed) · verdict pass-with-improvements

**Run line.** HEAD 75ae9f5 built into a side Storybook (scratchpad `sb-run3`) and served on port 6115; the run-2 side build (scratchpad `sb-run2`, an older build, before sun/moon/download) on 6116 for before-and-after of icon-qa-4 and icon-qa-5. Ports used: 6115, 6116 (and 6007, by the repo's own `bun run test`, see below). Chromium (Playwright) only. **VoiceOver was not started.** Figma was not read (no Figma tool in this session). **A deviation to state:** the repo scripts `bun run build` and `bun run test` rewrite `apps/storybook/storybook-static` (turbo outputs, `storybook build -o storybook-static`); I ran both for layer 1 before noticing the brief said not to touch it. The directory now holds a build of this same HEAD (a clean tree), nothing was edited by hand and nothing else read it, but it was touched.

**Verdict: pass-with-improvements.** icon-qa-4 and icon-qa-5 are fixed and verified on real output; icon-qa-6 is half fixed (docs yes, the AC parameter list no); icon-qa-8 is narrowed. No blocker or major. A rule that failed in run 2 (axe 0 in both modes) now passes.

### Layers

| Layer | Result |
|---|---|
| 1 Static | **pass**. `bun run typecheck` 14/14, `bun run build` 7/7, `bun run test --force` 14/14 tasks, exit 0 (includes the storybook browser batteries, tooltip 71/71 and the sr matcher 17/17). Counts re-run per package: core 1332 (Icon 14, one new test for the prototype names), react 16, theme 55, motion 15, docs-kit 24, figma 92 = 1534/1534. Spec, ACs, 8 mini-logs and this report valid against their schemas. Code Connect recording: `figma-properties.json` Icon has 26 options ending User, Sun, Moon, Download, `recordedAt` 2026-12-02; spec `readAt` 2026-12-02T21:30:00Z; figma tests 92/92 incl. the drift test; no drift. Not read live. |
| 2 AX tree and behaviour | **pass**. `verify-story-runtime.mjs` 239 entries, 0 failures. Every story light and dark: no focus stop (Tab x4 stays on body), nothing exposed as invalid, no repeated names; only Loader exposes a node, `image "Loading"`, one (`run3/r3-ax.txt`). Overview 78 icons (26 x 16, 20, 24 px), 26 distinct markups, no empty svg (`run3/i1-run1.txt` I1). New glyphs: decorative ones absent from the AX tree, named ones one `image` node each, also inside a button (I3). **axe 0 on all 6 stories in light and 0 in dark, plus the glyph fixtures** (I4, total 0); at the run-2 build the same script gives 2 (Loader and Overview in dark). |
| 3 Visual, zoom, reflow | **pass**. `verify-visual.mjs icon` 9/9 clear (these overwrote the run-2 images of the same names). Looked at the dark desktop and light mobile Overview: captions sm, md, lg are readable in dark, nothing clipped, 26 glyphs wrap in three rows at 390 px. Reduced motion: loader has 0 running animations (1 without the preference). Forced colours: the new glyphs paint black on white (CanvasText). |
| 4 Screen reader | **not run (VoiceOver not started; decorative and named icons are unchanged in behaviour, designer pass of 2026-09-12)** |
| 5 Live site | **not run (commit not pushed)** |

### icon-qa-4: captions, closed (`run3/r3-fixes.txt` A)

axe: 0 violations on Playground, Small, Medium, Large, Loader and Overview in light and in dark on 75ae9f5; 2 on the run-2 build ("insufficient color contrast of 3.4 (foreground color: #6d7279, background color: #1e1f22, font size: 9.8pt (13px)" on Loader and Overview in dark). Measured on the rendered text (computed colour against the first opaque ancestor background): `--ds-color-foreground-muted` resolves to #575b61 in light and #c9ccd1 in dark; the captions sm, md, lg and the Loader note (p, code, em) are rgb(87,91,97) on rgb(249,250,251) = **6.54:1** in light and rgb(201,204,209) on rgb(30,31,34) = **10.23:1** in dark, 13 px, well over 4.5:1. The inline style still carries a `#6d7279` fallback in `var(--ds-color-foreground-muted, #6d7279)`; it is never used while the token loads, so not a finding (a literal remains in the story source, R18 spirit; mention only).

### icon-qa-5: names that are Object.prototype keys, closed (`run3/r3-fixes.txt` B, B2, B3)

On 75ae9f5, as an attribute on a fresh element, each of constructor, toString, valueOf, hasOwnProperty, `__proto__`, isPrototypeOf, propertyIsEnumerable, toLocaleString, `__defineGetter__`, `__lookupGetter__` (and call, apply, bind, prototype, length, name): no svg, 20 x 20 empty host, `updateComplete` resolves (no throw), exactly 1 console warning ('unknown icon name "<name>" — rendering nothing'), 0 console errors, 0 page errors, 0 images in the AX tree. At the run-2 build the first ten threw "unsafeSVG() called with a non-string value" with no warning (the other six were fine there too). Names set after the element exists, on a rendered `sun` with a label: property toString, constructor, valueOf, hasOwnProperty and attribute `__proto__` each leave nothing; setting `moon` then `sun` brings the labelled svg back (role img, aria-label Light); an object whose String() is "constructor" also renders nothing; null, undefined, 7, a function, {} and [] render nothing. One warning per render (12 warnings for the 12 invalid assignments of that sequence), 0 console errors, 0 page errors. Five prototype names in a row on one element: 5 warnings. The new unit test (5 names, 5 warnings) agrees.

### icon-qa-6: counts, half done (`run3/r3-docs.txt`)

Rendered Docs page (`viewMode=docs&id=atoms-icon--docs`): hero meta "Spec 0.1.0 / Figma 63:560 / 26 glyphs", the only count phrase on the page. icon.spec.json says 26 (lines 168, 190). **icon.ac.md still lists 22 names in icon-bld-1 parameters.name**, missing user, sun, moon and download, while its given says 26 (finding kept, narrowed).

### icon-qa-8: provenance note, narrowed; designer, please look

The glyphs.ts header now says sun, moon and download came from the Figma vectors and that moon is the classic crescent. Kept as a note for the designer: my 8x captures (`run3/new-glyphs-8x-light.png`, `-dark`, `-forced`; 16, 20, 24 px for each glyph) show, by eye: **sun** a ring with eight round-capped rays, the four on the diagonals shorter than the four straight ones; **moon** a single closed crescent, round-joined, tips to the upper right and a full curve at lower left (the older Lucide crescent, not the newer redrawn one); **download** a down arrow with a chevron head entering an open tray whose lower corners are rounded and whose side walls are short. These look like standard Lucide shapes at consistent weight with the other glyphs in the Overview. I cannot say they equal Figma nodes 480:3, 480:5 and 484:2351; put the 8x sheet next to them. icon-qa-7 (names under the Overview glyphs) was deliberately not done and stays an improvement.

### New finding

icon-qa-9 (improvement): removing the `name` attribute leaves name null and warns 'unknown icon name "null"' instead of using the default `plus` (`run3/r3-null-name.txt`); pre-existing, noted in run 2 only inside icon-qa-5.

### Findings after this run

Closed: icon-qa-4, icon-qa-5. Open improvements: icon-qa-1 to -3 (older process notes, untouched), icon-qa-6 (AC list), icon-qa-7 (names under the glyphs), icon-qa-8 (designer's Figma comparison; older glyphs' revision), icon-qa-9. No bugs open.

### Left for the designer

Compare sun, moon and download with the Figma vectors by eye; accept `visual-matrix` (artifacts/visual-overview-*).

### Not checked

Figma (live), VoiceOver, NVDA, Firefox, Safari, real Windows High Contrast, React wrapper rendering of the new names, lucide-static 1.43.0 (not installed), the live site.

---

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
