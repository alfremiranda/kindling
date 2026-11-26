---
component: tabs
specVersion: 0.2.0
run: "2026-11-26T19:28:00Z"
trigger: change
verdict: pass-with-improvements
automated:
  tests: 1431/1431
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
dod:
  - C10
  - C11
  - C13
  - C20
  - C22
  - C24
  - C27
  - C31
artifacts:
  - packages/core/src/tabs/artifacts/ax-tree-all-stories.txt
  - packages/core/src/tabs/artifacts/keyboard-focus-paths.txt
  - packages/core/src/tabs/artifacts/qa-focus-dark-line-md.png
  - packages/core/src/tabs/artifacts/qa-focus-dark-pill-md.png
  - packages/core/src/tabs/artifacts/qa-focus-dark-segmented-md.png
  - packages/core/src/tabs/artifacts/qa-focus-light-line-md.png
  - packages/core/src/tabs/artifacts/qa-focus-light-pill-md.png
  - packages/core/src/tabs/artifacts/qa-focus-light-segmented-md.png
  - packages/core/src/tabs/artifacts/qa-forced-colors-line.png
  - packages/core/src/tabs/artifacts/qa-forced-colors-pill.png
  - packages/core/src/tabs/artifacts/qa-forced-colors-segmented.png
  - packages/core/src/tabs/artifacts/qa-ltr-line-reference.png
  - packages/core/src/tabs/artifacts/qa-overflow-dark-320.png
  - packages/core/src/tabs/artifacts/qa-overflow-light-390.png
  - packages/core/src/tabs/artifacts/qa-panel-focus.png
  - packages/core/src/tabs/artifacts/qa-pill-selected-focus-dark.png
  - packages/core/src/tabs/artifacts/qa-pill-selected-focus-light.png
  - packages/core/src/tabs/artifacts/qa-pill-selected-nofocus-dark.png
  - packages/core/src/tabs/artifacts/qa-pill-selected-nofocus-light.png
  - packages/core/src/tabs/artifacts/qa-reflow-segmented-3-options-md-320px-root-font-200-.png
  - packages/core/src/tabs/artifacts/qa-reflow-segmented-3-options-md-320px.png
  - packages/core/src/tabs/artifacts/qa-reflow-segmented-4-options-md-390px-mobile-.png
  - packages/core/src/tabs/artifacts/qa-reflow-segmented-5-options-sm-320px-viewport.png
  - packages/core/src/tabs/artifacts/qa-reflow-segmented-5-short-options-spec-2-5-md-320px-viewport.png
  - packages/core/src/tabs/artifacts/qa-reflow-segmented-full-width-3-options-320px.png
  - packages/core/src/tabs/artifacts/qa-reflow-segmented-full-width-5-options-320px.png
  - packages/core/src/tabs/artifacts/qa-reflow-segmented-in-a-240px-card.png
  - packages/core/src/tabs/artifacts/qa-reflow-segmented-long-label-30-chars-in-320px.png
  - packages/core/src/tabs/artifacts/qa-rtl-line-scrolled.png
  - packages/core/src/tabs/artifacts/qa-rtl-line.png
  - packages/core/src/tabs/artifacts/qa-scripts/README.txt
  - packages/core/src/tabs/artifacts/qa-scripts/core-entry.ts
  - packages/core/src/tabs/artifacts/qa-scripts/crop-compare.mjs
  - packages/core/src/tabs/artifacts/qa-scripts/lib.mjs
  - packages/core/src/tabs/artifacts/qa-scripts/p1.mjs
  - packages/core/src/tabs/artifacts/qa-scripts/p10.mjs
  - packages/core/src/tabs/artifacts/qa-scripts/p11.mjs
  - packages/core/src/tabs/artifacts/qa-scripts/p12.mjs
  - packages/core/src/tabs/artifacts/qa-scripts/p13.mjs
  - packages/core/src/tabs/artifacts/qa-scripts/p14.mjs
  - packages/core/src/tabs/artifacts/qa-scripts/p15.mjs
  - packages/core/src/tabs/artifacts/qa-scripts/p16.mjs
  - packages/core/src/tabs/artifacts/qa-scripts/p17.mjs
  - packages/core/src/tabs/artifacts/qa-scripts/p18.mjs
  - packages/core/src/tabs/artifacts/qa-scripts/p19.mjs
  - packages/core/src/tabs/artifacts/qa-scripts/p1b.mjs
  - packages/core/src/tabs/artifacts/qa-scripts/p2.mjs
  - packages/core/src/tabs/artifacts/qa-scripts/p20.mjs
  - packages/core/src/tabs/artifacts/qa-scripts/p21.mjs
  - packages/core/src/tabs/artifacts/qa-scripts/p22.mjs
  - packages/core/src/tabs/artifacts/qa-scripts/p23.mjs
  - packages/core/src/tabs/artifacts/qa-scripts/p24.mjs
  - packages/core/src/tabs/artifacts/qa-scripts/p25.mjs
  - packages/core/src/tabs/artifacts/qa-scripts/p26.mjs
  - packages/core/src/tabs/artifacts/qa-scripts/p27.mjs
  - packages/core/src/tabs/artifacts/qa-scripts/p28.mjs
  - packages/core/src/tabs/artifacts/qa-scripts/p29.mjs
  - packages/core/src/tabs/artifacts/qa-scripts/p2b.mjs
  - packages/core/src/tabs/artifacts/qa-scripts/p3.mjs
  - packages/core/src/tabs/artifacts/qa-scripts/p4.mjs
  - packages/core/src/tabs/artifacts/qa-scripts/p4b.mjs
  - packages/core/src/tabs/artifacts/qa-scripts/p4c.mjs
  - packages/core/src/tabs/artifacts/qa-scripts/p5.mjs
  - packages/core/src/tabs/artifacts/qa-scripts/p5b.mjs
  - packages/core/src/tabs/artifacts/qa-scripts/p6.mjs
  - packages/core/src/tabs/artifacts/qa-scripts/p7.mjs
  - packages/core/src/tabs/artifacts/qa-scripts/p7b.mjs
  - packages/core/src/tabs/artifacts/qa-scripts/p8.mjs
  - packages/core/src/tabs/artifacts/qa-scripts/p9.mjs
  - packages/core/src/tabs/artifacts/qa-scripts/pdiff-visual.mjs
  - packages/core/src/tabs/artifacts/qa-scripts/react-entry.jsx
  - packages/core/src/tabs/artifacts/qa-scripts/react.mjs
  - packages/core/src/tabs/artifacts/qa-text-spacing-line.png
  - packages/core/src/tabs/artifacts/qa-text-spacing-pill.png
  - packages/core/src/tabs/artifacts/qa-text-spacing-segmented.png
  - packages/core/src/tabs/artifacts/qa-touch-sticky-hover.png
  - packages/core/src/tabs/artifacts/run1-p1.txt
  - packages/core/src/tabs/artifacts/run1-p12.txt
  - packages/core/src/tabs/artifacts/run1-p1b.txt
  - packages/core/src/tabs/artifacts/run1-p2.txt
  - packages/core/src/tabs/artifacts/run1-p2b.txt
  - packages/core/src/tabs/artifacts/run1-p3.txt
  - packages/core/src/tabs/artifacts/run1-p4.txt
  - packages/core/src/tabs/artifacts/run1-p4b.txt
  - packages/core/src/tabs/artifacts/run1-p4c.txt
  - packages/core/src/tabs/artifacts/run1-p5.txt
  - packages/core/src/tabs/artifacts/run1-p5b.txt
  - packages/core/src/tabs/artifacts/run1-p6.txt
  - packages/core/src/tabs/artifacts/run1-p7.txt
  - packages/core/src/tabs/artifacts/run1-p8.txt
  - packages/core/src/tabs/artifacts/run1-p9.txt
  - packages/core/src/tabs/artifacts/run1-react19.txt
  - packages/core/src/tabs/artifacts/run1-story-runtime.txt
  - packages/core/src/tabs/artifacts/run1-tabs-battery.txt
  - packages/core/src/tabs/artifacts/run1-visual.txt
  - packages/core/src/tabs/artifacts/run2/ax-tree-all-stories.txt
  - packages/core/src/tabs/artifacts/run2/keyboard-focus-paths.txt
  - packages/core/src/tabs/artifacts/run2/qa-focus-dark-line-md.png
  - packages/core/src/tabs/artifacts/run2/qa-focus-dark-pill-md.png
  - packages/core/src/tabs/artifacts/run2/qa-focus-dark-segmented-md.png
  - packages/core/src/tabs/artifacts/run2/qa-focus-light-line-md.png
  - packages/core/src/tabs/artifacts/run2/qa-focus-light-pill-md.png
  - packages/core/src/tabs/artifacts/run2/qa-focus-light-segmented-md.png
  - packages/core/src/tabs/artifacts/run2/qa-forced-colors-line.png
  - packages/core/src/tabs/artifacts/run2/qa-forced-colors-pill.png
  - packages/core/src/tabs/artifacts/run2/qa-forced-colors-segmented.png
  - packages/core/src/tabs/artifacts/run2/qa-ltr-line-reference.png
  - packages/core/src/tabs/artifacts/run2/qa-overflow-dark-320.png
  - packages/core/src/tabs/artifacts/run2/qa-overflow-light-390.png
  - packages/core/src/tabs/artifacts/run2/qa-panel-focus.png
  - packages/core/src/tabs/artifacts/run2/qa-pill-selected-focus-dark.png
  - packages/core/src/tabs/artifacts/run2/qa-pill-selected-focus-light.png
  - packages/core/src/tabs/artifacts/run2/qa-pill-selected-nofocus-dark.png
  - packages/core/src/tabs/artifacts/run2/qa-pill-selected-nofocus-light.png
  - packages/core/src/tabs/artifacts/run2/qa-reflow-segmented-3-options-md-320px-root-font-200-.png
  - packages/core/src/tabs/artifacts/run2/qa-reflow-segmented-3-options-md-320px.png
  - packages/core/src/tabs/artifacts/run2/qa-reflow-segmented-4-options-md-390px-mobile-.png
  - packages/core/src/tabs/artifacts/run2/qa-reflow-segmented-5-options-sm-320px-viewport.png
  - packages/core/src/tabs/artifacts/run2/qa-reflow-segmented-5-short-options-spec-2-5-md-320px-viewport.png
  - packages/core/src/tabs/artifacts/run2/qa-reflow-segmented-full-width-3-options-320px.png
  - packages/core/src/tabs/artifacts/run2/qa-reflow-segmented-full-width-5-options-320px.png
  - packages/core/src/tabs/artifacts/run2/qa-reflow-segmented-in-a-240px-card.png
  - packages/core/src/tabs/artifacts/run2/qa-reflow-segmented-long-label-30-chars-in-320px.png
  - packages/core/src/tabs/artifacts/run2/qa-rtl-line-scrolled.png
  - packages/core/src/tabs/artifacts/run2/qa-rtl-line.png
  - packages/core/src/tabs/artifacts/run2/qa-text-spacing-line.png
  - packages/core/src/tabs/artifacts/run2/qa-text-spacing-pill.png
  - packages/core/src/tabs/artifacts/run2/qa-text-spacing-segmented.png
  - packages/core/src/tabs/artifacts/run2/qa-touch-sticky-hover.png
  - packages/core/src/tabs/artifacts/run2/qa2-overflow-members-clicked.png
  - packages/core/src/tabs/artifacts/run2/qa2-rtl-line-settings.png
  - packages/core/src/tabs/artifacts/run2/run2-p1.txt
  - packages/core/src/tabs/artifacts/run2/run2-p12.txt
  - packages/core/src/tabs/artifacts/run2/run2-p13.txt
  - packages/core/src/tabs/artifacts/run2/run2-p14.txt
  - packages/core/src/tabs/artifacts/run2/run2-p15.txt
  - packages/core/src/tabs/artifacts/run2/run2-p1b.txt
  - packages/core/src/tabs/artifacts/run2/run2-p2.txt
  - packages/core/src/tabs/artifacts/run2/run2-p2b.txt
  - packages/core/src/tabs/artifacts/run2/run2-p3.txt
  - packages/core/src/tabs/artifacts/run2/run2-p4.txt
  - packages/core/src/tabs/artifacts/run2/run2-p4b.txt
  - packages/core/src/tabs/artifacts/run2/run2-p4c.txt
  - packages/core/src/tabs/artifacts/run2/run2-p5.txt
  - packages/core/src/tabs/artifacts/run2/run2-p5b.txt
  - packages/core/src/tabs/artifacts/run2/run2-p6.txt
  - packages/core/src/tabs/artifacts/run2/run2-p7.txt
  - packages/core/src/tabs/artifacts/run2/run2-p8.txt
  - packages/core/src/tabs/artifacts/run2/run2-p9.txt
  - packages/core/src/tabs/artifacts/run2/run2-react19.txt
  - packages/core/src/tabs/artifacts/run2/run2-story-runtime.txt
  - packages/core/src/tabs/artifacts/run2/run2-tabs-battery.txt
  - packages/core/src/tabs/artifacts/run2/visual/visual-overview-dark-desktop.png
  - packages/core/src/tabs/artifacts/run2/visual/visual-overview-dark-mobile.png
  - packages/core/src/tabs/artifacts/run2/visual/visual-overview-dark-tablet.png
  - packages/core/src/tabs/artifacts/run2/visual/visual-overview-light-desktop.png
  - packages/core/src/tabs/artifacts/run2/visual/visual-overview-light-mobile.png
  - packages/core/src/tabs/artifacts/run2/visual/visual-overview-light-tablet.png
  - packages/core/src/tabs/artifacts/run2/visual/visual-overview-reduced-motion.png
  - packages/core/src/tabs/artifacts/run2/visual/visual-playground-320.png
  - packages/core/src/tabs/artifacts/run2/visual/visual-playground-zoom200.png
  - packages/core/src/tabs/artifacts/run2/visual/visual-summary.json
  - packages/core/src/tabs/artifacts/run3/ax-tree-all-stories.txt
  - packages/core/src/tabs/artifacts/run3/keyboard-focus-paths.txt
  - packages/core/src/tabs/artifacts/run3/qa-focus-dark-line-md.png
  - packages/core/src/tabs/artifacts/run3/qa-focus-dark-pill-md.png
  - packages/core/src/tabs/artifacts/run3/qa-focus-dark-segmented-md.png
  - packages/core/src/tabs/artifacts/run3/qa-focus-light-line-md.png
  - packages/core/src/tabs/artifacts/run3/qa-focus-light-pill-md.png
  - packages/core/src/tabs/artifacts/run3/qa-focus-light-segmented-md.png
  - packages/core/src/tabs/artifacts/run3/qa-forced-colors-line.png
  - packages/core/src/tabs/artifacts/run3/qa-forced-colors-pill.png
  - packages/core/src/tabs/artifacts/run3/qa-forced-colors-segmented.png
  - packages/core/src/tabs/artifacts/run3/qa-ltr-line-reference.png
  - packages/core/src/tabs/artifacts/run3/qa-overflow-dark-320.png
  - packages/core/src/tabs/artifacts/run3/qa-overflow-light-390.png
  - packages/core/src/tabs/artifacts/run3/qa-panel-focus.png
  - packages/core/src/tabs/artifacts/run3/qa-pill-selected-focus-dark.png
  - packages/core/src/tabs/artifacts/run3/qa-pill-selected-focus-light.png
  - packages/core/src/tabs/artifacts/run3/qa-pill-selected-nofocus-dark.png
  - packages/core/src/tabs/artifacts/run3/qa-pill-selected-nofocus-light.png
  - packages/core/src/tabs/artifacts/run3/qa-reflow-segmented-3-options-md-320px-root-font-200-.png
  - packages/core/src/tabs/artifacts/run3/qa-reflow-segmented-3-options-md-320px.png
  - packages/core/src/tabs/artifacts/run3/qa-reflow-segmented-4-options-md-390px-mobile-.png
  - packages/core/src/tabs/artifacts/run3/qa-reflow-segmented-5-options-sm-320px-viewport.png
  - packages/core/src/tabs/artifacts/run3/qa-reflow-segmented-5-short-options-spec-2-5-md-320px-viewport.png
  - packages/core/src/tabs/artifacts/run3/qa-reflow-segmented-full-width-3-options-320px.png
  - packages/core/src/tabs/artifacts/run3/qa-reflow-segmented-full-width-5-options-320px.png
  - packages/core/src/tabs/artifacts/run3/qa-reflow-segmented-in-a-240px-card.png
  - packages/core/src/tabs/artifacts/run3/qa-reflow-segmented-long-label-30-chars-in-320px.png
  - packages/core/src/tabs/artifacts/run3/qa-rtl-line-scrolled.png
  - packages/core/src/tabs/artifacts/run3/qa-rtl-line.png
  - packages/core/src/tabs/artifacts/run3/qa-text-spacing-line.png
  - packages/core/src/tabs/artifacts/run3/qa-text-spacing-pill.png
  - packages/core/src/tabs/artifacts/run3/qa-text-spacing-segmented.png
  - packages/core/src/tabs/artifacts/run3/qa-touch-sticky-hover.png
  - packages/core/src/tabs/artifacts/run3/qa3-forced-colors-dark-line.png
  - packages/core/src/tabs/artifacts/run3/qa3-forced-colors-dark-pill.png
  - packages/core/src/tabs/artifacts/run3/qa3-forced-colors-dark-segmented.png
  - packages/core/src/tabs/artifacts/run3/qa3-forced-colors-light-line.png
  - packages/core/src/tabs/artifacts/run3/qa3-forced-colors-light-pill.png
  - packages/core/src/tabs/artifacts/run3/qa3-forced-colors-light-segmented.png
  - packages/core/src/tabs/artifacts/run3/qa3-pill-double-ring-dark-md.png
  - packages/core/src/tabs/artifacts/run3/qa3-pill-double-ring-light-md.png
  - packages/core/src/tabs/artifacts/run3/qa3-pill-icon-focus.png
  - packages/core/src/tabs/artifacts/run3/qa3-pill-icons-focus-dark.png
  - packages/core/src/tabs/artifacts/run3/qa3-pill-icons-focus-light.png
  - packages/core/src/tabs/artifacts/run3/qa3-pill-unselected-focus-dark.png
  - packages/core/src/tabs/artifacts/run3/qa3-pill-unselected-focus-light.png
  - packages/core/src/tabs/artifacts/run3/run3-p1.txt
  - packages/core/src/tabs/artifacts/run3/run3-p12.txt
  - packages/core/src/tabs/artifacts/run3/run3-p13.txt
  - packages/core/src/tabs/artifacts/run3/run3-p17.txt
  - packages/core/src/tabs/artifacts/run3/run3-p18.txt
  - packages/core/src/tabs/artifacts/run3/run3-p19.txt
  - packages/core/src/tabs/artifacts/run3/run3-p1b.txt
  - packages/core/src/tabs/artifacts/run3/run3-p2.txt
  - packages/core/src/tabs/artifacts/run3/run3-p2b.txt
  - packages/core/src/tabs/artifacts/run3/run3-p3.txt
  - packages/core/src/tabs/artifacts/run3/run3-p4.txt
  - packages/core/src/tabs/artifacts/run3/run3-p4b.txt
  - packages/core/src/tabs/artifacts/run3/run3-p4c.txt
  - packages/core/src/tabs/artifacts/run3/run3-p5.txt
  - packages/core/src/tabs/artifacts/run3/run3-p5b.txt
  - packages/core/src/tabs/artifacts/run3/run3-p6.txt
  - packages/core/src/tabs/artifacts/run3/run3-p7.txt
  - packages/core/src/tabs/artifacts/run3/run3-p8.txt
  - packages/core/src/tabs/artifacts/run3/run3-p9.txt
  - packages/core/src/tabs/artifacts/run3/run3-story-runtime.txt
  - packages/core/src/tabs/artifacts/run3/run3-tabs-battery.txt
  - packages/core/src/tabs/artifacts/run3/run3-visual.txt
  - packages/core/src/tabs/artifacts/run3/visual/visual-overview-dark-desktop.png
  - packages/core/src/tabs/artifacts/run3/visual/visual-overview-dark-mobile.png
  - packages/core/src/tabs/artifacts/run3/visual/visual-overview-dark-tablet.png
  - packages/core/src/tabs/artifacts/run3/visual/visual-overview-light-desktop.png
  - packages/core/src/tabs/artifacts/run3/visual/visual-overview-light-mobile.png
  - packages/core/src/tabs/artifacts/run3/visual/visual-overview-light-tablet.png
  - packages/core/src/tabs/artifacts/run3/visual/visual-overview-reduced-motion.png
  - packages/core/src/tabs/artifacts/run3/visual/visual-playground-320.png
  - packages/core/src/tabs/artifacts/run3/visual/visual-playground-zoom200.png
  - packages/core/src/tabs/artifacts/run3/visual/visual-summary.json
  - packages/core/src/tabs/artifacts/run4/ax-tree-all-stories.txt
  - packages/core/src/tabs/artifacts/run4/keyboard-focus-paths.txt
  - packages/core/src/tabs/artifacts/run4/keyboard-key-paths.txt
  - packages/core/src/tabs/artifacts/run4/qa-focus-dark-line-md.png
  - packages/core/src/tabs/artifacts/run4/qa-focus-dark-pill-md.png
  - packages/core/src/tabs/artifacts/run4/qa-focus-dark-segmented-md.png
  - packages/core/src/tabs/artifacts/run4/qa-focus-light-line-md.png
  - packages/core/src/tabs/artifacts/run4/qa-focus-light-pill-md.png
  - packages/core/src/tabs/artifacts/run4/qa-focus-light-segmented-md.png
  - packages/core/src/tabs/artifacts/run4/qa-forced-colors-line.png
  - packages/core/src/tabs/artifacts/run4/qa-forced-colors-pill.png
  - packages/core/src/tabs/artifacts/run4/qa-forced-colors-segmented.png
  - packages/core/src/tabs/artifacts/run4/qa-ltr-line-reference.png
  - packages/core/src/tabs/artifacts/run4/qa-overflow-dark-320.png
  - packages/core/src/tabs/artifacts/run4/qa-overflow-light-390.png
  - packages/core/src/tabs/artifacts/run4/qa-panel-focus.png
  - packages/core/src/tabs/artifacts/run4/qa-reflow-segmented-3-options-md-320px-root-font-200-.png
  - packages/core/src/tabs/artifacts/run4/qa-reflow-segmented-3-options-md-320px.png
  - packages/core/src/tabs/artifacts/run4/qa-reflow-segmented-4-options-md-390px-mobile-.png
  - packages/core/src/tabs/artifacts/run4/qa-reflow-segmented-5-options-sm-320px-viewport.png
  - packages/core/src/tabs/artifacts/run4/qa-reflow-segmented-5-short-options-spec-2-5-md-320px-viewport.png
  - packages/core/src/tabs/artifacts/run4/qa-reflow-segmented-full-width-3-options-320px.png
  - packages/core/src/tabs/artifacts/run4/qa-reflow-segmented-full-width-5-options-320px.png
  - packages/core/src/tabs/artifacts/run4/qa-reflow-segmented-in-a-240px-card.png
  - packages/core/src/tabs/artifacts/run4/qa-reflow-segmented-long-label-30-chars-in-320px.png
  - packages/core/src/tabs/artifacts/run4/qa-rtl-line-scrolled.png
  - packages/core/src/tabs/artifacts/run4/qa-rtl-line.png
  - packages/core/src/tabs/artifacts/run4/qa-text-spacing-line.png
  - packages/core/src/tabs/artifacts/run4/qa-text-spacing-pill.png
  - packages/core/src/tabs/artifacts/run4/qa-text-spacing-segmented.png
  - packages/core/src/tabs/artifacts/run4/qa-touch-sticky-hover.png
  - packages/core/src/tabs/artifacts/run4/qa3-forced-colors-dark-line.png
  - packages/core/src/tabs/artifacts/run4/qa3-forced-colors-dark-pill.png
  - packages/core/src/tabs/artifacts/run4/qa3-forced-colors-dark-segmented.png
  - packages/core/src/tabs/artifacts/run4/qa3-forced-colors-light-line.png
  - packages/core/src/tabs/artifacts/run4/qa3-forced-colors-light-pill.png
  - packages/core/src/tabs/artifacts/run4/qa3-forced-colors-light-segmented.png
  - packages/core/src/tabs/artifacts/run4/qa3-pill-double-ring-dark-md.png
  - packages/core/src/tabs/artifacts/run4/qa3-pill-double-ring-light-md.png
  - packages/core/src/tabs/artifacts/run4/qa3-pill-icon-focus.png
  - packages/core/src/tabs/artifacts/run4/qa3-pill-icons-focus-dark.png
  - packages/core/src/tabs/artifacts/run4/qa3-pill-icons-focus-light.png
  - packages/core/src/tabs/artifacts/run4/qa3-pill-unselected-focus-dark.png
  - packages/core/src/tabs/artifacts/run4/qa3-pill-unselected-focus-light.png
  - packages/core/src/tabs/artifacts/run4/qa4-disabled-focus-dark-line.png
  - packages/core/src/tabs/artifacts/run4/qa4-disabled-focus-dark-pill.png
  - packages/core/src/tabs/artifacts/run4/qa4-disabled-focus-dark-segmented.png
  - packages/core/src/tabs/artifacts/run4/qa4-disabled-focus-light-line.png
  - packages/core/src/tabs/artifacts/run4/qa4-disabled-focus-light-pill.png
  - packages/core/src/tabs/artifacts/run4/qa4-disabled-focus-light-segmented.png
  - packages/core/src/tabs/artifacts/run4/qa4-line-after-wheel.png
  - packages/core/src/tabs/artifacts/run4/qa4-segmented-3-rootfont200-320.png
  - packages/core/src/tabs/artifacts/run4/qa4-segmented-5-320.png
  - packages/core/src/tabs/artifacts/run4/qa4-segmented-fullbleed-320-nomargin.png
  - packages/core/src/tabs/artifacts/run4/qa4-segmented-fullbleed-320.png
  - packages/core/src/tabs/artifacts/run4/qa4-segmented-fullwidth-6-320.png
  - packages/core/src/tabs/artifacts/run4/qa4-segmented-in-clipped-card.png
  - packages/core/src/tabs/artifacts/run4/qa4-segmented-scrolled-focus-320.png
  - packages/core/src/tabs/artifacts/run4/run4-p1.txt
  - packages/core/src/tabs/artifacts/run4/run4-p12.txt
  - packages/core/src/tabs/artifacts/run4/run4-p13.txt
  - packages/core/src/tabs/artifacts/run4/run4-p17.txt
  - packages/core/src/tabs/artifacts/run4/run4-p18.txt
  - packages/core/src/tabs/artifacts/run4/run4-p19.txt
  - packages/core/src/tabs/artifacts/run4/run4-p1b.txt
  - packages/core/src/tabs/artifacts/run4/run4-p2.txt
  - packages/core/src/tabs/artifacts/run4/run4-p20.txt
  - packages/core/src/tabs/artifacts/run4/run4-p21.txt
  - packages/core/src/tabs/artifacts/run4/run4-p23.txt
  - packages/core/src/tabs/artifacts/run4/run4-p2b.txt
  - packages/core/src/tabs/artifacts/run4/run4-p3.txt
  - packages/core/src/tabs/artifacts/run4/run4-p4.txt
  - packages/core/src/tabs/artifacts/run4/run4-p4b.txt
  - packages/core/src/tabs/artifacts/run4/run4-p4c.txt
  - packages/core/src/tabs/artifacts/run4/run4-p5.txt
  - packages/core/src/tabs/artifacts/run4/run4-p5b.txt
  - packages/core/src/tabs/artifacts/run4/run4-p6.txt
  - packages/core/src/tabs/artifacts/run4/run4-p7.txt
  - packages/core/src/tabs/artifacts/run4/run4-p8.txt
  - packages/core/src/tabs/artifacts/run4/run4-p9.txt
  - packages/core/src/tabs/artifacts/run4/run4-react19.txt
  - packages/core/src/tabs/artifacts/run4/run4-story-runtime.txt
  - packages/core/src/tabs/artifacts/run4/run4-tabs-battery.txt
  - packages/core/src/tabs/artifacts/run4/run4-visual.txt
  - packages/core/src/tabs/artifacts/run4/visual/visual-overview-dark-desktop.png
  - packages/core/src/tabs/artifacts/run4/visual/visual-overview-dark-mobile.png
  - packages/core/src/tabs/artifacts/run4/visual/visual-overview-dark-tablet.png
  - packages/core/src/tabs/artifacts/run4/visual/visual-overview-light-desktop.png
  - packages/core/src/tabs/artifacts/run4/visual/visual-overview-light-mobile.png
  - packages/core/src/tabs/artifacts/run4/visual/visual-overview-light-tablet.png
  - packages/core/src/tabs/artifacts/run4/visual/visual-overview-reduced-motion.png
  - packages/core/src/tabs/artifacts/run4/visual/visual-playground-320.png
  - packages/core/src/tabs/artifacts/run4/visual/visual-playground-zoom200.png
  - packages/core/src/tabs/artifacts/run4/visual/visual-summary.json
  - packages/core/src/tabs/artifacts/run5/ax-tree-all-stories.txt
  - packages/core/src/tabs/artifacts/run5/keyboard-focus-paths.txt
  - packages/core/src/tabs/artifacts/run5/keyboard-key-paths.txt
  - packages/core/src/tabs/artifacts/run5/qa-focus-dark-line-md.png
  - packages/core/src/tabs/artifacts/run5/qa-focus-dark-pill-md.png
  - packages/core/src/tabs/artifacts/run5/qa-focus-dark-segmented-md.png
  - packages/core/src/tabs/artifacts/run5/qa-focus-light-line-md.png
  - packages/core/src/tabs/artifacts/run5/qa-focus-light-pill-md.png
  - packages/core/src/tabs/artifacts/run5/qa-focus-light-segmented-md.png
  - packages/core/src/tabs/artifacts/run5/qa-forced-colors-line.png
  - packages/core/src/tabs/artifacts/run5/qa-forced-colors-pill.png
  - packages/core/src/tabs/artifacts/run5/qa-forced-colors-segmented.png
  - packages/core/src/tabs/artifacts/run5/qa-ltr-line-reference.png
  - packages/core/src/tabs/artifacts/run5/qa-overflow-dark-320.png
  - packages/core/src/tabs/artifacts/run5/qa-overflow-light-390.png
  - packages/core/src/tabs/artifacts/run5/qa-panel-focus.png
  - packages/core/src/tabs/artifacts/run5/qa-reflow-segmented-3-options-md-320px-root-font-200-.png
  - packages/core/src/tabs/artifacts/run5/qa-reflow-segmented-3-options-md-320px.png
  - packages/core/src/tabs/artifacts/run5/qa-reflow-segmented-4-options-md-390px-mobile-.png
  - packages/core/src/tabs/artifacts/run5/qa-reflow-segmented-5-options-sm-320px-viewport.png
  - packages/core/src/tabs/artifacts/run5/qa-reflow-segmented-5-short-options-spec-2-5-md-320px-viewport.png
  - packages/core/src/tabs/artifacts/run5/qa-reflow-segmented-full-width-3-options-320px.png
  - packages/core/src/tabs/artifacts/run5/qa-reflow-segmented-full-width-5-options-320px.png
  - packages/core/src/tabs/artifacts/run5/qa-reflow-segmented-in-a-240px-card.png
  - packages/core/src/tabs/artifacts/run5/qa-reflow-segmented-long-label-30-chars-in-320px.png
  - packages/core/src/tabs/artifacts/run5/qa-rtl-line-scrolled.png
  - packages/core/src/tabs/artifacts/run5/qa-rtl-line.png
  - packages/core/src/tabs/artifacts/run5/qa-text-spacing-line.png
  - packages/core/src/tabs/artifacts/run5/qa-text-spacing-pill.png
  - packages/core/src/tabs/artifacts/run5/qa-text-spacing-segmented.png
  - packages/core/src/tabs/artifacts/run5/qa-touch-sticky-hover.png
  - packages/core/src/tabs/artifacts/run5/qa3-forced-colors-dark-line.png
  - packages/core/src/tabs/artifacts/run5/qa3-forced-colors-dark-pill.png
  - packages/core/src/tabs/artifacts/run5/qa3-forced-colors-dark-segmented.png
  - packages/core/src/tabs/artifacts/run5/qa3-forced-colors-light-line.png
  - packages/core/src/tabs/artifacts/run5/qa3-forced-colors-light-pill.png
  - packages/core/src/tabs/artifacts/run5/qa3-forced-colors-light-segmented.png
  - packages/core/src/tabs/artifacts/run5/qa3-pill-double-ring-dark-md.png
  - packages/core/src/tabs/artifacts/run5/qa3-pill-double-ring-light-md.png
  - packages/core/src/tabs/artifacts/run5/qa3-pill-icon-focus.png
  - packages/core/src/tabs/artifacts/run5/qa3-pill-icons-focus-dark.png
  - packages/core/src/tabs/artifacts/run5/qa3-pill-icons-focus-light.png
  - packages/core/src/tabs/artifacts/run5/qa3-pill-unselected-focus-dark.png
  - packages/core/src/tabs/artifacts/run5/qa3-pill-unselected-focus-light.png
  - packages/core/src/tabs/artifacts/run5/qa4-disabled-focus-dark-line.png
  - packages/core/src/tabs/artifacts/run5/qa4-disabled-focus-dark-pill.png
  - packages/core/src/tabs/artifacts/run5/qa4-disabled-focus-dark-segmented.png
  - packages/core/src/tabs/artifacts/run5/qa4-disabled-focus-light-line.png
  - packages/core/src/tabs/artifacts/run5/qa4-disabled-focus-light-pill.png
  - packages/core/src/tabs/artifacts/run5/qa4-disabled-focus-light-segmented.png
  - packages/core/src/tabs/artifacts/run5/qa4-line-after-wheel.png
  - packages/core/src/tabs/artifacts/run5/qa4-segmented-3-rootfont200-320.png
  - packages/core/src/tabs/artifacts/run5/qa4-segmented-5-320.png
  - packages/core/src/tabs/artifacts/run5/qa4-segmented-fullbleed-320-nomargin.png
  - packages/core/src/tabs/artifacts/run5/qa4-segmented-fullbleed-320.png
  - packages/core/src/tabs/artifacts/run5/qa4-segmented-fullwidth-6-320.png
  - packages/core/src/tabs/artifacts/run5/qa4-segmented-in-clipped-card.png
  - packages/core/src/tabs/artifacts/run5/qa4-segmented-scrolled-focus-320.png
  - packages/core/src/tabs/artifacts/run5/qa5-diff-desktop-light.png
  - packages/core/src/tabs/artifacts/run5/qa5-focus-line-ltr-first-dark-sm.png
  - packages/core/src/tabs/artifacts/run5/qa5-focus-line-ltr-first-light.png
  - packages/core/src/tabs/artifacts/run5/qa5-focus-line-ltr-last-dark-sm.png
  - packages/core/src/tabs/artifacts/run5/qa5-focus-line-ltr-last-light.png
  - packages/core/src/tabs/artifacts/run5/qa5-focus-line-rtl-first-dark-sm.png
  - packages/core/src/tabs/artifacts/run5/qa5-focus-line-rtl-first-light.png
  - packages/core/src/tabs/artifacts/run5/qa5-focus-line-rtl-last-dark-sm.png
  - packages/core/src/tabs/artifacts/run5/qa5-focus-line-rtl-last-light.png
  - packages/core/src/tabs/artifacts/run5/qa5-focus-pill-ltr-first-dark-sm.png
  - packages/core/src/tabs/artifacts/run5/qa5-focus-pill-ltr-first-light.png
  - packages/core/src/tabs/artifacts/run5/qa5-focus-pill-ltr-last-dark-sm.png
  - packages/core/src/tabs/artifacts/run5/qa5-focus-pill-ltr-last-light.png
  - packages/core/src/tabs/artifacts/run5/qa5-focus-pill-rtl-first-dark-sm.png
  - packages/core/src/tabs/artifacts/run5/qa5-focus-pill-rtl-first-light.png
  - packages/core/src/tabs/artifacts/run5/qa5-focus-pill-rtl-last-dark-sm.png
  - packages/core/src/tabs/artifacts/run5/qa5-focus-pill-rtl-last-light.png
  - packages/core/src/tabs/artifacts/run5/qa5-focus-segmented-ltr-first-dark-sm.png
  - packages/core/src/tabs/artifacts/run5/qa5-focus-segmented-ltr-first-light.png
  - packages/core/src/tabs/artifacts/run5/qa5-focus-segmented-ltr-last-dark-sm.png
  - packages/core/src/tabs/artifacts/run5/qa5-focus-segmented-ltr-last-light.png
  - packages/core/src/tabs/artifacts/run5/qa5-focus-segmented-rtl-first-dark-sm.png
  - packages/core/src/tabs/artifacts/run5/qa5-focus-segmented-rtl-first-light.png
  - packages/core/src/tabs/artifacts/run5/qa5-focus-segmented-rtl-last-dark-sm.png
  - packages/core/src/tabs/artifacts/run5/qa5-focus-segmented-rtl-last-light.png
  - packages/core/src/tabs/artifacts/run5/qa5-line-md-desktop.png
  - packages/core/src/tabs/artifacts/run5/qa5-line-md-tablet.png
  - packages/core/src/tabs/artifacts/run5/qa5-line-rows-tablet-light-vs-run4.png
  - packages/core/src/tabs/artifacts/run5/qa5-line-sm-desktop.png
  - packages/core/src/tabs/artifacts/run5/qa5-line-sm-tablet.png
  - packages/core/src/tabs/artifacts/run5/qa5-segmented-fullbleed-320-8-fullwidth.png
  - packages/core/src/tabs/artifacts/run5/qa5-segmented-fullbleed-320-rootfont200.png
  - packages/core/src/tabs/artifacts/run5/qa5-segmented-fullbleed-320.png
  - packages/core/src/tabs/artifacts/run5/run5-p1.txt
  - packages/core/src/tabs/artifacts/run5/run5-p12.txt
  - packages/core/src/tabs/artifacts/run5/run5-p13.txt
  - packages/core/src/tabs/artifacts/run5/run5-p17.txt
  - packages/core/src/tabs/artifacts/run5/run5-p18.txt
  - packages/core/src/tabs/artifacts/run5/run5-p19.txt
  - packages/core/src/tabs/artifacts/run5/run5-p1b.txt
  - packages/core/src/tabs/artifacts/run5/run5-p2.txt
  - packages/core/src/tabs/artifacts/run5/run5-p20.txt
  - packages/core/src/tabs/artifacts/run5/run5-p21.txt
  - packages/core/src/tabs/artifacts/run5/run5-p23.txt
  - packages/core/src/tabs/artifacts/run5/run5-p24.txt
  - packages/core/src/tabs/artifacts/run5/run5-p25.txt
  - packages/core/src/tabs/artifacts/run5/run5-p26.txt
  - packages/core/src/tabs/artifacts/run5/run5-p27.txt
  - packages/core/src/tabs/artifacts/run5/run5-p28.txt
  - packages/core/src/tabs/artifacts/run5/run5-p29.txt
  - packages/core/src/tabs/artifacts/run5/run5-p2b.txt
  - packages/core/src/tabs/artifacts/run5/run5-p3.txt
  - packages/core/src/tabs/artifacts/run5/run5-p4.txt
  - packages/core/src/tabs/artifacts/run5/run5-p4b.txt
  - packages/core/src/tabs/artifacts/run5/run5-p4c.txt
  - packages/core/src/tabs/artifacts/run5/run5-p5.txt
  - packages/core/src/tabs/artifacts/run5/run5-p5b.txt
  - packages/core/src/tabs/artifacts/run5/run5-p6.txt
  - packages/core/src/tabs/artifacts/run5/run5-p7.txt
  - packages/core/src/tabs/artifacts/run5/run5-p8.txt
  - packages/core/src/tabs/artifacts/run5/run5-p9.txt
  - packages/core/src/tabs/artifacts/run5/run5-pdiff-visual.txt
  - packages/core/src/tabs/artifacts/run5/run5-react19.txt
  - packages/core/src/tabs/artifacts/run5/run5-static.txt
  - packages/core/src/tabs/artifacts/run5/run5-story-runtime.txt
  - packages/core/src/tabs/artifacts/run5/run5-tabs-battery.txt
  - packages/core/src/tabs/artifacts/run5/visual/visual-overview-dark-desktop.png
  - packages/core/src/tabs/artifacts/run5/visual/visual-overview-dark-mobile.png
  - packages/core/src/tabs/artifacts/run5/visual/visual-overview-dark-tablet.png
  - packages/core/src/tabs/artifacts/run5/visual/visual-overview-light-desktop.png
  - packages/core/src/tabs/artifacts/run5/visual/visual-overview-light-mobile.png
  - packages/core/src/tabs/artifacts/run5/visual/visual-overview-light-tablet.png
  - packages/core/src/tabs/artifacts/run5/visual/visual-overview-reduced-motion.png
  - packages/core/src/tabs/artifacts/run5/visual/visual-playground-320.png
  - packages/core/src/tabs/artifacts/run5/visual/visual-playground-zoom200.png
  - packages/core/src/tabs/artifacts/run5/visual/visual-summary.json
  - packages/core/src/tabs/artifacts/run6/ax-tree-all-stories.txt
  - packages/core/src/tabs/artifacts/run6/keyboard-focus-paths.txt
  - packages/core/src/tabs/artifacts/run6/keyboard-key-paths.txt
  - packages/core/src/tabs/artifacts/run6/qa-focus-dark-line-md.png
  - packages/core/src/tabs/artifacts/run6/qa-focus-dark-pill-md.png
  - packages/core/src/tabs/artifacts/run6/qa-focus-dark-segmented-md.png
  - packages/core/src/tabs/artifacts/run6/qa-focus-light-line-md.png
  - packages/core/src/tabs/artifacts/run6/qa-focus-light-pill-md.png
  - packages/core/src/tabs/artifacts/run6/qa-focus-light-segmented-md.png
  - packages/core/src/tabs/artifacts/run6/qa-forced-colors-line.png
  - packages/core/src/tabs/artifacts/run6/qa-forced-colors-pill.png
  - packages/core/src/tabs/artifacts/run6/qa-forced-colors-segmented.png
  - packages/core/src/tabs/artifacts/run6/qa-ltr-line-reference.png
  - packages/core/src/tabs/artifacts/run6/qa-overflow-dark-320.png
  - packages/core/src/tabs/artifacts/run6/qa-overflow-light-390.png
  - packages/core/src/tabs/artifacts/run6/qa-panel-focus.png
  - packages/core/src/tabs/artifacts/run6/qa-pill-selected-focus-dark.png
  - packages/core/src/tabs/artifacts/run6/qa-pill-selected-focus-light.png
  - packages/core/src/tabs/artifacts/run6/qa-pill-selected-nofocus-dark.png
  - packages/core/src/tabs/artifacts/run6/qa-pill-selected-nofocus-light.png
  - packages/core/src/tabs/artifacts/run6/qa-reflow-segmented-3-options-md-320px-root-font-200-.png
  - packages/core/src/tabs/artifacts/run6/qa-reflow-segmented-3-options-md-320px.png
  - packages/core/src/tabs/artifacts/run6/qa-reflow-segmented-4-options-md-390px-mobile-.png
  - packages/core/src/tabs/artifacts/run6/qa-reflow-segmented-5-options-sm-320px-viewport.png
  - packages/core/src/tabs/artifacts/run6/qa-reflow-segmented-5-short-options-spec-2-5-md-320px-viewport.png
  - packages/core/src/tabs/artifacts/run6/qa-reflow-segmented-full-width-3-options-320px.png
  - packages/core/src/tabs/artifacts/run6/qa-reflow-segmented-full-width-5-options-320px.png
  - packages/core/src/tabs/artifacts/run6/qa-reflow-segmented-in-a-240px-card.png
  - packages/core/src/tabs/artifacts/run6/qa-reflow-segmented-long-label-30-chars-in-320px.png
  - packages/core/src/tabs/artifacts/run6/qa-rtl-line-scrolled.png
  - packages/core/src/tabs/artifacts/run6/qa-rtl-line.png
  - packages/core/src/tabs/artifacts/run6/qa-text-spacing-line.png
  - packages/core/src/tabs/artifacts/run6/qa-text-spacing-pill.png
  - packages/core/src/tabs/artifacts/run6/qa-text-spacing-segmented.png
  - packages/core/src/tabs/artifacts/run6/qa-touch-sticky-hover.png
  - packages/core/src/tabs/artifacts/run6/qa3-forced-colors-dark-line.png
  - packages/core/src/tabs/artifacts/run6/qa3-forced-colors-dark-pill.png
  - packages/core/src/tabs/artifacts/run6/qa3-forced-colors-dark-segmented.png
  - packages/core/src/tabs/artifacts/run6/qa3-forced-colors-light-line.png
  - packages/core/src/tabs/artifacts/run6/qa3-forced-colors-light-pill.png
  - packages/core/src/tabs/artifacts/run6/qa3-forced-colors-light-segmented.png
  - packages/core/src/tabs/artifacts/run6/qa3-pill-double-ring-dark-md.png
  - packages/core/src/tabs/artifacts/run6/qa3-pill-double-ring-light-md.png
  - packages/core/src/tabs/artifacts/run6/qa3-pill-icon-focus.png
  - packages/core/src/tabs/artifacts/run6/qa3-pill-icons-focus-dark.png
  - packages/core/src/tabs/artifacts/run6/qa3-pill-icons-focus-light.png
  - packages/core/src/tabs/artifacts/run6/qa3-pill-unselected-focus-dark.png
  - packages/core/src/tabs/artifacts/run6/qa3-pill-unselected-focus-light.png
  - packages/core/src/tabs/artifacts/run6/qa4-disabled-focus-dark-line.png
  - packages/core/src/tabs/artifacts/run6/qa4-disabled-focus-dark-pill.png
  - packages/core/src/tabs/artifacts/run6/qa4-disabled-focus-dark-segmented.png
  - packages/core/src/tabs/artifacts/run6/qa4-disabled-focus-light-line.png
  - packages/core/src/tabs/artifacts/run6/qa4-disabled-focus-light-pill.png
  - packages/core/src/tabs/artifacts/run6/qa4-disabled-focus-light-segmented.png
  - packages/core/src/tabs/artifacts/run6/qa4-line-after-wheel.png
  - packages/core/src/tabs/artifacts/run6/qa4-segmented-3-rootfont200-320.png
  - packages/core/src/tabs/artifacts/run6/qa4-segmented-5-320.png
  - packages/core/src/tabs/artifacts/run6/qa4-segmented-fullbleed-320-nomargin.png
  - packages/core/src/tabs/artifacts/run6/qa4-segmented-fullbleed-320.png
  - packages/core/src/tabs/artifacts/run6/qa4-segmented-fullwidth-6-320.png
  - packages/core/src/tabs/artifacts/run6/qa4-segmented-in-clipped-card.png
  - packages/core/src/tabs/artifacts/run6/qa4-segmented-scrolled-focus-320.png
  - packages/core/src/tabs/artifacts/run6/qa5-focus-line-ltr-first-dark-sm.png
  - packages/core/src/tabs/artifacts/run6/qa5-focus-line-ltr-first-light.png
  - packages/core/src/tabs/artifacts/run6/qa5-focus-line-ltr-last-dark-sm.png
  - packages/core/src/tabs/artifacts/run6/qa5-focus-line-ltr-last-light.png
  - packages/core/src/tabs/artifacts/run6/qa5-focus-line-rtl-first-dark-sm.png
  - packages/core/src/tabs/artifacts/run6/qa5-focus-line-rtl-first-light.png
  - packages/core/src/tabs/artifacts/run6/qa5-focus-line-rtl-last-dark-sm.png
  - packages/core/src/tabs/artifacts/run6/qa5-focus-line-rtl-last-light.png
  - packages/core/src/tabs/artifacts/run6/qa5-focus-pill-ltr-first-dark-sm.png
  - packages/core/src/tabs/artifacts/run6/qa5-focus-pill-ltr-first-light.png
  - packages/core/src/tabs/artifacts/run6/qa5-focus-pill-ltr-last-dark-sm.png
  - packages/core/src/tabs/artifacts/run6/qa5-focus-pill-ltr-last-light.png
  - packages/core/src/tabs/artifacts/run6/qa5-focus-pill-rtl-first-dark-sm.png
  - packages/core/src/tabs/artifacts/run6/qa5-focus-pill-rtl-first-light.png
  - packages/core/src/tabs/artifacts/run6/qa5-focus-pill-rtl-last-dark-sm.png
  - packages/core/src/tabs/artifacts/run6/qa5-focus-pill-rtl-last-light.png
  - packages/core/src/tabs/artifacts/run6/qa5-focus-segmented-ltr-first-dark-sm.png
  - packages/core/src/tabs/artifacts/run6/qa5-focus-segmented-ltr-first-light.png
  - packages/core/src/tabs/artifacts/run6/qa5-focus-segmented-ltr-last-dark-sm.png
  - packages/core/src/tabs/artifacts/run6/qa5-focus-segmented-ltr-last-light.png
  - packages/core/src/tabs/artifacts/run6/qa5-focus-segmented-rtl-first-dark-sm.png
  - packages/core/src/tabs/artifacts/run6/qa5-focus-segmented-rtl-first-light.png
  - packages/core/src/tabs/artifacts/run6/qa5-focus-segmented-rtl-last-dark-sm.png
  - packages/core/src/tabs/artifacts/run6/qa5-focus-segmented-rtl-last-light.png
  - packages/core/src/tabs/artifacts/run6/qa5-line-md-desktop.png
  - packages/core/src/tabs/artifacts/run6/qa5-line-md-tablet.png
  - packages/core/src/tabs/artifacts/run6/qa5-line-sm-desktop.png
  - packages/core/src/tabs/artifacts/run6/qa5-line-sm-tablet.png
  - packages/core/src/tabs/artifacts/run6/qa5-segmented-fullbleed-320-8-fullwidth.png
  - packages/core/src/tabs/artifacts/run6/qa5-segmented-fullbleed-320-rootfont200.png
  - packages/core/src/tabs/artifacts/run6/qa5-segmented-fullbleed-320.png
  - packages/core/src/tabs/artifacts/run6/qa6-line-rows-mobile-dark-vs-run4.png
  - packages/core/src/tabs/artifacts/run6/qa6-line-rows-tablet-light-vs-run4.png
  - packages/core/src/tabs/artifacts/run6/run6-p1.txt
  - packages/core/src/tabs/artifacts/run6/run6-p12.txt
  - packages/core/src/tabs/artifacts/run6/run6-p13.txt
  - packages/core/src/tabs/artifacts/run6/run6-p17.txt
  - packages/core/src/tabs/artifacts/run6/run6-p18.txt
  - packages/core/src/tabs/artifacts/run6/run6-p19.txt
  - packages/core/src/tabs/artifacts/run6/run6-p1b.txt
  - packages/core/src/tabs/artifacts/run6/run6-p2.txt
  - packages/core/src/tabs/artifacts/run6/run6-p20.txt
  - packages/core/src/tabs/artifacts/run6/run6-p21.txt
  - packages/core/src/tabs/artifacts/run6/run6-p23.txt
  - packages/core/src/tabs/artifacts/run6/run6-p24.txt
  - packages/core/src/tabs/artifacts/run6/run6-p25.txt
  - packages/core/src/tabs/artifacts/run6/run6-p26.txt
  - packages/core/src/tabs/artifacts/run6/run6-p27.txt
  - packages/core/src/tabs/artifacts/run6/run6-p28.txt
  - packages/core/src/tabs/artifacts/run6/run6-p2b.txt
  - packages/core/src/tabs/artifacts/run6/run6-p3.txt
  - packages/core/src/tabs/artifacts/run6/run6-p30.txt
  - packages/core/src/tabs/artifacts/run6/run6-p31.txt
  - packages/core/src/tabs/artifacts/run6/run6-p32.txt
  - packages/core/src/tabs/artifacts/run6/run6-p4.txt
  - packages/core/src/tabs/artifacts/run6/run6-p4b.txt
  - packages/core/src/tabs/artifacts/run6/run6-p4c.txt
  - packages/core/src/tabs/artifacts/run6/run6-p5.txt
  - packages/core/src/tabs/artifacts/run6/run6-p5b.txt
  - packages/core/src/tabs/artifacts/run6/run6-p6.txt
  - packages/core/src/tabs/artifacts/run6/run6-p7.txt
  - packages/core/src/tabs/artifacts/run6/run6-p8.txt
  - packages/core/src/tabs/artifacts/run6/run6-p9.txt
  - packages/core/src/tabs/artifacts/run6/run6-pdiff-visual-vs-run4.txt
  - packages/core/src/tabs/artifacts/run6/run6-pdiff-visual-vs-run5.txt
  - packages/core/src/tabs/artifacts/run6/run6-react19.txt
  - packages/core/src/tabs/artifacts/run6/run6-story-runtime.txt
  - packages/core/src/tabs/artifacts/run6/run6-tabs-battery.txt
  - packages/core/src/tabs/artifacts/run6/visual
  - packages/core/src/tabs/artifacts/run6/visual/visual-overview-dark-desktop.png
  - packages/core/src/tabs/artifacts/run6/visual/visual-overview-dark-mobile.png
  - packages/core/src/tabs/artifacts/run6/visual/visual-overview-dark-tablet.png
  - packages/core/src/tabs/artifacts/run6/visual/visual-overview-light-desktop.png
  - packages/core/src/tabs/artifacts/run6/visual/visual-overview-light-mobile.png
  - packages/core/src/tabs/artifacts/run6/visual/visual-overview-light-tablet.png
  - packages/core/src/tabs/artifacts/run6/visual/visual-overview-reduced-motion.png
  - packages/core/src/tabs/artifacts/run6/visual/visual-playground-320.png
  - packages/core/src/tabs/artifacts/run6/visual/visual-playground-zoom200.png
  - packages/core/src/tabs/artifacts/run6/visual/visual-summary.json
  - packages/core/src/tabs/artifacts/qa-scripts/p30.mjs
  - packages/core/src/tabs/artifacts/qa-scripts/p31.mjs
  - packages/core/src/tabs/artifacts/qa-scripts/p32.mjs
  - packages/core/src/tabs/artifacts/qa-scripts/p30b.mjs
  - packages/core/src/tabs/artifacts/qa-scripts/validate.mjs
  - packages/core/src/tabs/artifacts/qa-scripts/pdiff6-vs4.mjs
  - packages/core/src/tabs/artifacts/qa-scripts/pdiff6-vs5.mjs
  - packages/core/src/tabs/artifacts/qa-scripts/crop-compare6.mjs
  - packages/core/src/tabs/artifacts/qa-scripts/listfind.mjs
  - packages/core/src/tabs/artifacts/qa-scripts/showfind.mjs
findings:
  - id: tabs-qa-1
    type: bug
    severity: major
    category: a11y
    source: SC 1.4.11 Non-text Contrast; SC 2.4.7 Focus Visible; 05 F13a; DoD C25
    link: https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html
    where:
      story: Pill
      mode: light and dark
      device: desktop
      file: packages/core/src/tabs/ds-tab.ts:156
    observed: "RESOLVED (run 3, commit 256d422): the selected Pill now draws a double ring from two inset box-shadows (3 px focus colour at the edge, then a 2 px gap in the label colour, then the fill). Contrast of each layer against what it touches, light then dark, md and sm, by Tab, by element.focus() with no prior input and by element.focus() after a key: edge ring against the page 6.57:1 and 10.81:1; edge ring against the gap 6.57 and 10.81; gap against the fill 4.67 and 7.68 (run3-p17.txt, 12 FV lines; battery 58/58 with the new check). Pixel rows at 4x confirm the bands page | 3 px ring | 2 px gap | fill, identical in every focus route (run3-p17.txt PIX lines, qa3-pill-double-ring-light-md.png and -dark-md.png). Run 2 text: RESOLVED as filed (run 2, tabs-log-3): the ring on a selected Pill tab is now the label colour, 4.67:1 against the fill in light and 7.68:1 in dark (run2-p7.txt, battery 58/58). The ring is the page colour, though, so what a keyboard user sees is a smaller pill, not a ring: filed as tabs-qa-22. Run 1 text: Pill, keyboard focus on the selected tab (the roving tab stop, so the tab a keyboard user lands on): outline 3px solid rgb(17, 90, 169), drawn inside the tab with offset -3px, on a fill of rgb(33, 113, 204): 1.41:1 in light. Dark: ring rgb(179, 212, 255) on fill rgb(122, 180, 254): 1.41:1. Same at md and sm (p7.mjs). Line and Segmented rings are 6.57:1 (light) and 10.81:1 (dark) against what is under them. artifacts/qa-pill-selected-focus-light.png and -dark.png: a slightly darker (light) or lighter (dark) edge band, not a ring that reads as focus. The ring is action/primary/focus on a fill of action/primary/default: the same family, with no background gap. The browser battery checks the ring width and offset, not its contrast on the fill."
    expected: "AC tabs-a11y-3 (the F13a ring: size/border/focus in color/action/primary/focus with a background gap) and tabs-a11y-4; DoD C25 (ring at least 3:1 against what it is drawn on, both modes); SC 1.4.11 and 2.4.7. By the letter of Q7 (contrast under 3:1) this could be a blocker; rated major because the label stays readable and the edge is perceptible."
    repro: Storybook > Molecules/Tabs > Pill > Tab from the page into the tablist (focus lands on the selected tab). Or node artifacts/qa-scripts/p7.mjs.
    fix: "Separate the ring from the fill: a gap in the surface colour then the ring, or the ring in pill/foreground/selected (inverse) inside the fill, or an outset ring that the scrolling list does not clip. Check 3:1 against the fill and, outside, against the page, in both modes; add a contrast check on the focused selected tab to the battery."
    ac:
      - tabs-a11y-3
      - tabs-a11y-4
  - id: tabs-qa-2
    type: bug
    severity: major
    category: a11y
    source: SC 2.4.7 Focus Visible; SC 1.4.11 Non-text Contrast (forced colours)
    link: https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html
    where:
      story: Playground
      mode: light
      device: desktop
      file: packages/core/src/tabs/ds-tab.ts:187
    observed: "RESOLVED (run 3) as filed for all three looks: the Pill now computes outline 3px solid HighlightText (rgb(255, 255, 255) in the light emulation, rgb(0, 0, 0) in the dark) with box-shadow none, the same as Line and Segmented, md and sm (run3-p17.txt FC lines, 12 PASS). NEW caveat, filed as tabs-qa-26: HighlightText is the Canvas colour in both emulated palettes, so the ring is invisible against the page. Run 2 text: RESOLVED for Line and Segmented (run 2): the ring on the selected tab is HighlightText (rgb(255, 255, 255)) on the Highlight fill, run2-p7.txt FC lines. The Pill is not covered by the new rule (a more specific Pill rule wins): see tabs-qa-23. Run 1 text: forcedColors: active (Chromium emulation), Tab to the selected tab, all three looks: computed outline \"3px solid rgba(5, 0, 73, 0.8)\" and background-color \"rgba(5, 0, 73, 0.8)\" on the same element. The forced-colours block gives the selected tab `background: Highlight` and `:host(:focus-visible) { outline-color: Highlight }`, so the ring is Highlight on Highlight (p7.mjs, artifacts/qa-forced-colors-line.png, -pill.png, -segmented.png). In the emulation the ring shows only because the translucent colour is painted twice; on Windows, where Highlight is opaque, it would vanish. Not run on Windows."
    expected: AC tabs-a11y-3 (a ring on keyboard focus in every look) and tabs-a11y-5 (forced colours keep system-colour marks); SC 2.4.7. In forced colours the ring must differ from the selected fill.
    repro: "node artifacts/qa-scripts/p7.mjs (the FC lines), or Chromium DevTools > Rendering > Emulate forced-colors: active, Tab to the selected tab."
    fix: "In the forced-colors block add `:host([selected]:focus-visible) { outline-color: HighlightText; }` (or CanvasText) and keep Highlight for focused tabs that are not selected; add a battery assertion that outline-color differs from background-color under forced-colors (the current one passed on mid-transition values, alpha 0.792)."
    ac:
      - tabs-a11y-3
      - tabs-a11y-5
  - id: tabs-qa-3
    type: bug
    severity: major
    category: visual
    source: AC tabs-trn-1, tabs-bld-1; SC 1.4.11 Non-text Contrast (the selected indicator); right-to-left support (spec content, tabs-int-3)
    link: https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html
    where:
      story: Playground
      mode: light
      device: desktop
      file: packages/core/src/tabs/ds-tabs.ts:108
    observed: "RESOLVED (run 2): the indicator is anchored on the physical left and measured from it. dLeft 0 and dWidth 0 for every tab in RTL on the document, on a wrapper, on the element itself, at load, after a click, in a scrolling list (scrollLeft -363 to 1), after a container resize and a longer label (run2-p4.txt I2, I2b, I2c; run2-p13.txt R1, R2, R4; picture run2/qa2-rtl-line-settings.png). A direction flip at runtime is not followed: tabs-qa-24. Run 1 text: Line in a right-to-left page: the sliding indicator is not under the selected tab. `.indicator` is `inset-inline-start: 0` (the right edge in RTL) and is moved with `translateX(left)` where `left` is the physical distance from the list's left edge (tabBox, ds-tabs.ts:269-275). With four tabs in a 560 px list the indicator sits 472 to 485 px to the right of the selected tab, outside the list, for every tab: select overview dLeft +472.5, activity +485.1, settings +481.1, members +472.7; the same with value=\"settings\" at load and in a scrolling list (-363 scrollLeft in RTL, dLeft +212 to +241). artifacts/qa-rtl-line.png: \"Settings\" selected with no underline anywhere; the only cue left is the darker label. The LTR reference (artifacts/qa-ltr-line-reference.png) is exact (dLeft 0, dWidth 0 for every tab, scrolled or not)."
    expected: "The Line indicator is under the selected tab in both directions (AC tabs-trn-1, tabs-bld-1: `tabs/indicator/selected`); the selected state needs a second cue besides label colour (tabs-a11y-4, SC 1.4.11)."
    repro: Storybook > Molecules/Tabs > Playground, set `dir="rtl"` on <html>, select any tab. Or node artifacts/qa-scripts/p4.mjs (I2, I2b, I2c).
    fix: "Make the translation direction-aware: anchor with a physical `left: 0` and keep translateX(left) from the physical left edge (scrollLeft is negative in RTL in Chromium, so use the box maths on getBoundingClientRect only, without adding scrollLeft twice), or translate by -(distance from the right edge) with inset-inline-start. Add an RTL case to the battery that compares the indicator rect with the selected tab rect."
    ac:
      - tabs-trn-1
      - tabs-bld-1
    proposedAc: "tabs-trn-2: given a Line tablist in a right-to-left page, when any tab is selected (at load, by click, by key, in a scrolling list), then the indicator's box has the same left edge and width as the selected tab's."
  - id: tabs-qa-4
    type: bug
    severity: major
    category: visual
    source: AC tabs-trn-1, tabs-bld-1; SC 1.4.11 Non-text Contrast
    link: https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html
    where:
      story: Playground
      mode: light
      device: desktop
      file: packages/core/src/tabs/ds-tabs.ts:227
    observed: "RESOLVED (run 2): every tab is observed and document.fonts.ready is awaited. Longer selected label, a longer label before it, an icon added before or on the selected tab, a font arriving late: dLeft 0 and dWidth 0 (run2-p4.txt I4, I4d, I6, I6b, I7; run2-p4b.txt last line [0,0]); after the ds-tabs is moved in the DOM a label change still moves it (run2-p13.txt R5); no console errors. Run 1 text: The indicator is re-placed on selection, on `value`/`variant`/`size` changes, when the host resizes, and once more in the first animation frame. It is not re-placed when a tab's own box changes. (a) The selected tab's text becomes longer: indicator 87.5 px wide under a 232.8 px tab (p4.mjs I4). (b) The text of a tab before the selected one changes: indicator 145 px left of the selected tab (I4d). (c) An icon is added to a tab: 28 px off (I6, I6b). (d) A web font arriving after first paint (FontFace added late, only the tab labels change width): indicator 48.4 px left of the tab (p4b.mjs, 0 before, -48.4 after). The host's ResizeObserver does not fire when only the tabs change width (host width is fixed), and the MutationObserver ignores text changes (ds-tabs.ts:227 filters to attribute changes on tabs and direct childList of the host). The size md to sm change, a root font-size change and container resizes do follow."
    expected: The indicator stays under the selected tab (AC tabs-trn-1). A web-font swap after first paint or a language change of the labels are ordinary events for a tablist; the underline should not stay behind until the next click.
    repro: node artifacts/qa-scripts/p4.mjs (I4, I4d, I6) and p4b.mjs (the last line).
    fix: "Observe the tabs themselves: a ResizeObserver on each ds-tab (added and removed with the slot) or on the list's scrollWidth, plus `document.fonts.ready`/`loadingdone`; re-run placeIndicator and revealSelected from it."
    ac:
      - tabs-trn-1
      - tabs-bld-1
    proposedAc: "tabs-trn-3: given a Line tablist with a selected tab, when the width of any tab changes (label text, an icon, a font loading), then the indicator is under the selected tab again in the same frame the change is painted."
  - id: tabs-qa-5
    type: bug
    severity: major
    category: responsive
    source: AC tabs-rsp-1; SC 2.4.11 Focus Not Obscured (Minimum); SC 2.4.7 Focus Visible
    link: https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html
    where:
      story: Overflow
      mode: light
      device: mobile
      file: packages/core/src/tabs/ds-tabs.ts:74
    observed: "RESOLVED (run 2): scroll-snap is gone from the list and the tabs. Every tab of an 8-tab list in a 300 px and 220 px list, by mouse and by key, in LTR and RTL, ends fully in view (run2-p5b.txt all PASS, run2-p4b.txt, run2-p4c.txt; run2-p13.txt R8: 18 arrow steps each for Pill and Line at md and sm, none clipped; picture run2/qa2-overflow-members-clicked.png). Reduced motion still jumps in one step, a touch swipe still scrolls and selects nothing, a tap selects (run2-p5.txt S1, S3). A wheel or swipe now rests on any pixel instead of a tab edge: the spec text still says scroll-snap, see tabs-qa-25. Run 1 text: In a scrolling Line or Pill list the selected tab is not always scrolled fully into view: `scroll-snap-type: x proximity` with `scroll-snap-align: start` on every tab pulls the programmatic reveal (`scrollTo` in revealSelected) back to the nearest tab edge. 8 tabs in a 300 px list: clicking the partly visible \"members\" leaves scrollLeft 0 and the tab 41 px clipped; the same for ArrowRight from \"settings\" (automatic activation selects \"members\", scrollLeft 0, 41 px clipped, so its inset focus ring is cut). In a 220 px list \"settings\" is 29 px clipped. The same in right-to-left (41 px). With `scroll-snap-type: none` on the list, every one of those steps ends fully in view and scrollLeft is 41 and 29 (p5b.mjs, p4c.mjs). The Overflow story and the battery only check the last tab, where the target is the scroll maximum."
    expected: "AC tabs-rsp-1: \"the selected tab is scrolled into view\". Keyboard focus must not end under the list's edge (SC 2.4.7, 2.4.11)."
    repro: "Storybook > Molecules/Tabs > Overflow at 320 px, line list: Tab to the selected tab, then ArrowLeft until \"Settings\", then ArrowRight: \"Members\" is cut off. Or node artifacts/qa-scripts/p5b.mjs."
    fix: "Drop the snap (the spec says \"with scroll-snap\" for touch, so the designer may prefer `scroll-padding-inline` plus `mandatory` only while the finger is down), or set `scroll-snap-type: none` while a programmatic reveal runs and restore it after `scrollend`. Add a battery case that selects each tab of a scrolling list and asserts it is fully visible."
    ac:
      - tabs-rsp-1
  - id: tabs-qa-6
    type: bug
    severity: major
    category: responsive
    source: SC 1.4.10 Reflow; AC tabs-rsp-1 ("Segmented never scrolls and nothing makes the page scroll sideways")
    link: https://www.w3.org/WAI/WCAG22/Understanding/reflow.html
    where:
      story: Segmented
      mode: light
      device: mobile
      file: packages/core/src/tabs/ds-tabs.ts:87
    observed: "RESOLVED IN PART (run 4, commit 2a31613, ruled 2026-11-10): Segmented now scrolls inside its own track like Line and Pill, and the page no longer moves in any of the old reflow cases (run4-p8.txt docOverflowX 0 in all nine; the FAIL lines and tabsOutsideTrack of that probe are its old expectation); 5 short options at 320 px, 3 at root font 200 percent and full-width with 6 options all scroll in the row with the selected tab in view (run4-p20.txt A1 to A9). One case still pushes the page: a full-bleed Segmented at 320 px is 8 px wider than its host, see tabs-qa-31. Run 3 text: OPEN (run 2): unchanged on purpose, asked of Cowork. run2-p8.txt gives the same numbers (5 short md options push the page 143 px at 320 px). Run 1 text: Segmented is `overflow: visible` with `flex: none` tabs, so when the segments do not fit they spill out of the track and out of the page. The spec says 2 to 5 short options. At a 320 px viewport: 5 options at md push the page 143 px sideways, 5 at sm 64 px, 4 at md in 390 px 3 px, \"overview, activity, settings\" at md with the root font at 200 % 149 px; a 30-character label 39 px. In a 240 px container 3 options already stick out of the track by 11 px (the track ends under the last label). `full-width` does not help (it cannot shrink the segments). Line and Pill with long labels and 5 tabs at root font 200 % scroll inside their list and the page does not move. artifacts/qa-reflow-segmented-5-short-options-spec-2-5-md-320px-viewport.png shows \"Members\" cut by the viewport edge; qa-reflow-segmented-in-a-240px-card.png shows the label past the track. The Overflow story only tests 3 sm segments, which fit."
    expected: SC 1.4.10 (no two-dimensional scrolling at 320 CSS px for content that is not a data table, map or similar; a tablist is not an exception) and AC tabs-rsp-1, whose two halves ("never scrolls" and "nothing makes the page scroll sideways") cannot both hold for 5 options at 320 px. Needs a designer ruling on how Segmented gives way.
    repro: node artifacts/qa-scripts/p8.mjs, or a 320 px viewport with <ds-tabs variant="segmented"> and five tabs.
    fix: "Options for the designer: let Segmented scroll like Line and Pill when it does not fit (keeps the track, hides the scrollbar); or let the segments shrink and wrap their labels to two lines; or switch to Line below a width. Whichever is chosen, make `max-inline-size: 100%` and `min-inline-size: 0` real for the list, and add a 320 px, root-font-200 % case with 5 options to the Overflow story and the battery."
    ac:
      - tabs-rsp-1
    proposedAc: "tabs-rsp-2: given a Segmented tablist of 5 short labels, when it is rendered at 320 CSS px and at root font 200 %, then its tabs stay inside the track and the page has no horizontal scroll."
  - id: tabs-qa-7
    type: bug
    severity: major
    category: rule
    source: AGENTS.md R6 and R12 (the React wrapper and bubbling events); AC tabs-int-1 and tabs-int-8 (`ds-change` is for this tablist's selection); precedent dialog-qa-6
    where:
      story: Playground
      mode: light
      device: desktop
      file: packages/react/src/Tabs/Tabs.tsx:11
    observed: "RESOLVED in React (run 2): the React Tabs passes on only its own ds-change (react.mjs R6 on a rebuilt React 19 bundle: handlers [inner onDsChange y], outer value stays activity; R1, R2, R4, R4b, R7, R8 still pass; a ref and a callback ref reach the ds-tabs element; tsc and 14 React tests pass). A listener on a plain ds-tabs still sees the inner event (run2-p1.txt K8), and the docs do not say to check event.target; not claimed by the fix. Run 1 text: Real React 19 (development bundle; the production bundle was run for the StrictMode case), nested controlled tabs: an inner `<Tabs onDsChange>` inside a panel of an outer `<Tabs value onDsChange>`. The inner `ds-change` bubbles (composed) to the outer element and the wrapper calls the outer handler too: handlers log [\"inner onDsChange y\", \"OUTER onDsChange y target=inner currentTarget=outer\"]. The usual handler `setOuter(e.detail.value)` stores the inner's value; the outer's `value` becomes \"y\", which names no tab, so the outer falls back to its first tab: with the outer on \"activity\" (the tab holding the inner tablist) clicking an inner tab throws the user to \"overview\" and the inner tabs disappear (react.mjs R6: outer {\"value\":\"overview\"} after the click; React state \"y\"). In plain DOM the outer element's own listeners see the inner events as well (p1.mjs K8: a listener on #outer got {v:\"y\", target:\"inner\"}); core's keyboard and click handling is already correct (tabOf checks parentElement), only the event is shared. The React Dialog wrapper already filters this (`event.target !== event.currentTarget`, dialog-qa-6); the Tabs wrapper is a bare createComponent."
    expected: "An `onDsChange` on a Tabs reports that tablist's own selection (AC tabs-int-1: \"ds-change fires once with detail.value\"), the way the React Dialog does after dialog-qa-6."
    repro: node artifacts/qa-scripts/react.mjs (case nested&o=activity, R6); entry in artifacts/qa-scripts/react-entry.jsx.
    fix: "Wrap Tabs like Dialog: ignore events whose `target !== currentTarget` before calling `onDsChange`, and say in the docs that a listener on a plain `ds-tabs` should check `event.target` for nested tablists. Add a nested case to tabs.test.ts and the React tests."
    ac:
      - tabs-int-1
      - tabs-int-8
    proposedAc: "tabs-int-11: given a Tabs inside a panel of another Tabs, when an inner tab is selected, then the outer Tabs' `onDsChange` (React) is not called and the outer selection does not change."
  - id: tabs-qa-8
    type: bug
    severity: minor
    category: ac
    source: AC tabs-int-6; block stateModel.selection ("exactly one selected tab (aria-selected=true, tabindex=0); all others ... tabindex=-1")
    where:
      story: Manual Activation
      mode: light
      device: desktop
      file: packages/core/src/tabs/ds-tabs.ts:362
    observed: "RESOLVED (run 2): when focus leaves the tablist the stop returns to the selected tab. Manual mode: ArrowRight x2, Tab goes to the panel, Shift+Tab lands on the selected tab, Tab from the page lands on it (run2-p1.txt K3; run2-p13.txt R9 also after Enter, and after leaving by a click elsewhere; R10 automatic mode unchanged). While focus is inside the tablist the focused tab holds tabindex 0 (the roving behaviour), so the old probe line asserting the selected tab alone has tabindex 0 at that moment still prints FAIL: a probe artefact, not the behaviour. Run 1 text: With activation=\"manual\", ArrowRight moves the roving tabindex with the focus: after two ArrowRight the state is overview (selected, tabindex -1), members (not selected, tabindex 0). Tab then goes to the panel and Shift+Tab returns to \"members\", and Tab from the page lands on \"members\", the tab that is not selected and whose panel is not shown (p1.mjs K3: Tab from before lands on ds-tab[members] while value is overview). In automatic mode the selected tab is always the stop, as the AC says."
    expected: "AC tabs-int-6: the selected tab is the only tab stop (tabindex 0, the others -1). The APG manual example keeps tabindex on the selected tab and only calls focus() on arrow keys."
    repro: "Storybook > Molecules/Tabs > Manual Activation: Tab in, ArrowRight twice, Tab, Shift+Tab (focus returns to the third tab, not the selected one)."
    fix: In the arrow branch of onKeydown (ds-tabs.ts:361-363) do not rewrite the tabindex; target.focus() is enough, since a tabindex -1 element can take programmatic focus.
    ac:
      - tabs-int-6
  - id: tabs-qa-9
    type: bug
    severity: minor
    category: ac
    source: AC tabs-int-2, tabs-int-7
    where:
      story: Disabled Tab
      mode: light
      device: desktop
      file: packages/core/src/tabs/ds-tabs.ts:341
    observed: "RESOLVED (run 2): from a mouse-focused disabled tab the arrows go to the document neighbours: ArrowRight lands on settings, ArrowLeft on overview (run2-p1.txt K5, K5b); in RTL ArrowRight goes to overview and ArrowLeft to settings; with one enabled tab among three both ends land on it and fire no ds-change; a single tab stays put (run2-p13.txt R7). Run 1 text: A disabled tab can be focused with the mouse (it has tabindex -1). Arrows pressed there go to the wrong neighbour: with tabs overview, activity (disabled), settings, members, a click on \"activity\" then ArrowRight lands on \"overview\" (the first enabled tab) instead of \"settings\"; ArrowLeft from it goes to the last enabled tab (\"members\") instead of \"overview\" (the `at === -1` branch uses index -1 or 0 whatever the position). p1.mjs K5."
    expected: "AC tabs-int-2: arrows move to the previous or next enabled tab from where focus is."
    repro: "Disabled Tab story: click \"Activity\" (disabled), press ArrowRight."
    fix: When the focused tab is disabled, take the next or previous enabled tab by DOM position (compare indexes in `this.tabs`).
    ac:
      - tabs-int-2
      - tabs-int-7
  - id: tabs-qa-10
    type: bug
    severity: minor
    category: a11y
    source: SC 2.1.1 Keyboard; APG tabs (a panel with no focusable content is a tab stop); AC tabs-int-9
    link: https://www.w3.org/WAI/ARIA/apg/patterns/tabs/
    where:
      story: Playground
      mode: light
      device: desktop
      file: packages/core/src/tabs/ds-tabs.ts:16
    observed: "OPEN (run 4): unchanged, probe output identical to run 3 (run4-p2.txt D9 series). Run 3 text: OPEN (run 2): unchanged, not claimed. run2-p2.txt D9, D9b, D9c and run2-react19.txt R9 give the same results. Run 1 text: Whether the shown panel is a tab stop is decided by `panel.querySelector(FOCUSABLE)` (a closed selector list) and only when ds-tabs syncs. (a) Content the selector matches but the user cannot focus: a panel holding only a disabled button, a display:none button, an element in an `inert` subtree, or a `tabindex=\"-1\"` element gets no tab stop and nothing inside is focusable: the second Tab goes from the tab to the next control after the tablist (p2.mjs D9c). (b) Focusable content the list does not name (contenteditable, details/summary, audio or video with controls) leaves tabindex=0 on the panel as well as the inner stop: two stops. (c) Content that arrives or leaves later is not noticed: a button added to a text-only panel leaves tabindex=0 (a redundant stop); the only button removed from a panel does not give it a stop (D9, D9b; in React the same, react.mjs R9). The builder listed the closed list as open."
    expected: AC tabs-int-9 (a shown panel with nothing focusable is a tab stop, one with a control is not); SC 2.1.1.
    repro: node artifacts/qa-scripts/p2.mjs (D9, D9b, D9c).
    fix: "Decide from the focusability itself: a tree walk for elements that match the list and are not disabled, hidden, inert or tabindex -1, re-run on a MutationObserver of the panels' subtrees (childList and the `disabled`, `hidden`, `inert`, `tabindex` attributes) and on slotchange; extend the list (contenteditable, summary, audio/video[controls], [tabindex]:not([tabindex=\"-1\"]))."
    ac:
      - tabs-int-9
  - id: tabs-qa-11
    type: bug
    severity: minor
    category: visual
    source: AC tabs-bld-1 (label colours per state); judgement on selected plus hover
    where:
      story: Line
      mode: light
      device: desktop
      file: packages/core/src/tabs/ds-tab.ts:116
    observed: "RESOLVED (run 2): a selected tab keeps its label colour under hover in all three looks, both modes (run2-p6.txt six PASS lines; picture-free numeric check); an unselected tab still takes the hover colour (run2-p13.txt R11: rgb(87, 91, 97) to rgb(46, 49, 52)). Run 1 text: Hovering the selected tab changes its label colour in Line and Segmented: `:host(:hover:not([disabled]))` has specificity (0,3,0) and beats `:host([selected])` (0,2,0), so the label goes from tabs/tab/foreground/selected to tabs/tab/foreground/hover: light rgb(14, 15, 17) to rgb(46, 49, 52), dark rgb(249, 250, 251) to rgb(240, 242, 243). Pill keeps its selected colour (its rule has the same specificity and comes later). Contrast stays above 4.5:1 everywhere (p6.mjs). Inconsistent between looks; the Figma Selected x hover cell was not readable (figma-desktop refused the connection)."
    expected: A selected tab keeps the selected label token; `tabs/tab/foreground/hover` is for the hovered tab that is not selected (AC tabs-bld-1 names the hovered one as a separate state).
    repro: Line story, hover the selected tab and read getComputedStyle(tab).color. Or node artifacts/qa-scripts/p6.mjs.
    fix: Scope the hover colour with `:not([selected])` like the Pill and Segmented background rules, or move the selected rule after the hover rule with equal specificity. Confirm with Cowork what Figma draws for Selected with hover.
    ac:
      - tabs-bld-1
  - id: tabs-qa-12
    type: bug
    severity: minor
    category: ac
    source: AC tabs-int-9 (only the selected panel is shown; `hidden` on the others); spec behavior[0]
    where:
      story: Playground
      mode: light
      device: desktop
      file: packages/core/src/tabs/ds-tab-panel.ts:24
    observed: "RESOLVED (run 2): the hidden panel stays display:none under a page style of display:flex (run2-p2.txt D10: none). Run 1 text: A page style such as `ds-tab-panel { display: flex }` or `display: grid` (a normal way to lay a panel out) beats the shadow rule `:host([hidden]) { display: none }`, because outer styles win over :host rules: every panel is shown at once (p2.mjs D10: hidden=true, computed display flex). Nothing in the docs says to avoid it."
    expected: Hidden panels are not shown (AC tabs-int-9).
    repro: "Add `ds-tab-panel { display: grid }` to a page with three tabs and open it."
    fix: "`:host([hidden]) { display: none !important; }`, the usual guard for a component that toggles `hidden` itself; or a docs warning next to the layout guidance."
    ac:
      - tabs-int-9
  - id: tabs-qa-13
    type: bug
    severity: minor
    category: ac
    source: "AC tabs-int-10 (tabs that come and go: the selection, roving tabindex and panels are put right again); SC 4.1.2 Name, Role, Value (dangling references)"
    where:
      story: Playground
      mode: light
      device: desktop
      file: packages/core/src/tabs/ds-tabs.ts:198
    observed: "OPEN (run 4): unchanged (run4-p2.txt identical to run 3). Run 3 text: PARTLY RESOLVED (run 2): (a) fixed: a removed tab’s panel loses aria-labelledby, with every tab removed no panel dangles (run2-p2.txt D2, D2b), and it comes back when the tab returns (run2-p13.txt R6). (b) duplicate values, (c) a re-valued selected tab and (d) the controlled React value left stale are unchanged (run2-p2.txt D5d, D5e, D7; run2-react19.txt R5). Run 1 text: Edge cases of authoring, all in Chromium (p2.mjs): (a) removing a tab leaves its panel with `aria-labelledby` pointing at the removed id (a dangling reference; the panel is hidden so no AT reads it; with every tab removed all four panels dangle); only `aria-controls` is cleaned. (b) Two tabs with the same value: the second can never be selected (clicking it does nothing, `changed` is false), and both panels with that value are shown, the second without `aria-labelledby` and with tabindex 0 (D7). (c) Changing the `value` attribute of the selected tab, even together with its panel in the same task, silently moves the selection to the first tab, with no event (D5d, D5e). (d) A selected tab that becomes disabled or is removed moves the selection with no `ds-change`, which is the contract (\"not when value is set from code\") but means a controlled React `value` is left stale (react.mjs R5). No development warning for duplicates, a tab with no value or a panel with no tab."
    expected: "AC tabs-int-10: the selection and the panels are \"put right again\" after a tab is removed or re-valued; no `aria-labelledby` to a missing id (SC 4.1.2)."
    repro: node artifacts/qa-scripts/p2.mjs (D2, D5d, D5e, D7).
    fix: In sync(), clear `aria-labelledby` (and `tabindex`) on panels that no tab claims; show only the first panel of a duplicate value or warn in development; make a re-valued selected tab keep the selection (follow the tab, not the old string).
    ac:
      - tabs-int-10
  - id: tabs-qa-14
    type: bug
    severity: minor
    category: rule
    source: AGENTS.md R17 (SHOULD 44), 05 F28, DoD C26, 08 K8; SC 2.5.8 Target Size (Minimum) is met
    link: https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
    where:
      story: Overview
      mode: light
      device: mobile
      file: packages/core/src/tabs/ds-tab.ts:34
    observed: "RESOLVED (run 6, commit a5e74ed; in effect since tabs-qa-29 was fixed in e6b11cf): a pointer and a finger hit 44 px over every tab below 1280 px, Line, Pill and Segmented, md and sm, LTR and RTL, at 834 and 390 px (run6-p24.txt B1 36 PASS, B2 12 PASS real clicks, D6 3 PASS real taps; battery 63/63); from 1280 px up the hit height equals the tab height. The proposed AC tabs-rsp-3 was not added (tabs-rsp-2 carries the extender). Earlier status follows. NOT RESOLVED (run 4, commit 2a31613): the extender was added (a ::before 44 px tall below 1280 px, none from 1280 px, run4-tabs-battery.txt passes) but the scrolling row clips it, so a pointer still hits the tab over its old height (40 and 32 px); see tabs-qa-29, and tabs-qa-30 for the side effect. Run 3 text: OPEN (run 2): unchanged (run2-p9.txt heights identical on desktop, tablet, mobile). Run 1 text: Tab heights at device=mobile and tablet are the desktop ones: Line and Pill 40 (md) and 32 (sm), Segmented 32 (md) and 24 (sm) (p9.mjs). There is no touch extender: Button and Switch add a transparent extender up to size/touch/target on tablet and mobile (F28); Tabs has none. All tabs meet the 24 px minimum (SC 2.5.8, Segmented sm exactly 24)."
    expected: "DoD C26: touch target at least 44 on tablet and mobile stories; R17 SHOULD 44 (MUST 24)."
    repro: Storybook > Molecules/Tabs > Overview with the Device global on mobile; measure a tab.
    fix: Extend the hit area up to size/touch/target (in the block direction, over the list's padding or the neighbours' gap without overlapping a neighbour's target), as ds-button.ts:218 does; or record a designer ruling that Tabs are exempt.
    ac: []
    proposedAc: "tabs-rsp-3: given a tablist on a tablet or mobile device, when a tab is measured, then its hit area is at least size/touch/target tall."
  - id: tabs-qa-15
    type: improvement
    category: ac
    source: judgement (AC tabs-bld-1 against what is reachable)
    where:
      story: Disabled Tab
      file: packages/core/src/tabs/ds-tab.ts:145
    observed: "RULED (run 4, 2026-11-10): Selected x Disabled is unreachable by design and the six Figma variants were removed (Tab set 42); a value naming a disabled tab falls back to the first enabled tab and a selected tab that becomes disabled moves the selection silently (run4-p20.txt B10, B10b). The dead styles are still in the code and the AC (ds-tab.ts:162, ds-tabs.ts:120 and :312, AC tabs-bld-1 names the disabled fill and the disabled indicator), so the cleanup is still open. Run 3 text: OPEN (run 2): unchanged, a designer ruling. Run 1 text: The selected-and-disabled styles can never be seen: `pick()` only returns enabled tabs, so a tab that becomes disabled stops being selected at once (p2.mjs D1) and a `value` naming a disabled tab falls back to the first enabled one. `tabs/pill/background/disabled`, `tabs/indicator/disabled`, the Segmented muted border and the `.disabled` indicator class are dead code, yet AC tabs-bld-1 describes them (\"`disabled` fill when disabled\")."
    expected: Either the states are reachable (the Figma Selected x Disabled cells) or the AC and the CSS drop them.
    fix: "Designer ruling: keep the disabled tab selectable by `value` (so a pre-selected disabled tab renders), or remove the unreachable tokens from AC tabs-bld-1 and the CSS."
  - id: tabs-qa-16
    type: improvement
    category: a11y
    source: SC 4.1.2 Name, Role, Value; SC 2.5.3 Label in Name; APG tabs (the tablist is labelled)
    where:
      story: With Icons
      file: packages/core/src/tabs/ds-tab.ts:250
    observed: "OPEN (run 4): unchanged (run4-p9.txt, run4-p12.txt identical to run 3). Run 3 text: OPEN (run 2): unchanged (run2-p9.txt, run2-p12.txt). Run 1 text: Naming gaps (p9.mjs, p12.mjs): (a) an icon-only tab (a ds-icon in the icon slot and no text) is in the AX tree as `tab [focusable]` with no name; the icon wrapper is aria-hidden; axe does not flag it; nothing warns. (b) `label` is the only way to name the tablist: `aria-label` and `aria-labelledby` on the host leave `tablist` unnamed (N2, N3 in p12), although the spec says the label is for \"when no visible heading names it\", which implies a heading can. A tablist with no `label` has no name and no warning."
    expected: Every tab has a name; a tablist can be named by a visible heading or by `label`.
    fix: Development warning for a tab with no text and no aria-label, and for a tablist with neither `label` nor an association; document that icon-only tabs need `aria-label` on the ds-tab; either forward `aria-label` from the host to the inner list or state that a heading must be repeated in `label`.
  - id: tabs-qa-17
    type: improvement
    category: rule
    source: AGENTS.md R6 (React wrapper); judgement; precedent React Dialog exception (R6)
    where:
      story: Playground
      file: packages/react/src/Tabs/Tabs.tsx:11
    observed: "RESOLVED (run 4, ruling of 2026-11-10): the React Tabs is controlled; a handler that ignores the change leaves the element on the old tab (run4-react19.txt R3, R13), keys and clicks go through onDsChange once, also in StrictMode and in the production bundle (R4, R4b, R12, R18), a handler that sets state later switches the tab then (R14), the dev warning fires without a handler and not in production (R10, R10b). A handler with no value prop is inert without a warning: tabs-qa-34. Run 3 text: OPEN (run 2): unchanged, asked of Cowork; run2-react19.txt R3 still diverges (element settings, React state activity). Run 1 text: The React Tabs is controlled only by convention (real React 19, react.mjs): a handler that does not call setState (to refuse a switch, for example with unsaved changes) leaves React state \"activity\" while the element shows \"settings\" and then \"members\"; ds-change is not cancelable, so refusing is impossible. When React removes the selected tab (conditional rendering) the element falls back to the first tab and the app's `value` is stale (R5). StrictMode and production builds are fine: one `onDsChange` per click and per key (R4, R4b), conditional tabs and panels render, props pass through (R8), uncontrolled use works (R7)."
    expected: R6 says the wrapper is thin; the React Dialog was given a controlled exception for the same disagreement.
    fix: "Designer or Cowork ruling: leave it (Tabs selection is cheap and reversible), or make `ds-change` cancelable and give the React Tabs the Dialog's controlled behaviour."
  - id: tabs-qa-18
    type: improvement
    category: rule
    source: "AGENTS.md R8 against spec a11y.keyboard and AC tabs-int-7 (AGENTS.md section 9: two documents disagree, report both)"
    where:
      story: Disabled Tab
      file: packages/core/src/tabs/ds-tabs.ts:177
    observed: "RESOLVED (run 4, ruling: R8 wins): arrows land on a disabled tab (aria-disabled, tabindex 0 while it has focus, AX node tab [focusable] [disabled]) and never select it; Home and End go to the first and last enabled tab; Enter and Space do nothing on it, also in manual mode; the ring shows in both modes (run4-p20.txt B1 to B16, keyboard-key-paths.txt, qa4-disabled-focus-*.png). Stale wording about skipping remains in comments and docs: tabs-qa-32. Run 3 text: OPEN (run 2): unchanged, a designer ruling. Run 1 text: R8: \"Disabled state MUST use aria-disabled and keep keyboard focusability.\" The spec (a11y.keyboard \"previous / next enabled tab\") and AC tabs-int-7 (\"never ... focused by the keyboard\") skip a disabled tab: it is not reachable with the keyboard (tabindex -1, skipped by arrows, Home and End), only with the mouse. It does carry aria-disabled (the AX tree shows `tab ... [disabled]`). APG allows either."
    expected: A ruling on which wins. Not decided here.
    fix: "Designer: confirm the skip as a Tabs exception to R8 (and say so in the spec flags), or let arrows land on disabled tabs."
  - id: tabs-qa-19
    type: improvement
    category: drift
    source: 04 W16; 06 S3 (the spec is a parse of the 08 Spec block)
    where:
      figmaNode: "387:7586"
      file: packages/core/src/tabs/tabs.spec.json
    observed: "OPEN (run 4): unchanged for the parts listed (precedence, selection, children and the label and icon parts are still not in the spec); the spec did gain the new behaviour lines and matches the block copy for them. Figma was not read. Run 3 text: OPEN (run 2): unchanged; Figma was not read in this run either (the figma-desktop server refused the connection) and the spec and figma-properties.json were not touched by the fix. Run 1 text: The spec is not a clean parse of /Users/alfremiranda/Projects/kindling-wip/blocks/tabs.yaml. The block's stateModel.selection (\"exactly one selected tab (aria-selected=true, tabindex=0); all others aria-selected=false, tabindex=-1\") and stateModel.precedence ([{when: disabled, renders: \"label disabled; no hover; cannot be selected\"}]) are gone: the spec has precedence [] (the component-spec schema has no place for `selection`), yet AC tabs-int-6 cites `stateModel.selection` and AC tabs-int-7 cites `stateModel.precedence` as their source. The block's `children` (ds-tab: value, disabled, slots default and icon; ds-tab-panel: value) has no counterpart in the spec, so ds-tab's props and slots are specified nowhere; ds-tab exposes csspart `label` and `icon` that no spec part names; the spec adds the `full-width` prop (recorded in tabs-log-1). `figma.readAt` 2026-11-09T21:59:21Z against `recordedAt` 2026-11-09 in figma-properties.json: a date with no time, so drift is neither shown nor ruled out; Figma was not read (figma-desktop refused the connection)."
    expected: The spec holds what the block holds; AC sources point at fields that exist.
    fix: "Re-run read-figma-component after the block is fixed (tabs-qa-20): keep precedence, add a place for selection (a schema change, or a note under flags), spec the child elements, list the label and icon parts, re-record the properties with a time."
    drift:
      kind: spec
      figma: "block: stateModel.selection, stateModel.precedence[disabled], children[ds-tab, ds-tab-panel]"
      code: "spec: precedence [], no children, no selection; ds-tab csspart label and icon unlisted"
      proposed: carry all four into the spec (or the schema) and cite existing fields in tabs-int-6 and tabs-int-7
      breaking: false
  - id: tabs-qa-20
    type: improvement
    category: drift
    source: 06 S3 (the 08 Spec block must parse and pass its validation list); 04 W16
    where:
      figmaNode: "391:7848"
      file: /Users/alfremiranda/Projects/kindling-wip/blocks/tabs.yaml:16
    observed: "RESOLVED IN THE BLOCK COPY (run 4): kindling-wip/blocks/tabs.yaml now parses with a strict YAML parser (uniqueKeys on; top-level keys name, tag, elements, specVersion, status, figmaNode, figmaNodes, props, children, parts, ...). Figma was not read, so the block inside Figma is unconfirmed. Run 3 text: OPEN (run 2): a Figma-side fix, unchanged. Run 1 text: The Figma block copy is invalid YAML: the key `children` appears twice at the top level (line 3 `children: [<prefix>-tab, <prefix>-tab-panel]`, a tag list, and line 16 `children:` with the child definitions). A strict parse fails: \"Map keys must be unique at line 16, column 1\". The generator read it with duplicate keys allowed and the last one winning, so the tag list is lost; the build log records this (tabs-log-1)."
    expected: A block that parses with a strict YAML parser (06 S3).
    fix: In the figma-specsheet block rename the first key (`elements:` or `tags:`) or fold the tag list into `children[].tag`, and have the specsheet validation list reject duplicate keys. This is a Figma-side fix; QA cannot make it.
    drift:
      kind: spec
      figma: block has `children` twice (lines 3 and 16)
      code: generator accepts duplicate keys, last wins
      proposed: rename the tag-list key in the block; reject duplicates in the specsheet validator
      breaking: false
  - id: tabs-qa-21
    type: improvement
    category: ux
    source: judgement; 08 K11 (an AC with a test); 03 N10 to N13 (stories)
    where:
      story: Overflow
      file: apps/storybook/scripts/verify-tabs-browser.mjs
    observed: "PARTLY ADDRESSED (run 4): the battery gained a disabled-tab arrow path and a 44 px extender check, and the Overflow story now shows 8 Segmented options (59/59); still missing, and the reason tabs-qa-29 to -31 got through: a hit-test of the extender, a vertical-overflow check, a full-bleed Segmented case, a nested-tabs case; see tabs-qa-33. Run 3 text: PARTLY ADDRESSED (run 3 update): the battery now also checks the ring of a focused selected Pill against the page behind it (edge 6.57:1) and the gap against the fill (4.67:1), which is the check whose absence let tabs-qa-22 through; still missing: a forced-colours assertion per look that the ring differs from the page (tabs-qa-26), a nested-tabs case, a Segmented 5-option case at 320 px, and distinct names for the Overview tablists. Run 2 text: PARTLY ADDRESSED (run 2): the battery now has an RTL indicator case, the ring on a filled Pill against its fill, a middle tab of a scrolling list clicked into view, and waits for the label transition (58/58); it still has no nested-tabs case, no forced-colours assertion per look, no check of the ring against the page behind it (which is how tabs-qa-22 passed), no Segmented 5-option case at 320 px, and every Overview tablist is still named Project. Run 1 text: Coverage gaps that let the bugs above through: the Overflow story shows Segmented with 3 sm options, which fit, so the spec's \"2 to 5\" case is never drawn at 320 px (tabs-qa-6); every tablist in the Overview and Playground has `label=\"Project\"` (six tablists with the same name on one page); the battery has no RTL indicator case, no contrast of the focus ring on a filled tab, no nested tabs, no case that selects a middle tab of a scrolling list, and its forced-colours check passed on mid-transition colours (selectedBg alpha 0.792); AC tabs-a11y-4 has no test carrying its id in tabs.test.ts (the battery covers it by name)."
    expected: A story and a check for each AC the component can fail.
    fix: Add the cases listed; label each Overview tablist by its look.
  - id: tabs-qa-22
    type: bug
    severity: major
    category: a11y
    source: SC 2.4.7 Focus Visible; SC 1.4.11 Non-text Contrast (the focus indicator against its adjacent colours); AC tabs-a11y-3 (a ring on keyboard focus in every look); 05 F13a (ring with a background gap, the ring in color/action/primary/focus)
    link: https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html
    where:
      story: Pill
      mode: light and dark
      device: desktop
      file: packages/core/src/tabs/ds-tab.ts:161
    observed: "RESOLVED (run 3, commit 256d422): the selected Pill draws rgb(17, 90, 169) 3 px inset then rgb(249, 250, 251) 5 px inset (dark: rgb(179, 212, 255) then rgb(30, 31, 34)). Against the page the edge ring is 6.57:1 light and 10.81:1 dark, the same as the Line and Segmented rings; pixel rows show page | ring | gap | fill, and qa3-pill-double-ring-light-md.png and -dark-md.png read as a clear double ring. Outline is none; the ring appears for keyboard focus and for element.focus() when the last input was a key or none, not for a mouse click (matches :focus-visible); it survives hover; no tab or label moves on focus (run3-p18.txt: layout identical before and after, 4 PASS); a tab with an icon keeps the icon 12 px from the edge. An unselected Pill tab with focus keeps the normal 3 px outline, 6.57:1 and 10.81:1 against the page. The unfocused Pill is byte-identical to run 2 (md5 of qa-pill-selected-nofocus-light.png and -dark.png). Run 2 text: Pill, keyboard focus on the selected tab, the fix of tabs-qa-1: the ring is now `--ds-tabs-pill-foreground-selected`, which is the page colour in the default surfaces, so the 3 px ring is a gap: ring rgb(249, 250, 251) on a page of rgb(249, 250, 251) in light (1.00:1) and rgb(30, 31, 34) on rgb(30, 31, 34) in dark (1.00:1). Pixel rows of the focused and the unfocused selected Pill (run2-p14.txt, qa-pill-selected-focus-light.png against -nofocus-light.png, 3x): the band between the page and the fill is exactly the page colour, with a single antialiased pixel (244, 247, 250 in light, 31, 34, 38 in dark, about 1.05:1 and 1.02:1) where the outline's rounded edge meets the page; the only change a keyboard user sees is that the fill shrinks by 3 px on every side. Line and Segmented draw a 3 px primary/focus ring that is 6.57:1 (light) and 10.81:1 (dark) against the page (qa-focus-light-line-md.png), so the Pill is the one look whose focus cue is not a ring. The battery added for tabs-qa-1 measures the ring against the fill (4.67:1, passes) and not against the page behind it."
    expected: A focus indicator that is clearly visible in every look (SC 2.4.7), 3:1 or more against the colours next to it (SC 1.4.11), the F13a ring (colour/action/primary/focus) with a background gap, as Line and Segmented have. By the letter of Q7 a ring that is invisible against the page could be a blocker; rated major like tabs-qa-1 (the pill does change size and has a hairline, and the label stays readable). Designer to re-rate.
    repro: node artifacts/qa-scripts/p14.mjs (pixel rows), or Storybook > Molecules/Tabs > Pill, Tab into the tablist and compare with the unfocused tab; qa-pill-selected-focus-light.png and -dark.png.
    fix: "Draw the ring so that both sides of it contrast: an outer ring in color/action/primary/focus at the edge of the tab with a surface-coloured gap between it and the fill (for example inset box-shadows: the focus colour ring on the outside, the surface colour band inside it, then the fill), or an outset ring (outline-offset 2px) with enough padding in the list that overflow does not clip it. Check 3:1 against the page and against the fill in both modes, and add the ring-against-page contrast of a focused selected Pill to the battery."
    ac:
      - tabs-a11y-3
      - tabs-a11y-4
  - id: tabs-qa-23
    type: bug
    severity: minor
    category: a11y
    source: SC 2.4.7 Focus Visible; AC tabs-a11y-5 (forced colours keep system-colour marks); the fix of tabs-qa-2
    link: https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html
    where:
      story: Pill
      mode: light
      device: desktop
      file: packages/core/src/tabs/ds-tab.ts:161
    observed: "RESOLVED (run 3, commit 256d422): in forced colours the Pill now computes outline 3px solid HighlightText (rgb(255, 255, 255) light, rgb(0, 0, 0) dark), outline-offset -3px and box-shadow none, identical to Line and Segmented, at md and sm (run3-p17.txt FC lines). Whether that ring can be seen against the page is the separate tabs-qa-26. Not run on Windows. Run 2 text: Forced colours (Chromium emulation), Pill, Tab to the selected tab: computed outline \"3px solid rgb(249, 250, 251)\", not HighlightText; Line and Segmented read \"3px solid rgb(255, 255, 255)\" (run2-p7.txt FC lines, qa-forced-colors-pill.png). The new `:host([selected]:focus-visible)` rule in the forced-colors block has specificity (0,3,0); the Pill rule `:host([variant='pill'][selected]:focus-visible)` (0,4,0) is outside the media query and wins. The selected tab sets `forced-color-adjust: none`, so the browser does not replace that literal colour (a plain element in the same emulation has its outline forced to rgb(0, 0, 0), run2-p15.txt). In the emulation Highlight is dark, so the ring shows; on Windows the pair depends on the theme (a near-white ring on a light Highlight, such as the cyan of High Contrast Black, would be close to invisible). Not run on Windows."
    expected: In forced colours the ring on the selected tab is HighlightText on the Highlight fill in every look (AC tabs-a11y-5), a system-colour pair that the theme guarantees.
    repro: "node artifacts/qa-scripts/p7.mjs (the FC lines), or Chromium DevTools > Rendering > Emulate forced-colors: active, Pill, Tab to the selected tab."
    fix: Inside the forced-colors block use a selector at least as specific as the Pill one (`:host([variant='pill'][selected]:focus-visible)`, or `:host([selected]:focus-visible)` repeated) so HighlightText wins; add a per-look assertion that the ring is not the fill and is a system colour. Re-rate after a check on Windows.
    ac:
      - tabs-a11y-3
      - tabs-a11y-5
  - id: tabs-qa-24
    type: improvement
    category: visual
    source: judgement (AC tabs-trn-1, the indicator stays under the selected tab); side effect of anchoring the indicator on the physical left (tabs-qa-3)
    where:
      story: Playground
      file: packages/core/src/tabs/ds-tabs.ts:108
    observed: "OPEN (run 4): unchanged (run4-p13.txt R3 still prints FAIL). Run 3 text: When the direction of the page flips at runtime (LTR to RTL by setting dir on the document, a language switch) the indicator is not re-placed: the tabs reverse in the list, their sizes do not change, so neither observer fires, and the indicator stays 140.3 px away from the selected tab (settings selected, run2-p13.txt R3) until the next selection, which puts it right again. Loading in RTL and any size change are fine."
    expected: The indicator stays under the selected tab (AC tabs-trn-1) when the direction changes; a language switch is an ordinary event in an RTL-capable product.
    fix: Re-run placeIndicator when `dir` changes (a MutationObserver on the `dir` attribute of the ancestors), or position the indicator with logical offsets that do not depend on the direction at measure time.
  - id: tabs-qa-25
    type: improvement
    category: drift
    source: 06 S3 (the spec is a parse of the 08 Spec block); 04 W16; the fix of tabs-qa-5
    where:
      figmaNode: "387:7586"
      file: packages/core/src/tabs/tabs.spec.json:521
    observed: "RESOLVED (run 4): spec behavior[0], AC tabs-rsp-1, tabs.mdx and the block copy now say no scroll-snap, and the code has none. Run 3 text: The spec and the block still say \"Line / Pill overflow: horizontal scroll with scroll-snap; the selected tab scrolls into view\" (tabs.spec.json:521, blocks/tabs.yaml:50). The fix removed scroll-snap on purpose (tabs-log-3, asked of Cowork): a wheel or a swipe now rests on any pixel (run2-p5.txt S2: scrollLeft 60 after a 60 px wheel, 305 after a touch swipe; with the snap it was 92 and 253). The code and the spec disagree until the block or the code changes. No AC names the snap."
    expected: The spec holds what the component does, or the component does what the block says.
    fix: "Designer or Cowork: drop \"with scroll-snap\" from the block (then re-run read-figma-component), or restore a snap that does not pull programmatic scrolls back (for example snap only while a finger is down, or `scroll-padding-inline` with `proximity` and a reveal that waits for scrollend)."
    drift:
      kind: behaviour
      figma: "block behavior[]: Line / Pill overflow: horizontal scroll with scroll-snap"
      code: no scroll-snap on the list or the tabs; the reveal scrolls to the exact edge
      proposed: remove the words from the block or restore a snap that keeps the selected tab fully in view
      breaking: false
  - id: tabs-qa-26
    type: bug
    severity: minor
    category: a11y
    source: SC 2.4.7 Focus Visible; SC 1.4.11 Non-text Contrast (the focus indicator against the colours next to it); AC tabs-a11y-3 and tabs-a11y-5; same class as tabs-qa-22
    link: https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html
    where:
      story: Playground
      mode: light and dark (forced colours emulation)
      device: desktop
      file: packages/core/src/tabs/ds-tab.ts:201
    observed: "RESOLVED (run 4, commit f0fec4f, accepted by Cowork 2026-11-10): in forced colours the ring on the selected tab is CanvasText, outline 3px solid rgb(0, 0, 0) in the light emulation and rgb(255, 255, 255) in the dark. Against the Canvas it is 21:1 for Line and Pill; against the Highlight fill 1.86:1 light and 2.41:1 dark (run4-p18.txt FCPIX). Segmented keeps its 1 px CanvasText selected border, so the ring reads as a thicker frame (1.00:1 against what is outside it, 1.86 and 2.41 against the fill; qa3-forced-colors-light-segmented.png): visible, not a separate ring. The FC lines of run4-p7.txt, p17 and p18 print FAIL because they still expect HighlightText. Windows not run. Run 3 text: Forced colours (Chromium emulation, both colour schemes), Tab to the selected tab, Line and Pill: the ring is HighlightText, which is the Canvas colour in both emulated palettes, so it is the page colour. Pixel rows at 4x (run3-p18.txt FCPIX): light Line and Pill, outside the tab rgb(255, 255, 255), ring band rgb(255, 255, 255), fill rgb(55, 51, 109): ring against the page 1.00:1, ring against the fill 11.31:1; dark: outside rgb(0, 0, 0), ring rgb(0, 0, 0), fill rgb(0, 184, 204): 1.00:1 and 8.73:1. What a keyboard user sees is the Highlight fill shrinking by 3 px on every side, not a ring (qa3-forced-colors-light-pill.png, -dark-pill.png, -light-line.png; compare run2/qa-forced-colors-pill.png, which looked the same). Segmented is not affected: its selected segment keeps a border, so the ring meets rgb(0, 0, 0) (light) or rgb(255, 255, 255) (dark), 21:1. This is the tabs-qa-22 symptom in forced colours, where box-shadow is dropped so the double ring cannot be drawn. Run 2 passed tabs-qa-2 for Line and Segmented without measuring the ring against the page; that was a gap in run 2. In the Windows High Contrast Black and White themes HighlightText is also the Canvas colour (from memory, not run on Windows)."
    expected: "A focus indicator that differs from the colours around it in forced colours too (SC 2.4.7, 1.4.11), as the ring does in the default modes. Rated minor against tabs-qa-22 (major): forced colours only, the fill change is perceptible (11.31:1 and 8.73:1 between the focused and unfocused pixels), the palette is the user's, and only Chromium emulation was run; re-rate after a Windows check."
    repro: "node artifacts/qa-scripts/p18.mjs (the FCPIX lines), or Chromium DevTools > Rendering > Emulate forced-colors: active, Tab to the selected tab in Line, Pill or Segmented."
    fix: "In the forced-colors block draw a second layer that meets the page: for example an outline in CanvasText or Highlight on the outside edge (outline-offset 0 or a small positive offset, with padding in the scrolling list so it is not clipped) in addition to the HighlightText ring inside, or give the focused selected tab a CanvasText border. Add a forced-colours assertion per look that a ring colour exists that differs from both the fill and the page."
    ac:
      - tabs-a11y-3
      - tabs-a11y-5
  - id: tabs-qa-27
    type: improvement
    category: ac
    source: 06 S3 (the spec and ACs describe what the component does); AC tabs-a11y-3; spec a11y.focus.ring
    where:
      story: Pill
      file: packages/core/src/tabs/tabs.ac.md:29
    observed: "PARTLY ADDRESSED (run 4): spec behavior now has a line for the double ring; AC tabs-a11y-3 still describes only an inside outline and no AC carries the gap. Run 3 text: AC tabs-a11y-3 says a 3 px ring in color/action/primary/focus is drawn inside the tab with a negative offset. The selected Pill now has no outline: it draws two inset box-shadows (3 px focus colour, then a 2 px gap in pill/foreground/selected using size/border/strong). The behaviour is covered by tabs.test.ts:443 and the battery, but the AC and the spec do not say that the gap exists or which token colours it, and the 2 px gap reads size/border/strong, which the spec lists only as the alias of the Line indicator thickness (tabs.spec.json:240), not as a focus gap."
    expected: The AC and spec name the double ring on the filled Pill (a testable then clause), so the test carries an AC id.
    fix: "Add a clause or an AC (for example tabs-a11y-6: on a selected Pill the focus ring is the focus colour at the edge and a gap in the label colour inside it, each at 3:1 or more against what it touches) and list the gap in the spec; confirm with Cowork that Figma draws the same."
    proposedAc: "tabs-a11y-6: given a selected Pill tab with keyboard focus, when it is drawn, then a 3 px ring in color/action/primary/focus is at its edge and a gap in pill/foreground/selected inside it, the ring at 3:1 or more against the page and the gap at 3:1 or more against the fill."
  - id: tabs-qa-28
    type: improvement
    category: rule
    source: AGENTS.md R23 (a mini-log entry for every change)
    where:
      file: packages/core/src/tabs/CHANGELOG.md
    observed: Commit 256d422 changes ds-tab.ts, tabs.test.ts and the battery for the Pill ring, but CHANGELOG.md at that commit holds only tabs-log-4 (the QA run 2 entry) and no builder entry for the fix; the commit message names it. QA adds its own run 3 entry as tabs-log-5 and does not write the builder entry.
    expected: One mini-log entry for the fix, with answers pointing at tabs-qa-22, -23 and -1.
    fix: Add the builder entry (type fix, requestedBy qa, answers to tabs-log-4) and a Changeset line if the fix is user-visible.
  - id: tabs-qa-29
    type: bug
    severity: major
    category: responsive
    source: Cowork ruling 2026-11-10 (item 6, a 44 px touch extender on tablet and mobile, like Button); AC tabs-rsp-2; DoD C26; AGENTS.md R17 and 05 F28; SC 2.5.8 Target Size (Minimum) is met
    link: https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
    where:
      story: Overview
      mode: light
      device: tablet
      file: packages/core/src/tabs/ds-tab.ts:78
    observed: "CONFIRMED AGAIN (run 6, commit a5e74ed, which changes `.list` only): 36 fixtures of B1 (hit 44 px at 0.5 px steps), 12 real-click scans B2 and 3 real taps D6 all PASS (run6-p24.txt), battery 63/63. RESOLVED (run 5, commit e6b11cf). Below 1280 px a pointer now hits 44 px over every tab, measured with elementFromPoint scans at 0.5 px steps (artifacts/run5/run5-p24.txt B1: 36 PASS, Line, Pill and Segmented x md, sm x LTR, RTL at 834 and 390 px; first, middle and last tab; hit width equals the tab; 1440 px: the hit height equals the tab height), and with real mouse clicks at the edges of the extender in a scrolling row of 8 tabs scrolled to the start, the middle and the end (B2: 12 PASS; 0.5 px inside the extender selects, 2 px beyond does not) and with real touch taps 3 px below a tab (D6: 3 PASS). The battery hit-tests above and below every tab and passes (62/62). Segmented is 44 tall now (its transparent border is taken back). History: The extender exists but cannot be hit. `:host::before` is 44 px tall below 1280 px (run4-p20.txt D1: content empty string at 1279, none at 1280) and it sticks out of the tab (inset-block -2 px at md, -6 px at sm), but the tab sits inside `.list`, whose `overflow-x: auto` makes overflow-y auto too, so everything outside the row's box is clipped and not hit-testable. Measured with elementFromPoint walking out from the centre of a tab at 834 px wide (run4-p20.txt D2): Line md 40 px (tab 40, ::before 44), Line sm 32 (tab 32, ::before 44), Pill md 40, Pill sm 32, Segmented md 40 (tab 32, track 40), Segmented sm 32 (tab 24, track 32); desktop 40. A real touch context (D4, Line md, 834 px): a tap 1.5 px above the tab does not select it (value stays overview) while a tap 1.5 px below does, which is Chromium's own touch adjustment and not the extender, so it is not the measure. The tab hit height is what it was before the ruling (run 3 tabs-qa-14: 40 and 32). The browser battery passes because it reads getComputedStyle(::before).height (44) and not where a pointer lands; the unit test reads the CSS text."
    expected: Ruling 6 and AC tabs-rsp-2 (each tab has an extender up to size/touch/target, 44 tall, like Button, below 1280 px); DoD C26 (touch target at least 44 on tablet and mobile); a pointer or finger within 44 px of height of the tab centre should hit the tab.
    repro: "node artifacts/qa-scripts/p20.mjs (D2 lines), or Storybook > Molecules/Tabs > Overview with the Device global on tablet: document.elementFromPoint above and below a tab's box."
    fix: "Move the extra hit area out of the clip: give the row block padding equal to the extender overshoot ((44 - tab height) / 2, and the Segmented track's padding counts toward it) and give the host the same negative block margin so the layout does not change (tried: padding alone grows the host, 40 to 64 px), or make the extender a pseudo-element of the list that is not clipped by its own overflow. Add a hit-test to the battery (elementFromPoint at plus and minus 21 px from the tab centre at 834 px) and keep AC tabs-rsp-2 as the source. The same fix removes tabs-qa-30."
    ac:
      - tabs-rsp-2
  - id: tabs-qa-30
    type: bug
    severity: major
    category: visual
    source: AC tabs-bld-1 and tabs-trn-1 (the Line indicator on the baseline under the selected tab); side effect of the 44 px extender (ruling 6); tabs-qa-29
    where:
      story: Overview
      mode: light
      device: tablet
      file: packages/core/src/tabs/ds-tab.ts:78
    observed: "RESOLVED (run 6, commit a5e74ed): the other half is fixed, the underline is on its baseline at rest below 1280 px (see tabs-qa-37); the vertical half still holds: no row has vertical overflow (run6-p24.txt A1 72 PASS, run6-p23.txt), a vertical wheel scrolls the page and not the row, a horizontal wheel scrolls the row, a real touch swipe behaves the same (D1 to D5, 18 PASS), and a wheel leaves the tabs and the underline where they were (D3 6 PASS). HALF RESOLVED (run 5, commit e6b11cf). The vertical scroll is gone: no row has vertical overflow (scrollHeight minus clientHeight 0 in the real Overview at 1440, 834 and 390 px, run5-p23.txt V1; and in the 72 fixtures of p24 A1, vOverflow 0), a vertical mouse wheel over every row scrolls the page and leaves the row at scrollTop 0 (D1), and a real touch swipe (CDP, mobile 390) scrolls the page and not the row while a horizontal swipe scrolls the row and not the page (D1, D2, D4, D5: 18 PASS for Line, Pill and Segmented, md and sm). The other half is not: the Line underline is still detached from its baseline, now at rest and not only after a wheel; that is tabs-qa-37 (major), which carries on from here. History: Below 1280 px every row can be scrolled vertically because the clipped extender is scrollable overflow of `.list` (overflow-y is auto): scrollHeight minus clientHeight is 2 px for Line and Pill md, 6 px for Line and Pill sm, 1 px for Segmented md and 5 px for Segmented sm (run4-p23.txt V1, the real Overview story at 834 and 390 px; 0 at 1440). A vertical wheel over the first row in the Overview moves the row 2 px (V2: scrollTop 2). In a Line tablist the indicator scrolls with the content but the baseline is a box-shadow on the row, so after the wheel the underline sits 2 px above the baseline (run4-p20.txt A11: indicator bottom 100, row bottom 102; qa4-line-after-wheel.png) and the tabs are shifted up; Line sm moves 6 px. The same happens to a vertical touch swipe or trackpad scroll that starts on the tabs: the row takes the first 2 to 6 px before the page scrolls, and it stays shifted. The row is meant to scroll sideways only."
    expected: "The row scrolls sideways only; no vertical scrollable overflow and no detached indicator (AC tabs-rsp-1: scrolls sideways inside its own row; AC tabs-trn-1: the indicator is under the selected tab)."
    repro: node artifacts/qa-scripts/p20.mjs (A4 and A11 lines) and p23.mjs; or at 834 px wide put the pointer over a Line tablist and scroll the mouse wheel one notch.
    fix: "Same cause as tabs-qa-29: do not let the extender extend the scrollable area. Padding on the row with an equal negative margin on the host makes the overshoot part of the row; as a stop-gap `overflow-y: hidden` on `.list` removes the scroll but not the clipping."
    ac:
      - tabs-rsp-1
      - tabs-trn-1
    proposedAc: "tabs-rsp-3: given a tablist below 1280 px wide, when a vertical wheel or swipe starts over its tabs, then the row's scrollTop stays 0 and the Line indicator stays on its baseline."
  - id: tabs-qa-31
    type: bug
    severity: major
    category: responsive
    source: Cowork ruling 2026-11-10 (item 1, the page never scrolls sideways); SC 1.4.10 Reflow; AC tabs-rsp-1
    link: https://www.w3.org/WAI/WCAG22/Understanding/reflow.html
    where:
      story: Segmented
      mode: light
      device: mobile
      file: packages/core/src/tabs/ds-tabs.ts:88
    observed: "CONFIRMED AGAIN (run 6, commit a5e74ed): the true full-bleed Segmented at 320 px stays inside the viewport and its host in 48 combinations (3, 5 and 8 options, md and sm, hugging and full-width, LTR and RTL, light and dark; run6-p24.txt E1) and at root font 200 % (E3 4 PASS); qa5-segmented-fullbleed-320*.png in run6/ looked at. RESOLVED (run 5, commit e6b11cf). The track is border-box. A true full-bleed Segmented (the Storybook body padding removed, host = the 320 px viewport, scrollWidth 320) is inside the viewport and its host with 3, 5 and 8 options, md and sm, hugging and full-width, LTR and RTL, light and dark: 48 PASS (run5-p24.txt E1: listR at most 320, listW at most hostW, pageX 0, no vertical overflow); with the root font at 200 % (E3: 4 PASS); Line and Pill 8 options too (E2). Pictures: artifacts/run5/qa5-segmented-fullbleed-320.png, qa5-segmented-fullbleed-320-8-fullwidth.png, qa5-segmented-fullbleed-320-rootfont200.png (the track runs edge to edge, the selected segment is bordered, the rest scrolls inside the track). Note: run 4 reported \"page 328 px wide\" and run4-p21 measured a fixture that still carried the Storybook body padding (32 px), so its S1 line never tested a full-bleed host; run5-p24 does (the body class is dropped). History: The Segmented track is 8 px wider than its host. `.list` is box-sizing content-box with `padding: var(--_gap)` (4 px each side) and `max-inline-size: 100%`, so when the segments do not fit the border box is 100 percent plus 8 px (run4-p21.txt S1: host 320, track 328, boxSizing content-box, padding 4px). A full-bleed Segmented with 6 options in a 320 px viewport pushes the page sideways by 8 px (documentElement.scrollWidth 328 against 320; qa4-segmented-fullbleed-320-nomargin.png); in a 240 px card with overflow hidden the track's right edge is cut 8 px (S2, qa4-segmented-in-clipped-card.png). With margins around it (the Storybook fixtures, run4-p20.txt A6, A3) the overflow is invisible, which is why the battery passes. Line and Pill, full-bleed at 320 px, do not move the page (0). The old reflow probe shows the same 8 px (run4-p8.txt listW 248 for a host of 240)."
    expected: "The page never scrolls sideways and the row stays inside its own container (ruling 1; AC tabs-rsp-1: nothing makes the page scroll sideways; SC 1.4.10)."
    repro: node artifacts/qa-scripts/p21.mjs; or a 320 px viewport with no body margin and a <ds-tabs variant=segmented> of six tabs.
    fix: "`box-sizing: border-box` on the Segmented row (or `max-inline-size: calc(100% - 2 * var(--_gap))`); add a full-bleed 320 px Segmented case with 5 options to the battery, with the body margin removed, and to the Overflow story."
    ac:
      - tabs-rsp-1
    proposedAc: "tabs-rsp-4: given a Segmented tablist whose options do not fit, when it is rendered in a container exactly as wide as the viewport at 320 CSS px, then the track is no wider than the container and the page has no horizontal scroll."
  - id: tabs-qa-32
    type: improvement
    category: content
    source: 06 S3 (docs and spec say what the component does); the rulings of 2026-11-10 (disabled tabs, overflow, cancellable ds-change)
    where:
      file: packages/core/src/tabs/ds-tab.ts:16
    observed: "STILL PARTLY ADDRESSED (run 6, commit a5e74ed): the two mdx sentences are in and render in the built Docs page (molecules-tabs--docs: 'ds-change is cancellable: cancel it and the selection does not move, which is how a framework that owns the value keeps control' and 'The React Tabs is controlled that way: pass value and an onDsChange that sets it', run6-p32.txt D1 PASS). What is left is only the block copy line (the Figma `disabled` note, 'aria-disabled; skipped by arrow keys'): the file kindling-wip/blocks/tabs.yaml is not in this checkout and Figma was not read, so QA cannot see whether it was changed; the spec does not carry the sentence (run6-p32.txt D2). PARTLY ADDRESSED (run 5, commit e6b11cf). Fixed and checked by search and in the built Storybook: ds-tab.ts @attr and the property comment, ds-tabs.ts JSDoc (arrows move through the tabs, a disabled one included; Home and End go to the first and last enabled), the Overflow story comment (all three looks scroll; Segmented suits two to four short options), the mdx keyboard paragraph, and the comment in the CSS. Still stale or missing: the block copy kindling-wip/blocks/tabs.yaml:18 still reads \"aria-disabled; skipped by arrow keys\" (the Figma block, so a designer or Cowork edit, not a code one), and tabs.mdx still has no sentence that `ds-change` is cancelable (cancel it to refuse a change) nor that the React Tabs shows the tab named by `value` and needs `onDsChange` to change it (the AGENTS.md R6 line and the spec carry both). History: Stale wording after the rulings, found by search: ds-tab.ts:16 (`@attr disabled`: skipped by the arrow keys and cannot be selected) and ds-tab.ts:234 (the same, in the doc comment of the property) end up in the generated attribute docs; tabs.stories.ts:89 (the Overflow story's doc comment, shown in Storybook: Segmented never scrolls) is the opposite of what the story now draws (an 8-option Segmented that scrolls); ds-tabs.ts:87 (a comment: it never scrolls); tabs.mdx keyboard section says the arrows move to the previous and next enabled tab, and two sentences later says a disabled tab stays focusable and the arrows land on it; the block copy kindling-wip/blocks/tabs.yaml, ds-tab child prop disabled, still says skipped by arrow keys. Neither tabs.mdx nor the spec event row says ds-change is cancelable (it is in the @fires text only), nor that the React Tabs does nothing without value and onDsChange (the AGENTS.md R6 line and spec flags do)."
    expected: Docs, JSDoc, stories and the block agree with the rulings (R8 for disabled, all three looks scroll, ds-change cancelable, React controlled).
    fix: "Update the five places and add two sentences to the Usage section of tabs.mdx: cancel ds-change to refuse a change; the React Tabs shows the selected tab from `value`, and needs onDsChange to change it."
  - id: tabs-qa-33
    type: improvement
    category: ux
    source: 08 K11 (an AC with a test); 03 N10 to N13 (stories); tabs-qa-21
    where:
      file: apps/storybook/scripts/verify-tabs-browser.mjs
    observed: "IMPROVED (run 6, commit a5e74ed): the battery (63/63) now also measures box geometry at 834 and 390 px (host height against tab height plus the list padding, and the Line underline against the list bottom), see tabs-qa-40. Still not covered: no AC for the cancelable ds-change (tabs-int-11), none for the Pill gap ring, none for Home and End at disabled ends. PARTLY ADDRESSED (run 5). The battery now hit-tests above and below every tab (md and sm, three looks), asserts no vertical overflow with a wheel, and a full-bleed Segmented at 320 px (62/62). Still not covered, and the reason tabs-qa-37 passed every test: no check that the list wraps the tabs (host height equals the tab height, tabs flush with the list) or that the Line underline coincides with the baseline below 1280 px (tabs-qa-40); no AC for the cancelable ds-change, for the Pill gap ring, or for Home and End at disabled ends. History: Coverage gaps that let tabs-qa-29 to -31 through: (a) AC tabs-rsp-2 is tested by reading the CSS text (tabs.test.ts) and getComputedStyle(::before).height in the battery, not by where a pointer lands; (b) no check that a row cannot scroll vertically; (c) the Segmented overflow case in the battery sits in a padded fixture, so the 8 px is invisible; (d) the cancellable ds-change of plain HTML has no AC of its own: its unit test is filed under the touch-target describe (tabs.test.ts, tabs-rsp-2) and tabs-int-1 does not say the event is cancelable; (e) AC tabs-a11y-3 still describes an outline, not the Pill double ring (tabs-qa-27); (f) the AC for the keys (tabs-int-4) does not say Home and End skip a disabled first or last tab, which now differs from the arrows."
    expected: A test for each AC the component can fail, on the behaviour (08 K11).
    fix: "Add: a hit-test at plus and minus 21 px from a tab centre at 834 px; scrollHeight equals clientHeight for every row; a full-bleed Segmented case at 320 px; an AC tabs-int-11 (ds-change is cancelable; cancelling changes nothing; value from code needs no permission) with the existing test moved under it; a clause in tabs-int-4 for disabled ends."
    proposedAc: "tabs-int-11: given a user selects a tab, when a listener cancels ds-change, then value, the selected tab, the panel and the indicator are unchanged; and when value is set from code, then no event fires and the change needs no permission."
  - id: tabs-qa-34
    type: improvement
    category: rule
    source: AGENTS.md R6 (the React Tabs is controlled, ruled 2026-11-10; a Tabs that could never change tab warns in development); judgement
    where:
      story: Playground
      file: packages/react/src/Tabs/Tabs.tsx:35
    observed: "UNCHANGED (run 5: react.mjs R7 still FAILs on the old assertion, \"uncontrolled works with no value prop\": the element shows the first tab and nothing changes; 24 PASS, the same as run 4). History: The dev warning fires only when onDsChange is missing. A Tabs with onDsChange and no `value` prop is just as inert, and says nothing: real React 19, development bundle, `<Tabs onDsChange={log}>` with two tabs: a click on the second calls the handler once and nothing changes, the element stays on a, and the console has no warning (run4-react19.txt R11: handler list [u onDsChange b], warnings []). The old uncontrolled use (no props, the tabs change by themselves) no longer exists, which is the ruling; R7 of the old probe prints FAIL for that reason."
    expected: "A Tabs that cannot change tab warns in development (R6 line for the React Tabs: a Tabs with no onDsChange could never change tab and warns)."
    fix: Warn in development when value is undefined (and say pass value and onDsChange); consider a `defaultValue` convention or doc line for read-only tablists.
  - id: tabs-qa-35
    type: improvement
    category: a11y
    source: AGENTS.md R8 (disabled keeps keyboard focusability); APG tabs; judgement
    where:
      story: Disabled Tab
      file: packages/core/src/tabs/ds-tabs.ts:197
    observed: "UNCHANGED (run 5, not touched by the commit). History: With every tab disabled the roving tabindex is -1 on all of them (the selected tab is the only stop and there is none: value is empty), so Tab from the page does not stop on any tab; in Chromium focus falls on the tablist's scroller itself (run4-p20.txt B11: focus path `ds-tabs#t > div`, a node with role tablist). The arrow keys then do nothing (enabledTabs is empty). R8 says a disabled control keeps keyboard focusability; with a single enabled tab it does (B12 passes)."
    expected: A tablist whose tabs are all disabled still has a tab stop on a tab (a disabled one), so a keyboard user can find and read it.
    fix: When no tab is selectable, give the first tab tabindex 0 (and let the arrows move over the disabled ones).
  - id: tabs-qa-36
    type: improvement
    category: drift
    source: 04 W16; 06 S3; the QA brief (figma.readAt newer than the recording in figma/code-connect/figma-properties.json is drift)
    where:
      file: figma/code-connect/figma-properties.json
    observed: "RESOLVED in effect (run 5, commit e6b11cf). figma-properties.json recordedAt is 2026-11-26 and the spec figma.readAt is 2026-11-26T17:27:47Z (same day, not stale: the drift test passes); the figma suite is 88/88 at the commit and in a forced run. What I could not confirm: the commit changes only that date (one line in the diff, no property differs), and Figma was not read by this run (no Figma tool in this session), so whether componentPropertyDefinitions were really re-read is the builder's word, which the mini-log (tabs-log-8) does not state. The Tabs entry (Tab 4, Tab 5, Style Line|Pill|Segmented, Size Medium|Small, node 387:7586) matches the Code Connect template and the spec. History: At commit 2a31613 as committed, `figma` vitest fails 2 of 88 (code-connect.test.ts, the recording is not older than the specs): figma-properties.json recordedAt 2026-11-09, before the spec of Avatar, Card, Dialog, Link, Tabs and Toast was read from Figma (Tabs readAt 2026-11-26T17:27:47Z). So a root `bun run test` is red at this commit. During this run the working tree changed recordedAt to 2026-11-26 (uncommitted, not mine; the figma tests then pass 88/88). The Tabs properties in the recording (Tab 4, Tab 5, Style, Size) match the template; a date bump says nothing about whether the Tab atom set (42 variants after the ruling) was re-read."
    expected: The recording is made on or after the day every spec was read, and committed with the specs.
    fix: Commit the re-recorded figma-properties.json with the rulings commit (or before the push), after a real use_figma read of the sets that changed.
    drift:
      kind: mapping
      figma: Tabs spec read 2026-11-26T17:27:47Z; Tab set now 42 variants
      code: figma-properties.json recordedAt 2026-11-09 at 2a31613 (2026-11-26 uncommitted in the working tree)
      proposed: commit the re-recording
      breaking: false
  - id: tabs-qa-37
    type: bug
    severity: major
    category: visual
    source: AC tabs-bld-1 (the Line baseline is tabs/list/border and the indicator sits on it) and tabs-trn-1; tabs-qa-30 expected and proposedAc ("the Line indicator stays on its baseline"); tabs-log-8 ("the tabs keep their height"); SC 1.4.11 is unaffected, this is the look of the primary Tabs style
    where:
      story: Overview
      mode: light and dark
      device: tablet
      file: packages/core/src/tabs/ds-tabs.ts:88-109
    observed: "RESOLVED (run 6, commit a5e74ed): `.list { display: flow-root }` makes the list a formatting context, so the scroller's negative margin shrinks it and the host back to the tabs' height. Verified in 240 fixtures (run6-p30.txt: Line, Pill and Segmented x md and sm x LTR and RTL x light and dark x 3 and 8 tabs x 1279, 1024, 834, 390 and 320 px, each against the same fixture at 1440 px): host height 40 md and 32 sm, equal to the tabs, tabs flush with the list (offset 0), underline bottom equals list bottom (gap 0 at rest, 0 after a wheel), the sibling below at the same distance, no vertical overflow, and the vertical colour profile through the selected and an unselected tab at 2x equal to the 1440 px profile (Line and Pill: max channel delta 0 of 255; Segmented: 1 or 2 of 255, a sub-perceptual shade, 80 of 240 fixtures, not part of this bug and not looked into further). p24 A1 72 PASS and D3 6 PASS (they were 32 and 2 FAIL in run 5), p20 A11 PASS (was the live FAIL of run 5), p25 gap 0 at 834 px, battery 63/63. Pixel check against run 4: run6/visual/visual-overview-*-tablet.png and -mobile.png are identical to run 4 in the Line rows (the diff boxes of run6-pdiff-visual-vs-run4.txt start below them, y 480 and 556), Playground at 320 px and at 200 % zoom are identical to run 4 (0 differing pixels), and the 1x pictures were looked at; qa6-line-rows-tablet-light-vs-run4.png (run 4 left, run 6 right, 3x) shows the underline on the grey line in both. Desktop differs from run 4 only by the two 1 px rows of at most 13/255 that run 5 already recorded (identical to run 5: 0 differing pixels). The old text follows. Below 1280 px the negative margin on `.scroller` does not give the height back. `.list` is `display: block` (a block that does not establish a formatting context), so the scroller's margin-block of -2 px (md) or -6 px (sm) collapses through `.list` and through the `ds-tabs` host instead of shrinking them. Result for Line and Pill, measured at 834 and 390 px (artifacts/run5/run5-p25.txt; run5-p24.txt A1, 32 FAIL lines = 2 looks x 2 sizes x LTR, RTL x light, dark x 2 viewports): the `ds-tabs` host and `.list` are 44 px tall (desktop: 40 md, 32 sm); the tabs sit 2 px (md) or 6 px (sm) inside it; the host's margin box is -2 / -6 px so it overlaps what is above and below it (host top 54, tab top 56; host bottom 98, tab bottom 96, next sibling at 120 at desktop and at tablet, so the page flow is unchanged). The Line baseline is a box-shadow on `.list`, so it is drawn at the bottom of the 44 px box: 2 px (md) or 6 px (sm) BELOW the tab row, while the underline stays under the tab: gap between underline and baseline 2 px md, 6 px sm, at rest, in light and dark, LTR and RTL (indicator bottom 96, baseline drawn at 97; `qa5-line-md-tablet.png`, `qa5-line-sm-tablet.png`, `qa5-line-rows-tablet-light-vs-run4.png`, `run5/visual/visual-overview-*-tablet.png` and `-mobile.png`, `visual-playground-320.png`, `visual-playground-zoom200.png`). This is the symptom of tabs-qa-30 (underline floating above the baseline), no longer after a wheel but always, and a regression against run 4, where the underline sat on the baseline at rest. Segmented is unaffected (its track is `inline-flex`, which is a formatting context: layout equals desktop in all 32 fixtures). Pixel diff of the run 5 Overview against run 4: desktop 1440 differs in two 1 px rows by at most 13/255 (sub-pixel only, nothing to see), tablet and mobile differ exactly at the Line rows (2,448 px light tablet). The pass for the Line look at 1280 px and wider is unaffected (extender off)."
    expected: "The tablist box wraps the tabs (host height = tab height at every width: 40 md, 32 sm for Line and Pill), the baseline is drawn directly under the tabs, and the Line underline sits on it with no gap, as at 1280 px and wider and as in run 4; the 44 px extender changes nothing visible (ruling 6, \"like Button\"; tabs-log-8: \"the tabs keep their height\")."
    repro: "Storybook > Molecules/Tabs > Overview with the Device global on tablet or mobile (or a window narrower than 1280 px): the blue underline floats above the grey line (6 px on the small row). Or node artifacts/qa-scripts/p25.mjs (STORYBOOK_URL=..., QA_RUN=run5) and p24.mjs (A1)."
    fix: "Make `.list` a formatting context so the negative margins shrink it: `.list { position: relative; display: flow-root; }` (checked by injecting it into the shadow root, artifacts/run5/run5-p29.txt: with it the host is 40 / 32 tall, the list equals the tab row, the underline-to-baseline gap is 0, and the next sibling stays where it was, for Line and Pill, md and sm at 834 px). `overflow: hidden` or `contain: layout` on `.list` would also work but would clip the extender. Add to the battery: host height equals tab height and indicator bottom equals list bottom at 834 and 390 px for Line md and sm (tabs-qa-40)."
    ac:
      - tabs-bld-1
      - tabs-trn-1
      - tabs-rsp-2
    proposedAc: "tabs-rsp-3: given a Line tablist below 1280 px wide, when it is measured, then its box is exactly as tall as its tabs and the indicator bottom equals the baseline bottom (the same at 1280 px and wider)."
  - id: tabs-qa-38
    type: improvement
    category: ux
    source: "judgement (R17: the extender is meant to enlarge the tab, as Button's does, not to take pixels from the neighbours); the Cowork ruling \"like Button\""
    where:
      story: Overview
      mode: light
      device: tablet
      file: packages/core/src/tabs/ds-tabs.ts:99
    observed: "UNCHANGED (run 6, commit a5e74ed; run6-p27.txt identical to run 5: 2.5 / 6.5 px above and 1.5 / 5.5 px below for Line and Pill, md / sm). The extender now lives in the padding of the full-width `.scroller`, so the dead zone it creates is as wide as the row, not as wide as each tab. Measured with elementFromPoint at 834 px (artifacts/run5/run5-p27.txt): in a Line or Pill row, at a point to the right of the last tab, a control placed flush above the tablist loses its bottom 2.5 px (md) or 6.5 px (sm) and the first control inside the panel, flush with the tablist, loses its top 1.5 px (md) or 5.5 px (sm); both resolve to the `ds-tabs` host. Over the tabs the same bands belong to the tab extenders (run5-p24.txt C1: 2.5 / 6.5 px above, 1.5 / 5.5 px below), which is what Button does too. Segmented: 0.5 px (its host shrinks to the track). These numbers do not depend on tabs-qa-37: the scroller extends past the tabs by the same amount with or without it."
    expected: A touch extender makes the tab bigger, not the empty part of the row; a link or button right above or below a tablist keeps its whole box (SC 2.5.8, R17).
    fix: "Optional: `pointer-events: none` on `.scroller` and `pointer-events: auto` on `::slotted(ds-tab)` keeps the bands to the tabs themselves (touch and wheel scrolling still start on a tab); or accept it and say so in the docs. Re-measure after tabs-qa-37 (the host overlap of that bug is separate)."
  - id: tabs-qa-39
    type: improvement
    category: visual
    source: SC 2.4.7 Focus Visible (the ring must be seen whole); AC tabs-rsp-1 (the selected tab is kept fully in view)
    where:
      story: Overflow
      mode: light
      device: tablet
      file: packages/core/src/tabs/ds-tabs.ts:353-361
    observed: "UNCHANGED (run 6; run6-p26.txt F1 prints the same 12 FAIL lines as run 5, all RTL, and run6-p28.txt equals run 5). Not caused by this commit (the reveal code is unchanged apart from the selector; found with a stricter measure than the 1 px tolerance the earlier probes use). In a scrolling row in a right-to-left page, End (or a click on the last tab) scrolls to an integer scrollLeft and leaves the last tab 0.84 px outside the clip on its outer side: `ds-tab[selected]` left 513.16 against the scroller's left 514 (run5-p28.txt, Line, Pill and Segmented, device scale factor 1, 2 and 3; p26 F1: 12 of 24 fixtures FAIL, all RTL). In left-to-right the last tab ends 0.16 px inside. The 3 px focus ring is drawn inside the tab (offset -3 px), so 0.84 px of its outer edge is cut at the left end of the row (`qa5-focus-pill-rtl-last-light.png`: a barely flattened outer edge); the label is untouched."
    expected: "AC tabs-rsp-1: the selected tab fully in view in LTR and RTL; the whole ring visible."
    fix: "In revealSelected and revealTab compare and scroll with the rounded-out box (Math.ceil on the overshoot in RTL, or `scrollTo({ left: -(scrollWidth - clientWidth) })` when the tab is the last), so the end of the range is reachable. Not urgent."
  - id: tabs-qa-40
    type: improvement
    category: ac
    source: 08 Q13 (a failing check is a finding, never a reason to loosen a test); AC tabs-rsp-2; DoD E2
    where:
      file: apps/storybook/scripts/verify-tabs-browser.mjs; packages/core/src/tabs/tabs.test.ts:386
    observed: "RESOLVED (run 6, commit a5e74ed): the battery (63/63) has a check that measures box geometry at 834 and 390 px for Line, Pill and Segmented, md and sm (verify-tabs-browser.mjs 273-287: host height against tab height plus the list padding, and the Line underline against the list bottom), and tabs.test.ts asserts `display: flow-root` on `.list`. Mutation test (run6-p31.txt): with the old rule `.list { display: block }` injected the battery formulas fail in all 8 Line and Pill fixtures (host 44 against 40 or 32, underline 2 or 6 px off) and pass Segmented, which has no margin collapse; on the built code 0 false failures. The unit test is still a CSS-text check; the battery is the geometry check. The checks added for tabs-qa-29 to -31 (battery 62/62, core 1232/1232) assert the CSS text (`padding-block: var(--_over)`, `margin-block`, `overflow-y: hidden`, `box-sizing: border-box`) and what a pointer hits, but no box geometry. None of them can see that the list is 4 or 12 px taller than its tabs and that the baseline moved away from the underline (tabs-qa-37): the battery run on the fix commit passes, the Line look is visibly wrong. The unit test cannot see it either: the rule it checks is the one that causes it."
    expected: "A fix for a layout bug is covered by a check that fails on the bug: measured geometry in a real browser (host height equals tab height; indicator bottom equals list bottom) at a width below 1280 px, for Line md and sm."
    fix: Add those two assertions to verify-tabs-browser.mjs (the touch extender check at 834 px already builds the fixture), and a note in tabs.test.ts that the margin only works in a formatting context.
---

# Tabs: QA report

## Run 6 · 2026-11-26T19:28:00Z · trigger change (QA of commit a5e74ed, the fix for tabs-qa-37; nothing pushed) · verdict pass-with-improvements

**Run line.** Commit a5e74ed on main (nothing pushed; `git status` shows only the untracked `.claude/launch.json` and `claude/`, nothing under `packages/core/src/tabs` or `packages/react/src/Tabs`). The Storybook was built from that code to a side directory in the session scratchpad (`storybook build -o <scratchpad>/r6/sb-static`; the built chunk holds `display: flow-root`) and served by QA on port 6112; `apps/storybook/storybook-static` was not rebuilt or touched. `bun run typecheck` (forced turbo, 14/14), the package builds (forced turbo `--filter='./packages/*'`, 6/6; the root `bun run build` and `bun run test` also rebuild `storybook-static`, which was off limits) and the tests (forced: core 1233, React 16, figma 88, theme 55, motion 15, docs-kit 24, tokens scripts 0 failures: 1431 tests). Headless Chromium (Playwright) only: **Safari and Firefox were not run**. **VoiceOver was not started**: there is still no `tabs.sr.json`, so nothing spoke aloud and the screen was not taken. Chrome in the browser extension was not used (the commit is not pushed, so storybook-deploy has not run for it). Figma was not read (no Figma tool in this session). Nothing outside the QA artefacts, this report and the mini log was edited. `kindling-wip/tools/validate.mjs` does not exist in this checkout; the report, spec, AC and mini-logs were validated against the schemas in `kickoff/schemas/` with `artifacts/qa-scripts/validate.mjs` (ajv 2020, as the other components' reports). Every earlier probe (p1 to p28, `react.mjs`) was re-run into `artifacts/run6/` (p20, p21, p23 to p26 write run4- or run5-named files, renamed by hand; the png names inside `run6/` keep the qa4- and qa5- prefixes of the script that draws them), and three new ones written: p30 (the box and a pixel profile, 240 fixtures), p31 (does the battery catch the bug), p32 (the rendered docs).

**Verdict: pass-with-improvements.** tabs-qa-37 is resolved: below 1280 px the Line, Pill and Segmented tablist is as tall as its tabs again (40 md, 32 sm), the Line baseline is directly under the tabs and the underline sits on it with no gap, exactly as at 1280 px and wider and as in run 4, measured in 240 fixtures and checked pixel by pixel against run 4. tabs-qa-29, -30 (now whole), -31 still hold; no regression found in focus rings, scroll-into-view, keyboard, axe, the AX tree or the React Tabs. No blocker or major finding is open. What stays open is minor or an improvement, and was open before: the bugs tabs-qa-10 and -13 (minor, authoring edge cases, left for the designer), the improvements -16, -19, -21, -24, -27, -28, -32 (the block copy only), -33, -34, -35, -38 and -39. 40 findings in all; none new in this run.

### Layers

| Layer | Result |
|---|---|
| 1 Static | **pass**. `bun run typecheck` forced 14/14. Package builds forced 6/6. 1431/1431 tests (core 1233: one more than run 5, the `display: flow-root` assertion). Spec, AC (26 criteria), 10 mini-logs and this report validate against their schemas. Spec against Figma: spec `figma.readAt` 2026-11-26T17:27:47Z, `figma-properties.json` `recordedAt` 2026-11-26, same day, the drift test passes (figma 88/88); Figma itself was not read by this run (tabs-qa-36 stays resolved in effect). |
| 2 AX tree and behaviour | **pass**. `verify-tabs-browser.mjs` 63/63 (62 at run 5: the new box-geometry check) and `verify-story-runtime.mjs` 232 entries 0 failures (STORYBOOK_URL=http://127.0.0.1:6112); axe 0 on all 10 stories in both modes. Full AX tree from the root for every story (`run6/ax-tree-all-stories.txt`), the Tab and Shift+Tab paths (`keyboard-focus-paths.txt`) and every key on the real Disabled Tab, Manual Activation and Overflow stories (`keyboard-key-paths.txt`): **byte-identical to run 5** (`diff` 0 lines each): one `tablist` per list, one focusable `tab` per ds-tab, the disabled tab `[focusable] [selected=false] [disabled]`, one `tabpanel` named by its tab, no ancestor repeats a name, nothing invalid. Every earlier probe (p1 to p19) gives the same PASS and FAIL lines as run 5 (diff of the first 90 characters of every PASS and FAIL line: 0); the FAIL lines that still print assert OLD behaviour (p1 K2, K3, K8; p2 D5c; p8 x9; p13 R3 = tabs-qa-24; p17 x12; p18 x2; react R7 = tabs-qa-34). p20 (the rulings, scroll-into-view, disabled tabs, cancellable ds-change, extender) 88 PASS 0 FAIL (87 and 1 FAIL at run 5: A11, the live tabs-qa-37 line). p24 226 PASS 0 FAIL (192 and 34 FAIL at run 5). Real React 19 (bundles rebuilt from the source with esbuild 0.28.2, development and production): 24 PASS and the one old FAIL (R7, tabs-qa-34), same as run 5. |
| 3 Visual, zoom, reflow | **pass**. Overview x {light, dark} x {desktop, tablet, mobile}, Playground at 200 % and 320 px, reduced motion: `run6/visual/visual-*.png`, 9/9 clear (no sideways overflow, no running animation), every image looked at (see below). Reflow: true full-bleed Segmented at 320 px (48 PASS, E1) and at root font 200 % (4 PASS, E3). |
| 4 Screen reader (VoiceOver, Safari + Chrome) | **not run (no tabs.sr.json scenarios exist; VoiceOver not started)**. NVDA and Firefox: not run (platform). |
| 5 Live site | **not run (commit a5e74ed is not pushed, so storybook-deploy has not run for it)** |

### tabs-qa-37, checked every way I could think of

| Check | Result | Evidence |
|---|---|---|
| Box: host and list as tall as the tabs, tabs flush with the list | **pass** | p30 (`run6-p30.txt`): Line, Pill and Segmented x md and sm x LTR and RTL x light and dark x a 3-tab and an 8-tab (scrolling) row x 1279, 1024, 834, 390 and 320 px, 240 fixtures, each against the same fixture at 1440 px: host and list 40 (md) or 32 (sm), tab offset in the list 0, the box equals the 1440 px box, no vertical overflow, `.list` is `flow-root` (Line and Pill). Also p24 A1 72 PASS (desktop, tablet, mobile) and p25 (4x numbers: host 40 / 32 at tablet as at desktop, underline-to-baseline gap 0). |
| Underline on the baseline | **pass** | p30: underline bottom minus list bottom is 0 in every Line fixture (at rest, 3 and 8 tabs); p24 D3 6 PASS: still 0 after vertical and horizontal wheels; p20 A11 PASS. |
| The page flow does not move | **pass** | p30: the distance from the host bottom to the next sibling equals the 1440 px distance (24) in every fixture. |
| Pixel check against run 4 and against desktop | **pass** | (a) `run6/run6-pdiff-visual-vs-run4.txt`: Overview tablet and mobile (light and dark) are identical to run 4 in the Line rows; the only differing pixels sit below them (y 480 to 603 on tablet, 556 to 699 on mobile, the Segmented rows) and are the same two 1 px rows of at most 13/255 that run 5 already recorded; Playground at 320 px and at 200 % zoom: 0 differing pixels against run 4. (b) `run6/run6-pdiff-visual-vs-run5.txt`: desktop is identical to run 5 (0 pixels), and the Line rows on tablet and mobile and the Playground pictures differ from run 5 exactly where run 5 showed the gap. (c) p30 pixel profile: a 1 px wide vertical strip through the selected tab and one through an unselected tab, from 6 px above to 6 px below the host, at 2x, compared with the same strip at 1440 px: max channel delta 0 of 255 for Line and Pill in every fixture; Segmented 1 or 2 of 255 in the middle of the track (a shade, in 80 of 240 fixtures; not part of this bug, mentioned for the builder). (d) `run6/qa6-line-rows-tablet-light-vs-run4.png` and `qa6-line-rows-mobile-dark-vs-run4.png` (run 4 left, run 6 right, 3x): the blue underline sits on the grey line in both; `run6/qa5-line-sm-tablet.png` and `qa5-line-md-tablet.png` (4x): the same on the small and the medium row. |
| The battery catches the bug now (tabs-qa-40) | **pass** | p31 (`run6-p31.txt`): with the old rule `.list { display: block }` injected into the shadow root, the battery's own formulas fail in 8 of 8 Line and Pill fixtures at 834 and 390 px (host 44 against 40 or 32; underline 2 or 6 px off) and pass Segmented (no margin collapse); on the built code 0 false failures. |

### What must still hold, one by one

| Finding or area | Result | Evidence |
|---|---|---|
| tabs-qa-29 hit target 44 px | **holds** | p24 B1 36 PASS (elementFromPoint at 0.5 px steps, Line, Pill, Segmented, md, sm, LTR, RTL, 834 and 390 px, first, middle, last tab), B2 12 PASS (real mouse clicks at the edges of a scrolling row, start, middle, end), D6 3 PASS (real taps 3 px below a tab); battery line "touch extender takes presses" PASS. From 1280 px the hit height equals the tab height. |
| tabs-qa-30 no vertical scroll | **holds, now resolved** | p24 A1 (vOverflow 0 in 72 fixtures), D1 to D5 (18 PASS: vertical wheel and swipe scroll the page, horizontal wheel and swipe scroll the row), p23 (the real Overview at 1440, 834, 390 px: 0 for all six rows); battery lines PASS. |
| tabs-qa-31 full-bleed Segmented at 320 px | **holds** | p24 E1 48 PASS, E3 4 PASS; battery "full-bleed Segmented at 320 px" PASS; `run6/qa5-segmented-fullbleed-320.png` looked at (the track runs edge to edge, the selected segment is bordered, extra tabs scroll inside it). |
| Focus rings, not clipped | **holds** | p26 24 fixtures: the same 12 PASS and 12 FAIL lines as run 5 (the FAIL lines are the RTL end, 0.84 px outside the clip = tabs-qa-39, unchanged; `run6-p26.txt`); `run6/qa5-focus-line-ltr-first-light.png` and `qa5-focus-pill-rtl-last-dark-sm.png` looked at: the ring is whole. p17, p18, p19 equal run 5. |
| Keyboard and scroll-into-view | **holds** | p20 A1, A2 (arrows and a click on every tab of an overflowing row, LTR and RTL, three looks), p5, p5b, p13 identical to run 5; key paths identical. |
| axe, AX tree | **holds** | axe 0 in both modes on 10 stories; AX tree identical to run 5. |
| React Tabs | **holds** | 24 PASS, R7 as before (tabs-qa-34). |
| Docs (part of tabs-qa-32) | **delivered** | p32 (`run6-p32.txt`): the rendered Docs page says "ds-change is cancellable ... which is how a framework that owns the value keeps control" and "The React Tabs is controlled that way: pass value and an onDsChange that sets it". Left in tabs-qa-32: the block copy line in Figma. |
| Dead bands, RTL end of range | **unchanged** | p27 and p28 equal run 5 (tabs-qa-38 and -39, improvements). |

### What I looked at in the screenshots

- `run6/visual/visual-overview-light-tablet.png`, `-dark-tablet.png`, `-light-mobile.png`, `-dark-mobile.png`: the blue underline sits on the grey baseline in both Line rows (medium with icons, small without), in light and dark; Pill and Segmented rows are as in run 4 (bordered selected segment, dimmed disabled labels, rounded pill). `-light-desktop.png`, `-dark-desktop.png`, `-reduced-motion.png`: same as run 5 and run 4. `visual-playground-320.png`: the row scrolls sideways inside the page ("Me" clipped at the edge, as a scroller should; no page scroll); `visual-playground-zoom200.png`: the underline is on the baseline at 200 %. Anti-"AI look" hits: 0.
- `run6/qa6-line-rows-tablet-light-vs-run4.png`, `qa6-line-rows-mobile-dark-vs-run4.png`: indistinguishable.
- `run6/qa5-focus-*.png` (24 pictures; two looked at in detail), `qa5-segmented-fullbleed-320*.png`: as run 5.

### Findings

- No new findings. Status of earlier ones after this run: **resolved**: -37 (the major of run 5), -30 (whole now), -40, and -14 (the touch target, in effect since -29 in run 5; recorded now); **confirmed again**: -29, -31; **partly**: -32 (the block copy only; the two mdx sentences are in), -33 (geometry now in the battery; no AC for cancelable ds-change, the Pill gap ring or Home and End at disabled ends); **unchanged**: -10, -13 (minors), -16, -19, -21, -24, -27, -28, -34, -35, -38, -39.

The evidence, expected behaviour, repro and fix for each are in the front matter above.

### For the designer

1. Visual acceptance of the matrix (`artifacts/run6/visual/visual-overview-*.png`) stays with you (DoD C36): look at the Line rows on tablet and mobile, which are the ones tabs-qa-37 broke and run 6 restores.
2. Nothing new needs a ruling. Still open and unchanged: tabs-qa-10 (panel tab stop detection), -13 (authoring edge cases), -16 (naming), -19 (spec drift), -24 (direction flip), -27 and -28 (AC for the ring, builder mini-log entry for 256d422), -34 (React Tabs with a handler and no value), -35 (all tabs disabled), -38 (the extender's dead band) and -39 (RTL End, 0.84 px).
3. tabs-qa-32: the block copy line `skipped by arrow keys` is in the Figma block (the Tab's `disabled` note): a Figma edit for you or Cowork. QA cannot see the block from here.
4. Forced colours on Windows and a physical touch device were not run.

### What was not checked

Safari and Firefox; VoiceOver, NVDA and JAWS (no tabs.sr.json); the live deployed site; Figma itself (no read: the block copy and the recording were not compared with the file; only `figma-properties.json` against the spec and the Code Connect template, by the figma tests); real touch hardware (CDP touch gestures and a Playwright touch context only; Chromium adjusts touch targets, so the hit-test scans are the measure); Windows forced colours (the Chromium emulation line passes); a runtime font-size change; the root `bun run build` and `bun run test` (they rebuild `apps/storybook/storybook-static`, which was off limits; the package builds, the package tests and the browser batteries were run directly); the 1 to 2 level shade difference in the Segmented track between 1279 px and 1440 px (seen by p30, not explained).

## Run 5 · 2026-11-26T18:44:00Z · trigger change (QA of commit e6b11cf, the fixes for the run 4 findings; nothing pushed) · verdict fail

**Run line.** Commit e6b11cf on main (nothing pushed; `git status` shows uncommitted edits by other agents in Avatar, Card and Link files, none under `packages/core/src/tabs` or `packages/react/src/Tabs`). The Storybook was built from that code to a side directory in the session scratchpad (`storybook build -o <scratchpad>/r5/sb-static`) and served by QA on port 6112; `apps/storybook/storybook-static` was not rebuilt or touched. `bun run typecheck` (forced turbo, 14/14 tasks), the package builds (forced turbo `--filter='./packages/*'`, 6/6; the root `bun run build` and `bun run test` also rebuild `storybook-static`, which was off limits) and the tests (forced, `--filter='!@ds/storybook'`: core 1232, React 16, figma 88, theme 55, motion 15, docs-kit 24, tokens scripts: all pass, 1430 tests). Headless Chromium (Playwright) only: **Safari and Firefox were not run**. **VoiceOver was not started**: there is still no `tabs.sr.json` (`verify-sr.mjs tabs --dry-run`: no scenario file), so nothing spoke aloud and the screen was not taken. Chrome in the browser extension was not used (the commit is not pushed, so storybook-deploy has not run for it). Figma was not read (no Figma tool in this session). Nothing outside the QA artefacts, this report and the mini log was edited. The scroll-related probes of runs 1 to 4 now read `.scroller` (the row that scrolls) instead of `.list`; every earlier probe was re-run into `artifacts/run5/`, and five new ones written (p24 geometry, real hit-tests, wheel, touch and full-bleed; p25 the Line baseline; p26 focus rings; p27 dead bands; p28 RTL end of range; p29 the fix tried; `pdiff-visual.mjs` and `crop-compare.mjs` compare the matrix with run 4).

**Verdict: fail.** The three things asked for are delivered and verified with real hit-tests, real wheel and real touch gestures: the 44 px extender is no longer clipped (tabs-qa-29 resolved), no row scrolls vertically (the first half of tabs-qa-30), and a true full-bleed Segmented at 320 px stays inside the viewport (tabs-qa-31 resolved). But the same DOM change moved something else: below 1280 px the Line and Pill tablist is 44 px tall instead of 40 (md) or 32 (sm), the tabs sit 2 or 6 px inside it, and the Line baseline is drawn that far below the tabs while the blue underline stays under the tab. The underline floats 2 px (md) or 6 px (sm) above the grey line at rest, in every Line row on tablet and mobile (**tabs-qa-37, major**, a regression against run 4). Cause: `.list` is `display: block`, so the scroller's negative margin collapses through it and the host instead of shrinking them; `display: flow-root` on `.list` fixes it (tried, `run5-p29.txt`). 40 findings in all (the earlier 36 plus 4 new: 1 major, 3 improvements). Open on purpose: tabs-qa-10, -13b to d, -16, -19, -21, -24, -27, -28.

### Layers

| Layer | Result |
|---|---|
| 1 Static | **pass** (tabs-qa-36 resolved in effect). `bun run typecheck` forced 14/14. Package builds forced 6/6. 1430/1430 tests (core 1232, React 16, figma 88, theme 55, motion 15, docs-kit 24; the tokens scripts: 0 failures, dist up to date). `node kindling-wip/tools/validate.mjs tabs`: spec, ac, 8 mini-logs ok; this report validated after writing. Spec against Figma: spec `figma.readAt` 2026-11-26T17:27:47Z, `figma-properties.json` `recordedAt` 2026-11-26: the same day, not stale, the drift test passes. The commit changes only that date; Figma was not read by this run, so a real re-read is taken on the builder's word (tabs-qa-36). |
| 2 AX tree and behaviour | **pass**. `verify-tabs-browser.mjs` 62/62 (59 at run 4) and `verify-story-runtime.mjs` 232 entries 0 failures (STORYBOOK_URL=http://127.0.0.1:6112); axe 0 on all 10 stories in both modes (in the battery). Full AX tree from the root for every story (`run5/ax-tree-all-stories.txt`) equals run 4 line for line except for one more level of indentation inside the tablist (the new scroller wrapper, a generic node that is not exposed): one `tablist` per list, one `tab` node per ds-tab, the disabled tab `tab "Activity" [focusable] [selected=false] [disabled]`, one `tabpanel` named by its tab, no ancestor repeats a name, nothing invalid. Tab and Shift+Tab paths (`keyboard-focus-paths.txt`) and every key on the real Disabled Tab, Manual Activation and Overflow stories (`keyboard-key-paths.txt`): identical to run 4. Every run 4 probe gives the same PASS and FAIL lines as run 4 apart from the lines this commit fixes (p20: A3, A6, A6b, A10, D2 x6 and D4 now PASS); the FAIL lines that still print assert OLD behaviour (p1 K2, K3 and K8, p2 D5c, p8 x9, p13 R3 = tabs-qa-24, p17 x12, p18 x2 = the inverse surface, as in run 4). Real React 19 (`run5-react19.txt`, bundles rebuilt from the source): 24 PASS and the one old FAIL (R7, tabs-qa-34), same as run 4; the controlled behaviour, StrictMode, nested tabs and the dev warning hold. Focus rings: p26 (24 fixtures: first tab and End, LTR and RTL, light and dark, three looks, md and sm) keeps every ring inside the scroller; RTL End ends 0.84 px outside the clip (tabs-qa-39, not caused by this commit). Keyboard and scroll-into-view: p20 A1, A2 (16 arrow steps and a click on every tab, 24 PASS) hold. |
| 3 Visual, zoom, reflow | **fail** (tabs-qa-37). Overview x {light, dark} x {desktop, tablet, mobile}, Playground at 200 % and 320 px, reduced motion: `run5/visual/visual-*.png`, 9/9 clear in the stories (no sideways overflow, no running animation), every image looked at. The Line rows on tablet and mobile show the gap between the underline and the baseline; everything else is as in run 4. Reflow: true full-bleed Segmented at 320 px (3, 5 and 8 options, md and sm, hugging and full-width, LTR and RTL, light and dark: 48 PASS) and at root font 200 % (4 PASS). |
| 4 Screen reader (VoiceOver, Safari + Chrome) | **not run (no tabs.sr.json scenarios exist; VoiceOver not started)**. NVDA and Firefox: not run (platform). |
| 5 Live site | **not run (commit e6b11cf is not pushed, so storybook-deploy has not run for it)** |

### The fixes, one by one

| Finding | Result | Evidence |
|---|---|---|
| tabs-qa-29 the extender is clipped | **resolved** | A pointer hits 44 px over every tab below 1280 px (36 fixtures: Line, Pill, Segmented x md, sm x LTR, RTL x 834, 390 px, first, middle and last tab, elementFromPoint at 0.5 px steps, `run5-p24.txt` B1), the tab's width equals the hit width, and from 1280 px up the hit height equals the tab height. Real mouse clicks at 0.5 px inside and 2 px beyond the extender, in a scrolling row of 8 tabs scrolled to the start, middle and end, LTR and RTL, three looks, md and sm: 12 PASS (B2). Real touch taps 3 px below a tab: 3 PASS (D6). Segmented: 44 tall (its transparent border taken back). |
| tabs-qa-30 vertical scroll; underline off the baseline | **half resolved** | No row has vertical overflow (Overview at 1440, 834, 390 px: 0 for all six rows, `run5-p23.txt`; 72 fixtures), a vertical wheel scrolls the page and leaves the row at scrollTop 0, a horizontal wheel scrolls the row and not the page, a real touch swipe (CDP, 390 px) vertical scrolls the page and horizontal scrolls the row (D1, D2, D4, D5: 18 PASS). The underline is still off its baseline, at rest now: tabs-qa-37. |
| tabs-qa-31 Segmented track wider than its host | **resolved** | Border-box. Full-bleed 320 px, no Storybook body padding: track inside viewport and host, page 320 wide, in 48 combinations and at root font 200 % (E1, E3). |
| tabs-qa-32 stale wording | **partly** | JSDoc, Overflow story comment, mdx keyboard paragraph and CSS comment fixed. The block copy line 18 ("skipped by arrow keys") and two mdx sentences (cancelable ds-change, React needs onDsChange) remain. |
| tabs-qa-36 figma-properties.json stale | **resolved in effect** | recordedAt 2026-11-26; figma tests 88/88. Only the date changed; a real Figma re-read could not be confirmed by this run. |

### Regressions the DOM change could cause, one by one

| Check | Result |
|---|---|
| Line baseline and indicator position | **regression** (tabs-qa-37): the list box is 44 px tall instead of 40 / 32 below 1280 px; the baseline sits 2 / 6 px under the tabs, the underline 2 / 6 px above it. Indicator under the selected tab horizontally: exact in LTR and RTL (p24 A2, 32 PASS; battery). |
| Segmented track look | **holds**: layout equals desktop at 834 and 390 px in 32 fixtures (A1), the matrix looks the same as run 4, desktop pixel diff against run 4 is two 1 px rows of at most 13/255 (`run5-pdiff-visual.txt`). |
| Focus rings not clipped | **holds** (p26: ring inside the scroller, first and last tab, both directions, both modes; `qa5-focus-*.png` looked at); 0.84 px at the RTL end (tabs-qa-39). |
| Keyboard and scroll-into-view | **holds** (p20 A1, A2; p5, p5b, p13: arrows, Home, End and clicks leave the selected tab fully in view in LTR and RTL, Line, Pill, Segmented; no snap). |
| React Tabs | **holds** (24 PASS, R7 as in run 4). |
| axe, AX tree | **holds** (axe 0 in both modes on 10 stories; tree equals run 4). |
| What the extender takes from its neighbours | **minor, new** (tabs-qa-38): the row's padding makes a dead band as wide as the row. |
| Part names | `part="list"` is now the non-scrolling outer element; the scroller has no part. Nothing in the repository styles it. |

### What I looked at in the screenshots

- `run5/qa5-line-rows-tablet-light-vs-run4.png` (run 4 left, run 5 right, 3x): in run 4 the blue underline sits on the grey line under "Overview" in both rows; in run 5 the grey line is 2 px lower on the medium row and 6 px lower on the small row, with a visible gap of page colour between them. `qa5-line-md-tablet.png`, `qa5-line-sm-tablet.png` against `qa5-line-sm-desktop.png` (desktop: underline on the line). `run5/visual/visual-overview-light-tablet.png`, `-dark-mobile.png`, `visual-playground-320.png`, `visual-playground-zoom200.png`: the gap is visible at 1x in every Line row.
- `run5/visual/visual-overview-*-desktop.png`: unchanged from run 4. Pill and Segmented rows unchanged at every width (Segmented track, bordered selected segment, disabled labels dimmed, dark mode holds). Anti-AI-look hits: 0.
- `run5/qa5-segmented-fullbleed-320.png`, `-8-fullwidth.png`, `-rootfont200.png`: the track runs edge to edge, the selected segment is bordered, the extra tabs scroll inside the track, nothing pushes the page.
- `run5/qa5-focus-segmented-ltr-first-light.png`, `qa5-focus-pill-rtl-last-light.png` and the other 22: the ring is drawn whole inside the tab; at the RTL end of a row the outer edge of the ring is flattened by less than 1 px (tabs-qa-39).

### Findings

- **tabs-qa-37** (bug, major, visual): below 1280 px the Line and Pill tablist is 44 px tall (the scroller's negative margin collapses through `.list` and the host); the Line baseline is drawn 2 px (md) or 6 px (sm) under the tabs and the underline floats above it. Fix: `.list { display: flow-root }`.
- **tabs-qa-38** (improvement, ux): the extender in the full-width row's padding takes 2.5 / 6.5 px from a control flush above the row and 1.5 / 5.5 px from the first control flush below it.
- **tabs-qa-39** (improvement, visual): in RTL the End key leaves the last tab 0.84 px outside the clip (not caused by this commit).
- **tabs-qa-40** (improvement, ac): the new tests assert CSS text and hits, not box geometry; none can see tabs-qa-37.
- Status of earlier findings: resolved in this run: -29, -31, -36 (in effect); half: -30 (continues as -37); partly: -32 (block copy and two mdx sentences), -33 (battery now hit-tests, still no geometry); unchanged: -10, -13b to d, -16, -19, -21, -24, -27, -28, -34, -35.

The evidence, expected behaviour, repro and fix for each are in the front matter above.

### For the designer

1. Visual acceptance of the matrix (`artifacts/run5/visual/visual-overview-*.png`) stays with you (DoD C36). Look at the Line rows on tablet and mobile first: that is tabs-qa-37, and it is the one thing that blocks this commit.
2. Nothing new needs a ruling. Still open from earlier and unchanged: tabs-qa-10 (panel tab stop detection), -13b to d (authoring edge cases), -16 (naming), -19 (spec drift), -24 (direction flip), -27 and -28 (AC for the ring, builder mini-log entry for 256d422), -34 (React Tabs with a handler and no value), -35 (all tabs disabled).
3. tabs-qa-32: the block copy line `skipped by arrow keys` is in the Figma block (the Tab's `disabled` note), so it is a Figma edit for you or Cowork.
4. Forced colours on Windows and a physical touch device were not run.

### What was not checked

Safari and Firefox; VoiceOver, NVDA and JAWS (no tabs.sr.json); the live deployed site; Figma itself (no read: whether the recording was really re-read, the Tab set's 42 variants and the block inside Figma are unconfirmed; only the Tabs entry of figma-properties.json was compared with the spec and the Code Connect template); real touch hardware (CDP touch gestures and a Playwright touch context only; Chromium adjusts touch targets, so the hit-test scans are the measure and the touch tests support them); Windows forced colours (the Chromium emulation battery line passes); a runtime font-size change (as in run 4); the root `bun run build` and `bun run test` (they rebuild `apps/storybook/storybook-static`, which was off limits; the package builds, the package tests and the browser batteries were run directly); a build of the previous commit for a pixel comparison (the comparison is against the run 4 pictures taken on 2a31613).

## Run 4 · 2026-11-26T17:58:00Z · trigger change (QA of commit 2a31613, the Cowork rulings of 2026-11-10; nothing pushed) · verdict fail

**Run line.** Commit 2a31613 on main (nothing pushed; the working tree also holds uncommitted edits by other agents: Avatar, Card, figma-properties.json; none under `packages/core/src/tabs` or `packages/react/src/Tabs`). The Storybook was built from that code to a side directory in the session scratchpad (`storybook build -o <scratchpad>/sb-static`) and served by QA on port 6112; `apps/storybook/storybook-static` was not rebuilt or touched. `bun run typecheck` (forced turbo, 14 tasks), `bun run build` for the packages (forced turbo `--filter='./packages/*'`: the root `bun run build` and `bun run test` also build and serve the Storybook into `storybook-static`, which was forbidden) and the tests were run directly: core vitest `--no-cache` 17 files 1231/1231, React vitest 4 files 16/16, figma vitest 86/88 at the committed state (88/88 after another agent's uncommitted re-recording, tabs-qa-36). Headless Chromium (Playwright) only: **Safari and Firefox were not run**. **VoiceOver was not started**: there is no `tabs.sr.json` scenario file (`verify-sr.mjs tabs --dry-run`: no scenario file), so nothing spoke aloud and the screen was not taken. Chrome in the browser extension was not used (commit not pushed). Figma was not read. Nothing outside the QA artefacts, this report and the mini log was edited. All earlier probes were re-run into `artifacts/run4/` and four new ones written (`p20` rulings, `p21` Segmented track box, `p22` real keys on the stories, `p23` vertical overflow); `react.mjs` gained the controlled cases (real React 19, development and production bundles).

**Verdict: fail.** Four of the five rulings for Tabs are delivered and verified: every look scrolls in its own row with the selected tab fully in view (no snap); disabled tabs follow R8; `ds-change` is cancelable; the React Tabs is controlled; the forced-colours ring is visible. The 44 px touch extender is not delivered in effect: it is clipped by the scrolling row, so a pointer still hits 40 and 32 px (tabs-qa-29, major), it makes every row scrollable vertically by 1 to 6 px, which lifts the Line underline off its baseline after a wheel (tabs-qa-30, major), and the Segmented track is 8 px wider than its host, so a full-bleed Segmented pushes the page 8 px sideways at 320 px (tabs-qa-31, major). 36 findings in all (the earlier 28 plus 8 new: 3 major, 5 improvements). Open on purpose: tabs-qa-10, -13b to d, -16, -19, -21, -24, -27, -28.

### Layers

| Layer | Result |
|---|---|
| 1 Static | **fail** (tabs-qa-36, minor in effect). `bun run typecheck` forced: 14/14 tasks. Package builds forced: 6/6. Core 1231/1231, React 16/16, figma 86/88 at the commit: both failures are the recording-freshness test (figma-properties.json recordedAt 2026-11-09 against readAt 2026-11-26T17:27:47Z for Tabs and five other specs); another agent's uncommitted edit has since set recordedAt to 2026-11-26 and the figma tests pass 88/88. `node kindling-wip/tools/validate.mjs tabs`: spec, ac (26 criteria), 6 mini-logs ok, this report validated after writing. Spec against the block: the block copy now parses with a strict YAML parser (`elements:`), the spec carries the new behaviour lines (tabs-qa-20 resolved in the copy; tabs-qa-19 open). Figma was not read. |
| 2 AX tree and behaviour | **pass** for what the rulings changed; open items unchanged. `verify-tabs-browser.mjs` 59/59 and `verify-story-runtime.mjs` 232 entries 0 failures (STORYBOOK_URL=http://127.0.0.1:6112); axe 0 on all 10 stories in both modes. Full AX tree from the root for every story (`ax-tree-all-stories.txt`): identical to run 3 except that the Overflow story's Segmented now holds 8 tabs: one `tablist` per list, one `tab` node per ds-tab, the disabled tab as `tab "Activity" [focusable] [selected=false] [disabled]`, one `tabpanel` named by its tab, no ancestor repeats a name, nothing invalid. Tab and Shift+Tab paths (`keyboard-focus-paths.txt`) identical to run 3; every key on the real Disabled Tab, Manual Activation and Overflow stories in `keyboard-key-paths.txt`. Real keys and cases: `run4-p20.txt` (75 PASS; the 13 FAIL lines are tabs-qa-29 to -31), `run4-p1.txt` (the K2, K3 FAIL lines assert the old skip behaviour). |
| 3 Visual, zoom, reflow | **fail** (tabs-qa-31 at 320 px full-bleed; tabs-qa-30). Overview x {light, dark} x {desktop, tablet, mobile}, Playground at 200 % and 320 px, reduced motion: `run4/visual/visual-*.png`, 9/9 clear in the stories, no running animation; every image looked at. Reflow cases: `run4/qa4-segmented-*.png`. |
| 4 Screen reader (VoiceOver, Safari + Chrome) | **not run (no tabs.sr.json scenarios exist; VoiceOver not started)**. NVDA and Firefox: not run (platform). |
| 5 Live site | **not run (commit 2a31613 is not pushed, so storybook-deploy has not run for it)** |

### The rulings, one by one

| Ruling (2026-11-10) | Result | Evidence |
|---|---|---|
| 1 All three looks scroll in their own row; the selected tab stays fully in view; the page never scrolls sideways | **holds, with two exceptions** | Line, Pill, Segmented x md, sm x LTR, RTL, 8 tabs in a 272 px row: 16 arrow steps and a click on every tab end fully in view, page never sideways (p20 A1, A2: 24 PASS); the row scrolls, no scrollbar, no snap, never wider than its host except Segmented (A3, tabs-qa-31); `value` on the last tab is in view at load for each look (A9); Segmented 5 short options at 320 px, 3 options at root font 200 % and full-width with 6 options scroll in their own track (A6 to A8, `qa4-segmented-*.png`); Segmented that fits hugs its tabs (A5). Exceptions: a full-bleed Segmented pushes the page 8 px (tabs-qa-31); every row scrolls vertically 1 to 6 px below 1280 px (tabs-qa-30). |
| 2 scroll-snap removed | **holds** | no `scroll-snap` in the CSS, spec, AC, mdx (A3 snap none); a wheel rests on any pixel. |
| 3 Disabled tabs follow R8 | **holds** | p20 B1 to B16: Tab lands on the selected tab; ArrowRight lands on the disabled tab (aria-disabled, tabindex 0 while it has focus), `value` stays, no ds-change; the next arrow selects the next enabled tab once; ArrowLeft lands on it again; Enter and Space do nothing (automatic and manual) and Space does not scroll the page; a click selects nothing and fires nothing; Tab leaves for the panel and Shift+Tab returns to the selected tab; Home and End go to the first and last enabled tab with the first or last disabled, and the arrows wrap onto the disabled ends; one enabled tab among disabled works; RTL mirrors; a `value` naming a disabled tab falls back to the first enabled, a selected tab that becomes disabled moves the selection silently with one tab stop; the 3 px ring is drawn on a keyboard-focused disabled tab in all three looks, both modes (`qa4-disabled-focus-*.png`); a hovered disabled tab keeps its disabled colours. Not covered: all tabs disabled (tabs-qa-35). |
| 4 `ds-change` cancellable; React Tabs controlled | **holds** | plain DOM (p20 C1 to C10): cancelable, bubbles, composed, fires once with the old value still in place; a cancelled click, key (focus moves, the stop returns to the selected tab) or Enter changes nothing, indicator stays under the selected tab; a listener that cancels and sets `value` switches the tab, panel and indicator, in a scrolling row too; `value` from code needs no permission and fires nothing; an inner cancel does not touch the outer tablist. Real React 19 (`run4-react19.txt`): R1 to R6, R8 pass as before; R12 keys, Home and End go through onDsChange; R12c the wrapper cancels the event; R13 a refusing handler leaves the element on the old tab, aria-selected unchanged, focus on the next tab, stop returns on leaving; R14 a handler that sets state 120 ms later switches then; R15, R16 a controlled Pill and Line row in 272 px: every click and 18 arrow steps end selected (element and React agree) and fully in view; R17 manual plus disabled; R18 StrictMode once per action; R10, R10b the development warning without a handler, none in production; R6 nested: the inner change does not reach the outer. Gaps: tabs-qa-34 (handler without `value` is inert and silent). |
| 5 Duplicate `children` key | **holds in the block copy** | strict parse of kindling-wip/blocks/tabs.yaml OK (tabs-qa-20). |
| 6 44 px touch extender below 1280 px | **fails** | the `::before` is 44 px below 1280 and none from 1280, but a pointer hits 40/32 px (tabs-qa-29, tabs-qa-30). |
| 7 Pill double ring and the forced-colours ring accepted | **holds** | the Pill ring is unchanged (p17 non-forced lines identical to run 3: edge 6.57:1 and 10.81:1 against the page, gap 4.67:1 and 7.68:1 against the fill); forced colours now draw a CanvasText ring: 21:1 against the Canvas for Line and Pill, and a thicker frame on Segmented (tabs-qa-26 resolved, pictures looked at). |

### What I looked at in the screenshots

- `run4/visual/visual-overview-{light,dark}-{desktop,tablet,mobile}.png`: unchanged from run 3 in look (Line baseline and 2 px underline, Pill fill, Segmented track with a bordered selected segment, disabled labels dimmed, dark mode holds); no clipping, no horizontal scroll. `visual-playground-320.png` and `-zoom200.png`: the fourth tab is cut by the row edge (it scrolls), the page does not move. Anti-AI-look hits: 0.
- `run4/qa4-segmented-fullbleed-320-nomargin.png`: the track runs to the viewport edge and beyond it (page 328 px wide, tabs-qa-31). `run4/qa4-segmented-in-clipped-card.png`: the track's right end is cut by the card. `run4/qa4-segmented-scrolled-focus-320.png`: a scrolled Segmented with the ring on the last visible tab, fully drawn.
- `run4/qa4-line-after-wheel.png`: after one wheel notch the blue underline sits 2 px above the grey baseline (tabs-qa-30). `run4/qa4-disabled-focus-light-pill.png`, `-dark-segmented.png` and the other four: the keyboard ring is a clear 3 px primary ring around the dimmed label in every look and mode.
- `run4/qa3-forced-colors-*`: the focused selected tab has a thick CanvasText frame around the Highlight fill (Line, Pill) or a thicker border (Segmented); visible. Windows not run.

### Findings

- **tabs-qa-29** (bug, major, responsive): the 44 px touch extender is clipped by the scrolling row; a pointer hits 40 and 32 px.
- **tabs-qa-30** (bug, major, visual): below 1280 px every row scrolls vertically 1 to 6 px (the extender); after a wheel the Line underline floats 2 px above its baseline.
- **tabs-qa-31** (bug, major, responsive): the Segmented track is 8 px wider than its host; full-bleed at 320 px the page scrolls 8 px sideways.
- **tabs-qa-32** (improvement, content): stale wording after the rulings (JSDoc skipped, story comment never scrolls, mdx keyboard line, block copy; no word on cancelable).
- **tabs-qa-33** (improvement, ux): coverage gaps (hit-test, vertical overflow, full-bleed Segmented, no AC for the cancelable event, no AC for the Pill gap, Home and End at disabled ends).
- **tabs-qa-34** (improvement, rule): the React Tabs with onDsChange and no `value` is inert and silent.
- **tabs-qa-35** (improvement, a11y): with every tab disabled there is no tab stop on a tab.
- **tabs-qa-36** (improvement, drift): figma-properties.json was stale at the commit (2 figma tests red); re-recorded only in the working tree.
- Status of earlier findings: resolved by the rulings or fixes: -6 (in part, see -31), -15 (ruled; dead styles remain), -17, -18, -20 (block copy), -25, -26; not resolved: -14 (see -29); unchanged: -10, -13b to d, -16, -19, -21 (partly), -24, -27 (partly), -28.

The evidence, expected behaviour, repro and fix for each are in the front matter above.

### For the designer

1. Visual acceptance of the matrix (`artifacts/run4/visual/visual-overview-*.png`) and of the disabled-tab ring (`artifacts/run4/qa4-disabled-focus-*.png`) stays with you (DoD C36).
2. tabs-qa-29 and -30: the 44 px target was asked for in the ruling and is not in effect yet; the fix is padding and a negative margin around the row (layout unchanged) or a hit area that is not inside the clipped row. Say if you would rather keep the tabs at their Figma height without an extender in the scrolling row.
3. Still open from earlier and unchanged: tabs-qa-10 (panel tab stop detection), -13b to d (authoring edge cases), -16 (naming), -19 (spec drift), -24 (direction flip), -27 and -28 (AC for the ring, builder mini-log entry for 256d422).
4. Forced colours on Windows (real Highlight, High Contrast themes) and a physical touch device were not run.

### What was not checked

Safari and Firefox; VoiceOver, NVDA and JAWS (no tabs.sr.json); the live deployed site; Figma itself (no read: the Tab set's 42 variants, the Segmented selected cell and the block inside Figma are unconfirmed; only the local block copy was parsed); real touch hardware (a Playwright touch context only, and Chromium adjusts touch targets, so D4 is supporting, the hit-test D2 is the measure); Windows forced colours; a runtime font-size change (a Segmented already scrolled does not re-reveal its selected tab when the root font grows after load: not filed, at load it is fine, p20 A7); the root `bun run build` and `bun run test` (they rebuild `apps/storybook/storybook-static`, which was off limits; the package builds and tests were run directly).

## Run 3 · 2026-11-09T23:30:00Z · trigger change (QA of commit 256d422, the Pill double ring; nothing pushed) · verdict fail

**Run line.** Commit 256d422 on main. The `storybook-static` already built from that code (built chunk `ds-link-DanKvXQc.js` newer than `ds-tab.ts`, with the two inset box-shadows, `--_bw-gap` and the `HighlightText` Pill rule in it) was served by QA on port 6114 with `npx http-server storybook-static -p 6114 -s` and was not rebuilt; no root `bun run test` or `bun run build` was run. Core vitest forced with `--no-cache` (17 files, 1226/1226), React vitest (4 files, 14/14), figma tests (88/88) and `tsc --noEmit` for core and react were run directly in their packages. Headless Chromium (Playwright) only: **Safari and Firefox were not run**. **VoiceOver was not started** (the caller asked for `not run`), so nothing spoke aloud and the screen was not taken. Figma was not read (the figma-desktop server refused the connection at session start). Nothing under `packages/*` but the QA artefacts, nothing under `apps/*`, `figma/` or `kickoff/` was edited. The probes were re-run unchanged into `artifacts/run3/` (`qa-scripts/lib.mjs` now takes `QA_RUN`) plus three new ones: `p17` (the Pill ring layers, from computed style and from 4x pixel rows, three focus routes, both modes and sizes, forced colours), `p18` (forced-colours pixel rows, other surfaces, layout invariants) and `p19` (the With Icons story as a Pill).

**Verdict: fail, and tabs-qa-6 is the only major left.** The Pill double ring is fixed and verified: tabs-qa-22 and tabs-qa-23 are resolved, tabs-qa-1 is resolved on both measures (against the fill and against the page) and tabs-qa-2 is resolved for all three looks. The unfocused Pill is unchanged (byte-identical pictures) and the regression pass is identical to run 2. Two things are new and neither is major: tabs-qa-26 (minor: in forced colours the ring is HighlightText, which is the Canvas colour in both emulated palettes, so it is invisible against the page and focus reads as the fill shrinking; it hits Line and Pill; Segmented keeps its border colour next to the ring, 21:1, so it is not affected; run 2 should have measured it), and two improvements (tabs-qa-27: the AC and spec do not describe the double ring; tabs-qa-28: no builder mini-log entry for the fix). 28 findings in all. Open on purpose and unchanged: tabs-qa-6 (major, a designer ruling), -10, -13b to d, -14 to -21, -24, -25.

### Layers

| Layer | Result |
|---|---|
| 1 Static | **pass** with drift noted. `tsc --noEmit` clean for core and react. Core vitest forced 1226/1226 (run 2: 1219), React 14/14, figma 88/88. `node kindling-wip/tools/validate.mjs tabs`: spec, ac, 4 mini-logs ok; this report validated after writing. Spec against the Figma block: unchanged (tabs-qa-19, -20, -25); `figma.readAt` 2026-11-09T21:59:21Z against `recordedAt` 2026-11-09 (a date only), Figma not read. |
| 2 AX tree and behaviour | **pass** for what was filed as fixed; open items unchanged. `verify-tabs-browser.mjs` 58/58 (the Pill ring case now asserts a double ring: edge 6.57:1 against the page, gap 4.67:1 against the fill) and `verify-story-runtime.mjs` 232 entries 0 failures, both with STORYBOOK_URL=http://127.0.0.1:6114; axe 0 on all 10 stories in both modes. Full AX tree from the root for every story and the Tab and Shift+Tab path of every key: byte-identical to run 2 (`ax-tree-all-stories.txt`, `keyboard-focus-paths.txt` in `run3/`): one `tablist` per list, one `tab` node per ds-tab, one `tabpanel` named by its tab, no ancestor repeats a name. All other probe logs diff-identical to run 2 apart from timing noise in `run3-p5.txt` (a swipe landed at scrollLeft 297 against 305). Known probe lines that still print FAIL are the ones explained in run 2 (K3, K8), tabs-qa-13 (D5c), tabs-qa-24 (R3) and tabs-qa-6 (the nine Segmented lines in p8). |
| 3 Visual, zoom, reflow | **fail** (tabs-qa-6 and tabs-qa-14 open; tabs-qa-26 minor). Overview x {light, dark} x {desktop, tablet, mobile}, Playground at 200 % and 320 px, reduced motion: `visual-*.png`, 9/9 clear, no horizontal overflow, no running animation; every image looked at. Pill focus pictures and contrast numbers: below. |
| 4 Screen reader (VoiceOver, Safari + Chrome) | **not run (the caller asked for it; no tabs.sr.json scenarios exist)**. NVDA and Firefox: not run (platform). |
| 5 Live site | **not run (commit 256d422 is not pushed, so storybook-deploy has not run for it)** |

### The focus ring on a selected Pill, re-verified

Computed styles and 4x pixel rows, `artifacts/run3/run3-p17.txt` and `run3-p18.txt`. The ring is `box-shadow: inset 0 0 0 3px <focus>, inset 0 0 0 5px <label colour>` with `outline: none`.

| Mode | Size | Edge ring against the page | Edge ring against the gap | Gap against the fill | Label against the fill |
|---|---|---|---|---|---|
| light | md and sm | 6.57:1 (rgb(17, 90, 169) on rgb(249, 250, 251)) | 6.57:1 | 4.67:1 (rgb(249, 250, 251) on rgb(33, 113, 204)) | 4.67:1 |
| dark | md and sm | 10.81:1 (rgb(179, 212, 255) on rgb(30, 31, 34)) | 10.81:1 | 7.68:1 (rgb(30, 31, 34) on rgb(122, 180, 254)) | 7.68:1 |

- Same result by Tab, by `element.focus()` with no prior input, and by `element.focus()` after a key (all match :focus-visible); a mouse click draws no ring (shadow none, outline none), and the ring survives hover. After a click elsewhere or Tab away every tab computes box-shadow none.
- Pixel rows (light md): page rgb(249, 250, 251) up to 0 px, ring rgb(17, 90, 169) from 0.5 to 3 px, gap rgb(249, 250, 251) from 3.5 to 5 px, fill rgb(33, 113, 204) from 5.5 px; sm the same, shifted by 0.5 px (the tab starts on a half pixel). Dark: rgb(30, 31, 34), rgb(179, 212, 255), rgb(30, 31, 34), rgb(122, 180, 254).
- No layout shift: every tab's box and its label position are identical before and after focus (md and sm, both modes); the label sits 12 px (md) or 8 px (sm) from the edge against 5 px of ring and gap, so nothing overlaps; in With Icons the 20 px icon sits 12 px from the edge.
- An unselected Pill tab with focus (manual activation) keeps the normal 3 px outline: 6.57:1 light, 10.81:1 dark against the page.
- Other surfaces the Pill might sit on (token backgrounds under the tablist): the edge ring is 4.26:1 to 6.57:1 on default, subtle, muted, strong and raised in light and 4.48:1 to 10.81:1 in dark; on `background-inverse` it is 2.40:1 (light mode) and 1.46:1 (dark mode). Not filed: no story or spec puts a Tabs on the inverse surface, and the Line and Segmented rings share the property; for the designer if tabs are meant to sit on it.
- Forced colours (Chromium emulation, both schemes, three looks, md and sm): outline 3px solid HighlightText, offset -3px, box-shadow none, for Pill as for Line and Segmented: tabs-qa-23 resolved. HighlightText is rgb(255, 255, 255) on Highlight rgba(5, 0, 73, 0.8) in light and rgb(0, 0, 0) on rgba(0, 230, 255, 0.8) in dark. Measured from pixels, the ring is the same colour as the Canvas around the tab (1.00:1) and 11.31:1 / 8.73:1 against the fill: tabs-qa-26.

### What I looked at in the screenshots

- `run3/qa3-pill-double-ring-light-md.png`, `-dark-md.png`, `qa3-pill-icons-focus-light.png`, `-dark.png`, `qa-pill-selected-focus-dark.png`: a clear double ring, a dark blue (light) or pale blue (dark) band at the edge, a gap in the page colour, then the fill with the label; the pill keeps its size; with icons the ring clears the icon.
- `run3/qa3-pill-unselected-focus-light.png`: the unselected focused tab has a single 3 px primary ring on the page, the selected tab beside it keeps its fill.
- `run3/qa3-forced-colors-light-pill.png`, `-dark-pill.png`, `-light-line.png`: the filled tab is drawn 3 px smaller than the tab with a faint hairline where the ring meets the page; there is no visible ring (tabs-qa-26).
- `visual-overview-{light,dark}-{desktop,tablet,mobile}.png`: unchanged from run 2 (byte-identical for the files compared: light desktop, light tablet, dark mobile, Playground 320 and 200 %); looks match the block; no clipping, no horizontal scroll. Anti-AI-look hits: 0.

### What was not checked

Safari and Firefox; VoiceOver, NVDA and JAWS; the live deployed site; Figma itself (no read); Windows forced colours with real system colours (tabs-qa-26 is a measurement in Chromium emulation plus the Windows palettes from memory); the React 19 probes were not re-run (the React Tabs is unchanged since run 2; its 14 vitest tests pass); real touch hardware; the run 2 visual matrix was copied to `artifacts/run2/visual/` before the matrix was regenerated. `bun run build` and the root test run were not run by instruction.

### For the designer

1. tabs-qa-6 (unchanged, the one major left): how Segmented gives way when its options do not fit (scroll, shrink and wrap, or Line).
2. tabs-qa-26: in forced colours the ring cannot be a double ring (box-shadow is dropped) and HighlightText is the page colour; how should focus read there? Re-rate after a Windows check.
3. Visual acceptance of the Pill double ring and the matrix (`artifacts/run3/qa3-pill-double-ring-*.png`, `artifacts/visual-overview-*.png`) stays with you (DoD C36).
4. Still open from earlier: tabs-qa-25 (scroll-snap in the block), -14 (44 px touch target), -15 (selected and disabled), -17 (React controlled or thin), -18 (R8 against the spec); and whether Tabs may sit on the inverse surface (note above).

## Run 2 · 2026-11-09T22:49:00Z · trigger change (QA of tabs-log-3, commit d9f08d4, the fixes for run 1; nothing pushed) · verdict fail

**Run line.** Commit d9f08d4 on main. The `storybook-static` already built from that code (assets newer than the three Tabs sources, `HighlightText`, the `focusout` listener, `display: none !important` and `fonts?.ready` present in the built chunk `ds-link-B2hW3XBB.js`, no `scroll-snap`) was served by QA on port 6114 with `npx http-server storybook-static -p 6114 -s` and was not rebuilt; no root `bun run test` or `bun run build` was run. Core vitest (forced, `--no-cache`: 17 files, 1219/1219), React vitest (4 files, 14/14), the figma tests (88/88) and `tsc --noEmit` for core and react were run directly in their packages; the React 19 bundles for the probes were rebuilt with esbuild from the fixed source. Headless Chromium (Playwright) only: **Safari and Firefox were not run**. **VoiceOver was not started** (the caller asked for `not run`), so nothing spoke aloud and the screen was not taken. Figma was not read (the figma-desktop server refused the connection). Nothing under `packages/*` (but the QA artefacts), `apps/*`, `figma/` or `kickoff/` was edited. The run 1 probes were re-run unchanged (output now in `artifacts/run2/`, run 1 files kept) plus new ones (`p13`, `p14`, `p15`, `p16`).

**Verdict: fail.** Of the 7 majors of run 1, five are resolved and verified (tabs-qa-3, -4, -5, -7, and -2 for Line and Segmented), tabs-qa-1 is resolved on its measure but the Pill focus cue is still not a ring (new tabs-qa-22, major), and tabs-qa-6 (Segmented at 320 px) is open on purpose and still major. Of the minors, -8, -9, -11, -12 are resolved, -13 in part, -10 and -14 open as intended. Regression pass: the indicator in LTR and RTL, scrolling lists, programmatic scroll without the snap, manual-activation tab stops, hover colours, nested React Tabs, controlled React value all hold; four new findings: tabs-qa-22 (major: the Pill ring on the selected tab is the page colour, so focus reads as a pill that shrinks by 3 px), tabs-qa-23 (minor: in forced colours the Pill ring is the literal token, not HighlightText), tabs-qa-24 (improvement: a runtime direction flip leaves the indicator 140 px off until the next selection), tabs-qa-25 (improvement: the spec still says scroll-snap). 25 findings in all: 2 major open, 1 major to re-rate after the fix (tabs-qa-1 resolved as filed), minors and improvements as listed.

### Layers

| Layer | Result |
|---|---|
| 1 Static | **pass** with drift noted. `tsc --noEmit` clean for core and react. Core vitest forced 17 files 1219/1219 (run 1: 15 files 1170; Avatar and Link added), React 14/14, figma 88/88. `node kindling-wip/tools/validate.mjs tabs`: spec, ac, 3 mini-logs ok; this report validated after writing. Spec against the Figma block: unchanged since run 1 (tabs-qa-19, -20); `figma.readAt` 2026-11-09T21:59:21Z against `recordedAt` 2026-11-09 (a date only), Figma not read. New drift: tabs-qa-25 (scroll-snap). |
| 2 AX tree and behaviour | **pass** for what was filed as fixed; open items unchanged. `verify-tabs-browser.mjs` 58/58 (three new cases: RTL indicator, ring on a filled Pill against its fill, a middle tab of a scrolling list clicked into view) and `verify-story-runtime.mjs` 232 entries 0 failures (both with STORYBOOK_URL=http://127.0.0.1:6114); axe 0 on all 10 stories in both modes and on 12 extra fixtures. Full AX tree from the root for every story: byte-identical to run 1 (`ax-tree-all-stories.txt`): one `tablist` per list, one `tab` node per ds-tab, one `tabpanel` named by its tab, no ancestor repeats a name. Tab and Shift+Tab path for every story and every key of a11y.keyboard: identical to run 1 (`keyboard-focus-paths.txt`). Real keys: `run2-p1.txt` (K3 and K8 still print FAIL: see the notes under tabs-qa-8; K8 printed FAIL in run 1 too and is a probe wording problem, the second Tab does land on the inner tab) and `run2-p2.txt` (D5c is tabs-qa-13). |
| 3 Visual, zoom, reflow | **fail** (tabs-qa-22; tabs-qa-6 open; tabs-qa-14 open). Overview x {light, dark} x {desktop, tablet, mobile}, Playground at 200 % and 320 px, reduced motion: `visual-*.png` (9/9 clear, no horizontal overflow, no running animation); every image looked at. Focus rings, forced colours, RTL, reflow cases, text spacing in `run2/qa-*.png`. |
| 4 Screen reader (VoiceOver, Safari + Chrome) | **not run (the caller asked for it; no tabs.sr.json scenarios exist)**. NVDA and Firefox: not run (platform). |
| 5 Live site | **not run (commit d9f08d4 is not pushed, so storybook-deploy has not run for it)** |

### Every finding of run 1, re-checked on the fixed build

| Finding | Run 1 | Run 2 | Evidence |
|---|---|---|---|
| tabs-qa-1 Pill ring 1.41:1 on the selected fill | major | **resolved as filed, but see tabs-qa-22** | ring 4.67:1 (light) and 7.68:1 (dark) against the fill (`run2-p7.txt`), yet the ring is the page colour (`run2-p14.txt`) |
| tabs-qa-2 forced colours ring = fill | major | **resolved for Line and Segmented, Pill remains (tabs-qa-23)** | `run2-p7.txt` FC lines: outline rgb(255, 255, 255) on Highlight for Line and Segmented, rgb(249, 250, 251) literal for Pill |
| tabs-qa-3 RTL indicator | major | **resolved** | `run2-p4.txt` I2, I2b, I2c all dLeft 0 / dWidth 0; `run2-p13.txt` R1 to R4; picture `run2/qa2-rtl-line-settings.png` (underline under Settings) |
| tabs-qa-4 indicator not re-placed on tab width change | major | **resolved** | `run2-p4.txt` I4, I4d, I6, I6b, I7; `run2-p4b.txt` [0,0]; `run2-p13.txt` R5 |
| tabs-qa-5 snap leaves the selected tab clipped | major | **resolved** | `run2-p5b.txt` all PASS (run 1: 41 px and 29 px clipped); `run2-p4b.txt`, `run2-p4c.txt`; `run2-p13.txt` R8 (Pill and Line, md and sm, 18 steps each); picture `run2/qa2-overflow-members-clicked.png` |
| tabs-qa-6 Segmented spills at 320 px | major | **open (on purpose, asked of Cowork)** | `run2-p8.txt` same numbers: 5 md options push the page 143 px, 3 at root font 200 % 149 px, a 30-character label 39 px; Line and Pill pass |
| tabs-qa-7 nested React Tabs | major | **resolved in React** | `run2-react19.txt` R6; plain-DOM listeners unchanged (K8) |
| tabs-qa-8 manual tab stop | minor | **resolved** | `run2-p1.txt` K3; `run2-p13.txt` R9, R10 |
| tabs-qa-9 arrows from a disabled tab | minor | **resolved** | `run2-p1.txt` K5, K5b; `run2-p13.txt` R7 (RTL, one enabled tab, a single tab) |
| tabs-qa-10 panel tab-stop detection | minor | **open (not claimed)** | `run2-p2.txt` D9 series, `run2-react19.txt` R9 identical |
| tabs-qa-11 hover colour on the selected tab | minor | **resolved** | `run2-p6.txt`, `run2-p13.txt` R11 |
| tabs-qa-12 hidden panel under `display: flex` | minor | **resolved** | `run2-p2.txt` D10 |
| tabs-qa-13 authoring edge cases | minor | **partly resolved** | (a) dangling aria-labelledby fixed (D2, D2b, R6); (b) to (d) unchanged |
| tabs-qa-14 no 44 px touch target | minor | **open (asked of Cowork)** | `run2-p9.txt` heights unchanged |
| tabs-qa-15, -16, -17, -18 | improvement | **open** | unchanged; -17: `run2-react19.txt` R3 |
| tabs-qa-19, -20 | improvement | **open** | spec drift and the block's duplicate `children` key, Figma-side |
| tabs-qa-21 coverage gaps | improvement | **partly addressed** | three cases added to the battery; the ring-against-page check is missing, which is how tabs-qa-22 got through |

### The regression pass, as asked

| Area | Result |
|---|---|
| Indicator LTR | exact (dLeft 0, dWidth 0) for every tab, in a 560 px list and in a scrolling 300 px list, scrolled by the program or by the user, after size, variant, root font and container changes, in a hidden container and in `<details>` (`run2-p4.txt` I1 to I10). The first placement still does not slide, later ones slide 0.12 s. |
| Indicator RTL | exact on the document, a wrapper, the element itself, at load, after a click, scrolled, resized, after a longer label, after a reparent (`run2-p4.txt`, `run2-p13.txt` R1, R2, R4, R5). Direction flipped at runtime: stale until the next selection (tabs-qa-24). |
| Scrolling lists, no snap | every tab ends fully in view by mouse and key in LTR and RTL (`run2-p5b.txt`, `run2-p4b.txt`, `run2-p13.txt` R8); End and Home reach the ends; a touch swipe scrolls and selects nothing, a tap selects; reduced motion jumps in one step (`run2-p5.txt` S1, S3). A swipe or wheel rests on any pixel (spec says snap: tabs-qa-25). |
| Manual activation | arrows move focus only; Tab goes to the panel; Shift+Tab and Tab from the page land on the selected tab; Enter and Space select and fire once; after Enter the new selection is the stop; leaving by a click elsewhere returns the stop (`run2-p1.txt` K3, `run2-p13.txt` R9). Automatic mode unchanged (R10). Nested tablists: keys do not leak, one stop each (K8). |
| Hover | selected tab keeps its colour in all looks and modes; unselected tabs still change; Pill fill rules and disabled tabs unchanged (`run2-p6.txt`, 30 PASS). |
| Roving and arrows | holds (K2: nine events for nine moves, wrap, Home, End, disabled skipped, ArrowLeft and ArrowRight mirrored in RTL). |
| React 19 | controlled value follows both ways and does not echo (R1, R2); StrictMode and production: one onDsChange per click or key (R4, R4b); conditional tabs (R5); nested no longer reaches the outer handler (R6); uncontrolled (R7); props (R8). A ref and a callback ref on `<Tabs>` give the ds-tabs element, a click calls onDsChange once with the controlled value following (throwaway entry, not kept). Divergence with a rejecting handler remains (R3, tabs-qa-17). |
| Reflow | Line and Pill pass at 320 px and root font 200 %; Segmented fails as in run 1 (tabs-qa-6). Text spacing 1.4.12: no label exceeds its tab. |
| Reduced motion | indicator and tab transitions 0 s, no running animation (`visual-overview-reduced-motion.png`, `run2-p4.txt`, `run2-p5.txt` S1). |

### What I looked at in the screenshots

- `visual-overview-{light,dark}-{desktop,tablet,mobile}.png`: the looks match the block (Line baseline and 2 px underline, Pill fill, Segmented track with a bordered selected segment), disabled labels read as disabled, dark mode holds, no clipping or horizontal scroll. Anti-AI-look hits: 0.
- `run2/qa-focus-light-line-md.png`, `qa-focus-light-segmented-md.png`: a 3 px primary ring inside the tab, clearly visible.
- `run2/qa-focus-light-pill-md.png`, `qa-focus-dark-pill-md.png`, `qa-pill-selected-focus-light.png`, `-dark.png` against `-nofocus-`: the focused Pill is the unfocused one 3 px smaller with a faint hairline around it; there is no ring colour to see (tabs-qa-22).
- `run2/qa-forced-colors-pill.png`: same shape in forced colours; the ring is near-white, not a system colour (tabs-qa-23).
- `run2/qa2-rtl-line-settings.png`: the underline is under Settings in a right-to-left page. `run2/qa2-overflow-members-clicked.png`: a click on the half-hidden Members scrolls it fully in, ring-free.
- `visual-playground-320.png`, `visual-playground-zoom200.png`: no clipping, no horizontal scroll.

### Findings

- **tabs-qa-1 to -21**: as in run 1, now with a RESOLVED, PARTLY RESOLVED or OPEN note at the start of each `observed` (table above).
- **tabs-qa-22** (bug, major, a11y): Pill: the focus ring on the selected tab is the page colour (1.00:1 against the page); focus reads as the pill shrinking by 3 px.
- **tabs-qa-23** (bug, minor, a11y): Forced colours: the Pill ring on the selected tab is a literal near-white, because the Pill rule out-specifies the HighlightText rule.
- **tabs-qa-24** (improvement, visual): A direction flip at runtime leaves the Line indicator 140 px off until the next selection.
- **tabs-qa-25** (improvement, drift): The spec and block still say scroll-snap; the code has none.

### For the designer

1. tabs-qa-22: how the focus cue should read on a filled Pill: a primary/focus ring outside the fill with a gap (F13a), or the inverse ring as built but with a visible gap colour. As built, the ring is the page colour. Re-rate if you think a 3 px size change counts as visible.
2. tabs-qa-6 (unchanged): how Segmented gives way when its options do not fit (scroll, shrink and wrap, or Line). Still the one open major from run 1.
3. tabs-qa-25: scroll-snap in the block against the code without it (asked of Cowork).
4. Still open from run 1: tabs-qa-14 (44 px touch target), -15 (selected and disabled), -17 (React controlled or thin), -18 (R8 against the spec).
5. Visual acceptance of the matrix (`artifacts/visual-overview-*.png`) stays with you (DoD C36).

### What was not checked

Safari and Firefox; VoiceOver, NVDA and JAWS; the live deployed site; Figma itself (no read); Windows forced colours with real system colours (tabs-qa-23 is a reading of the CSS and of Chromium's emulation); real touch hardware; the run 1 visual matrix PNGs were overwritten by this run (the folder is git-ignored); `bun run build` and the root test run were not run by instruction.

## Run 1 · 2026-11-09 · trigger build (QA of tabs-log-1, commit 734b150, nothing pushed) · verdict fail

**Run line.** Commit 734b150 on main. The `storybook-static` already built from that code (`ds-tabs-0-x_ckQG.js` newer than every file in `packages/core/src/tabs`, `revealTab` present in the built chunk) was served by QA on port 6114 with `npx http-server storybook-static -p 6114 -s` and was not rebuilt; no root `bun run test` or `bun run build` was run. Core vitest (forced, `--no-cache`), React vitest, the figma tests and `tsc --noEmit` for core and react were run directly in their packages; the React 19 bundles for the probes were built with esbuild from the source (no Storybook build). Headless Chromium (Playwright) only: **Safari and Firefox were not run**, so the role, `aria-selected`, `aria-disabled` and `aria-controls` that `ElementInternals` sets, and the tablist-with-a-slot tree, are verified in Chromium's accessibility tree only. **VoiceOver was not started** (the caller asked for `not run`), so nothing spoke aloud and the screen was not taken. Figma was not read (the figma-desktop server refused the connection). Nothing under `packages/*`, `apps/*`, `figma/` or `kickoff/` was edited.

**Verdict: fail.** 7 major and 7 minor bugs, 7 improvements (21 findings). The keyboard model is sound in the common case: roving tabindex, Tab into the panel and back, wrap, disabled skipped, Home and End, RTL arrows, manual activation, `ds-change` once and only for the user, two tablists on one page, nested tablists (keys do not leak), tabs added, removed and re-valued, StrictMode. The majors are about what is drawn and scrolled, and one React nesting bug: the Pill focus ring is 1.41:1 on the selected tab (tabs-qa-1), the forced-colours ring is the fill colour (-2), the Line indicator is nowhere near the selected tab in right-to-left (-3) and stays behind when a tab changes width, for instance when a web font arrives (-4), the scroll snap leaves the selected tab partly clipped (-5), Segmented spills out of the page at 320 px (-6), and a nested React Tabs makes the outer one jump to its first tab (-7).

### Layers

| Layer | Result |
|---|---|
| 1 Static | **pass** with drift noted. `tsc --noEmit` clean for core and react. Core vitest forced: 15 files 1170/1170. React vitest 3 files 13/13. figma tests 80/80 (Code Connect parse and drift; the Tabs template renders the right snippet for Style, Size, Tab 4, Tab 5). `node kindling-wip/tools/validate.mjs tabs`: spec, ac (24 criteria), 1 mini-log ok; this report validated after writing. K1/K2: no literal visual value in `static styles` (only `0px`), component tokens used, no primitives. K11: every testable AC has a test carrying its id except tabs-a11y-4 (covered by the battery by name). A changeset exists (.changeset/tabs.md). Spec against the Figma block: **drift**, see tabs-qa-19 and tabs-qa-20 (the block has the key `children` twice, so strict YAML fails: "Map keys must be unique at line 16, column 1"). `figma.readAt` 2026-11-09T21:59:21Z against `recordedAt` 2026-11-09 (a date only): drift neither shown nor ruled out. |
| 2 AX tree and behaviour | **fail** (tabs-qa-7 to -13). `verify-tabs-browser.mjs` 55/55 and `verify-story-runtime.mjs` 216 entries 0 failures (both with STORYBOOK_URL=http://127.0.0.1:6114); axe 0 on all 10 stories in both modes and on 12 extra fixtures (nested, manual, disabled-selected Pill, full-width Segmented, icons, icon-only, no label; the page-level landmark, heading and region rules were switched off for the fixtures). Full AX tree from the root for every story (`ax-tree-all-stories.txt`): one `tablist` per list (named by `label`), one `tab` node per ds-tab with selected and, when disabled, `[disabled]`, one `tabpanel` named by its tab, the panel focusable only when it is the stop; no ancestor repeats a name; nothing invalid. Tab and Shift+Tab path for every story and every key of a11y.keyboard: `keyboard-focus-paths.txt`. Real keys, 60 or so cases in p1 and p2: see the table below. |
| 3 Visual, zoom, reflow | **fail** (tabs-qa-1 to -6, -14). Overview x {light, dark} x {desktop, tablet, mobile}, Playground at 200 % (640 px at 2x) and 320 px, reduced motion: `visual-*.png`, no horizontal overflow in the nine captures (the stories do not hold the failing cases); every image looked at. Focus rings, forced colours, RTL, reflow cases, text spacing 1.4.12 (labels do not exceed their tab) and the touch and hover checks are in `qa-*.png`. Reduced motion: indicator and tab transition 0 s, no running animation (`document.getAnimations()` 0), the list jumps in one step; whether a *smooth* scroll respects reduced motion could not be separated from the browser's own focus scroll in these probes. |
| 4 Screen reader (VoiceOver, Safari + Chrome) | **not run (the caller asked for it; no tabs.sr.json scenarios exist)**. NVDA and Firefox: not run (platform). |
| 5 Live site | **not run (commit 734b150 is not pushed, so storybook-deploy has not run for it)** |

### What was attacked and what held

| Area | Result |
|---|---|
| Roving tabindex, Tab / Shift+Tab | holds in automatic mode: the selected tab is the one stop, Tab goes to the panel (a tab stop when it has no focusable content) or to the control inside it, Shift+Tab returns to the selected tab (p1 K1, K1b). Manual mode: tabs-qa-8. |
| Arrows, wrap, disabled, Home / End | holds (K2: ArrowRight x4 over a disabled tab wraps, ArrowLeft wraps back, Home, End, nine events for nine moves). From a mouse-focused disabled tab: tabs-qa-9. |
| RTL arrows | holds on the document and on a wrapper with dir="rtl" (K4, K4b). The Line indicator in RTL: tabs-qa-3. |
| Manual activation | Enter and Space select, fire once, Space does not scroll, Enter on the selected fires nothing (K3). |
| `ds-change` | once per user change, `bubbles` and `composed` true, not cancelable, nothing for a click on the selected tab, a disabled tab, `value` or the attribute set from code, removal of the selected tab (K2, K5, K6, D1). Moved in the DOM three times: still once. Nested: reaches outer listeners (tabs-qa-7). |
| Selected becomes disabled / removed, unknown or disabled `value`, `value=""` | first enabled tab, `value` reflects it, silent (D1, D2, D3). A `value` set before its tab exists is kept (D4). |
| Tabs added, re-valued | an added tab is reachable by End and its panel shows (D5); odd authoring (stale labelledby, duplicates, re-valued selected tab): tabs-qa-13. |
| Two tablists, nested tablists | independent, ids unique, controls and labelledby stay inside each list (K7). Inner arrows move only the inner list; the outer panel is not a stop when it holds the inner tabs (K8). |
| ARIA wiring | role tab / tabpanel, `aria-selected`, `aria-disabled` through ElementInternals read correctly in Chromium's AX tree; `aria-controls` on the tab and `aria-labelledby` on the panel in the light DOM with generated ids; an icon is hidden from AT. Naming gaps: tabs-qa-16. |
| Indicator | first placement does not slide (0 animations), later ones do (duration/fast, easing/standard); exact in LTR for every tab, scrolled or not, after a size or variant change, a root font change, a resize, in a container hidden at load. RTL and own-size changes: tabs-qa-3, -4. |
| Overflow | scrolls without a scrollbar, a swipe scrolls and does not select, a tap selects, the last tab is reached by End. The selected tab is not always fully in view: tabs-qa-5. Segmented: tabs-qa-6. |
| Contrast | every label state (default, hover, selected, selected plus hover) is 4.5:1 or more in all three looks, both modes, composited through alpha (p6; the lowest is the selected Pill label in light at 4.67; default labels run from 6.08 on the Segmented track in light to 10.23 in dark). Selected state against neighbours: Line indicator 4.67 / 7.68, Pill fill 4.67 / 7.68, Segmented border 4.32 / 6.08 (light / dark), the fill itself 1.07 to 1.26 (the border carries it, as ruled). Disabled labels 1.92 to 2.85 (exempt; the tab carries aria-disabled, so K3 holds). Focus ring: tabs-qa-1. |
| Icons | ds-icon in the `icon` slot is 20 px at md and 16 px at sm, aria-hidden by the wrapper, takes the label colour; a tab with no icon takes no room. Icon-only tab: tabs-qa-16. |
| Zoom and text | Playground at 200 % and 320 px: fine. Text spacing 1.4.12: no label exceeds its tab. Root font 200 %: Line and Pill scroll, Segmented spills (tabs-qa-6). |
| Hover on touch | no sticky hover that matters: a tapped tab is the selected one, and the hover rules exclude disabled tabs. No `(hover: hover)` guard exists. |
| Reduced motion | indicator and colour transitions 0 s; no animation runs. |
| Forced colours | selected tab, indicator and track take system colours; disabled differs from enabled; the ring on the selected tab does not (tabs-qa-2). |
| React 19 | controlled `value` with `onDsChange` follows both ways and does not echo (R1, R2); StrictMode and the production build: one `onDsChange` per click or key (R4, R4b); conditional tabs and panels (R5); props and `fullWidth` pass through (R8); uncontrolled works (R7). Nested: tabs-qa-7. Controlled divergence: tabs-qa-17. |
| Code Connect | Tier 1 passes (parse, drift test, snippets); the snippet has no `label`, so the example tablist has no name. |

### Findings

- **tabs-qa-1** (bug, major, a11y): Pill: the focus ring on the selected tab is 1.41:1 against the fill (both modes).
- **tabs-qa-2** (bug, major, a11y): Forced colours: the ring on the selected tab is Highlight on Highlight.
- **tabs-qa-3** (bug, major, visual): Line indicator is not under the selected tab in right-to-left (about 470 px off).
- **tabs-qa-4** (bug, major, visual): Line indicator is not re-placed when a tab changes width (text, icon, a web font arriving).
- **tabs-qa-5** (bug, major, responsive): Scroll snap leaves the selected or focused tab partly clipped (up to 41 px).
- **tabs-qa-6** (bug, major, responsive): Segmented spills out of its track and the page at 320 px, at root font 200 %, with long labels.
- **tabs-qa-7** (bug, major, rule): React Tabs: an inner tablist's ds-change reaches the outer onDsChange and throws the outer to its first tab.
- **tabs-qa-8** (bug, minor, ac): Manual activation: the tab stop follows focus, not the selected tab (AC tabs-int-6).
- **tabs-qa-9** (bug, minor, ac): Arrows from a mouse-focused disabled tab go to the wrong neighbour.
- **tabs-qa-10** (bug, minor, a11y): Panel tab stop: closed selector list, not re-evaluated, counts disabled and hidden controls.
- **tabs-qa-11** (bug, minor, visual): Hover on the selected Line and Segmented tab changes its label colour (specificity).
- **tabs-qa-12** (bug, minor, ac): A page style on ds-tab-panel (display: flex or grid) shows every panel.
- **tabs-qa-13** (bug, minor, ac): Authoring edge cases: dangling aria-labelledby, duplicate values, re-valued selected tab.
- **tabs-qa-14** (bug, minor, rule): No 44 px touch target on tablet and mobile (R17 SHOULD, DoD C26).
- **tabs-qa-15** (improvement, ac): Selected-and-disabled styles are unreachable.
- **tabs-qa-16** (improvement, a11y): Naming: icon-only tab and the tablist can only be named by label.
- **tabs-qa-17** (improvement, rule): React Tabs can disagree with its controlled value; no way to refuse a switch.
- **tabs-qa-18** (improvement, rule): R8 (disabled keeps keyboard focusability) against the spec (disabled tabs are skipped).
- **tabs-qa-19** (improvement, drift): Spec drift from the Figma block (precedence, selection, children, parts).
- **tabs-qa-20** (improvement, drift): The Figma block copy has the key children twice (invalid YAML).
- **tabs-qa-21** (improvement, ux): Coverage gaps in stories and battery.

The evidence, expected behaviour, repro and fix for each are in the front matter above.

### For the designer

1. tabs-qa-6: how should Segmented give way when its options do not fit (scroll like Line and Pill, shrink and wrap the labels, or become Line)? The spec says it never scrolls and AC tabs-rsp-1 also says nothing makes the page scroll sideways; at 320 px with 5 options both cannot hold.
2. tabs-qa-1 and -2: how the focus ring should read on a filled Pill (a gap, an inverse ring, or outside the pill) and in forced colours. Also rated major; by the letter of Q7 (contrast under 3:1) the first could be a blocker.
3. tabs-qa-15: should a tab that is disabled be allowed to stay selected (the Figma Selected x Disabled cells), or should those cells go?
4. tabs-qa-18: R8 says a disabled control keeps keyboard focusability; the spec skips disabled tabs. Which wins?
5. tabs-qa-17: leave the React Tabs as a thin wrapper, or give it the controlled behaviour of the React Dialog?
6. Visual acceptance of the matrix (`artifacts/visual-overview-*.png`) stays with you (DoD C36). Looking at them: the looks match the block (Line baseline and 2 px underline, Pill fill, Segmented track with a bordered selected segment), disabled labels are readable as disabled, dark mode holds. No anti-AI-look hit (0).

### What was not checked

Safari and Firefox (ElementInternals roles and ARIA reflection, the slot inside the tablist, forced colours on Windows, real Highlight); VoiceOver, NVDA and JAWS (what is spoken, "tab 2 of 4", the panel announced by its tab); the live deployed site; Figma itself (no read: the selected Segmented border, the hover on a selected tab, the Selected x Disabled cells and the drift test's `recordedAt` are unconfirmed against Figma); real touch hardware (a CDP touch swipe and tap only); a physical high-contrast display. `bun run build` and the root test run were not run by instruction.
