---
component: badge
spec: badge.spec.json
specVersion: 0.2.0
generated: "2026-11-06"
sections: [building, interaction, transition, responsive, accessibility, content, composition]
counts: { total: 16, testable: 13, manual: 3 }
criteria:
  - { id: badge-bld-1, section: building, title: "every tone and emphasis is drawn from component tokens", given: "a badge in each of the five tones, subtle and solid, in light and dark", when: "it is rendered", then: "the background, the label and icon colours and (subtle only) the border equal `badge/<property>/<tone>/<emphasis>`", source: "matrix · tokens · 05 F3", testable: true, stories: ["Overview"] }
  - { id: badge-bld-2, section: building, title: "the size and spacing come from tokens", given: "any badge", when: "it is rendered", then: "it is `size/component/xs` (24) tall, has inline padding `spacing/inline/sm`, a gap of `spacing/inline/xs` between the icon and the label, corners of `radius/control`, a `size/border/default` border when subtle and none when solid, and an icon of `size/icon/sm`", source: "tokens · 05 F3", testable: true, stories: ["Playground"] }
  - { id: badge-bld-3, section: building, title: "the label is typography/label/sm", given: "a badge with a label", when: "it is rendered", then: "the label uses `typography/label/sm` and stays on one line", source: "typography · behavior[1]", testable: true, stories: ["Long Label"] }
  - { id: badge-bld-4, section: building, title: "defaults and structure", given: "no props given", when: "the badge is rendered", then: "`tone` is `neutral`, `emphasis` is `subtle`, there is no icon, the root is a plain inline element with no role, no tabindex and no aria attribute", source: "props", testable: true, stories: ["Playground"] }
  - { id: badge-bld-5, section: building, title: "the icon", given: "`icon` is set, with and without a slotted icon", when: "it is rendered", then: "a leading icon shows: the default glyph for the tone (info, info, check-circle, alert-triangle, alert-circle for neutral, info, success, warning, danger) unless one `ds-icon` is slotted, which replaces it; without `icon` nothing shows; the icon is `aria-hidden`", source: "props[icon] · slots", testable: true, stories: ["With Icon", "Custom Icon"], wcag: ["1.4.1"] }
  - { id: badge-int-1, section: interaction, title: "a badge is not interactive", given: "a badge", when: "it is clicked, focused with Tab or pressed with a key", then: "it is never a tab stop, never takes focus, never handles a click or a key, and fires no event", source: "a11y.keyboard · events", testable: true, stories: ["Playground"], wcag: ["2.1.1"] }
  - { id: badge-int-2, section: interaction, title: "the label can be the attribute or the slot", given: "a badge with the `label` attribute or slotted text", when: "it is rendered", then: "the slotted text is used when both are given, and the accessible text of the badge is its label", source: "props[label] · slots", testable: true, stories: ["Playground"], wcag: ["1.1.1"] }
  - { id: badge-rsp-1, section: responsive, title: "a long label never wraps and never widens the page", given: "a long label at 320 px inside a narrow container", when: "it is rendered", then: "the badge keeps one line (`white-space: nowrap`) and grows with its label; the containing element, not the badge, decides what happens when it is wider than the room (it can scroll or clip); the badge itself never forces the page sideways at 320 px with a short label", source: "behavior[1]", testable: true, stories: ["Long Label"], wcag: ["1.4.10"] }
  - { id: badge-a11y-1, section: accessibility, title: "the badge is its text", given: "a badge with a label", when: "the accessibility tree is read", then: "the text is exposed as plain text with no role, no name from an attribute and no extra node; the icon is hidden from assistive technology", source: "a11y.role · a11y.accessibleName", testable: true, stories: ["Playground", "With Icon"], wcag: ["4.1.2", "1.3.1"] }
  - { id: badge-a11y-2, section: accessibility, title: "colour is never the only cue", given: "every tone", when: "the badge is read without its colour", then: "the label states the status in words; the icon is only reinforcement", source: "behavior[2] · SC 1.4.1", testable: false, manual: "Read the Overview with colour removed (the browser's grayscale emulation): each badge still says its status in words.", stories: ["Overview"], wcag: ["1.4.1"] }
  - { id: badge-a11y-3, section: accessibility, title: "text contrast holds", given: "every tone and emphasis in both modes", when: "contrast is measured", then: "the label is at least 4.5:1 against the badge background in light and dark", source: "tokens · SC 1.4.3", testable: true, stories: ["Overview"], wcag: ["1.4.3"] }
  - { id: badge-a11y-4, section: accessibility, title: "forced colours keep a shape", given: "forced-colors mode", when: "the badge is rendered", then: "the badge keeps a visible border and its text in system colours", source: "a11y", testable: true, stories: ["Overview"], wcag: ["1.4.11"] }
  - { id: badge-a11y-5, section: accessibility, title: "axe finds nothing", given: "every story in light and dark", when: "axe runs with contrast", then: "there are no violations", source: "a11y", testable: true, stories: ["Overview"], wcag: ["1.4.3", "4.1.2"] }
  - { id: badge-a11y-6, section: accessibility, title: "no motion", given: "any badge", when: "the badge is rendered or its props change", then: "nothing is animated or transitioned", source: "a11y.reducedMotion", testable: true, stories: ["Playground"], wcag: ["2.3.3"] }
  - { id: badge-cnt-1, section: content, title: "one to three words, naming the status", given: "a badge label", when: "a person reads it", then: "it is one to three words or a number in sentence case, names the status and not an action, and does not rely on the tone colour for its meaning", source: "content.note", testable: false, manual: "Read the labels in the stories: \"In stock\", \"Low stock\", \"12\"; each names a status.", stories: ["In Context"] }
  - { id: badge-cmp-1, section: composition, title: "in context", given: "a badge next to a heading, in a table cell and in a list item", when: "it is rendered", then: "it is centred on the text of its line and keeps its 24 px height; on a line of 28 px or more it does not make the line taller, and on a shorter line (for example body text at 16/24) it makes the line as tall as the badge", source: "behavior[0]", testable: false, manual: "Look at the In Context story: the badge sits beside the heading and in the table cells without making a heading line taller. On a line shorter than 28 px the badge sets the line height (24 px). apps/storybook/scripts/verify-badge-browser.mjs measures the heading with and without the badge.", stories: ["In Context"] }
---

### badge-bld-1 — every tone and emphasis is drawn from component tokens
Given a badge in each of the five tones, subtle and solid, in light and dark
When it is rendered
Then the background, the label and icon colours and (subtle only) the border equal `badge/<property>/<tone>/<emphasis>`
- source: matrix · tokens · 05 F3
- testable: true
- stories: [Overview]

### badge-bld-2 — the size and spacing come from tokens
Given any badge
When it is rendered
Then it is `size/component/xs` (24) tall, has inline padding `spacing/inline/sm`, a gap of `spacing/inline/xs` between the icon and the label, corners of `radius/control`, a `size/border/default` border when subtle and none when solid, and an icon of `size/icon/sm`
- source: tokens · 05 F3
- testable: true
- stories: [Playground]

### badge-bld-3 — the label is typography/label/sm
Given a badge with a label
When it is rendered
Then the label uses `typography/label/sm` and stays on one line
- source: typography · behavior[1]
- testable: true
- stories: [Long Label]

### badge-bld-4 — defaults and structure
Given no props given
When the badge is rendered
Then `tone` is `neutral`, `emphasis` is `subtle`, there is no icon, the root is a plain inline element with no role, no tabindex and no aria attribute
- source: props
- testable: true
- stories: [Playground]

### badge-bld-5 — the icon
Given `icon` is set, with and without a slotted icon
When it is rendered
Then a leading icon shows: the default glyph for the tone (info, info, check-circle, alert-triangle, alert-circle for neutral, info, success, warning, danger) unless one `ds-icon` is slotted, which replaces it; without `icon` nothing shows; the icon is `aria-hidden`
- source: props[icon] · slots
- testable: true
- stories: [With Icon, Custom Icon]
- wcag: 1.4.1

### badge-int-1 — a badge is not interactive
Given a badge
When it is clicked, focused with Tab or pressed with a key
Then it is never a tab stop, never takes focus, never handles a click or a key, and fires no event
- source: a11y.keyboard · events
- testable: true
- stories: [Playground]
- wcag: 2.1.1

### badge-int-2 — the label can be the attribute or the slot
Given a badge with the `label` attribute or slotted text
When it is rendered
Then the slotted text is used when both are given, and the accessible text of the badge is its label
- source: props[label] · slots
- testable: true
- stories: [Playground]
- wcag: 1.1.1

### badge-rsp-1 — a long label never wraps and never widens the page
Given a long label at 320 px inside a narrow container
When it is rendered
Then the badge keeps one line (`white-space: nowrap`) and grows with its label; the containing element, not the badge, decides what happens when it is wider than the room (it can scroll or clip); the badge itself never forces the page sideways at 320 px with a short label
- source: behavior[1]
- testable: true
- stories: [Long Label]
- wcag: 1.4.10

### badge-a11y-1 — the badge is its text
Given a badge with a label
When the accessibility tree is read
Then the text is exposed as plain text with no role, no name from an attribute and no extra node; the icon is hidden from assistive technology
- source: a11y.role · a11y.accessibleName
- testable: true
- stories: [Playground, With Icon]
- wcag: 4.1.2, 1.3.1

### badge-a11y-2 — colour is never the only cue
Given every tone
When the badge is read without its colour
Then the label states the status in words; the icon is only reinforcement
- source: behavior[2] · SC 1.4.1
- testable: false
- manual: Read the Overview with colour removed (the browser's grayscale emulation): each badge still says its status in words.
- stories: [Overview]
- wcag: 1.4.1

### badge-a11y-3 — text contrast holds
Given every tone and emphasis in both modes
When contrast is measured
Then the label is at least 4.5:1 against the badge background in light and dark
- source: tokens · SC 1.4.3
- testable: true
- stories: [Overview]
- wcag: 1.4.3

### badge-a11y-4 — forced colours keep a shape
Given forced-colors mode
When the badge is rendered
Then the badge keeps a visible border and its text in system colours
- source: a11y
- testable: true
- stories: [Overview]
- wcag: 1.4.11

### badge-a11y-5 — axe finds nothing
Given every story in light and dark
When axe runs with contrast
Then there are no violations
- source: a11y
- testable: true
- stories: [Overview]
- wcag: 1.4.3, 4.1.2

### badge-a11y-6 — no motion
Given any badge
When the badge is rendered or its props change
Then nothing is animated or transitioned
- source: a11y.reducedMotion
- testable: true
- stories: [Playground]
- wcag: 2.3.3

### badge-cnt-1 — one to three words, naming the status
Given a badge label
When a person reads it
Then it is one to three words or a number in sentence case, names the status and not an action, and does not rely on the tone colour for its meaning
- source: content.note
- testable: false
- manual: Read the labels in the stories: "In stock", "Low stock", "12"; each names a status.
- stories: [In Context]

### badge-cmp-1 — in context
Given a badge next to a heading, in a table cell and in a list item
When it is rendered
Then it is centred on the text of its line and keeps its 24 px height; on a line of 28 px or more it does not make the line taller, and on a shorter line (for example body text at 16/24) it makes the line as tall as the badge
- source: behavior[0]
- testable: false
- manual: Look at the In Context story: the badge sits beside the heading and in the table cells without making a heading line taller. On a line shorter than 28 px the badge sets the line height (24 px). apps/storybook/scripts/verify-badge-browser.mjs measures the heading with and without the badge.
- stories: [In Context]
