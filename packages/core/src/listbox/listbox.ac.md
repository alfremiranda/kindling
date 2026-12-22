---
component: listbox
spec: listbox.spec.json
specVersion: 0.1.0
generated: "2026-12-22"
sections: [building, accessibility, composition]
counts: { total: 6, testable: 6, manual: 0 }
criteria:
  - { id: listbox-bld-1, section: building, title: "surface", given: "a listbox in light and dark", when: "it is rendered", then: "the fill is `listbox/background`, the border `listbox/border` (1px), the radius `listbox/radius`, the padding `listbox/padding`, the gap between rows `listbox/gap`, the shadow `elevation/3`, and the width at least `listbox/min-width`", source: "tokens", testable: true, stories: ["Overview"], wcag: ["1.4.11"] }
  - { id: listbox-bld-2, section: building, title: "height and scrolling", given: "a listbox with more rows than fit", when: "it is rendered", then: "it is at most `listbox/max-height` (360) tall and scrolls inside, with rounded corners clipping the rows", source: "tokens", testable: true, stories: ["Long List"] }
  - { id: listbox-bld-3, section: building, title: "groups", given: "a `ds-listbox-group` with a label", when: "the accessibility tree is read", then: "it is `role=\"group\"` named by its label (`aria-labelledby`), and the label is `listbox/group-label/foreground` at `typography/label/sm`", source: "a11y.requiredAttrs", testable: true, stories: ["Groups"], wcag: ["1.3.1", "4.1.2"] }
  - { id: listbox-a11y-1, section: accessibility, title: "role", given: "a listbox", when: "the accessibility tree is read", then: "it is one `listbox` node; it is never focusable and takes no focus ring", source: "a11y.role", testable: true, stories: ["Overview"], wcag: ["4.1.2"] }
  - { id: listbox-a11y-2, section: accessibility, title: "contrast", given: "a group label and the border in light and dark", when: "axe runs", then: "the group label keeps 4.5:1 on the surface and the border 3:1 against the page", source: "a11y", testable: true, stories: ["Overview"], wcag: ["1.4.3", "1.4.11"] }
  - { id: listbox-cmp-1, section: composition, title: "size", given: "a combobox of size sm", when: "the popup opens", then: "every option is `listbox/option/height/sm` (24) tall", source: "props[size]", testable: true, stories: ["Small"] }
---

### listbox-bld-1 — surface
Given a listbox in light and dark
When it is rendered
Then the fill is `listbox/background`, the border `listbox/border` (1px), the radius `listbox/radius`, the padding `listbox/padding`, the gap between rows `listbox/gap`, the shadow `elevation/3`, and the width at least `listbox/min-width`
- source: tokens
- testable: true
- stories: [Overview]
- wcag: 1.4.11

### listbox-bld-2 — height and scrolling
Given a listbox with more rows than fit
When it is rendered
Then it is at most `listbox/max-height` (360) tall and scrolls inside, with rounded corners clipping the rows
- source: tokens
- testable: true
- stories: [Long List]

### listbox-bld-3 — groups
Given a `ds-listbox-group` with a label
When the accessibility tree is read
Then it is `role="group"` named by its label (`aria-labelledby`), and the label is `listbox/group-label/foreground` at `typography/label/sm`
- source: a11y.requiredAttrs
- testable: true
- stories: [Groups]
- wcag: 1.3.1, 4.1.2

### listbox-a11y-1 — role
Given a listbox
When the accessibility tree is read
Then it is one `listbox` node; it is never focusable and takes no focus ring
- source: a11y.role
- testable: true
- stories: [Overview]
- wcag: 4.1.2

### listbox-a11y-2 — contrast
Given a group label and the border in light and dark
When axe runs
Then the group label keeps 4.5:1 on the surface and the border 3:1 against the page
- source: a11y
- testable: true
- stories: [Overview]
- wcag: 1.4.3, 1.4.11

### listbox-cmp-1 — size
Given a combobox of size sm
When the popup opens
Then every option is `listbox/option/height/sm` (24) tall
- source: props[size]
- testable: true
- stories: [Small]
