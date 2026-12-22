---
component: menu-item
specVersion: 0.1.0
run: '2026-12-22T11:10:00Z'
trigger: change
verdict: pass
automated:
  tests: 1409/1409
  axe: 0
  contrast: pass
  tokens: pass
  modes: pass
  devices: pass
  reducedMotion: pass
  codeConnect: pass
manual: [screen-reader, visual-matrix, live-site-smoke]
aiLook:
  hits: 0
  verdict: pass
dod: []
artifacts:
  - packages/core/src/menu-item/artifacts/overview-light-desktop.png
  - packages/core/src/menu-item/artifacts/overview-light-tablet.png
  - packages/core/src/menu-item/artifacts/overview-light-mobile.png
  - packages/core/src/menu-item/artifacts/overview-dark-desktop.png
  - packages/core/src/menu-item/artifacts/overview-dark-tablet.png
  - packages/core/src/menu-item/artifacts/overview-dark-mobile.png
  - packages/core/src/menu-item/artifacts/overview-320.png
  - packages/core/src/menu-item/artifacts/playground-zoom200.png
  - packages/core/src/menu-item/artifacts/long-label-320.png
  - packages/core/src/menu-item/artifacts/focus-overview-light.png
  - packages/core/src/menu-item/artifacts/focus-overview-dark.png
  - packages/core/src/menu-item/artifacts/focus-states-light.png
  - packages/core/src/menu-item/artifacts/focus-states-dark.png
  - packages/core/src/menu-item/artifacts/forced-colors-states.png
  - packages/core/src/menu-item/artifacts/qa-run-log.txt
  - packages/core/src/menu-item/artifacts/qa-battery.mjs.txt
findings: []

---

# Menu Item · QA

Run 2026-12-22, trigger change, commit 736368a (fixes 4af47aa), headless Chromium (Playwright) on Linux against the freshly built Storybook served on 127.0.0.1:6007, plus the throwaway battery in artifacts/qa-battery.mjs.txt (log: artifacts/qa-run-log.txt). VoiceOver was not started (no sound, no screen takeover).

**Verdict: pass.** menu-item-qa-1, -2 and -3 are fixed; no new findings. The focused-disabled behaviour was left as is (decided separately).

## Re-check of earlier findings
- menu-item-qa-1 fixed: forced colours, disabled rows label and indicator both rgb(96, 0, 0) (GrayText) for Disabled and Disabled and checked; the check mark is no longer black (forced-colors-states.png).
- menu-item-qa-2 fixed: Overview wrapper has align-items:flex-start; the Small surface hugs its rows, no empty band (overview-light-desktop.png, overview-dark-mobile.png).
- menu-item-qa-3 fixed: AC menu-item-int-3 now says no pointer hover or pressed fill, and a keyboard-focused disabled row keeps the focus fill and inset stroke; measured behaviour matches (focused disabled bg rgba(0,0,0,.04) with 3 px inset stroke, pointer hover and pressed transparent).

## Layers
1. Static: pass. typecheck 15/15 (forced), build 8/8 incl. Storybook, core unit suite 1409/1409 (22 files, run directly with vitest; the turbo forced full-repo test was not repeated, it timed out in this sandbox last run for infrastructure reasons). Spec to Figma: not checked live (no Figma read); no drift evidence. Schemas were not validated by script this run.
2. Accessibility tree and behaviour: pass. verify-menu-browser 48/48, verify-story-runtime 271 entries 0 failures. axe on 7 stories x light/dark: only Storybook iframe page rules (landmark-one-main, page-has-heading-one, region); zero component violations. Full AX tree: menu "Preview" then one node per row; menuitem (Edit, Duplicate, Delete danger), menuitemcheckbox (Show grid checked, Show rulers unchecked), menuitemradio (Compact checked, Comfortable unchecked); no checked on action rows; no aria or role attributes on hosts. R8: disabled rows aria-disabled=true, focusable, no events on click/Enter, checked kept. Shortcut aria-hidden=true and absent without show-shortcut; indicator aria-hidden. Click/Enter/Space fire ds-activate, Space default prevented, checkbox toggles, radio selects. Tab path in States: Default row, then out.
3. Visual, zoom, reflow: pass. Light and dark x desktop, tablet, mobile captured; overflow 0 everywhere, at 200 % zoom and 320 px; long label ellipsis one line. md 32 / 14 px, sm 24 / 12 px. Reserve indicator space: label x337 with or without a checked row, versus 49 / 73 without. Danger colours light rgb(169,19,31), dark rgb(254,191,185). Focus: 3 px inset stroke, 0 px layout shift, both modes. Reduced motion: no animations. Forced colours: outline 2 px Highlight, disabled GrayText. Contrast (composited, as in the earlier run, unchanged tokens): label 12.52/11.65 on surface, danger 7.18/8.33, shortcut 6.54/8.13, focus stroke on hover fill about 6.0/6.7. The battery's own naive hover figures (1.1 to 3.1) ignore alpha compositing and are not valid. Looked at: overview-light-desktop.png, overview-dark-mobile.png, forced-colors-states.png. Anti-AI look: no hits.
4. Screen reader (VoiceOver, Guidepup): not run (Linux, no macOS; no menu-item.sr.json). NVDA, Firefox: not run (platform).
5. Live site smoke: not run (no chrome tools used).
