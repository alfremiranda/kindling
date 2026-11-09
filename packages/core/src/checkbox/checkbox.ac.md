---
component: checkbox
spec: checkbox.spec.json
specVersion: 0.2.0
generated: "2026-11-06"
sections: [building, interaction, transition, responsive, accessibility, content, composition]
counts: { total: 28, testable: 25, manual: 3 }
criteria:
  - { id: checkbox-bld-1, section: building, title: "every state is drawn from component tokens", given: "a checkbox in every state (default, hover, focus, disabled, error) and as unchecked, checked and mixed, in light and dark", when: "it is rendered", then: "the box fill and border, the mark and the label and description colours equal `checkbox/<property>/<state>` for that state, and the rules follow the precedence in source order", source: "matrix · tokens · 05 F3", testable: true, stories: ["Overview"] }
  - { id: checkbox-bld-2, section: building, title: "the box is a square of the icon size", given: "every size", when: "the checkbox is rendered", then: "the box is `size/icon/md` (20) or `size/icon/sm` (16) square with `radius/indicator`, a `size/border/default` border and a `size/icon/sm` mark, and the gap to the text is `spacing/inline/md` (12) and the label-to-description gap is `spacing/stack/2xs` (2)", source: "tokens · 05 F3", testable: true, stories: ["Small", "Medium"] }
  - { id: checkbox-bld-3, section: building, title: "the text uses the body styles", given: "every size, with a label and a description", when: "the checkbox is rendered", then: "the label is `typography/body/md` (`body/sm` at sm) and the description is `typography/body/sm`", source: "typography", testable: true, stories: ["With Description"] }
  - { id: checkbox-bld-4, section: building, title: "the box stays on line one", given: "a label long enough to wrap", when: "the checkbox is rendered", then: "the label wraps beside the box and the box keeps its size and stays on the first line", source: "behavior[4]", testable: true, stories: ["Long Label"] }
  - { id: checkbox-bld-5, section: building, title: "defaults and structure", given: "no props given", when: "the checkbox is rendered", then: "`size` is `md`, it is not checked, indeterminate, required, disabled or invalid, `value` is \"on\", and the native control is a checkbox inside the label with no role or aria attribute on the host", source: "props", testable: true, stories: ["Playground"] }
  - { id: checkbox-int-1, section: interaction, title: "a click toggles it", given: "an enabled checkbox", when: "the box or the label text is clicked", then: "it toggles and `ds-change` fires once: the whole row is the hit area", source: "behavior[0] · a11y.keyboard", testable: true, stories: ["Playground"], wcag: ["2.5.8"] }
  - { id: checkbox-int-2, section: interaction, title: "Space toggles and Enter does not", given: "a focused checkbox", when: "Space or Enter is pressed", then: "Space toggles it and Enter does nothing, as a native checkbox", source: "a11y.keyboard · behavior[2]", testable: false, manual: "Tab to the Playground checkbox and press Space (it toggles), then Enter (nothing happens). apps/storybook/scripts/verify-checkbox-browser.mjs presses both keys in Chromium and checks the state and the event count.", stories: ["Playground"], wcag: ["2.1.1"] }
  - { id: checkbox-int-3, section: interaction, title: "the event", given: "a checkbox with a value", when: "the user toggles it", then: "`ds-change` carries `{ checked, indeterminate, value }`, bubbles and is composed, and the native `change` does not leave the shadow root", source: "events[0]", testable: true, stories: ["Playground"] }
  - { id: checkbox-int-4, section: interaction, title: "a mixed checkbox checks on activation", given: "a checkbox that is indeterminate (also when it was checked)", when: "it is activated", then: "it becomes checked and `indeterminate` is cleared", source: "stateModel.precedence[2]", testable: true, stories: ["Indeterminate", "Select All"] }
  - { id: checkbox-int-5, section: interaction, title: "disabled keeps focus and ignores activation", given: "`disabled` is set", when: "it is clicked, or focused and Space is pressed", then: "it keeps `aria-disabled=\"true\"` (not the native attribute), can still be focused, does not toggle and fires no event (R8)", source: "props[disabled] · stateModel.precedence[0]", testable: true, stories: ["Disabled"], wcag: ["4.1.2"] }
  - { id: checkbox-int-6, section: interaction, title: "it takes part in a form", given: "a checkbox with `name` and `value` in a form", when: "the form is submitted or reset", then: "a checked box submits name=value, an unchecked or disabled one submits nothing, and a reset goes back to the attributes as written", source: "props[name,value] · behavior[0]", testable: true, stories: ["In A Form"] }
  - { id: checkbox-int-7, section: interaction, title: "required means checked", given: "`required` is set", when: "the form is submitted while it is unchecked", then: "it is value-missing with the browser's own message, the form blocks, and checking it makes it valid; the native input carries `aria-required` and never the native `required`", source: "props[required]", testable: true, stories: ["In A Form"], wcag: ["3.3.1"] }
  - { id: checkbox-int-8, section: interaction, title: "a hidden label needs a name", given: "`hide-label` is set", when: "it is rendered", then: "the visible label is removed, and one console warning says an `aria-label` is needed when there is none", source: "props[hide-label]", testable: true, stories: ["Hidden Label"], wcag: ["4.1.2"] }
  - { id: checkbox-int-9, section: interaction, title: "the description is the control's description", given: "a description given as the attribute or the slot", when: "it is rendered", then: "it is wired as the native input's accessible description, and a `ds-field` message set as `aria-description` is mirrored too", source: "props[description] · slots", testable: true, stories: ["With Description"], wcag: ["1.3.1"] }
  - { id: checkbox-int-10, section: interaction, title: "invalid draws the error border while unchecked", given: "`invalid` is set", when: "it is rendered unchecked and checked", then: "the native input has `aria-invalid`; only the unchecked box draws `checkbox/border/error`, and a checked box keeps its fill; the host is never invalid to assistive technology by itself", source: "stateModel.precedence[1]", testable: true, stories: ["Error"], wcag: ["1.4.1", "3.3.1"] }
  - { id: checkbox-int-11, section: interaction, title: "state set from code shows without an event", given: "`checked` or `indeterminate` is set from code", when: "the property changes", then: "the box and the mark (a check or a minus) follow, the form value follows, and no `ds-change` is fired", source: "events[0] · props[checked]", testable: true, stories: ["Checked", "Indeterminate"] }
  - { id: checkbox-trn-1, section: transition, title: "the box changes colour over duration/fast", given: "a checkbox that changes state", when: "hover or a toggle changes the fill or the border", then: "the fill and the border change over `duration/fast` with `easing/standard`, the mark appears with no animation of its own, and nothing moves under reduced motion", source: "motion[0] · a11y.reducedMotion", testable: true, stories: ["Hover"], wcag: ["2.3.3"] }
  - { id: checkbox-rsp-1, section: responsive, title: "the row reaches the touch target", given: "tablet or mobile, and a label-less checkbox", when: "it is rendered", then: "below 1280 px a transparent extender makes the row at least `size/touch/target` tall; a checkbox with no label keeps a 24 by 24 target", source: "a11y.targetSize", testable: true, stories: ["Hidden Label"], wcag: ["2.5.8"] }
  - { id: checkbox-rsp-2, section: responsive, title: "a long label never widens the page", given: "a long label and a long unbroken word at 320 px", when: "it is rendered", then: "the label wraps, nothing overflows, and the page does not scroll sideways", source: "behavior[4] · SC 1.4.10", testable: true, stories: ["Long Label"], wcag: ["1.4.10"] }
  - { id: checkbox-a11y-1, section: accessibility, title: "one named checkbox", given: "a checkbox with a visible or a hidden label", when: "the accessibility tree is read", then: "there is one focusable checkbox named by the label (or by `aria-label` when hidden), with no ARIA on the host", source: "a11y.role · a11y.accessibleName", testable: true, stories: ["Playground", "Hidden Label"], wcag: ["4.1.2", "1.3.1"] }
  - { id: checkbox-a11y-2, section: accessibility, title: "mixed is exposed as mixed", given: "an indeterminate checkbox", when: "the accessibility tree is read", then: "the native input is indeterminate, which assistive technology reports as mixed", source: "a11y.states", testable: true, stories: ["Indeterminate"], wcag: ["4.1.2"] }
  - { id: checkbox-a11y-3, section: accessibility, title: "a visible focus ring around the box", given: "keyboard focus", when: "the checkbox is focused with Tab", then: "a double ring of `size/border/focus` in `color/action/primary/focus` is drawn around the box only, and not on a mouse click", source: "a11y.focus", testable: false, manual: "Tab to the Focus story and a Playground checkbox: a double ring is drawn around the box only, and a mouse click draws none. apps/storybook/scripts/verify-checkbox-browser.mjs checks the computed outline in Chromium.", stories: ["Focus"], wcag: ["2.4.7", "1.4.11"] }
  - { id: checkbox-a11y-4, section: accessibility, title: "a label-less checkbox keeps a 24 by 24 target", given: "every size, with and without a label", when: "targets are measured", then: "a checkbox with no label is at least `size/touch/min` (24) square; a labelled row is its whole label, so it is as tall as the text as drawn (20 at sm, 24 at md on desktop) and 44 below 1280 px through the extender (SC 2.5.8 spacing exception for the sm desktop row)", source: "a11y.targetSize · SC 2.5.8", testable: true, stories: ["Hidden Label"], wcag: ["2.5.8"] }
  - { id: checkbox-a11y-5, section: accessibility, title: "invalid is never colour alone", given: "`invalid` is set", when: "it is read by assistive technology", then: "`aria-invalid` is set and the `ds-field` message describes it", source: "a11y.states · SC 1.4.1", testable: true, stories: ["Error"], wcag: ["1.4.1"] }
  - { id: checkbox-a11y-6, section: accessibility, title: "axe finds nothing", given: "every story in light and dark", when: "axe runs with contrast", then: "there are no violations", source: "a11y", testable: true, stories: ["Overview"], wcag: ["1.4.3", "4.1.2"] }
  - { id: checkbox-cnt-1, section: content, title: "the label says what happens when checked", given: "a label written for a checkbox", when: "a person reads it", then: "it states what happens when checked, positively, in sentence case with no trailing punctuation; consent labels name what is agreed to", source: "content.note", testable: false, manual: "Read the labels in the stories: each says what happens when checked, in sentence case, with no trailing punctuation.", stories: ["Playground"] }
  - { id: checkbox-cmp-1, section: composition, title: "a group is a ds-field with group", given: "several checkboxes in a `ds-field` with `group`", when: "it is rendered", then: "they sit in a fieldset with the field label as its legend, one message for the group described on the fieldset, and `required` on the field means at least one is checked", source: "behavior[3] · flags[field-group]", testable: true, stories: ["In A Group"], wcag: ["1.3.1", "3.3.1"] }
  - { id: checkbox-cmp-2, section: composition, title: "a ds-field wires what it wraps", given: "a checkbox in a `ds-field`", when: "it is rendered", then: "the field sets `in-field` and the size, sets `invalid` when the form does, and puts them back when the checkbox leaves", source: "props[invalid]", testable: true, stories: ["In A Group"] }
---

### checkbox-bld-1 — every state is drawn from component tokens
Given a checkbox in every state (default, hover, focus, disabled, error) and as unchecked, checked and mixed, in light and dark
When it is rendered
Then the box fill and border, the mark and the label and description colours equal `checkbox/<property>/<state>` for that state, and the rules follow the precedence in source order
- source: matrix · tokens · 05 F3
- testable: true
- stories: [Overview]

### checkbox-bld-2 — the box is a square of the icon size
Given every size
When the checkbox is rendered
Then the box is `size/icon/md` (20) or `size/icon/sm` (16) square with `radius/indicator`, a `size/border/default` border and a `size/icon/sm` mark, and the gap to the text is `spacing/inline/md` (12) and the label-to-description gap is `spacing/stack/2xs` (2)
- source: tokens · 05 F3
- testable: true
- stories: [Small, Medium]

### checkbox-bld-3 — the text uses the body styles
Given every size, with a label and a description
When the checkbox is rendered
Then the label is `typography/body/md` (`body/sm` at sm) and the description is `typography/body/sm`
- source: typography
- testable: true
- stories: [With Description]

### checkbox-bld-4 — the box stays on line one
Given a label long enough to wrap
When the checkbox is rendered
Then the label wraps beside the box and the box keeps its size and stays on the first line
- source: behavior[4]
- testable: true
- stories: [Long Label]

### checkbox-bld-5 — defaults and structure
Given no props given
When the checkbox is rendered
Then `size` is `md`, it is not checked, indeterminate, required, disabled or invalid, `value` is "on", and the native control is a checkbox inside the label with no role or aria attribute on the host
- source: props
- testable: true
- stories: [Playground]

### checkbox-int-1 — a click toggles it
Given an enabled checkbox
When the box or the label text is clicked
Then it toggles and `ds-change` fires once: the whole row is the hit area
- source: behavior[0] · a11y.keyboard
- testable: true
- stories: [Playground]
- wcag: 2.5.8

### checkbox-int-2 — Space toggles and Enter does not
Given a focused checkbox
When Space or Enter is pressed
Then Space toggles it and Enter does nothing, as a native checkbox
- source: a11y.keyboard · behavior[2]
- testable: false
- manual: Tab to the Playground checkbox and press Space (it toggles), then Enter (nothing happens). apps/storybook/scripts/verify-checkbox-browser.mjs presses both keys in Chromium and checks the state and the event count.
- stories: [Playground]
- wcag: 2.1.1

### checkbox-int-3 — the event
Given a checkbox with a value
When the user toggles it
Then `ds-change` carries `{ checked, indeterminate, value }`, bubbles and is composed, and the native `change` does not leave the shadow root
- source: events[0]
- testable: true
- stories: [Playground]

### checkbox-int-4 — a mixed checkbox checks on activation
Given a checkbox that is indeterminate (also when it was checked)
When it is activated
Then it becomes checked and `indeterminate` is cleared
- source: stateModel.precedence[2]
- testable: true
- stories: [Indeterminate, Select All]

### checkbox-int-5 — disabled keeps focus and ignores activation
Given `disabled` is set
When it is clicked, or focused and Space is pressed
Then it keeps `aria-disabled="true"` (not the native attribute), can still be focused, does not toggle and fires no event (R8)
- source: props[disabled] · stateModel.precedence[0]
- testable: true
- stories: [Disabled]
- wcag: 4.1.2

### checkbox-int-6 — it takes part in a form
Given a checkbox with `name` and `value` in a form
When the form is submitted or reset
Then a checked box submits name=value, an unchecked or disabled one submits nothing, and a reset goes back to the attributes as written
- source: props[name,value] · behavior[0]
- testable: true
- stories: [In A Form]

### checkbox-int-7 — required means checked
Given `required` is set
When the form is submitted while it is unchecked
Then it is value-missing with the browser's own message, the form blocks, and checking it makes it valid; the native input carries `aria-required` and never the native `required`
- source: props[required]
- testable: true
- stories: [In A Form]
- wcag: 3.3.1

### checkbox-int-8 — a hidden label needs a name
Given `hide-label` is set
When it is rendered
Then the visible label is removed, and one console warning says an `aria-label` is needed when there is none
- source: props[hide-label]
- testable: true
- stories: [Hidden Label]
- wcag: 4.1.2

### checkbox-int-9 — the description is the control's description
Given a description given as the attribute or the slot
When it is rendered
Then it is wired as the native input's accessible description, and a `ds-field` message set as `aria-description` is mirrored too
- source: props[description] · slots
- testable: true
- stories: [With Description]
- wcag: 1.3.1

### checkbox-int-10 — invalid draws the error border while unchecked
Given `invalid` is set
When it is rendered unchecked and checked
Then the native input has `aria-invalid`; only the unchecked box draws `checkbox/border/error`, and a checked box keeps its fill; the host is never invalid to assistive technology by itself
- source: stateModel.precedence[1]
- testable: true
- stories: [Error]
- wcag: 1.4.1, 3.3.1

### checkbox-int-11 — state set from code shows without an event
Given `checked` or `indeterminate` is set from code
When the property changes
Then the box and the mark (a check or a minus) follow, the form value follows, and no `ds-change` is fired
- source: events[0] · props[checked]
- testable: true
- stories: [Checked, Indeterminate]

### checkbox-trn-1 — the box changes colour over duration/fast
Given a checkbox that changes state
When hover or a toggle changes the fill or the border
Then the fill and the border change over `duration/fast` with `easing/standard`, the mark appears with no animation of its own, and nothing moves under reduced motion
- source: motion[0] · a11y.reducedMotion
- testable: true
- stories: [Hover]
- wcag: 2.3.3

### checkbox-rsp-1 — the row reaches the touch target
Given tablet or mobile, and a label-less checkbox
When it is rendered
Then below 1280 px a transparent extender makes the row at least `size/touch/target` tall; a checkbox with no label keeps a 24 by 24 target
- source: a11y.targetSize
- testable: true
- stories: [Hidden Label]
- wcag: 2.5.8

### checkbox-rsp-2 — a long label never widens the page
Given a long label and a long unbroken word at 320 px
When it is rendered
Then the label wraps, nothing overflows, and the page does not scroll sideways
- source: behavior[4] · SC 1.4.10
- testable: true
- stories: [Long Label]
- wcag: 1.4.10

### checkbox-a11y-1 — one named checkbox
Given a checkbox with a visible or a hidden label
When the accessibility tree is read
Then there is one focusable checkbox named by the label (or by `aria-label` when hidden), with no ARIA on the host
- source: a11y.role · a11y.accessibleName
- testable: true
- stories: [Playground, Hidden Label]
- wcag: 4.1.2, 1.3.1

### checkbox-a11y-2 — mixed is exposed as mixed
Given an indeterminate checkbox
When the accessibility tree is read
Then the native input is indeterminate, which assistive technology reports as mixed
- source: a11y.states
- testable: true
- stories: [Indeterminate]
- wcag: 4.1.2

### checkbox-a11y-3 — a visible focus ring around the box
Given keyboard focus
When the checkbox is focused with Tab
Then a double ring of `size/border/focus` in `color/action/primary/focus` is drawn around the box only, and not on a mouse click
- source: a11y.focus
- testable: false
- manual: Tab to the Focus story and a Playground checkbox: a double ring is drawn around the box only, and a mouse click draws none. apps/storybook/scripts/verify-checkbox-browser.mjs checks the computed outline in Chromium.
- stories: [Focus]
- wcag: 2.4.7, 1.4.11

### checkbox-a11y-4 — a label-less checkbox keeps a 24 by 24 target
Given every size, with and without a label
When targets are measured
Then a checkbox with no label is at least `size/touch/min` (24) square; a labelled row is its whole label, so it is as tall as the text as drawn (20 at sm, 24 at md on desktop) and 44 below 1280 px through the extender (SC 2.5.8 spacing exception for the sm desktop row)
- source: a11y.targetSize · SC 2.5.8
- testable: true
- stories: [Hidden Label]
- wcag: 2.5.8

### checkbox-a11y-5 — invalid is never colour alone
Given `invalid` is set
When it is read by assistive technology
Then `aria-invalid` is set and the `ds-field` message describes it
- source: a11y.states · SC 1.4.1
- testable: true
- stories: [Error]
- wcag: 1.4.1

### checkbox-a11y-6 — axe finds nothing
Given every story in light and dark
When axe runs with contrast
Then there are no violations
- source: a11y
- testable: true
- stories: [Overview]
- wcag: 1.4.3, 4.1.2

### checkbox-cnt-1 — the label says what happens when checked
Given a label written for a checkbox
When a person reads it
Then it states what happens when checked, positively, in sentence case with no trailing punctuation; consent labels name what is agreed to
- source: content.note
- testable: false
- manual: Read the labels in the stories: each says what happens when checked, in sentence case, with no trailing punctuation.
- stories: [Playground]

### checkbox-cmp-1 — a group is a ds-field with group
Given several checkboxes in a `ds-field` with `group`
When it is rendered
Then they sit in a fieldset with the field label as its legend, one message for the group described on the fieldset, and `required` on the field means at least one is checked
- source: behavior[3] · flags[field-group]
- testable: true
- stories: [In A Group]
- wcag: 1.3.1, 3.3.1

### checkbox-cmp-2 — a ds-field wires what it wraps
Given a checkbox in a `ds-field`
When it is rendered
Then the field sets `in-field` and the size, sets `invalid` when the form does, and puts them back when the checkbox leaves
- source: props[invalid]
- testable: true
- stories: [In A Group]
