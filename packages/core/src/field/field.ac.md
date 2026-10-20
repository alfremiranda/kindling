---
component: field
spec: field.spec.json
specVersion: 0.2.0
generated: "2026-10-20"
sections: [building, interaction, transition, responsive, accessibility, content, composition]
counts: { total: 37, testable: 29, manual: 8 }
criteria:
  - { id: field-bld-1, section: building, title: "label, marker, helper, error and icon colours come from tokens", given: "state ∈ {default, error}, mode ∈ {light, dark}, `required` is true", when: "the field is rendered", then: "the label text resolves to `field/label/foreground`, the asterisk to `field/required/foreground`, the message text to `field/helper/foreground` (default) or `field/error/foreground` (error) and the alert-circle icon to `field/error/icon`", source: "matrix · tokens · 05 F3", testable: true, stories: ["Overview"] }
  - { id: field-bld-2, section: building, title: "spacing and icon size come from tokens", given: "any size, the error state", when: "the field is rendered", then: "the label row and the message row are `spacing/stack/xs` apart, the label and its asterisk and the icon and the message text are `spacing/inline/xs` apart, and the icon is `size/icon/sm`", source: "tokens · 05 F3", testable: true, stories: ["Medium", "Error"] }
  - { id: field-bld-3, section: building, title: "type styles come from tokens", given: "size ∈ {sm, md, lg}", when: "the field is rendered", then: "the label and the asterisk use `typography/label/sm` at sm and `typography/label/md` otherwise, and the message text uses `typography/body/sm` at every size", source: "tokens · typography.bindings · 05 F3", testable: true, stories: ["Small", "Medium", "Large"] }
  - { id: field-bld-4, section: building, title: "defaults with no props", given: "no props given", when: "the field is rendered", then: "`size` is `md`, `label` is \"Label\", `message` is \"Helper text\", `show-message` is true, `required` and `invalid` are false and `for` is empty", source: "props[].default", testable: true, stories: ["Playground"] }
  - { id: field-bld-5, section: building, title: "paints no box of its own", given: "any state", when: "the field is rendered", then: "the root has no background, no border, no padding and no minimum height: every box on screen belongs to the control it wraps", source: "behavior[4] · 02 · Anatomy", testable: true, stories: ["Medium"] }
  - { id: field-bld-6, section: building, title: "fills its container", given: "the field in containers of different widths", when: "the field is rendered", then: "it fills the container's inline axis and has no intrinsic width", source: "anatomy · 02 · Anatomy", testable: true, stories: ["Medium"] }
  - { id: field-int-1, section: interaction, title: "invalid swaps the message colour and reveals the icon", given: "a field with a message", when: "`invalid` becomes true", then: "the message text resolves from `field/helper/foreground` to `field/error/foreground` and the alert-circle icon appears; the message node is the same node", source: "stateModel.variant · behavior[2]", testable: true, stories: ["Error"] }
  - { id: field-int-2, section: interaction, title: "show-message off removes the row", given: "`show-message` is false", when: "the field is rendered", then: "no message row is rendered, so it reserves no space, and the control has no description", source: "stateModel.precedence[1] · props[show-message]", testable: true, stories: ["Without Message"] }
  - { id: field-int-3, section: interaction, title: "required reveals the asterisk and reaches the control", given: "`required` is true", when: "the field is rendered", then: "the asterisk is shown in `field/required/foreground` and the slotted control has `aria-required=\"true\"` set, not the native `required`; with `required` false neither is present", source: "props[required] · a11y.states", testable: true, stories: ["Required"] }
  - { id: field-int-4, section: interaction, title: "clicking the label focuses the control", given: "a field with an enabled control", when: "the label is clicked", then: "focus moves to the control", source: "a11y.keyboard[1]", testable: true, stories: ["Playground"] }
  - { id: field-int-5, section: interaction, title: "the label and message are not focus stops", given: "a field with a control", when: "the field is rendered", then: "the label, the asterisk, the message and the icon have no `tabindex` and are not focusable", source: "a11y.keyboard[0] · a11y.focus.model", testable: true, stories: ["Playground"] }
  - { id: field-int-6, section: interaction, title: "the label keeps its colour when the control is disabled", given: "the slotted control is disabled", when: "the field is rendered", then: "the label still resolves to `field/label/foreground`: nothing in the field depends on the control being disabled", source: "behavior[3] · flags[label-on-disabled]", testable: true, stories: ["Disabled Control"] }
  - { id: field-int-7, section: interaction, title: "size is forwarded to the control", given: "size ∈ {sm, md, lg}", when: "the field is rendered", then: "the slotted control's `size` is the same size", source: "props[size] · behavior[5]", testable: true, stories: ["Small", "Medium", "Large"] }
  - { id: field-int-8, section: interaction, title: "invalid reaches the control", given: "`invalid` is true, then false", when: "the field is rendered", then: "the slotted control has `invalid` set, then cleared", source: "props[invalid] · a11y.states", testable: true, stories: ["Error"] }
  - { id: field-trn-1, section: transition, title: "no motion", given: "n/a", when: "n/a", then: "Not applicable — the block documents no motion; the field has no transition or animation", source: "motion · a11y.reducedMotion", testable: false, manual: "Not applicable — a11y.reducedMotion says \"no motion\". field-a11y-10 asserts the stylesheet has no transition, animation or transform.", stories: ["Overview"], notApplicable: true }
  - { id: field-rsp-1, section: responsive, title: "no per-device differences", given: "n/a", when: "n/a", then: "Not applicable — no per-device differences are documented; the control owns the touch target and the F28 extender", source: "responsive · a11y.targetSize", testable: false, manual: "Not applicable — the block documents no per-device differences and the field adds no hit area (field-a11y-11); the control's own rules apply.", stories: ["Overview"], notApplicable: true }
  - { id: field-a11y-1, section: accessibility, title: "no role of its own", given: "a field with a control", when: "the field is rendered", then: "the root has no role and no `tabindex`, and the slotted control keeps its own role", source: "a11y.role · SC 4.1.2", testable: true, stories: ["Playground"], wcag: ["4.1.2"] }
  - { id: field-a11y-2, section: accessibility, title: "the label is the control's accessible name", given: "a field with a `label` and a slotted control", when: "the field is rendered, then `label` changes", then: "the control's accessible name is the label text and follows the change; the control's placeholder is never its name", source: "a11y.accessibleName · SC 1.3.1 · SC 3.3.2 · SC 4.1.2", testable: true, stories: ["Playground"], wcag: ["1.3.1", "3.3.2", "4.1.2"] }
  - { id: field-a11y-3, section: accessibility, title: "the message is the control's description", given: "a field with a message, in the default and the error state", when: "the field is rendered", then: "the control's accessible description is the message text (the helper, or the error while invalid); it is absent when the message is hidden or empty", source: "a11y.states · SC 1.3.1 · SC 3.3.1", testable: true, stories: ["Playground", "Error", "Without Message"], wcag: ["1.3.1", "3.3.1"] }
  - { id: field-a11y-4, section: accessibility, title: "ARIA states are exposed by the control", given: "`required` and `invalid` are true", when: "the field is rendered", then: "the control is marked required with `aria-required` and exposes invalid, and a pristine required control is not reported invalid", source: "a11y.states · SC 4.1.2", testable: false, manual: "Open Required and Error in Storybook with a screen reader: the select is announced as required, and in the error state as invalid with the message as its description; in Required, before any interaction, it is not announced as invalid. Chromium's accessibility tree lists no required property for a select, so only the DOM (aria-required on the native select) is asserted automatically; verify-field-browser.mjs asserts the invalid state and the description in the tree.", stories: ["Required", "Error"], wcag: ["4.1.2"] }
  - { id: field-a11y-5, section: accessibility, title: "decorative parts are hidden from assistive technology", given: "a required field in the error state", when: "the field is rendered", then: "the asterisk and the alert-circle icon are `aria-hidden=\"true\"`", source: "parts[required] · parts[icon] · SC 1.1.1", testable: true, stories: ["Required", "Error"], wcag: ["1.1.1"] }
  - { id: field-a11y-6, section: accessibility, title: "contrast in both modes", given: "mode ∈ {light, dark}", when: "the field is rendered", then: "the label, asterisk, helper and error text are ≥ 4.5:1 against `color/background/default` and `color/background/subtle`, and the error icon is ≥ 3:1", source: "tokens · SC 1.4.3 · SC 1.4.11", testable: true, stories: ["Overview"], wcag: ["1.4.3", "1.4.11"] }
  - { id: field-a11y-7, section: accessibility, title: "error is never colour alone", given: "`invalid` is true", when: "the field is rendered", then: "the error is shown as an alert-circle icon and text, not only as a colour change", source: "SC 1.4.1 · parts[icon]", testable: true, stories: ["Error"], wcag: ["1.4.1"] }
  - { id: field-a11y-8, section: accessibility, title: "zoom and reflow", given: "200 % zoom or a 320 px wide viewport", when: "the field is rendered", then: "no content or functionality is lost", source: "SC 1.4.4 · SC 1.4.10", testable: false, manual: "Zoom the Overview story to 200 % and narrow the window to 320 px: the label and message wrap and nothing is clipped. verify-field-browser.mjs checks the 320 px case.", stories: ["Overview"], wcag: ["1.4.4", "1.4.10"] }
  - { id: field-a11y-9, section: accessibility, title: "zero axe violations", given: "every story, in light and dark", when: "axe runs", then: "there are no violations", source: "axe", testable: true, stories: ["Overview"] }
  - { id: field-a11y-10, section: accessibility, title: "no motion", given: "`prefers-reduced-motion` set or not", when: "the field is rendered", then: "the field defines no transition, animation or transform, so there is nothing to reduce", source: "a11y.reducedMotion · SC 2.3.3", testable: true, stories: ["Overview"], wcag: ["2.3.3"] }
  - { id: field-a11y-11, section: accessibility, title: "adds no hit area", given: "any size, any device", when: "the field is rendered", then: "the field adds no minimum height, extender or padding: the control's own target size applies", source: "a11y.targetSize · SC 2.5.8", testable: true, stories: ["Medium"], wcag: ["2.5.8"] }
  - { id: field-cnt-1, section: content, title: "long label and message wrap", given: "a long label and a long message in a narrow container", when: "the field is rendered", then: "both wrap inside the container and nothing overflows it", source: "content.note · 07 C-a", testable: false, manual: "Edit label and message in the Playground story to a long sentence with the canvas narrowed: both wrap. verify-field-browser.mjs checks a 70-character unbreakable word at 200 px.", stories: ["Overview"] }
  - { id: field-cnt-2, section: content, title: "editorial rules", given: "label, helper and error text written for a form", when: "the field is rendered", then: "the label names the data in sentence case with no trailing colon, the helper is a format hint written before anything goes wrong, and the error says what is wrong and what to do", source: "content.note", testable: false, manual: "Editorial review of the strings in the stories and in the product: \"Country\" not \"Select your country\"; \"Choose a country\" not \"Invalid input\"; required is the asterisk plus one \"* Required\" legend per form.", stories: ["Overview"] }
  - { id: field-cnt-3, section: content, title: "right-to-left", given: "n/a", when: "n/a", then: "Not applicable — the block declares no rtl rule", source: "content.rtl", testable: false, manual: "Not applicable — the block declares no rtl rule; the layout uses logical properties where it can.", stories: ["Overview"], notApplicable: true }
  - { id: field-cmp-1, section: composition, title: "public and internal parts", given: "a field", when: "the field is rendered", then: "root, label and message are public parts (`::part(root)`, `::part(label)`, `::part(message)`); the asterisk and the icon are internal and have no part name", source: "parts[]", testable: true, stories: ["Overview"] }
  - { id: field-cmp-2, section: composition, title: "a label, the slotted control and one message node", given: "a field with a control", when: "the field is rendered", then: "it renders one `<label>`, the default slot holding the control, and one message node; never two messages", source: "behavior[0]", testable: true, stories: ["Playground"] }
  - { id: field-cmp-3, section: composition, title: "an id for the control when it has none", given: "a control with no `id`, and one with an `id`", when: "the field is rendered", then: "the first gets a unique `id` and the second keeps its own", source: "behavior[1] · props[for]", testable: true, stories: ["Playground"] }
  - { id: field-cmp-4, section: composition, title: "helper and error share one message node", given: "a field with a message", when: "`invalid` toggles", then: "the same message element stays in place, with the same text, and never doubles up", source: "behavior[2] · stateModel.precedence[0]", testable: true, stories: ["Error"] }
  - { id: field-cmp-5, section: composition, title: "what the field set is restored when the control leaves", given: "a control the field has wired", when: "the control is removed from the field, or the field is removed", then: "`size`, `invalid`, `aria-required`, `aria-label` and `aria-description` on the control go back to what they were before the field set them", source: "behavior[1]", testable: true, stories: ["Playground"] }
  - { id: field-cmp-6, section: composition, title: "works with any control, not only ds-select", given: "a native `<input>` in the slot", when: "the field is rendered", then: "the label becomes its accessible name, the message its description, and `aria-required` and `size` are forwarded the same way", source: "flags[control-agnostic]", testable: true, stories: ["Playground"] }
  - { id: field-cmp-7, section: composition, title: "a real ds-select inside the field", given: "a `ds-select` in the slot", when: "the field is rendered", then: "the select's accessible name is the label, its description is the message, and it is marked required and exposes invalid while the field is", source: "behavior[1] · a11y.states", testable: false, manual: "Storybook › Playground, Required and Error: with VoiceOver or NVDA the select is announced with its label, \"required\" and, in the error state, \"invalid\" and the message. verify-field-browser.mjs asserts the same accessibility tree in Chromium.", stories: ["Playground", "Error", "Required"], wcag: ["1.3.1", "3.3.1", "4.1.2"] }
---

### field-bld-1 — label, marker, helper, error and icon colours come from tokens
Given state ∈ {default, error}, mode ∈ {light, dark}, `required` is true
When the field is rendered
Then the label text resolves to `field/label/foreground`, the asterisk to `field/required/foreground`, the message text to `field/helper/foreground` (default) or `field/error/foreground` (error) and the alert-circle icon to `field/error/icon`
- source: matrix · tokens · 05 F3
- testable: true
- stories: [Overview]

### field-bld-2 — spacing and icon size come from tokens
Given any size, the error state
When the field is rendered
Then the label row and the message row are `spacing/stack/xs` apart, the label and its asterisk and the icon and the message text are `spacing/inline/xs` apart, and the icon is `size/icon/sm`
- source: tokens · 05 F3
- testable: true
- stories: [Medium, Error]

### field-bld-3 — type styles come from tokens
Given size ∈ {sm, md, lg}
When the field is rendered
Then the label and the asterisk use `typography/label/sm` at sm and `typography/label/md` otherwise, and the message text uses `typography/body/sm` at every size
- source: tokens · typography.bindings · 05 F3
- testable: true
- stories: [Small, Medium, Large]

### field-bld-4 — defaults with no props
Given no props given
When the field is rendered
Then `size` is `md`, `label` is "Label", `message` is "Helper text", `show-message` is true, `required` and `invalid` are false and `for` is empty
- source: props[].default
- testable: true
- stories: [Playground]

### field-bld-5 — paints no box of its own
Given any state
When the field is rendered
Then the root has no background, no border, no padding and no minimum height: every box on screen belongs to the control it wraps
- source: behavior[4] · 02 · Anatomy
- testable: true
- stories: [Medium]

### field-bld-6 — fills its container
Given the field in containers of different widths
When the field is rendered
Then it fills the container's inline axis and has no intrinsic width
- source: anatomy · 02 · Anatomy
- testable: true
- stories: [Medium]

### field-int-1 — invalid swaps the message colour and reveals the icon
Given a field with a message
When `invalid` becomes true
Then the message text resolves from `field/helper/foreground` to `field/error/foreground` and the alert-circle icon appears; the message node is the same node
- source: stateModel.variant · behavior[2]
- testable: true
- stories: [Error]

### field-int-2 — show-message off removes the row
Given `show-message` is false
When the field is rendered
Then no message row is rendered, so it reserves no space, and the control has no description
- source: stateModel.precedence[1] · props[show-message]
- testable: true
- stories: [Without Message]

### field-int-3 — required reveals the asterisk and reaches the control
Given `required` is true
When the field is rendered
Then the asterisk is shown in `field/required/foreground` and the slotted control has `aria-required="true"` set, not the native `required`; with `required` false neither is present
- source: props[required] · a11y.states
- testable: true
- stories: [Required]

### field-int-4 — clicking the label focuses the control
Given a field with an enabled control
When the label is clicked
Then focus moves to the control
- source: a11y.keyboard[1]
- testable: true
- stories: [Playground]

### field-int-5 — the label and message are not focus stops
Given a field with a control
When the field is rendered
Then the label, the asterisk, the message and the icon have no `tabindex` and are not focusable
- source: a11y.keyboard[0] · a11y.focus.model
- testable: true
- stories: [Playground]

### field-int-6 — the label keeps its colour when the control is disabled
Given the slotted control is disabled
When the field is rendered
Then the label still resolves to `field/label/foreground`: nothing in the field depends on the control being disabled
- source: behavior[3] · flags[label-on-disabled]
- testable: true
- stories: [Disabled Control]

### field-int-7 — size is forwarded to the control
Given size ∈ {sm, md, lg}
When the field is rendered
Then the slotted control's `size` is the same size
- source: props[size] · behavior[5]
- testable: true
- stories: [Small, Medium, Large]

### field-int-8 — invalid reaches the control
Given `invalid` is true, then false
When the field is rendered
Then the slotted control has `invalid` set, then cleared
- source: props[invalid] · a11y.states
- testable: true
- stories: [Error]

### field-trn-1 — no motion
Given n/a
When n/a
Then Not applicable — the block documents no motion; the field has no transition or animation
- source: motion · a11y.reducedMotion
- testable: false
- manual: Not applicable — a11y.reducedMotion says "no motion". field-a11y-10 asserts the stylesheet has no transition, animation or transform.
- stories: [Overview]

### field-rsp-1 — no per-device differences
Given n/a
When n/a
Then Not applicable — no per-device differences are documented; the control owns the touch target and the F28 extender
- source: responsive · a11y.targetSize
- testable: false
- manual: Not applicable — the block documents no per-device differences and the field adds no hit area (field-a11y-11); the control's own rules apply.
- stories: [Overview]

### field-a11y-1 — no role of its own
Given a field with a control
When the field is rendered
Then the root has no role and no `tabindex`, and the slotted control keeps its own role
- source: a11y.role · SC 4.1.2
- testable: true
- stories: [Playground]

### field-a11y-2 — the label is the control's accessible name
Given a field with a `label` and a slotted control
When the field is rendered, then `label` changes
Then the control's accessible name is the label text and follows the change; the control's placeholder is never its name
- source: a11y.accessibleName · SC 1.3.1 · SC 3.3.2 · SC 4.1.2
- testable: true
- stories: [Playground]

### field-a11y-3 — the message is the control's description
Given a field with a message, in the default and the error state
When the field is rendered
Then the control's accessible description is the message text (the helper, or the error while invalid); it is absent when the message is hidden or empty
- source: a11y.states · SC 1.3.1 · SC 3.3.1
- testable: true
- stories: [Playground, Error, Without Message]

### field-a11y-4 — ARIA states are exposed by the control
Given `required` and `invalid` are true
When the field is rendered
Then the control is marked required with `aria-required` and exposes invalid, and a pristine required control is not reported invalid
- source: a11y.states · SC 4.1.2
- testable: false
- manual: Open Required and Error in Storybook with a screen reader: the select is announced as required, and in the error state as invalid with the message as its description; in Required, before any interaction, it is not announced as invalid. Chromium's accessibility tree lists no required property for a select, so only the DOM (aria-required on the native select) is asserted automatically; verify-field-browser.mjs asserts the invalid state and the description in the tree.
- stories: [Required, Error]

### field-a11y-5 — decorative parts are hidden from assistive technology
Given a required field in the error state
When the field is rendered
Then the asterisk and the alert-circle icon are `aria-hidden="true"`
- source: parts[required] · parts[icon] · SC 1.1.1
- testable: true
- stories: [Required, Error]

### field-a11y-6 — contrast in both modes
Given mode ∈ {light, dark}
When the field is rendered
Then the label, asterisk, helper and error text are ≥ 4.5:1 against `color/background/default` and `color/background/subtle`, and the error icon is ≥ 3:1
- source: tokens · SC 1.4.3 · SC 1.4.11
- testable: true
- stories: [Overview]

### field-a11y-7 — error is never colour alone
Given `invalid` is true
When the field is rendered
Then the error is shown as an alert-circle icon and text, not only as a colour change
- source: SC 1.4.1 · parts[icon]
- testable: true
- stories: [Error]

### field-a11y-8 — zoom and reflow
Given 200 % zoom or a 320 px wide viewport
When the field is rendered
Then no content or functionality is lost
- source: SC 1.4.4 · SC 1.4.10
- testable: false
- manual: Zoom the Overview story to 200 % and narrow the window to 320 px: the label and message wrap and nothing is clipped. verify-field-browser.mjs checks the 320 px case.
- stories: [Overview]

### field-a11y-9 — zero axe violations
Given every story, in light and dark
When axe runs
Then there are no violations
- source: axe
- testable: true
- stories: [Overview]

### field-a11y-10 — no motion
Given `prefers-reduced-motion` set or not
When the field is rendered
Then the field defines no transition, animation or transform, so there is nothing to reduce
- source: a11y.reducedMotion · SC 2.3.3
- testable: true
- stories: [Overview]

### field-a11y-11 — adds no hit area
Given any size, any device
When the field is rendered
Then the field adds no minimum height, extender or padding: the control's own target size applies
- source: a11y.targetSize · SC 2.5.8
- testable: true
- stories: [Medium]

### field-cnt-1 — long label and message wrap
Given a long label and a long message in a narrow container
When the field is rendered
Then both wrap inside the container and nothing overflows it
- source: content.note · 07 C-a
- testable: false
- manual: Edit label and message in the Playground story to a long sentence with the canvas narrowed: both wrap. verify-field-browser.mjs checks a 70-character unbreakable word at 200 px.
- stories: [Overview]

### field-cnt-2 — editorial rules
Given label, helper and error text written for a form
When the field is rendered
Then the label names the data in sentence case with no trailing colon, the helper is a format hint written before anything goes wrong, and the error says what is wrong and what to do
- source: content.note
- testable: false
- manual: Editorial review of the strings in the stories and in the product: "Country" not "Select your country"; "Choose a country" not "Invalid input"; required is the asterisk plus one "* Required" legend per form.
- stories: [Overview]

### field-cnt-3 — right-to-left
Given n/a
When n/a
Then Not applicable — the block declares no rtl rule
- source: content.rtl
- testable: false
- manual: Not applicable — the block declares no rtl rule; the layout uses logical properties where it can.
- stories: [Overview]

### field-cmp-1 — public and internal parts
Given a field
When the field is rendered
Then root, label and message are public parts (`::part(root)`, `::part(label)`, `::part(message)`); the asterisk and the icon are internal and have no part name
- source: parts[]
- testable: true
- stories: [Overview]

### field-cmp-2 — a label, the slotted control and one message node
Given a field with a control
When the field is rendered
Then it renders one `<label>`, the default slot holding the control, and one message node; never two messages
- source: behavior[0]
- testable: true
- stories: [Playground]

### field-cmp-3 — an id for the control when it has none
Given a control with no `id`, and one with an `id`
When the field is rendered
Then the first gets a unique `id` and the second keeps its own
- source: behavior[1] · props[for]
- testable: true
- stories: [Playground]

### field-cmp-4 — helper and error share one message node
Given a field with a message
When `invalid` toggles
Then the same message element stays in place, with the same text, and never doubles up
- source: behavior[2] · stateModel.precedence[0]
- testable: true
- stories: [Error]

### field-cmp-5 — what the field set is restored when the control leaves
Given a control the field has wired
When the control is removed from the field, or the field is removed
Then `size`, `invalid`, `aria-required`, `aria-label` and `aria-description` on the control go back to what they were before the field set them
- source: behavior[1]
- testable: true
- stories: [Playground]

### field-cmp-6 — works with any control, not only ds-select
Given a native `<input>` in the slot
When the field is rendered
Then the label becomes its accessible name, the message its description, and `aria-required` and `size` are forwarded the same way
- source: flags[control-agnostic]
- testable: true
- stories: [Playground]

### field-cmp-7 — a real ds-select inside the field
Given a `ds-select` in the slot
When the field is rendered
Then the select's accessible name is the label, its description is the message, and it is marked required and exposes invalid while the field is
- source: behavior[1] · a11y.states
- testable: false
- manual: Storybook › Playground, Required and Error: with VoiceOver or NVDA the select is announced with its label, "required" and, in the error state, "invalid" and the message. verify-field-browser.mjs asserts the same accessibility tree in Chromium.
- stories: [Playground, Error, Required]
