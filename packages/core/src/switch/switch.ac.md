---
component: switch
spec: switch.spec.json
specVersion: 0.2.0
generated: "2026-11-06"
sections: [building, interaction, transition, responsive, accessibility, content, composition]
counts: { total: 25, testable: 22, manual: 3 }
criteria:
  - { id: switch-bld-1, section: building, title: "every state is drawn from component tokens", given: "a switch off and on, in default, hover, focus and disabled, in light and dark", when: "it is rendered", then: "the track fill, the thumb and the label and description colours equal `switch/<property>/<state>` for that state, and the rules follow the precedence in source order", source: "matrix · tokens · 05 F3", testable: true, stories: ["Overview"] }
  - { id: switch-bld-2, section: building, title: "the track and the thumb come from geometry tokens", given: "every size", when: "the switch is rendered", then: "the track is `switch/track/width-md` by `switch/track/height-md` (40 by 24) or the `-sm` pair (32 by 20), round (`radius/full`), the thumb is `switch/thumb/size-md` (20) or `size-sm` (16) inset by `switch/thumb/inset` (2), and the gap to the text is `spacing/inline/md` (12) and the label-to-description gap is `spacing/stack/2xs` (2)", source: "tokens · 05 F3", testable: true, stories: ["Small", "Medium"] }
  - { id: switch-bld-3, section: building, title: "the text uses the body styles", given: "every size, with a label and a description", when: "the switch is rendered", then: "the label is `typography/body/md` (`body/sm` at sm) and the description is `typography/body/sm`", source: "typography", testable: true, stories: ["With Description"] }
  - { id: switch-bld-4, section: building, title: "the track stays on line one", given: "a label long enough to wrap", when: "the switch is rendered", then: "the label wraps beside the track, which keeps its size and stays on the first line", source: "behavior · props", testable: true, stories: ["Long Label"] }
  - { id: switch-bld-5, section: building, title: "defaults and structure", given: "no props given", when: "the switch is rendered", then: "`size` is `md`, it is off, not disabled, `label-position` is `end`, `value` is \"on\", and the native control is a checkbox with `role=\"switch\"` inside the label, with no role or aria attribute on the host", source: "props", testable: true, stories: ["Playground"] }
  - { id: switch-bld-6, section: building, title: "label-position start fills its row", given: "`label-position=\"start\"`", when: "the switch is rendered in a container", then: "the label comes first and the switch sits at the far end, and the row fills its container", source: "behavior[3] · props[label-position]", testable: true, stories: ["Label Start", "Settings List"] }
  - { id: switch-int-1, section: interaction, title: "a click toggles it at once", given: "an enabled switch", when: "the track or the label text is clicked", then: "it toggles and `ds-change` fires once with `{ checked }`; the whole row is the hit area", source: "behavior[0] · a11y.keyboard", testable: true, stories: ["Playground"], wcag: ["2.5.8"] }
  - { id: switch-int-2, section: interaction, title: "Space and Enter toggle it", given: "a focused switch", when: "Space, then Enter, is pressed", then: "each toggles it once and fires `ds-change`; Enter never submits a form from the switch", source: "a11y.keyboard", testable: false, manual: "Tab to the Playground switch and press Space, then Enter: each toggles it. apps/storybook/scripts/verify-switch-browser.mjs presses both keys in Chromium, inside a form, and checks the state, the event count and that no submit fired.", stories: ["Playground"], wcag: ["2.1.1"] }
  - { id: switch-int-3, section: interaction, title: "the event", given: "a switch with a value", when: "the user toggles it", then: "`ds-change` carries `{ checked }`, bubbles and is composed, and the native `change` does not leave the shadow root", source: "events[0]", testable: true, stories: ["Playground"] }
  - { id: switch-int-4, section: interaction, title: "disabled keeps focus and ignores activation", given: "`disabled` is set", when: "it is clicked, or focused and Space or Enter is pressed", then: "it keeps `aria-disabled=\"true\"` (not the native attribute), can still be focused, does not toggle and fires no event (R8)", source: "props[disabled] · stateModel.precedence[0]", testable: true, stories: ["Disabled"], wcag: ["4.1.2"] }
  - { id: switch-int-5, section: interaction, title: "it takes part in a form", given: "a switch with a `name` and a `value` in a form", when: "the form is submitted or reset", then: "an on switch submits name=value, an off or disabled one submits nothing, and a reset goes back to the attributes as written", source: "props[name,value]", testable: true, stories: ["In A Form"] }
  - { id: switch-int-6, section: interaction, title: "a hidden label needs a name", given: "`hide-label` is set", when: "it is rendered", then: "the visible label is removed, and one console warning says an `aria-label` is needed when there is none", source: "props[hide-label]", testable: true, stories: ["Hidden Label"], wcag: ["4.1.2"] }
  - { id: switch-int-7, section: interaction, title: "the description is the control's description", given: "a description given as the attribute or the slot", when: "it is rendered", then: "it is wired as the native input's accessible description, and the accessible name is the label alone", source: "props[description] · slots", testable: true, stories: ["With Description"], wcag: ["1.3.1"] }
  - { id: switch-int-8, section: interaction, title: "state set from code shows without an event", given: "`checked` is set from code", when: "the property changes", then: "the thumb and the track follow, the form value follows, and no `ds-change` is fired", source: "events[0] · props[checked]", testable: true, stories: ["On"] }
  - { id: switch-trn-1, section: transition, title: "the thumb slides and the track changes colour over duration/fast", given: "a switch that is toggled", when: "it changes state or is hovered", then: "the thumb moves and the track colour changes over `duration/fast` with `easing/standard`, and instantly under reduced motion; nothing else moves", source: "motion · a11y.reducedMotion", testable: true, stories: ["On", "Hover"], wcag: ["2.3.3"] }
  - { id: switch-trn-2, section: transition, title: "right-to-left mirrors the thumb", given: "`dir=\"rtl\"`", when: "the switch is rendered off and on", then: "off is at the right end of the track and on at the left", source: "behavior[2]", testable: true, stories: ["Playground"] }
  - { id: switch-rsp-1, section: responsive, title: "the row reaches the touch target", given: "tablet or mobile", when: "it is rendered", then: "below 1280 px the row is at least `size/touch/target` tall through a transparent extender; at 1280 px and above there is none; a label-less switch keeps its 40 by 24 (32 by 20) track", source: "a11y.targetSize", testable: true, stories: ["Hidden Label"], wcag: ["2.5.8"] }
  - { id: switch-rsp-2, section: responsive, title: "a long label never widens the page", given: "a long label and a long unbroken word at 320 px", when: "it is rendered", then: "the label wraps, nothing overflows, and the page does not scroll sideways", source: "behavior · SC 1.4.10", testable: true, stories: ["Long Label"], wcag: ["1.4.10"] }
  - { id: switch-a11y-1, section: accessibility, title: "one named switch", given: "a switch with a visible or a hidden label", when: "the accessibility tree is read", then: "there is one focusable `switch` named by the label (or `aria-label` when hidden) with its on/off state, and no ARIA on the host", source: "a11y.role · a11y.accessibleName", testable: true, stories: ["Playground", "Hidden Label"], wcag: ["4.1.2", "1.3.1"] }
  - { id: switch-a11y-2, section: accessibility, title: "a visible focus ring around the track", given: "keyboard focus", when: "the switch is focused with Tab", then: "a double ring of `size/border/focus` in `color/action/primary/focus` is drawn around the track only, and not on a mouse click", source: "a11y.focus", testable: false, manual: "Tab to the Focus story and a Playground switch: a double ring is drawn around the track only, and a mouse click draws none. apps/storybook/scripts/verify-switch-browser.mjs checks the computed outline in Chromium.", stories: ["Focus"], wcag: ["2.4.7", "1.4.11"] }
  - { id: switch-a11y-3, section: accessibility, title: "the off track is visible", given: "an off switch on the page background", when: "contrast is measured", then: "the off track `switch/track/off` (an alias of `color/border/default`) is at least 3:1 against the page in both modes, and the thumb is at least 3:1 against the track", source: "tokens · SC 1.4.11", testable: true, stories: ["Overview"], wcag: ["1.4.11"] }
  - { id: switch-a11y-4, section: accessibility, title: "a label-less switch keeps its track as the target", given: "every size, without a label", when: "targets are measured", then: "the track is 40 by 24 (32 by 20), above the 24 by 24 minimum except the sm track's height (20), which keeps the spacing exception of SC 2.5.8", source: "a11y.targetSize · SC 2.5.8", testable: true, stories: ["Hidden Label"], wcag: ["2.5.8"] }
  - { id: switch-a11y-5, section: accessibility, title: "axe finds nothing", given: "every story in light and dark", when: "axe runs with contrast", then: "there are no violations", source: "a11y", testable: true, stories: ["Overview"], wcag: ["1.4.3", "4.1.2"] }
  - { id: switch-cnt-1, section: content, title: "the label names the setting", given: "a switch label", when: "a person reads it", then: "it names the setting, not the action or the state (\"Dark mode\", not \"Turn on dark mode\" or \"Dark mode: off\"), with no On/Off text in or beside the track", source: "content.note", testable: false, manual: "Read the labels in the stories: each names a setting, in sentence case.", stories: ["Settings List"] }
  - { id: switch-cmp-1, section: composition, title: "a settings list", given: "several switches with `label-position=\"start\"` in a list", when: "it is rendered", then: "each row fills the list width with the label first and the switch at the far end, and the switches line up on one vertical edge", source: "behavior[3]", testable: true, stories: ["Settings List"] }
---

### switch-bld-1 — every state is drawn from component tokens
Given a switch off and on, in default, hover, focus and disabled, in light and dark
When it is rendered
Then the track fill, the thumb and the label and description colours equal `switch/<property>/<state>` for that state, and the rules follow the precedence in source order
- source: matrix · tokens · 05 F3
- testable: true
- stories: [Overview]

### switch-bld-2 — the track and the thumb come from geometry tokens
Given every size
When the switch is rendered
Then the track is `switch/track/width-md` by `switch/track/height-md` (40 by 24) or the `-sm` pair (32 by 20), round (`radius/full`), the thumb is `switch/thumb/size-md` (20) or `size-sm` (16) inset by `switch/thumb/inset` (2), and the gap to the text is `spacing/inline/md` (12) and the label-to-description gap is `spacing/stack/2xs` (2)
- source: tokens · 05 F3
- testable: true
- stories: [Small, Medium]

### switch-bld-3 — the text uses the body styles
Given every size, with a label and a description
When the switch is rendered
Then the label is `typography/body/md` (`body/sm` at sm) and the description is `typography/body/sm`
- source: typography
- testable: true
- stories: [With Description]

### switch-bld-4 — the track stays on line one
Given a label long enough to wrap
When the switch is rendered
Then the label wraps beside the track, which keeps its size and stays on the first line
- source: behavior · props
- testable: true
- stories: [Long Label]

### switch-bld-5 — defaults and structure
Given no props given
When the switch is rendered
Then `size` is `md`, it is off, not disabled, `label-position` is `end`, `value` is "on", and the native control is a checkbox with `role="switch"` inside the label, with no role or aria attribute on the host
- source: props
- testable: true
- stories: [Playground]

### switch-bld-6 — label-position start fills its row
Given `label-position="start"`
When the switch is rendered in a container
Then the label comes first and the switch sits at the far end, and the row fills its container
- source: behavior[3] · props[label-position]
- testable: true
- stories: [Label Start, Settings List]

### switch-int-1 — a click toggles it at once
Given an enabled switch
When the track or the label text is clicked
Then it toggles and `ds-change` fires once with `{ checked }`; the whole row is the hit area
- source: behavior[0] · a11y.keyboard
- testable: true
- stories: [Playground]
- wcag: 2.5.8

### switch-int-2 — Space and Enter toggle it
Given a focused switch
When Space, then Enter, is pressed
Then each toggles it once and fires `ds-change`; Enter never submits a form from the switch
- source: a11y.keyboard
- testable: false
- manual: Tab to the Playground switch and press Space, then Enter: each toggles it. apps/storybook/scripts/verify-switch-browser.mjs presses both keys in Chromium, inside a form, and checks the state, the event count and that no submit fired.
- stories: [Playground]
- wcag: 2.1.1

### switch-int-3 — the event
Given a switch with a value
When the user toggles it
Then `ds-change` carries `{ checked }`, bubbles and is composed, and the native `change` does not leave the shadow root
- source: events[0]
- testable: true
- stories: [Playground]

### switch-int-4 — disabled keeps focus and ignores activation
Given `disabled` is set
When it is clicked, or focused and Space or Enter is pressed
Then it keeps `aria-disabled="true"` (not the native attribute), can still be focused, does not toggle and fires no event (R8)
- source: props[disabled] · stateModel.precedence[0]
- testable: true
- stories: [Disabled]
- wcag: 4.1.2

### switch-int-5 — it takes part in a form
Given a switch with a `name` and a `value` in a form
When the form is submitted or reset
Then an on switch submits name=value, an off or disabled one submits nothing, and a reset goes back to the attributes as written
- source: props[name,value]
- testable: true
- stories: [In A Form]

### switch-int-6 — a hidden label needs a name
Given `hide-label` is set
When it is rendered
Then the visible label is removed, and one console warning says an `aria-label` is needed when there is none
- source: props[hide-label]
- testable: true
- stories: [Hidden Label]
- wcag: 4.1.2

### switch-int-7 — the description is the control's description
Given a description given as the attribute or the slot
When it is rendered
Then it is wired as the native input's accessible description, and the accessible name is the label alone
- source: props[description] · slots
- testable: true
- stories: [With Description]
- wcag: 1.3.1

### switch-int-8 — state set from code shows without an event
Given `checked` is set from code
When the property changes
Then the thumb and the track follow, the form value follows, and no `ds-change` is fired
- source: events[0] · props[checked]
- testable: true
- stories: [On]

### switch-trn-1 — the thumb slides and the track changes colour over duration/fast
Given a switch that is toggled
When it changes state or is hovered
Then the thumb moves and the track colour changes over `duration/fast` with `easing/standard`, and instantly under reduced motion; nothing else moves
- source: motion · a11y.reducedMotion
- testable: true
- stories: [On, Hover]
- wcag: 2.3.3

### switch-trn-2 — right-to-left mirrors the thumb
Given `dir="rtl"`
When the switch is rendered off and on
Then off is at the right end of the track and on at the left
- source: behavior[2]
- testable: true
- stories: [Playground]

### switch-rsp-1 — the row reaches the touch target
Given tablet or mobile
When it is rendered
Then below 1280 px the row is at least `size/touch/target` tall through a transparent extender; at 1280 px and above there is none; a label-less switch keeps its 40 by 24 (32 by 20) track
- source: a11y.targetSize
- testable: true
- stories: [Hidden Label]
- wcag: 2.5.8

### switch-rsp-2 — a long label never widens the page
Given a long label and a long unbroken word at 320 px
When it is rendered
Then the label wraps, nothing overflows, and the page does not scroll sideways
- source: behavior · SC 1.4.10
- testable: true
- stories: [Long Label]
- wcag: 1.4.10

### switch-a11y-1 — one named switch
Given a switch with a visible or a hidden label
When the accessibility tree is read
Then there is one focusable `switch` named by the label (or `aria-label` when hidden) with its on/off state, and no ARIA on the host
- source: a11y.role · a11y.accessibleName
- testable: true
- stories: [Playground, Hidden Label]
- wcag: 4.1.2, 1.3.1

### switch-a11y-2 — a visible focus ring around the track
Given keyboard focus
When the switch is focused with Tab
Then a double ring of `size/border/focus` in `color/action/primary/focus` is drawn around the track only, and not on a mouse click
- source: a11y.focus
- testable: false
- manual: Tab to the Focus story and a Playground switch: a double ring is drawn around the track only, and a mouse click draws none. apps/storybook/scripts/verify-switch-browser.mjs checks the computed outline in Chromium.
- stories: [Focus]
- wcag: 2.4.7, 1.4.11

### switch-a11y-3 — the off track is visible
Given an off switch on the page background
When contrast is measured
Then the off track `switch/track/off` (an alias of `color/border/default`) is at least 3:1 against the page in both modes, and the thumb is at least 3:1 against the track
- source: tokens · SC 1.4.11
- testable: true
- stories: [Overview]
- wcag: 1.4.11

### switch-a11y-4 — a label-less switch keeps its track as the target
Given every size, without a label
When targets are measured
Then the track is 40 by 24 (32 by 20), above the 24 by 24 minimum except the sm track's height (20), which keeps the spacing exception of SC 2.5.8
- source: a11y.targetSize · SC 2.5.8
- testable: true
- stories: [Hidden Label]
- wcag: 2.5.8

### switch-a11y-5 — axe finds nothing
Given every story in light and dark
When axe runs with contrast
Then there are no violations
- source: a11y
- testable: true
- stories: [Overview]
- wcag: 1.4.3, 4.1.2

### switch-cnt-1 — the label names the setting
Given a switch label
When a person reads it
Then it names the setting, not the action or the state ("Dark mode", not "Turn on dark mode" or "Dark mode: off"), with no On/Off text in or beside the track
- source: content.note
- testable: false
- manual: Read the labels in the stories: each names a setting, in sentence case.
- stories: [Settings List]

### switch-cmp-1 — a settings list
Given several switches with `label-position="start"` in a list
When it is rendered
Then each row fills the list width with the label first and the switch at the far end, and the switches line up on one vertical edge
- source: behavior[3]
- testable: true
- stories: [Settings List]
