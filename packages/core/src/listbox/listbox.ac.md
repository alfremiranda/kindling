---
component: listbox
spec: listbox.spec.json
specVersion: 0.1.0
generated: "2026-12-22"
sections: [building, interaction, transition, responsive, accessibility, content, composition]
counts: { total: 10, testable: 6, manual: 4 }
criteria:
  - { id: listbox-bld-1, section: building, title: "surface", given: "a listbox in light and dark", when: "it is rendered", then: "the fill is `listbox/background`, the border `listbox/border` (1px), the radius `listbox/radius`, the padding `listbox/padding`, the gap between rows `listbox/gap`, the shadow `elevation/3`, and the width at least `listbox/min-width`", source: "tokens", testable: true, stories: ["Overview"], wcag: [] }
  - { id: listbox-bld-2, section: building, title: "height and scrolling", given: "a listbox with more rows than fit", when: "it is rendered", then: "it is at most `listbox/max-height` (360) tall and scrolls inside, with rounded corners clipping the rows", source: "tokens", testable: true, stories: ["Long List"] }
  - { id: listbox-bld-3, section: building, title: "groups", given: "a `ds-listbox-group` with a label", when: "the accessibility tree is read", then: "it is `role=\"group\"` named by its label (`aria-labelledby`), and the label is `listbox/group-label/foreground` at `typography/label/sm`", source: "a11y.requiredAttrs", testable: true, stories: ["Groups"], wcag: ["1.3.1", "4.1.2"] }
  - { id: listbox-a11y-1, section: accessibility, title: "role", given: "a listbox", when: "the accessibility tree is read", then: "it is one `listbox` node; it is never focusable and takes no focus ring", source: "a11y.role", testable: true, stories: ["Overview"], wcag: ["4.1.2"] }
  - { id: listbox-a11y-2, section: accessibility, title: "contrast", given: "a group label in light and dark", when: "axe runs", then: "the group label keeps 4.5:1 on the surface; the surface border is decorative (`color/border/subtle`, 1.21:1 light and 1.71:1 dark against the page) and exempt from 1.4.11", source: "a11y", testable: true, stories: ["Overview"], wcag: ["1.4.3"] }
  - { id: listbox-cmp-1, section: composition, title: "size", given: "a combobox of size sm", when: "the popup opens", then: "every option is `listbox/option/height/sm` (24) tall", source: "props[size]", testable: true, stories: ["Small"] }
  - { id: listbox-int-1, section: interaction, title: "not applicable", given: "this part is used", when: "the interaction rules are read", then: "the combobox owns every interaction; this part has none of its own", source: "behavior", testable: false, manual: "Not applicable: the combobox owns every interaction; this part has none of its own", stories: [Overview] }
  - { id: listbox-trn-1, section: transition, title: "not applicable", given: "this part is used", when: "the transition rules are read", then: "this part has no motion of its own", source: "behavior", testable: false, manual: "Not applicable: this part has no motion of its own", stories: [Overview] }
  - { id: listbox-rsp-1, section: responsive, title: "not applicable", given: "this part is used", when: "the responsive rules are read", then: "the combobox owns placement and reflow", source: "behavior", testable: false, manual: "Not applicable: the combobox owns placement and reflow", stories: [Overview] }
  - { id: listbox-cnt-1, section: content, title: "not applicable", given: "this part is used", when: "the content rules are read", then: "the combobox owns the wording rules", source: "behavior", testable: false, manual: "Not applicable: the combobox owns the wording rules", stories: [Overview] }
---

### listbox-bld-1 — surface
Given a listbox in light and dark
When it is rendered
Then the fill is `listbox/background`, the border `listbox/border` (1px), the radius `listbox/radius`, the padding `listbox/padding`, the gap between rows `listbox/gap`, the shadow `elevation/3`, and the width at least `listbox/min-width`
- source: tokens
- testable: true
- stories: [Overview]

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
Given a group label in light and dark
When axe runs
Then the group label keeps 4.5:1 on the surface; the surface border is decorative (`color/border/subtle`, 1.21:1 light and 1.71:1 dark against the page) and exempt from 1.4.11
- source: a11y
- testable: true
- stories: [Overview]
- wcag: 1.4.3

### listbox-cmp-1 — size
Given a combobox of size sm
When the popup opens
Then every option is `listbox/option/height/sm` (24) tall
- source: props[size]
- testable: true
- stories: [Small]

### listbox-int-1 — not applicable
Given this part is used
When the interaction rules are read
Then the combobox owns every interaction; this part has none of its own
- source: behavior
- testable: false
- stories: [Overview]
- manual: Not applicable: the combobox owns every interaction; this part has none of its own

### listbox-trn-1 — not applicable
Given this part is used
When the transition rules are read
Then this part has no motion of its own
- source: behavior
- testable: false
- stories: [Overview]
- manual: Not applicable: this part has no motion of its own

### listbox-rsp-1 — not applicable
Given this part is used
When the responsive rules are read
Then the combobox owns placement and reflow
- source: behavior
- testable: false
- stories: [Overview]
- manual: Not applicable: the combobox owns placement and reflow

### listbox-cnt-1 — not applicable
Given this part is used
When the content rules are read
Then the combobox owns the wording rules
- source: behavior
- testable: false
- stories: [Overview]
- manual: Not applicable: the combobox owns the wording rules
