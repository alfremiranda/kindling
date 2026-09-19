---
component: button
spec: button.spec.json
specVersion: 0.2.0
generated: "2026-09-19"
sections: [building, interaction, transition, responsive, accessibility, content, composition]
counts: { total: 43, testable: 36, manual: 7 }
criteria:
  - { id: button-bld-1, section: building, title: "renders every matrix cell from tokens", given: "variant ∈ {primary, secondary, outline, ghost, danger}, size ∈ {sm, md, lg}, state ∈ {default, hover, focus, active, disabled, loading}, mode ∈ {light, dark}", when: "the button is rendered", then: "`background`, `foreground` and `border` equal `button/<property>/<variant>/<state>`", source: "matrix · tokens · 05 F3", testable: true, stories: [Overview], parameters: { variant: [primary, secondary, outline, ghost, danger], size: [sm, md, lg], state: [default, hover, focus, active, disabled, loading], mode: [light, dark] } }
  - { id: button-bld-2, section: building, title: "sm dimensions come from tokens", given: "size = sm", when: "the button is rendered", then: "`min-height` is `size/component/sm`, inline padding is `spacing/inline/md` and the gap is `spacing/inline/xs`", source: "tokens · 05 F3", testable: true, stories: [Small] }
  - { id: button-bld-3, section: building, title: "md dimensions come from tokens", given: "size = md", when: "the button is rendered", then: "`min-height` is `size/component/md`, inline padding is `spacing/inline/lg` and the gap is `spacing/inline/sm`", source: "tokens · 05 F3", testable: true, stories: [Medium] }
  - { id: button-bld-4, section: building, title: "lg dimensions come from tokens", given: "size = lg", when: "the button is rendered", then: "`min-height` is `size/component/lg`, inline padding is `spacing/inline/xl` and the gap is `spacing/inline/sm`", source: "tokens · 05 F3", testable: true, stories: [Large] }
  - { id: button-bld-5, section: building, title: "defaults with no props", given: "no props given", when: "the button is rendered", then: "`variant` is `primary`, `size` is `md`, `type` is `button` and `disabled`, `loading`, `leading-icon`, `trailing-icon` and `full-width` are all false", source: "props[].default", testable: true, stories: [Playground] }
  - { id: button-bld-6, section: building, title: "full-width fills the inline axis", given: "`full-width` is true, then false", when: "the button is rendered in a container", then: "the button fills the container's inline axis when true and hugs its content when false", source: "props[full-width]", testable: true, stories: ["Full Width"] }
  - { id: button-bld-7, section: building, title: "leading slot reveals by its boolean", given: "`leading-icon` true, then false", when: "the button is rendered", then: "the `leading` slot renders when true and no wrapper or gap is reserved when false; the icon is sized by `size/icon/<size>`", source: "parts[leading] · slots", testable: true, stories: ["With Leading Icon", "With Both Icons"] }
  - { id: button-bld-8, section: building, title: "trailing slot reveals by its boolean", given: "`trailing-icon` true, then false", when: "the button is rendered", then: "the `trailing` slot renders when true and no wrapper or gap is reserved when false; the icon is sized by `size/icon/<size>`", source: "parts[trailing] · slots", testable: true, stories: ["With Trailing Icon", "With Both Icons"] }
  - { id: button-int-1, section: interaction, title: "hover applies the hover tokens", given: "a default button", when: "the pointer is over it", then: "`background`, `foreground` and `border` resolve to `button/<property>/<variant>/hover`", source: "stateModel.variant", testable: true, stories: [Hover] }
  - { id: button-int-2, section: interaction, title: "keyboard focus applies the focus tokens and ring", given: "a default button", when: "it receives keyboard focus (`:focus-visible`, not a mouse click)", then: "the focus tokens apply and the double ring of 05 F13a is drawn", source: "stateModel.variant · a11y.focus", testable: true, stories: [Focus], wcag: ["2.4.7"] }
  - { id: button-int-3, section: interaction, title: "active applies the active tokens", given: "a default button", when: "the pointer is down, or Enter or Space is held", then: "`background`, `foreground` and `border` resolve to `button/<property>/<variant>/active`", source: "stateModel.variant", testable: true, stories: [Active] }
  - { id: button-int-4, section: interaction, title: "disabled applies the disabled tokens", given: "`disabled` is true", when: "the button is rendered", then: "the disabled tokens apply and `aria-disabled=\"true\"` is set", source: "stateModel.variant · props[disabled]", testable: true, stories: [Disabled], wcag: ["4.1.2"] }
  - { id: button-int-5, section: interaction, title: "loading applies the loading tokens and spinner", given: "`loading` is true", when: "the button is rendered", then: "the loading tokens apply, `aria-busy=\"true\"` is set and the spinner is shown", source: "stateModel.variant · props[loading]", testable: true, stories: [Loading], wcag: ["4.1.2"] }
  - { id: button-int-6, section: interaction, title: "Enter and Space activate", given: "a focused, enabled button", when: "Enter, then Space, is pressed", then: "the button is activated each time", source: "a11y.keyboard", testable: false, manual: "Tab to the button in the Playground story and press Enter, then Space; each dispatches one `ds-click` (watch the Actions panel or the console). The inner element is a native `<button>`, so the browser owns this; it was confirmed in Chromium during Build (see button.qa.md).", stories: [Playground], wcag: ["2.1.1"] }
  - { id: button-int-7, section: interaction, title: "one tab stop", given: "a page with the button", when: "Tab is pressed from the previous control", then: "focus lands on the button once and Shift+Tab leaves it; it is a single tab stop", source: "a11y.focus.model", testable: false, manual: "Tab through the Playground story: focus lands on the button exactly once. The host carries no `tabindex` and `delegatesFocus` hands focus to the inner `<button>` (R7); confirmed in Chromium during Build (see button.qa.md).", stories: [Playground], wcag: ["2.1.1"] }
  - { id: button-int-8, section: interaction, title: "ds-click on activation", given: "an enabled, non-loading button", when: "it is activated", then: "`ds-click` is dispatched once, and it bubbles and is composed", source: "events[ds-click]", testable: true, stories: [Playground] }
  - { id: button-int-9, section: interaction, title: "no ds-click while disabled or loading", given: "`disabled` or `loading` is true", when: "the button is activated", then: "no `ds-click` is dispatched and no native click reaches the host", source: "events[ds-click] · R8", testable: true, stories: [Disabled, Loading] }
  - { id: button-int-10, section: interaction, title: "disabled keeps keyboard focus", given: "`disabled` is true", when: "the button receives keyboard focus", then: "focus is received and `aria-disabled=\"true\"` is exposed; the `disabled` attribute is never used (R8)", source: "a11y.states · 05 R8", testable: true, stories: [Disabled], wcag: ["2.1.1", "4.1.2"] }
  - { id: button-int-11, section: interaction, title: "loading swaps or prepends the spinner", given: "`loading` is true, with `leading-icon` true, then false", when: "the button is rendered", then: "the spinner replaces the leading slot when `leading-icon` is true and is prepended when it is false; the label and trailing slot stay", source: "stateModel.precedence[0]", testable: true, stories: [Loading, "With Leading Icon"] }
  - { id: button-int-12, section: interaction, title: "disabled wins over loading", given: "`disabled` and `loading` are both true", when: "the button is rendered", then: "the disabled tokens apply while `aria-disabled` and `aria-busy` both stay true", source: "stateModel.precedence[1]", testable: true, stories: ["Disabled Loading"] }
  - { id: button-trn-1, section: transition, title: "hover transition", given: "a default button", when: "it changes to hover", then: "`background`, `foreground` and `border` transition with `duration/fast` and `easing/standard`", source: "motion[0] · 09 M1", testable: true, stories: [Hover] }
  - { id: button-trn-2, section: transition, title: "active transition", given: "a default button", when: "it changes to active", then: "the transition uses `duration/instant`", source: "motion[1] · 09 M19", testable: true, stories: [Active] }
  - { id: button-trn-3, section: transition, title: "reduced motion", given: "`prefers-reduced-motion: reduce` is set", when: "any state change or the spinner runs", then: "hover and active transitions resolve to `duration/instant` and the spinner stops (`duration/loop` resolves to the `reduced` value)", source: "a11y.reducedMotion · 09 M4", testable: true, stories: [Loading, Hover], wcag: ["2.3.3"] }
  - { id: button-rsp-1, section: responsive, title: "no per-device differences", given: "n/a", when: "n/a", then: "Not applicable — no per-device differences are documented", source: "responsive", testable: false, manual: "Not applicable — the block documents no per-device differences; the only device-dependent rule is the hit-area extender, covered by button-rsp-2.", stories: [Overview], notApplicable: true }
  - { id: button-rsp-2, section: responsive, title: "hit area reaches the touch target", given: "tablet or mobile, size = sm or md", when: "the button is rendered", then: "a transparent extender lifts the hit area to `size/touch/target` while the visual size stays `size/component/<size>`", source: "a11y.targetSize · 05 F28", testable: true, stories: [Small, Medium], wcag: ["2.5.8"] }
  - { id: button-a11y-1, section: accessibility, title: "role and accessible name", given: "a button with a label", when: "it is rendered", then: "the role is `button` from a native `<button>` with no role attribute, and the accessible name is the label", source: "a11y.role · a11y.accessibleName · SC 4.1.2", testable: true, stories: [Playground], wcag: ["4.1.2"] }
  - { id: button-a11y-2, section: accessibility, title: "ARIA states", given: "`disabled`, then `loading`", when: "the button is rendered", then: "`aria-disabled=\"true\"` reflects disabled, and `aria-busy=\"true\"` reflects loading with the spinner `aria-hidden`", source: "a11y.states · SC 4.1.2", testable: true, stories: [Disabled, Loading], wcag: ["4.1.2"] }
  - { id: button-a11y-3, section: accessibility, title: "contrast in every variant and state", given: "mode ∈ {light, dark}, every variant, every state except disabled", when: "the button is rendered", then: "the label is ≥ 4.5:1 against its fill and any visible border is ≥ 3:1, with alpha composited over `background/default` (F16b)", source: "tokens · SC 1.4.3 · SC 1.4.11", testable: true, stories: [Overview], wcag: ["1.4.3", "1.4.11"], parameters: { mode: [light, dark] } }
  - { id: button-a11y-4, section: accessibility, title: "focus ring contrast", given: "mode ∈ {light, dark}, keyboard focus", when: "the button is focused", then: "the ring is `size/border/focus` in `color/action/primary/focus`, offset by a gap of the same width, and is ≥ 3:1 against `background/default`", source: "a11y.focus.ring · 05 F13a · SC 2.4.7 · SC 2.4.11", testable: true, stories: [Focus], wcag: ["2.4.7", "2.4.11"], parameters: { mode: [light, dark] } }
  - { id: button-a11y-5, section: accessibility, title: "target size", given: "every size, every device", when: "the button is rendered", then: "the target is at least 24×24 CSS px", source: "a11y.targetSize · SC 2.5.8", testable: true, stories: [Small, Medium, Large], wcag: ["2.5.8"] }
  - { id: button-a11y-6, section: accessibility, title: "zoom and reflow", given: "200 % zoom, or a 320 px wide viewport", when: "the button is rendered in the Playground", then: "no content or functionality is lost", source: "SC 1.4.4 · SC 1.4.10", testable: false, manual: "Open the Playground and Full Width stories at 200 % browser zoom and at a 320 px viewport: the label stays fully readable and the button stays operable. In Build this was checked in Chromium as a viewport-width equivalent (200 % zoom of a 1280 px window is a 640 px viewport): the Overview story has no horizontal overflow at 320 px and at 640 px (see button.qa.md). A real 200 % zoom in a browser window is left to the designer.", stories: [Playground, "Full Width"], wcag: ["1.4.4", "1.4.10"] }
  - { id: button-a11y-7, section: accessibility, title: "zero axe violations", given: "every story", when: "it is audited with axe", then: "zero violations are reported", source: "axe", testable: true, stories: [Overview] }
  - { id: button-a11y-8, section: accessibility, title: "reduced motion line holds", given: "`prefers-reduced-motion: reduce`", when: "hover, active or loading occurs", then: "hover and active transitions drop to `duration/instant` and the spinner stops", source: "a11y.reducedMotion · SC 2.3.3", testable: true, stories: [Loading], wcag: ["2.3.3"] }
  - { id: button-cnt-1, section: content, title: "a long label never overflows", given: "a label far longer than the container", when: "the button is rendered in a narrow container", then: "the label wraps inside the button and never overflows it", source: "content.note", testable: false, manual: "Put a 60-character label in the Playground story inside a 200 px container: the text wraps within the button and does not spill past its border. Confirmed in Chromium during Build (see button.qa.md); happy-dom has no layout engine to assert this.", stories: [Playground, "Full Width"] }
  - { id: button-cnt-2, section: content, title: "icon without a label needs aria-label", given: "no label and an icon slot is filled", when: "the button is rendered", then: "an `aria-label` is required and a dev warning is logged without it", source: "a11y.accessibleName", testable: true, stories: ["With Leading Icon"], wcag: ["4.1.2"] }
  - { id: button-cnt-3, section: content, title: "right-to-left", given: "n/a", when: "n/a", then: "Not applicable — the block declares no rtl rule", source: "content.rtl", testable: false, manual: "Not applicable — the block declares no `content.rtl` (content.budget and content.rtl left out by decision). Whether leading and trailing icons should swap under `dir=\"rtl\"` is an open question, logged in CHANGELOG.md.", stories: [Overview], notApplicable: true }
  - { id: button-cmp-1, section: composition, title: "public parts are addressable", given: "the button is rendered", when: "a consumer targets its parts", then: "`root` and `label` are exposed as `::part()` names and `leading` and `trailing` as named slots; `spinner` is internal and not exposed", source: "parts[]", testable: true, stories: ["With Both Icons"] }
  - { id: button-cmp-2, section: composition, title: "renders a native button with slots", given: "a label and both icon booleans true", when: "the button is rendered", then: "a `<button part=\"root\">` holds the label in the default slot and the `leading` and `trailing` slots reveal by their booleans", source: "behavior[0]", testable: true, stories: ["With Both Icons"] }
  - { id: button-cmp-3, section: composition, title: "states are CSS, not a prop", given: "a rendered button", when: "its element API is inspected", then: "no `state` property exists and hover, active and focus are `:hover`, `:active` and `:focus-visible` rules on the inner button", source: "behavior[1]", testable: true, stories: [Overview] }
  - { id: button-cmp-4, section: composition, title: "loading keeps the label and the width", given: "`loading` is true", when: "the button is rendered", then: "the label stays rendered while `aria-busy` is set, the leading slot is swapped for the spinner, and the button is exactly as wide as when idle, with or without a leading icon", source: "behavior[2]", testable: true, stories: [Loading] }
  - { id: button-cmp-5, section: composition, title: "disabled behaviour", given: "`disabled` is true", when: "the button is focused and activated", then: "it keeps keyboard focus, blocks activation and events, and shows `button/foreground/<variant>/disabled` on neutral fills", source: "behavior[3]", testable: true, stories: [Disabled] }
  - { id: button-cmp-6, section: composition, title: "full-width sets display and width", given: "`full-width` is true", when: "the button is rendered", then: "the host is `display: flex` with `width: 100%`", source: "behavior[4]", testable: true, stories: ["Full Width"] }
  - { id: button-cmp-7, section: composition, title: "no parent component", given: "n/a", when: "n/a", then: "Not applicable — no parent component is declared", source: "layer", testable: false, manual: "Not applicable — the spec declares no parent component (layer = atom).", stories: [Overview], notApplicable: true }
---

### button-bld-1 — renders every matrix cell from tokens
Given variant ∈ {primary, secondary, outline, ghost, danger}, size ∈ {sm, md, lg}, state ∈ {default, hover, focus, active, disabled, loading}, mode ∈ {light, dark}
When the button is rendered
Then `background`, `foreground` and `border` equal `button/<property>/<variant>/<state>`
- source: matrix · tokens · 05 F3
- testable: true
- stories: [Overview]

### button-bld-2 — sm dimensions come from tokens
Given size = sm
When the button is rendered
Then `min-height` is `size/component/sm`, inline padding is `spacing/inline/md` and the gap is `spacing/inline/xs`
- source: tokens · 05 F3
- testable: true
- stories: [Small]

### button-bld-3 — md dimensions come from tokens
Given size = md
When the button is rendered
Then `min-height` is `size/component/md`, inline padding is `spacing/inline/lg` and the gap is `spacing/inline/sm`
- source: tokens · 05 F3
- testable: true
- stories: [Medium]

### button-bld-4 — lg dimensions come from tokens
Given size = lg
When the button is rendered
Then `min-height` is `size/component/lg`, inline padding is `spacing/inline/xl` and the gap is `spacing/inline/sm`
- source: tokens · 05 F3
- testable: true
- stories: [Large]

### button-bld-5 — defaults with no props
Given no props given
When the button is rendered
Then `variant` is `primary`, `size` is `md`, `type` is `button` and `disabled`, `loading`, `leading-icon`, `trailing-icon` and `full-width` are all false
- source: props[].default
- testable: true
- stories: [Playground]

### button-bld-6 — full-width fills the inline axis
Given `full-width` is true, then false
When the button is rendered in a container
Then the button fills the container's inline axis when true and hugs its content when false
- source: props[full-width]
- testable: true
- stories: [Full Width]

### button-bld-7 — leading slot reveals by its boolean
Given `leading-icon` true, then false
When the button is rendered
Then the `leading` slot renders when true and no wrapper or gap is reserved when false; the icon is sized by `size/icon/<size>`
- source: parts[leading] · slots
- testable: true
- stories: [With Leading Icon, With Both Icons]

### button-bld-8 — trailing slot reveals by its boolean
Given `trailing-icon` true, then false
When the button is rendered
Then the `trailing` slot renders when true and no wrapper or gap is reserved when false; the icon is sized by `size/icon/<size>`
- source: parts[trailing] · slots
- testable: true
- stories: [With Trailing Icon, With Both Icons]

### button-int-1 — hover applies the hover tokens
Given a default button
When the pointer is over it
Then `background`, `foreground` and `border` resolve to `button/<property>/<variant>/hover`
- source: stateModel.variant
- testable: true
- stories: [Hover]

### button-int-2 — keyboard focus applies the focus tokens and ring
Given a default button
When it receives keyboard focus (`:focus-visible`, not a mouse click)
Then the focus tokens apply and the double ring of 05 F13a is drawn
- source: stateModel.variant · a11y.focus
- testable: true
- stories: [Focus]
- wcag: 2.4.7

### button-int-3 — active applies the active tokens
Given a default button
When the pointer is down, or Enter or Space is held
Then `background`, `foreground` and `border` resolve to `button/<property>/<variant>/active`
- source: stateModel.variant
- testable: true
- stories: [Active]

### button-int-4 — disabled applies the disabled tokens
Given `disabled` is true
When the button is rendered
Then the disabled tokens apply and `aria-disabled="true"` is set
- source: stateModel.variant · props[disabled]
- testable: true
- stories: [Disabled]
- wcag: 4.1.2

### button-int-5 — loading applies the loading tokens and spinner
Given `loading` is true
When the button is rendered
Then the loading tokens apply, `aria-busy="true"` is set and the spinner is shown
- source: stateModel.variant · props[loading]
- testable: true
- stories: [Loading]
- wcag: 4.1.2

### button-int-6 — Enter and Space activate
Given a focused, enabled button
When Enter, then Space, is pressed
Then the button is activated each time
- source: a11y.keyboard
- testable: false
- manual: Tab to the button in the Playground story and press Enter, then Space; each dispatches one `ds-click` (watch the Actions panel or the console). The inner element is a native `<button>`, so the browser owns this; it was confirmed in Chromium during Build (see button.qa.md).
- stories: [Playground]
- wcag: 2.1.1

### button-int-7 — one tab stop
Given a page with the button
When Tab is pressed from the previous control
Then focus lands on the button once and Shift+Tab leaves it; it is a single tab stop
- source: a11y.focus.model
- testable: false
- manual: Tab through the Playground story: focus lands on the button exactly once. The host carries no `tabindex` and `delegatesFocus` hands focus to the inner `<button>` (R7); confirmed in Chromium during Build (see button.qa.md).
- stories: [Playground]
- wcag: 2.1.1

### button-int-8 — ds-click on activation
Given an enabled, non-loading button
When it is activated
Then `ds-click` is dispatched once, and it bubbles and is composed
- source: events[ds-click]
- testable: true
- stories: [Playground]

### button-int-9 — no ds-click while disabled or loading
Given `disabled` or `loading` is true
When the button is activated
Then no `ds-click` is dispatched and no native click reaches the host
- source: events[ds-click] · R8
- testable: true
- stories: [Disabled, Loading]

### button-int-10 — disabled keeps keyboard focus
Given `disabled` is true
When the button receives keyboard focus
Then focus is received and `aria-disabled="true"` is exposed; the `disabled` attribute is never used (R8)
- source: a11y.states · 05 R8
- testable: true
- stories: [Disabled]
- wcag: 2.1.1, 4.1.2

### button-int-11 — loading swaps or prepends the spinner
Given `loading` is true, with `leading-icon` true, then false
When the button is rendered
Then the spinner replaces the leading slot when `leading-icon` is true and is prepended when it is false; the label and trailing slot stay
- source: stateModel.precedence[0]
- testable: true
- stories: [Loading, With Leading Icon]

### button-int-12 — disabled wins over loading
Given `disabled` and `loading` are both true
When the button is rendered
Then the disabled tokens apply while `aria-disabled` and `aria-busy` both stay true
- source: stateModel.precedence[1]
- testable: true
- stories: [Disabled Loading]

### button-trn-1 — hover transition
Given a default button
When it changes to hover
Then `background`, `foreground` and `border` transition with `duration/fast` and `easing/standard`
- source: motion[0] · 09 M1
- testable: true
- stories: [Hover]

### button-trn-2 — active transition
Given a default button
When it changes to active
Then the transition uses `duration/instant`
- source: motion[1] · 09 M19
- testable: true
- stories: [Active]

### button-trn-3 — reduced motion
Given `prefers-reduced-motion: reduce` is set
When any state change or the spinner runs
Then hover and active transitions resolve to `duration/instant` and the spinner stops (`duration/loop` resolves to the `reduced` value)
- source: a11y.reducedMotion · 09 M4
- testable: true
- stories: [Loading, Hover]
- wcag: 2.3.3

### button-rsp-1 — no per-device differences
Not applicable — the block documents no per-device differences; the only device-dependent rule is the hit-area extender, covered by button-rsp-2.
- source: responsive
- testable: false
- manual: Not applicable — the block documents no per-device differences; the only device-dependent rule is the hit-area extender, covered by button-rsp-2.
- stories: [Overview]

### button-rsp-2 — hit area reaches the touch target
Given tablet or mobile, size = sm or md
When the button is rendered
Then a transparent extender lifts the hit area to `size/touch/target` while the visual size stays `size/component/<size>`
- source: a11y.targetSize · 05 F28
- testable: true
- stories: [Small, Medium]
- wcag: 2.5.8

### button-a11y-1 — role and accessible name
Given a button with a label
When it is rendered
Then the role is `button` from a native `<button>` with no role attribute, and the accessible name is the label
- source: a11y.role · a11y.accessibleName · SC 4.1.2
- testable: true
- stories: [Playground]
- wcag: 4.1.2

### button-a11y-2 — ARIA states
Given `disabled`, then `loading`
When the button is rendered
Then `aria-disabled="true"` reflects disabled, and `aria-busy="true"` reflects loading with the spinner `aria-hidden`
- source: a11y.states · SC 4.1.2
- testable: true
- stories: [Disabled, Loading]
- wcag: 4.1.2

### button-a11y-3 — contrast in every variant and state
Given mode ∈ {light, dark}, every variant, every state except disabled
When the button is rendered
Then the label is ≥ 4.5:1 against its fill and any visible border is ≥ 3:1, with alpha composited over `background/default` (F16b)
- source: tokens · SC 1.4.3 · SC 1.4.11
- testable: true
- stories: [Overview]
- wcag: 1.4.3, 1.4.11

### button-a11y-4 — focus ring contrast
Given mode ∈ {light, dark}, keyboard focus
When the button is focused
Then the ring is `size/border/focus` in `color/action/primary/focus`, offset by a gap of the same width, and is ≥ 3:1 against `background/default`
- source: a11y.focus.ring · 05 F13a · SC 2.4.7 · SC 2.4.11
- testable: true
- stories: [Focus]
- wcag: 2.4.7, 2.4.11

### button-a11y-5 — target size
Given every size, every device
When the button is rendered
Then the target is at least 24×24 CSS px
- source: a11y.targetSize · SC 2.5.8
- testable: true
- stories: [Small, Medium, Large]
- wcag: 2.5.8

### button-a11y-6 — zoom and reflow
Given 200 % zoom, or a 320 px wide viewport
When the button is rendered in the Playground
Then no content or functionality is lost
- source: SC 1.4.4 · SC 1.4.10
- testable: false
- manual: Open the Playground and Full Width stories at 200 % browser zoom and at a 320 px viewport: the label stays fully readable and the button stays operable. In Build this was checked in Chromium as a viewport-width equivalent (200 % zoom of a 1280 px window is a 640 px viewport): the Overview story has no horizontal overflow at 320 px and at 640 px (see button.qa.md). A real 200 % zoom in a browser window is left to the designer.
- stories: [Playground, Full Width]
- wcag: 1.4.4, 1.4.10

### button-a11y-7 — zero axe violations
Given every story
When it is audited with axe
Then zero violations are reported
- source: axe
- testable: true
- stories: [Overview]

### button-a11y-8 — reduced motion line holds
Given `prefers-reduced-motion: reduce`
When hover, active or loading occurs
Then hover and active transitions drop to `duration/instant` and the spinner stops
- source: a11y.reducedMotion · SC 2.3.3
- testable: true
- stories: [Loading]
- wcag: 2.3.3

### button-cnt-1 — a long label never overflows
Given a label far longer than the container
When the button is rendered in a narrow container
Then the label wraps inside the button and never overflows it
- source: content.note
- testable: false
- manual: Put a 60-character label in the Playground story inside a 200 px container: the text wraps within the button and does not spill past its border. Confirmed in Chromium during Build (see button.qa.md); happy-dom has no layout engine to assert this.
- stories: [Playground, Full Width]

### button-cnt-2 — icon without a label needs aria-label
Given no label and an icon slot is filled
When the button is rendered
Then an `aria-label` is required and a dev warning is logged without it
- source: a11y.accessibleName
- testable: true
- stories: [With Leading Icon]
- wcag: 4.1.2

### button-cnt-3 — right-to-left
Not applicable — the block declares no `content.rtl` (content.budget and content.rtl left out by decision). Whether leading and trailing icons should swap under `dir="rtl"` is an open question, logged in CHANGELOG.md.
- source: content.rtl
- testable: false
- manual: Not applicable — the block declares no `content.rtl` (content.budget and content.rtl left out by decision). Whether leading and trailing icons should swap under `dir="rtl"` is an open question, logged in CHANGELOG.md.
- stories: [Overview]

### button-cmp-1 — public parts are addressable
Given the button is rendered
When a consumer targets its parts
Then `root` and `label` are exposed as `::part()` names and `leading` and `trailing` as named slots; `spinner` is internal and not exposed
- source: parts[]
- testable: true
- stories: [With Both Icons]

### button-cmp-2 — renders a native button with slots
Given a label and both icon booleans true
When the button is rendered
Then a `<button part="root">` holds the label in the default slot and the `leading` and `trailing` slots reveal by their booleans
- source: behavior[0]
- testable: true
- stories: [With Both Icons]

### button-cmp-3 — states are CSS, not a prop
Given a rendered button
When its element API is inspected
Then no `state` property exists and hover, active and focus are `:hover`, `:active` and `:focus-visible` rules on the inner button
- source: behavior[1]
- testable: true
- stories: [Overview]

### button-cmp-4 — loading keeps the label and the width
Given `loading` is true
When the button is rendered
Then the label stays rendered while `aria-busy` is set, the leading slot is swapped for the spinner, and the button is exactly as wide as when idle, with or without a leading icon
- source: behavior[2]
- testable: true
- stories: [Loading]

### button-cmp-5 — disabled behaviour
Given `disabled` is true
When the button is focused and activated
Then it keeps keyboard focus, blocks activation and events, and shows `button/foreground/<variant>/disabled` on neutral fills
- source: behavior[3]
- testable: true
- stories: [Disabled]

### button-cmp-6 — full-width sets display and width
Given `full-width` is true
When the button is rendered
Then the host is `display: flex` with `width: 100%`
- source: behavior[4]
- testable: true
- stories: [Full Width]

### button-cmp-7 — no parent component
Not applicable — the spec declares no parent component (layer = atom).
- source: layer
- testable: false
- manual: Not applicable — the spec declares no parent component (layer = atom).
- stories: [Overview]
