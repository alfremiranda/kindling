---
component: tabs
specVersion: 0.2.0
run: 2026-11-09T22:50:00Z
trigger: build
verdict: fail
automated:
  tests: 1170/1170
  axe: 0
  contrast: fail
  tokens: pass
  modes: pass
  devices: fail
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
  - packages/core/src/tabs/artifacts/visual-overview-dark-desktop.png
  - packages/core/src/tabs/artifacts/visual-overview-dark-mobile.png
  - packages/core/src/tabs/artifacts/visual-overview-dark-tablet.png
  - packages/core/src/tabs/artifacts/visual-overview-light-desktop.png
  - packages/core/src/tabs/artifacts/visual-overview-light-mobile.png
  - packages/core/src/tabs/artifacts/visual-overview-light-tablet.png
  - packages/core/src/tabs/artifacts/visual-overview-reduced-motion.png
  - packages/core/src/tabs/artifacts/visual-playground-320.png
  - packages/core/src/tabs/artifacts/visual-playground-zoom200.png
  - packages/core/src/tabs/artifacts/visual-summary.json
  - packages/core/src/tabs/artifacts/qa-scripts/README.txt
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
    observed: "Pill, keyboard focus on the selected tab (the roving tab stop, so the tab a keyboard user lands on): outline 3px solid rgb(17, 90, 169), drawn inside the tab with offset -3px, on a fill of rgb(33, 113, 204): 1.41:1 in light. Dark: ring rgb(179, 212, 255) on fill rgb(122, 180, 254): 1.41:1. Same at md and sm (p7.mjs). Line and Segmented rings are 6.57:1 (light) and 10.81:1 (dark) against what is under them. artifacts/qa-pill-selected-focus-light.png and -dark.png: a slightly darker (light) or lighter (dark) edge band, not a ring that reads as focus. The ring is action/primary/focus on a fill of action/primary/default: the same family, with no background gap. The browser battery checks the ring width and offset, not its contrast on the fill."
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
    observed: 'forcedColors: active (Chromium emulation), Tab to the selected tab, all three looks: computed outline "3px solid rgba(5, 0, 73, 0.8)" and background-color "rgba(5, 0, 73, 0.8)" on the same element. The forced-colours block gives the selected tab `background: Highlight` and `:host(:focus-visible) { outline-color: Highlight }`, so the ring is Highlight on Highlight (p7.mjs, artifacts/qa-forced-colors-line.png, -pill.png, -segmented.png). In the emulation the ring shows only because the translucent colour is painted twice; on Windows, where Highlight is opaque, it would vanish. Not run on Windows.'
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
    observed: "Line in a right-to-left page: the sliding indicator is not under the selected tab. `.indicator` is `inset-inline-start: 0` (the right edge in RTL) and is moved with `translateX(left)` where `left` is the physical distance from the list's left edge (tabBox, ds-tabs.ts:269-275). With four tabs in a 560 px list the indicator sits 472 to 485 px to the right of the selected tab, outside the list, for every tab: select overview dLeft +472.5, activity +485.1, settings +481.1, members +472.7; the same with value=\"settings\" at load and in a scrolling list (-363 scrollLeft in RTL, dLeft +212 to +241). artifacts/qa-rtl-line.png: \"Settings\" selected with no underline anywhere; the only cue left is the darker label. The LTR reference (artifacts/qa-ltr-line-reference.png) is exact (dLeft 0, dWidth 0 for every tab, scrolled or not)."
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
    observed: "The indicator is re-placed on selection, on `value`/`variant`/`size` changes, when the host resizes, and once more in the first animation frame. It is not re-placed when a tab's own box changes. (a) The selected tab's text becomes longer: indicator 87.5 px wide under a 232.8 px tab (p4.mjs I4). (b) The text of a tab before the selected one changes: indicator 145 px left of the selected tab (I4d). (c) An icon is added to a tab: 28 px off (I6, I6b). (d) A web font arriving after first paint (FontFace added late, only the tab labels change width): indicator 48.4 px left of the tab (p4b.mjs, 0 before, -48.4 after). The host's ResizeObserver does not fire when only the tabs change width (host width is fixed), and the MutationObserver ignores text changes (ds-tabs.ts:227 filters to attribute changes on tabs and direct childList of the host). The size md to sm change, a root font-size change and container resizes do follow."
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
    observed: 'In a scrolling Line or Pill list the selected tab is not always scrolled fully into view: `scroll-snap-type: x proximity` with `scroll-snap-align: start` on every tab pulls the programmatic reveal (`scrollTo` in revealSelected) back to the nearest tab edge. 8 tabs in a 300 px list: clicking the partly visible "members" leaves scrollLeft 0 and the tab 41 px clipped; the same for ArrowRight from "settings" (automatic activation selects "members", scrollLeft 0, 41 px clipped, so its inset focus ring is cut). In a 220 px list "settings" is 29 px clipped. The same in right-to-left (41 px). With `scroll-snap-type: none` on the list, every one of those steps ends fully in view and scrollLeft is 41 and 29 (p5b.mjs, p4c.mjs). The Overflow story and the battery only check the last tab, where the target is the scroll maximum.'
    expected: "AC tabs-rsp-1: \"the selected tab is scrolled into view\". Keyboard focus must not end under the list's edge (SC 2.4.7, 2.4.11)."
    repro: 'Storybook > Molecules/Tabs > Overflow at 320 px, line list: Tab to the selected tab, then ArrowLeft until "Settings", then ArrowRight: "Members" is cut off. Or node artifacts/qa-scripts/p5b.mjs.'
    fix: 'Drop the snap (the spec says "with scroll-snap" for touch, so the designer may prefer `scroll-padding-inline` plus `mandatory` only while the finger is down), or set `scroll-snap-type: none` while a programmatic reveal runs and restore it after `scrollend`. Add a battery case that selects each tab of a scrolling list and asserts it is fully visible.'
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
    observed: 'Segmented is `overflow: visible` with `flex: none` tabs, so when the segments do not fit they spill out of the track and out of the page. The spec says 2 to 5 short options. At a 320 px viewport: 5 options at md push the page 143 px sideways, 5 at sm 64 px, 4 at md in 390 px 3 px, "overview, activity, settings" at md with the root font at 200 % 149 px; a 30-character label 39 px. In a 240 px container 3 options already stick out of the track by 11 px (the track ends under the last label). `full-width` does not help (it cannot shrink the segments). Line and Pill with long labels and 5 tabs at root font 200 % scroll inside their list and the page does not move. artifacts/qa-reflow-segmented-5-short-options-spec-2-5-md-320px-viewport.png shows "Members" cut by the viewport edge; qa-reflow-segmented-in-a-240px-card.png shows the label past the track. The Overflow story only tests 3 sm segments, which fit.'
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
    observed: "Real React 19 (development bundle; the production bundle was run for the StrictMode case), nested controlled tabs: an inner `<Tabs onDsChange>` inside a panel of an outer `<Tabs value onDsChange>`. The inner `ds-change` bubbles (composed) to the outer element and the wrapper calls the outer handler too: handlers log [\"inner onDsChange y\", \"OUTER onDsChange y target=inner currentTarget=outer\"]. The usual handler `setOuter(e.detail.value)` stores the inner's value; the outer's `value` becomes \"y\", which names no tab, so the outer falls back to its first tab: with the outer on \"activity\" (the tab holding the inner tablist) clicking an inner tab throws the user to \"overview\" and the inner tabs disappear (react.mjs R6: outer {\"value\":\"overview\"} after the click; React state \"y\"). In plain DOM the outer element's own listeners see the inner events as well (p1.mjs K8: a listener on #outer got {v:\"y\", target:\"inner\"}); core's keyboard and click handling is already correct (tabOf checks parentElement), only the event is shared. The React Dialog wrapper already filters this (`event.target !== event.currentTarget`, dialog-qa-6); the Tabs wrapper is a bare createComponent."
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
    observed: 'With activation="manual", ArrowRight moves the roving tabindex with the focus: after two ArrowRight the state is overview (selected, tabindex -1), members (not selected, tabindex 0). Tab then goes to the panel and Shift+Tab returns to "members", and Tab from the page lands on "members", the tab that is not selected and whose panel is not shown (p1.mjs K3: Tab from before lands on ds-tab[members] while value is overview). In automatic mode the selected tab is always the stop, as the AC says.'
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
    observed: 'A disabled tab can be focused with the mouse (it has tabindex -1). Arrows pressed there go to the wrong neighbour: with tabs overview, activity (disabled), settings, members, a click on "activity" then ArrowRight lands on "overview" (the first enabled tab) instead of "settings"; ArrowLeft from it goes to the last enabled tab ("members") instead of "overview" (the `at === -1` branch uses index -1 or 0 whatever the position). p1.mjs K5.'
    expected: "AC tabs-int-2: arrows move to the previous or next enabled tab from where focus is."
    repro: 'Disabled Tab story: click "Activity" (disabled), press ArrowRight.'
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
    observed: 'Whether the shown panel is a tab stop is decided by `panel.querySelector(FOCUSABLE)` (a closed selector list) and only when ds-tabs syncs. (a) Content the selector matches but the user cannot focus: a panel holding only a disabled button, a display:none button, an element in an `inert` subtree, or a `tabindex="-1"` element gets no tab stop and nothing inside is focusable: the second Tab goes from the tab to the next control after the tablist (p2.mjs D9c). (b) Focusable content the list does not name (contenteditable, details/summary, audio or video with controls) leaves tabindex=0 on the panel as well as the inner stop: two stops. (c) Content that arrives or leaves later is not noticed: a button added to a text-only panel leaves tabindex=0 (a redundant stop); the only button removed from a panel does not give it a stop (D9, D9b; in React the same, react.mjs R9). The builder listed the closed list as open.'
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
    observed: "Hovering the selected tab changes its label colour in Line and Segmented: `:host(:hover:not([disabled]))` has specificity (0,3,0) and beats `:host([selected])` (0,2,0), so the label goes from tabs/tab/foreground/selected to tabs/tab/foreground/hover: light rgb(14, 15, 17) to rgb(46, 49, 52), dark rgb(249, 250, 251) to rgb(240, 242, 243). Pill keeps its selected colour (its rule has the same specificity and comes later). Contrast stays above 4.5:1 everywhere (p6.mjs). Inconsistent between looks; the Figma Selected x hover cell was not readable (figma-desktop refused the connection)."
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
    observed: "A page style such as `ds-tab-panel { display: flex }` or `display: grid` (a normal way to lay a panel out) beats the shadow rule `:host([hidden]) { display: none }`, because outer styles win over :host rules: every panel is shown at once (p2.mjs D10: hidden=true, computed display flex). Nothing in the docs says to avoid it."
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
    observed: 'Edge cases of authoring, all in Chromium (p2.mjs): (a) removing a tab leaves its panel with `aria-labelledby` pointing at the removed id (a dangling reference; the panel is hidden so no AT reads it; with every tab removed all four panels dangle); only `aria-controls` is cleaned. (b) Two tabs with the same value: the second can never be selected (clicking it does nothing, `changed` is false), and both panels with that value are shown, the second without `aria-labelledby` and with tabindex 0 (D7). (c) Changing the `value` attribute of the selected tab, even together with its panel in the same task, silently moves the selection to the first tab, with no event (D5d, D5e). (d) A selected tab that becomes disabled or is removed moves the selection with no `ds-change`, which is the contract ("not when value is set from code") but means a controlled React `value` is left stale (react.mjs R5). No development warning for duplicates, a tab with no value or a panel with no tab.'
    expected: 'AC tabs-int-10: the selection and the panels are "put right again" after a tab is removed or re-valued; no `aria-labelledby` to a missing id (SC 4.1.2).'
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
    observed: "Tab heights at device=mobile and tablet are the desktop ones: Line and Pill 40 (md) and 32 (sm), Segmented 32 (md) and 24 (sm) (p9.mjs). There is no touch extender: Button and Switch add a transparent extender up to size/touch/target on tablet and mobile (F28); Tabs has none. All tabs meet the 24 px minimum (SC 2.5.8, Segmented sm exactly 24)."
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
    observed: 'The selected-and-disabled styles can never be seen: `pick()` only returns enabled tabs, so a tab that becomes disabled stops being selected at once (p2.mjs D1) and a `value` naming a disabled tab falls back to the first enabled one. `tabs/pill/background/disabled`, `tabs/indicator/disabled`, the Segmented muted border and the `.disabled` indicator class are dead code, yet AC tabs-bld-1 describes them ("`disabled` fill when disabled").'
    expected: Either the states are reachable (the Figma Selected x Disabled cells) or the AC and the CSS drop them.
    fix: "Designer ruling: keep the disabled tab selectable by `value` (so a pre-selected disabled tab renders), or remove the unreachable tokens from AC tabs-bld-1 and the CSS."
  - id: tabs-qa-16
    type: improvement
    category: a11y
    source: SC 4.1.2 Name, Role, Value; SC 2.5.3 Label in Name; APG tabs (the tablist is labelled)
    where:
      story: With Icons
      file: packages/core/src/tabs/ds-tab.ts:250
    observed: 'Naming gaps (p9.mjs, p12.mjs): (a) an icon-only tab (a ds-icon in the icon slot and no text) is in the AX tree as `tab [focusable]` with no name; the icon wrapper is aria-hidden; axe does not flag it; nothing warns. (b) `label` is the only way to name the tablist: `aria-label` and `aria-labelledby` on the host leave `tablist` unnamed (N2, N3 in p12), although the spec says the label is for "when no visible heading names it", which implies a heading can. A tablist with no `label` has no name and no warning.'
    expected: Every tab has a name; a tablist can be named by a visible heading or by `label`.
    fix: Development warning for a tab with no text and no aria-label, and for a tablist with neither `label` nor an association; document that icon-only tabs need `aria-label` on the ds-tab; either forward `aria-label` from the host to the inner list or state that a heading must be repeated in `label`.
  - id: tabs-qa-17
    type: improvement
    category: rule
    source: AGENTS.md R6 (React wrapper); judgement; precedent React Dialog exception (R6)
    where:
      story: Playground
      file: packages/react/src/Tabs/Tabs.tsx:11
    observed: "The React Tabs is controlled only by convention (real React 19, react.mjs): a handler that does not call setState (to refuse a switch, for example with unsaved changes) leaves React state \"activity\" while the element shows \"settings\" and then \"members\"; ds-change is not cancelable, so refusing is impossible. When React removes the selected tab (conditional rendering) the element falls back to the first tab and the app's `value` is stale (R5). StrictMode and production builds are fine: one `onDsChange` per click and per key (R4, R4b), conditional tabs and panels render, props pass through (R8), uncontrolled use works (R7)."
    expected: R6 says the wrapper is thin; the React Dialog was given a controlled exception for the same disagreement.
    fix: "Designer or Cowork ruling: leave it (Tabs selection is cheap and reversible), or make `ds-change` cancelable and give the React Tabs the Dialog's controlled behaviour."
  - id: tabs-qa-18
    type: improvement
    category: rule
    source: "AGENTS.md R8 against spec a11y.keyboard and AC tabs-int-7 (AGENTS.md section 9: two documents disagree, report both)"
    where:
      story: Disabled Tab
      file: packages/core/src/tabs/ds-tabs.ts:177
    observed: 'R8: "Disabled state MUST use aria-disabled and keep keyboard focusability." The spec (a11y.keyboard "previous / next enabled tab") and AC tabs-int-7 ("never ... focused by the keyboard") skip a disabled tab: it is not reachable with the keyboard (tabindex -1, skipped by arrows, Home and End), only with the mouse. It does carry aria-disabled (the AX tree shows `tab ... [disabled]`). APG allows either.'
    expected: A ruling on which wins. Not decided here.
    fix: "Designer: confirm the skip as a Tabs exception to R8 (and say so in the spec flags), or let arrows land on disabled tabs."
  - id: tabs-qa-19
    type: improvement
    category: drift
    source: 04 W16; 06 S3 (the spec is a parse of the 08 Spec block)
    where:
      figmaNode: 387:7586
      file: packages/core/src/tabs/tabs.spec.json
    observed: "The spec is not a clean parse of /Users/alfremiranda/Projects/kindling-wip/blocks/tabs.yaml. The block's stateModel.selection (\"exactly one selected tab (aria-selected=true, tabindex=0); all others aria-selected=false, tabindex=-1\") and stateModel.precedence ([{when: disabled, renders: \"label disabled; no hover; cannot be selected\"}]) are gone: the spec has precedence [] (the component-spec schema has no place for `selection`), yet AC tabs-int-6 cites `stateModel.selection` and AC tabs-int-7 cites `stateModel.precedence` as their source. The block's `children` (ds-tab: value, disabled, slots default and icon; ds-tab-panel: value) has no counterpart in the spec, so ds-tab's props and slots are specified nowhere; ds-tab exposes csspart `label` and `icon` that no spec part names; the spec adds the `full-width` prop (recorded in tabs-log-1). `figma.readAt` 2026-11-09T21:59:21Z against `recordedAt` 2026-11-09 in figma-properties.json: a date with no time, so drift is neither shown nor ruled out; Figma was not read (figma-desktop refused the connection)."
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
      figmaNode: 391:7848
      file: /Users/alfremiranda/Projects/kindling-wip/blocks/tabs.yaml:16
    observed: 'The Figma block copy is invalid YAML: the key `children` appears twice at the top level (line 3 `children: [<prefix>-tab, <prefix>-tab-panel]`, a tag list, and line 16 `children:` with the child definitions). A strict parse fails: "Map keys must be unique at line 16, column 1". The generator read it with duplicate keys allowed and the last one winning, so the tag list is lost; the build log records this (tabs-log-1).'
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
    observed: "Coverage gaps that let the bugs above through: the Overflow story shows Segmented with 3 sm options, which fit, so the spec's \"2 to 5\" case is never drawn at 320 px (tabs-qa-6); every tablist in the Overview and Playground has `label=\"Project\"` (six tablists with the same name on one page); the battery has no RTL indicator case, no contrast of the focus ring on a filled tab, no nested tabs, no case that selects a middle tab of a scrolling list, and its forced-colours check passed on mid-transition colours (selectedBg alpha 0.792); AC tabs-a11y-4 has no test carrying its id in tabs.test.ts (the battery covers it by name)."
    expected: A story and a check for each AC the component can fail.
    fix: Add the cases listed; label each Overview tablist by its look.
---

# Tabs: QA report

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
