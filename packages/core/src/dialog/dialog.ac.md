---
component: dialog
spec: dialog.spec.json
specVersion: 0.2.0
generated: "2026-11-26"
sections: [building, interaction, transition, responsive, accessibility, content, composition]
counts: { total: 25, testable: 24, manual: 1 }
criteria:
  - { id: dialog-bld-1, section: building, title: "the surface is drawn from component tokens", given: "a dialog in light and dark", when: "it is open", then: "the background is `dialog/background`, the border `dialog/border`, the title `dialog/title/foreground`, the body text `dialog/body/foreground`, the close button `dialog/close/foreground`, the dividers `dialog/divider` and the backdrop `dialog/scrim`", source: "matrix · tokens · 05 F3", testable: true, stories: ["Overview"] }
  - { id: dialog-bld-2, section: building, title: "the dimensions come from tokens", given: "a dialog of each size with a title, a description, a body and a footer", when: "it is open", then: "the width is `dialog/width/sm`, `md` or `lg` (400, 560, 720) and never more than the viewport less `spacing/inline/lg` each side; the corners are `radius/surface`, the border `size/border/default`, the shadow `elevation/5`; the header, body and footer are padded `spacing/inset/md` inline; the title and the close button are `spacing/inline/md` apart, the close button is `size/component/sm` square with `radius/control` corners and a `size/icon/md` icon; the footer buttons are `spacing/inline/sm` apart and right-aligned", source: "tokens · 05 F3", testable: true, stories: ["Playground", "Sizes"] }
  - { id: dialog-bld-3, section: building, title: "the title and the body use their text styles", given: "a dialog with a title and a description", when: "it is open", then: "the title is an `h2` using `typography/heading/sm` and the body text uses `typography/body/md`", source: "typography", testable: true, stories: ["Playground"] }
  - { id: dialog-bld-4, section: building, title: "defaults and empty parts", given: "no props given and a title only", when: "the dialog is rendered", then: "it is closed, `size` is `md`, `intent` is `default`, the close button shows, and the footer takes no room until a footer is slotted", source: "props · stateModel.booleans", testable: true, stories: ["Playground"] }
  - { id: dialog-bld-5, section: building, title: "the close button is optional", given: "`closable=\"false\"`", when: "the dialog is open", then: "there is no close button, and Escape still closes the dialog", source: "props[closable]", testable: true, stories: ["No Close Button"], wcag: ["2.1.1"] }
  - { id: dialog-bld-6, section: building, title: "the intents", given: "`intent` default and destructive", when: "the dialog is open", then: "both are drawn the same; the difference is behaviour: a destructive dialog ignores a press on the backdrop and starts focus on its first action", source: "props[intent]", testable: true, stories: ["Destructive"] }
  - { id: dialog-int-1, section: interaction, title: "opening and closing from code", given: "`open` is set and cleared", when: "the property changes", then: "setting it opens the native dialog with `showModal()` (a modal in the top layer, never `display` toggling), clearing it closes it, and the attribute follows the property", source: "props[open] · behavior[1]", testable: true, stories: ["Playground"], wcag: ["2.1.1"] }
  - { id: dialog-int-2, section: interaction, title: "Escape closes it", given: "a dialog is open and focus is inside it", when: "Escape is pressed", then: "`ds-close` fires with reason `escape`, bubbling, composed and cancellable, and the dialog closes; if a listener cancels it the dialog stays open", source: "a11y.keyboard · events[ds-close]", testable: true, stories: ["Playground"], wcag: ["2.1.1"] }
  - { id: dialog-int-3, section: interaction, title: "the close button", given: "the close button is activated by click, Enter or Space", when: "the dialog closes", then: "`ds-close` fires with reason `close-button` and the dialog closes", source: "events[ds-close]", testable: true, stories: ["Playground"], wcag: ["2.1.1"] }
  - { id: dialog-int-4, section: interaction, title: "a press on the backdrop", given: "a default dialog and a destructive dialog are open", when: "the backdrop is pressed", then: "the default dialog closes with reason `backdrop`; the destructive dialog stays open; a press inside the dialog never closes it", source: "behavior[3]", testable: true, stories: ["Playground", "Destructive"] }
  - { id: dialog-int-5, section: interaction, title: "an action closes it", given: "an element with `data-ds-close=\"confirm\"` in the footer", when: "it is activated", then: "`ds-close` fires with reason `action` and `returnValue` `confirm`, the dialog closes and `returnValue` is kept on the dialog", source: "events[ds-close] · slots[footer]", testable: true, stories: ["Destructive"], wcag: ["2.1.1"] }
  - { id: dialog-int-6, section: interaction, title: "focus moves in", given: "a default dialog with an input in the body, a destructive one with two actions, and one with nothing focusable but the close button", when: "each is opened", then: "focus lands on the first focusable element of the body, on the first (cancel) action, and on the close button, in that order of preference; it is never on the close button when something else can take it", source: "a11y.focus · behavior[2]", testable: true, stories: ["Playground", "Destructive"], wcag: ["2.4.3"] }
  - { id: dialog-int-7, section: interaction, title: "focus returns to the opener", given: "a dialog opened from a button, shadow-hosted controls included", when: "it closes by any route", then: "focus is back on the element that had it before the dialog opened, as long as it is still in the page", source: "a11y.focus.return", testable: true, stories: ["Playground"], wcag: ["2.4.3"] }
  - { id: dialog-int-8, section: interaction, title: "focus is trapped and the page is inert", given: "a dialog is open", when: "Tab and Shift+Tab are pressed repeatedly, and the page behind is clicked", then: "focus cycles through the dialog's own controls only; the page behind takes neither focus nor clicks; the page does not scroll", source: "a11y.keyboard · a11y.states", testable: true, stories: ["Playground"], wcag: ["2.4.3", "2.1.2"] }
  - { id: dialog-int-9, section: interaction, title: "the dividers", given: "a dialog whose body is taller than the space it has", when: "the body is at its top, in the middle and at its end", then: "no divider shows at the top and the one under the body shows; both show in the middle; only the top one shows at the end; the header and the footer never scroll", source: "behavior[4] · stateModel.documentationAxes", testable: true, stories: ["Scrolling"] }
  - { id: dialog-trn-1, section: transition, title: "it enters with a fade and a slight scale", given: "a dialog is opened", when: "it appears", then: "the dialog fades in and scales up from 98 % and the backdrop fades in, over `duration/fast` with `easing/standard`; under reduced motion (where every duration is 0) both appear at once", source: "motion · a11y.reducedMotion", testable: true, stories: ["Playground"], wcag: ["2.3.3"] }
  - { id: dialog-a11y-1, section: accessibility, title: "a modal dialog with a name and a description", given: "a dialog with a title and a first paragraph in the body", when: "the accessibility tree is read", then: "it is a `dialog` named by its title and described by the first paragraph, and the page behind is not exposed", source: "a11y.role · a11y.accessibleName", testable: true, stories: ["Playground"], wcag: ["4.1.2", "1.3.1"] }
  - { id: dialog-a11y-2, section: accessibility, title: "no automated violations", given: "every story, light and dark, open", when: "axe runs", then: "there are no violations, including colour contrast of the title, the body text and the close button", source: "a11y", testable: true, stories: ["Overview"], wcag: ["1.4.3", "1.4.11"] }
  - { id: dialog-a11y-3, section: accessibility, title: "forced colours", given: "the dialog in Windows High Contrast", when: "it is open", then: "the dialog keeps a border in a system colour, the dividers and the close button are drawn in system colours", source: "a11y", testable: true, stories: ["Playground"], wcag: ["1.4.11"] }
  - { id: dialog-a11y-4, section: accessibility, title: "the close button is a real target", given: "the close button at any size", when: "it is measured", then: "it is 32 by 32 with a visible focus ring for keyboard focus, and its name is \"Close\"", source: "targetSize · a11y.focus.ring", testable: true, stories: ["Playground"], wcag: ["2.5.8", "2.4.7"] }
  - { id: dialog-rsp-1, section: responsive, title: "it fits the viewport", given: "the large dialog at 320 px wide and a short viewport, with a long body", when: "it is open", then: "the dialog is the viewport less `spacing/inline/lg` each side, never taller than the viewport less the same, the body scrolls under the fixed header and footer and nothing makes the page scroll sideways", source: "behavior[4] · 1.4.10", testable: true, stories: ["Scrolling", "Sizes"], wcag: ["1.4.10"] }
  - { id: dialog-cmp-1, section: composition, title: "toasts appear above an open dialog", given: "a dialog is open and `toast()` is called", when: "the toast is shown", then: "it goes to the dialog's own toaster, which sits in the top layer above the dialog, so it is visible, reachable by Tab and announced; with no dialog open it goes to the page's toaster", source: "behavior[0] · toast-qa-1", testable: true, stories: ["With Toast"], wcag: ["4.1.3"] }
  - { id: dialog-cmp-4, section: composition, title: "toast placement in a dialog", given: "a dialog is open and a toast is shown, at 900 px and at 420 px wide", when: "the toast appears", then: "from 600 px wide it sits bottom-end as on the page; below 600 px it sits at the top of the viewport, so it never covers the footer actions", source: "behavior · ruled 2026-11-10", testable: true, stories: ["With Toast"] }
  - { id: dialog-cmp-2, section: composition, title: "toasts follow the dialog out", given: "toasts are live in a dialog's toaster and the dialog closes", when: "it closes", then: "the live toasts move to the next toast host (another open dialog, or the page's toaster) and `toast()` uses that host again", source: "behavior[0]", testable: true, stories: ["With Toast"] }
  - { id: dialog-cnt-1, section: content, title: "what to write", given: "a dialog is being written", when: "its content is reviewed", then: "the title asks the question or names the task; the description says what happens, including consequences; buttons name the action and Cancel is the safe way out", source: "content.note", testable: false, manual: "Editorial: no automated check can judge the words.", stories: ["Playground"] }
---

### dialog-bld-1 — the surface is drawn from component tokens
Given a dialog in light and dark
When it is open
Then the background is `dialog/background`, the border `dialog/border`, the title `dialog/title/foreground`, the body text `dialog/body/foreground`, the close button `dialog/close/foreground`, the dividers `dialog/divider` and the backdrop `dialog/scrim`
- source: matrix · tokens · 05 F3
- testable: true
- stories: [Overview]

### dialog-bld-2 — the dimensions come from tokens
Given a dialog of each size with a title, a description, a body and a footer
When it is open
Then the width is `dialog/width/sm`, `md` or `lg` (400, 560, 720) and never more than the viewport less `spacing/inline/lg` each side; the corners are `radius/surface`, the border `size/border/default`, the shadow `elevation/5`; the header, body and footer are padded `spacing/inset/md` inline; the title and the close button are `spacing/inline/md` apart, the close button is `size/component/sm` square with `radius/control` corners and a `size/icon/md` icon; the footer buttons are `spacing/inline/sm` apart and right-aligned
- source: tokens · 05 F3
- testable: true
- stories: [Playground, Sizes]

### dialog-bld-3 — the title and the body use their text styles
Given a dialog with a title and a description
When it is open
Then the title is an `h2` using `typography/heading/sm` and the body text uses `typography/body/md`
- source: typography
- testable: true
- stories: [Playground]

### dialog-bld-4 — defaults and empty parts
Given no props given and a title only
When the dialog is rendered
Then it is closed, `size` is `md`, `intent` is `default`, the close button shows, and the footer takes no room until a footer is slotted
- source: props · stateModel.booleans
- testable: true
- stories: [Playground]

### dialog-bld-5 — the close button is optional
Given `closable="false"`
When the dialog is open
Then there is no close button, and Escape still closes the dialog
- source: props[closable]
- testable: true
- stories: [No Close Button]
- wcag: 2.1.1

### dialog-bld-6 — the intents
Given `intent` default and destructive
When the dialog is open
Then both are drawn the same; the difference is behaviour: a destructive dialog ignores a press on the backdrop and starts focus on its first action
- source: props[intent]
- testable: true
- stories: [Destructive]

### dialog-int-1 — opening and closing from code
Given `open` is set and cleared
When the property changes
Then setting it opens the native dialog with `showModal()` (a modal in the top layer, never `display` toggling), clearing it closes it, and the attribute follows the property
- source: props[open] · behavior[1]
- testable: true
- stories: [Playground]
- wcag: 2.1.1

### dialog-int-2 — Escape closes it
Given a dialog is open and focus is inside it
When Escape is pressed
Then `ds-close` fires with reason `escape`, bubbling, composed and cancellable, and the dialog closes; if a listener cancels it the dialog stays open
- source: a11y.keyboard · events[ds-close]
- testable: true
- stories: [Playground]
- wcag: 2.1.1

### dialog-int-3 — the close button
Given the close button is activated by click, Enter or Space
When the dialog closes
Then `ds-close` fires with reason `close-button` and the dialog closes
- source: events[ds-close]
- testable: true
- stories: [Playground]
- wcag: 2.1.1

### dialog-int-4 — a press on the backdrop
Given a default dialog and a destructive dialog are open
When the backdrop is pressed
Then the default dialog closes with reason `backdrop`; the destructive dialog stays open; a press inside the dialog never closes it
- source: behavior[3]
- testable: true
- stories: [Playground, Destructive]

### dialog-int-5 — an action closes it
Given an element with `data-ds-close="confirm"` in the footer
When it is activated
Then `ds-close` fires with reason `action` and `returnValue` `confirm`, the dialog closes and `returnValue` is kept on the dialog
- source: events[ds-close] · slots[footer]
- testable: true
- stories: [Destructive]
- wcag: 2.1.1

### dialog-int-6 — focus moves in
Given a default dialog with an input in the body, a destructive one with two actions, and one with nothing focusable but the close button
When each is opened
Then focus lands on the first focusable element of the body, on the first (cancel) action, and on the close button, in that order of preference; it is never on the close button when something else can take it
- source: a11y.focus · behavior[2]
- testable: true
- stories: [Playground, Destructive]
- wcag: 2.4.3

### dialog-int-7 — focus returns to the opener
Given a dialog opened from a button, shadow-hosted controls included
When it closes by any route
Then focus is back on the element that had it before the dialog opened, as long as it is still in the page
- source: a11y.focus.return
- testable: true
- stories: [Playground]
- wcag: 2.4.3

### dialog-int-8 — focus is trapped and the page is inert
Given a dialog is open
When Tab and Shift+Tab are pressed repeatedly, and the page behind is clicked
Then focus cycles through the dialog's own controls only; the page behind takes neither focus nor clicks; the page does not scroll
- source: a11y.keyboard · a11y.states
- testable: true
- stories: [Playground]
- wcag: 2.4.3, 2.1.2

### dialog-int-9 — the dividers
Given a dialog whose body is taller than the space it has
When the body is at its top, in the middle and at its end
Then no divider shows at the top and the one under the body shows; both show in the middle; only the top one shows at the end; the header and the footer never scroll
- source: behavior[4] · stateModel.documentationAxes
- testable: true
- stories: [Scrolling]

### dialog-trn-1 — it enters with a fade and a slight scale
Given a dialog is opened
When it appears
Then the dialog fades in and scales up from 98 % and the backdrop fades in, over `duration/fast` with `easing/standard`; under reduced motion (where every duration is 0) both appear at once
- source: motion · a11y.reducedMotion
- testable: true
- stories: [Playground]
- wcag: 2.3.3

### dialog-a11y-1 — a modal dialog with a name and a description
Given a dialog with a title and a first paragraph in the body
When the accessibility tree is read
Then it is a `dialog` named by its title and described by the first paragraph, and the page behind is not exposed
- source: a11y.role · a11y.accessibleName
- testable: true
- stories: [Playground]
- wcag: 4.1.2, 1.3.1

### dialog-a11y-2 — no automated violations
Given every story, light and dark, open
When axe runs
Then there are no violations, including colour contrast of the title, the body text and the close button
- source: a11y
- testable: true
- stories: [Overview]
- wcag: 1.4.3, 1.4.11

### dialog-a11y-3 — forced colours
Given the dialog in Windows High Contrast
When it is open
Then the dialog keeps a border in a system colour, the dividers and the close button are drawn in system colours
- source: a11y
- testable: true
- stories: [Playground]
- wcag: 1.4.11

### dialog-a11y-4 — the close button is a real target
Given the close button at any size
When it is measured
Then it is 32 by 32 with a visible focus ring for keyboard focus, and its name is "Close"
- source: targetSize · a11y.focus.ring
- testable: true
- stories: [Playground]
- wcag: 2.5.8, 2.4.7

### dialog-rsp-1 — it fits the viewport
Given the large dialog at 320 px wide and a short viewport, with a long body
When it is open
Then the dialog is the viewport less `spacing/inline/lg` each side, never taller than the viewport less the same, the body scrolls under the fixed header and footer and nothing makes the page scroll sideways
- source: behavior[4] · 1.4.10
- testable: true
- stories: [Scrolling, Sizes]
- wcag: 1.4.10

### dialog-cmp-1 — toasts appear above an open dialog
Given a dialog is open and `toast()` is called
When the toast is shown
Then it goes to the dialog's own toaster, which sits in the top layer above the dialog, so it is visible, reachable by Tab and announced; with no dialog open it goes to the page's toaster
- source: behavior[0] · toast-qa-1
- testable: true
- stories: [With Toast]
- wcag: 4.1.3

### dialog-cmp-4 — toast placement in a dialog
Given a dialog is open and a toast is shown, at 900 px and at 420 px wide
When the toast appears
Then from 600 px wide it sits bottom-end as on the page; below 600 px it sits at the top of the viewport, so it never covers the footer actions
- source: behavior · ruled 2026-11-10
- testable: true
- stories: [With Toast]

### dialog-cmp-2 — toasts follow the dialog out
Given toasts are live in a dialog's toaster and the dialog closes
When it closes
Then the live toasts move to the next toast host (another open dialog, or the page's toaster) and `toast()` uses that host again
- source: behavior[0]
- testable: true
- stories: [With Toast]

### dialog-cnt-1 — what to write
Given a dialog is being written
When its content is reviewed
Then the title asks the question or names the task; the description says what happens, including consequences; buttons name the action and Cancel is the safe way out
- source: content.note
- testable: false
- manual: Editorial: no automated check can judge the words.
- stories: [Playground]
