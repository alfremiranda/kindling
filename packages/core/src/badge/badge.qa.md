---
component: badge
specVersion: 0.2.0
run: '2026-12-23T18:40:00Z'
trigger: change
verdict: pass-with-improvements
automated:
  tests: 32/32
  axe: 0
  contrast: pass
  tokens: pass
  modes: pass
  devices: pass
  reducedMotion: pass
  codeConnect: pass
manual:
  - screen-reader
  - visual-matrix
aiLook:
  hits: 0
  verdict: pass
  codes: []
artifacts:
  - packages/core/src/badge/artifacts/qa-scripts/behaviour.mjs
  - packages/core/src/badge/artifacts/qa-scripts/contrast.mjs
  - packages/core/src/badge/artifacts/qa-scripts/customicon.mjs
  - packages/core/src/badge/artifacts/qa-scripts/layout.mjs
  - packages/core/src/badge/artifacts/qa-scripts/lib.mjs
  - packages/core/src/badge/artifacts/qa-scripts/modes.mjs
  - packages/core/src/badge/artifacts/qa-scripts/sizes.mjs
  - packages/core/src/badge/artifacts/qa-scripts/tree.mjs
  - packages/core/src/badge/artifacts/qa-scripts/validate.mjs
  - packages/core/src/badge/artifacts/qa-scripts/valign.mjs
  - packages/core/src/badge/artifacts/run1-ax-trees.txt
  - packages/core/src/badge/artifacts/run1-battery-badge.txt
  - packages/core/src/badge/artifacts/run1-behaviour.txt
  - packages/core/src/badge/artifacts/run1-contrast.txt
  - packages/core/src/badge/artifacts/run1-layout.txt
  - packages/core/src/badge/artifacts/run1-modes.txt
  - packages/core/src/badge/artifacts/run1-story-runtime.txt
  - packages/core/src/badge/artifacts/run1-valign.txt
  - packages/core/src/badge/artifacts/visual-custom-icon-story.png
  - packages/core/src/badge/artifacts/visual-empty-and-number.png
  - packages/core/src/badge/artifacts/visual-forced-colors-dark.png
  - packages/core/src/badge/artifacts/visual-forced-colors-light.png
  - packages/core/src/badge/artifacts/visual-grayscale-light.png
  - packages/core/src/badge/artifacts/visual-incontext-200.png
  - packages/core/src/badge/artifacts/visual-incontext-400.png
  - packages/core/src/badge/artifacts/visual-incontext-fontsize200.png
  - packages/core/src/badge/artifacts/visual-inline-16.png
  - packages/core/src/badge/artifacts/visual-long-flex-item-120px-multiword.png
  - packages/core/src/badge/artifacts/visual-long-flex-item-120px.png
  - packages/core/src/badge/artifacts/visual-long-grid-1fr-100px-col.png
  - packages/core/src/badge/artifacts/visual-long-inline-in-p-width-150.png
  - packages/core/src/badge/artifacts/visual-long-overflow-hidden-100px.png
  - packages/core/src/badge/artifacts/visual-long-table-fixed-90px-cell.png
  - packages/core/src/badge/artifacts/visual-many-1200.png
  - packages/core/src/badge/artifacts/visual-many-320.png
  - packages/core/src/badge/artifacts/visual-overview-dark-desktop.png
  - packages/core/src/badge/artifacts/visual-overview-dark-mobile.png
  - packages/core/src/badge/artifacts/visual-overview-dark-tablet.png
  - packages/core/src/badge/artifacts/visual-overview-light-desktop.png
  - packages/core/src/badge/artifacts/visual-overview-light-mobile.png
  - packages/core/src/badge/artifacts/visual-overview-light-tablet.png
  - packages/core/src/badge/artifacts/visual-overview-reduced-motion.png
  - packages/core/src/badge/artifacts/visual-playground-320.png
  - packages/core/src/badge/artifacts/visual-playground-zoom200.png
  - packages/core/src/badge/artifacts/visual-rtl.png
  - packages/core/src/badge/artifacts/visual-slotted-icons.png
  - packages/core/src/badge/artifacts/visual-summary.json
  - packages/core/src/badge/artifacts/visual-text-spacing.png
  - packages/core/src/badge/artifacts/visual-with-icon-story.png
  - packages/core/src/badge/artifacts/run2-ax-trees.txt
  - packages/core/src/badge/artifacts/run2-battery-badge.txt
  - packages/core/src/badge/artifacts/run2-story-runtime.txt
  - packages/core/src/badge/artifacts/run2-custom-icon.png
  - packages/core/src/badge/artifacts/run2-in-context.png
  - packages/core/src/badge/artifacts/run2-long-label.png
  - packages/core/src/badge/artifacts/run2-playground-320.png
  - packages/core/src/badge/artifacts/run2-playground-zoom200.png
  - packages/core/src/badge/artifacts/run2-overview-light-desktop.png
  - packages/core/src/badge/artifacts/run2-overview-light-tablet.png
  - packages/core/src/badge/artifacts/run2-overview-light-mobile.png
  - packages/core/src/badge/artifacts/run2-overview-dark-desktop.png
  - packages/core/src/badge/artifacts/run2-overview-dark-tablet.png
  - packages/core/src/badge/artifacts/run2-overview-dark-mobile.png
dod:
  - C7
  - C8
  - C10
  - C13
  - C14
  - C15
  - C16
  - C17
  - C20
  - C22
  - C23
  - C27
  - C28
  - C30
  - C31
  - C32
  - C33
findings:
  - id: badge-qa-1
    type: bug
    severity: minor
    category: responsive
    source: SC 1.4.10 Reflow · AC badge-rsp-1 · judgement
    link: https://www.w3.org/WAI/WCAG22/Understanding/reflow.html
    where:
      story: Long Label
      device: mobile
      file: packages/core/src/badge/ds-badge.ts
    observed: 'With a label that cannot break, the host is clamped to its container (:host max-inline-size: 100%) but the pill inside is not: the host box says 120 x 24 while .root paints 304 x 24, so neighbours and the layout engine see a badge narrower than the one drawn. Measured (artifacts/run1-layout.txt): flex item 120 px, host 120 / root 304; grid column 100 px, host 100 / root 306; fixed table cell 90 px, host 90 / root 306. The painted pill covers the content of the next grid column and the next table cell (visual-long-grid-1fr-100px-col.png, visual-long-table-fixed-90px-cell.png: the neighbour''s ''x'' is overpainted by the label), and at 320 px the page scrolls sideways (scrollWidth 360 / 362 / 363 against 320). A multi-word label in a 150 px paragraph does the same (visual-long-inline-in-p-width-150.png: pill 212 px in 150). In an overflow:hidden container it is cut mid-label with no ellipsis. The AC lets the container decide and the badge never wraps or truncates, but the container cannot decide well when the host reports a width the pill does not have.'
    expected: 'badge-rsp-1: the badge grows with its label and the containing element decides what happens when there is no room; the host box should be the box that is painted, so the container can scroll, clip or widen to it. SC 1.4.10: reflow at 320 px without two-dimensional scroll where the content allows it.'
    repro: 'Open any Badge story and run in the page: document.body.innerHTML = ''<div style="display:grid;grid-template-columns:100px 1fr;width:240px"><div style="min-width:0"><ds-badge tone="warning" label="Thisisaverylongunbrokenstatuslabelwithnospaces"></ds-badge></div><div>x</div></div>''; then compare the badge''s getBoundingClientRect().width (100) with its shadowRoot .root width (306). Script: artifacts/qa-scripts/layout.mjs.'
    fix: 'Drop max-inline-size: 100% from :host so the host is as wide as the pill (auto-layout tables and flex rows then grow to it; fixed ones still overflow, but honestly), or give the label min-width: 0, overflow: hidden and text-overflow: ellipsis (it hides status text, so that is the designer''s call). Say in badge.mdx that a badge in a narrow cell needs a cell wide enough for its label.'
    ac:
      - badge-rsp-1
  - id: badge-qa-2
    type: bug
    severity: minor
    category: visual
    source: AC badge-bld-2 (icon of size/icon/sm) · AC badge-bld-5
    where:
      story: Custom Icon
      mode: light
      device: desktop
      file: packages/core/src/badge/ds-badge.ts
    observed: 'A slotted ds-icon keeps its own default size: in the Custom Icon story it is 20 x 20 (size md, reflected) inside the 16 x 16 .icon wrapper, so it overhangs by 2 px on every side and looks larger than the default glyph (16 x 16) of the With Icon story (visual-custom-icon-story.png against visual-with-icon-story.png). Nothing caught it because neither the Overview nor the battery slots one. Anything else slotted is unconstrained too: a 40 px tall svg in slot=icon painted 40 px tall in a 24 px badge, and two slotted icons overlap (run1-behaviour.txt, visual-slotted-icons.png); the slot is documented as one ds-icon, so those two are outside the contract.'
    expected: 'badge-bld-2: the icon is size/icon/sm (16). badge-bld-5: a slotted icon replaces the default glyph and should look like it.'
    repro: 'Storybook > Atoms/Badge > Custom Icon: the slotted ds-icon''s getBoundingClientRect() is 20 x 20, the .icon wrapper in the badge''s shadow root is 16 x 16. Script: artifacts/qa-scripts/customicon.mjs.'
    fix: Size the slotted icon from the wrapper (a ::slotted(ds-icon) rule with the icon size token) and clamp the slot (::slotted(*) with max-inline-size and max-block-size of the wrapper). Add size="sm" to the Custom Icon story either way, and a battery check that a slotted icon is 16 x 16.
    ac:
      - badge-bld-2
      - badge-bld-5
  - id: badge-qa-3
    type: improvement
    category: ac
    source: AC badge-cmp-1 · badge.mdx In context · judgement
    where:
      story: In Context
      device: desktop
      file: packages/core/src/badge/badge.ac.md
    observed: 'The criterion and the docs say a badge ''does not make the line it is in taller''. That holds for the heading (24/30: +0) and for any line of 28 px or more, which is what the battery measures. It does not hold for body sizes (run1-layout.txt, run1-valign.txt, vertical-align: middle as built): 12/16 +8 px, 14/20 +4 px, 14/24 +1.31 px, 16/24 +1.78 px, 16/1.5 +1.78 px, 16/28 and above +0. A 24 px box in a 20 px line must grow it, so 14/20 (table cells, list rows) is a physical consequence and fine; but in a 24 px line a 24 px badge should add nothing, and middle alignment (which centres on the x-height) lifts the line by about 1.8 px. Decision 2 holds: of baseline, text-top, text-bottom, bottom and middle, middle is the best compromise (baseline gives +2 at 16/24 and +2 at 24/30; bottom gives +0 at 14/24 and 16/24 but sits 2 to 8 px low in larger text).'
    expected: 'The criterion and the docs say what is true: the badge is 24 px and centred on the text; a line shorter than 24 px grows to 24.'
    fix: 'Reword badge-cmp-1 and the In context paragraph in badge.mdx. Optional: a small negative block margin on the host (about -2 px) so a 24 px line stays 24, only if the designer wants body-text lines untouched.'
    ac:
      - badge-cmp-1
  - id: badge-qa-4
    type: improvement
    category: visual
    source: judgement · Overview story · 01 §4
    where:
      story: Overview
      mode: light
      device: desktop
      file: packages/core/src/badge/badge.stories.ts
    observed: 'The Overview grid is auto-fit with a 180 px minimum, so at 1440 px each emphasis breaks as 6 + 4: the first row holds the five plain tones plus ''neutral · icon'', the second row starts at ''info · icon''; at 834 px it is three per row with the icon set split across rows (visual-overview-light-desktop.png, visual-overview-dark-tablet.png). The plain tones and the with-icon tones do not line up, which is the comparison the story exists to make.'
    expected: 'An Overview readable by row and column: the five tones in one row, plain over with-icon (the same kind of fix as field-qa-15).'
    fix: 'Story only: five columns per row down to a width, then wrap in fives, or one captioned row per icon state.'
  - id: badge-qa-5
    type: improvement
    category: content
    source: AC badge-int-2 · SC 1.1.1 · SC 1.4.1 · judgement
    where:
      story: Playground
      device: desktop
      file: packages/core/src/badge/ds-badge.ts
    observed: 'A badge with no label and no slotted text renders an empty chip (18 px wide, with its border), or a 38 px chip holding only an icon when icon is set, and exposes nothing to assistive technology (the icon is aria-hidden): the AX tree under the paragraph holds only the surrounding text (visual-empty-and-number.png, run1-behaviour.txt). No console warning, unlike Button for an icon-only button. A whitespace-only label behaves the same.'
    expected: The accessible text of the badge is its label (badge-int-2); an unlabeled badge would carry its meaning in colour and shape alone (SC 1.4.1).
    fix: Warn once in the console when a badge has no label and no slotted text, as Button does, and say so in badge.mdx; optionally render nothing when there is no text.
  - id: badge-qa-6
    type: improvement
    category: visual
    source: SC 1.4.11 Non-text Contrast · judgement
    where:
      story: Overview
      mode: dark
      device: desktop
    observed: 'All 20 label-on-fill pairs clear 4.5:1 in both modes (lowest 5.79:1, success-subtle in light; run1-contrast.txt) and the fills are opaque, so a card or raised surface cannot change them. The edge of a subtle badge is faint: its hairline border is 1.4 to 1.5:1 against background/default in light (neutral 1.54) and its fill is within 1.0 to 1.08:1 of the page; in dark a neutral-subtle badge on background/raised has the same colour as the surface (1.00) and is drawn by its 1.9:1 border alone. The status is in the text, so 1.4.11 is not triggered and this is how the drawing and tokens are; recorded so the designer judges it on the matrix.'
    expected: A reviewer can see where a badge ends on every surface it is used on.
    fix: None needed for the criteria. If subtle badges look too quiet on cards, badge/border/*/subtle is the lever, in Figma.
  - id: badge-qa-7
    status: resolved
    type: improvement
    category: visual
    source: judgement · Overview story (badge-log-4)
    where:
      story: Overview
      mode: light
      device: mobile
      file: packages/core/src/badge/badge.stories.ts
    observed: 'Rows now line up by icon variant (four rows, five tones each at 1440 and 834 px: run2-overview-light-desktop.png), so badge-qa-4 is fixed. Two leftovers: the cells are content-sized, so the columns do not line up between the plain row and the icon row (info starts at x 114 in one and 142 in the next); and at 390 px each row wraps 4 + 1, so the danger badge sits alone under its row (run2-overview-dark-mobile.png), eight rows in place of four.'
    expected: 'An Overview readable by row and column (badge-qa-4 expected).'
    fix: 'Story only: a grid of five equal columns (repeat(5, max-content) or a fixed column width) with horizontal scroll, or let the tone captions sit in a header row once.'
---

# Badge: QA report

## Run 1 · 2026-11-06 · trigger build · verdict pass-with-improvements

**Run line.** Built Storybook `storybook-static` (not rebuilt, as instructed) served on QA's own port 6102; headless Chromium (Playwright) for layers 2 and 3. Working tree on top of 4b8221e, uncommitted. No VoiceOver ran, so nothing spoke aloud and the screen was not taken.

### Layers

| Layer | Result | Evidence |
|---|---|---|
| 1. Static | pass | `turbo run typecheck --force` 14/14 (it also rebuilt the packages, not Storybook); `@ds/core` unit tests 901/901 (Badge 31/31) run from `packages/core`; figma suite 56/56; spec, ACs and badge-log-1 validate against their schemas (`artifacts/qa-scripts/validate.mjs`). The root `bun run test` and `bun run build` were not run (instructed: Storybook is not to be rebuilt). The spec's `figma.readAt` (2026-11-06T18:23:55Z) is the same day as the recording in `figma-properties.json` (2026-11-06): no drift. Spec vs the drawing, sizes (Figma In stock 64 x 24 / 62 x 24): **not run (no Figma tools in this session)**; the code renders 63 x 24 subtle and 61 x 24 solid, label 45 px against the 46 the drawing implies, a one-pixel text-measure difference, for the designer to glance at. |
| 2. Tree and behaviour | pass | Badge battery 75/75 and story runtime 158 entries / 0 failures (`run1-battery-badge.txt`, `run1-story-runtime.txt`). Full AX tree of 18 compositions plus every story (`run1-ax-trees.txt`): a badge adds no node of its own, its text is plain StaticText, the icon is not exposed (wrapper aria-hidden, slotted icon too), and the name of a button, a link and a heading simply includes the text ("Inventory 3 new", "Messages 12", "Trail runner In stock"); in a table cell, a list item and under `role="status"` the text reads as text; as an `aria-describedby` target the badge gives the description "Verified"; next to a ds-field message nothing doubles. No tab stop in any story (Tab path: BODY only), Enter, Space, Arrow and Escape do nothing, only the native click bubbles; an unrecognised tone or emphasis falls back to neutral subtle. axe 0 on every story, both modes, and on a composed fixture (table, button, link, heading, list). |
| 3. Visual, zoom, reflow | pass-with-improvements | `visual-overview-{light,dark}-{desktop,tablet,mobile}.png` all looked at; 320 px and 200 % clean (0 px overflow), In Context also at 400 % and with the root font at 200 %; text spacing (letter 0.12em, word 0.16em, line 1.5) widens the pill and clips nothing; reduced motion 0 animations, no transition; forced colours (light and dark): fill is replaced, 1 px ButtonText border and ButtonText text on both emphases, icon follows; grayscale: every badge still states its status in words; RTL: the icon sits on the start (right) side with 9 px padding on each side. Contrast: lowest label pair 5.79:1, fills opaque so no container changes it. Findings badge-qa-1 to -4, -6. |
| 4. Screen reader | not run (parked, ruling A4) | `screen-reader` stays under manual. |
| 5. Live site | not run (not deployed) | |

### The decisions the builder asked to be judged

1. **24 px from a minimum block size, label centred.** Holds: 24 px in every context measured, subtle and solid, with and without icon, at a 200 % root font it grows to 30 (text scales, the floor stays). Needs the designer's confirmation, as flagged.
2. **vertical-align: middle.** Best of the five alternatives measured (`run1-valign.txt`); see badge-qa-3 for what it does and does not do to a line.
3. **Forced colours.** Holds, see layer 3.
4. **Tone and emphasis in the matrix variant plus a solid boolean, one default state.** Nothing to object to from the running component; Code Connect and the figma suite agree.
5. **No targetSize.** Right: nothing is focusable or clickable.

### Findings

Two minor bugs (badge-qa-1 long label, badge-qa-2 slotted icon size) and four improvements (badge-qa-3 the line-height claim, -4 Overview rows, -5 empty label, -6 the faint edge of a subtle badge): see the front matter. No blocker or major.

### Not checked

Safari and Firefox rendering (Chromium only); a real forced-colours Windows run; NVDA; VoiceOver; the Figma comparison of sizes and the icon and label layout against nodes 342:4528 to 342:4564 (no Figma tools in this session); React wrapper in a rendered React app (typecheck only); the live site.

### Manual

- `visual-matrix`: the designer looks at `visual-overview-*.png` (and the height decision).
- `screen-reader`: parked, ruling A4.

## Run 2 · 2026-12-23 · trigger change · verdict pass-with-improvements

**Run line.** Storybook rebuilt by `bun run test` and served from `apps/storybook/storybook-static` on QA's own port 6117 (headless Chromium, Playwright; servers stopped at the end). Working tree uncommitted. Change under test: badge-log-4 (2026-11-09, Overview rows, empty-label warning). No VoiceOver ran, nothing spoke aloud.

### Layers

| Layer | Result | Evidence |
|---|---|---|
| 1. Static | pass (caveat) | `bun run typecheck --force` 15/15. Root `bun run test` (forced) failed once after 11 min: `@kindling-ds/figma#test` exited 1 and the Storybook chain ended in a Node error at `verify-story-runtime.mjs:62` (a Playwright failure, log empty). Run on their own, with no other load: figma suite 92/92, Badge unit tests 32/32, Badge battery 75/75, story runtime 286 entries / 0 failures. Read as a timeout or load problem of the combined run, not a Badge failure, but the combined root test did not go green in this run. `bun run build` succeeded (turbo cache hit, the test had just rebuilt Storybook). Spec, badge-log-1 to -4 and the previous qa.md validate against their schemas. `figma.readAt` 2026-11-09T15:04:22Z is older than the Code Connect recording (2026-12-22): no drift. Spec vs the drawing: not run (no Figma tools). |
| 2. Tree and behaviour | pass | Battery 75/75 (`run2-battery-badge.txt`), story runtime 0 failures (`run2-story-runtime.txt`). Full AX tree of all 12 stories (`run2-ax-trees.txt`): the only focusable node is the root web area; Tab path BODY, BODY, BODY in every story; a badge adds no node, its text is plain StaticText, the icon is not exposed; in the table the cells read "In stock", "Low stock", "Out of stock"; in the heading the name is "Trail runner In stock". axe 0 on all 12 stories, light and dark (battery). Empty label: an empty badge, a whitespace-only one and a second empty one each log "no text" once per element (3 warnings for 3 elements); a badge given a label the same tick, or the next tick, does not warn falsely (1 warning for the late-label case, which warns because the first update ran empty). |
| 3. Visual, zoom, reflow | pass | All six `run2-overview-*` images looked at. Light and dark, desktop and tablet: four rows (subtle, subtle with icon, solid, solid with icon), five tones in each, no horizontal scroll at 1440, 834, 390 or 320. Dark solid badges use the light fills with dark text and read clearly; dark subtle edges are visible. Playground at 320 px: scrollWidth 320; at 200 % zoom: no clipping. Reduced motion: 0 animations. badge-qa-1 fix holds: host and painted pill agree (grid 306/306, flex 306/306, fixed table 306/306, paragraph 186/186); the unbreakable label still scrolls the page sideways at 320 px (338 to 341), as ruled (grows, never truncates). badge-qa-2 fix holds: the slotted ds-icon is 16 x 16. No clipped focus ring (nothing focuses). No anti-AI-look hit. New finding badge-qa-7. |
| 4. Screen reader | not run (parked, ruling A4; and no macOS) | `screen-reader` stays under manual. |
| 5. Live site | not run (no chrome tools in this session) | |

### Previous findings

- badge-qa-1, -2, -3: fixed in badge-log-3, checked above (layout 306/306, icon 16 x 16, badge-cmp-1 now says 28 px or more).
- badge-qa-4 (Overview rows): fixed in badge-log-4 for desktop and tablet; leftovers recorded as badge-qa-7.
- badge-qa-5 (empty label): fixed, the warning fires. The source comment says "dev only" but there is no environment guard, the same as Button; per element, not per page. Not a finding.
- badge-qa-6: left open as ruled (the designer ruled it stays).

### Findings

One new improvement, badge-qa-7 (Overview columns and mobile wrap). No blocker, no major.

### Not checked

Safari and Firefox; a real forced-colours Windows run (forced colours not re-run in run 2; unchanged code); NVDA; VoiceOver; Figma size comparison; React wrapper in a rendered app; the live site; the run 1 artefact files listed in the front matter are not on disk in this checkout (only run 2 files are), so they could not be compared.

### Manual

- `visual-matrix`: the designer looks at `artifacts/run2-overview-*.png` (the matrix was already accepted by Cowork on 2026-11-09; this is the new row layout).
- `screen-reader`: parked, ruling A4.

## 2026-12-28 · VoiceOver run

VoiceOver on macOS, driven by Guidepup (`verify-sr.mjs`), in Safari and Chrome on the designer's Mac.

- Pass in both browsers: "In stock" is read as plain text.
- NVDA and Firefox: not run (platform).
