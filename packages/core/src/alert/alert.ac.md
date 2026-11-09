---
component: alert
spec: alert.spec.json
specVersion: 0.2.0
generated: "2026-11-09"
sections: [building, interaction, transition, responsive, accessibility, content, composition]
counts: { total: 27, testable: 25, manual: 2 }
criteria:
  - { id: alert-bld-1, section: building, title: "every tone is drawn from component tokens", given: "an alert in each of the five tones, in light and dark", when: "it is rendered", then: "the background, border and icon colours equal `alert/background/<tone>`, `alert/border/<tone>` and `alert/icon/<tone>`, the title and message use `alert/title/foreground` and `alert/body/foreground`, and the close button uses `alert/close/foreground`", source: "matrix · tokens · 05 F3", testable: true, stories: ["Overview"] }
  - { id: alert-bld-2, section: building, title: "the size and spacing come from tokens", given: "any alert with a title, a message, actions and a close button", when: "it is rendered", then: "the padding is `spacing/inline/lg` inline and `spacing/inset/sm` block, the gap between the icon, the content and the close button is `spacing/inline/md`, the gap inside the content is `spacing/inline/xs`, the actions have a gap and a top padding of `spacing/inline/sm`, the corners are `radius/container`, the border is `size/border/default`, the tone icon is `size/icon/md` and the close button is `size/component/xs` (24) with a `size/icon/sm` icon", source: "tokens · 05 F3", testable: true, stories: ["Playground"] }
  - { id: alert-bld-3, section: building, title: "title and message use their text styles", given: "an alert with a title and a message", when: "it is rendered", then: "the title uses `typography/label/md` and the message uses `typography/body/sm`, and a title given as a heading or a paragraph looks the same as one given as a span (no browser margins, size or weight)", source: "typography", testable: true, stories: ["Playground"] }
  - { id: alert-bld-4, section: building, title: "defaults and structure", given: "no props given and only a message", when: "the alert is rendered", then: "`tone` is `neutral`, `dismissible` is off, `live` is `none`, the root has no role, there is no close button and neither the title nor the actions take any room", source: "props", testable: true, stories: ["Body Only"] }
  - { id: alert-bld-5, section: building, title: "the tone icon", given: "each tone", when: "it is rendered", then: "the icon is info, info, check-circle, alert-triangle and alert-circle for neutral, info, success, warning and danger; it is `aria-hidden`, 20 px, and centred in a box one line tall at the top of the content: the title line (`typography/label/md`, 17) when there is a title, the message line (`typography/body/sm`, 20) when there is not, so it is centred on the first line either way", source: "anatomy[icon] · Figma Icon instances", testable: true, stories: ["Overview"], wcag: ["1.4.1"] }
  - { id: alert-bld-6, section: building, title: "the title and the actions exist only when given", given: "an alert with a `title` element, with `actions` elements, with neither", when: "it is rendered", then: "the title row shows only when an element is slotted as `title` (and is not empty), the actions row shows only when at least one element is slotted as `actions`, and a slot filled later or emptied later updates the layout", source: "slots · stateModel.booleans", testable: true, stories: ["Body Only", "With Actions", "One Action"] }
  - { id: alert-int-1, section: interaction, title: "dismissing", given: "`dismissible` is set", when: "the close button is activated by click, Enter or Space", then: "`ds-dismiss` fires once, with an empty `detail`, bubbling and composed; then the alert removes itself from the DOM", source: "events[ds-dismiss]", testable: true, stories: ["Dismissible"], wcag: ["2.1.1"] }
  - { id: alert-int-2, section: interaction, title: "dismiss can be cancelled", given: "a listener calls `preventDefault()` on `ds-dismiss`", when: "the close button is activated", then: "the alert stays where it is, focus stays on the close button and nothing is removed; the consumer decides when to remove it", source: "events[ds-dismiss] · cancellable", testable: true, stories: ["Dismissible"] }
  - { id: alert-int-3, section: interaction, title: "tab order is reading order", given: "an alert with two actions and a close button", when: "Tab is pressed from before the alert", then: "focus visits the first action, the second action and the close button, in that order, and the alert itself is never a tab stop", source: "a11y.keyboard", testable: true, stories: ["Dismissible"], wcag: ["2.1.1", "2.4.3"] }
  - { id: alert-int-4, section: interaction, title: "focus after dismissal", given: "focus is on the close button or on an action", when: "the alert is dismissed", then: "focus moves to the next focusable element after the alert (another alert's Dismiss button, a control inside a custom element and a contenteditable count), else the previous one, else the region the alert was in (made focusable for the moment); an element that does not take the focus (inert, hidden, outside an open modal dialog) is skipped for the next, and focus is never left on `<body>`", source: "a11y.keyboard · a11y.states", testable: true, stories: ["Dismissible"], wcag: ["2.4.3"] }
  - { id: alert-int-7, section: interaction, title: "a consumer that removes the alert gets the same hand-off", given: "a listener cancels `ds-dismiss` and removes the alert (a controlled React component does) while focus is on the close button", when: "the alert leaves the page", then: "focus still goes to the same place as above and not to `<body>`; if the alert is not removed within a second, focus is not touched", source: "events[ds-dismiss] · a11y.states", testable: true, stories: ["Dismissible"], wcag: ["2.4.3"] }
  - { id: alert-int-5, section: interaction, title: "focus is left alone when it was elsewhere", given: "focus is outside the alert", when: "the alert is dismissed", then: "focus does not move", source: "a11y.keyboard", testable: true, stories: ["Dismissible"], wcag: ["2.4.3"] }
  - { id: alert-int-6, section: interaction, title: "an alert never takes focus or goes away by itself", given: "an alert is inserted into the page, and left alone", when: "it is rendered and time passes", then: "focus does not move, the alert is not focusable and it is not removed", source: "behavior[1] · a11y.focus", testable: true, stories: ["Announced"], wcag: ["2.2.1", "3.2.1"] }
  - { id: alert-rsp-1, section: responsive, title: "it fills its container and the text wraps", given: "a long title and a long message with an unbroken string, in a 320 px container", when: "it is rendered", then: "the alert is as wide as its container, the text wraps inside the content column, the icon stays on the first line and nothing makes the page scroll sideways", source: "behavior[0]", testable: true, stories: ["Long Content"], wcag: ["1.4.10"] }
  - { id: alert-rsp-2, section: responsive, title: "the actions wrap", given: "two actions in a container too narrow for both", when: "it is rendered", then: "the second action wraps to a new line with the `spacing/inline/sm` gap and stays inside the alert", source: "behavior[0]", testable: true, stories: ["Long Content"], wcag: ["1.4.10"] }
  - { id: alert-a11y-1, section: accessibility, title: "the live role", given: "`live` is `none`, `polite` or `assertive`", when: "the accessibility tree is read", then: "`none` has no role, `polite` is `status` and `assertive` is `alert`; the message is read in order with the page either way", source: "a11y.role · props[live]", testable: true, stories: ["Announced"], wcag: ["4.1.3"] }
  - { id: alert-a11y-2, section: accessibility, title: "the close button has a name", given: "`dismissible` is set", when: "the accessibility tree is read", then: "there is one button named \"Dismiss\" (or the `dismiss-label`, for the page's language), its icon is hidden from assistive technology, and nothing else in the alert is a button except the slotted actions", source: "a11y.keyboard · parts[close]", testable: true, stories: ["Dismissible"], wcag: ["4.1.2", "2.5.3"] }
  - { id: alert-a11y-3, section: accessibility, title: "the close button is large enough", given: "`dismissible` is set", when: "its box is measured", then: "the button is at least 24 × 24 px (2.5.8), and below 1280 px wide it has a transparent extender that makes its hit area 44 × 44 px", source: "a11y.targetSize", testable: true, stories: ["Dismissible"], wcag: ["2.5.8"] }
  - { id: alert-a11y-4, section: accessibility, title: "colour is never the only cue", given: "every tone", when: "the alert is read without its colour", then: "the title or the message states what happened in words; the icon and tint are only reinforcement", source: "behavior · SC 1.4.1", testable: false, manual: "Read the Overview with colour removed (the browser's grayscale emulation): each alert still says what happened in words.", stories: ["Overview"], wcag: ["1.4.1"] }
  - { id: alert-a11y-5, section: accessibility, title: "contrast holds in both modes", given: "every tone in light and dark", when: "contrast is measured", then: "the title and message are at least 4.5:1 against the alert background, the icon at least 3:1, and the close icon at least 3:1", source: "tokens · SC 1.4.3 · SC 1.4.11", testable: true, stories: ["Overview"], wcag: ["1.4.3", "1.4.11"] }
  - { id: alert-a11y-6, section: accessibility, title: "the close button shows keyboard focus", given: "the close button is focused with the keyboard", when: "it is rendered", then: "it has the double focus ring (`size/border/focus` in `color/action/primary/focus`, with a gap of the same width) and the ring is clear of the alert's edge", source: "a11y.focus.ring · 05 F13a", testable: true, stories: ["Dismissible"], wcag: ["2.4.7", "2.4.11"] }
  - { id: alert-a11y-7, section: accessibility, title: "forced colours keep a shape", given: "forced-colors mode", when: "the alert is rendered", then: "the alert keeps a visible border, the text is in system colours and the close button keeps a border", source: "a11y", testable: true, stories: ["Overview"], wcag: ["1.4.11"] }
  - { id: alert-a11y-8, section: accessibility, title: "axe finds nothing", given: "every story in light and dark", when: "axe runs with contrast", then: "there are no violations", source: "a11y", testable: true, stories: ["Overview"], wcag: ["1.4.3", "4.1.2"] }
  - { id: alert-a11y-9, section: accessibility, title: "no motion beyond a colour change", given: "any alert, with and without reduced motion", when: "it appears, is dismissed or its props change", then: "nothing slides, fades or resizes; only the close button's hover tint changes colour, and not at all under reduced motion", source: "a11y.reducedMotion", testable: true, stories: ["Playground"], wcag: ["2.3.3"] }
  - { id: alert-cnt-1, section: content, title: "what happened, why, then what to do", given: "a title, a message and actions", when: "a person reads them", then: "the title says what happened in a few words, the message says why or what it means and then what to do, the actions are verbs, and the message does not repeat the title", source: "content.note", testable: false, manual: "Read the stories: \"Payment failed\" / \"Your bank declined the card. Try another payment method.\" / \"Try again\", \"View details\".", stories: ["Playground", "With Actions"] }
  - { id: alert-cmp-2, section: composition, title: "in React the alert is controlled", given: "the React `Alert` with `dismissible` and an `onDsDismiss` handler that unmounts it from state, and one with no handler", when: "the close button is activated", then: "the wrapper always cancels `ds-dismiss` and calls the handler, the alert leaves only when React unmounts it, unmounting never throws, and a dismissible alert with no handler warns in development", source: "packages/react/src/Alert/Alert.tsx · ruling alert-qa-2", testable: true, stories: ["Dismissible"] }
  - { id: alert-cmp-1, section: composition, title: "it holds Buttons", given: "an alert with an outline and a ghost `ds-button size=\"sm\"` in its `actions` slot", when: "it is rendered", then: "the buttons are 32 px tall, keep their own focus ring and 44 px extender below 1280 px, and the alert's border and padding do not clip the ring", source: "slots[actions] · flags[composes-button]", testable: true, stories: ["With Actions"], wcag: ["2.4.11"] }
---

### alert-bld-1 — every tone is drawn from component tokens
Given an alert in each of the five tones, in light and dark
When it is rendered
Then the background, border and icon colours equal `alert/background/<tone>`, `alert/border/<tone>` and `alert/icon/<tone>`, the title and message use `alert/title/foreground` and `alert/body/foreground`, and the close button uses `alert/close/foreground`
- source: matrix · tokens · 05 F3
- testable: true
- stories: [Overview]

### alert-bld-2 — the size and spacing come from tokens
Given any alert with a title, a message, actions and a close button
When it is rendered
Then the padding is `spacing/inline/lg` inline and `spacing/inset/sm` block, the gap between the icon, the content and the close button is `spacing/inline/md`, the gap inside the content is `spacing/inline/xs`, the actions have a gap and a top padding of `spacing/inline/sm`, the corners are `radius/container`, the border is `size/border/default`, the tone icon is `size/icon/md` and the close button is `size/component/xs` (24) with a `size/icon/sm` icon
- source: tokens · 05 F3
- testable: true
- stories: [Playground]

### alert-bld-3 — title and message use their text styles
Given an alert with a title and a message
When it is rendered
Then the title uses `typography/label/md` and the message uses `typography/body/sm`, and a title given as a heading or a paragraph looks the same as one given as a span (no browser margins, size or weight)
- source: typography
- testable: true
- stories: [Playground]

### alert-bld-4 — defaults and structure
Given no props given and only a message
When the alert is rendered
Then `tone` is `neutral`, `dismissible` is off, `live` is `none`, the root has no role, there is no close button and neither the title nor the actions take any room
- source: props
- testable: true
- stories: [Body Only]

### alert-bld-5 — the tone icon
Given each tone
When it is rendered
Then the icon is info, info, check-circle, alert-triangle and alert-circle for neutral, info, success, warning and danger; it is `aria-hidden`, 20 px, and centred in a box one line tall at the top of the content: the title line (`typography/label/md`, 17) when there is a title, the message line (`typography/body/sm`, 20) when there is not, so it is centred on the first line either way
- source: anatomy[icon] · Figma Icon instances
- testable: true
- stories: [Overview]
- wcag: 1.4.1

### alert-bld-6 — the title and the actions exist only when given
Given an alert with a `title` element, with `actions` elements, with neither
When it is rendered
Then the title row shows only when an element is slotted as `title` (and is not empty), the actions row shows only when at least one element is slotted as `actions`, and a slot filled later or emptied later updates the layout
- source: slots · stateModel.booleans
- testable: true
- stories: [Body Only, With Actions, One Action]

### alert-int-1 — dismissing
Given `dismissible` is set
When the close button is activated by click, Enter or Space
Then `ds-dismiss` fires once, with an empty `detail`, bubbling and composed; then the alert removes itself from the DOM
- source: events[ds-dismiss]
- testable: true
- stories: [Dismissible]
- wcag: 2.1.1

### alert-int-2 — dismiss can be cancelled
Given a listener calls `preventDefault()` on `ds-dismiss`
When the close button is activated
Then the alert stays where it is, focus stays on the close button and nothing is removed; the consumer decides when to remove it
- source: events[ds-dismiss] · cancellable
- testable: true
- stories: [Dismissible]

### alert-int-3 — tab order is reading order
Given an alert with two actions and a close button
When Tab is pressed from before the alert
Then focus visits the first action, the second action and the close button, in that order, and the alert itself is never a tab stop
- source: a11y.keyboard
- testable: true
- stories: [Dismissible]
- wcag: 2.1.1, 2.4.3

### alert-int-4 — focus after dismissal
Given focus is on the close button or on an action
When the alert is dismissed
Then focus moves to the next focusable element after the alert (another alert's Dismiss button, a control inside a custom element and a contenteditable count), else the previous one, else the region the alert was in (made focusable for the moment); an element that does not take the focus (inert, hidden, outside an open modal dialog) is skipped for the next, and focus is never left on `<body>`
- source: a11y.keyboard · a11y.states
- testable: true
- stories: [Dismissible]
- wcag: 2.4.3

### alert-int-7 — a consumer that removes the alert gets the same hand-off
Given a listener cancels `ds-dismiss` and removes the alert (a controlled React component does) while focus is on the close button
When the alert leaves the page
Then focus still goes to the same place as above and not to `<body>`; if the alert is not removed within a second, focus is not touched
- source: events[ds-dismiss] · a11y.states
- testable: true
- stories: [Dismissible]
- wcag: 2.4.3

### alert-int-5 — focus is left alone when it was elsewhere
Given focus is outside the alert
When the alert is dismissed
Then focus does not move
- source: a11y.keyboard
- testable: true
- stories: [Dismissible]
- wcag: 2.4.3

### alert-int-6 — an alert never takes focus or goes away by itself
Given an alert is inserted into the page, and left alone
When it is rendered and time passes
Then focus does not move, the alert is not focusable and it is not removed
- source: behavior[1] · a11y.focus
- testable: true
- stories: [Announced]
- wcag: 2.2.1, 3.2.1

### alert-rsp-1 — it fills its container and the text wraps
Given a long title and a long message with an unbroken string, in a 320 px container
When it is rendered
Then the alert is as wide as its container, the text wraps inside the content column, the icon stays on the first line and nothing makes the page scroll sideways
- source: behavior[0]
- testable: true
- stories: [Long Content]
- wcag: 1.4.10

### alert-rsp-2 — the actions wrap
Given two actions in a container too narrow for both
When it is rendered
Then the second action wraps to a new line with the `spacing/inline/sm` gap and stays inside the alert
- source: behavior[0]
- testable: true
- stories: [Long Content]
- wcag: 1.4.10

### alert-a11y-1 — the live role
Given `live` is `none`, `polite` or `assertive`
When the accessibility tree is read
Then `none` has no role, `polite` is `status` and `assertive` is `alert`; the message is read in order with the page either way
- source: a11y.role · props[live]
- testable: true
- stories: [Announced]
- wcag: 4.1.3

### alert-a11y-2 — the close button has a name
Given `dismissible` is set
When the accessibility tree is read
Then there is one button named "Dismiss" (or the `dismiss-label`, for the page's language), its icon is hidden from assistive technology, and nothing else in the alert is a button except the slotted actions
- source: a11y.keyboard · parts[close]
- testable: true
- stories: [Dismissible]
- wcag: 4.1.2, 2.5.3

### alert-a11y-3 — the close button is large enough
Given `dismissible` is set
When its box is measured
Then the button is at least 24 × 24 px (2.5.8), and below 1280 px wide it has a transparent extender that makes its hit area 44 × 44 px
- source: a11y.targetSize
- testable: true
- stories: [Dismissible]
- wcag: 2.5.8

### alert-a11y-4 — colour is never the only cue
Given every tone
When the alert is read without its colour
Then the title or the message states what happened in words; the icon and tint are only reinforcement
- source: behavior · SC 1.4.1
- testable: false
- manual: Read the Overview with colour removed (the browser's grayscale emulation): each alert still says what happened in words.
- stories: [Overview]
- wcag: 1.4.1

### alert-a11y-5 — contrast holds in both modes
Given every tone in light and dark
When contrast is measured
Then the title and message are at least 4.5:1 against the alert background, the icon at least 3:1, and the close icon at least 3:1
- source: tokens · SC 1.4.3 · SC 1.4.11
- testable: true
- stories: [Overview]
- wcag: 1.4.3, 1.4.11

### alert-a11y-6 — the close button shows keyboard focus
Given the close button is focused with the keyboard
When it is rendered
Then it has the double focus ring (`size/border/focus` in `color/action/primary/focus`, with a gap of the same width) and the ring is clear of the alert's edge
- source: a11y.focus.ring · 05 F13a
- testable: true
- stories: [Dismissible]
- wcag: 2.4.7, 2.4.11

### alert-a11y-7 — forced colours keep a shape
Given forced-colors mode
When the alert is rendered
Then the alert keeps a visible border, the text is in system colours and the close button keeps a border
- source: a11y
- testable: true
- stories: [Overview]
- wcag: 1.4.11

### alert-a11y-8 — axe finds nothing
Given every story in light and dark
When axe runs with contrast
Then there are no violations
- source: a11y
- testable: true
- stories: [Overview]
- wcag: 1.4.3, 4.1.2

### alert-a11y-9 — no motion beyond a colour change
Given any alert, with and without reduced motion
When it appears, is dismissed or its props change
Then nothing slides, fades or resizes; only the close button's hover tint changes colour, and not at all under reduced motion
- source: a11y.reducedMotion
- testable: true
- stories: [Playground]
- wcag: 2.3.3

### alert-cnt-1 — what happened, why, then what to do
Given a title, a message and actions
When a person reads them
Then the title says what happened in a few words, the message says why or what it means and then what to do, the actions are verbs, and the message does not repeat the title
- source: content.note
- testable: false
- manual: Read the stories: "Payment failed" / "Your bank declined the card. Try another payment method." / "Try again", "View details".
- stories: [Playground, With Actions]

### alert-cmp-2 — in React the alert is controlled
Given the React `Alert` with `dismissible` and an `onDsDismiss` handler that unmounts it from state, and one with no handler
When the close button is activated
Then the wrapper always cancels `ds-dismiss` and calls the handler, the alert leaves only when React unmounts it, unmounting never throws, and a dismissible alert with no handler warns in development
- source: packages/react/src/Alert/Alert.tsx · ruling alert-qa-2
- testable: true
- stories: [Dismissible]

### alert-cmp-1 — it holds Buttons
Given an alert with an outline and a ghost `ds-button size="sm"` in its `actions` slot
When it is rendered
Then the buttons are 32 px tall, keep their own focus ring and 44 px extender below 1280 px, and the alert's border and padding do not clip the ring
- source: slots[actions] · flags[composes-button]
- testable: true
- stories: [With Actions]
- wcag: 2.4.11
