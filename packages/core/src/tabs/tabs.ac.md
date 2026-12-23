---
component: tabs
spec: tabs.spec.json
specVersion: 0.2.0
generated: "2026-12-23"
sections: [building, interaction, transition, responsive, accessibility, content, composition]
counts: { total: 26, testable: 25, manual: 1 }
criteria:
  - { id: tabs-bld-1, section: building, title: "tabs are drawn from component tokens in every look and state", given: "a tablist in each look (line, pill, segmented), with a selected, a default, a hovered and a disabled tab, in light and dark", when: "it is rendered", then: "the label colours are `tabs/tab/foreground/default`, `hover`, `selected` and `disabled`; the Line baseline is `tabs/list/border` and its indicator `tabs/indicator/selected` (`disabled` under a disabled tab, `hover` as a hairline under a hovered one); a selected Pill is `tabs/pill/background/selected` with `tabs/pill/foreground/selected` text (`disabled` fill when disabled) and a hovered one `tabs/pill/background/hover`; the Segmented track is `tabs/segmented/track`, a selected segment `tabs/segmented/background/selected` with a `tabs/segmented/border/selected` border (`color/border/muted` when disabled) and the `elevation/1` shadow, a hovered one `tabs/segmented/background/hover`", source: "matrix · tokens · 05 F3", testable: true, stories: ["Overview"] }
  - { id: tabs-bld-2, section: building, title: "the dimensions come from tokens", given: "tabs at size md and sm in each look", when: "they are rendered", then: "a tab is `size/component/md` (Line, Pill) or `size/component/sm` (Segmented) tall at md and `size/component/sm` or `size/component/xs` at sm; its padding and gap are `spacing/inline/md` and `spacing/inline/sm` at md and `spacing/inline/sm` and `spacing/inline/xs` at sm; the icon is `size/icon/md` or `size/icon/sm`; Pill tabs are `radius/full` and Segmented tabs and track `radius/control`; tabs are `spacing/inline/xs` apart, and the Segmented track pads its segments `spacing/inline/xs`; the indicator is `tabs/indicator/thickness` tall", source: "tokens · 05 F3", testable: true, stories: ["Playground", "Sizes"] }
  - { id: tabs-bld-3, section: building, title: "the label uses its text style", given: "tabs at size md and sm", when: "they are rendered", then: "the label uses `typography/label/md` at md and `typography/label/sm` at sm", source: "typography", testable: true, stories: ["Playground", "Sizes"] }
  - { id: tabs-bld-4, section: building, title: "defaults and the value", given: "no props given, then `value` set to a tab, to a disabled tab and to nothing that exists", when: "the tabs are rendered", then: "`variant` is `line`, `size` is `md`, `activation` is `automatic`; the first enabled tab is selected and `value` reflects its value; a value that names a disabled tab or no tab becomes the first enabled tab", source: "props", testable: true, stories: ["Playground"] }
  - { id: tabs-bld-5, section: building, title: "an optional icon", given: "a tab with a `ds-icon` in its `icon` slot", when: "it is rendered", then: "the icon shows before the label at `size/icon/md` (sm: `size/icon/sm`), takes the label colour and is hidden from assistive technology; a tab with no icon takes no room for one", source: "slots[icon]", testable: true, stories: ["With Icons"] }
  - { id: tabs-bld-6, section: building, title: "full-width segments", given: "a Segmented tablist with `full-width`", when: "it is rendered", then: "the track fills its container and the segments are equal in width", source: "behavior[2]", testable: true, stories: ["Segmented"] }
  - { id: tabs-int-1, section: interaction, title: "a click selects and tells the page", given: "a tab that is not selected is clicked", when: "the click happens", then: "it becomes the selected tab, its panel is shown and the others are hidden, `value` follows, and `ds-change` fires once with `detail.value` (bubbling and composed); clicking the selected tab fires nothing", source: "events[ds-change]", testable: true, stories: ["Playground"], wcag: ["2.1.1"] }
  - { id: tabs-int-2, section: interaction, title: "Left and Right Arrow", given: "focus is on a tab", when: "Left or Right Arrow is pressed", then: "focus moves to the previous or next tab, wrapping at the ends, and lands on a disabled tab without selecting it (R8: it stays focusable); with `activation=\"automatic\"` an enabled tab is selected at once", source: "a11y.keyboard", testable: true, stories: ["Playground", "Disabled Tab"], wcag: ["2.1.1"] }
  - { id: tabs-int-3, section: interaction, title: "right-to-left mirrors the arrows", given: "the tablist is in a right-to-left page", when: "Right Arrow is pressed", then: "focus moves to the previous tab and Left Arrow to the next", source: "a11y.keyboard", testable: true, stories: ["Playground"], wcag: ["2.1.1", "1.3.2"] }
  - { id: tabs-int-4, section: interaction, title: "Home and End", given: "focus is on a tab", when: "Home or End is pressed", then: "focus moves to the first or last enabled tab and, with automatic activation, selects it", source: "a11y.keyboard", testable: true, stories: ["Playground"], wcag: ["2.1.1"] }
  - { id: tabs-int-5, section: interaction, title: "manual activation", given: "`activation=\"manual\"`", when: "arrows, then Enter or Space, are pressed", then: "arrows move focus only, and Enter or Space selects the focused tab and fires `ds-change`", source: "props[activation] · a11y.keyboard", testable: true, stories: ["Manual Activation"], wcag: ["2.1.1"] }
  - { id: tabs-int-6, section: interaction, title: "roving tabindex", given: "a tablist with a selected tab and a panel", when: "Tab and Shift+Tab are pressed", then: "the selected tab is the only tab stop (`tabindex` 0, the others -1), Tab leaves the tablist for the selected panel, and Shift+Tab from the panel returns to the selected tab", source: "a11y.focus · stateModel.selection", testable: true, stories: ["Playground"], wcag: ["2.4.3"] }
  - { id: tabs-int-7, section: interaction, title: "a disabled tab", given: "a tab with `disabled`", when: "it is clicked, arrowed to or given Enter", then: "it is never selected, stays focusable (the arrow keys land on it), shows the disabled colours and no hover, and exposes `aria-disabled`", source: "props[disabled] · stateModel.precedence", testable: true, stories: ["Disabled Tab"], wcag: ["2.1.1"] }
  - { id: tabs-int-8, section: interaction, title: "a value set from code", given: "`value` is set by the page", when: "it changes", then: "the tab is selected and its panel shown, and `ds-change` does not fire", source: "events[ds-change]", testable: true, stories: ["Playground"] }
  - { id: tabs-int-9, section: interaction, title: "panels follow the selection", given: "tabs with panels, one panel with no focusable content and one with a button", when: "each is selected", then: "only the selected panel is shown (`hidden` on the others); the tab has `aria-controls` the panel and the panel `aria-labelledby` the tab; a shown panel with nothing focusable in it is a tab stop (`tabindex=\"0\"`) and one with a control in it is not", source: "behavior[0] · a11y.roles", testable: true, stories: ["Playground"], wcag: ["4.1.2"] }
  - { id: tabs-int-10, section: interaction, title: "tabs that come and go", given: "a tab is added, removed, disabled or has its value changed", when: "the change happens", then: "the selection, the roving tabindex and the panels are put right again, and the selected tab being removed selects the first enabled one", source: "behavior", testable: true, stories: ["Playground"] }
  - { id: tabs-trn-1, section: transition, title: "the Line indicator slides", given: "a Line tablist", when: "another tab is selected", then: "the indicator slides to it over `duration/fast` with `easing/standard`; its first placement does not slide; under reduced motion (where every duration is 0) it jumps", source: "motion · a11y.reducedMotion", testable: true, stories: ["Playground"], wcag: ["2.3.3"] }
  - { id: tabs-rsp-1, section: responsive, title: "all three looks scroll inside their own row", given: "a Line, a Pill and a Segmented tablist with more tabs than fit", when: "they are rendered in a narrow column", then: "each scrolls sideways inside its own row without a visible scrollbar and keeps the selected tab fully in view; there is no scroll-snap and nothing makes the page scroll sideways", source: "behavior[1] · behavior[2] · 1.4.10", testable: true, stories: ["Overflow"], wcag: ["1.4.10"] }
  - { id: tabs-rsp-2, section: responsive, title: "a 44 px touch target on tablet and mobile", given: "tabs below 1280 px wide", when: "they are measured", then: "each tab has a transparent extender up to `size/touch/target` (44) tall, like Button; desktop removes it", source: "behavior · 2.5.8", testable: true, stories: ["Playground"], wcag: ["2.5.8"] }
  - { id: tabs-cmp-3, section: composition, title: "the React Tabs is controlled", given: "`<Tabs value onDsChange>` in React", when: "a tab is selected by the person", then: "`ds-change` is cancelled and `onDsChange` called; the selected tab is the `value` prop, and a handler that ignores it changes nothing (R6 behaviour exception)", source: "events[ds-change] · controlled-react", testable: true, stories: ["Playground"] }
  - { id: tabs-a11y-1, section: accessibility, title: "the roles", given: "a tablist with tabs and panels", when: "the accessibility tree is read", then: "the list is a `tablist` (named by `label` when given), each tab a `tab` with `aria-selected` and, when disabled, `aria-disabled`, and each panel a `tabpanel` named by its tab", source: "a11y.roles", testable: true, stories: ["Playground"], wcag: ["4.1.2", "1.3.1"] }
  - { id: tabs-a11y-2, section: accessibility, title: "no automated violations", given: "every story in light and dark", when: "axe runs", then: "there are no violations, including colour contrast of every tab label in every look and state that shows text", source: "a11y", testable: true, stories: ["Overview"], wcag: ["1.4.3"] }
  - { id: tabs-a11y-3, section: accessibility, title: "the focus ring is inside the tab", given: "a tab with keyboard focus in each look", when: "it is drawn", then: "a 3 px `size/border/focus` ring in `color/action/primary/focus` is drawn inside the tab (a negative offset), so the list, which scrolls, never clips it; mouse focus draws none", source: "a11y.focus.ring", testable: true, stories: ["Overview"], wcag: ["2.4.7", "2.4.11"] }
  - { id: tabs-a11y-4, section: accessibility, title: "the selected state is visible without colour alone", given: "each look", when: "the selected tab is compared with its neighbours", then: "the Line indicator, the Pill fill and the Segmented border and fill are each at least 3:1 against what is next to them, in light and dark", source: "a11y.contrast", testable: true, stories: ["Overview"], wcag: ["1.4.11"] }
  - { id: tabs-a11y-5, section: accessibility, title: "forced colours", given: "the tabs in Windows High Contrast", when: "they are rendered", then: "the selected tab, the indicator and the Segmented track keep system-colour marks, and a disabled tab uses GrayText", source: "a11y", testable: true, stories: ["Overview"], wcag: ["1.4.11"] }
  - { id: tabs-cnt-1, section: content, title: "what to write", given: "a tablist is being written", when: "its labels are reviewed", then: "one or two words, sentence case, nouns; no counts in the label", source: "content.note", testable: false, manual: "Editorial: no automated check can judge the words.", stories: ["Playground"] }
---

### tabs-bld-1 — tabs are drawn from component tokens in every look and state
Given a tablist in each look (line, pill, segmented), with a selected, a default, a hovered and a disabled tab, in light and dark
When it is rendered
Then the label colours are `tabs/tab/foreground/default`, `hover`, `selected` and `disabled`; the Line baseline is `tabs/list/border` and its indicator `tabs/indicator/selected` (`disabled` under a disabled tab, `hover` as a hairline under a hovered one); a selected Pill is `tabs/pill/background/selected` with `tabs/pill/foreground/selected` text (`disabled` fill when disabled) and a hovered one `tabs/pill/background/hover`; the Segmented track is `tabs/segmented/track`, a selected segment `tabs/segmented/background/selected` with a `tabs/segmented/border/selected` border (`color/border/muted` when disabled) and the `elevation/1` shadow, a hovered one `tabs/segmented/background/hover`
- source: matrix · tokens · 05 F3
- testable: true
- stories: [Overview]

### tabs-bld-2 — the dimensions come from tokens
Given tabs at size md and sm in each look
When they are rendered
Then a tab is `size/component/md` (Line, Pill) or `size/component/sm` (Segmented) tall at md and `size/component/sm` or `size/component/xs` at sm; its padding and gap are `spacing/inline/md` and `spacing/inline/sm` at md and `spacing/inline/sm` and `spacing/inline/xs` at sm; the icon is `size/icon/md` or `size/icon/sm`; Pill tabs are `radius/full` and Segmented tabs and track `radius/control`; tabs are `spacing/inline/xs` apart, and the Segmented track pads its segments `spacing/inline/xs`; the indicator is `tabs/indicator/thickness` tall
- source: tokens · 05 F3
- testable: true
- stories: [Playground, Sizes]

### tabs-bld-3 — the label uses its text style
Given tabs at size md and sm
When they are rendered
Then the label uses `typography/label/md` at md and `typography/label/sm` at sm
- source: typography
- testable: true
- stories: [Playground, Sizes]

### tabs-bld-4 — defaults and the value
Given no props given, then `value` set to a tab, to a disabled tab and to nothing that exists
When the tabs are rendered
Then `variant` is `line`, `size` is `md`, `activation` is `automatic`; the first enabled tab is selected and `value` reflects its value; a value that names a disabled tab or no tab becomes the first enabled tab
- source: props
- testable: true
- stories: [Playground]

### tabs-bld-5 — an optional icon
Given a tab with a `ds-icon` in its `icon` slot
When it is rendered
Then the icon shows before the label at `size/icon/md` (sm: `size/icon/sm`), takes the label colour and is hidden from assistive technology; a tab with no icon takes no room for one
- source: slots[icon]
- testable: true
- stories: [With Icons]

### tabs-bld-6 — full-width segments
Given a Segmented tablist with `full-width`
When it is rendered
Then the track fills its container and the segments are equal in width
- source: behavior[2]
- testable: true
- stories: [Segmented]

### tabs-int-1 — a click selects and tells the page
Given a tab that is not selected is clicked
When the click happens
Then it becomes the selected tab, its panel is shown and the others are hidden, `value` follows, and `ds-change` fires once with `detail.value` (bubbling and composed); clicking the selected tab fires nothing
- source: events[ds-change]
- testable: true
- stories: [Playground]
- wcag: 2.1.1

### tabs-int-2 — Left and Right Arrow
Given focus is on a tab
When Left or Right Arrow is pressed
Then focus moves to the previous or next tab, wrapping at the ends, and lands on a disabled tab without selecting it (R8: it stays focusable); with `activation="automatic"` an enabled tab is selected at once
- source: a11y.keyboard
- testable: true
- stories: [Playground, Disabled Tab]
- wcag: 2.1.1

### tabs-int-3 — right-to-left mirrors the arrows
Given the tablist is in a right-to-left page
When Right Arrow is pressed
Then focus moves to the previous tab and Left Arrow to the next
- source: a11y.keyboard
- testable: true
- stories: [Playground]
- wcag: 2.1.1, 1.3.2

### tabs-int-4 — Home and End
Given focus is on a tab
When Home or End is pressed
Then focus moves to the first or last enabled tab and, with automatic activation, selects it
- source: a11y.keyboard
- testable: true
- stories: [Playground]
- wcag: 2.1.1

### tabs-int-5 — manual activation
Given `activation="manual"`
When arrows, then Enter or Space, are pressed
Then arrows move focus only, and Enter or Space selects the focused tab and fires `ds-change`
- source: props[activation] · a11y.keyboard
- testable: true
- stories: [Manual Activation]
- wcag: 2.1.1

### tabs-int-6 — roving tabindex
Given a tablist with a selected tab and a panel
When Tab and Shift+Tab are pressed
Then the selected tab is the only tab stop (`tabindex` 0, the others -1), Tab leaves the tablist for the selected panel, and Shift+Tab from the panel returns to the selected tab
- source: a11y.focus · stateModel.selection
- testable: true
- stories: [Playground]
- wcag: 2.4.3

### tabs-int-7 — a disabled tab
Given a tab with `disabled`
When it is clicked, arrowed to or given Enter
Then it is never selected, stays focusable (the arrow keys land on it), shows the disabled colours and no hover, and exposes `aria-disabled`
- source: props[disabled] · stateModel.precedence
- testable: true
- stories: [Disabled Tab]
- wcag: 2.1.1

### tabs-int-8 — a value set from code
Given `value` is set by the page
When it changes
Then the tab is selected and its panel shown, and `ds-change` does not fire
- source: events[ds-change]
- testable: true
- stories: [Playground]

### tabs-int-9 — panels follow the selection
Given tabs with panels, one panel with no focusable content and one with a button
When each is selected
Then only the selected panel is shown (`hidden` on the others); the tab has `aria-controls` the panel and the panel `aria-labelledby` the tab; a shown panel with nothing focusable in it is a tab stop (`tabindex="0"`) and one with a control in it is not
- source: behavior[0] · a11y.roles
- testable: true
- stories: [Playground]
- wcag: 4.1.2

### tabs-int-10 — tabs that come and go
Given a tab is added, removed, disabled or has its value changed
When the change happens
Then the selection, the roving tabindex and the panels are put right again, and the selected tab being removed selects the first enabled one
- source: behavior
- testable: true
- stories: [Playground]

### tabs-trn-1 — the Line indicator slides
Given a Line tablist
When another tab is selected
Then the indicator slides to it over `duration/fast` with `easing/standard`; its first placement does not slide; under reduced motion (where every duration is 0) it jumps
- source: motion · a11y.reducedMotion
- testable: true
- stories: [Playground]
- wcag: 2.3.3

### tabs-rsp-1 — all three looks scroll inside their own row
Given a Line, a Pill and a Segmented tablist with more tabs than fit
When they are rendered in a narrow column
Then each scrolls sideways inside its own row without a visible scrollbar and keeps the selected tab fully in view; there is no scroll-snap and nothing makes the page scroll sideways
- source: behavior[1] · behavior[2] · 1.4.10
- testable: true
- stories: [Overflow]
- wcag: 1.4.10

### tabs-rsp-2 — a 44 px touch target on tablet and mobile
Given tabs below 1280 px wide
When they are measured
Then each tab has a transparent extender up to `size/touch/target` (44) tall, like Button; desktop removes it
- source: behavior · 2.5.8
- testable: true
- stories: [Playground]
- wcag: 2.5.8

### tabs-cmp-3 — the React Tabs is controlled
Given `<Tabs value onDsChange>` in React
When a tab is selected by the person
Then `ds-change` is cancelled and `onDsChange` called; the selected tab is the `value` prop, and a handler that ignores it changes nothing (R6 behaviour exception)
- source: events[ds-change] · controlled-react
- testable: true
- stories: [Playground]

### tabs-a11y-1 — the roles
Given a tablist with tabs and panels
When the accessibility tree is read
Then the list is a `tablist` (named by `label` when given), each tab a `tab` with `aria-selected` and, when disabled, `aria-disabled`, and each panel a `tabpanel` named by its tab
- source: a11y.roles
- testable: true
- stories: [Playground]
- wcag: 4.1.2, 1.3.1

### tabs-a11y-2 — no automated violations
Given every story in light and dark
When axe runs
Then there are no violations, including colour contrast of every tab label in every look and state that shows text
- source: a11y
- testable: true
- stories: [Overview]
- wcag: 1.4.3

### tabs-a11y-3 — the focus ring is inside the tab
Given a tab with keyboard focus in each look
When it is drawn
Then a 3 px `size/border/focus` ring in `color/action/primary/focus` is drawn inside the tab (a negative offset), so the list, which scrolls, never clips it; mouse focus draws none
- source: a11y.focus.ring
- testable: true
- stories: [Overview]
- wcag: 2.4.7, 2.4.11

### tabs-a11y-4 — the selected state is visible without colour alone
Given each look
When the selected tab is compared with its neighbours
Then the Line indicator, the Pill fill and the Segmented border and fill are each at least 3:1 against what is next to them, in light and dark
- source: a11y.contrast
- testable: true
- stories: [Overview]
- wcag: 1.4.11

### tabs-a11y-5 — forced colours
Given the tabs in Windows High Contrast
When they are rendered
Then the selected tab, the indicator and the Segmented track keep system-colour marks, and a disabled tab uses GrayText
- source: a11y
- testable: true
- stories: [Overview]
- wcag: 1.4.11

### tabs-cnt-1 — what to write
Given a tablist is being written
When its labels are reviewed
Then one or two words, sentence case, nouns; no counts in the label
- source: content.note
- testable: false
- manual: Editorial: no automated check can judge the words.
- stories: [Playground]
