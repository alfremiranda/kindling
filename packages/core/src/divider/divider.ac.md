---
component: divider
spec: divider.spec.json
specVersion: 0.1.0
generated: "2026-12-21"
sections: [building, interaction, transition, responsive, accessibility, content, composition]
counts: { total: 13, testable: 10, manual: 3 }
criteria:
  - {"id": "divider-bld-1", "section": "building", "title": "every orientation is drawn from divider/color", "given": "a horizontal and a vertical divider, in light and dark", "when": "each is rendered", "then": "the rule's background equals `divider/color` (an alias of `color/overlay/divider`) in both modes", "source": "matrix · tokens", "testable": true, "stories": ["Overview"]}
  - {"id": "divider-bld-2", "section": "building", "title": "the thickness is one token", "given": "a horizontal and a vertical divider", "when": "each is rendered", "then": "the horizontal rule is `divider/thickness` (`size/border/default`, 1) tall and the vertical rule is that wide, and nothing else about its size is fixed", "source": "tokens", "testable": true, "stories": ["Overview"]}
  - {"id": "divider-bld-3", "section": "building", "title": "defaults and structure", "given": "no props given", "when": "the divider is rendered", "then": "`orientation` is `horizontal`, the shadow root holds one native `<hr part=\"root\">` with no `aria-orientation`, no `tabindex` and no name, and any other `orientation` value draws as horizontal", "source": "props · a11y", "testable": true, "stories": ["Playground"]}
  - {"id": "divider-bld-4", "section": "building", "title": "a vertical divider fills the height of its row", "given": "`orientation=\"vertical\"` inside a flex row of a given height", "when": "it is rendered", "then": "the rule is `divider/thickness` wide, stretches the full height of the row, and the `<hr>` carries `aria-orientation=\"vertical\"`", "source": "props · a11y.requiredAttrs", "testable": true, "stories": ["Vertical", "In Context"]}
  - {"id": "divider-int-1", "section": "interaction", "title": "a divider is not interactive", "given": "a divider", "when": "it is clicked, focused with Tab or pressed with a key", "then": "it is never a tab stop, never takes focus, never handles a click or a key, and fires no event", "source": "a11y.keyboard · events", "testable": true, "stories": ["Playground"]}
  - {"id": "divider-trn-1", "section": "transition", "title": "no motion", "given": "a divider", "when": "it is rendered or its orientation changes", "then": "nothing is animated or transitioned, with or without reduced motion", "source": "a11y.reducedMotion", "testable": true, "stories": ["Playground"], "wcag": ["2.3.3"]}
  - {"id": "divider-rsp-1", "section": "responsive", "title": "length comes from the container", "given": "a horizontal divider in a container 320 px wide, and a vertical divider in rows of different heights", "when": "they are rendered at desktop, tablet and mobile widths", "then": "the horizontal rule fills the container width and never overflows it, and the vertical rule matches each row's height", "source": "behavior[1]", "testable": true, "stories": ["In Context"]}
  - {"id": "divider-a11y-1", "section": "accessibility", "title": "the divider is a separator and nothing else", "given": "a divider", "when": "the accessibility tree is read", "then": "it is exposed as one `separator` with no name and no children, and a vertical one is exposed with orientation vertical", "source": "a11y.role", "testable": true, "stories": ["Overview"], "wcag": ["4.1.2"]}
  - {"id": "divider-a11y-2", "section": "accessibility", "title": "it is never the only cue for a group", "given": "a divider between two groups", "when": "a person reads the page without seeing the line", "then": "each group still has a heading or a label of its own, so the divider is decoration only; a divider that bounds an interactive region uses `color/border/default` instead", "source": "behavior[2] · SC 1.4.11", "testable": false, "stories": ["In Context"], "wcag": ["1.4.11"], "manual": "Remove the divider and read the page: every group must still be told apart by a heading or a label. The divider is about 1.3:1 light and 1.7:1 dark, so it is exempt from 1.4.11 only on that condition."}
  - {"id": "divider-a11y-3", "section": "accessibility", "title": "forced colours keep the line", "given": "forced-colors mode", "when": "a divider is rendered", "then": "the rule is drawn in a system colour and stays visible", "source": "a11y", "testable": true, "stories": ["Overview"], "wcag": ["1.4.11"]}
  - {"id": "divider-a11y-4", "section": "accessibility", "title": "axe finds nothing", "given": "every story in light and dark", "when": "axe runs with contrast", "then": "there are no violations", "source": "a11y", "testable": true, "stories": ["Overview"], "wcag": ["4.1.2"]}
  - {"id": "divider-cnt-1", "section": "content", "title": "no text", "given": "a divider", "when": "its content is checked", "then": "it has no text and no slot, and never carries a label", "source": "content.note", "testable": false, "stories": ["Playground"], "manual": "Confirm the divider has no label or slot in the docs and stories."}
  - {"id": "divider-cmp-1", "section": "composition", "title": "in context", "given": "a divider between menu-like groups and between toolbar buttons", "when": "it is rendered", "then": "the horizontal rule separates the groups across the full width and the vertical rule separates the buttons at the full height of the toolbar, with the same colour and thickness", "source": "behavior · composition", "testable": false, "stories": ["In Context"], "manual": "Look at the In Context story in light and dark: the rule reads as a quiet separator, not as a border."}
---

### divider-bld-1 — every orientation is drawn from divider/color
Given a horizontal and a vertical divider, in light and dark
When each is rendered
Then the rule's background equals `divider/color` (an alias of `color/overlay/divider`) in both modes
- source: matrix · tokens
- testable: true
- stories: [Overview]

### divider-bld-2 — the thickness is one token
Given a horizontal and a vertical divider
When each is rendered
Then the horizontal rule is `divider/thickness` (`size/border/default`, 1) tall and the vertical rule is that wide, and nothing else about its size is fixed
- source: tokens
- testable: true
- stories: [Overview]

### divider-bld-3 — defaults and structure
Given no props given
When the divider is rendered
Then `orientation` is `horizontal`, the shadow root holds one native `<hr part="root">` with no `aria-orientation`, no `tabindex` and no name, and any other `orientation` value draws as horizontal
- source: props · a11y
- testable: true
- stories: [Playground]

### divider-bld-4 — a vertical divider fills the height of its row
Given `orientation="vertical"` inside a flex row of a given height
When it is rendered
Then the rule is `divider/thickness` wide, stretches the full height of the row, and the `<hr>` carries `aria-orientation="vertical"`
- source: props · a11y.requiredAttrs
- testable: true
- stories: [Vertical, In Context]

### divider-int-1 — a divider is not interactive
Given a divider
When it is clicked, focused with Tab or pressed with a key
Then it is never a tab stop, never takes focus, never handles a click or a key, and fires no event
- source: a11y.keyboard · events
- testable: true
- stories: [Playground]

### divider-trn-1 — no motion
Given a divider
When it is rendered or its orientation changes
Then nothing is animated or transitioned, with or without reduced motion
- source: a11y.reducedMotion
- testable: true
- stories: [Playground]
- wcag: [2.3.3]

### divider-rsp-1 — length comes from the container
Given a horizontal divider in a container 320 px wide, and a vertical divider in rows of different heights
When they are rendered at desktop, tablet and mobile widths
Then the horizontal rule fills the container width and never overflows it, and the vertical rule matches each row's height
- source: behavior[1]
- testable: true
- stories: [In Context]

### divider-a11y-1 — the divider is a separator and nothing else
Given a divider
When the accessibility tree is read
Then it is exposed as one `separator` with no name and no children, and a vertical one is exposed with orientation vertical
- source: a11y.role
- testable: true
- stories: [Overview]
- wcag: [4.1.2]

### divider-a11y-2 — it is never the only cue for a group
Given a divider between two groups
When a person reads the page without seeing the line
Then each group still has a heading or a label of its own, so the divider is decoration only; a divider that bounds an interactive region uses `color/border/default` instead
- source: behavior[2] · SC 1.4.11
- testable: false
- stories: [In Context]
- wcag: [1.4.11]
- manual: Remove the divider and read the page: every group must still be told apart by a heading or a label. The divider is about 1.3:1 light and 1.7:1 dark, so it is exempt from 1.4.11 only on that condition.

### divider-a11y-3 — forced colours keep the line
Given forced-colors mode
When a divider is rendered
Then the rule is drawn in a system colour and stays visible
- source: a11y
- testable: true
- stories: [Overview]
- wcag: [1.4.11]

### divider-a11y-4 — axe finds nothing
Given every story in light and dark
When axe runs with contrast
Then there are no violations
- source: a11y
- testable: true
- stories: [Overview]
- wcag: [4.1.2]

### divider-cnt-1 — no text
Given a divider
When its content is checked
Then it has no text and no slot, and never carries a label
- source: content.note
- testable: false
- stories: [Playground]
- manual: Confirm the divider has no label or slot in the docs and stories.

### divider-cmp-1 — in context
Given a divider between menu-like groups and between toolbar buttons
When it is rendered
Then the horizontal rule separates the groups across the full width and the vertical rule separates the buttons at the full height of the toolbar, with the same colour and thickness
- source: behavior · composition
- testable: false
- stories: [In Context]
- manual: Look at the In Context story in light and dark: the rule reads as a quiet separator, not as a border.
