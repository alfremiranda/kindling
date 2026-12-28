---
component: divider
specVersion: 0.1.0
run: '2026-12-21T23:50:00Z'
trigger: build
verdict: pass-with-improvements
automated:
  tests: 1373/1373
  axe: 0
  contrast: pass
  tokens: pass
  modes: pass
  devices: pass
  reducedMotion: pass
  codeConnect: pass
manual: [screen-reader, visual-matrix]
aiLook:
  hits: 0
  verdict: pass
dod: []
artifacts:
  - packages/core/src/divider/artifacts/visual-overview-light-desktop.png
  - packages/core/src/divider/artifacts/visual-overview-light-tablet.png
  - packages/core/src/divider/artifacts/visual-overview-light-mobile.png
  - packages/core/src/divider/artifacts/visual-overview-dark-desktop.png
  - packages/core/src/divider/artifacts/visual-overview-dark-tablet.png
  - packages/core/src/divider/artifacts/visual-overview-dark-mobile.png
  - packages/core/src/divider/artifacts/visual-playground-zoom200.png
  - packages/core/src/divider/artifacts/visual-playground-320.png
  - packages/core/src/divider/artifacts/visual-in-context-320.png
  - packages/core/src/divider/artifacts/visual-overview-forced-colors.png
  - packages/core/src/divider/artifacts/visual-overview-reduced-motion.png
  - packages/core/src/divider/artifacts/visual-summary.json
  - packages/core/src/divider/artifacts/ax-tree-dump.json
  - packages/core/src/divider/artifacts/battery-log.txt
findings:
  - id: divider-qa-1
    type: improvement
    category: rule
    source: "kickoff/08-accessibility-and-qa.md \u00a77 (automation map); AGENTS.md DoD"
    where: { file: apps/storybook/scripts }
    observed: "There is no apps/storybook/scripts/verify-divider-browser.mjs and the storybook \"test\" script does not run one, unlike the 19 other components. This run used a throwaway battery (95 checks, all pass, log in artifacts/battery-log.txt) kept outside the repo."
    expected: "Each component has a browser battery wired into the storybook test script (08 \u00a77), so the tree, keyboard, token-colour, forced-colour and reflow checks run in CI."
    fix: "Add verify-divider-browser.mjs (separator count == divider count, unnamed, unfocusable; vertical aria-orientation; bg == divider/color in both modes; 1 px thickness; In Context stretch; forced colours CanvasText; 320 px reflow; axe) and add it to the test script."
  - id: divider-qa-2
    type: improvement
    category: drift
    source: "08 Q (spec to Figma check); figma/code-connect/figma-properties.json"
    where: { file: figma/code-connect/figma-properties.json }
    observed: "spec figma.readAt is 2026-12-21T23:30:00Z; the recording has only a date (recordedAt 2026-12-21), so \"newer than the recording\" cannot be decided. No live Figma read was made in this run."
    expected: "A readAt later than the recording is reported as drift, so the two need comparable precision."
    fix: "Record recordedAt as a timestamp, or confirm by a Figma read that Divider 600:11133 properties still equal the recording (Orientation: Horizontal | Vertical)."
    drift: { kind: mapping, figma: "readAt 2026-12-21T23:30:00Z (spec)", code: "recordedAt 2026-12-21 (figma-properties.json)", proposed: "record a full timestamp or re-read the Orientation property from Figma", breaking: false }
---

# Divider · QA

Run 2026-12-21, trigger build, headless Chromium (Playwright 1.63) against the built Storybook. No sound, no screen takeover (VoiceOver was not started).

**Verdict: pass-with-improvements.** No bugs. Two improvements.

## Layers

| Layer | Result |
|---|---|
| 1 Static | pass. `bun run typecheck` and `bun run build` green; core tests forced (`turbo --force`) 1373/1373, divider 17/17. Spec, ACs and mini log validate. Spec to Figma drift: see divider-qa-2 (not decidable). |
| 2 Tree, behaviour, keyboard, axe | pass. `verify-story-runtime.mjs` 253 entries, 0 failures. No `verify-divider-browser.mjs` exists (divider-qa-1), so an ad hoc battery ran on all 5 stories x 2 modes (95 checks, 95 pass). |
| 3 Visual, zoom, reflow, motion | pass. 9/9 matrix captures with no overflow; 320 px and 200% zoom clear; forced colours draw CanvasText; reduced motion 0 animations. |
| 4 VoiceOver (Guidepup) | not run (macOS only; this is a Linux container). |
| 5 Live site smoke | not run (no chrome: claude-in-chrome tools were not used; the branch is not deployed). |

## What was checked (layer 2)

- Tree from the story root down: every story has exactly one `separator` per `<ds-divider>`, no name, no description, not focusable, nothing invalid, no named group or generic above it. Dump: `artifacts/ax-tree-dump.json`.
- The inner node is a native `hr`; vertical has `aria-orientation="vertical"`, horizontal has none; no `tabindex`, no `role` or `aria-*` on the host; an unknown orientation (`diagonal`) draws horizontal.
- Computed background equals `--ds-divider-color` in light and dark; thickness 1 px; no animation or transition.
- Keyboard: Tab x6 on each story never lands in a divider; Enter, Space, arrows, Home, End and Escape do nothing; only a native click fires; host and `hr` tabIndex -1.
- In Context at 320 px: horizontal rule equals its container width, vertical rule equals the toolbar height (32 px).
- axe with the story root included: 0 violations on 5 stories in both modes. (Without scoping, axe reports the iframe-only page rules `landmark-one-main` and `page-has-heading-one`; every battery scopes to `#storybook-root`.)

## Looked at by eye

Overview light/dark at desktop, tablet and mobile: a quiet hairline, no clipping, no focus ring to cut off; on mobile the vertical rule wraps under the horizontal one with its label. Playground at 200% zoom: "Above / rule / Below" clear. In Context at 320 px: menu groups and toolbar read as separators, not borders. No anti-"AI look" hit.

## Not checked

VoiceOver and NVDA, Firefox/WebKit, the deployed Storybook, a live Figma read. The 1.3:1 light / 1.7:1 dark rule contrast was not measured (ruling: decorative, exempt from 1.4.11).

## Manual

- `screen-reader`: VoiceOver in Safari and Chrome (parked, ruling A4).
- `visual-matrix`: designer glance at the matrix in `artifacts/`.

## Open for the designer (carried from the build log)

- `a11y.pattern` points at MDN `hr`; `presentation-role` prop not built.

## 2026-12-24 · VoiceOver run

VoiceOver on macOS 27.0.1, driven by Guidepup 0.39 (`verify-sr.mjs`), Safari 27.0.1 and Chrome 159.0.8154.113, on the designer's Mac.

- Pass in Safari and Chrome. Chrome reads "horizontal splitter"; Safari passes over the rule in silence, which is acceptable for a decorative rule: no text around it is lost.
- NVDA and Firefox: not run (platform).

## 2026-12-28 · VoiceOver run

VoiceOver on macOS, driven by Guidepup (`verify-sr.mjs`), in Safari and Chrome on the designer's Mac.

- Pass in both. Chrome says "horizontal splitter", Safari passes over the rule in silence; the text on both sides is read. The first try in Chrome was cut short by another app taking the focus and was repeated.
- NVDA and Firefox: not run (platform).
