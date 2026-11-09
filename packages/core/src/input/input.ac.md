---
component: input
spec: input.spec.json
specVersion: 0.2.0
generated: "2026-10-27"
sections: [building, interaction, transition, responsive, accessibility, content, composition]
counts: { total: 56, testable: 46, manual: 10 }
criteria:
  - { id: input-bld-1, section: building, title: "renders every matrix cell from tokens", given: "size ∈ {sm, md, lg}, state ∈ {default, hover, focus, error, disabled, read-only}, has-value ∈ {false, true}, mode ∈ {light, dark}", when: "the input is rendered", then: "the root background and border, the value foreground and the icon colour equal `input/<property>/<state>` for that state", source: "matrix · tokens · 05 F3", testable: true, stories: ["Overview"] }
  - { id: input-bld-2, section: building, title: "sm dimensions come from tokens", given: "size = sm", when: "the input is rendered", then: "`min-height` is `size/component/sm`, vertical padding is 0, inline padding is `spacing/inline/md`, the gap is `spacing/inline/xs` and the leading icon is `size/icon/sm`", source: "tokens · 05 F3", testable: true, stories: ["Small"] }
  - { id: input-bld-3, section: building, title: "md dimensions come from tokens", given: "size = md", when: "the input is rendered", then: "`min-height` is `size/component/md`, vertical padding is 0, inline padding is `spacing/inline/lg`, the gap is `spacing/inline/sm` and the leading icon is `size/icon/md`", source: "tokens · 05 F3", testable: true, stories: ["Medium"] }
  - { id: input-bld-4, section: building, title: "lg dimensions come from tokens", given: "size = lg", when: "the input is rendered", then: "`min-height` is `size/component/lg`, vertical padding is 0, inline padding is `spacing/inline/xl`, the gap is `spacing/inline/sm` and the leading icon is `size/icon/lg`", source: "tokens · 05 F3", testable: true, stories: ["Large"] }
  - { id: input-bld-5, section: building, title: "radius, border and clear size come from tokens", given: "any size", when: "the input is rendered with a value", then: "the corners are `radius/control`, the border is `size/border/default` wide, and the clear button is `size/component/xs` square with `radius/control` corners and a `size/icon/sm` glyph", source: "tokens · 05 F3", testable: true, stories: ["Filled"] }
  - { id: input-bld-6, section: building, title: "defaults with no props", given: "no props given", when: "the input is rendered", then: "`size` is `md`, `type` is `text`, `placeholder`, `value`, `name` and `autocomplete` are empty, `required`, `disabled`, `readonly`, `invalid` and `leading-icon` are false and `clearable` is true", source: "props[].default", testable: true, stories: ["Playground"] }
  - { id: input-bld-7, section: building, title: "fills its container, no intrinsic width", given: "the input is placed in containers of different widths, with different values typed", when: "the input is rendered", then: "it fills the container's inline axis and its width never changes when the value changes", source: "anatomy · 02 · Anatomy", testable: true, stories: ["Medium"] }
  - { id: input-bld-8, section: building, title: "text uses the body text styles", given: "size = sm, then md and lg", when: "the input is rendered", then: "the value text is `typography/body/sm` at sm and `typography/body/md` at md and lg", source: "typography · behavior", testable: true, stories: ["Small", "Medium", "Large"] }
  - { id: input-bld-9, section: building, title: "clear inset aligns the glyph with the text inset", given: "a value is present and the clear button shows", when: "the input is rendered", then: "the inline end padding is `spacing/inline/sm` (`spacing/inline/xs` at sm) instead of the size's inline padding", source: "tokens · behavior[4]", testable: true, stories: ["Filled"] }
  - { id: input-int-1, section: interaction, title: "hover applies the hover border", given: "an editable, enabled input", when: "the pointer is over it", then: "the border resolves to `input/border/hover`; a disabled or read-only input does not change", source: "stateModel.variant", testable: true, stories: ["Hover"] }
  - { id: input-int-2, section: interaction, title: "keyboard focus applies the focus border and ring", given: "a default input", when: "it receives focus (`:focus-visible` on the native input)", then: "the border resolves to `input/border/focus` and the double ring of 05 F13a is drawn", source: "stateModel.variant · a11y.focus", testable: true, stories: ["Focus"], wcag: ["2.4.7"] }
  - { id: input-int-3, section: interaction, title: "a value switches the text colour and the border", given: "an input with no value, then a value", when: "a value is present (has-value)", then: "the text uses `input/foreground/value` instead of `input/foreground/placeholder` and the border resolves to `input/border/filled`", source: "stateModel.variant · behavior[2]", testable: true, stories: ["Filled"] }
  - { id: input-int-4, section: interaction, title: "disabled applies the disabled tokens", given: "`disabled` is true", when: "the input is rendered", then: "the fill, border, text and icon resolve to the `input/*/disabled` tokens and `aria-disabled=\"true\"` is set on the native input", source: "stateModel.variant · props[disabled]", testable: true, stories: ["Disabled"], wcag: ["4.1.2"] }
  - { id: input-int-5, section: interaction, title: "read-only applies the read-only tokens", given: "`readonly` is true", when: "the input is rendered with a value", then: "the fill and border resolve to `input/background/readonly` and `input/border/readonly`, the native `readonly` attribute is set and the value stays selectable", source: "stateModel.variant · props[readonly]", testable: true, stories: ["Read Only"], wcag: ["4.1.2"] }
  - { id: input-int-6, section: interaction, title: "invalid applies the error border", given: "`invalid` is true", when: "the input is rendered", then: "the border resolves to `input/border/error` and `aria-invalid=\"true\"` is exposed", source: "stateModel.variant · props[invalid]", testable: true, stories: ["Error"], wcag: ["4.1.2"] }
  - { id: input-int-7, section: interaction, title: "the clear button shows only when it can act", given: "a value, an empty value, `disabled`, `readonly` and `clearable` false, in turn", when: "the input is rendered", then: "the clear button is present only when there is a value, the input is neither disabled nor read-only and `clearable` is true", source: "behavior[3] · props[clearable]", testable: true, stories: ["Filled", "Disabled", "Read Only"] }
  - { id: input-int-8, section: interaction, title: "activating clear empties the field and returns focus", given: "a value and the clear button", when: "the clear button is activated", then: "the value is empty, `ds-clear`, `ds-input` and `ds-change` are dispatched and focus returns to the native input", source: "a11y.keyboard[2]", testable: true, stories: ["Filled"], wcag: ["2.1.1"] }
  - { id: input-int-9, section: interaction, title: "Tab reaches the input, then the clear button", given: "a page with a filled input", when: "Tab is pressed", then: "focus lands on the native input, then on the clear button, then leaves; Shift+Tab goes back", source: "a11y.keyboard[0]", testable: false, manual: "Tab through the Filled story: input, clear button, out. The browser owns the order; apps/storybook/scripts/verify-input-browser.mjs presses the keys in Chromium.", stories: ["Filled"], wcag: ["2.1.1"] }
  - { id: input-int-10, section: interaction, title: "Escape clears only a search input", given: "a type=search input with a value, and a type=text input with a value", when: "Escape is pressed", then: "the search value is cleared by the browser and the text value is unchanged", source: "a11y.keyboard[3]", testable: false, manual: "Type in the search input of the Types story and press Escape: the browser clears it. A text input ignores it. Platform behaviour; apps/storybook/scripts/verify-input-browser.mjs checks the text input in Chromium.", stories: ["Types"], wcag: ["2.1.1"] }
  - { id: input-int-11, section: interaction, title: "ds-input follows every edit", given: "a focused input", when: "the user types, pastes or clears", then: "`ds-input` is dispatched with the new `value`, bubbling and composed", source: "events[ds-input]", testable: true, stories: ["Playground"] }
  - { id: input-int-12, section: interaction, title: "ds-change follows a commit", given: "an edited input", when: "the value is committed (blur or Enter) or cleared", then: "`ds-change` is dispatched with `value`, bubbling and composed; it is not dispatched while disabled", source: "events[ds-change] · R8", testable: true, stories: ["Playground"] }
  - { id: input-int-13, section: interaction, title: "ds-clear follows the clear button only", given: "a filled input", when: "the clear button empties it, or the user selects all and deletes", then: "`ds-clear` is dispatched once for the button and never for typing", source: "events[ds-clear]", testable: true, stories: ["Filled"] }
  - { id: input-int-14, section: interaction, title: "disabled keeps keyboard focus and blocks typing", given: "`disabled` is true", when: "the input is focused and the user types", then: "focus is received, `aria-disabled=\"true\"` is exposed, the native `disabled` attribute is never used and the value does not change", source: "a11y.states · 05 R8", testable: true, stories: ["Disabled"], wcag: ["4.1.2"] }
  - { id: input-int-15, section: interaction, title: "disabled wins over every other state", given: "disabled together with a value, hover, error, read-only or keyboard focus", when: "the input is rendered", then: "the disabled tokens apply, and a focused one keeps the focus ring but not the focus border", source: "stateModel.precedence[0]", testable: true, stories: ["Disabled"] }
  - { id: input-int-16, section: interaction, title: "read-only wins over hover and has-value", given: "read-only with a value, hovered", when: "the input is rendered", then: "the read-only tokens apply, the hover border does not and there is no clear button", source: "stateModel.precedence[1]", testable: true, stories: ["Read Only"] }
  - { id: input-int-17, section: interaction, title: "focus ring wins over error", given: "an invalid input", when: "it receives focus", then: "the focus ring is drawn, the error border stays visible beneath it and `aria-invalid` stays", source: "stateModel.precedence[2]", testable: true, stories: ["Error"], wcag: ["2.4.7"] }
  - { id: input-int-18, section: interaction, title: "hover wins over has-value", given: "an input with a value", when: "the pointer is over it", then: "the border resolves to `input/border/hover`, not `input/border/filled`", source: "stateModel.precedence[3]", testable: true, stories: ["Filled"] }
  - { id: input-int-19, section: interaction, title: "type, autocomplete and name reach the native input and the form", given: "type, autocomplete, name and value set", when: "the input is rendered and its form is read", then: "the native input carries `type` and `autocomplete`, the form value is the text under `name`, and reset restores the initial value", source: "props[type] · props[autocomplete] · props[name]", testable: true, stories: ["Types"], wcag: ["1.3.5"] }
  - { id: input-trn-1, section: transition, title: "a border-colour change transitions", given: "an input", when: "its border colour changes (hover, focus, error, a first value)", then: "the change runs over `duration/fast` with `easing/standard`", source: "motion[0] · 09 M1", testable: true, stories: ["Hover"] }
  - { id: input-rsp-1, section: responsive, title: "no per-device differences", given: "n/a", when: "n/a", then: "Not applicable — no per-device differences are documented", source: "responsive", testable: false, manual: "Not applicable — the block documents no per-device differences; the only device-dependent rule is the hit-area extender, covered by input-rsp-2.", stories: ["Overview"], notApplicable: true }
  - { id: input-rsp-2, section: responsive, title: "hit area reaches the touch target", given: "tablet or mobile, any size", when: "the input is rendered", then: "sm and md render their visual size with a transparent extender so the hit area is at least `size/touch/target`; lg needs none; desktop removes it", source: "a11y.targetSize · 05 F28", testable: true, stories: ["Small", "Medium"], wcag: ["2.5.8"] }
  - { id: input-a11y-1, section: accessibility, title: "native textbox named by the field", given: "an input with an `ariaLabel`, and one with only a placeholder", when: "the input is rendered", then: "the native `<input>` has no role attribute and takes its name from `ariaLabel` or the associated label; the placeholder is never the name", source: "a11y.role · a11y.accessibleName · SC 4.1.2", testable: true, stories: ["Playground"], wcag: ["4.1.2"] }
  - { id: input-a11y-2, section: accessibility, title: "states are exposed to assistive technology", given: "disabled, read-only, invalid, required and described by a field", when: "the input is rendered", then: "`aria-disabled`, the native `readonly`, `aria-invalid`, `aria-required` and `aria-description` are on the native input, and the host carries none of them", source: "a11y.states · SC 4.1.2", testable: true, stories: ["Disabled", "Read Only", "Error"], wcag: ["4.1.2"] }
  - { id: input-a11y-3, section: accessibility, title: "contrast holds in both modes", given: "both modes", when: "the tokens resolve", then: "text, placeholder and read-only text meet 4.5:1 on their fills, and borders, the ring and icons meet 3:1; disabled is exempt", source: "tokens · SC 1.4.3 · SC 1.4.11", testable: true, stories: ["Overview"], wcag: ["1.4.3", "1.4.11"] }
  - { id: input-a11y-4, section: accessibility, title: "focus ring meets contrast", given: "keyboard focus", when: "the input is focused", then: "the ring is `size/border/focus` in `color/action/primary/focus`, outside the box with a background gap, at least 3:1 against `color/background/default`", source: "a11y.focus.ring · 05 F13a · SC 2.4.7 · SC 2.4.11", testable: true, stories: ["Focus"], wcag: ["2.4.7", "2.4.11"] }
  - { id: input-a11y-5, section: accessibility, title: "every target is at least 24 by 24", given: "every size on every device", when: "the input and its clear button are measured", then: "no interactive target is smaller than `size/touch/min`", source: "a11y.targetSize · SC 2.5.8", testable: false, manual: "Measured in Chromium by apps/storybook/scripts/verify-input-browser.mjs (the box at every size, the clear button at `size/component/xs`); the hit-area extender is input-rsp-2.", stories: ["Overview"], wcag: ["2.5.8"] }
  - { id: input-a11y-6, section: accessibility, title: "error is never colour alone", given: "an invalid input in a field", when: "the field is rendered", then: "the field pairs the border with a message and an icon", source: "behavior[6] · SC 1.4.1", testable: false, manual: "Storybook › Atoms/Input › In A Field, second field: the red border comes with the message and the alert icon. The message is ds-field's (field-a11y-6).", stories: ["In A Field"], wcag: ["1.4.1"] }
  - { id: input-a11y-7, section: accessibility, title: "the leading icon is decorative", given: "the leading slot holds a `ds-icon`", when: "the input is rendered", then: "the wrapper and the slotted icon are `aria-hidden` and carry no name of their own", source: "parts[leading] · SC 1.1.1", testable: true, stories: ["With Leading Icon"], wcag: ["1.1.1"] }
  - { id: input-a11y-8, section: accessibility, title: "the clear control is a labelled button", given: "a filled input", when: "the input is rendered", then: "the clear control is a `<button type=\"button\">` named \"Clear\" and is absent from the tree when it does not show", source: "a11y.states · SC 4.1.2", testable: true, stories: ["Filled"], wcag: ["4.1.2"] }
  - { id: input-a11y-9, section: accessibility, title: "autocomplete is exposed", given: "`autocomplete=\"email\"`", when: "the input is rendered", then: "the native input carries `autocomplete=\"email\"` so autofill and purpose identification work", source: "a11y.accessibleName · SC 1.3.5", testable: true, stories: ["Types"], wcag: ["1.3.5"] }
  - { id: input-a11y-10, section: accessibility, title: "zoom and reflow lose nothing", given: "200 % zoom and a 320 px wide viewport", when: "every story is viewed", then: "no content or functionality is lost", source: "SC 1.4.4 · SC 1.4.10", testable: false, manual: "Playground at 200 % zoom and at 320 px: `qa:visual input` captures both and the designer looks at them.", stories: ["Playground"], wcag: ["1.4.4", "1.4.10"] }
  - { id: input-a11y-11, section: accessibility, title: "zero axe violations", given: "every story", when: "it is audited with axe", then: "zero violations are reported", source: "axe", testable: true, stories: ["Overview"] }
  - { id: input-a11y-12, section: accessibility, title: "reduced motion line holds", given: "`prefers-reduced-motion: reduce`", when: "hover occurs", then: "the border change is instant, because `duration/fast` resolves to 0", source: "a11y.reducedMotion · SC 2.3.3", testable: true, stories: ["Hover"], wcag: ["2.3.3"] }
  - { id: input-cnt-1, section: content, title: "placeholder is an example, not a label", given: "a placeholder", when: "the field is designed", then: "the placeholder shows an example or format, and anything the user must remember is in the field's helper text", source: "content.note", testable: false, manual: "Read the Types story: every placeholder is an example (\"ana@company.com\"), none is the label or an instruction.", stories: ["Types"] }
  - { id: input-cnt-2, section: content, title: "the placeholder is not an accessible name", given: "an input with no label association and no `ariaLabel`", when: "it is rendered", then: "it has no accessible name: the placeholder is not used as one; ds-field supplies the name", source: "a11y.accessibleName · content.note", testable: true, stories: ["Playground"] }
  - { id: input-cnt-3, section: content, title: "a long value never overflows", given: "a value far longer than the container", when: "the input is rendered in a narrow container", then: "the control keeps the container's width and the text is clipped inside it", source: "behavior[7] · 07 C-a", testable: false, manual: "Needs a layout engine: apps/storybook/scripts/verify-input-browser.mjs sets a long value in a narrow container in Chromium and measures the box. The clipping rules are asserted in input-bld-7.", stories: ["Medium"] }
  - { id: input-cnt-4, section: content, title: "right-to-left", given: "n/a", when: "n/a", then: "Not applicable — the block declares no rtl rule", source: "content.rtl", testable: false, manual: "Not applicable — the block declares no `content.rtl` (left out by decision, as for Button and Select).", stories: ["Overview"], notApplicable: true }
  - { id: input-cmp-1, section: composition, title: "public parts are addressable", given: "the input is rendered with a leading icon and a value", when: "a consumer targets its parts", then: "`root`, `leading`, `value` and `clear` are exposed as `::part()` names on the box, the icon wrapper, the native input and the clear button", source: "parts[]", testable: true, stories: ["With Leading Icon"] }
  - { id: input-cmp-2, section: composition, title: "renders a native input", given: "the input is rendered", when: "its shadow root is read", then: "a native `<input part=\"value\">` holds the text; typing, selection, autofill and IME are the browser's", source: "behavior[0]", testable: true, stories: ["Playground"] }
  - { id: input-cmp-3, section: composition, title: "states are CSS, not a prop", given: "a rendered input", when: "its element API is inspected", then: "no `state` property exists and hover and focus are `:hover` and `:focus-visible` rules", source: "behavior[1]", testable: true, stories: ["Overview"] }
  - { id: input-cmp-4, section: composition, title: "the leading slot renders on request", given: "`leading-icon` set and not set", when: "the input is rendered", then: "the `leading` slot exists only while `leading-icon` is set and accepts a `ds-icon`, which takes the input's size", source: "slots[leading]", testable: true, stories: ["With Leading Icon"] }
  - { id: input-cmp-5, section: composition, title: "no intrinsic width", given: "the input in containers of different widths", when: "the input is rendered", then: "the control fills its container and has no width prop; the fixed 240 px drawn in Figma is a drawing convenience", source: "behavior[7]", testable: true, stories: ["Medium"] }
  - { id: input-cmp-6, section: composition, title: "named, described and enforced inside ds-field", given: "a `ds-input` in a `ds-field`", when: "the field is rendered", then: "the input's accessible name is the field's label, its description is the field's message, it is marked required and exposes invalid while the field is, and an empty required one blocks its form", source: "layer · flags[field-dependency]", testable: false, manual: "Storybook › Atoms/Input › In A Field. The criteria live with the field (field-cmp-7); apps/storybook/scripts/verify-input-browser.mjs asserts them in Chromium with a real ds-input.", stories: ["In A Field"] }
  - { id: input-int-20, section: interaction, title: "typing past maxlength is allowed and the field becomes invalid", given: "`maxlength` = 10 and a value of 14 characters", when: "the user types past the limit", then: "the text is kept, the form value is the whole text, the validity reports `tooLong`, and a ds-field around it shows the error", source: "props[maxlength]", testable: true, stories: ["Playground"], wcag: ["3.3.1"] }
  - { id: input-int-21, section: interaction, title: "native constraints reach the input and its validity", given: "`minlength`, `pattern`, and `min`, `max` and `step` on a `type=number` input", when: "the input is rendered and a value breaks each in turn", then: "the constraints reach the native input (`min`, `max` and `step` only for `type=number`) and the validity reports `tooShort`, `patternMismatch`, `rangeUnderflow`, `rangeOverflow` and `stepMismatch`", source: "props[minlength] · props[pattern] · props[min] · props[max] · props[step]", testable: true, stories: ["Playground"] }
  - { id: input-int-22, section: interaction, title: "inputmode reaches the native input", given: "`inputmode=\"numeric\"`, and none", when: "the input is rendered", then: "the native input carries `inputmode=\"numeric\"`, and no `inputmode` attribute when it is not set", source: "props[inputmode]", testable: true, stories: ["Playground"] }
  - { id: input-int-23, section: interaction, title: "a press on the box outside the native input", given: "a filled input", when: "the box outside the native input (its padding, its edge or the leading icon) is pressed once, double-clicked, triple-clicked or dragged across the text, or shift+clicked", then: "a single plain press focuses the input with the caret at the end and selects nothing; a double-click selects the word, a triple-click all of it, a drag selects from the press to the pointer and a shift+click extends the selection, as a native input does", source: "behavior · input-qa-23 · input-qa-27", testable: true, stories: ["Playground"] }
---

### input-bld-1 — renders every matrix cell from tokens
Given size ∈ {sm, md, lg}, state ∈ {default, hover, focus, error, disabled, read-only}, has-value ∈ {false, true}, mode ∈ {light, dark}
When the input is rendered
Then the root background and border, the value foreground and the icon colour equal `input/<property>/<state>` for that state
- source: matrix · tokens · 05 F3
- testable: true
- stories: [Overview]

### input-bld-2 — sm dimensions come from tokens
Given size = sm
When the input is rendered
Then `min-height` is `size/component/sm`, vertical padding is 0, inline padding is `spacing/inline/md`, the gap is `spacing/inline/xs` and the leading icon is `size/icon/sm`
- source: tokens · 05 F3
- testable: true
- stories: [Small]

### input-bld-3 — md dimensions come from tokens
Given size = md
When the input is rendered
Then `min-height` is `size/component/md`, vertical padding is 0, inline padding is `spacing/inline/lg`, the gap is `spacing/inline/sm` and the leading icon is `size/icon/md`
- source: tokens · 05 F3
- testable: true
- stories: [Medium]

### input-bld-4 — lg dimensions come from tokens
Given size = lg
When the input is rendered
Then `min-height` is `size/component/lg`, vertical padding is 0, inline padding is `spacing/inline/xl`, the gap is `spacing/inline/sm` and the leading icon is `size/icon/lg`
- source: tokens · 05 F3
- testable: true
- stories: [Large]

### input-bld-5 — radius, border and clear size come from tokens
Given any size
When the input is rendered with a value
Then the corners are `radius/control`, the border is `size/border/default` wide, and the clear button is `size/component/xs` square with `radius/control` corners and a `size/icon/sm` glyph
- source: tokens · 05 F3
- testable: true
- stories: [Filled]

### input-bld-6 — defaults with no props
Given no props given
When the input is rendered
Then `size` is `md`, `type` is `text`, `placeholder`, `value`, `name` and `autocomplete` are empty, `required`, `disabled`, `readonly`, `invalid` and `leading-icon` are false and `clearable` is true
- source: props[].default
- testable: true
- stories: [Playground]

### input-bld-7 — fills its container, no intrinsic width
Given the input is placed in containers of different widths, with different values typed
When the input is rendered
Then it fills the container's inline axis and its width never changes when the value changes
- source: anatomy · 02 · Anatomy
- testable: true
- stories: [Medium]

### input-bld-8 — text uses the body text styles
Given size = sm, then md and lg
When the input is rendered
Then the value text is `typography/body/sm` at sm and `typography/body/md` at md and lg
- source: typography · behavior
- testable: true
- stories: [Small, Medium, Large]

### input-bld-9 — clear inset aligns the glyph with the text inset
Given a value is present and the clear button shows
When the input is rendered
Then the inline end padding is `spacing/inline/sm` (`spacing/inline/xs` at sm) instead of the size's inline padding
- source: tokens · behavior[4]
- testable: true
- stories: [Filled]

### input-int-1 — hover applies the hover border
Given an editable, enabled input
When the pointer is over it
Then the border resolves to `input/border/hover`; a disabled or read-only input does not change
- source: stateModel.variant
- testable: true
- stories: [Hover]

### input-int-2 — keyboard focus applies the focus border and ring
Given a default input
When it receives focus (`:focus-visible` on the native input)
Then the border resolves to `input/border/focus` and the double ring of 05 F13a is drawn
- source: stateModel.variant · a11y.focus
- testable: true
- stories: [Focus]
- wcag: 2.4.7

### input-int-3 — a value switches the text colour and the border
Given an input with no value, then a value
When a value is present (has-value)
Then the text uses `input/foreground/value` instead of `input/foreground/placeholder` and the border resolves to `input/border/filled`
- source: stateModel.variant · behavior[2]
- testable: true
- stories: [Filled]

### input-int-4 — disabled applies the disabled tokens
Given `disabled` is true
When the input is rendered
Then the fill, border, text and icon resolve to the `input/*/disabled` tokens and `aria-disabled="true"` is set on the native input
- source: stateModel.variant · props[disabled]
- testable: true
- stories: [Disabled]
- wcag: 4.1.2

### input-int-5 — read-only applies the read-only tokens
Given `readonly` is true
When the input is rendered with a value
Then the fill and border resolve to `input/background/readonly` and `input/border/readonly`, the native `readonly` attribute is set and the value stays selectable
- source: stateModel.variant · props[readonly]
- testable: true
- stories: [Read Only]
- wcag: 4.1.2

### input-int-6 — invalid applies the error border
Given `invalid` is true
When the input is rendered
Then the border resolves to `input/border/error` and `aria-invalid="true"` is exposed
- source: stateModel.variant · props[invalid]
- testable: true
- stories: [Error]
- wcag: 4.1.2

### input-int-7 — the clear button shows only when it can act
Given a value, an empty value, `disabled`, `readonly` and `clearable` false, in turn
When the input is rendered
Then the clear button is present only when there is a value, the input is neither disabled nor read-only and `clearable` is true
- source: behavior[3] · props[clearable]
- testable: true
- stories: [Filled, Disabled, Read Only]

### input-int-8 — activating clear empties the field and returns focus
Given a value and the clear button
When the clear button is activated
Then the value is empty, `ds-clear`, `ds-input` and `ds-change` are dispatched and focus returns to the native input
- source: a11y.keyboard[2]
- testable: true
- stories: [Filled]
- wcag: 2.1.1

### input-int-9 — Tab reaches the input, then the clear button
Given a page with a filled input
When Tab is pressed
Then focus lands on the native input, then on the clear button, then leaves; Shift+Tab goes back
- source: a11y.keyboard[0]
- testable: false
- manual: Tab through the Filled story: input, clear button, out. The browser owns the order; apps/storybook/scripts/verify-input-browser.mjs presses the keys in Chromium.
- stories: [Filled]
- wcag: 2.1.1

### input-int-10 — Escape clears only a search input
Given a type=search input with a value, and a type=text input with a value
When Escape is pressed
Then the search value is cleared by the browser and the text value is unchanged
- source: a11y.keyboard[3]
- testable: false
- manual: Type in the search input of the Types story and press Escape: the browser clears it. A text input ignores it. Platform behaviour; apps/storybook/scripts/verify-input-browser.mjs checks the text input in Chromium.
- stories: [Types]
- wcag: 2.1.1

### input-int-11 — ds-input follows every edit
Given a focused input
When the user types, pastes or clears
Then `ds-input` is dispatched with the new `value`, bubbling and composed
- source: events[ds-input]
- testable: true
- stories: [Playground]

### input-int-12 — ds-change follows a commit
Given an edited input
When the value is committed (blur or Enter) or cleared
Then `ds-change` is dispatched with `value`, bubbling and composed; it is not dispatched while disabled
- source: events[ds-change] · R8
- testable: true
- stories: [Playground]

### input-int-13 — ds-clear follows the clear button only
Given a filled input
When the clear button empties it, or the user selects all and deletes
Then `ds-clear` is dispatched once for the button and never for typing
- source: events[ds-clear]
- testable: true
- stories: [Filled]

### input-int-14 — disabled keeps keyboard focus and blocks typing
Given `disabled` is true
When the input is focused and the user types
Then focus is received, `aria-disabled="true"` is exposed, the native `disabled` attribute is never used and the value does not change
- source: a11y.states · 05 R8
- testable: true
- stories: [Disabled]
- wcag: 4.1.2

### input-int-15 — disabled wins over every other state
Given disabled together with a value, hover, error, read-only or keyboard focus
When the input is rendered
Then the disabled tokens apply, and a focused one keeps the focus ring but not the focus border
- source: stateModel.precedence[0]
- testable: true
- stories: [Disabled]

### input-int-16 — read-only wins over hover and has-value
Given read-only with a value, hovered
When the input is rendered
Then the read-only tokens apply, the hover border does not and there is no clear button
- source: stateModel.precedence[1]
- testable: true
- stories: [Read Only]

### input-int-17 — focus ring wins over error
Given an invalid input
When it receives focus
Then the focus ring is drawn, the error border stays visible beneath it and `aria-invalid` stays
- source: stateModel.precedence[2]
- testable: true
- stories: [Error]
- wcag: 2.4.7

### input-int-18 — hover wins over has-value
Given an input with a value
When the pointer is over it
Then the border resolves to `input/border/hover`, not `input/border/filled`
- source: stateModel.precedence[3]
- testable: true
- stories: [Filled]

### input-int-19 — type, autocomplete and name reach the native input and the form
Given type, autocomplete, name and value set
When the input is rendered and its form is read
Then the native input carries `type` and `autocomplete`, the form value is the text under `name`, and reset restores the initial value
- source: props[type] · props[autocomplete] · props[name]
- testable: true
- stories: [Types]
- wcag: 1.3.5

### input-trn-1 — a border-colour change transitions
Given an input
When its border colour changes (hover, focus, error, a first value)
Then the change runs over `duration/fast` with `easing/standard`
- source: motion[0] · 09 M1
- testable: true
- stories: [Hover]

### input-rsp-1 — no per-device differences
Given n/a
When n/a
Then Not applicable — no per-device differences are documented
- source: responsive
- testable: false
- manual: Not applicable — the block documents no per-device differences; the only device-dependent rule is the hit-area extender, covered by input-rsp-2.
- stories: [Overview]

### input-rsp-2 — hit area reaches the touch target
Given tablet or mobile, any size
When the input is rendered
Then sm and md render their visual size with a transparent extender so the hit area is at least `size/touch/target`; lg needs none; desktop removes it
- source: a11y.targetSize · 05 F28
- testable: true
- stories: [Small, Medium]
- wcag: 2.5.8

### input-a11y-1 — native textbox named by the field
Given an input with an `ariaLabel`, and one with only a placeholder
When the input is rendered
Then the native `<input>` has no role attribute and takes its name from `ariaLabel` or the associated label; the placeholder is never the name
- source: a11y.role · a11y.accessibleName · SC 4.1.2
- testable: true
- stories: [Playground]
- wcag: 4.1.2

### input-a11y-2 — states are exposed to assistive technology
Given disabled, read-only, invalid, required and described by a field
When the input is rendered
Then `aria-disabled`, the native `readonly`, `aria-invalid`, `aria-required` and `aria-description` are on the native input, and the host carries none of them
- source: a11y.states · SC 4.1.2
- testable: true
- stories: [Disabled, Read Only, Error]
- wcag: 4.1.2

### input-a11y-3 — contrast holds in both modes
Given both modes
When the tokens resolve
Then text, placeholder and read-only text meet 4.5:1 on their fills, and borders, the ring and icons meet 3:1; disabled is exempt
- source: tokens · SC 1.4.3 · SC 1.4.11
- testable: true
- stories: [Overview]
- wcag: 1.4.3, 1.4.11

### input-a11y-4 — focus ring meets contrast
Given keyboard focus
When the input is focused
Then the ring is `size/border/focus` in `color/action/primary/focus`, outside the box with a background gap, at least 3:1 against `color/background/default`
- source: a11y.focus.ring · 05 F13a · SC 2.4.7 · SC 2.4.11
- testable: true
- stories: [Focus]
- wcag: 2.4.7, 2.4.11

### input-a11y-5 — every target is at least 24 by 24
Given every size on every device
When the input and its clear button are measured
Then no interactive target is smaller than `size/touch/min`
- source: a11y.targetSize · SC 2.5.8
- testable: false
- manual: Measured in Chromium by apps/storybook/scripts/verify-input-browser.mjs (the box at every size, the clear button at `size/component/xs`); the hit-area extender is input-rsp-2.
- stories: [Overview]
- wcag: 2.5.8

### input-a11y-6 — error is never colour alone
Given an invalid input in a field
When the field is rendered
Then the field pairs the border with a message and an icon
- source: behavior[6] · SC 1.4.1
- testable: false
- manual: Storybook › Atoms/Input › In A Field, second field: the red border comes with the message and the alert icon. The message is ds-field's (field-a11y-6).
- stories: [In A Field]
- wcag: 1.4.1

### input-a11y-7 — the leading icon is decorative
Given the leading slot holds a `ds-icon`
When the input is rendered
Then the wrapper and the slotted icon are `aria-hidden` and carry no name of their own
- source: parts[leading] · SC 1.1.1
- testable: true
- stories: [With Leading Icon]
- wcag: 1.1.1

### input-a11y-8 — the clear control is a labelled button
Given a filled input
When the input is rendered
Then the clear control is a `<button type="button">` named "Clear" and is absent from the tree when it does not show
- source: a11y.states · SC 4.1.2
- testable: true
- stories: [Filled]
- wcag: 4.1.2

### input-a11y-9 — autocomplete is exposed
Given `autocomplete="email"`
When the input is rendered
Then the native input carries `autocomplete="email"` so autofill and purpose identification work
- source: a11y.accessibleName · SC 1.3.5
- testable: true
- stories: [Types]
- wcag: 1.3.5

### input-a11y-10 — zoom and reflow lose nothing
Given 200 % zoom and a 320 px wide viewport
When every story is viewed
Then no content or functionality is lost
- source: SC 1.4.4 · SC 1.4.10
- testable: false
- manual: Playground at 200 % zoom and at 320 px: `qa:visual input` captures both and the designer looks at them.
- stories: [Playground]
- wcag: 1.4.4, 1.4.10

### input-a11y-11 — zero axe violations
Given every story
When it is audited with axe
Then zero violations are reported
- source: axe
- testable: true
- stories: [Overview]

### input-a11y-12 — reduced motion line holds
Given `prefers-reduced-motion: reduce`
When hover occurs
Then the border change is instant, because `duration/fast` resolves to 0
- source: a11y.reducedMotion · SC 2.3.3
- testable: true
- stories: [Hover]
- wcag: 2.3.3

### input-cnt-1 — placeholder is an example, not a label
Given a placeholder
When the field is designed
Then the placeholder shows an example or format, and anything the user must remember is in the field's helper text
- source: content.note
- testable: false
- manual: Read the Types story: every placeholder is an example ("ana@company.com"), none is the label or an instruction.
- stories: [Types]

### input-cnt-2 — the placeholder is not an accessible name
Given an input with no label association and no `ariaLabel`
When it is rendered
Then it has no accessible name: the placeholder is not used as one; ds-field supplies the name
- source: a11y.accessibleName · content.note
- testable: true
- stories: [Playground]

### input-cnt-3 — a long value never overflows
Given a value far longer than the container
When the input is rendered in a narrow container
Then the control keeps the container's width and the text is clipped inside it
- source: behavior[7] · 07 C-a
- testable: false
- manual: Needs a layout engine: apps/storybook/scripts/verify-input-browser.mjs sets a long value in a narrow container in Chromium and measures the box. The clipping rules are asserted in input-bld-7.
- stories: [Medium]

### input-cnt-4 — right-to-left
Given n/a
When n/a
Then Not applicable — the block declares no rtl rule
- source: content.rtl
- testable: false
- manual: Not applicable — the block declares no `content.rtl` (left out by decision, as for Button and Select).
- stories: [Overview]

### input-cmp-1 — public parts are addressable
Given the input is rendered with a leading icon and a value
When a consumer targets its parts
Then `root`, `leading`, `value` and `clear` are exposed as `::part()` names on the box, the icon wrapper, the native input and the clear button
- source: parts[]
- testable: true
- stories: [With Leading Icon]

### input-cmp-2 — renders a native input
Given the input is rendered
When its shadow root is read
Then a native `<input part="value">` holds the text; typing, selection, autofill and IME are the browser's
- source: behavior[0]
- testable: true
- stories: [Playground]

### input-cmp-3 — states are CSS, not a prop
Given a rendered input
When its element API is inspected
Then no `state` property exists and hover and focus are `:hover` and `:focus-visible` rules
- source: behavior[1]
- testable: true
- stories: [Overview]

### input-cmp-4 — the leading slot renders on request
Given `leading-icon` set and not set
When the input is rendered
Then the `leading` slot exists only while `leading-icon` is set and accepts a `ds-icon`, which takes the input's size
- source: slots[leading]
- testable: true
- stories: [With Leading Icon]

### input-cmp-5 — no intrinsic width
Given the input in containers of different widths
When the input is rendered
Then the control fills its container and has no width prop; the fixed 240 px drawn in Figma is a drawing convenience
- source: behavior[7]
- testable: true
- stories: [Medium]

### input-cmp-6 — named, described and enforced inside ds-field
Given a `ds-input` in a `ds-field`
When the field is rendered
Then the input's accessible name is the field's label, its description is the field's message, it is marked required and exposes invalid while the field is, and an empty required one blocks its form
- source: layer · flags[field-dependency]
- testable: false
- manual: Storybook › Atoms/Input › In A Field. The criteria live with the field (field-cmp-7); apps/storybook/scripts/verify-input-browser.mjs asserts them in Chromium with a real ds-input.
- stories: [In A Field]

### input-int-20 — typing past maxlength is allowed and the field becomes invalid
Given `maxlength` = 10 and a value of 14 characters
When the user types past the limit
Then the text is kept, the form value is the whole text, the validity reports `tooLong`, and a ds-field around it shows the error
- source: props[maxlength]
- testable: true
- stories: [Playground]
- wcag: 3.3.1

### input-int-21 — native constraints reach the input and its validity
Given `minlength`, `pattern`, and `min`, `max` and `step` on a `type=number` input
When the input is rendered and a value breaks each in turn
Then the constraints reach the native input (`min`, `max` and `step` only for `type=number`) and the validity reports `tooShort`, `patternMismatch`, `rangeUnderflow`, `rangeOverflow` and `stepMismatch`
- source: props[minlength] · props[pattern] · props[min] · props[max] · props[step]
- testable: true
- stories: [Playground]

### input-int-22 — inputmode reaches the native input
Given `inputmode="numeric"`, and none
When the input is rendered
Then the native input carries `inputmode="numeric"`, and no `inputmode` attribute when it is not set
- source: props[inputmode]
- testable: true
- stories: [Playground]

### input-int-23 — a press on the box outside the native input
Given a filled input
When the box outside the native input (its padding, its edge or the leading icon) is pressed once, double-clicked, triple-clicked or dragged across the text, or shift+clicked
Then a single plain press focuses the input with the caret at the end and selects nothing; a double-click selects the word, a triple-click all of it, a drag selects from the press to the pointer and a shift+click extends the selection, as a native input does
- source: behavior · input-qa-23 · input-qa-27
- testable: true
- stories: [Playground]
