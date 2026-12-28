---
component: combobox
spec: combobox.spec.json
specVersion: 0.1.0
generated: "2026-12-22"
sections: [building, interaction, transition, responsive, accessibility, content, composition]
counts: { total: 26, testable: 25, manual: 1 }
criteria:
  - { id: combobox-bld-1, section: building, title: "trigger colours come from select tokens", given: "a combobox default, filled, hover, open, error and disabled in light and dark", when: "it is rendered", then: "the fill is `select/background/default` (disabled `select/background/disabled`), the border `select/border/default`, `select/border/filled` with a value, `select/border/hover`, `select/border/focus` when open, `select/border/error` or `select/border/disabled`; the text is `select/foreground/value`, `select/foreground/placeholder` or `select/foreground/disabled`; the chevron `select/icon/default` or `select/icon/disabled`", source: "tokens", testable: true, stories: ["Overview"], wcag: ["1.4.3", "1.4.11"] }
  - { id: combobox-bld-2, section: building, title: "size and shape", given: "`size` md and sm", when: "the trigger is rendered", then: "it is `size/component/md` (40) or `size/component/sm` (32) tall at least, `radius/control` round, padded `spacing/inline/lg` (16) or `spacing/inline/md` (12), with the text `typography/body/md` or `typography/body/sm`", source: "tokens", testable: true, stories: ["Playground", "Small"] }
  - { id: combobox-bld-3, section: building, title: "the popup surface", given: "an open combobox", when: "the popup is drawn", then: "it is a `ds-listbox` in the top layer, `spacing/inline/sm` (8) below the trigger, at least as wide as the trigger and `listbox/min-width`, and at most `listbox/max-height` tall (it scrolls past that)", source: "tokens", testable: true, stories: ["Open", "Long List"] }
  - { id: combobox-bld-4, section: building, title: "the value and the placeholder", given: "a combobox with and without a `value`", when: "it is rendered", then: "it shows the selected option's label, or the `placeholder` when no option matches", source: "props[value]", testable: true, stories: ["Playground", "Preselected"] }
  - { id: combobox-bld-5, section: building, title: "the selected option", given: "a combobox with a selected option, opened", when: "the popup is drawn", then: "the selected option is `aria-selected=\"true\"` with a trailing check, and the others are `aria-selected=\"false\"`", source: "props[value]", testable: true, stories: ["Open", "Preselected"] }
  - { id: combobox-int-1, section: interaction, title: "opening", given: "a closed combobox", when: "Enter, Space or Arrow Down is pressed, or it is clicked", then: "with a selected option, Enter, Space, Arrow Down, Arrow Up and a click open with it active; with none, they open with no active option and no `aria-activedescendant`; Home and End open on the first or last; a printable key opens and jumps by type-ahead, and with no match leaves the selected option, or none, active", source: "a11y.keyboard", testable: true, stories: ["Playground"], wcag: ["2.1.1"] }
  - { id: combobox-int-2, section: interaction, title: "moving", given: "an open combobox", when: "Arrow Down, Arrow Up, Home, End, Page Down or Page Up is pressed", then: "the active option moves, clamping at the ends; with no active option, Arrow Down, Page Down and Home go to the first option, and Arrow Up, Page Up and End to the last; Page keys move by 10; disabled options are reachable", source: "a11y.keyboard", testable: true, stories: ["Playground", "Long List"], wcag: ["2.1.1"] }
  - { id: combobox-int-3, section: interaction, title: "choosing", given: "an open combobox with an active option", when: "Enter or Space is pressed, or the option is clicked", then: "that option is selected, `ds-change` fires with `{ value }` when it differs from the current value, the popup closes with reason `select` and focus stays on the combobox; with no active option, Enter and Space select nothing, fire nothing and leave the popup open", source: "events[ds-change]", testable: true, stories: ["Playground"] }
  - { id: combobox-int-4, section: interaction, title: "disabled options", given: "a disabled option", when: "it is reached by arrow keys and Enter, or clicked", then: "it can be made active but cannot be selected; `ds-change` does not fire and the popup stays open; type-ahead skips it", source: "a11y.keyboard", testable: true, stories: ["Disabled Option"], wcag: ["4.1.2"] }
  - { id: combobox-int-5, section: interaction, title: "closing", given: "an open combobox", when: "Escape is pressed, Tab is pressed, the trigger is clicked, a click lands outside, or the focus leaves", then: "it closes with reason `escape`, `tab`, `trigger`, `outside` or `outside`; Escape and an outside click change nothing; Tab commits the active option, or changes nothing when none is active; `ds-close` carries `{ reason }`", source: "events[ds-close]", testable: true, stories: ["Playground"] }
  - { id: combobox-int-6, section: interaction, title: "a disabled combobox (R8)", given: "`disabled`", when: "it is focused, clicked and keys are pressed", then: "it keeps `aria-disabled=\"true\"`, stays focusable, does not open and fires no event", source: "props[disabled]", testable: true, stories: ["Disabled"], wcag: ["4.1.2"] }
  - { id: combobox-int-7, section: interaction, title: "the active option follows the pointer", given: "an open combobox", when: "the pointer moves over an option", then: "that option becomes active and a press in the popup keeps focus on the combobox", source: "a11y.focus", testable: true, stories: ["Open"] }
  - { id: combobox-int-8, section: interaction, title: "from code", given: "the `open` attribute", when: "it is set or removed", then: "the popup shows or hides, `aria-expanded` follows, and focus does not move", source: "props[open]", testable: true, stories: ["Open"] }
  - { id: combobox-a11y-1, section: accessibility, title: "roles and names", given: "a combobox", when: "the accessibility tree is read", then: "the trigger is one `combobox` node with `aria-haspopup=\"listbox\"`, `aria-expanded` and `aria-controls`, named by `aria-label` (from `ds-field` or the `label` prop); the popup is a `listbox`; options are `option` nodes with their text as name", source: "a11y.role", testable: true, stories: ["Overview"], wcag: ["4.1.2"] }
  - { id: combobox-a11y-2, section: accessibility, title: "focus stays on the combobox", given: "an open combobox", when: "keys move the active option", then: "DOM focus stays on the trigger the whole time and `aria-activedescendant` points at the active option, and is unset while none is active; the popup never takes focus", source: "a11y.focus", testable: true, stories: ["Open"], wcag: ["2.4.3", "4.1.2"] }
  - { id: combobox-a11y-3, section: accessibility, title: "contrast", given: "each state in light and dark", when: "axe runs", then: "text keeps 4.5:1 and the trigger border, chevron, focus ring and check keep 3:1 against the surface they touch; the popup border is decorative and disabled is exempt", source: "a11y", testable: true, stories: ["Overview"], wcag: ["1.4.3", "1.4.11"] }
  - { id: combobox-a11y-4, section: accessibility, title: "the focus indicator", given: "keyboard focus on the trigger, and an active option", when: "they are drawn", then: "the trigger shows the double ring (`size/border/focus` in `color/action/primary/focus`, with a gap), the active option the hover fill plus an inset stroke; neither changes any size", source: "a11y.focus", testable: true, stories: ["Playground"], wcag: ["2.4.7", "2.4.11"] }
  - { id: combobox-a11y-5, section: accessibility, title: "forced colours", given: "Windows High Contrast", when: "the combobox is focused and open", then: "the focus shows a `Highlight` outline, the popup uses `Canvas` and `CanvasText`, and disabled uses `GrayText`", source: "a11y", testable: true, stories: ["Open"], wcag: ["1.4.11"] }
  - { id: combobox-a11y-6, section: accessibility, title: "reflow and zoom", given: "a 320 px viewport or 200% zoom", when: "the combobox is open", then: "it still opens inside the viewport, scrolls within `listbox/max-height` and loses no text", source: "a11y", testable: true, stories: ["Playground"], wcag: ["1.4.10"] }
  - { id: combobox-a11y-7, section: accessibility, title: "Safari says the active option", given: "VoiceOver in Safari, which exposes the active option but does not speak it, and the same page in Chrome", when: "the combobox opens, a key or type-ahead moves the active option, the pointer passes over options, or the popup closes", then: "on WebKit only, an option active on open (selected, or reached by Home, End or type-ahead) is written to a visually hidden polite region (nothing when none is active), and each keyboard move to an assertive one: the label alone, a new node each time, nothing on hover, both emptied on close; in other browsers both stay empty; the trigger's name, value and `ariaActiveDescendantElement` are the same everywhere", source: "a11y.focus · ruling 2026-12-24", testable: true, stories: ["Playground"], wcag: ["4.1.2", "4.1.3"] }
  - { id: combobox-trn-1, section: transition, title: "motion", given: "a combobox that opens and closes", when: "it is shown", then: "the popup fades in over 120 ms and the chevron turns; under reduced motion both are instant", source: "a11y.reducedMotion", testable: true, stories: ["Open"], wcag: ["2.3.3"] }
  - { id: combobox-rsp-1, section: responsive, title: "placement", given: "a combobox near the bottom or an edge of the viewport", when: "it opens", then: "the popup flips above or to the other edge instead of leaving the viewport; in RTL it aligns to the start edge", source: "behavior", testable: true, stories: ["Near The Edge", "Right To Left"] }
  - { id: combobox-cmp-1, section: composition, title: "in a field", given: "a combobox inside `ds-field`", when: "the field sets its name and error state", then: "the label names the combobox, the helper and error text describe it, and `invalid` draws the error border", source: "props[invalid]", testable: true, stories: ["In A Field"] }
  - { id: combobox-cnt-1, section: content, title: "labels", given: "option labels and the placeholder are being written", when: "they are reviewed", then: "labels are short, one line and in sentence case; the placeholder says what to choose; nothing here is a command", source: "content.note", testable: false, manual: "Wording is a review of the product copy, not something a test can decide.", stories: ["Overview"] }
  - { id: combobox-bld-6, section: building, title: "the preview area", given: "`preview` on, with and without a selection, in md and sm", when: "the trigger is rendered", then: "a 36 by 12 area (`combobox/preview/width`, `combobox/preview/height`) sits at inline-start with the control's own gap before the value, is reserved even with no selection so the text does not move, never changes the height, and is `aria-hidden`; off draws nothing", source: "props[preview]", testable: true, stories: ["Preview"], wcag: ["1.1.1"] }
  - { id: combobox-cmp-2, section: composition, title: "preview content", given: "an option with `slot=\"preview\"` content and `preview` on the combobox", when: "that option is selected", then: "its preview is copied into the trigger without ids or the slot attribute, stays out of the accessible name and of type-ahead, and keeps full colour when the combobox or the option is disabled or invalid", source: "props[preview]", testable: true, stories: ["Preview"], wcag: ["1.1.1", "1.4.1"] }
---

### combobox-bld-1 — trigger colours come from select tokens
Given a combobox default, filled, hover, open, error and disabled in light and dark
When it is rendered
Then the fill is `select/background/default` (disabled `select/background/disabled`), the border `select/border/default`, `select/border/filled` with a value, `select/border/hover`, `select/border/focus` when open, `select/border/error` or `select/border/disabled`; the text is `select/foreground/value`, `select/foreground/placeholder` or `select/foreground/disabled`; the chevron `select/icon/default` or `select/icon/disabled`
- source: tokens
- testable: true
- stories: [Overview]
- wcag: 1.4.3, 1.4.11

### combobox-bld-2 — size and shape
Given `size` md and sm
When the trigger is rendered
Then it is `size/component/md` (40) or `size/component/sm` (32) tall at least, `radius/control` round, padded `spacing/inline/lg` (16) or `spacing/inline/md` (12), with the text `typography/body/md` or `typography/body/sm`
- source: tokens
- testable: true
- stories: [Playground, Small]

### combobox-bld-3 — the popup surface
Given an open combobox
When the popup is drawn
Then it is a `ds-listbox` in the top layer, `spacing/inline/sm` (8) below the trigger, at least as wide as the trigger and `listbox/min-width`, and at most `listbox/max-height` tall (it scrolls past that)
- source: tokens
- testable: true
- stories: [Open, Long List]

### combobox-bld-4 — the value and the placeholder
Given a combobox with and without a `value`
When it is rendered
Then it shows the selected option's label, or the `placeholder` when no option matches
- source: props[value]
- testable: true
- stories: [Playground, Preselected]

### combobox-bld-5 — the selected option
Given a combobox with a selected option, opened
When the popup is drawn
Then the selected option is `aria-selected="true"` with a trailing check, and the others are `aria-selected="false"`
- source: props[value]
- testable: true
- stories: [Open, Preselected]

### combobox-int-1 — opening
Given a closed combobox
When Enter, Space or Arrow Down is pressed, or it is clicked
Then with a selected option, Enter, Space, Arrow Down, Arrow Up and a click open with it active; with none, they open with no active option and no `aria-activedescendant`; Home and End open on the first or last; a printable key opens and jumps by type-ahead, and with no match leaves the selected option, or none, active
- source: a11y.keyboard
- testable: true
- stories: [Playground]
- wcag: 2.1.1

### combobox-int-2 — moving
Given an open combobox
When Arrow Down, Arrow Up, Home, End, Page Down or Page Up is pressed
Then the active option moves, clamping at the ends; with no active option, Arrow Down, Page Down and Home go to the first option, and Arrow Up, Page Up and End to the last; Page keys move by 10; disabled options are reachable
- source: a11y.keyboard
- testable: true
- stories: [Playground, Long List]
- wcag: 2.1.1

### combobox-int-3 — choosing
Given an open combobox with an active option
When Enter or Space is pressed, or the option is clicked
Then that option is selected, `ds-change` fires with `{ value }` when it differs from the current value, the popup closes with reason `select` and focus stays on the combobox; with no active option, Enter and Space select nothing, fire nothing and leave the popup open
- source: events[ds-change]
- testable: true
- stories: [Playground]

### combobox-int-4 — disabled options
Given a disabled option
When it is reached by arrow keys and Enter, or clicked
Then it can be made active but cannot be selected; `ds-change` does not fire and the popup stays open; type-ahead skips it
- source: a11y.keyboard
- testable: true
- stories: [Disabled Option]
- wcag: 4.1.2

### combobox-int-5 — closing
Given an open combobox
When Escape is pressed, Tab is pressed, the trigger is clicked, a click lands outside, or the focus leaves
Then it closes with reason `escape`, `tab`, `trigger`, `outside` or `outside`; Escape and an outside click change nothing; Tab commits the active option, or changes nothing when none is active; `ds-close` carries `{ reason }`
- source: events[ds-close]
- testable: true
- stories: [Playground]

### combobox-int-6 — a disabled combobox (R8)
Given `disabled`
When it is focused, clicked and keys are pressed
Then it keeps `aria-disabled="true"`, stays focusable, does not open and fires no event
- source: props[disabled]
- testable: true
- stories: [Disabled]
- wcag: 4.1.2

### combobox-int-7 — the active option follows the pointer
Given an open combobox
When the pointer moves over an option
Then that option becomes active and a press in the popup keeps focus on the combobox
- source: a11y.focus
- testable: true
- stories: [Open]

### combobox-int-8 — from code
Given the `open` attribute
When it is set or removed
Then the popup shows or hides, `aria-expanded` follows, and focus does not move
- source: props[open]
- testable: true
- stories: [Open]

### combobox-a11y-1 — roles and names
Given a combobox
When the accessibility tree is read
Then the trigger is one `combobox` node with `aria-haspopup="listbox"`, `aria-expanded` and `aria-controls`, named by `aria-label` (from `ds-field` or the `label` prop); the popup is a `listbox`; options are `option` nodes with their text as name
- source: a11y.role
- testable: true
- stories: [Overview]
- wcag: 4.1.2

### combobox-a11y-2 — focus stays on the combobox
Given an open combobox
When keys move the active option
Then DOM focus stays on the trigger the whole time and `aria-activedescendant` points at the active option, and is unset while none is active; the popup never takes focus
- source: a11y.focus
- testable: true
- stories: [Open]
- wcag: 2.4.3, 4.1.2

### combobox-a11y-3 — contrast
Given each state in light and dark
When axe runs
Then text keeps 4.5:1 and the trigger border, chevron, focus ring and check keep 3:1 against the surface they touch; the popup border is decorative and disabled is exempt
- source: a11y
- testable: true
- stories: [Overview]
- wcag: 1.4.3, 1.4.11

### combobox-a11y-4 — the focus indicator
Given keyboard focus on the trigger, and an active option
When they are drawn
Then the trigger shows the double ring (`size/border/focus` in `color/action/primary/focus`, with a gap), the active option the hover fill plus an inset stroke; neither changes any size
- source: a11y.focus
- testable: true
- stories: [Playground]
- wcag: 2.4.7, 2.4.11

### combobox-a11y-5 — forced colours
Given Windows High Contrast
When the combobox is focused and open
Then the focus shows a `Highlight` outline, the popup uses `Canvas` and `CanvasText`, and disabled uses `GrayText`
- source: a11y
- testable: true
- stories: [Open]
- wcag: 1.4.11

### combobox-a11y-6 — reflow and zoom
Given a 320 px viewport or 200% zoom
When the combobox is open
Then it still opens inside the viewport, scrolls within `listbox/max-height` and loses no text
- source: a11y
- testable: true
- stories: [Playground]
- wcag: 1.4.10

### combobox-a11y-7 — Safari says the active option
Given VoiceOver in Safari, which exposes the active option but does not speak it, and the same page in Chrome
When the combobox opens, a key or type-ahead moves the active option, the pointer passes over options, or the popup closes
Then on WebKit only, an option active on open (selected, or reached by Home, End or type-ahead) is written to a visually hidden polite region (nothing when none is active), and each keyboard move to an assertive one: the label alone, a new node each time, nothing on hover, both emptied on close; in other browsers both stay empty; the trigger's name, value and `ariaActiveDescendantElement` are the same everywhere
- source: a11y.focus · ruling 2026-12-24
- testable: true
- stories: [Playground]
- wcag: 4.1.2, 4.1.3

### combobox-trn-1 — motion
Given a combobox that opens and closes
When it is shown
Then the popup fades in over 120 ms and the chevron turns; under reduced motion both are instant
- source: a11y.reducedMotion
- testable: true
- stories: [Open]
- wcag: 2.3.3

### combobox-rsp-1 — placement
Given a combobox near the bottom or an edge of the viewport
When it opens
Then the popup flips above or to the other edge instead of leaving the viewport; in RTL it aligns to the start edge
- source: behavior
- testable: true
- stories: [Near The Edge, Right To Left]

### combobox-cmp-1 — in a field
Given a combobox inside `ds-field`
When the field sets its name and error state
Then the label names the combobox, the helper and error text describe it, and `invalid` draws the error border
- source: props[invalid]
- testable: true
- stories: [In A Field]

### combobox-cnt-1 — labels
Given option labels and the placeholder are being written
When they are reviewed
Then labels are short, one line and in sentence case; the placeholder says what to choose; nothing here is a command
- source: content.note
- testable: false
- stories: [Overview]
- manual: Wording is a review of the product copy, not something a test can decide.

### combobox-bld-6 — the preview area
Given `preview` on, with and without a selection, in md and sm
When the trigger is rendered
Then a 36 by 12 area (`combobox/preview/width`, `combobox/preview/height`) sits at inline-start with the control's own gap before the value, is reserved even with no selection so the text does not move, never changes the height, and is `aria-hidden`; off draws nothing
- source: props[preview]
- testable: true
- stories: [Preview]
- wcag: 1.1.1

### combobox-cmp-2 — preview content
Given an option with `slot="preview"` content and `preview` on the combobox
When that option is selected
Then its preview is copied into the trigger without ids or the slot attribute, stays out of the accessible name and of type-ahead, and keeps full colour when the combobox or the option is disabled or invalid
- source: props[preview]
- testable: true
- stories: [Preview]
- wcag: 1.1.1, 1.4.1
