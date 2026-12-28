---
component: field
spec: field.spec.json
specVersion: 0.3.0
generated: "2026-10-22"
sections: [building, interaction, transition, responsive, accessibility, content, composition]
counts: { total: 58, testable: 48, manual: 10 }
criteria:
  - { id: field-bld-1, section: building, title: "label, marker, helper, error and icon colours come from tokens", given: "state ∈ {default, error}, mode ∈ {light, dark}, `required` is true", when: "the field is rendered", then: "the label text resolves to `field/label/foreground`, the asterisk to `field/required/foreground`, the message text to `field/helper/foreground` (default) or `field/error/foreground` (error) and the alert-circle icon to `field/error/icon`", source: "matrix · tokens · 05 F3", testable: true, stories: ["Overview"] }
  - { id: field-bld-2, section: building, title: "spacing and icon size come from tokens", given: "any size, the error state", when: "the field is rendered", then: "the label row and the message row are `spacing/stack/xs` apart, the label and its asterisk and the icon and the message text are `spacing/inline/xs` apart, and the icon is `size/icon/sm`", source: "tokens · 05 F3", testable: true, stories: ["Medium", "Error"] }
  - { id: field-bld-3, section: building, title: "type styles come from tokens", given: "size ∈ {sm, md, lg}", when: "the field is rendered", then: "the label and the asterisk use `typography/label/sm` at sm and `typography/label/md` otherwise, and the message text uses `typography/body/sm` at every size", source: "tokens · typography.bindings · 05 F3", testable: true, stories: ["Small", "Medium", "Large"] }
  - { id: field-bld-4, section: building, title: "defaults with no props", given: "no props given", when: "the field is rendered", then: "`size` is `md`, `label` is \"Label\", `message` is empty (no message row, no description), `show-message` is true, `required` and `invalid` are false and `for` is empty", source: "props[].default", testable: true, stories: ["Playground"] }
  - { id: field-bld-5, section: building, title: "paints no box of its own", given: "any state", when: "the field is rendered", then: "the root has no background, no border, no padding and no minimum height: every box on screen belongs to the control it wraps", source: "behavior[6] · 02 · Anatomy", testable: true, stories: ["Medium"] }
  - { id: field-bld-6, section: building, title: "fills its container", given: "the field in containers of different widths", when: "the field is rendered", then: "it fills the container's inline axis and has no intrinsic width", source: "anatomy · 02 · Anatomy", testable: true, stories: ["Medium"] }
  - { id: field-int-1, section: interaction, title: "invalid swaps the message colour and reveals the icon", given: "a field with a message", when: "`invalid` becomes true", then: "the message text resolves from `field/helper/foreground` to `field/error/foreground` and the alert-circle icon appears; the message node is the same node", source: "stateModel.variant · behavior[2]", testable: true, stories: ["Error"] }
  - { id: field-int-2, section: interaction, title: "the message row renders only when there is text", given: "`show-message` is false, or `message` is empty", when: "the field is rendered", then: "no message row is rendered, so it reserves no space, and the control has no description", source: "stateModel.precedence[3] · props[show-message]", testable: true, stories: ["Without Message"] }
  - { id: field-int-3, section: interaction, title: "required reveals the asterisk and reaches the control", given: "`required` is true", when: "the field is rendered", then: "the asterisk is shown in `field/required/foreground` and the slotted control has `required` and `aria-required=\"true\"` set; with `required` false neither the asterisk nor the attributes are present", source: "props[required] · a11y.states", testable: true, stories: ["Required"] }
  - { id: field-int-4, section: interaction, title: "clicking the label focuses the control", given: "a field with an enabled control", when: "the label is clicked", then: "focus moves to the control", source: "a11y.keyboard[1]", testable: true, stories: ["Playground"] }
  - { id: field-int-5, section: interaction, title: "the label and message are not focus stops", given: "a field with a control", when: "the field is rendered", then: "the label, the asterisk, the message and the icon have no `tabindex` and are not focusable", source: "a11y.keyboard[0] · a11y.focus.model", testable: true, stories: ["Playground"] }
  - { id: field-int-6, section: interaction, title: "the label keeps its colour when the control is disabled", given: "the slotted control is disabled", when: "the field is rendered", then: "the label still resolves to `field/label/foreground`: nothing in the field depends on the control being disabled", source: "behavior[5] · flags[label-on-disabled]", testable: true, stories: ["Disabled Control"] }
  - { id: field-int-7, section: interaction, title: "size is forwarded to the control", given: "size ∈ {sm, md, lg}", when: "the field is rendered", then: "the slotted control's `size` is the same size", source: "props[size] · behavior[7]", testable: true, stories: ["Small", "Medium", "Large"] }
  - { id: field-int-8, section: interaction, title: "invalid reaches the control", given: "`invalid` is true, then false", when: "the field is rendered", then: "the slotted control has `invalid` set, then cleared", source: "props[invalid] · a11y.states", testable: true, stories: ["Error"] }
  - { id: field-int-9, section: interaction, title: "an empty required field blocks submit; the field then shows its error", given: "a form with a required field whose select is empty", when: "the form is submitted", then: "the submission is blocked and focus goes to the select; once the form sets `invalid` and the message, the border, the icon, the message and `aria-invalid` appear together, and choosing a value clears them together", source: "props[required] · behavior[3] · a11y.states · SC 3.3.1", testable: false, manual: "Open Form Submit and press Place order with nothing chosen: the browser blocks the submit and focuses the select, and then, because the story's form sets invalid and the message, the border, the icon, the message and the announced state change together. Choose a country: they clear together and the form submits. happy-dom has no form submission, so verify-field-browser.mjs checks it in Chromium with a real form and select.test.ts checks the validity and the gating.", stories: ["Required", "Form Submit"], wcag: ["3.3.1"] }
  - { id: field-int-10, section: interaction, title: "a touched empty required control shows no error of its own in the field", given: "a required `ds-select` in the field with nothing chosen", when: "it is blurred, or a submit fails and the form has not yet set `invalid`", then: "the control has no `aria-invalid` and no error border, the field shows no icon and its helper text is unchanged", source: "behavior[3] · a11y.states · SC 1.4.1", testable: true, stories: ["Required", "Form Submit"] }
  - { id: field-int-11, section: interaction, title: "the browser's validation popup never shows inside a field", given: "a required `ds-select` with nothing chosen, in a field in a form", when: "the form validates and the control's `invalid` event fires", then: "the event is prevented, so the browser shows no popup of its own, and focus still goes to the first invalid control in the form", source: "behavior[4] · SC 3.3.1", testable: true, stories: ["Form Submit", "Form Submit Fallback"] }
  - { id: field-int-12, section: interaction, title: "a failed submit puts the field into Error with the control's own message", given: "a required `ds-select` with nothing chosen, in a field whose form sets nothing", when: "the form validates", then: "the field is invalid: the error line shows the control's localized `validationMessage`, the icon, the border and `aria-invalid` appear with it, and that text is the control's `aria-description`; the field wrote no copy of its own", source: "behavior[4] · SC 3.3.1", testable: true, stories: ["Form Submit Fallback"] }
  - { id: field-int-13, section: interaction, title: "the form's message wins and the fallback never shows", given: "a form that sets `invalid` and `message` on the field during the failed submit", when: "the form validates", then: "the field shows the form's message and the control is described by it; the control's own `validationMessage` is never shown or described at any point, whichever of the form or the field handled the event first", source: "behavior[4]", testable: true, stories: ["Form Submit"] }
  - { id: field-int-14, section: interaction, title: "the fallback error clears when the control becomes valid", given: "a field in Error with the control's fallback message", when: "a value is chosen", then: "the error, the icon, the border and `aria-invalid` clear together and the helper text returns; a message the form set is left to the form", source: "behavior[4] · behavior[2]", testable: true, stories: ["Form Submit Fallback"] }
  - { id: field-trn-1, section: transition, title: "no motion", given: "n/a", when: "n/a", then: "Not applicable — the block documents no motion; the field has no transition or animation", source: "motion · a11y.reducedMotion", testable: false, manual: "Not applicable — a11y.reducedMotion says \"no motion\". field-a11y-10 asserts the stylesheet has no transition, animation or transform.", stories: ["Overview"], notApplicable: true }
  - { id: field-rsp-1, section: responsive, title: "no per-device differences", given: "n/a", when: "n/a", then: "Not applicable — no per-device differences are documented; the control owns the touch target and the F28 extender", source: "responsive · a11y.targetSize", testable: false, manual: "Not applicable — the block documents no per-device differences and the field adds no hit area (field-a11y-11); the control's own rules apply.", stories: ["Overview"], notApplicable: true }
  - { id: field-a11y-1, section: accessibility, title: "no role of its own", given: "a field with a control", when: "the field is rendered", then: "the root has no role and no `tabindex`, and the slotted control keeps its own role", source: "a11y.role · SC 4.1.2", testable: true, stories: ["Playground"], wcag: ["4.1.2"] }
  - { id: field-a11y-2, section: accessibility, title: "the label is the control's accessible name", given: "a field with a `label` and a slotted control", when: "the field is rendered, then `label` changes", then: "the control's accessible name is the label text and follows the change; the control's placeholder is never its name", source: "a11y.accessibleName · SC 1.3.1 · SC 3.3.2 · SC 4.1.2", testable: true, stories: ["Playground"], wcag: ["1.3.1", "3.3.2", "4.1.2"] }
  - { id: field-a11y-3, section: accessibility, title: "the message is the control's description", given: "a field with a message, in the default and the error state", when: "the field is rendered", then: "the control's accessible description is the message text (the helper, or the error while invalid); it is absent when the message is hidden or empty", source: "a11y.states · SC 1.3.1 · SC 3.3.1", testable: true, stories: ["Playground", "Error", "Without Message"], wcag: ["1.3.1", "3.3.1"] }
  - { id: field-a11y-4, section: accessibility, title: "ARIA states are exposed by the control", given: "`required` and `invalid` are true", when: "the field is rendered", then: "the control is marked required with `aria-required` and exposes invalid, and a pristine required control is not reported invalid", source: "a11y.states · SC 4.1.2", testable: false, manual: "Open Required and Error in Storybook with a screen reader: the select is announced as required, and in the error state as invalid with the message as its description; in Required, before any interaction, it is not announced as invalid. Chromium's accessibility tree lists no required property for a select, so only the DOM (aria-required on the native select) is asserted automatically; verify-field-browser.mjs asserts the invalid state and the description in the tree. aria-description is ARIA 1.3 and Chromium-only so far: confirm in Safari with VoiceOver that the helper and error text are read (field-qa-1).", stories: ["Required", "Error"], wcag: ["4.1.2"] }
  - { id: field-a11y-5, section: accessibility, title: "decorative parts are hidden from assistive technology", given: "a required field in the error state", when: "the field is rendered", then: "the asterisk and the alert-circle icon are `aria-hidden=\"true\"`", source: "parts[required] · parts[icon] · SC 1.1.1", testable: true, stories: ["Required", "Error"], wcag: ["1.1.1"] }
  - { id: field-a11y-6, section: accessibility, title: "contrast in both modes", given: "mode ∈ {light, dark}", when: "the field is rendered", then: "the label, asterisk, helper and error text are ≥ 4.5:1 against `color/background/default` and `color/background/subtle`, and the error icon is ≥ 3:1", source: "tokens · SC 1.4.3 · SC 1.4.11", testable: true, stories: ["Overview"], wcag: ["1.4.3", "1.4.11"] }
  - { id: field-a11y-7, section: accessibility, title: "error is never colour alone", given: "`invalid` is true", when: "the field is rendered", then: "the error is shown as an alert-circle icon and text, not only as a colour change", source: "SC 1.4.1 · parts[icon]", testable: true, stories: ["Error"], wcag: ["1.4.1"] }
  - { id: field-a11y-8, section: accessibility, title: "zoom and reflow", given: "200 % zoom or a 320 px wide viewport", when: "the field is rendered", then: "no content or functionality is lost", source: "SC 1.4.4 · SC 1.4.10", testable: false, manual: "Zoom the Overview story to 200 % and narrow the window to 320 px: the label and message wrap and nothing is clipped. verify-field-browser.mjs checks the 320 px case.", stories: ["Overview"], wcag: ["1.4.4", "1.4.10"] }
  - { id: field-a11y-9, section: accessibility, title: "zero axe violations", given: "every story, in light and dark", when: "axe runs", then: "there are no violations", source: "axe", testable: true, stories: ["Overview"] }
  - { id: field-a11y-10, section: accessibility, title: "no motion", given: "`prefers-reduced-motion` set or not", when: "the field is rendered", then: "the field defines no transition, animation or transform, so there is nothing to reduce", source: "a11y.reducedMotion · SC 2.3.3", testable: true, stories: ["Overview"], wcag: ["2.3.3"] }
  - { id: field-a11y-11, section: accessibility, title: "adds no hit area", given: "any size, any device", when: "the field is rendered", then: "the field adds no minimum height, extender or padding: the control's own target size applies", source: "a11y.targetSize · SC 2.5.8", testable: true, stories: ["Medium"], wcag: ["2.5.8"] }
  - { id: field-a11y-12, section: accessibility, title: "the field announces nothing itself", given: "`invalid` becomes true", when: "the field is rendered", then: "the field has no role and, unless `counter` is set, no live region (the counter's announces the count, never an error), so a newly shown error is not announced by it: the form validates on submit and moves focus to the first invalid field or an error summary", source: "a11y.states · SC 4.1.3", testable: true, stories: ["Error"], wcag: ["4.1.3"] }
  - { id: field-a11y-13, section: accessibility, title: "one named node, and nothing invalid before a failed submit", given: "a required field with an empty select, on load and after touching it", when: "the accessibility tree is read", then: "exactly one node is named by the label and described by the message, the select, and none is exposed as invalid; once the form sets `invalid` that one node is invalid with the error as its description", source: "behavior[1] · behavior[3] · a11y.states · SC 4.1.2 · SC 3.3.1", testable: false, manual: "Read the full accessibility tree in Chromium, from the field host down (verify-field-browser.mjs does): one named node carrying the label and the message, and no node invalid before the form sets invalid. Then VoiceOver in Chrome and in Safari on Required: the select is announced once, with its label, the helper text and \"required\", and not a second time as a group, and not as \"invalid data\" before the failed submit.", stories: ["Required", "Form Submit"], wcag: ["4.1.2", "3.3.1"] }
  - { id: field-cnt-1, section: content, title: "long label and message wrap", given: "a long label and a long message in a narrow container", when: "the field is rendered", then: "both wrap inside the container and nothing overflows it", source: "content.note · 07 C-a", testable: false, manual: "Edit label and message in the Playground story to a long sentence with the canvas narrowed: both wrap. verify-field-browser.mjs checks a 70-character unbreakable word at 200 px.", stories: ["Overview"] }
  - { id: field-cnt-2, section: content, title: "editorial rules", given: "label, helper and error text written for a form", when: "the field is rendered", then: "the label names the data in sentence case with no trailing colon, the helper is a format hint written before anything goes wrong, and the error says what is wrong and what to do", source: "content.note", testable: false, manual: "Editorial review of the strings in the stories and in the product: \"Country\" not \"Select your country\"; \"Choose a country\" not \"Invalid input\"; required is the asterisk plus one \"* Required\" legend per form.", stories: ["Overview"] }
  - { id: field-cnt-3, section: content, title: "right-to-left", given: "n/a", when: "n/a", then: "Not applicable — the block declares no rtl rule", source: "content.rtl", testable: false, manual: "Not applicable — the block declares no rtl rule; the layout uses logical properties where it can.", stories: ["Overview"], notApplicable: true }
  - { id: field-cmp-1, section: composition, title: "public and internal parts", given: "a field", when: "the field is rendered", then: "root, label and message are public parts (`::part(root)`, `::part(label)`, `::part(message)`); the asterisk and the icon are internal and have no part name", source: "parts[]", testable: true, stories: ["Overview"] }
  - { id: field-cmp-2, section: composition, title: "a label, the slotted control and one message node", given: "a field with a control", when: "the field is rendered", then: "it renders one `<label>`, the default slot holding the control, and one message node; never two messages", source: "behavior[0]", testable: true, stories: ["Playground"] }
  - { id: field-cmp-3, section: composition, title: "the wiring does not depend on ids", given: "a control with no `id`, and one with an `id`", when: "the field is rendered", then: "the control is named and described all the same and neither `id` is added or changed; `for` only picks the control when several are slotted", source: "behavior[1] · props[for]", testable: true, stories: ["Playground"] }
  - { id: field-cmp-4, section: composition, title: "helper and error share one message node", given: "a field with a message", when: "`invalid` toggles", then: "the same message element stays in place, with the same text, and never doubles up", source: "behavior[2] · stateModel.precedence[0]", testable: true, stories: ["Error"] }
  - { id: field-cmp-5, section: composition, title: "what the field set is restored when the control leaves", given: "a control the field has wired", when: "the control is removed from the field, or the field is removed", then: "`size`, `in-field`, `invalid`, `required`, `aria-required`, `aria-label` and `aria-description` on the control go back to what they were before the field set them", source: "slots[default] · behavior[1]", testable: true, stories: ["Playground"] }
  - { id: field-cmp-6, section: composition, title: "works with any control, not only ds-select", given: "a native `<input>` in the slot", when: "the field is rendered", then: "the label becomes its accessible name, the message its description, and `aria-required` and `size` are forwarded the same way", source: "flags[control-agnostic]", testable: true, stories: ["Playground"] }
  - { id: field-cmp-7, section: composition, title: "a real ds-select inside the field", given: "a `ds-select` in the slot", when: "the field is rendered", then: "the select's accessible name is the label, its description is the message, it is marked required and exposes invalid while the field is, and an empty required one blocks its form", source: "behavior[1] · a11y.states", testable: false, manual: "Storybook › Playground, Required and Error: with VoiceOver or NVDA the select is announced with its label, \"required\" and, in the error state, \"invalid\" and the message. verify-field-browser.mjs asserts the same accessibility tree and the form blocking in Chromium.", stories: ["Playground", "Error", "Required"], wcag: ["1.3.1", "3.3.1", "4.1.2"] }
  - { id: field-cmp-8, section: composition, title: "the control's host gets no ARIA attribute from the field", given: "a `ds-select` in the field", when: "the field has wired it", then: "its host has no `aria-label`, `aria-description` or `aria-required` attribute, so it is not a second named node beside the native select", source: "slots[default] · behavior[1] · flags[shadow-wiring]", testable: true, stories: ["Playground"] }
  - { id: field-int-15, section: interaction, title: "the counter shows n / max", given: "`counter` is set and the slotted control has `maxlength` = 200", when: "the control holds 14 characters", then: "the field shows `14 / 200` at the end of the message row in `field/counter/foreground` with tabular figures; with no `maxlength` it shows the length alone; without `counter` it shows nothing", source: "props[counter] · behavior[counter]", testable: true, stories: ["With Counter"] }
  - { id: field-int-16, section: interaction, title: "over the limit the field is in Error", given: "`counter` is set, `maxlength` = 60 and the text is 74 characters", when: "the field is rendered", then: "the counter takes `field/counter/over`, the message row is the error line with the alert icon and says \"Shorten by 14 characters\", and the control is invalid; deleting the excess clears all three", source: "stateModel.precedence[counter AND over the limit]", testable: true, stories: ["With Counter"], wcag: ["1.4.1", "3.3.1"] }
  - { id: field-int-17, section: interaction, title: "the form's own error wins over the counter's", given: "the text is over the limit and the form sets `invalid` and `message`", when: "the field is rendered", then: "the form's message is shown, not \"Shorten by n characters\"", source: "stateModel.precedence[invalid]", testable: true, stories: ["With Counter"] }
  - { id: field-a11y-14, section: accessibility, title: "the count is announced at thresholds, never per keystroke", given: "`counter` is set and `maxlength` = 200", when: "the user types from 0 to 201 characters", then: "a polite live region says \"20 characters left\" once at 20 left, \"No characters left\" at 0 and \"1 character over the limit\" over it, each after typing pauses; ordinary keystrokes announce nothing", source: "behavior[counter] · SC 4.1.3", testable: true, stories: ["With Counter"], wcag: ["4.1.3"] }
  - { id: field-a11y-15, section: accessibility, title: "the count is part of the control's description", given: "`counter` is set", when: "the field wires the control", then: "the control's description is the message followed by \"n of max characters\", and the visible count is hidden from assistive technology so it is not read twice", source: "a11y.states · behavior[counter]", testable: true, stories: ["With Counter"], wcag: ["1.3.1"] }
  - { id: field-int-18, section: interaction, title: "the counter follows a value or limit set from code", given: "`counter` is set and the control is a Lit element", when: "the control's `value` or `maxlength` is set from code (a form reset, a controlled value, a new limit) with no input event", then: "the count, the over-limit error, the invalid control and the control's description follow it at once, and a control that is replaced is followed instead", source: "behavior[counter] · field-qa-18", testable: true, stories: ["With Counter"], wcag: ["4.1.2", "3.3.1"] }
  - { id: field-int-19, section: interaction, title: "over the limit the error line shows even with show-message off", given: "`counter` is set, `show-message` is false and the text is over the limit", when: "the field is rendered or the text grows past the limit", then: "the error line (\"Shorten by n characters\", or the form's own message) is shown with the alert-circle icon and is part of the control's description; back under the limit the row goes away again; with no counter `show-message` off shows no row", source: "stateModel.precedence[2] · field-qa-23 · SC 1.4.1", testable: true, stories: ["Over Limit, Message Hidden"], wcag: ["1.4.1", "3.3.1"] }
  - { id: field-int-20, section: interaction, title: "group mode is a fieldset named by its legend", given: "a `ds-field` with `group` holding several controls", when: "it is rendered", then: "it renders a `<fieldset>` with the field label as its `<legend>`, the options stacked with `spacing/stack/xs` in one slot, and one message described on the fieldset; the fieldset has no border or padding of its own; the options get the size and `in-field` and are not named, described or marked required from the field; `required` puts the asterisk in the legend; there is no counter", source: "behavior[8] · props[group]", testable: true, stories: ["Group"], wcag: ["1.3.1", "3.3.2"] }
  - { id: field-int-21, section: interaction, title: "a group is found by itself", given: "a field that holds more than one control, or a radio set, and no `for`", when: "it is rendered", then: "it is in group mode without the `group` attribute; one control is not a group; a radio set is, and its radios that have no `name` get one shared name; removing a control puts the field back to single mode and everything the field set on the options is put back", source: "props[group]", testable: true, stories: ["Group"], wcag: ["1.3.1"] }
  - { id: field-int-22, section: interaction, title: "invalid and required in a group", given: "a group with `invalid`, or `required` with no option checked", when: "the form sets `invalid`, or a submit fails", then: "invalid marks every option and shows the message with its icon; `required` is at least one: while none is checked the first checkbox carries a custom error, the form blocks and the browser popup does not show, the group goes into Error with \"Choose at least one\", and checking any option clears it", source: "behavior[8] · stateModel.precedence", testable: true, stories: ["Group"], wcag: ["3.3.1", "3.3.3"] }
  - { id: field-rsp-2, section: responsive, title: "the live region never widens the page", given: "`counter` is set at a 320 px viewport and the field is not at the left edge", when: "an announcement is made", then: "the page does not scroll sideways: the live region is bounded to the field", source: "behavior[counter] · field-qa-19 · SC 1.4.10", testable: true, stories: ["With Counter"], wcag: ["1.4.10"] }
  - { id: field-a11y-16, section: accessibility, title: "a required checkbox group says required in words", given: "a field in group mode with checkbox options and `required`, and one with radio options", when: "the accessibility tree is read", then: "the checkbox group's legend reads its label and then \" required\" once (the visible asterisk stays hidden from assistive technology), because `aria-required` is not allowed on a group; the radio group is a `radiogroup` with `aria-required` and no extra text; the hidden text takes no room: it is 0 by 0, clipped and absolute, with no width, padding, border or background of its own", source: "a11y.role · field-qa-33", testable: true, stories: ["Group"], wcag: ["1.3.1", "3.3.2"] }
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
Then `size` is `md`, `label` is "Label", `message` is empty (no message row, no description), `show-message` is true, `required` and `invalid` are false and `for` is empty
- source: props[].default
- testable: true
- stories: [Playground]

### field-bld-5 — paints no box of its own
Given any state
When the field is rendered
Then the root has no background, no border, no padding and no minimum height: every box on screen belongs to the control it wraps
- source: behavior[6] · 02 · Anatomy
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

### field-int-2 — the message row renders only when there is text
Given `show-message` is false, or `message` is empty
When the field is rendered
Then no message row is rendered, so it reserves no space, and the control has no description (the one exception is an error over the counter's limit, field-int-19)
- source: stateModel.precedence[3] · props[show-message]
- testable: true
- stories: [Without Message]

### field-int-3 — required reveals the asterisk and reaches the control
Given `required` is true
When the field is rendered
Then the asterisk is shown in `field/required/foreground` and the slotted control has `required` and `aria-required="true"` set; with `required` false neither the asterisk nor the attributes are present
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
- source: behavior[5] · flags[label-on-disabled]
- testable: true
- stories: [Disabled Control]

### field-int-7 — size is forwarded to the control
Given size ∈ {sm, md, lg}
When the field is rendered
Then the slotted control's `size` is the same size
- source: props[size] · behavior[7]
- testable: true
- stories: [Small, Medium, Large]

### field-int-8 — invalid reaches the control
Given `invalid` is true, then false
When the field is rendered
Then the slotted control has `invalid` set, then cleared
- source: props[invalid] · a11y.states
- testable: true
- stories: [Error]

### field-int-9 — an empty required field blocks submit; the field then shows its error
Given a form with a required field whose select is empty
When the form is submitted
Then the submission is blocked and focus goes to the select; once the form sets `invalid` and the message, the border, the icon, the message and `aria-invalid` appear together, and choosing a value clears them together
- source: props[required] · behavior[3] · a11y.states · SC 3.3.1
- testable: false
- manual: Open Form Submit and press Place order with nothing chosen: the browser blocks the submit and focuses the select, and then, because the story's form sets invalid and the message, the border, the icon, the message and the announced state change together. Choose a country: they clear together and the form submits. happy-dom has no form submission, so verify-field-browser.mjs checks it in Chromium with a real form and select.test.ts checks the validity and the gating.
- stories: [Required, Form Submit]

### field-int-10 — a touched empty required control shows no error of its own in the field
Given a required `ds-select` in the field with nothing chosen
When it is blurred, or a submit fails and the form has not yet set `invalid`
Then the control has no `aria-invalid` and no error border, the field shows no icon and its helper text is unchanged
- source: behavior[3] · a11y.states · SC 1.4.1
- testable: true
- stories: [Required, Form Submit]

### field-int-11 — the browser's validation popup never shows inside a field
Given a required `ds-select` with nothing chosen, in a field in a form
When the form validates and the control's `invalid` event fires
Then the event is prevented, so the browser shows no popup of its own, and focus still goes to the first invalid control in the form
- source: behavior[4] · SC 3.3.1
- testable: true
- stories: [Form Submit, Form Submit Fallback]

### field-int-12 — a failed submit puts the field into Error with the control's own message
Given a required `ds-select` with nothing chosen, in a field whose form sets nothing
When the form validates
Then the field is invalid: the error line shows the control's localized `validationMessage`, the icon, the border and `aria-invalid` appear with it, and that text is the control's `aria-description`; the field wrote no copy of its own
- source: behavior[4] · SC 3.3.1
- testable: true
- stories: [Form Submit Fallback]

### field-int-13 — the form's message wins and the fallback never shows
Given a form that sets `invalid` and `message` on the field during the failed submit
When the form validates
Then the field shows the form's message and the control is described by it; the control's own `validationMessage` is never shown or described at any point, whichever of the form or the field handled the event first
- source: behavior[4]
- testable: true
- stories: [Form Submit]

### field-int-14 — the fallback error clears when the control becomes valid
Given a field in Error with the control's fallback message
When a value is chosen
Then the error, the icon, the border and `aria-invalid` clear together and the helper text returns; a message the form set is left to the form
- source: behavior[4] · behavior[2]
- testable: true
- stories: [Form Submit Fallback]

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
- manual: Open Required and Error in Storybook with a screen reader: the select is announced as required, and in the error state as invalid with the message as its description; in Required, before any interaction, it is not announced as invalid. Chromium's accessibility tree lists no required property for a select, so only the DOM (aria-required on the native select) is asserted automatically; verify-field-browser.mjs asserts the invalid state and the description in the tree. aria-description is ARIA 1.3 and Chromium-only so far: confirm in Safari with VoiceOver that the helper and error text are read (field-qa-1).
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

### field-a11y-12 — the field announces nothing itself
Given `invalid` becomes true
When the field is rendered
Then the field has no role and, unless `counter` is set, no live region (the counter's announces the count, never an error), so a newly shown error is not announced by it: the form validates on submit and moves focus to the first invalid field or an error summary
- source: a11y.states · SC 4.1.3
- testable: true
- stories: [Error]

### field-a11y-13 — one named node, and nothing invalid before a failed submit
Given a required field with an empty select, on load and after touching it
When the accessibility tree is read
Then exactly one node is named by the label and described by the message, the select, and none is exposed as invalid; once the form sets `invalid` that one node is invalid with the error as its description
- source: behavior[1] · behavior[3] · a11y.states · SC 4.1.2 · SC 3.3.1
- testable: false
- manual: Read the full accessibility tree in Chromium, from the field host down (verify-field-browser.mjs does): one named node carrying the label and the message, and no node invalid before the form sets invalid. Then VoiceOver in Chrome and in Safari on Required: the select is announced once, with its label, the helper text and "required", and not a second time as a group, and not as "invalid data" before the failed submit.
- stories: [Required, Form Submit]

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

### field-cmp-3 — the wiring does not depend on ids
Given a control with no `id`, and one with an `id`
When the field is rendered
Then the control is named and described all the same and neither `id` is added or changed; `for` only picks the control when several are slotted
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
Then `size`, `in-field`, `invalid`, `required`, `aria-required`, `aria-label` and `aria-description` on the control go back to what they were before the field set them
- source: slots[default] · behavior[1]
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
Then the select's accessible name is the label, its description is the message, it is marked required and exposes invalid while the field is, and an empty required one blocks its form
- source: behavior[1] · a11y.states
- testable: false
- manual: Storybook › Playground, Required and Error: with VoiceOver or NVDA the select is announced with its label, "required" and, in the error state, "invalid" and the message. verify-field-browser.mjs asserts the same accessibility tree and the form blocking in Chromium.
- stories: [Playground, Error, Required]

### field-cmp-8 — the control's host gets no ARIA attribute from the field
Given a `ds-select` in the field
When the field has wired it
Then its host has no `aria-label`, `aria-description` or `aria-required` attribute, so it is not a second named node beside the native select
- source: slots[default] · behavior[1] · flags[shadow-wiring]
- testable: true
- stories: [Playground]

### field-int-15 — the counter shows n / max
Given `counter` is set and the slotted control has `maxlength` = 200
When the control holds 14 characters
Then the field shows `14 / 200` at the end of the message row in `field/counter/foreground` with tabular figures; with no `maxlength` it shows the length alone; without `counter` it shows nothing
- source: props[counter] · behavior[counter]
- testable: true
- stories: [With Counter]

### field-int-16 — over the limit the field is in Error
Given `counter` is set, `maxlength` = 60 and the text is 74 characters
When the field is rendered
Then the counter takes `field/counter/over`, the message row is the error line with the alert icon and says "Shorten by 14 characters", and the control is invalid; deleting the excess clears all three
- source: stateModel.precedence[counter AND over the limit]
- testable: true
- stories: [With Counter]
- wcag: 1.4.1, 3.3.1

### field-int-17 — the form's own error wins over the counter's
Given the text is over the limit and the form sets `invalid` and `message`
When the field is rendered
Then the form's message is shown, not "Shorten by n characters"
- source: stateModel.precedence[invalid]
- testable: true
- stories: [With Counter]

### field-a11y-14 — the count is announced at thresholds, never per keystroke
Given `counter` is set and `maxlength` = 200
When the user types from 0 to 201 characters
Then a polite live region says "20 characters left" once at 20 left, "No characters left" at 0 and "1 character over the limit" over it, each after typing pauses; ordinary keystrokes announce nothing
- source: behavior[counter] · SC 4.1.3
- testable: true
- stories: [With Counter]
- wcag: 4.1.3

### field-a11y-15 — the count is part of the control's description
Given `counter` is set
When the field wires the control
Then the control's description is the message followed by "n of max characters", and the visible count is hidden from assistive technology so it is not read twice
- source: a11y.states · behavior[counter]
- testable: true
- stories: [With Counter]
- wcag: 1.3.1

### field-int-18 — the counter follows a value or limit set from code
Given `counter` is set and the control is a Lit element
When the control's `value` or `maxlength` is set from code (a form reset, a controlled value, a new limit) with no input event
Then the count, the over-limit error, the invalid control and the control's description follow it at once, and a control that is replaced is followed instead
- source: behavior[counter] · field-qa-18
- testable: true
- stories: [With Counter]
- wcag: 4.1.2, 3.3.1

### field-int-19 — over the limit the error line shows even with show-message off
Given `counter` is set, `show-message` is false and the text is over the limit
When the field is rendered or the text grows past the limit
Then the error line ("Shorten by n characters", or the form's own message) is shown with the alert-circle icon and is part of the control's description; back under the limit the row goes away again; with no counter `show-message` off shows no row
- source: stateModel.precedence[2] · field-qa-23 · SC 1.4.1
- testable: true
- stories: [Over Limit, Message Hidden]
- wcag: 1.4.1, 3.3.1

### field-int-20 — group mode is a fieldset named by its legend
Given a `ds-field` with `group` holding several controls
When it is rendered
Then it renders a `<fieldset>` with the field label as its `<legend>`, the options stacked with `spacing/stack/xs` in one slot, and one message described on the fieldset; the fieldset has no border or padding of its own; the options get the size and `in-field` and are not named, described or marked required from the field; `required` puts the asterisk in the legend; there is no counter
- source: behavior[8] · props[group]
- testable: true
- stories: [Group]
- wcag: 1.3.1, 3.3.2

### field-int-21 — a group is found by itself
Given a field that holds more than one control, or a radio set, and no `for`
When it is rendered
Then it is in group mode without the `group` attribute; one control is not a group; a radio set is, and its radios that have no `name` get one shared name; removing a control puts the field back to single mode and everything the field set on the options is put back
- source: props[group]
- testable: true
- stories: [Group]
- wcag: 1.3.1

### field-int-22 — invalid and required in a group
Given a group with `invalid`, or `required` with no option checked
When the form sets `invalid`, or a submit fails
Then invalid marks every option and shows the message with its icon; `required` is at least one: while none is checked the first checkbox carries a custom error, the form blocks and the browser popup does not show, the group goes into Error with "Choose at least one", and checking any option clears it
- source: behavior[8] · stateModel.precedence
- testable: true
- stories: [Group]
- wcag: 3.3.1, 3.3.3

### field-rsp-2 — the live region never widens the page
Given `counter` is set at a 320 px viewport and the field is not at the left edge
When an announcement is made
Then the page does not scroll sideways: the live region is bounded to the field
- source: behavior[counter] · field-qa-19 · SC 1.4.10
- testable: true
- stories: [With Counter]
- wcag: 1.4.10

### field-a11y-16 — a required checkbox group says required in words
Given a field in group mode with checkbox options and `required`, and one with radio options
When the accessibility tree is read
Then the checkbox group's legend reads its label and then " required" once (the visible asterisk stays hidden from assistive technology), because `aria-required` is not allowed on a group; the radio group is a `radiogroup` with `aria-required` and no extra text; the hidden text takes no room: it is 0 by 0, clipped and absolute, with no width, padding, border or background of its own
- source: a11y.role · field-qa-33
- testable: true
- stories: [Group]
- wcag: 1.3.1, 3.3.2
