---
component: radio
spec: radio.spec.json
specVersion: 0.3.0
generated: "2026-11-06"
sections: [building, interaction, transition, responsive, accessibility, content, composition]
counts: { total: 25, testable: 21, manual: 4 }
criteria:
  - { id: radio-bld-1, section: building, title: "every state is drawn from component tokens", given: "a radio in every state (default, hover, focus, disabled, error), unchecked and checked, in light and dark", when: "it is rendered", then: "the circle fill and border, the dot and the label and description colours equal `radio/<property>/<state>` for that state, and the rules follow the precedence in source order", source: "matrix · tokens · 05 F3", testable: true, stories: ["Overview"] }
  - { id: radio-bld-2, section: building, title: "the circle and the dot come from tokens", given: "every size", when: "the radio is rendered", then: "the circle is `size/icon/md` (20) or `size/icon/sm` (16) round (`radius/full`) with a `size/border/default` border, the dot is `radio/dot/size-md` (10) or `radio/dot/size-sm` (8), half the circle, centred, and the gap to the text is `spacing/inline/md` (12) and the label-to-description gap is `spacing/stack/2xs` (2)", source: "tokens · 05 F3", testable: true, stories: ["Small", "Medium"] }
  - { id: radio-bld-3, section: building, title: "the text uses the body styles", given: "every size, with a label and a description", when: "the radio is rendered", then: "the label is `typography/body/md` (`body/sm` at sm) and the description is `typography/body/sm`", source: "typography", testable: true, stories: ["With Description"] }
  - { id: radio-bld-4, section: building, title: "the circle stays on line one", given: "a label long enough to wrap", when: "the radio is rendered", then: "the label wraps beside the circle, which keeps its size and stays on the first line", source: "behavior[3]", testable: true, stories: ["Long Label"] }
  - { id: radio-bld-5, section: building, title: "defaults and structure", given: "no props given", when: "the radio is rendered", then: "`size` is `md`, it is not checked, disabled or invalid, `value` is `on` and `name` is empty, and the native control is a radio inside the label with no role or aria attribute on the host", source: "props", testable: true, stories: ["Playground"] }
  - { id: radio-int-1, section: interaction, title: "a click selects it", given: "an enabled, unchecked radio", when: "the circle or the label text is clicked", then: "it is checked and `ds-change` fires once with `{ value }`; the whole row is the hit area", source: "behavior[0] · a11y.keyboard", testable: true, stories: ["In A Group"], wcag: ["2.5.8"] }
  - { id: radio-int-2, section: interaction, title: "a radio cannot be unchecked by clicking it", given: "a checked radio", when: "it is clicked or Space is pressed", then: "it stays checked and no event fires", source: "behavior[1]", testable: true, stories: ["In A Group"] }
  - { id: radio-int-3, section: interaction, title: "one selected per set", given: "several radios with one name in the same form (or the same root without a form)", when: "one is selected, then another", then: "exactly one is checked, and the previous one is cleared with no event of its own; radios with another name, or in another form, are not touched", source: "behavior[0] · props[name]", testable: true, stories: ["In A Group"], wcag: ["1.3.1"] }
  - { id: radio-int-4, section: interaction, title: "arrow keys move and select", given: "a set with a checked radio, focus on it", when: "ArrowDown or ArrowRight, then ArrowUp or ArrowLeft, is pressed", then: "focus and selection move to the next (previous) enabled radio, wrap at the ends, skip disabled radios, and the keys are mirrored in right-to-left; `ds-change` fires on the radio that is selected", source: "a11y.keyboard", testable: false, manual: "Tab to the checked radio in the In A Group story and press the arrow keys: selection follows focus and wraps. apps/storybook/scripts/verify-radio-browser.mjs presses every key in Chromium, in left-to-right and right-to-left, and checks focus, selection and the event count.", stories: ["In A Group"], wcag: ["2.1.1"] }
  - { id: radio-int-5, section: interaction, title: "one tab stop", given: "a set of radios", when: "Tab and Shift+Tab are pressed", then: "the set is one tab stop: it lands on the checked radio; with none checked, Tab lands on the first enabled radio and Shift+Tab (entering from after the set) on the last enabled one, and once focus has visited a radio that one is the stop, so one Shift+Tab leaves the set and Tab from before returns to it, as a native set does; a radio that is hidden or inert is never the stop; the other radios are not reached by Tab", source: "a11y.focus", testable: false, manual: "Tab through the In A Group story: one stop for each set, on the checked radio. apps/storybook/scripts/verify-radio-browser.mjs counts the tab stops in Chromium.", stories: ["In A Group"], wcag: ["2.1.1"] }
  - { id: radio-int-6, section: interaction, title: "disabled keeps focus where it can and is skipped by arrows", given: "`disabled` is set on one radio of a set", when: "it is clicked, or the arrow keys pass it", then: "it keeps `aria-disabled=\"true\"` (not the native attribute), does not select and fires no event, is skipped by the arrow keys, and is a tab stop only when it is the checked one (R8)", source: "props[disabled] · stateModel.precedence[0]", testable: true, stories: ["Disabled"], wcag: ["4.1.2"] }
  - { id: radio-int-7, section: interaction, title: "it takes part in a form", given: "a set in a form with a `name` and a `value` on each radio", when: "the form is submitted or reset", then: "the checked radio submits name=value, an unchecked or disabled one submits nothing, and a reset goes back to the attributes as written", source: "props[name,value]", testable: true, stories: ["In A Form"] }
  - { id: radio-int-8, section: interaction, title: "a description is the control's description", given: "a description given as the attribute or the slot", when: "it is rendered", then: "it is wired as the native input's accessible description, and the accessible name is the label alone", source: "props[description] · slots", testable: true, stories: ["With Description"], wcag: ["1.3.1"] }
  - { id: radio-int-9, section: interaction, title: "invalid draws the error border while unchecked", given: "`invalid` is set (by `ds-field`)", when: "it is rendered unchecked and checked", then: "the native input has `aria-invalid`; only the unchecked circle draws `radio/border/error`, a checked one keeps its fill, and the host is never invalid to assistive technology by itself", source: "stateModel.precedence[1]", testable: true, stories: ["Error"], wcag: ["1.4.1", "3.3.1"] }
  - { id: radio-int-10, section: interaction, title: "state set from code shows without an event", given: "`checked` is set from code on a radio of a set", when: "the property changes", then: "the circle and the dot follow, the rest of the set is cleared, the form value follows, and no `ds-change` is fired", source: "events[0] · props[checked]", testable: true, stories: ["In A Group"] }
  - { id: radio-trn-1, section: transition, title: "the circle changes colour over duration/fast", given: "a radio that changes state", when: "hover or a selection changes the fill or the border", then: "the fill and the border change over `duration/fast` with `easing/standard`, the dot appears with no animation of its own, and nothing moves under reduced motion", source: "motion[0] · a11y.reducedMotion", testable: true, stories: ["Hover"], wcag: ["2.3.3"] }
  - { id: radio-rsp-1, section: responsive, title: "the row reaches the touch target", given: "tablet or mobile", when: "it is rendered", then: "below 1280 px a transparent extender makes each row at least `size/touch/target` tall; at 1280 px and above there is none", source: "a11y.targetSize", testable: true, stories: ["In A Group"], wcag: ["2.5.8"] }
  - { id: radio-rsp-2, section: responsive, title: "a long label never widens the page", given: "a long label and a long unbroken word at 320 px", when: "it is rendered", then: "the label wraps, nothing overflows, and the page does not scroll sideways", source: "behavior[3] · SC 1.4.10", testable: true, stories: ["Long Label"], wcag: ["1.4.10"] }
  - { id: radio-a11y-1, section: accessibility, title: "one named radio", given: "radios in a group", when: "the accessibility tree is read", then: "each radio is one focusable node named by its label, in a group named by the legend, with no ARIA on the host", source: "a11y.role · a11y.accessibleName", testable: true, stories: ["In A Group"], wcag: ["4.1.2", "1.3.1"] }
  - { id: radio-a11y-2, section: accessibility, title: "a visible focus ring around the circle", given: "keyboard focus", when: "a radio is focused with Tab or an arrow key", then: "a double ring of `size/border/focus` in `color/action/primary/focus` is drawn around the circle only, and not on a mouse click", source: "a11y.focus", testable: false, manual: "Tab to the Focus story and a radio in In A Group: a double ring is drawn around the circle only, and a mouse click draws none. apps/storybook/scripts/verify-radio-browser.mjs checks the computed outline in Chromium.", stories: ["Focus"], wcag: ["2.4.7", "1.4.11"] }
  - { id: radio-a11y-3, section: accessibility, title: "a label-less radio keeps a 24 by 24 target", given: "every size, with and without a label", when: "targets are measured", then: "a radio with no label is at least `size/touch/min` (24) square; a labelled row is its whole label, so it is as tall as the text as drawn (20 at sm, 24 at md on desktop) and 44 below 1280 px through the extender (the SC 2.5.8 spacing exception for the sm desktop row)", source: "a11y.targetSize · SC 2.5.8", testable: true, stories: ["In A Group"], wcag: ["2.5.8"] }
  - { id: radio-a11y-4, section: accessibility, title: "invalid is never colour alone", given: "`invalid` is set on the set", when: "it is read by assistive technology", then: "`aria-invalid` is set on each radio and the `ds-field` message describes the fieldset", source: "a11y.states · SC 1.4.1", testable: true, stories: ["Error"], wcag: ["1.4.1"] }
  - { id: radio-a11y-5, section: accessibility, title: "axe finds nothing", given: "every story in light and dark", when: "axe runs with contrast", then: "there are no violations", source: "a11y", testable: true, stories: ["Overview"], wcag: ["1.4.3", "4.1.2"] }
  - { id: radio-cnt-1, section: content, title: "parallel, exclusive, short labels", given: "a set of labels", when: "a person reads them", then: "they are parallel and mutually exclusive, ordered logically, the safest or most common option is pre-selected unless choosing must be deliberate, and the legend asks the question", source: "content.note", testable: false, manual: "Read the labels in the stories: parallel, short, ordered, and the legend is a question.", stories: ["In A Group"] }
  - { id: radio-cmp-1, section: composition, title: "radios belong in a ds-field group", given: "radios in a `ds-field` with `group` (or alone: a radio set is a group)", when: "it is rendered", then: "they sit in a fieldset with the field label as its legend and one message; radios with no `name` are given one shared name; `required` on the field means one is selected, with the browser's own text; `invalid` marks every radio", source: "behavior[2] · flags[field-group]", testable: true, stories: ["In A Group"], wcag: ["1.3.1", "3.3.1"] }
---

### radio-bld-1 — every state is drawn from component tokens
Given a radio in every state (default, hover, focus, disabled, error), unchecked and checked, in light and dark
When it is rendered
Then the circle fill and border, the dot and the label and description colours equal `radio/<property>/<state>` for that state, and the rules follow the precedence in source order
- source: matrix · tokens · 05 F3
- testable: true
- stories: [Overview]

### radio-bld-2 — the circle and the dot come from tokens
Given every size
When the radio is rendered
Then the circle is `size/icon/md` (20) or `size/icon/sm` (16) round (`radius/full`) with a `size/border/default` border, the dot is `radio/dot/size-md` (10) or `radio/dot/size-sm` (8), half the circle, centred, and the gap to the text is `spacing/inline/md` (12) and the label-to-description gap is `spacing/stack/2xs` (2)
- source: tokens · 05 F3
- testable: true
- stories: [Small, Medium]

### radio-bld-3 — the text uses the body styles
Given every size, with a label and a description
When the radio is rendered
Then the label is `typography/body/md` (`body/sm` at sm) and the description is `typography/body/sm`
- source: typography
- testable: true
- stories: [With Description]

### radio-bld-4 — the circle stays on line one
Given a label long enough to wrap
When the radio is rendered
Then the label wraps beside the circle, which keeps its size and stays on the first line
- source: behavior[3]
- testable: true
- stories: [Long Label]

### radio-bld-5 — defaults and structure
Given no props given
When the radio is rendered
Then `size` is `md`, it is not checked, disabled or invalid, `value` is `on` and `name` is empty, and the native control is a radio inside the label with no role or aria attribute on the host
- source: props
- testable: true
- stories: [Playground]

### radio-int-1 — a click selects it
Given an enabled, unchecked radio
When the circle or the label text is clicked
Then it is checked and `ds-change` fires once with `{ value }`; the whole row is the hit area
- source: behavior[0] · a11y.keyboard
- testable: true
- stories: [In A Group]
- wcag: 2.5.8

### radio-int-2 — a radio cannot be unchecked by clicking it
Given a checked radio
When it is clicked or Space is pressed
Then it stays checked and no event fires
- source: behavior[1]
- testable: true
- stories: [In A Group]

### radio-int-3 — one selected per set
Given several radios with one name in the same form (or the same root without a form)
When one is selected, then another
Then exactly one is checked, and the previous one is cleared with no event of its own; radios with another name, or in another form, are not touched
- source: behavior[0] · props[name]
- testable: true
- stories: [In A Group]
- wcag: 1.3.1

### radio-int-4 — arrow keys move and select
Given a set with a checked radio, focus on it
When ArrowDown or ArrowRight, then ArrowUp or ArrowLeft, is pressed
Then focus and selection move to the next (previous) enabled radio, wrap at the ends, skip disabled radios, and the keys are mirrored in right-to-left; `ds-change` fires on the radio that is selected
- source: a11y.keyboard
- testable: false
- manual: Tab to the checked radio in the In A Group story and press the arrow keys: selection follows focus and wraps. apps/storybook/scripts/verify-radio-browser.mjs presses every key in Chromium, in left-to-right and right-to-left, and checks focus, selection and the event count.
- stories: [In A Group]
- wcag: 2.1.1

### radio-int-5 — one tab stop
Given a set of radios
When Tab and Shift+Tab are pressed
Then the set is one tab stop: it lands on the checked radio; with none checked, Tab lands on the first enabled radio and Shift+Tab (entering from after the set) on the last enabled one, and once focus has visited a radio that one is the stop, so one Shift+Tab leaves the set and Tab from before returns to it, as a native set does; a radio that is hidden or inert is never the stop; the other radios are not reached by Tab
- source: a11y.focus
- testable: false
- manual: Tab through the In A Group story: one stop for each set, on the checked radio. apps/storybook/scripts/verify-radio-browser.mjs counts the tab stops in Chromium.
- stories: [In A Group]
- wcag: 2.1.1

### radio-int-6 — disabled keeps focus where it can and is skipped by arrows
Given `disabled` is set on one radio of a set
When it is clicked, or the arrow keys pass it
Then it keeps `aria-disabled="true"` (not the native attribute), does not select and fires no event, is skipped by the arrow keys, and is a tab stop only when it is the checked one (R8)
- source: props[disabled] · stateModel.precedence[0]
- testable: true
- stories: [Disabled]
- wcag: 4.1.2

### radio-int-7 — it takes part in a form
Given a set in a form with a `name` and a `value` on each radio
When the form is submitted or reset
Then the checked radio submits name=value, an unchecked or disabled one submits nothing, and a reset goes back to the attributes as written
- source: props[name,value]
- testable: true
- stories: [In A Form]

### radio-int-8 — a description is the control's description
Given a description given as the attribute or the slot
When it is rendered
Then it is wired as the native input's accessible description, and the accessible name is the label alone
- source: props[description] · slots
- testable: true
- stories: [With Description]
- wcag: 1.3.1

### radio-int-9 — invalid draws the error border while unchecked
Given `invalid` is set (by `ds-field`)
When it is rendered unchecked and checked
Then the native input has `aria-invalid`; only the unchecked circle draws `radio/border/error`, a checked one keeps its fill, and the host is never invalid to assistive technology by itself
- source: stateModel.precedence[1]
- testable: true
- stories: [Error]
- wcag: 1.4.1, 3.3.1

### radio-int-10 — state set from code shows without an event
Given `checked` is set from code on a radio of a set
When the property changes
Then the circle and the dot follow, the rest of the set is cleared, the form value follows, and no `ds-change` is fired
- source: events[0] · props[checked]
- testable: true
- stories: [In A Group]

### radio-trn-1 — the circle changes colour over duration/fast
Given a radio that changes state
When hover or a selection changes the fill or the border
Then the fill and the border change over `duration/fast` with `easing/standard`, the dot appears with no animation of its own, and nothing moves under reduced motion
- source: motion[0] · a11y.reducedMotion
- testable: true
- stories: [Hover]
- wcag: 2.3.3

### radio-rsp-1 — the row reaches the touch target
Given tablet or mobile
When it is rendered
Then below 1280 px a transparent extender makes each row at least `size/touch/target` tall; at 1280 px and above there is none
- source: a11y.targetSize
- testable: true
- stories: [In A Group]
- wcag: 2.5.8

### radio-rsp-2 — a long label never widens the page
Given a long label and a long unbroken word at 320 px
When it is rendered
Then the label wraps, nothing overflows, and the page does not scroll sideways
- source: behavior[3] · SC 1.4.10
- testable: true
- stories: [Long Label]
- wcag: 1.4.10

### radio-a11y-1 — one named radio
Given radios in a group
When the accessibility tree is read
Then each radio is one focusable node named by its label, in a group named by the legend, with no ARIA on the host
- source: a11y.role · a11y.accessibleName
- testable: true
- stories: [In A Group]
- wcag: 4.1.2, 1.3.1

### radio-a11y-2 — a visible focus ring around the circle
Given keyboard focus
When a radio is focused with Tab or an arrow key
Then a double ring of `size/border/focus` in `color/action/primary/focus` is drawn around the circle only, and not on a mouse click
- source: a11y.focus
- testable: false
- manual: Tab to the Focus story and a radio in In A Group: a double ring is drawn around the circle only, and a mouse click draws none. apps/storybook/scripts/verify-radio-browser.mjs checks the computed outline in Chromium.
- stories: [Focus]
- wcag: 2.4.7, 1.4.11

### radio-a11y-3 — a label-less radio keeps a 24 by 24 target
Given every size, with and without a label
When targets are measured
Then a radio with no label is at least `size/touch/min` (24) square; a labelled row is its whole label, so it is as tall as the text as drawn (20 at sm, 24 at md on desktop) and 44 below 1280 px through the extender (the SC 2.5.8 spacing exception for the sm desktop row)
- source: a11y.targetSize · SC 2.5.8
- testable: true
- stories: [In A Group]
- wcag: 2.5.8

### radio-a11y-4 — invalid is never colour alone
Given `invalid` is set on the set
When it is read by assistive technology
Then `aria-invalid` is set on each radio and the `ds-field` message describes the fieldset
- source: a11y.states · SC 1.4.1
- testable: true
- stories: [Error]
- wcag: 1.4.1

### radio-a11y-5 — axe finds nothing
Given every story in light and dark
When axe runs with contrast
Then there are no violations
- source: a11y
- testable: true
- stories: [Overview]
- wcag: 1.4.3, 4.1.2

### radio-cnt-1 — parallel, exclusive, short labels
Given a set of labels
When a person reads them
Then they are parallel and mutually exclusive, ordered logically, the safest or most common option is pre-selected unless choosing must be deliberate, and the legend asks the question
- source: content.note
- testable: false
- manual: Read the labels in the stories: parallel, short, ordered, and the legend is a question.
- stories: [In A Group]

### radio-cmp-1 — radios belong in a ds-field group
Given radios in a `ds-field` with `group` (or alone: a radio set is a group)
When it is rendered
Then they sit in a fieldset with the field label as its legend and one message; radios with no `name` are given one shared name; `required` on the field means one is selected, with the browser's own text; `invalid` marks every radio
- source: behavior[2] · flags[field-group]
- testable: true
- stories: [In A Group]
- wcag: 1.3.1, 3.3.1
