---
component: menu
spec: menu.spec.json
specVersion: 0.1.0
generated: "2026-12-22"
sections: [building, interaction, transition, responsive, accessibility, content, composition]
counts: { total: 23, testable: 22, manual: 1 }
criteria:
  - { id: menu-bld-1, section: building, title: "the surface uses menu tokens", given: "a menu in light and dark", when: "it is open", then: "the surface is `menu/background`, the border `menu/border` at `size/border/default`, the radius `menu/radius`, the padding `menu/padding`, the gap between rows `menu/gap`, the width at least `menu/min-width` and the shadow `elevation/3`; the border is decorative (`color/border/subtle`, 1.21:1 light and 1.71:1 dark against the page) and exempt from 1.4.11", source: "tokens", testable: true, stories: ["Overview"], wcag: [] }
  - { id: menu-bld-2, section: building, title: "size reaches every row", given: "`size` md and sm", when: "the menu is open", then: "every row, including rows added later, takes that size (32 or 24 px)", source: "props[size]", testable: true, stories: ["Small"] }
  - { id: menu-bld-3, section: building, title: "the popup", given: "a menu with a button in the trigger slot", when: "it is open", then: "the popup is `role=\"menu\"` in the top layer (`popover`), named by the trigger, and the trigger has `aria-haspopup=\"menu\"` and `aria-expanded` that follow the state; the closed menu is not in the tab order or the accessibility tree", source: "a11y", testable: true, stories: ["Playground"], wcag: ["4.1.2"] }
  - { id: menu-bld-4, section: building, title: "placement", given: "a trigger with room below, one near the bottom edge and one near the end edge", when: "the menu opens", then: "it sits below the trigger aligned to its start edge; above it when there is no room below; on the trigger's other edge when it would overflow the viewport; with and without CSS anchor positioning", source: "behavior", testable: true, stories: ["Near The Edge"] }
  - { id: menu-bld-5, section: building, title: "groups and separators", given: "a group with a label, a group without, and a divider", when: "the accessibility tree is read", then: "a labelled group is `group` named by its label, an unlabelled group is only a scope, and the divider is a `separator`", source: "a11y.requiredAttrs", testable: true, stories: ["Groups"], wcag: ["1.3.1"] }
  - { id: menu-bld-6, section: building, title: "reserve indicator space is automatic", given: "a menu with a checkbox or radio row and action rows", when: "it opens", then: "the menu sets `reserve-indicator-space` on the action and danger rows so every label lines up, and clears it when no row is checkable", source: "behavior", testable: true, stories: ["With Checkable Rows"] }
  - { id: menu-int-1, section: interaction, title: "opening", given: "the trigger focused", when: "Enter, Space or a click; Arrow Down; Arrow Up", then: "Enter, Space and a click open it with focus on the first enabled row; Arrow Down does the same; Arrow Up opens it with focus on the last enabled row; `ds-open` fires once", source: "a11y.keyboard", testable: true, stories: ["Playground"], wcag: ["2.1.1"] }
  - { id: menu-int-2, section: interaction, title: "moving", given: "the menu open", when: "Arrow Down, Arrow Up, Home, End", then: "focus moves to the next or previous row and wraps, Home and End go to the first and last row; disabled rows can be reached (R8); one row has `tabindex=\"0\"` at a time and DOM focus sits on it", source: "a11y.keyboard · a11y.focus", testable: true, stories: ["Playground"], wcag: ["2.1.1", "2.4.3"] }
  - { id: menu-int-3, section: interaction, title: "typeahead", given: "rows named Edit, Duplicate, Delete and a disabled Archive", when: "letters are typed within half a second", then: "focus goes to the next enabled row starting with the typed text; a repeated letter cycles; disabled rows are skipped", source: "a11y.keyboard", testable: true, stories: ["Playground"] }
  - { id: menu-int-4, section: interaction, title: "closing", given: "the menu open", when: "Escape; a click outside; Tab; an action row; the trigger again", then: "Escape closes it and focus returns to the trigger; a click outside closes it and focus stays where the click put it; Tab closes it and focus goes on from the trigger; an action row closes it and focus returns to the trigger; each fires `ds-close` once with the reason `escape`, `outside`, `tab`, `select` or `trigger`", source: "a11y.keyboard · events[ds-close]", testable: true, stories: ["Playground"], wcag: ["2.1.2"] }
  - { id: menu-int-5, section: interaction, title: "checkable rows keep it open", given: "a checkbox row and a radio row", when: "either is activated", then: "the row changes and the menu stays open and focused on it", source: "behavior", testable: true, stories: ["With Checkable Rows"] }
  - { id: menu-int-6, section: interaction, title: "open from code", given: "`open` set from code", when: "the property changes", then: "the menu shows and hides with it, the attribute reflects and the trigger's `aria-expanded` follows", source: "props[open]", testable: true, stories: ["Open"] }
  - { id: menu-bld-7, section: building, title: "the host never stretches", given: "a menu inside a flex row taller than the trigger", when: "it is open", then: "the host stays as tall as the trigger (`block-size: fit-content`) and the popup opens directly below it", source: "behavior", testable: true, stories: ["Overview"] }
  - { id: menu-int-7, section: interaction, title: "open from code does not move focus", given: "`open` set from code (a forced-open story, a controlled menu)", when: "the menu shows", then: "focus stays where it was; only a user open (trigger click or key) moves focus to a row", source: "behavior", testable: true, stories: ["Open"] }
  - { id: menu-int-8, section: interaction, title: "every row disabled", given: "a menu whose rows are all disabled", when: "it opens from the keyboard", then: "focus goes to the menu itself (`tabindex=\"-1\"`) so it is not lost", source: "behavior", testable: true, stories: ["Playground"], wcag: ["2.4.3"] }
  - { id: menu-int-9, section: interaction, title: "the trigger is cleaned up", given: "a menu with a ds-* trigger", when: "the menu is removed or the trigger is unwired", then: "`aria-haspopup` and `aria-expanded` leave the trigger and the inner button in its shadow root", source: "behavior", testable: true, stories: ["Playground"], wcag: ["4.1.2"] }
  - { id: menu-int-10, section: interaction, title: "moved in the page", given: "a menu, closed or open, on a trigger that works", when: "it is moved in the page (a re-sorted list, a keyed re-order), or `open` changes while it is out of the page", then: "its trigger still opens and closes it by click and keyboard, with `aria-haspopup` and `aria-expanded` set; a menu moved while open is shown again, with no second `ds-open`, and focus goes back to the row that had it unless something else has focus by then; a menu moved as it closes still gives focus to the trigger; a menu opened while out of the page is shown when it is back", source: "a11y.keyboard · menu-qa-4", testable: true, stories: ["Playground"], wcag: ["2.1.1", "4.1.2"] }
  - { id: menu-trn-1, section: transition, title: "fade and reduced motion", given: "the menu opens", when: "with and without `prefers-reduced-motion`", then: "it fades in over `duration/fast`, and with reduced motion it appears with no fade", source: "a11y.reducedMotion", testable: true, stories: ["Playground"], wcag: ["2.3.3"] }
  - { id: menu-rsp-1, section: responsive, title: "narrow viewport and zoom", given: "a menu at 320 px and at 200% zoom", when: "it opens", then: "it stays inside the viewport with a margin and scrolls inside itself when taller; the page never scrolls sideways", source: "1.4.10", testable: true, stories: ["Near The Edge"], wcag: ["1.4.10"] }
  - { id: menu-rsp-2, section: responsive, title: "RTL", given: "the page is right-to-left", when: "the menu opens", then: "it aligns to the trigger's start edge (the right), indicators sit at the right and shortcuts at the left", source: "content.rtl", testable: true, stories: ["Right To Left"] }
  - { id: menu-a11y-1, section: accessibility, title: "no automated violations", given: "every story in light and dark", when: "axe runs with the menu open", then: "there are no violations", source: "a11y", testable: true, stories: ["Overview"], wcag: ["1.4.3", "4.1.2"] }
  - { id: menu-a11y-2, section: accessibility, title: "forced colours", given: "Windows High Contrast", when: "the menu is open", then: "the surface has a `CanvasText` border on `Canvas` and no shadow", source: "a11y", testable: true, stories: ["Overview"], wcag: ["1.4.11"] }
  - { id: menu-a11y-3, section: accessibility, title: "Safari reads the rows", given: "VoiceOver in Safari, and the same page in Chrome", when: "the menu opens, focus moves to another row, and it is closed and opened again", then: "VoiceOver reads each row with its position (\"Edit, 1 of 5, menu Actions\"); on WebKit the popup element is put into the page again before each show, in the same place, because Safari stays silent on a menu that was already there; in other browsers it is left alone; focus, name, placement and events are the same everywhere", source: "a11y.focus · VoiceOver run 2026-12-24", testable: true, stories: ["Playground", "With Checkable Rows"], wcag: ["4.1.2"] }
  - { id: menu-cnt-1, section: content, title: "what goes in a menu", given: "a menu is being written", when: "it is reviewed", then: "it holds actions, not navigation; rows are short verb phrases; related rows are grouped and separated; there are no submenus or icons in v1", source: "content.note", testable: false, manual: "Whether a menu is the right pattern for a task is a product decision.", stories: ["Overview"] }
  - { id: menu-cmp-1, section: composition, title: "in context", given: "a menu on a card header and one in a table row", when: "each is open", then: "the popup is not clipped by an `overflow: hidden` ancestor and the trigger keeps its own look", source: "behavior · composition", testable: true, stories: ["In Context"] }
---

### menu-bld-1 — the surface uses menu tokens
Given a menu in light and dark
When it is open
Then the surface is `menu/background`, the border `menu/border` at `size/border/default`, the radius `menu/radius`, the padding `menu/padding`, the gap between rows `menu/gap`, the width at least `menu/min-width` and the shadow `elevation/3`; the border is decorative (`color/border/subtle`, 1.21:1 light and 1.71:1 dark against the page) and exempt from 1.4.11
- source: tokens
- testable: true
- stories: [Overview]

### menu-bld-2 — size reaches every row
Given `size` md and sm
When the menu is open
Then every row, including rows added later, takes that size (32 or 24 px)
- source: props[size]
- testable: true
- stories: [Small]

### menu-bld-3 — the popup
Given a menu with a button in the trigger slot
When it is open
Then the popup is `role="menu"` in the top layer (`popover`), named by the trigger, and the trigger has `aria-haspopup="menu"` and `aria-expanded` that follow the state; the closed menu is not in the tab order or the accessibility tree
- source: a11y
- testable: true
- stories: [Playground]
- wcag: 4.1.2

### menu-bld-4 — placement
Given a trigger with room below, one near the bottom edge and one near the end edge
When the menu opens
Then it sits below the trigger aligned to its start edge; above it when there is no room below; on the trigger's other edge when it would overflow the viewport; with and without CSS anchor positioning
- source: behavior
- testable: true
- stories: [Near The Edge]

### menu-bld-5 — groups and separators
Given a group with a label, a group without, and a divider
When the accessibility tree is read
Then a labelled group is `group` named by its label, an unlabelled group is only a scope, and the divider is a `separator`
- source: a11y.requiredAttrs
- testable: true
- stories: [Groups]
- wcag: 1.3.1

### menu-bld-6 — reserve indicator space is automatic
Given a menu with a checkbox or radio row and action rows
When it opens
Then the menu sets `reserve-indicator-space` on the action and danger rows so every label lines up, and clears it when no row is checkable
- source: behavior
- testable: true
- stories: [With Checkable Rows]

### menu-int-1 — opening
Given the trigger focused
When Enter, Space or a click; Arrow Down; Arrow Up
Then Enter, Space and a click open it with focus on the first enabled row; Arrow Down does the same; Arrow Up opens it with focus on the last enabled row; `ds-open` fires once
- source: a11y.keyboard
- testable: true
- stories: [Playground]
- wcag: 2.1.1

### menu-int-2 — moving
Given the menu open
When Arrow Down, Arrow Up, Home, End
Then focus moves to the next or previous row and wraps, Home and End go to the first and last row; disabled rows can be reached (R8); one row has `tabindex="0"` at a time and DOM focus sits on it
- source: a11y.keyboard · a11y.focus
- testable: true
- stories: [Playground]
- wcag: 2.1.1, 2.4.3

### menu-int-3 — typeahead
Given rows named Edit, Duplicate, Delete and a disabled Archive
When letters are typed within half a second
Then focus goes to the next enabled row starting with the typed text; a repeated letter cycles; disabled rows are skipped
- source: a11y.keyboard
- testable: true
- stories: [Playground]

### menu-int-4 — closing
Given the menu open
When Escape; a click outside; Tab; an action row; the trigger again
Then Escape closes it and focus returns to the trigger; a click outside closes it and focus stays where the click put it; Tab closes it and focus goes on from the trigger; an action row closes it and focus returns to the trigger; each fires `ds-close` once with the reason `escape`, `outside`, `tab`, `select` or `trigger`
- source: a11y.keyboard · events[ds-close]
- testable: true
- stories: [Playground]
- wcag: 2.1.2

### menu-int-5 — checkable rows keep it open
Given a checkbox row and a radio row
When either is activated
Then the row changes and the menu stays open and focused on it
- source: behavior
- testable: true
- stories: [With Checkable Rows]

### menu-int-6 — open from code
Given `open` set from code
When the property changes
Then the menu shows and hides with it, the attribute reflects and the trigger's `aria-expanded` follows
- source: props[open]
- testable: true
- stories: [Open]

### menu-bld-7 — the host never stretches
Given a menu inside a flex row taller than the trigger
When it is open
Then the host stays as tall as the trigger (`block-size: fit-content`) and the popup opens directly below it
- source: behavior
- testable: true
- stories: [Overview]

### menu-int-7 — open from code does not move focus
Given `open` set from code (a forced-open story, a controlled menu)
When the menu shows
Then focus stays where it was; only a user open (trigger click or key) moves focus to a row
- source: behavior
- testable: true
- stories: [Open]

### menu-int-8 — every row disabled
Given a menu whose rows are all disabled
When it opens from the keyboard
Then focus goes to the menu itself (`tabindex="-1"`) so it is not lost
- source: behavior
- testable: true
- stories: [Playground]
- wcag: 2.4.3

### menu-int-9 — the trigger is cleaned up
Given a menu with a ds-* trigger
When the menu is removed or the trigger is unwired
Then `aria-haspopup` and `aria-expanded` leave the trigger and the inner button in its shadow root
- source: behavior
- testable: true
- stories: [Playground]
- wcag: 4.1.2

### menu-int-10 — moved in the page
Given a menu, closed or open, on a trigger that works
When it is moved in the page (a re-sorted list, a keyed re-order), or `open` changes while it is out of the page
Then its trigger still opens and closes it by click and keyboard, with `aria-haspopup` and `aria-expanded` set; a menu moved while open is shown again, with no second `ds-open`, and focus goes back to the row that had it unless something else has focus by then; a menu moved as it closes still gives focus to the trigger; a menu opened while out of the page is shown when it is back
- source: a11y.keyboard · menu-qa-4
- testable: true
- stories: [Playground]
- wcag: 2.1.1, 4.1.2

### menu-trn-1 — fade and reduced motion
Given the menu opens
When with and without `prefers-reduced-motion`
Then it fades in over `duration/fast`, and with reduced motion it appears with no fade
- source: a11y.reducedMotion
- testable: true
- stories: [Playground]
- wcag: 2.3.3

### menu-rsp-1 — narrow viewport and zoom
Given a menu at 320 px and at 200% zoom
When it opens
Then it stays inside the viewport with a margin and scrolls inside itself when taller; the page never scrolls sideways
- source: 1.4.10
- testable: true
- stories: [Near The Edge]
- wcag: 1.4.10

### menu-rsp-2 — RTL
Given the page is right-to-left
When the menu opens
Then it aligns to the trigger's start edge (the right), indicators sit at the right and shortcuts at the left
- source: content.rtl
- testable: true
- stories: [Right To Left]

### menu-a11y-1 — no automated violations
Given every story in light and dark
When axe runs with the menu open
Then there are no violations
- source: a11y
- testable: true
- stories: [Overview]
- wcag: 1.4.3, 4.1.2

### menu-a11y-2 — forced colours
Given Windows High Contrast
When the menu is open
Then the surface has a `CanvasText` border on `Canvas` and no shadow
- source: a11y
- testable: true
- stories: [Overview]
- wcag: 1.4.11

### menu-a11y-3 — Safari reads the rows
Given VoiceOver in Safari, and the same page in Chrome
When the menu opens, focus moves to another row, and it is closed and opened again
Then VoiceOver reads each row with its position ("Edit, 1 of 5, menu Actions"); on WebKit the popup element is put into the page again before each show, in the same place, because Safari stays silent on a menu that was already there; in other browsers it is left alone; focus, name, placement and events are the same everywhere
- source: a11y.focus · VoiceOver run 2026-12-24
- testable: true
- stories: [Playground, With Checkable Rows]
- wcag: 4.1.2

### menu-cnt-1 — what goes in a menu
Given a menu is being written
When it is reviewed
Then it holds actions, not navigation; rows are short verb phrases; related rows are grouped and separated; there are no submenus or icons in v1
- source: content.note
- testable: false
- manual: Whether a menu is the right pattern for a task is a product decision.
- stories: [Overview]

### menu-cmp-1 — in context
Given a menu on a card header and one in a table row
When each is open
Then the popup is not clipped by an `overflow: hidden` ancestor and the trigger keeps its own look
- source: behavior · composition
- testable: true
- stories: [In Context]
