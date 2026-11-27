---
component: select
spec: select.spec.json
specVersion: 0.2.0
generated: "2026-09-21"
sections: [building, interaction, transition, responsive, accessibility, content, composition]
counts: { total: 49, testable: 37, manual: 12 }
criteria:
  - { id: select-bld-1, section: building, title: "renders every matrix cell from tokens", given: "size ∈ {sm, md, lg}, state ∈ {default, hover, focus, error, disabled}, has-value ∈ {false, true}, mode ∈ {light, dark}", when: "the select is rendered", then: "the root background and border, the value foreground and the chevron colour equal `select/<property>/<state>` for that state", source: "matrix · tokens · 05 F3", testable: true, stories: ["Overview"], parameters: {"size": ["sm", "md", "lg"], "state": ["default", "hover", "focus", "error", "disabled"], "has-value": ["false", "true"], "mode": ["light", "dark"]}, status: changed }
  - { id: select-bld-2, section: building, title: "sm dimensions come from tokens", given: "size = sm", when: "the select is rendered", then: "`min-height` is `size/component/sm`, vertical padding is 0, inline padding is `spacing/inline/md`, the gap is `spacing/inline/xs` and the chevron is `size/icon/sm`", source: "tokens · 05 F3", testable: true, stories: ["Small"] }
  - { id: select-bld-3, section: building, title: "md dimensions come from tokens", given: "size = md", when: "the select is rendered", then: "`min-height` is `size/component/md`, vertical padding is 0, inline padding is `spacing/inline/lg`, the gap is `spacing/inline/sm` and the chevron is `size/icon/md`", source: "tokens · 05 F3", testable: true, stories: ["Medium"] }
  - { id: select-bld-4, section: building, title: "lg dimensions come from tokens", given: "size = lg", when: "the select is rendered", then: "`min-height` is `size/component/lg`, vertical padding is 0, inline padding is `spacing/inline/xl`, the gap is `spacing/inline/sm` and the chevron is `size/icon/lg`", source: "tokens · 05 F3", testable: true, stories: ["Large"] }
  - { id: select-bld-5, section: building, title: "radius and border come from tokens", given: "any size", when: "the select is rendered", then: "the corners are `radius/control` and the border is `size/border/default` wide", source: "tokens · 05 F3", testable: true, stories: ["Medium"] }
  - { id: select-bld-6, section: building, title: "defaults with no props", given: "no props given", when: "the select is rendered", then: "`size` is `md`, `label` is \"Choose an option\", `value` and `name` are empty and `required`, `disabled` and `invalid` are all false", source: "props[].default", testable: true, stories: ["Playground"] }
  - { id: select-bld-7, section: building, title: "fills its container, no intrinsic width", given: "the select is placed in containers of different widths, with different values chosen", when: "the select is rendered", then: "it fills the container's inline axis and its width never changes when the value changes", source: "anatomy · 02 · Anatomy", testable: true, stories: ["Medium"] }
  - { id: select-bld-8, section: building, title: "text uses the body text styles", given: "size = sm, then md and lg", when: "the select is rendered", then: "the value text is `typography/body/sm` at sm and `typography/body/md` at md and lg", source: "typography · 08 · Spec", testable: true, stories: ["Small", "Medium", "Large"], status: new }
  - { id: select-int-1, section: interaction, title: "hover applies the hover border", given: "a default select", when: "the pointer is over it", then: "the border resolves to `select/border/hover`", source: "stateModel.variant", testable: true, stories: ["Hover"] }
  - { id: select-int-2, section: interaction, title: "keyboard focus applies the focus border and ring", given: "a default select", when: "it receives keyboard focus (`:focus-visible`)", then: "the border resolves to `select/border/focus` and the double ring of 05 F13a is drawn. Chromium also matches `:focus-visible` after a mouse click on a native select, as it does for a text field; the ring follows the platform's rule rather than a stricter one (select-qa-2)", source: "stateModel.variant · a11y.focus", testable: true, stories: ["Focus"], wcag: ["2.4.7"] }
  - { id: select-int-3, section: interaction, title: "a value switches the text colour and the border", given: "a select with no value, then a value chosen", when: "a value is chosen (has-value)", then: "the value text switches from `select/foreground/placeholder` to `select/foreground/value` and the border to `select/border/filled`; the fill does not change", source: "stateModel.variant · behavior[2]", testable: true, stories: ["Filled"], status: changed }
  - { id: select-int-4, section: interaction, title: "disabled applies the disabled tokens", given: "`disabled` is true", when: "the select is rendered", then: "the fill, border, text and chevron resolve to the `select/*/disabled` tokens and `aria-disabled=\"true\"` is set on the control", source: "stateModel.variant · props[disabled]", testable: true, stories: ["Disabled"], wcag: ["4.1.2"] }
  - { id: select-int-5, section: interaction, title: "invalid applies the error border", given: "`invalid` is true", when: "the select is rendered", then: "the border resolves to `select/border/error` and `aria-invalid=\"true\"` is exposed", source: "stateModel.variant · props[invalid]", testable: true, stories: ["Error"], wcag: ["4.1.2"] }
  - { id: select-int-6, section: interaction, title: "Tab focuses the control", given: "a page with the select", when: "Tab is pressed", then: "the select receives focus", source: "a11y.keyboard[0]", testable: false, manual: "Tab to the select in the Playground story: focus lands on it. The browser owns this: the control is a native `<select>`, so it is checked by hand and Tab is also checked in Chromium by the browser battery `apps/storybook/scripts/verify-select-browser.mjs` (real Chromium, run by `bun run --filter @kindling-ds/storybook test` and CI).", stories: ["Playground"], wcag: ["2.1.1"] }
  - { id: select-int-7, section: interaction, title: "Space, Enter and Alt+ArrowDown open the list", given: "a focused, enabled select", when: "Space, Enter or Alt+ArrowDown is pressed", then: "the native option list opens", source: "a11y.keyboard[1]", testable: false, manual: "Focus the select in the Playground story and press each key: the platform list opens (Space is also checked in Chromium by the browser battery `apps/storybook/scripts/verify-select-browser.mjs` (real Chromium, run by `bun run --filter @kindling-ds/storybook test` and CI); Enter and Alt+ArrowDown differ per platform and are manual).", stories: ["Playground"], wcag: ["2.1.1"] }
  - { id: select-int-8, section: interaction, title: "ArrowUp and ArrowDown move between options", given: "the list is open", when: "ArrowUp or ArrowDown is pressed", then: "the highlighted option moves", source: "a11y.keyboard[2]", testable: false, manual: "Open the list in the Playground story and use the arrow keys. Platform behaviour: it varies by operating system and is not driven by Playwright.", stories: ["Playground"], wcag: ["2.1.1"] }
  - { id: select-int-9, section: interaction, title: "type-ahead selects the first match", given: "a focused select", when: "a printable character is typed", then: "the first option that starts with it is selected", source: "a11y.keyboard[3]", testable: false, manual: "Focus the select in the Playground story and type \"b\": Brazil is selected. Platform behaviour, not driven by Playwright.", stories: ["Playground"], wcag: ["2.1.1"] }
  - { id: select-int-10, section: interaction, title: "Escape closes the list, value unchanged", given: "the list is open", when: "Escape is pressed", then: "the list closes and the value is unchanged", source: "a11y.keyboard[4]", testable: false, manual: "Open the list, move to another option and press Escape: the list closes and the previous value stays. Playwright cannot press Escape into a native popup (a plain `<select>` stays open under it too), so this is manual.", stories: ["Playground"], wcag: ["2.1.1"] }
  - { id: select-int-11, section: interaction, title: "one tab stop", given: "a page with the select", when: "Tab is pressed from the previous control, then again", then: "focus lands on the control once and the next Tab leaves it", source: "a11y.focus.model", testable: false, manual: "Tab through the Playground story. The host carries no `tabindex` and `delegatesFocus` hands focus to the inner `<select>` (R7). Checked in Chromium, for an enabled and a disabled select, by the browser battery `apps/storybook/scripts/verify-select-browser.mjs` (real Chromium, run by `bun run --filter @kindling-ds/storybook test` and CI).", stories: ["Playground"], wcag: ["2.1.1"] }
  - { id: select-int-12, section: interaction, title: "ds-change on a committed change", given: "an enabled select", when: "the user commits a different option", then: "`ds-change` is dispatched once with `{ value }`, and it bubbles and is composed", source: "events[ds-change]", testable: true, stories: ["Playground"] }
  - { id: select-int-13, section: interaction, title: "no ds-change while disabled or when nothing changed", given: "`disabled` is true, or the user re-selects the current option", when: "the control receives a change", then: "no `ds-change` is dispatched", source: "events[ds-change] · R8", testable: true, stories: ["Disabled"] }
  - { id: select-int-14, section: interaction, title: "disabled keeps keyboard focus", given: "`disabled` is true", when: "the select receives keyboard focus", then: "focus is received and `aria-disabled=\"true\"` is exposed; the native `disabled` attribute is never set on the control (R8)", source: "a11y.states · 05 R8", testable: true, stories: ["Disabled"], wcag: ["2.1.1", "4.1.2"] }
  - { id: select-int-15, section: interaction, title: "disabled wins over every other state", given: "`disabled` is true together with a value, `invalid` or hover or focus styling", when: "the select is rendered", then: "the disabled tokens apply and activation is ignored; the focus ring stays drawn for keyboard focus", source: "stateModel.precedence[0]", testable: true, stories: ["Disabled"] }
  - { id: select-int-16, section: interaction, title: "error and focus together", given: "`invalid` is true and the control has keyboard focus", when: "the select is rendered", then: "the focus ring is drawn and the error border stays beneath it", source: "stateModel.precedence[1]", testable: true, stories: ["Error", "Focus"], wcag: ["2.4.7"] }
  - { id: select-trn-1, section: transition, title: "hover transition", given: "a default select", when: "it changes to hover", then: "the border transitions with `duration/fast` and `easing/standard`", source: "motion[0] · 09 M1", testable: true, stories: ["Hover"] }
  - { id: select-trn-2, section: transition, title: "reduced motion", given: "`prefers-reduced-motion: reduce` is set", when: "a state change occurs", then: "the hover transition resolves to the `reduced` mode value and the chevron never animates", source: "a11y.reducedMotion · 09 M4", testable: true, stories: ["Hover"], wcag: ["2.3.3"] }
  - { id: select-rsp-1, section: responsive, title: "no per-device differences", given: "n/a", when: "n/a", then: "Not applicable — no per-device differences are documented", source: "responsive", testable: false, manual: "Not applicable — the block documents no per-device differences; the only device-dependent rule is the hit-area extender, covered by select-rsp-2.", stories: ["Overview"], notApplicable: true }
  - { id: select-rsp-2, section: responsive, title: "hit area reaches the touch target", given: "tablet or mobile, size = sm or md", when: "the select is rendered", then: "a transparent extender lifts the hit area to `size/touch/target` while the visual size stays `size/component/<size>`; lg needs none", source: "a11y.targetSize · 05 F28", testable: true, stories: ["Small", "Medium"], wcag: ["2.5.8"] }
  - { id: select-a11y-1, section: accessibility, title: "role and accessible name", given: "a select with a label association or an `aria-label`", when: "it is rendered", then: "the role is combobox from a native `<select>` with no role attribute; the name comes from `aria-label` or, when there is none, from the associated `<label for>` text (a label alone does not reach a select inside a shadow root, so its text is copied onto the control)", source: "a11y.role · a11y.accessibleName · SC 4.1.2", testable: true, stories: ["Playground"], wcag: ["4.1.2"] }
  - { id: select-a11y-2, section: accessibility, title: "ARIA states", given: "`disabled`, then `invalid`", when: "the select is rendered", then: "`aria-disabled=\"true\"` reflects disabled and `aria-invalid=\"true\"` reflects invalid (and, for a standalone required select, an empty one once it has been touched or a submit failed; inside a `ds-field` only when the field sets `invalid`); `aria-description` and `aria-required` set on the host by ds-field are mirrored onto the native select, because an id reference cannot cross the shadow boundary", source: "a11y.states · SC 4.1.2", testable: true, stories: ["Disabled", "Error"], wcag: ["4.1.2"] }
  - { id: select-a11y-3, section: accessibility, title: "contrast in every state", given: "mode ∈ {light, dark}, every state except disabled", when: "the select is rendered", then: "the value text is ≥ 4.5:1 against the fill (placeholder and has-value) and the visible border is ≥ 3:1 (default, hover, focus, error, filled)", source: "tokens · SC 1.4.3 · SC 1.4.11", testable: true, stories: ["Overview"], wcag: ["1.4.3", "1.4.11"], parameters: {"mode": ["light", "dark"]}, status: changed }
  - { id: select-a11y-4, section: accessibility, title: "focus ring contrast", given: "mode ∈ {light, dark}, keyboard focus", when: "the select is focused", then: "the ring is `size/border/focus` in `color/action/primary/focus`, offset by a gap of the same width, and is ≥ 3:1 against `background/default`, `background/subtle` and `background/muted`", source: "a11y.focus.ring · 05 F13a · SC 2.4.7 · SC 2.4.11", testable: true, stories: ["Focus"], wcag: ["2.4.7", "2.4.11"], parameters: {"mode": ["light", "dark"]} }
  - { id: select-a11y-5, section: accessibility, title: "target size", given: "every size, every device", when: "the select is rendered", then: "the target is at least 24×24 CSS px", source: "a11y.targetSize · SC 2.5.8", testable: true, stories: ["Small", "Medium", "Large"], wcag: ["2.5.8"] }
  - { id: select-a11y-6, section: accessibility, title: "error is never colour alone", given: "`invalid` is true", when: "the select is rendered", then: "a second channel exists: `aria-invalid=\"true\"` is exposed; the visible message is ds-field's", source: "behavior[4] · SC 1.4.1", testable: false, manual: "The visible message belongs to ds-field, which is not built yet, so a colour-independent cue cannot be checked end to end here. What this component owns, `aria-invalid=\"true\"`, is asserted by select-a11y-2. Revisit when ds-field exists.", stories: ["Error"], wcag: ["1.4.1"] }
  - { id: select-a11y-7, section: accessibility, title: "the chevron is decorative", given: "the select is rendered", when: "its accessibility tree is read", then: "the chevron is `aria-hidden` and has no accessible name of its own", source: "parts[chevron] · SC 1.1.1", testable: true, stories: ["Medium"], wcag: ["1.1.1"] }
  - { id: select-a11y-8, section: accessibility, title: "zoom and reflow", given: "200 % zoom, or a 320 px wide viewport", when: "the select is rendered in the Playground", then: "no content or functionality is lost", source: "SC 1.4.4 · SC 1.4.10", testable: false, manual: "Open the Playground and Overview stories at 200 % browser zoom and at a 320 px viewport: the control stays readable and operable. The 320 px reflow (no horizontal overflow) is checked in Chromium by the browser battery `apps/storybook/scripts/verify-select-browser.mjs` (real Chromium, run by `bun run --filter @kindling-ds/storybook test` and CI); a real 200 % zoom is left to the designer.", stories: ["Playground", "Overview"], wcag: ["1.4.4", "1.4.10"] }
  - { id: select-a11y-9, section: accessibility, title: "zero axe violations", given: "every story", when: "it is audited with axe", then: "zero violations are reported", source: "axe", testable: true, stories: ["Overview"] }
  - { id: select-a11y-10, section: accessibility, title: "reduced motion line holds", given: "`prefers-reduced-motion: reduce`", when: "hover occurs", then: "the border change is instant and the chevron does not animate", source: "a11y.reducedMotion · SC 2.3.3", testable: true, stories: ["Hover"], wcag: ["2.3.3"] }
  - { id: select-cnt-1, section: content, title: "a long option never overflows", given: "a placeholder or selected option far longer than the container", when: "the select is rendered in a narrow container", then: "the control keeps the container's width and the text is clipped inside it, never overflowing the container or the page", source: "content.note · 07 C-a", testable: false, manual: "Put a very long option in a 160 px container: the control stays 160 px wide and never widens the page. Checked in Chromium by the browser battery `apps/storybook/scripts/verify-select-browser.mjs` (real Chromium, run by `bun run --filter @kindling-ds/storybook test` and CI). The block does not say whether the text truncates or wraps; a native select clips it, which is what ships.", stories: ["Playground", "Overview"] }
  - { id: select-cnt-2, section: content, title: "the placeholder is not an accessible name", given: "a select with no label association and no `aria-label`", when: "it is rendered", then: "it has no accessible name: the placeholder text is not used as one; ds-field supplies the name", source: "a11y.accessibleName · content.note", testable: true, stories: ["Playground"], wcag: ["4.1.2"] }
  - { id: select-cnt-3, section: content, title: "right-to-left", given: "n/a", when: "n/a", then: "Not applicable — the block declares no rtl rule", source: "content.rtl", testable: false, manual: "Not applicable — the block declares no `content.rtl` (left out by decision, as for Button).", stories: ["Overview"], notApplicable: true }
  - { id: select-cmp-1, section: composition, title: "public parts are addressable", given: "the select is rendered", when: "a consumer targets its parts", then: "`root` and `value` are exposed as `::part()` names on the native select; the chevron is internal, `aria-hidden` and not swappable", source: "parts[]", testable: true, stories: ["Medium"] }
  - { id: select-cmp-2, section: composition, title: "renders a native select with projected options", given: "option and optgroup children on the host", when: "the select is rendered", then: "a native `<select part=\"root\">` holds a placeholder option first and then the host's options and groups, mirrored and kept in sync when the children change", source: "behavior[0]", testable: true, stories: ["With Option Groups"] }
  - { id: select-cmp-3, section: composition, title: "states are CSS, not a prop", given: "a rendered select", when: "its element API is inspected", then: "no `state` property exists and hover and focus are `:hover` and `:focus-visible` rules on the native control", source: "behavior[1]", testable: true, stories: ["Overview"] }
  - { id: select-cmp-4, section: composition, title: "placeholder until a value is chosen", given: "no value, then a value", when: "the select is rendered", then: "the text uses `select/foreground/placeholder` until a value is chosen, then `select/foreground/value`", source: "behavior[2]", testable: true, stories: ["Filled"] }
  - { id: select-cmp-5, section: composition, title: "disabled behaviour", given: "`disabled` is true", when: "the select is focused and activated", then: "it keeps keyboard focus, blocks opening and changing, and shows `select/foreground/disabled` on the muted fill", source: "behavior[3]", testable: true, stories: ["Disabled"] }
  - { id: select-cmp-6, section: composition, title: "error is set from outside", given: "`invalid` is set by a parent", when: "the select is rendered", then: "the error border and `aria-invalid` follow the property; colour is never the only channel (the message is ds-field's)", source: "behavior[4]", testable: true, stories: ["Error"], wcag: ["1.4.1"] }
  - { id: select-cmp-7, section: composition, title: "no intrinsic width", given: "the select in containers of different widths", when: "the select is rendered", then: "the control fills its container and has no width prop; the fixed 240 px drawn in Figma is a drawing convenience, not a spec", source: "behavior[5]", testable: true, stories: ["Medium"] }
  - { id: select-cmp-8, section: composition, title: "named, described and enforced inside ds-field", given: "a `ds-select` in a `ds-field`", when: "the field is rendered", then: "the select's accessible name is the field's label, its description is the field's message, it is marked required and exposes invalid while the field is, and an empty required one blocks its form", source: "layer · flags[field-dependency]", testable: false, manual: "Storybook › Atoms/Field › Playground, Required and Error. The criteria live with the field (field-cmp-7) and verify-field-browser.mjs asserts them in Chromium with a real ds-select; select.test.ts asserts the attributes the select mirrors and the required gating.", stories: ["Overview"] }
---

### select-bld-1 — renders every matrix cell from tokens
Given size ∈ {sm, md, lg}, state ∈ {default, hover, focus, error, disabled}, has-value ∈ {false, true}, mode ∈ {light, dark}
When the select is rendered
Then the root background and border, the value foreground and the chevron colour equal `select/<property>/<state>` for that state
- source: matrix · tokens · 05 F3
- testable: true
- stories: [Overview]

### select-bld-2 — sm dimensions come from tokens
Given size = sm
When the select is rendered
Then `min-height` is `size/component/sm`, vertical padding is 0, inline padding is `spacing/inline/md`, the gap is `spacing/inline/xs` and the chevron is `size/icon/sm`
- source: tokens · 05 F3
- testable: true
- stories: [Small]

### select-bld-3 — md dimensions come from tokens
Given size = md
When the select is rendered
Then `min-height` is `size/component/md`, vertical padding is 0, inline padding is `spacing/inline/lg`, the gap is `spacing/inline/sm` and the chevron is `size/icon/md`
- source: tokens · 05 F3
- testable: true
- stories: [Medium]

### select-bld-4 — lg dimensions come from tokens
Given size = lg
When the select is rendered
Then `min-height` is `size/component/lg`, vertical padding is 0, inline padding is `spacing/inline/xl`, the gap is `spacing/inline/sm` and the chevron is `size/icon/lg`
- source: tokens · 05 F3
- testable: true
- stories: [Large]

### select-bld-5 — radius and border come from tokens
Given any size
When the select is rendered
Then the corners are `radius/control` and the border is `size/border/default` wide
- source: tokens · 05 F3
- testable: true
- stories: [Medium]

### select-bld-6 — defaults with no props
Given no props given
When the select is rendered
Then `size` is `md`, `label` is "Choose an option", `value` and `name` are empty and `required`, `disabled` and `invalid` are all false
- source: props[].default
- testable: true
- stories: [Playground]

### select-bld-7 — fills its container, no intrinsic width
Given the select is placed in containers of different widths, with different values chosen
When the select is rendered
Then it fills the container's inline axis and its width never changes when the value changes
- source: anatomy · 02 · Anatomy
- testable: true
- stories: [Medium]

### select-bld-8 — text uses the body text styles
Given size = sm, then md and lg
When the select is rendered
Then the value text is `typography/body/sm` at sm and `typography/body/md` at md and lg
- source: typography · 08 · Spec
- testable: true
- stories: [Small, Medium, Large]
- status: new

### select-int-1 — hover applies the hover border
Given a default select
When the pointer is over it
Then the border resolves to `select/border/hover`
- source: stateModel.variant
- testable: true
- stories: [Hover]

### select-int-2 — keyboard focus applies the focus border and ring
Given a default select
When it receives keyboard focus (`:focus-visible`)
Then the border resolves to `select/border/focus` and the double ring of 05 F13a is drawn. Chromium also matches `:focus-visible` after a mouse click on a native select, as it does for a text field; the ring follows the platform's rule rather than a stricter one (select-qa-2)
- source: stateModel.variant · a11y.focus
- testable: true
- stories: [Focus]
- wcag: 2.4.7

### select-int-3 — a value switches the text colour and the border
Given a select with no value, then a value chosen
When a value is chosen (has-value)
Then the value text switches from `select/foreground/placeholder` to `select/foreground/value` and the border to `select/border/filled`; the fill does not change
- source: stateModel.variant · behavior[2]
- testable: true
- stories: [Filled]
- status: changed

### select-int-4 — disabled applies the disabled tokens
Given `disabled` is true
When the select is rendered
Then the fill, border, text and chevron resolve to the `select/*/disabled` tokens and `aria-disabled="true"` is set on the control
- source: stateModel.variant · props[disabled]
- testable: true
- stories: [Disabled]
- wcag: 4.1.2

### select-int-5 — invalid applies the error border
Given `invalid` is true
When the select is rendered
Then the border resolves to `select/border/error` and `aria-invalid="true"` is exposed
- source: stateModel.variant · props[invalid]
- testable: true
- stories: [Error]
- wcag: 4.1.2

### select-int-6 — Tab focuses the control
Given a page with the select
When Tab is pressed
Then the select receives focus
- source: a11y.keyboard[0]
- testable: false
- manual: Tab to the select in the Playground story: focus lands on it. The browser owns this: the control is a native `<select>`, so it is checked by hand and Tab is also checked in Chromium by the browser battery `apps/storybook/scripts/verify-select-browser.mjs` (real Chromium, run by `bun run --filter @kindling-ds/storybook test` and CI).
- stories: [Playground]
- wcag: 2.1.1

### select-int-7 — Space, Enter and Alt+ArrowDown open the list
Given a focused, enabled select
When Space, Enter or Alt+ArrowDown is pressed
Then the native option list opens
- source: a11y.keyboard[1]
- testable: false
- manual: Focus the select in the Playground story and press each key: the platform list opens (Space is also checked in Chromium by the browser battery `apps/storybook/scripts/verify-select-browser.mjs` (real Chromium, run by `bun run --filter @kindling-ds/storybook test` and CI); Enter and Alt+ArrowDown differ per platform and are manual).
- stories: [Playground]
- wcag: 2.1.1

### select-int-8 — ArrowUp and ArrowDown move between options
Given the list is open
When ArrowUp or ArrowDown is pressed
Then the highlighted option moves
- source: a11y.keyboard[2]
- testable: false
- manual: Open the list in the Playground story and use the arrow keys. Platform behaviour: it varies by operating system and is not driven by Playwright.
- stories: [Playground]
- wcag: 2.1.1

### select-int-9 — type-ahead selects the first match
Given a focused select
When a printable character is typed
Then the first option that starts with it is selected
- source: a11y.keyboard[3]
- testable: false
- manual: Focus the select in the Playground story and type "b": Brazil is selected. Platform behaviour, not driven by Playwright.
- stories: [Playground]
- wcag: 2.1.1

### select-int-10 — Escape closes the list, value unchanged
Given the list is open
When Escape is pressed
Then the list closes and the value is unchanged
- source: a11y.keyboard[4]
- testable: false
- manual: Open the list, move to another option and press Escape: the list closes and the previous value stays. Playwright cannot press Escape into a native popup (a plain `<select>` stays open under it too), so this is manual.
- stories: [Playground]
- wcag: 2.1.1

### select-int-11 — one tab stop
Given a page with the select
When Tab is pressed from the previous control, then again
Then focus lands on the control once and the next Tab leaves it
- source: a11y.focus.model
- testable: false
- manual: Tab through the Playground story. The host carries no `tabindex` and `delegatesFocus` hands focus to the inner `<select>` (R7). Checked in Chromium, for an enabled and a disabled select, by the browser battery `apps/storybook/scripts/verify-select-browser.mjs` (real Chromium, run by `bun run --filter @kindling-ds/storybook test` and CI).
- stories: [Playground]
- wcag: 2.1.1

### select-int-12 — ds-change on a committed change
Given an enabled select
When the user commits a different option
Then `ds-change` is dispatched once with `{ value }`, and it bubbles and is composed
- source: events[ds-change]
- testable: true
- stories: [Playground]

### select-int-13 — no ds-change while disabled or when nothing changed
Given `disabled` is true, or the user re-selects the current option
When the control receives a change
Then no `ds-change` is dispatched
- source: events[ds-change] · R8
- testable: true
- stories: [Disabled]

### select-int-14 — disabled keeps keyboard focus
Given `disabled` is true
When the select receives keyboard focus
Then focus is received and `aria-disabled="true"` is exposed; the native `disabled` attribute is never set on the control (R8)
- source: a11y.states · 05 R8
- testable: true
- stories: [Disabled]
- wcag: 2.1.1, 4.1.2

### select-int-15 — disabled wins over every other state
Given `disabled` is true together with a value, `invalid` or hover or focus styling
When the select is rendered
Then the disabled tokens apply and activation is ignored; the focus ring stays drawn for keyboard focus
- source: stateModel.precedence[0]
- testable: true
- stories: [Disabled]

### select-int-16 — error and focus together
Given `invalid` is true and the control has keyboard focus
When the select is rendered
Then the focus ring is drawn and the error border stays beneath it
- source: stateModel.precedence[1]
- testable: true
- stories: [Error, Focus]
- wcag: 2.4.7

### select-trn-1 — hover transition
Given a default select
When it changes to hover
Then the border transitions with `duration/fast` and `easing/standard`
- source: motion[0] · 09 M1
- testable: true
- stories: [Hover]

### select-trn-2 — reduced motion
Given `prefers-reduced-motion: reduce` is set
When a state change occurs
Then the hover transition resolves to the `reduced` mode value and the chevron never animates
- source: a11y.reducedMotion · 09 M4
- testable: true
- stories: [Hover]
- wcag: 2.3.3

### select-rsp-1 — no per-device differences
Given n/a
When n/a
Then Not applicable — no per-device differences are documented
- source: responsive
- testable: false
- manual: Not applicable — the block documents no per-device differences; the only device-dependent rule is the hit-area extender, covered by select-rsp-2.
- stories: [Overview]

### select-rsp-2 — hit area reaches the touch target
Given tablet or mobile, size = sm or md
When the select is rendered
Then a transparent extender lifts the hit area to `size/touch/target` while the visual size stays `size/component/<size>`; lg needs none
- source: a11y.targetSize · 05 F28
- testable: true
- stories: [Small, Medium]
- wcag: 2.5.8

### select-a11y-1 — role and accessible name
Given a select with a label association or an `aria-label`
When it is rendered
Then the role is combobox from a native `<select>` with no role attribute; the name comes from `aria-label` or, when there is none, from the associated `<label for>` text (a label alone does not reach a select inside a shadow root, so its text is copied onto the control)
- source: a11y.role · a11y.accessibleName · SC 4.1.2
- testable: true
- stories: [Playground]
- wcag: 4.1.2

### select-a11y-2 — ARIA states
Given `disabled`, then `invalid`
When the select is rendered
Then `aria-disabled="true"` reflects disabled and `aria-invalid="true"` reflects invalid (and, for a standalone required select, an empty one once it has been touched or a submit failed; inside a `ds-field` only when the field sets `invalid`); `aria-description` and `aria-required` set on the host by ds-field are mirrored onto the native select, because an id reference cannot cross the shadow boundary
- source: a11y.states · SC 4.1.2
- testable: true
- stories: [Disabled, Error]
- wcag: 4.1.2

### select-a11y-3 — contrast in every state
Given mode ∈ {light, dark}, every state except disabled
When the select is rendered
Then the value text is ≥ 4.5:1 against the fill (placeholder and has-value) and the visible border is ≥ 3:1 (default, hover, focus, error, filled)
- source: tokens · SC 1.4.3 · SC 1.4.11
- testable: true
- stories: [Overview]
- wcag: 1.4.3, 1.4.11
- status: changed

### select-a11y-4 — focus ring contrast
Given mode ∈ {light, dark}, keyboard focus
When the select is focused
Then the ring is `size/border/focus` in `color/action/primary/focus`, offset by a gap of the same width, and is ≥ 3:1 against `background/default`, `background/subtle` and `background/muted`
- source: a11y.focus.ring · 05 F13a · SC 2.4.7 · SC 2.4.11
- testable: true
- stories: [Focus]
- wcag: 2.4.7, 2.4.11

### select-a11y-5 — target size
Given every size, every device
When the select is rendered
Then the target is at least 24×24 CSS px
- source: a11y.targetSize · SC 2.5.8
- testable: true
- stories: [Small, Medium, Large]
- wcag: 2.5.8

### select-a11y-6 — error is never colour alone
Given `invalid` is true
When the select is rendered
Then a second channel exists: `aria-invalid="true"` is exposed; the visible message is ds-field's
- source: behavior[4] · SC 1.4.1
- testable: false
- manual: The visible message belongs to ds-field. What this component owns, `aria-invalid="true"`, is asserted by select-a11y-2, and field-a11y-7 asserts the icon and text that ds-field adds beside it.
- stories: [Error]
- wcag: 1.4.1

### select-a11y-7 — the chevron is decorative
Given the select is rendered
When its accessibility tree is read
Then the chevron is `aria-hidden` and has no accessible name of its own
- source: parts[chevron] · SC 1.1.1
- testable: true
- stories: [Medium]
- wcag: 1.1.1

### select-a11y-8 — zoom and reflow
Given 200 % zoom, or a 320 px wide viewport
When the select is rendered in the Playground
Then no content or functionality is lost
- source: SC 1.4.4 · SC 1.4.10
- testable: false
- manual: Open the Playground and Overview stories at 200 % browser zoom and at a 320 px viewport: the control stays readable and operable. The 320 px reflow (no horizontal overflow) is checked in Chromium by the browser battery `apps/storybook/scripts/verify-select-browser.mjs` (real Chromium, run by `bun run --filter @kindling-ds/storybook test` and CI); a real 200 % zoom is left to the designer.
- stories: [Playground, Overview]
- wcag: 1.4.4, 1.4.10

### select-a11y-9 — zero axe violations
Given every story
When it is audited with axe
Then zero violations are reported
- source: axe
- testable: true
- stories: [Overview]

### select-a11y-10 — reduced motion line holds
Given `prefers-reduced-motion: reduce`
When hover occurs
Then the border change is instant and the chevron does not animate
- source: a11y.reducedMotion · SC 2.3.3
- testable: true
- stories: [Hover]
- wcag: 2.3.3

### select-cnt-1 — a long option never overflows
Given a placeholder or selected option far longer than the container
When the select is rendered in a narrow container
Then the control keeps the container's width and the text is clipped inside it, never overflowing the container or the page
- source: content.note · 07 C-a
- testable: false
- manual: Put a very long option in a 160 px container: the control stays 160 px wide and never widens the page. Checked in Chromium by the browser battery `apps/storybook/scripts/verify-select-browser.mjs` (real Chromium, run by `bun run --filter @kindling-ds/storybook test` and CI). The block does not say whether the text truncates or wraps; a native select clips it, which is what ships.
- stories: [Playground, Overview]

### select-cnt-2 — the placeholder is not an accessible name
Given a select with no label association and no `aria-label`
When it is rendered
Then it has no accessible name: the placeholder text is not used as one; ds-field supplies the name
- source: a11y.accessibleName · content.note
- testable: true
- stories: [Playground]
- wcag: 4.1.2

### select-cnt-3 — right-to-left
Given n/a
When n/a
Then Not applicable — the block declares no rtl rule
- source: content.rtl
- testable: false
- manual: Not applicable — the block declares no `content.rtl` (left out by decision, as for Button).
- stories: [Overview]

### select-cmp-1 — public parts are addressable
Given the select is rendered
When a consumer targets its parts
Then `root` and `value` are exposed as `::part()` names on the native select; the chevron is internal, `aria-hidden` and not swappable
- source: parts[]
- testable: true
- stories: [Medium]

### select-cmp-2 — renders a native select with projected options
Given option and optgroup children on the host
When the select is rendered
Then a native `<select part="root">` holds a placeholder option first and then the host's options and groups, mirrored and kept in sync when the children change
- source: behavior[0]
- testable: true
- stories: [With Option Groups]

### select-cmp-3 — states are CSS, not a prop
Given a rendered select
When its element API is inspected
Then no `state` property exists and hover and focus are `:hover` and `:focus-visible` rules on the native control
- source: behavior[1]
- testable: true
- stories: [Overview]

### select-cmp-4 — placeholder until a value is chosen
Given no value, then a value
When the select is rendered
Then the text uses `select/foreground/placeholder` until a value is chosen, then `select/foreground/value`
- source: behavior[2]
- testable: true
- stories: [Filled]

### select-cmp-5 — disabled behaviour
Given `disabled` is true
When the select is focused and activated
Then it keeps keyboard focus, blocks opening and changing, and shows `select/foreground/disabled` on the muted fill
- source: behavior[3]
- testable: true
- stories: [Disabled]

### select-cmp-6 — error is set from outside
Given `invalid` is set by a parent
When the select is rendered
Then the error border and `aria-invalid` follow the property; colour is never the only channel (the message is ds-field's)
- source: behavior[4]
- testable: true
- stories: [Error]
- wcag: 1.4.1

### select-cmp-7 — no intrinsic width
Given the select in containers of different widths
When the select is rendered
Then the control fills its container and has no width prop; the fixed 240 px drawn in Figma is a drawing convenience, not a spec
- source: behavior[5]
- testable: true
- stories: [Medium]

### select-cmp-8 — named, described and enforced inside ds-field
Given a `ds-select` in a `ds-field`
When the field is rendered
Then the select's accessible name is the field's label, its description is the field's message, it is marked required and exposes invalid while the field is, and an empty required one blocks its form
- source: layer · flags[field-dependency]
- testable: false
- manual: Storybook › Atoms/Field › Playground, Required and Error. The criteria live with the field (field-cmp-7) and verify-field-browser.mjs asserts them in Chromium with a real ds-select; select.test.ts asserts the attributes the select mirrors and the required gating.
- stories: [Overview]
