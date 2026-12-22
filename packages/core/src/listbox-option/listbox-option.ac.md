---
component: listbox-option
spec: listbox-option.spec.json
specVersion: 0.1.0
generated: "2026-12-22"
sections: [building, interaction, accessibility, transition]
counts: { total: 10, testable: 10, manual: 0 }
criteria:
  - { id: listbox-option-bld-1, section: building, title: "colours come from listbox tokens", given: "an option in each state in light and dark", when: "it is rendered", then: "the label is `listbox/option/foreground/default` (disabled `listbox/option/foreground/disabled`), the active and hover fill is `listbox/option/background/active`, and the check is `listbox/option/indicator/foreground`", source: "tokens", testable: true, stories: ["Overview"], wcag: ["1.4.3"] }
  - { id: listbox-option-bld-2, section: building, title: "size and shape", given: "`size` md and sm", when: "an option is rendered", then: "it is `listbox/option/height/md` (32) or `listbox/option/height/sm` (24) tall at least, `listbox/option/padding-x` inside, `listbox/option/gap` between parts and `listbox/option/radius` round; the label is `typography/label/md` or `typography/label/sm`", source: "tokens", testable: true, stories: ["Overview"] }
  - { id: listbox-option-bld-3, section: building, title: "the check", given: "a selected and an unselected option", when: "they are rendered", then: "the selected one shows a check after the label in the 16 px indicator slot, `aria-hidden`; the unselected one shows nothing but keeps the slot so labels line up", source: "props[selected]", testable: true, stories: ["Overview"] }
  - { id: listbox-option-bld-4, section: building, title: "a long label", given: "a label longer than the popup", when: "it is rendered", then: "it stays on one line and ends in an ellipsis; the row does not wrap", source: "content.note", testable: true, stories: ["Long List"] }
  - { id: listbox-option-int-1, section: interaction, title: "activation", given: "an option", when: "it is clicked", then: "`ds-activate` fires with `{ value }` (the `value` attribute, else the label text); a disabled option fires nothing", source: "events[ds-activate]", testable: true, stories: ["Playground"] }
  - { id: listbox-option-int-2, section: interaction, title: "active and disabled", given: "an active option and a disabled option", when: "they are drawn", then: "the active option shows the hover fill and a `size/border/focus` inset stroke in `color/action/primary/focus` with no layout shift; a keyboard-active disabled option keeps the fill and stroke with the disabled label; a pointer-hovered disabled option shows no fill", source: "a11y.focus", testable: true, stories: ["Overview"], wcag: ["2.4.7", "2.4.11"] }
  - { id: listbox-option-a11y-1, section: accessibility, title: "role and state", given: "an option", when: "the accessibility tree is read", then: "it is one `option` node named by its text, with `aria-selected` always present and `aria-disabled=\"true\"` when disabled", source: "a11y.requiredAttrs", testable: true, stories: ["Overview"], wcag: ["4.1.2"] }
  - { id: listbox-option-a11y-2, section: accessibility, title: "contrast", given: "the label on the surface and on the active fill, the stroke and the check, in light and dark", when: "axe runs", then: "the label keeps 4.5:1, the stroke and the check 3:1; disabled labels are exempt", source: "a11y", testable: true, stories: ["Overview"], wcag: ["1.4.3", "1.4.11"] }
  - { id: listbox-option-a11y-3, section: accessibility, title: "forced colours", given: "Windows High Contrast", when: "an option is active", then: "the active option shows a `Highlight` outline and a disabled one uses `GrayText`", source: "a11y", testable: true, stories: ["Overview"], wcag: ["1.4.11"] }
  - { id: listbox-option-trn-1, section: transition, title: "no motion", given: "an option", when: "it is hovered or made active", then: "nothing is animated; reduced motion changes nothing", source: "a11y.reducedMotion", testable: true, stories: ["Overview"], wcag: ["2.3.3"] }
---

### listbox-option-bld-1 — colours come from listbox tokens
Given an option in each state in light and dark
When it is rendered
Then the label is `listbox/option/foreground/default` (disabled `listbox/option/foreground/disabled`), the active and hover fill is `listbox/option/background/active`, and the check is `listbox/option/indicator/foreground`
- source: tokens
- testable: true
- stories: [Overview]
- wcag: 1.4.3

### listbox-option-bld-2 — size and shape
Given `size` md and sm
When an option is rendered
Then it is `listbox/option/height/md` (32) or `listbox/option/height/sm` (24) tall at least, `listbox/option/padding-x` inside, `listbox/option/gap` between parts and `listbox/option/radius` round; the label is `typography/label/md` or `typography/label/sm`
- source: tokens
- testable: true
- stories: [Overview]

### listbox-option-bld-3 — the check
Given a selected and an unselected option
When they are rendered
Then the selected one shows a check after the label in the 16 px indicator slot, `aria-hidden`; the unselected one shows nothing but keeps the slot so labels line up
- source: props[selected]
- testable: true
- stories: [Overview]

### listbox-option-bld-4 — a long label
Given a label longer than the popup
When it is rendered
Then it stays on one line and ends in an ellipsis; the row does not wrap
- source: content.note
- testable: true
- stories: [Long List]

### listbox-option-int-1 — activation
Given an option
When it is clicked
Then `ds-activate` fires with `{ value }` (the `value` attribute, else the label text); a disabled option fires nothing
- source: events[ds-activate]
- testable: true
- stories: [Playground]

### listbox-option-int-2 — active and disabled
Given an active option and a disabled option
When they are drawn
Then the active option shows the hover fill and a `size/border/focus` inset stroke in `color/action/primary/focus` with no layout shift; a keyboard-active disabled option keeps the fill and stroke with the disabled label; a pointer-hovered disabled option shows no fill
- source: a11y.focus
- testable: true
- stories: [Overview]
- wcag: 2.4.7, 2.4.11

### listbox-option-a11y-1 — role and state
Given an option
When the accessibility tree is read
Then it is one `option` node named by its text, with `aria-selected` always present and `aria-disabled="true"` when disabled
- source: a11y.requiredAttrs
- testable: true
- stories: [Overview]
- wcag: 4.1.2

### listbox-option-a11y-2 — contrast
Given the label on the surface and on the active fill, the stroke and the check, in light and dark
When axe runs
Then the label keeps 4.5:1, the stroke and the check 3:1; disabled labels are exempt
- source: a11y
- testable: true
- stories: [Overview]
- wcag: 1.4.3, 1.4.11

### listbox-option-a11y-3 — forced colours
Given Windows High Contrast
When an option is active
Then the active option shows a `Highlight` outline and a disabled one uses `GrayText`
- source: a11y
- testable: true
- stories: [Overview]
- wcag: 1.4.11

### listbox-option-trn-1 — no motion
Given an option
When it is hovered or made active
Then nothing is animated; reduced motion changes nothing
- source: a11y.reducedMotion
- testable: true
- stories: [Overview]
- wcag: 2.3.3
