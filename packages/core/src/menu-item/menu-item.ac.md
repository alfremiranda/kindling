---
component: menu-item
spec: menu-item.spec.json
specVersion: 0.1.0
generated: "2026-12-22"
sections: [building, interaction, transition, responsive, accessibility, content, composition]
counts: { total: 16, testable: 15, manual: 1 }
criteria:
  - { id: menu-item-bld-1, section: building, title: "colours come from menu/item tokens", given: "a row of each type in light and dark", when: "it is rendered", then: "the label is `menu/item/foreground/default` (danger rows `menu/item/foreground/danger`, disabled rows `menu/item/foreground/disabled`), the hover fill is `menu/item/background/hover`, the pressed fill `menu/item/background/active`, the shortcut `menu/item/shortcut/foreground`, and the check or dot `menu/item/indicator/foreground`", source: "tokens", testable: true, stories: ["Overview"], wcag: ["1.4.3"] }
  - { id: menu-item-bld-2, section: building, title: "size and shape", given: "`size` md and sm", when: "a row is rendered", then: "the row is `menu/item/height/md` (32) or `menu/item/height/sm` (24) tall at least, `menu/item/padding-x` inside, `menu/item/gap` between parts and `menu/item/radius` round; the label is `typography/label/md` or `typography/label/sm`", source: "tokens", testable: true, stories: ["Sizes"] }
  - { id: menu-item-bld-3, section: building, title: "type sets the role", given: "`type` action, danger, checkbox and radio", when: "the accessibility tree is read", then: "action and danger are `menuitem`, checkbox is `menuitemcheckbox` and radio is `menuitemradio`, with `aria-checked` on the last two and none on the first two", source: "props[type] · a11y.role", testable: true, stories: ["Types"], wcag: ["4.1.2"] }
  - { id: menu-item-bld-4, section: building, title: "the indicator", given: "a checkbox row and a radio row, checked and not", when: "they are rendered", then: "a checked checkbox shows a check and a checked radio a dot in the 16 px indicator slot; unchecked rows show nothing there; the slot is `aria-hidden`", source: "props[checked]", testable: true, stories: ["Types"] }
  - { id: menu-item-bld-5, section: building, title: "reserve indicator space", given: "an action or danger row with `reserve-indicator-space`", when: "it is rendered next to a checkbox row", then: "its label starts at the same x as the checkbox row's label; without the attribute it starts at the row padding", source: "props[reserve-indicator-space]", testable: true, stories: ["With Checkable Rows"] }
  - { id: menu-item-bld-6, section: building, title: "the shortcut hint", given: "`shortcut` with and without `show-shortcut`", when: "the row is rendered", then: "the hint shows at the end edge only when both are set, is `aria-hidden` and registers no key", source: "props[shortcut] · props[show-shortcut]", testable: true, stories: ["Types"] }
  - { id: menu-item-bld-7, section: building, title: "a long label", given: "a label longer than the menu", when: "the row is rendered", then: "it stays on one line and ends in an ellipsis; the row does not grow or wrap", source: "content.note", testable: true, stories: ["Long Label"] }
  - { id: menu-item-int-1, section: interaction, title: "activation", given: "a row", when: "it is clicked, or Enter or Space is pressed on it", then: "`ds-activate` fires with `{ value }` (the `value` attribute, else the label text); Enter and Space do not scroll the page", source: "events[ds-activate]", testable: true, stories: ["Playground"], wcag: ["2.1.1"] }
  - { id: menu-item-int-2, section: interaction, title: "checkbox and radio", given: "a checkbox row and two radio rows in one group", when: "they are activated", then: "the checkbox toggles `checked`; a radio becomes checked and clears the other radios of its group only; the event carries the new `checked`", source: "props[checked]", testable: true, stories: ["Types"] }
  - { id: menu-item-int-3, section: interaction, title: "disabled rows (R8)", given: "a disabled row", when: "it is focused and activated", then: "it keeps `aria-disabled=\"true\"`, stays focusable, fires no event, does not toggle, and shows no pointer hover or pressed fill; a keyboard-focused disabled row still shows the focus fill and inset stroke (WCAG 2.4.7)", source: "props[disabled]", testable: true, stories: ["States"], wcag: ["4.1.2"] }
  - { id: menu-item-int-4, section: interaction, title: "focus is the hover fill plus an inset stroke", given: "a focused row", when: "it is drawn", then: "it shows the hover fill and a `size/border/focus` inset stroke in `color/action/primary/focus`, with no outer ring and no change in its size or the label's position", source: "a11y.focus", testable: true, stories: ["States"], wcag: ["2.4.7", "2.4.11"] }
  - { id: menu-item-a11y-1, section: accessibility, title: "name and no extra nodes", given: "a row", when: "the accessibility tree is read", then: "it is one node named by its label text, with no named ancestor repeating it", source: "a11y.accessibleName", testable: true, stories: ["Overview"], wcag: ["4.1.2"] }
  - { id: menu-item-a11y-2, section: accessibility, title: "contrast on every fill", given: "each row type on the menu surface, the hover fill and the pressed fill, in light and dark", when: "axe runs", then: "label, danger and shortcut text keep 4.5:1; the focus stroke keeps 3:1 against the hover fill it touches", source: "a11y", testable: true, stories: ["Overview"], wcag: ["1.4.3", "1.4.11"] }
  - { id: menu-item-a11y-3, section: accessibility, title: "forced colours", given: "Windows High Contrast", when: "a row is focused", then: "the focus shows a `Highlight` outline and a disabled row uses `GrayText`", source: "a11y", testable: true, stories: ["Overview"], wcag: ["1.4.11"] }
  - { id: menu-item-trn-1, section: transition, title: "no motion", given: "a row", when: "it is hovered, focused or pressed", then: "nothing is animated; reduced motion changes nothing", source: "a11y.reducedMotion", testable: true, stories: ["Overview"], wcag: ["2.3.3"] }
  - { id: menu-item-cnt-1, section: content, title: "labels", given: "a row label is being written", when: "it is reviewed", then: "it is a short verb phrase in sentence case with no full stop, one line; the shortcut is a hint, never the only way to a command", source: "content.note", testable: false, manual: "Wording is a review of the product copy, not something a test can decide.", stories: ["Overview"] }
---

### menu-item-bld-1 — colours come from menu/item tokens
Given a row of each type in light and dark
When it is rendered
Then the label is `menu/item/foreground/default` (danger rows `menu/item/foreground/danger`, disabled rows `menu/item/foreground/disabled`), the hover fill is `menu/item/background/hover`, the pressed fill `menu/item/background/active`, the shortcut `menu/item/shortcut/foreground`, and the check or dot `menu/item/indicator/foreground`
- source: tokens
- testable: true
- stories: [Overview]
- wcag: 1.4.3

### menu-item-bld-2 — size and shape
Given `size` md and sm
When a row is rendered
Then the row is `menu/item/height/md` (32) or `menu/item/height/sm` (24) tall at least, `menu/item/padding-x` inside, `menu/item/gap` between parts and `menu/item/radius` round; the label is `typography/label/md` or `typography/label/sm`
- source: tokens
- testable: true
- stories: [Sizes]

### menu-item-bld-3 — type sets the role
Given `type` action, danger, checkbox and radio
When the accessibility tree is read
Then action and danger are `menuitem`, checkbox is `menuitemcheckbox` and radio is `menuitemradio`, with `aria-checked` on the last two and none on the first two
- source: props[type] · a11y.role
- testable: true
- stories: [Types]
- wcag: 4.1.2

### menu-item-bld-4 — the indicator
Given a checkbox row and a radio row, checked and not
When they are rendered
Then a checked checkbox shows a check and a checked radio a dot in the 16 px indicator slot; unchecked rows show nothing there; the slot is `aria-hidden`
- source: props[checked]
- testable: true
- stories: [Types]

### menu-item-bld-5 — reserve indicator space
Given an action or danger row with `reserve-indicator-space`
When it is rendered next to a checkbox row
Then its label starts at the same x as the checkbox row's label; without the attribute it starts at the row padding
- source: props[reserve-indicator-space]
- testable: true
- stories: [With Checkable Rows]

### menu-item-bld-6 — the shortcut hint
Given `shortcut` with and without `show-shortcut`
When the row is rendered
Then the hint shows at the end edge only when both are set, is `aria-hidden` and registers no key
- source: props[shortcut] · props[show-shortcut]
- testable: true
- stories: [Types]

### menu-item-bld-7 — a long label
Given a label longer than the menu
When the row is rendered
Then it stays on one line and ends in an ellipsis; the row does not grow or wrap
- source: content.note
- testable: true
- stories: [Long Label]

### menu-item-int-1 — activation
Given a row
When it is clicked, or Enter or Space is pressed on it
Then `ds-activate` fires with `{ value }` (the `value` attribute, else the label text); Enter and Space do not scroll the page
- source: events[ds-activate]
- testable: true
- stories: [Playground]
- wcag: 2.1.1

### menu-item-int-2 — checkbox and radio
Given a checkbox row and two radio rows in one group
When they are activated
Then the checkbox toggles `checked`; a radio becomes checked and clears the other radios of its group only; the event carries the new `checked`
- source: props[checked]
- testable: true
- stories: [Types]

### menu-item-int-3 — disabled rows (R8)
Given a disabled row
When it is focused and activated
Then it keeps `aria-disabled="true"`, stays focusable, fires no event, does not toggle, and shows no pointer hover or pressed fill; a keyboard-focused disabled row still shows the focus fill and inset stroke (WCAG 2.4.7)
- source: props[disabled]
- testable: true
- stories: [States]
- wcag: 4.1.2

### menu-item-int-4 — focus is the hover fill plus an inset stroke
Given a focused row
When it is drawn
Then it shows the hover fill and a `size/border/focus` inset stroke in `color/action/primary/focus`, with no outer ring and no change in its size or the label's position
- source: a11y.focus
- testable: true
- stories: [States]
- wcag: 2.4.7, 2.4.11

### menu-item-a11y-1 — name and no extra nodes
Given a row
When the accessibility tree is read
Then it is one node named by its label text, with no named ancestor repeating it
- source: a11y.accessibleName
- testable: true
- stories: [Overview]
- wcag: 4.1.2

### menu-item-a11y-2 — contrast on every fill
Given each row type on the menu surface, the hover fill and the pressed fill, in light and dark
When axe runs
Then label, danger and shortcut text keep 4.5:1; the focus stroke keeps 3:1 against the hover fill it touches
- source: a11y
- testable: true
- stories: [Overview]
- wcag: 1.4.3, 1.4.11

### menu-item-a11y-3 — forced colours
Given Windows High Contrast
When a row is focused
Then the focus shows a `Highlight` outline and a disabled row uses `GrayText`
- source: a11y
- testable: true
- stories: [Overview]
- wcag: 1.4.11

### menu-item-trn-1 — no motion
Given a row
When it is hovered, focused or pressed
Then nothing is animated; reduced motion changes nothing
- source: a11y.reducedMotion
- testable: true
- stories: [Overview]
- wcag: 2.3.3

### menu-item-cnt-1 — labels
Given a row label is being written
When it is reviewed
Then it is a short verb phrase in sentence case with no full stop, one line; the shortcut is a hint, never the only way to a command
- source: content.note
- testable: false
- manual: Wording is a review of the product copy, not something a test can decide.
- stories: [Overview]
