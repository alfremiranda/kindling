---
component: textarea
spec: textarea.spec.json
specVersion: 0.2.0
generated: "2026-10-28"
sections: [building, interaction, transition, responsive, accessibility, content, composition]
counts: { total: 45, testable: 37, manual: 8 }
criteria:
  - { id: textarea-bld-1, section: building, title: "renders every matrix cell from tokens", given: "size ∈ {sm, md, lg}, state ∈ {default, hover, focus, error, disabled, read-only}, has-value ∈ {false, true}, mode ∈ {light, dark}", when: "the textarea is rendered", then: "the box background and border and the text colour equal `textarea/<property>/<state>` for that state", source: "matrix · tokens · 05 F3", testable: true, stories: ["Overview"] }
  - { id: textarea-bld-2, section: building, title: "sm dimensions come from tokens", given: "size = sm", when: "the textarea is rendered", then: "inline padding is `spacing/inline/md`, vertical padding is `spacing/stack/xs` less the border width, and the text is `typography/body/sm`", source: "tokens · 05 F3", testable: true, stories: ["Small"] }
  - { id: textarea-bld-3, section: building, title: "md dimensions come from tokens", given: "size = md", when: "the textarea is rendered", then: "inline padding is `spacing/inline/lg`, vertical padding is `spacing/stack/xs` less the border width, and the text is `typography/body/md`", source: "tokens · 05 F3", testable: true, stories: ["Medium"] }
  - { id: textarea-bld-4, section: building, title: "lg dimensions come from tokens", given: "size = lg", when: "the textarea is rendered", then: "inline padding is `spacing/inline/xl`, vertical padding is `spacing/inset/sm` less the border width, and the text is `typography/body/md`", source: "tokens · 05 F3", testable: true, stories: ["Large"] }
  - { id: textarea-bld-5, section: building, title: "radius and border come from tokens", given: "any size", when: "the textarea is rendered", then: "the corners are `radius/control` and the border is `size/border/default` wide", source: "tokens · 05 F3", testable: true, stories: ["Medium"] }
  - { id: textarea-bld-6, section: building, title: "defaults with no props", given: "no props given", when: "the textarea is rendered", then: "`size` is `md`, `rows` is 3, `placeholder`, `value`, `name` and `autocomplete` are empty, `maxlength` and `minlength` are unset, and `required`, `disabled`, `readonly` and `invalid` are false", source: "props[].default", testable: true, stories: ["Playground"] }
  - { id: textarea-bld-7, section: building, title: "height comes from rows", given: "`rows` = 3, then 5, at each size", when: "the textarea is rendered", then: "the resting height is rows × line-height + 2 × the vertical padding (76 / 88 / 96 at rows = 3), measured outside the border box; it does not grow while typing", source: "behavior[2] · 05 · Sizes", testable: true, stories: ["Rows", "Overview"] }
  - { id: textarea-bld-8, section: building, title: "fills its container, resizes vertically only", given: "the textarea is placed in containers of different widths", when: "the textarea is rendered", then: "it fills the container's inline axis and its width never changes with the value; `resize` is `vertical`", source: "behavior[1] · anatomy", testable: true, stories: ["Medium"] }
  - { id: textarea-bld-9, section: building, title: "text uses the body text styles", given: "size = sm, then md and lg", when: "the textarea is rendered", then: "the value text is `typography/body/sm` at sm and `typography/body/md` at md and lg", source: "typography · behavior", testable: true, stories: ["Small", "Medium", "Large"] }
  - { id: textarea-int-1, section: interaction, title: "hover applies the hover border", given: "an editable, enabled textarea", when: "the pointer is over it", then: "the border resolves to `textarea/border/hover`; a disabled or read-only textarea does not change", source: "stateModel.variant", testable: true, stories: ["Hover"] }
  - { id: textarea-int-2, section: interaction, title: "keyboard focus applies the focus border and ring", given: "a default textarea", when: "it receives focus (`:focus-visible`)", then: "the border resolves to `textarea/border/focus` and the double ring of 05 F13a is drawn", source: "stateModel.variant · a11y.focus", testable: true, stories: ["Focus"], wcag: ["2.4.7"] }
  - { id: textarea-int-3, section: interaction, title: "a value switches the text colour and the border", given: "a textarea with no value, then a value", when: "a value is present (has-value)", then: "the text uses `textarea/foreground/value` instead of `textarea/foreground/placeholder` and the border resolves to `textarea/border/filled`", source: "stateModel.variant · behavior[3]", testable: true, stories: ["Filled"] }
  - { id: textarea-int-4, section: interaction, title: "disabled applies the disabled tokens", given: "`disabled` is true", when: "the textarea is rendered", then: "the fill, border and text resolve to the `textarea/*/disabled` tokens and `aria-disabled=\"true\"` is set on the native textarea", source: "stateModel.variant · props[disabled]", testable: true, stories: ["Disabled"], wcag: ["4.1.2"] }
  - { id: textarea-int-5, section: interaction, title: "read-only applies the read-only tokens", given: "`readonly` is true", when: "the textarea is rendered with a value", then: "the fill and border resolve to `textarea/background/readonly` and `textarea/border/readonly`, the native `readonly` attribute is set, the value stays selectable and scrollable and there is no resize", source: "stateModel.variant · props[readonly]", testable: true, stories: ["Read Only"], wcag: ["4.1.2"] }
  - { id: textarea-int-6, section: interaction, title: "invalid applies the error border", given: "`invalid` is true", when: "the textarea is rendered", then: "the border resolves to `textarea/border/error` and `aria-invalid=\"true\"` is exposed", source: "stateModel.variant · props[invalid]", testable: true, stories: ["Error"], wcag: ["4.1.2"] }
  - { id: textarea-int-7, section: interaction, title: "Enter adds a line and never submits", given: "a textarea inside a form, with a submit button", when: "Enter is pressed in the textarea", then: "a new line is inserted and the form is not submitted", source: "a11y.keyboard[2]", testable: false, manual: "Type in the Playground and press Enter: a line is added. apps/storybook/scripts/verify-textarea-browser.mjs presses Enter inside a real form in Chromium and checks the value and that no submit fired.", stories: ["Playground"], wcag: ["2.1.1"] }
  - { id: textarea-int-8, section: interaction, title: "Tab moves focus on and is never inserted", given: "a page with a textarea", when: "Tab is pressed in it", then: "focus leaves the textarea and no tab character is inserted", source: "a11y.keyboard[0]", testable: false, manual: "Tab through the In A Field story: into the textarea and out. The browser owns the order; apps/storybook/scripts/verify-textarea-browser.mjs presses the keys in Chromium.", stories: ["In A Field"], wcag: ["2.1.1", "2.1.2"] }
  - { id: textarea-int-9, section: interaction, title: "ds-input follows every edit", given: "a focused textarea", when: "the user types, pastes or deletes", then: "`ds-input` is dispatched with the new `value`, bubbling and composed", source: "events[ds-input]", testable: true, stories: ["Playground"] }
  - { id: textarea-int-10, section: interaction, title: "ds-change follows a commit", given: "an edited textarea", when: "the value is committed (blur)", then: "`ds-change` is dispatched with `value`, bubbling and composed; it is not dispatched while disabled", source: "events[ds-change] · R8", testable: true, stories: ["Playground"] }
  - { id: textarea-int-11, section: interaction, title: "disabled keeps keyboard focus and blocks typing", given: "`disabled` is true", when: "the textarea is focused and the user types", then: "focus is received, `aria-disabled=\"true\"` is exposed, the native `disabled` attribute is never used and the value does not change", source: "a11y.states · 05 R8", testable: true, stories: ["Disabled"], wcag: ["4.1.2"] }
  - { id: textarea-int-12, section: interaction, title: "disabled wins over every other state", given: "disabled together with a value, hover, error, read-only or keyboard focus", when: "the textarea is rendered", then: "the disabled tokens apply, and a focused one keeps the focus ring but not the focus border", source: "stateModel.precedence[0]", testable: true, stories: ["Disabled"] }
  - { id: textarea-int-13, section: interaction, title: "read-only wins over hover and has-value", given: "read-only with a value, hovered", when: "the textarea is rendered", then: "the read-only tokens apply, the hover border does not and there is no resize", source: "stateModel.precedence[1]", testable: true, stories: ["Read Only"] }
  - { id: textarea-int-14, section: interaction, title: "focus ring wins over error", given: "an invalid textarea", when: "it receives focus", then: "the focus ring is drawn, the error border stays visible beneath it and `aria-invalid` stays", source: "stateModel.precedence[2]", testable: true, stories: ["Error"], wcag: ["2.4.7"] }
  - { id: textarea-int-15, section: interaction, title: "hover wins over has-value", given: "a textarea with a value", when: "the pointer is over it", then: "the border resolves to `textarea/border/hover`, not `textarea/border/filled`", source: "stateModel.precedence[3]", testable: true, stories: ["Filled"] }
  - { id: textarea-int-16, section: interaction, title: "name, autocomplete and value reach the native textarea and the form", given: "name, autocomplete and value set", when: "the textarea is rendered and its form is read", then: "the native textarea carries `autocomplete`, the form value is the text under `name`, and reset restores the initial value", source: "props[name] · props[autocomplete]", testable: true, stories: ["Playground"], wcag: ["1.3.5"] }
  - { id: textarea-int-17, section: interaction, title: "typing past maxlength is allowed and the field becomes invalid", given: "`maxlength` = 10 and a value of 14 characters", when: "the user types past the limit", then: "the text is kept, the form value is the whole text, the validity reports `tooLong`, and a ds-field around it shows the error", source: "props[maxlength]", testable: true, stories: ["With Counter"], wcag: ["3.3.1"] }
  - { id: textarea-int-18, section: interaction, title: "minlength is validated", given: "`minlength` = 5 and a value of 2 characters", when: "the user has edited it", then: "the validity reports `tooShort`", source: "props[minlength]", testable: true, stories: ["Playground"] }
  - { id: textarea-trn-1, section: transition, title: "a border-colour change transitions", given: "a textarea", when: "its border colour changes (hover, focus, error, a first value)", then: "the change runs over `duration/fast` with `easing/standard`", source: "motion[0] · 09 M1", testable: true, stories: ["Hover"] }
  - { id: textarea-rsp-1, section: responsive, title: "no per-device differences", given: "n/a", when: "n/a", then: "Not applicable — no per-device differences are documented", source: "responsive", testable: false, manual: "Not applicable — the block documents no per-device differences; every size is taller than the touch target.", stories: ["Overview"], notApplicable: true }
  - { id: textarea-a11y-1, section: accessibility, title: "native textbox named by the field", given: "a textarea with an `ariaLabel`, and one with only a placeholder", when: "the textarea is rendered", then: "the native `<textarea>` has no role attribute and takes its name from `ariaLabel` or the associated label; the placeholder is never the name", source: "a11y.role · a11y.accessibleName · SC 4.1.2", testable: true, stories: ["Playground"], wcag: ["4.1.2"] }
  - { id: textarea-a11y-2, section: accessibility, title: "states are exposed to assistive technology", given: "disabled, read-only, invalid, required and described by a field", when: "the textarea is rendered", then: "`aria-disabled`, the native `readonly`, `aria-invalid`, `aria-required` and `aria-description` are on the native textarea, and the host carries none of them", source: "a11y.states · SC 4.1.2", testable: true, stories: ["Disabled", "Read Only", "Error"], wcag: ["4.1.2"] }
  - { id: textarea-a11y-3, section: accessibility, title: "contrast holds in both modes", given: "both modes", when: "the tokens resolve", then: "text, placeholder and read-only text meet 4.5:1 on their fills, and borders and the ring meet 3:1; disabled is exempt", source: "tokens · SC 1.4.3 · SC 1.4.11", testable: true, stories: ["Overview"], wcag: ["1.4.3", "1.4.11"] }
  - { id: textarea-a11y-4, section: accessibility, title: "focus ring meets contrast", given: "keyboard focus", when: "the textarea is focused", then: "the ring is `size/border/focus` in `color/action/primary/focus`, outside the box with a background gap, at least 3:1 against `color/background/default`", source: "a11y.focus.ring · 05 F13a · SC 2.4.7 · SC 2.4.11", testable: true, stories: ["Focus"], wcag: ["2.4.7", "2.4.11"] }
  - { id: textarea-a11y-5, section: accessibility, title: "the target is at least 44 tall", given: "every size at rows = 2 and at rows = 1", when: "the textarea is measured", then: "no size is shorter than `size/touch/target`", source: "a11y.targetSize · SC 2.5.8", testable: false, manual: "Measured in Chromium by apps/storybook/scripts/verify-textarea-browser.mjs (every size at rows 1, 2 and 3).", stories: ["Rows"], wcag: ["2.5.8"] }
  - { id: textarea-a11y-6, section: accessibility, title: "error is never colour alone", given: "an invalid textarea in a field", when: "the field is rendered", then: "the field pairs the border with a message and an icon", source: "behavior[5] · SC 1.4.1", testable: false, manual: "Storybook › Atoms/Textarea › In A Field, second field: the red border comes with the message and the alert icon. The message is ds-field's (field-a11y-6).", stories: ["In A Field"], wcag: ["1.4.1"] }
  - { id: textarea-a11y-7, section: accessibility, title: "zoom and reflow lose nothing", given: "200 % zoom and a 320 px wide viewport", when: "every story is viewed", then: "no content or functionality is lost", source: "SC 1.4.4 · SC 1.4.10", testable: false, manual: "Playground at 200 % zoom and at 320 px: `qa:visual textarea` captures both and the designer looks at them.", stories: ["Playground"], wcag: ["1.4.4", "1.4.10"] }
  - { id: textarea-a11y-8, section: accessibility, title: "zero axe violations", given: "every story", when: "it is audited with axe", then: "zero violations are reported", source: "axe", testable: true, stories: ["Overview"] }
  - { id: textarea-a11y-9, section: accessibility, title: "reduced motion removes the border transition", given: "`prefers-reduced-motion: reduce`", when: "the border colour changes", then: "the change is instant, because `duration/fast` resolves to 0", source: "a11y.reducedMotion · SC 2.3.3", testable: true, stories: ["Hover"], wcag: ["2.3.3"] }
  - { id: textarea-cnt-1, section: content, title: "the placeholder is an example, never the label", given: "a textarea in a field", when: "it is empty", then: "the placeholder shows an example answer or its shape, and limits and guidance are in the field's helper text", source: "content.note", testable: false, manual: "Read the stories' placeholders: \"Leave it at the front desk…\", never \"Enter your notes\".", stories: ["In A Field"] }
  - { id: textarea-cnt-2, section: content, title: "no accessible name of its own", given: "a textarea outside a field", when: "it is rendered", then: "it has no accessible name unless `ariaLabel` is set: the placeholder is not used as one; ds-field supplies the name", source: "a11y.accessibleName · content.note", testable: true, stories: ["Playground"] }
  - { id: textarea-cnt-3, section: content, title: "no right-to-left rule", given: "n/a", when: "n/a", then: "Not applicable — the block declares no rtl rule", source: "content.rtl", testable: false, manual: "Not applicable — the block declares no rtl rule.", stories: ["Overview"], notApplicable: true }
  - { id: textarea-cmp-1, section: composition, title: "parts are exposed", given: "the textarea is rendered", when: "it is styled from outside", then: "`root` is the native `<textarea>` and is exposed as a `::part()` name", source: "parts[]", testable: true, stories: ["Playground"] }
  - { id: textarea-cmp-2, section: composition, title: "a native textarea holds the text", given: "the textarea is rendered", when: "it is inspected", then: "a native `<textarea part=\"root\">` holds the text; typing, selection, IME and spellcheck are the browser's", source: "behavior[0]", testable: true, stories: ["Playground"] }
  - { id: textarea-cmp-3, section: composition, title: "hover and focus are CSS states", given: "the textarea is rendered", when: "it is inspected", then: "no `state` property exists and hover and focus are `:hover` and `:focus-visible` rules", source: "stateModel · behavior", testable: true, stories: ["Hover", "Focus"] }
  - { id: textarea-cmp-4, section: composition, title: "a field names, describes and marks it", given: "the textarea is the control of a ds-field", when: "the field is rendered", then: "the textarea's accessible name is the field's label, its description is the field's message, it is marked required and exposes invalid while the field is, and an empty required one blocks its form", source: "layer · flags[field-dependency]", testable: true, stories: ["In A Field"] }
---

### textarea-bld-1 — renders every matrix cell from tokens
Given size ∈ {sm, md, lg}, state ∈ {default, hover, focus, error, disabled, read-only}, has-value ∈ {false, true}, mode ∈ {light, dark}
When the textarea is rendered
Then the box background and border and the text colour equal `textarea/<property>/<state>` for that state
- source: matrix · tokens · 05 F3
- testable: true
- stories: [Overview]

### textarea-bld-2 — sm dimensions come from tokens
Given size = sm
When the textarea is rendered
Then inline padding is `spacing/inline/md`, vertical padding is `spacing/stack/xs` less the border width, and the text is `typography/body/sm`
- source: tokens · 05 F3
- testable: true
- stories: [Small]

### textarea-bld-3 — md dimensions come from tokens
Given size = md
When the textarea is rendered
Then inline padding is `spacing/inline/lg`, vertical padding is `spacing/stack/xs` less the border width, and the text is `typography/body/md`
- source: tokens · 05 F3
- testable: true
- stories: [Medium]

### textarea-bld-4 — lg dimensions come from tokens
Given size = lg
When the textarea is rendered
Then inline padding is `spacing/inline/xl`, vertical padding is `spacing/inset/sm` less the border width, and the text is `typography/body/md`
- source: tokens · 05 F3
- testable: true
- stories: [Large]

### textarea-bld-5 — radius and border come from tokens
Given any size
When the textarea is rendered
Then the corners are `radius/control` and the border is `size/border/default` wide
- source: tokens · 05 F3
- testable: true
- stories: [Medium]

### textarea-bld-6 — defaults with no props
Given no props given
When the textarea is rendered
Then `size` is `md`, `rows` is 3, `placeholder`, `value`, `name` and `autocomplete` are empty, `maxlength` and `minlength` are unset, and `required`, `disabled`, `readonly` and `invalid` are false
- source: props[].default
- testable: true
- stories: [Playground]

### textarea-bld-7 — height comes from rows
Given `rows` = 3, then 5, at each size
When the textarea is rendered
Then the resting height is rows × line-height + 2 × the vertical padding (76 / 88 / 96 at rows = 3), measured outside the border box; it does not grow while typing
- source: behavior[2] · 05 · Sizes
- testable: true
- stories: [Rows, Overview]

### textarea-bld-8 — fills its container, resizes vertically only
Given the textarea is placed in containers of different widths
When the textarea is rendered
Then it fills the container's inline axis and its width never changes with the value; `resize` is `vertical`
- source: behavior[1] · anatomy
- testable: true
- stories: [Medium]

### textarea-bld-9 — text uses the body text styles
Given size = sm, then md and lg
When the textarea is rendered
Then the value text is `typography/body/sm` at sm and `typography/body/md` at md and lg
- source: typography · behavior
- testable: true
- stories: [Small, Medium, Large]

### textarea-int-1 — hover applies the hover border
Given an editable, enabled textarea
When the pointer is over it
Then the border resolves to `textarea/border/hover`; a disabled or read-only textarea does not change
- source: stateModel.variant
- testable: true
- stories: [Hover]

### textarea-int-2 — keyboard focus applies the focus border and ring
Given a default textarea
When it receives focus (`:focus-visible`)
Then the border resolves to `textarea/border/focus` and the double ring of 05 F13a is drawn
- source: stateModel.variant · a11y.focus
- testable: true
- stories: [Focus]
- wcag: 2.4.7

### textarea-int-3 — a value switches the text colour and the border
Given a textarea with no value, then a value
When a value is present (has-value)
Then the text uses `textarea/foreground/value` instead of `textarea/foreground/placeholder` and the border resolves to `textarea/border/filled`
- source: stateModel.variant · behavior[3]
- testable: true
- stories: [Filled]

### textarea-int-4 — disabled applies the disabled tokens
Given `disabled` is true
When the textarea is rendered
Then the fill, border and text resolve to the `textarea/*/disabled` tokens and `aria-disabled="true"` is set on the native textarea
- source: stateModel.variant · props[disabled]
- testable: true
- stories: [Disabled]
- wcag: 4.1.2

### textarea-int-5 — read-only applies the read-only tokens
Given `readonly` is true
When the textarea is rendered with a value
Then the fill and border resolve to `textarea/background/readonly` and `textarea/border/readonly`, the native `readonly` attribute is set, the value stays selectable and scrollable and there is no resize
- source: stateModel.variant · props[readonly]
- testable: true
- stories: [Read Only]
- wcag: 4.1.2

### textarea-int-6 — invalid applies the error border
Given `invalid` is true
When the textarea is rendered
Then the border resolves to `textarea/border/error` and `aria-invalid="true"` is exposed
- source: stateModel.variant · props[invalid]
- testable: true
- stories: [Error]
- wcag: 4.1.2

### textarea-int-7 — Enter adds a line and never submits
Given a textarea inside a form, with a submit button
When Enter is pressed in the textarea
Then a new line is inserted and the form is not submitted
- source: a11y.keyboard[2]
- testable: false
- manual: Type in the Playground and press Enter: a line is added. apps/storybook/scripts/verify-textarea-browser.mjs presses Enter inside a real form in Chromium and checks the value and that no submit fired.
- stories: [Playground]
- wcag: 2.1.1

### textarea-int-8 — Tab moves focus on and is never inserted
Given a page with a textarea
When Tab is pressed in it
Then focus leaves the textarea and no tab character is inserted
- source: a11y.keyboard[0]
- testable: false
- manual: Tab through the In A Field story: into the textarea and out. The browser owns the order; apps/storybook/scripts/verify-textarea-browser.mjs presses the keys in Chromium.
- stories: [In A Field]
- wcag: 2.1.1, 2.1.2

### textarea-int-9 — ds-input follows every edit
Given a focused textarea
When the user types, pastes or deletes
Then `ds-input` is dispatched with the new `value`, bubbling and composed
- source: events[ds-input]
- testable: true
- stories: [Playground]

### textarea-int-10 — ds-change follows a commit
Given an edited textarea
When the value is committed (blur)
Then `ds-change` is dispatched with `value`, bubbling and composed; it is not dispatched while disabled
- source: events[ds-change] · R8
- testable: true
- stories: [Playground]

### textarea-int-11 — disabled keeps keyboard focus and blocks typing
Given `disabled` is true
When the textarea is focused and the user types
Then focus is received, `aria-disabled="true"` is exposed, the native `disabled` attribute is never used and the value does not change
- source: a11y.states · 05 R8
- testable: true
- stories: [Disabled]
- wcag: 4.1.2

### textarea-int-12 — disabled wins over every other state
Given disabled together with a value, hover, error, read-only or keyboard focus
When the textarea is rendered
Then the disabled tokens apply, and a focused one keeps the focus ring but not the focus border
- source: stateModel.precedence[0]
- testable: true
- stories: [Disabled]

### textarea-int-13 — read-only wins over hover and has-value
Given read-only with a value, hovered
When the textarea is rendered
Then the read-only tokens apply, the hover border does not and there is no resize
- source: stateModel.precedence[1]
- testable: true
- stories: [Read Only]

### textarea-int-14 — focus ring wins over error
Given an invalid textarea
When it receives focus
Then the focus ring is drawn, the error border stays visible beneath it and `aria-invalid` stays
- source: stateModel.precedence[2]
- testable: true
- stories: [Error]
- wcag: 2.4.7

### textarea-int-15 — hover wins over has-value
Given a textarea with a value
When the pointer is over it
Then the border resolves to `textarea/border/hover`, not `textarea/border/filled`
- source: stateModel.precedence[3]
- testable: true
- stories: [Filled]

### textarea-int-16 — name, autocomplete and value reach the native textarea and the form
Given name, autocomplete and value set
When the textarea is rendered and its form is read
Then the native textarea carries `autocomplete`, the form value is the text under `name`, and reset restores the initial value
- source: props[name] · props[autocomplete]
- testable: true
- stories: [Playground]
- wcag: 1.3.5

### textarea-int-17 — typing past maxlength is allowed and the field becomes invalid
Given `maxlength` = 10 and a value of 14 characters
When the user types past the limit
Then the text is kept, the form value is the whole text, the validity reports `tooLong`, and a ds-field around it shows the error
- source: props[maxlength]
- testable: true
- stories: [With Counter]
- wcag: 3.3.1

### textarea-int-18 — minlength is validated
Given `minlength` = 5 and a value of 2 characters
When the user has edited it
Then the validity reports `tooShort`
- source: props[minlength]
- testable: true
- stories: [Playground]

### textarea-trn-1 — a border-colour change transitions
Given a textarea
When its border colour changes (hover, focus, error, a first value)
Then the change runs over `duration/fast` with `easing/standard`
- source: motion[0] · 09 M1
- testable: true
- stories: [Hover]

### textarea-rsp-1 — no per-device differences
Given n/a
When n/a
Then Not applicable — no per-device differences are documented
- source: responsive
- testable: false
- manual: Not applicable — the block documents no per-device differences; every size is taller than the touch target.
- stories: [Overview]

### textarea-a11y-1 — native textbox named by the field
Given a textarea with an `ariaLabel`, and one with only a placeholder
When the textarea is rendered
Then the native `<textarea>` has no role attribute and takes its name from `ariaLabel` or the associated label; the placeholder is never the name
- source: a11y.role · a11y.accessibleName · SC 4.1.2
- testable: true
- stories: [Playground]
- wcag: 4.1.2

### textarea-a11y-2 — states are exposed to assistive technology
Given disabled, read-only, invalid, required and described by a field
When the textarea is rendered
Then `aria-disabled`, the native `readonly`, `aria-invalid`, `aria-required` and `aria-description` are on the native textarea, and the host carries none of them
- source: a11y.states · SC 4.1.2
- testable: true
- stories: [Disabled, Read Only, Error]
- wcag: 4.1.2

### textarea-a11y-3 — contrast holds in both modes
Given both modes
When the tokens resolve
Then text, placeholder and read-only text meet 4.5:1 on their fills, and borders and the ring meet 3:1; disabled is exempt
- source: tokens · SC 1.4.3 · SC 1.4.11
- testable: true
- stories: [Overview]
- wcag: 1.4.3, 1.4.11

### textarea-a11y-4 — focus ring meets contrast
Given keyboard focus
When the textarea is focused
Then the ring is `size/border/focus` in `color/action/primary/focus`, outside the box with a background gap, at least 3:1 against `color/background/default`
- source: a11y.focus.ring · 05 F13a · SC 2.4.7 · SC 2.4.11
- testable: true
- stories: [Focus]
- wcag: 2.4.7, 2.4.11

### textarea-a11y-5 — the target is at least 44 tall
Given every size at rows = 2 and at rows = 1
When the textarea is measured
Then no size is shorter than `size/touch/target`
- source: a11y.targetSize · SC 2.5.8
- testable: false
- manual: Measured in Chromium by apps/storybook/scripts/verify-textarea-browser.mjs (every size at rows 1, 2 and 3).
- stories: [Rows]
- wcag: 2.5.8

### textarea-a11y-6 — error is never colour alone
Given an invalid textarea in a field
When the field is rendered
Then the field pairs the border with a message and an icon
- source: behavior[5] · SC 1.4.1
- testable: false
- manual: Storybook › Atoms/Textarea › In A Field, second field: the red border comes with the message and the alert icon. The message is ds-field's (field-a11y-6).
- stories: [In A Field]
- wcag: 1.4.1

### textarea-a11y-7 — zoom and reflow lose nothing
Given 200 % zoom and a 320 px wide viewport
When every story is viewed
Then no content or functionality is lost
- source: SC 1.4.4 · SC 1.4.10
- testable: false
- manual: Playground at 200 % zoom and at 320 px: `qa:visual textarea` captures both and the designer looks at them.
- stories: [Playground]
- wcag: 1.4.4, 1.4.10

### textarea-a11y-8 — zero axe violations
Given every story
When it is audited with axe
Then zero violations are reported
- source: axe
- testable: true
- stories: [Overview]

### textarea-a11y-9 — reduced motion removes the border transition
Given `prefers-reduced-motion: reduce`
When the border colour changes
Then the change is instant, because `duration/fast` resolves to 0
- source: a11y.reducedMotion · SC 2.3.3
- testable: true
- stories: [Hover]
- wcag: 2.3.3

### textarea-cnt-1 — the placeholder is an example, never the label
Given a textarea in a field
When it is empty
Then the placeholder shows an example answer or its shape, and limits and guidance are in the field's helper text
- source: content.note
- testable: false
- manual: Read the stories' placeholders: "Leave it at the front desk…", never "Enter your notes".
- stories: [In A Field]

### textarea-cnt-2 — no accessible name of its own
Given a textarea outside a field
When it is rendered
Then it has no accessible name unless `ariaLabel` is set: the placeholder is not used as one; ds-field supplies the name
- source: a11y.accessibleName · content.note
- testable: true
- stories: [Playground]

### textarea-cnt-3 — no right-to-left rule
Given n/a
When n/a
Then Not applicable — the block declares no rtl rule
- source: content.rtl
- testable: false
- manual: Not applicable — the block declares no rtl rule.
- stories: [Overview]

### textarea-cmp-1 — parts are exposed
Given the textarea is rendered
When it is styled from outside
Then `root` is the native `<textarea>` and is exposed as a `::part()` name
- source: parts[]
- testable: true
- stories: [Playground]

### textarea-cmp-2 — a native textarea holds the text
Given the textarea is rendered
When it is inspected
Then a native `<textarea part="root">` holds the text; typing, selection, IME and spellcheck are the browser's
- source: behavior[0]
- testable: true
- stories: [Playground]

### textarea-cmp-3 — hover and focus are CSS states
Given the textarea is rendered
When it is inspected
Then no `state` property exists and hover and focus are `:hover` and `:focus-visible` rules
- source: stateModel · behavior
- testable: true
- stories: [Hover, Focus]

### textarea-cmp-4 — a field names, describes and marks it
Given the textarea is the control of a ds-field
When the field is rendered
Then the textarea's accessible name is the field's label, its description is the field's message, it is marked required and exposes invalid while the field is, and an empty required one blocks its form
- source: layer · flags[field-dependency]
- testable: true
- stories: [In A Field]
