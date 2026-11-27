---
component: tooltip
specVersion: 0.3.0
run: "2026-11-26T20:10:00Z"
trigger: build
verdict: fail
automated:
  tests: 1305/1305
  axe: 0
  contrast: pass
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
dod:
  - C7
  - C8
  - C15
  - C17
  - C19
  - C20
  - C21
  - C24
  - C27
  - C28
artifacts:
  - packages/core/src/tooltip/artifacts/visual-overview-light-desktop.png
  - packages/core/src/tooltip/artifacts/visual-overview-light-tablet.png
  - packages/core/src/tooltip/artifacts/visual-overview-light-mobile.png
  - packages/core/src/tooltip/artifacts/visual-overview-dark-desktop.png
  - packages/core/src/tooltip/artifacts/visual-overview-dark-tablet.png
  - packages/core/src/tooltip/artifacts/visual-overview-dark-mobile.png
  - packages/core/src/tooltip/artifacts/qa-overview-open-light-desktop.png
  - packages/core/src/tooltip/artifacts/qa-overview-open-light-mobile.png
  - packages/core/src/tooltip/artifacts/qa-overview-open-dark-desktop.png
  - packages/core/src/tooltip/artifacts/qa-overview-open-dark-tablet.png
  - packages/core/src/tooltip/artifacts/qa-overview-open-dark-mobile.png
  - packages/core/src/tooltip/artifacts/visual-playground-zoom200.png
  - packages/core/src/tooltip/artifacts/visual-playground-zoom400.png
  - packages/core/src/tooltip/artifacts/visual-playground-320.png
  - packages/core/src/tooltip/artifacts/visual-overview-reduced-motion.png
  - packages/core/src/tooltip/artifacts/qa-overview-input-tooltip-390.png
  - packages/core/src/tooltip/artifacts/qa-overview-input-tooltip-320.png
  - packages/core/src/tooltip/artifacts/qa-nte-left-320.png
  - packages/core/src/tooltip/artifacts/qa-nte-right-320.png
  - packages/core/src/tooltip/artifacts/qa-nte-topstart-1000.png
  - packages/core/src/tooltip/artifacts/qa-nte-left-1000.png
  - packages/core/src/tooltip/artifacts/qa-nte-bottomstart-1000.png
  - packages/core/src/tooltip/artifacts/qa-ring-arrow-top.png
  - packages/core/src/tooltip/artifacts/qa-ring-arrow-bottom.png
  - packages/core/src/tooltip/artifacts/qa-ring-arrow-start.png
  - packages/core/src/tooltip/artifacts/qa-ring-arrow-end.png
  - packages/core/src/tooltip/artifacts/qa-scroller-out-script.png
  - packages/core/src/tooltip/artifacts/qa-scroller-out-anchor.png
  - packages/core/src/tooltip/artifacts/qa-scroller-clipped-script.png
  - packages/core/src/tooltip/artifacts/qa-moved-trigger-script.png
  - packages/core/src/tooltip/artifacts/qa-moved-trigger-anchor.png
  - packages/core/src/tooltip/artifacts/qa-forced-colors-light-0.png
  - packages/core/src/tooltip/artifacts/qa-forced-colors-dark-3.png
  - packages/core/src/tooltip/artifacts/qa-tabs-tooltip.png
  - packages/core/src/tooltip/artifacts/qa-transform-clip.png
  - packages/core/src/tooltip/artifacts/qa-text200-overview.png
  - packages/core/src/tooltip/artifacts/qa-text-spacing-placement.png
  - packages/core/src/tooltip/artifacts/qa-docs-full.png
  - packages/core/src/tooltip/artifacts/ax-tree-all-stories.txt
  - packages/core/src/tooltip/artifacts/tooltip-battery.txt
  - packages/core/src/tooltip/artifacts/story-runtime.txt
  - packages/core/src/tooltip/artifacts/q10-mixin-compare.txt
  - packages/core/src/tooltip/artifacts/q15-field.txt
  - packages/core/src/tooltip/artifacts/q16-order.txt
  - packages/core/src/tooltip/artifacts/q2-placement.txt
  - packages/core/src/tooltip/artifacts/q3-stories-geo.txt
  - packages/core/src/tooltip/artifacts/q8-dynamic.txt
  - packages/core/src/tooltip/artifacts/q6-behaviour.txt
  - packages/core/src/tooltip/artifacts/q9-trees.txt
  - packages/core/src/tooltip/artifacts/react19.txt
  - packages/core/src/tooltip/artifacts/sr-safari-playground.txt
  - packages/core/src/tooltip/artifacts/qa-scripts/README.txt
findings:
  - id: tooltip-qa-1
    type: bug
    severity: major
    category: a11y
    source: "SC 3.3.1 Error Identification, SC 1.3.1 Info and Relationships, SC 4.1.2 Name, Role, Value"
    link: https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html
    where: { story: Overview, mode: light, device: desktop, file: packages/core/src/internal/aria-refs.ts }
    observed: "A control inside a ds-field (or any ds-input / ds-textarea / ds-select / ds-switch with an aria-description) loses that description as soon as a tooltip describes it. Full AX tree, Chromium: ds-field label=Email description='We never share it' + ds-input: textbox|Email|Helper text without a tooltip, textbox|Email|Tooltip text with one. With error='Enter a valid email' (aria-invalid=true) the node is textbox|Email|Tooltip text|inv=true: the error message is no longer exposed anywhere. Same for field+textarea, field+select, field+switch, field+checkbox, and for a ds-input with an author aria-description ('Own description from the author' becomes 'Tooltip text'). Only a checkbox's own description element survives (checkbox|Agree|Helper text of the checkbox Tooltip text). Cause: ds-field and the controls give the native element an aria-description string; once the mixin adds ariaDescribedByElements the browser uses the elements and ignores aria-description. artifacts/q15-field.txt."
    expected: "AC tooltip-a11y-3: the native element is described by the tooltip 'next to the description or label the control already gives itself'. Cowork ruling 2026-11-10 (mixin: next to what the control already gives itself). A Field-wrapped control must still say its helper text and error (SC 3.3.1)."
    repro: "Storybook iframe, body: <ds-field label='Email' description='We never share it' error='Enter a valid email'><ds-input id='c' type='email' value='x'></ds-input></ds-field><ds-tooltip for='c'>Tooltip text</ds-tooltip>; read the textbox description in the AX tree (artifacts/q15-field.txt)."
    fix: "In the mixin, when the native element carries a control-supplied aria-description and external refs exist, expose that text as an element inside the shadow root (a visually hidden span) and list it first in ariaDescribedByElements, then drop the aria-description string; restore it when the external refs go. Add a battery case: ds-field + each control + tooltip, description and error both present once."
    ac: [tooltip-a11y-3, tooltip-a11y-1]
  - id: tooltip-qa-2
    type: bug
    severity: major
    category: a11y
    source: "SC 4.1.2 Name, Role, Value"
    link: https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html
    where: { story: Playground, mode: light, device: desktop, file: packages/core/src/tooltip/ds-tooltip.ts:359 }
    observed: "If ds-tooltip is defined before the control it points at, the control never gets the description. Static HTML with <ds-button id=b>, <ds-link id=l>, <ds-input id=i> each followed by a ds-tooltip, scripts loaded tooltip first (package.json exports allow @ds/core/tooltip and @ds/core/button separately): AX button|Go| , link|Link| , textbox|n| (no description), ariaDescribedByElements length 0,0,0. Loaded controls first: button|Go|Hint for button and so on, length 1,1,1. The tooltip wires the not-yet-upgraded element through the browser's own element reflection; on upgrade the mixin's accessor takes over with an empty store, so the relationship is lost and never repaired. artifacts/q16-order.txt."
    expected: "AC tooltip-a11y-1 and -3: the ds-* trigger gets ariaDescribedByElements and forwards it to its native element, whatever the load order."
    repro: "Bundle core/tooltip and core/button separately (esbuild, scratchpad), page with the markup above, add tooltip script first, then button; read the AX tree."
    fix: "Re-run wire() when the trigger upgrades (customElements.whenDefined(trigger.localName) in attach()), or let the mixin adopt a pre-upgrade value in connectedCallback by reading Element.prototype's own accessor (Object.getOwnPropertyDescriptor(Element.prototype, 'ariaDescribedByElements').get.call(this)). Add a test that defines the tooltip first."
    ac: [tooltip-a11y-1, tooltip-a11y-3]
  - id: tooltip-qa-3
    type: bug
    severity: major
    category: responsive
    source: "SC 2.4.11 Focus Not Obscured (Minimum), AC tooltip-a11y-5, tooltip-bld-3, tooltip-bld-5"
    link: https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html
    where: { story: Overview, mode: light, device: mobile }
    observed: "When neither horizontal side has room (placement start or end, a label that is wider than the free space, narrow viewport) the bubble stays on its side, is clamped into the viewport and lies on top of its own trigger and focus ring; the arrow then reports the wrong side. Measured with CSS anchor positioning and with the script, LTR and RTL. (a) Shipped Overview story at 390 px (the mobile device of the matrix): the ds-input's end tooltip 'Shown on invoices' overlaps the input by 2410 px2 (about 21 %), 3922 px2 at 320 px; qa-overview-input-tooltip-390.png shows the bubble over the right end of the input. (b) Near The Edge at 320 px: 'Left' and 'Right' tooltips cover their whole trigger and its ring (qa-nte-left-320.png: the 'Left' button is hidden). (c) Placement story at 200 % text and 320 px: 'start' and 'end' cover 768 px2 of their button. (d) 320 x 256 (400 % zoom height) the same for Overview and Near The Edge. Systematic grid (artifacts/q2-placement.txt): 72 of 720 trigger x placement x dir x mode cases cover the trigger, all with a 240 px label at 320 px wide and start or end; none with the short label or at 1200 px."
    expected: "AC tooltip-a11y-5: the bubble is 8 px from the trigger so the ring stays visible; SC 2.4.11: the focused trigger is not entirely hidden by the tooltip; tooltip-bld-3 / -bld-5: the arrow keeps pointing at the trigger."
    repro: "Storybook › Atoms/Tooltip › Overview, viewport 390 px (Device: mobile), Tab 8 times to the Project name input. Or Near The Edge at 320 px, Tab to 'Left'."
    fix: "When the preferred axis has no room on either side, fall back to the other axis (top or bottom) before shifting (position-try-fallbacks: flip-inline, flip-block, and the same in placeByScript), or narrow the bubble to the free space. Add a battery case with a 240 px label at 320 px for start and end. Change the Overview story so the input tooltip is not 'end' at mobile widths, or let the fix above handle it."
    ac: [tooltip-a11y-5, tooltip-bld-3, tooltip-bld-5, tooltip-rsp-1]
  - id: tooltip-qa-4
    type: bug
    severity: major
    category: a11y
    source: "AC tooltip-int-1, tooltip-a11y-1"
    where: { story: Playground, mode: light, device: desktop, file: packages/core/src/tooltip/ds-tooltip.ts:319 }
    observed: "The tooltip does not follow its trigger when it is removed or replaced. (a) Hover-open, then the trigger is removed (a list row re-renders): data-shown stays true for ever, also after the pointer moves away; only Escape or another tooltip clears it (anchor and script, q8 A). (b) The trigger is replaced by a new element with the same id (React key change, real React 19 plain and StrictMode, artifacts/react19.txt R9): the new trigger has ariaDescribedByElements 0 (no description) and hovering it for 800 ms shows nothing. The MutationObserver is only used until the first trigger is found."
    expected: "AC tooltip-int-1: it closes when the pointer leaves the trigger; tooltip-a11y-1: the trigger is described; docs say the tooltip 'finds' the trigger even when it renders later."
    repro: "q8-dynamic.mjs (A); react.mjs R9 (Button key change under a Tooltip for the same id)."
    fix: "Keep the observer on the root (or on the trigger's parent) while attached: if the trigger is no longer connected, hide and detach, and resolve again when an element with that id appears. Also hide on trigger removal."
    ac: [tooltip-int-1, tooltip-a11y-1]
  - id: tooltip-qa-5
    type: bug
    severity: minor
    category: visual
    source: "AC tooltip-a11y-5, SC 2.4.11 Focus Not Obscured (Minimum)"
    where: { story: Placement, mode: light, device: desktop }
    observed: "With the arrow on (the default) the arrow tip reaches 3 px from the trigger, but the focus ring reaches 6 px (outline 3 px, offset 3 px). Measured: trigger top 96, ring 90 to 93, arrow 88 to 93 (top placement); the arrow paints a notch about 6 px wide into the full thickness of the ring on every placement. qa-ring-arrow-top.png (4x). The ring is never fully hidden, so 2.4.11 is not failed, but the AC says the ring stays fully visible and the battery only measures the bubble box."
    expected: "AC tooltip-a11y-5: the ring stays fully visible (bubble 8 px from the trigger, ring reach 6 px). With the 5 px arrow the clear gap is 3 px."
    repro: "Placement story, Tab to 'top'; zoom the ring under the arrow."
    fix: "Either measure the arrow in the offset (bubble at offset + 5, a Figma change: ask Cowork) or accept the notch and reword the AC to the bubble box; add the arrow to the battery's ring check either way."
    ac: [tooltip-a11y-5]
  - id: tooltip-qa-6
    type: bug
    severity: minor
    category: ac
    source: "AC tooltip-int-3"
    where: { story: Overview, mode: light, device: desktop, file: packages/core/src/tooltip/ds-tooltip.ts:439 }
    observed: "A mouse press into a ds-input, ds-textarea, ds-select (and a native input) opens the tooltip at once, with no delay: focus-visible matches after a mouse press on a text control, so onFocusIn accepts it. Real mouse down and up, state at 150 ms: ds-input shown=true, ds-textarea true, ds-select true, native input true; button, link, checkbox, radio, switch shown=false (they open after the normal 500 ms hover). artifacts/q6-behaviour.txt T7."
    expected: "AC tooltip-int-3: a mouse press that focuses the trigger does not open it by focus alone."
    repro: "Overview, click into the Project name input: the tooltip shows immediately."
    fix: "Remember the last input modality (pointerdown before focusin within the same task) and ignore focus that follows a pointer press; or accept it and amend the AC (the tooltip opens anyway after 500 ms of hover)."
    ac: [tooltip-int-3]
  - id: tooltip-qa-7
    type: bug
    severity: minor
    category: ac
    source: "AC tooltip-bld-3, tooltip-bld-5"
    where: { story: Playground, mode: light, device: desktop, file: packages/core/src/tooltip/ds-tooltip.ts:517 }
    observed: "In the script fallback (DsTooltip.anchorPositioning = false) the bubble is only re-placed on scroll and resize. A trigger that moves while the tooltip is open (layout change above it, an accordion, a transition) leaves the bubble where it was: trigger moved from (300,300) to (700,60): bubble centre x 350, trigger centre x 750, arrow off-centre by 400 px, bubble 200 px away. With anchor positioning the bubble follows. artifacts/q8-dynamic.txt C."
    expected: "The bubble sits tooltip/offset from the trigger and the arrow points at it (AC bld-3)."
    repro: "q8-dynamic.mjs C, script mode."
    fix: "While open, watch the trigger and the bubble with a ResizeObserver plus a requestAnimationFrame check of the trigger's rect (or IntersectionObserver), and call place() when it changed."
    ac: [tooltip-bld-3, tooltip-bld-5]
  - id: tooltip-qa-8
    type: bug
    severity: minor
    category: a11y
    source: "SC 4.1.2 Name, Role, Value (the story must not show the pattern the component warns about), K12"
    where: { story: Overview, mode: light, device: desktop, file: packages/core/src/tooltip/tooltip.stories.ts:142 }
    observed: "The Overview story writes <ds-input aria-label='Project name'> (host attribute). The full tree has a second named node: generic 'Project name' as the parent of textbox 'Project name' (ax-tree rule 2 fails: ancestor repeats the name), and ds-input logs its own warning 'aria-label / aria-labelledby on the host also names the host, a second node beside the native input'. The builder's battery does not catch it because it counts focusable nodes only. artifacts/ax-tree-all-stories.txt (overview)."
    expected: "No ancestor repeats the name of a node below it (08 §5, QA agent layer 2); stories use the documented pattern (ds-field, or the ariaLabel property)."
    repro: "Storybook › Atoms/Tooltip › Overview, read the AX tree under the field section."
    fix: "Use the ariaLabel property (`.ariaLabel=${'Project name'}`) or wrap the input in a ds-field with a label; add singleAnnouncementProblems on Overview to the battery."
    ac: [tooltip-a11y-3]
  - id: tooltip-qa-9
    type: improvement
    category: ux
    source: "judgement"
    where: { story: Icon Button, file: packages/core/src/button/ds-button.ts:312 }
    observed: "ds-button's dev warning 'an icon with no label has no accessible name - set aria-label' fires five times on the Tooltip Docs page and in Icon Button / Overview, for the pattern the Tooltip docs recommend (purpose=label names the icon-only button). The check looks at ariaLabel only, not at ariaLabelledByElements (which this commit added to every control)."
    expected: "A documented, correct use should not warn."
    fix: "In DsButton.updated(), also skip the warning when ariaLabelledByElements is set, and re-check after the tooltip has wired (microtask)."
  - id: tooltip-qa-10
    type: improvement
    category: ac
    source: "AC tooltip-a11y-3 (stories: Overview)"
    where: { story: Overview }
    observed: "The AC lists Overview as the story for all eight controls, but Overview shows Button, Link, Checkbox and Input only; Textarea, Select, Radio and Switch have no story (they are covered by the browser battery only). Also the Overview matrix shows every tooltip closed, so the visual matrix says nothing about the bubble; the open captures in artifacts/qa-overview-open-*.png were made by this run."
    expected: "AC tooltip-a11y-3 and the matrix (08 §5) show the thing under test."
    fix: "Add the four controls to Overview, or give them a 'Controls' story; make the Overview open one tooltip (open attribute) so the matrix shows a bubble."
  - id: tooltip-qa-11
    type: improvement
    category: ux
    source: "AC tooltip-int-8, judgement"
    where: { story: Playground }
    observed: "Escape on a tooltip opened with `open` hides it but leaves open=true (property and reflected attribute), so state and screen disagree; in React with open={true} the prop stays true. Reopening needs open false then true (checked, q6 T5d, react19 R13). Also: the stuck hover tooltip of tooltip-qa-4 is only closable this way."
    expected: "The reflected attribute says what is on screen."
    fix: "On Escape set this.open = false (and dispatch nothing else), or document that Escape does not change `open`."
  - id: tooltip-qa-12
    type: improvement
    category: responsive
    source: "SC 1.4.4 Resize Text, judgement"
    where: { story: Overview, device: desktop }
    observed: "tooltip/max-width is a fixed 240 px while the text scales with the root font. At 400 % text size the 240 px bubble holds about four characters per line and becomes 408 px tall, covering its trigger (Overview checkbox, 1200 px wide, bubble box 163,8 to 403,416). Fine at 200 % (q13). Separately a tooltip whose trigger scrolls out of its scroller or of the viewport stays pinned at the viewport edge with the arrow pointing at nothing (qa-scroller-out-script.png; anchor mode places it off screen and then pins it after the next resize), while its focus or hover keeps it open."
    expected: "A tooltip stays tied to its trigger (AC bld-5: the arrow keeps pointing at the trigger)."
    fix: "Make the max width scale (min(240px, 20rem) or em based, token permitting) and hide the tooltip while its trigger is fully out of view (IntersectionObserver)."
  - id: tooltip-qa-13
    type: improvement
    category: responsive
    source: "SC 1.4.10 Reflow, K12"
    where: { story: Playground, device: mobile }
    observed: "Story layouts, not the component: Playground (and Without Arrow, Icon Button) wrap the trigger in padding 56px 96px, which at 320 px leaves 128 px; the ds-button 'Share' is squeezed to a column of single letters (visual-playground-320.png, visual-playground-zoom400.png). Overview has 8 px of horizontal overflow at 320 px with 200 % text (icon row not wrapping)."
    expected: "Stories reflow at 320 px (08 §2, SC 1.4.10)."
    fix: "Use padding-inline: min(96px, 8vw) and flex-wrap on the icon row."
---

# Tooltip QA report

Run 1 · 2026-11-26 · commit 53e9512 (local, not pushed) · trigger `build` · verdict **fail**.

Run on a macOS machine with headless Chromium (Playwright) against a side build of the Storybook of 53e9512 (served on port 6112) and, for the before/after comparison of the mixin, a side build of 94db293 (port 6113). `apps/storybook/storybook-static` was not touched. VoiceOver did not start (see layer 4), so nothing was spoken aloud on this run.

## Layers

| Layer | Result |
|---|---|
| 1 Static | pass (typecheck, build and test forced with `turbo --force` on every package except the Storybook one; core 1305/1305 incl. tooltip.test.ts, react 16, theme 55, figma 92, docs-kit 24, motion 15; spec, AC and mini-log valid against the schemas; Code Connect tests pass) |
| 2 Accessibility tree and behaviour | **fail** (builder battery 45/45 and story runtime 239 entries / 0 failures pass; own probes: tooltip-qa-1, -2, -4, -6, -8) |
| 3 Visual matrix, zoom and reflow | **fail** (tooltip-qa-3 at mobile widths and 320 px; tooltip-qa-5; matrix and zoom captures made, reduced motion pass) |
| 4 Screen reader (VoiceOver, Guidepup) | not run (macOS blocked Guidepup from writing VoiceOver preferences, EPERM: `Failed to mount Guidepup preferences`; setup preference is `1` and the assets cache exists, but the process this agent runs in lacks the permission; not ours to grant. QA-owned scenarios are in artifacts/qa-scripts/tooltip.sr.json, dry run valid; log artifacts/sr-safari-playground.txt) |
| 5 Live site smoke | not run (the commit is not pushed; the deployed Storybook index.json has 232 entries and none for Tooltip) |

## What passed (checked, not assumed)

- Hover opens at about 517 ms (not at 250 ms); closes 100 ms after leaving; hoverable by a slow or one-jump move; 120 and 254 ms after a close the next opens in 4 ms, at 386 ms the 500 ms delay is back; A to B directly opens B at once and closes A in the same frame; one tooltip at a time, also with two `open`.
- Focus opens at once; a mouse press on a button, link, checkbox, radio or switch does not (exception: tooltip-qa-6); Escape closes, focus stays, the key does not reach the page while the tooltip is open (document, window and body listeners saw nothing) and does reach it afterwards; it reopens on a new hover or focus; touch tap opens nothing; the tooltip stays open for the whole time hover or focus lasts.
- Placement, flip and shift: 720 grid cases (9 trigger positions x 4 placements x LTR/RTL x anchor/script x 5 viewport and text combinations): bubble always inside the viewport with 8 px margin, arrow on the trigger's span, gap 8 px; the only failures are tooltip-qa-3. Anchor and script agree. Top layer: transformed + overflow:hidden ancestor, a trigger in a scrolling container and a trigger in a scrolling Tabs row (`ds-tab`, arrow keys to a tab that scrolls into view) all place correctly.
- Accessibility tree for a native trigger and all eight ds-* controls, `description` and `label`, open and closed: description is exposed also while closed; `label` names the control, replacing an `aria-label` (documented); one focusable named node, exactly one `tooltip` node while open; the description of a checkbox with its own helper text is `own + tooltip`. ds-avatar (role image), ds-badge and ds-icon also get the description. Tooltip and trigger in the same shadow root work; document tooltip with a shadow trigger is unsupported (documented).
- Mixin before/after: 195 stories of Button, Link, Input, Textarea, Select, Checkbox, Radio, Switch, Field, Tabs, Dialog, Card, Alert, Toast, Avatar, Badge in the 94db293 build and the 53e9512 build: the AX tree, every ds-* and native element's attributes and the aria-refs counts are identical (q10-mixin-compare.txt). Without a tooltip nothing changes; the problems are only with one (tooltip-qa-1, -2).
- Forced colours: bubble 1 px solid CanvasText-equivalent border (rgb 0,0,0), Canvas background, arrow black, in light and dark; focus ring still visible (qa-forced-colors-*). Reduced motion: animation-duration 0 s and no running animation; normal 0.12 s. Contrast 15.77:1 both modes; axe 0 on six stories x two modes (builder battery). Dark mode screenshots look right: white bubble, dark label, ring visible.
- React 19 (plain and StrictMode): mount, text change, `purpose` switch, unmount, `for` change, `open` prop all behave; no console errors (except tooltip-qa-4 b and tooltip-qa-11).
- Docs page: renders, no duplicate ids across the 21 tooltips on it, every `for` resolves; text matches the behaviour except the claims fixed by the findings (ring "never covered", "finds it even when it renders later" for a replaced trigger). Console: no errors; six warnings (tooltip-qa-8, -9).

## Notes (no action needed, recorded for context)

- `host.ariaDescribedByElements` on a ds-* control now returns null even when the host carries an `aria-describedby` attribute (the native getter returns the resolved elements). Observable API change from the mixin, nothing in the tree changes.
- ds-link without `href` renders a span, so a tooltip on it is accepted (refs 1) but nothing is described (no native element). Consistent with "not a link".
- Pointer resting in the 8 px gap, over the arrow (pointer-events none), closes the tooltip after the 100 ms grace; matches the AC.
- A tooltip with a missing or wrong `for` does nothing and says nothing (no dev warning).
- Escape is swallowed whenever any tooltip is open, including one opened by hover only while focus is elsewhere (for example in a dialog): the first Escape then only closes the tooltip. By design (1.4.13) and documented.
- In React the `for` prop is set as a property, so no `for` attribute is present on the element.
- The matrix reading: Overview shows no open tooltip; this run added open captures. Anti-AI-look (01 §4): 0 hits; the bubble is plain, inverse pair, 4 px radius, no gradient or glow.

## For the designer

1. `visual-matrix` acceptance: look at artifacts/visual-overview-*.png together with qa-overview-open-*.png; the mobile one with the input tooltip (qa-overview-input-tooltip-390.png) is the failing case of tooltip-qa-3.
2. tooltip-qa-5 is a design question: the 5 px arrow in an 8 px offset covers 3 px of the 6 px focus ring. Keep the notch, or make the offset 11 (arrow included)?
3. screen-reader: VoiceOver (Safari and Chrome) and NVDA were not run; a 5-minute pass on Playground, Icon Button and Overview, plus a ds-field with a tooltip (tooltip-qa-1), is still open.

Scripts and raw outputs: artifacts/qa-scripts/ (q1 to q16, react entry, README) and artifacts/q*.txt.
