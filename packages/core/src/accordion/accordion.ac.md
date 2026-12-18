---
component: accordion
spec: accordion.spec.json
specVersion: 0.1.0
generated: "2026-12-17"
sections: [building, interaction, transition, responsive, accessibility, content, composition]
counts: { total: 21, testable: 20, manual: 1 }
criteria:
  - { id: accordion-bld-1, section: building, title: "the colours come from component tokens in both looks and every state", given: "an accordion in each look with a default, a hovered and a disabled header, in light and dark", when: "it is rendered", then: "the header label is `accordion/header/foreground/default` (`…/disabled` when disabled), the chevron `accordion/chevron/foreground/default` (`…/disabled`), a hovered header fills with `accordion/header/background/hover`, the panel text is `accordion/panel/foreground`, a Divided item has an `accordion/divider` bottom edge, a Contained item `accordion/contained/background` with an `accordion/contained/border` outline", source: "tokens", testable: true, stories: [Overview] }
  - { id: accordion-bld-2, section: building, title: "the dimensions come from tokens", given: "items at size md and sm", when: "they are rendered", then: "the header is at least `size/component/md` (40) tall at md and `size/component/sm` (32) at sm, with `spacing/inline/md` padding and `spacing/inline/sm` gap; the chevron is `size/icon/md` or `size/icon/sm`; the Contained radius is `radius/container`", source: "tokens", testable: true, stories: [Sizes] }
  - { id: accordion-bld-3, section: building, title: "the text uses its text styles", given: "items at size md and sm", when: "they are rendered", then: "the header uses `typography/label/md` at md and `typography/label/sm` at sm; the panel `typography/body/md` and `typography/body/sm`", source: "typography", testable: true, stories: [Sizes] }
  - { id: accordion-bld-4, section: building, title: "defaults and propagation", given: "an accordion with no props, then `variant` and `size` set", when: "items are added and the props change", then: "`variant` is `divided`, `size` is `md`, `multiple` is off; every item takes the accordion's `variant` and `size`, also items added later", source: "props", testable: true, stories: [Playground] }
  - { id: accordion-int-1, section: interaction, title: "a click toggles the item and tells the page", given: "a closed item and an open item", when: "the header is clicked", then: "the item opens or closes, `open` follows, `aria-expanded` follows, and `ds-toggle` fires once with `{ open }`", source: "events[ds-toggle]", testable: true, stories: [Playground] }
  - { id: accordion-int-2, section: interaction, title: "Enter and Space toggle", given: "focus is on a header", when: "Enter or Space is pressed", then: "the item toggles and `ds-toggle` fires (the header is a native button)", source: "a11y.keyboard", testable: true, stories: [Playground] }
  - { id: accordion-int-3, section: interaction, title: "Down, Up, Home and End move between headers", given: "an accordion of three items, focus on the second header", when: "Down, Up, Home or End is pressed", then: "focus moves to the next, previous, first or last header, wrapping at the ends; arrow keys inside an open panel are left to its content", source: "a11y.keyboard", testable: true, stories: [Playground] }
  - { id: accordion-int-4, section: interaction, title: "one open at a time", given: "`multiple` is off and one item is open", when: "another item is opened by the person", then: "the first closes and the second opens, and `ds-toggle` fires once, for the item the person used", source: "props[multiple]", testable: true, stories: [Playground] }
  - { id: accordion-int-5, section: interaction, title: "several open", given: "`multiple` is on", when: "items are opened", then: "every opened item stays open", source: "props[multiple]", testable: true, stories: [Multiple] }
  - { id: accordion-int-6, section: interaction, title: "a disabled item", given: "an item with `disabled`", when: "it is clicked or given Enter or Space", then: "it does not toggle, fires no event, shows the disabled colours and no hover fill, and its header stays focusable with `aria-disabled=\"true\"`", source: "props[disabled]", testable: true, stories: [Disabled Item] }
  - { id: accordion-int-7, section: interaction, title: "open set from code", given: "`open` is set by the page", when: "it changes", then: "the panel opens or closes and `ds-toggle` does not fire", source: "events[ds-toggle]", testable: true, stories: [Playground] }
  - { id: accordion-trn-1, section: transition, title: "the panel animates", given: "an item that is toggled", when: "it opens or closes", then: "the panel's height runs 0fr to 1fr (and back) with an opacity fade over `duration/base` and `easing/standard`, the chevron turns 180 degrees over the same duration, and nothing animates on first render", source: "motion", testable: true, stories: [Playground] }
  - { id: accordion-trn-2, section: transition, title: "reduced motion", given: "`prefers-reduced-motion: reduce` or `data-motion=\"reduced\"`", when: "an item is toggled", then: "the panel appears or disappears at once (every duration token is 0) and the chevron swaps without turning; the result of the toggle is never removed", source: "a11y.reducedMotion", testable: true, stories: [Playground] }
  - { id: accordion-trn-3, section: transition, title: "a closed panel leaves the tab order", given: "an item with a link in its panel", when: "it is closed and the collapse ends", then: "the panel is `visibility: hidden`, so the link cannot be focused and the text is not read; it is visible again before the expand starts", source: "behavior[1]", testable: true, stories: [Playground] }
  - { id: accordion-rsp-1, section: responsive, title: "a 44 px touch target on tablet and mobile", given: "items below 1280 px wide", when: "they are measured", then: "each header has a transparent extender up to `size/touch/target` (44) tall, like Button; desktop removes it", source: "behavior[4]", testable: true, stories: [Sizes] }
  - { id: accordion-a11y-1, section: accessibility, title: "the roles", given: "an accordion with items", when: "the accessibility tree is read", then: "each header is a `button` with `aria-expanded` and `aria-controls` inside a `heading` of the given `heading-level` (default 3); each panel is a `region` named by its header; `disabled` sets `aria-disabled`", source: "a11y.role", testable: true, stories: [Playground] }
  - { id: accordion-a11y-2, section: accessibility, title: "no automated violations", given: "every story in light and dark", when: "axe runs", then: "there are no violations, including colour contrast of every header label and panel text", source: "a11y", testable: true, stories: [Overview] }
  - { id: accordion-a11y-3, section: accessibility, title: "the focus ring is inside the header", given: "a header with keyboard focus", when: "it is drawn", then: "a 3 px `size/border/focus` ring in `color/action/primary/focus` is drawn inside the header (05 F13a), never clipped, and it is not drawn on a mouse click", source: "a11y.focus", testable: true, stories: [Playground] }
  - { id: accordion-a11y-4, section: accessibility, title: "many items", given: "an accordion with seven items", when: "it is rendered", then: "the panels have no `region` role (six or fewer keep it)", source: "behavior[5]", testable: true, stories: [Playground] }
  - { id: accordion-cnt-1, section: content, title: "what to write", given: "an accordion is being written", when: "its titles are reviewed", then: "each title is a short noun phrase in sentence case; the panel gives the answer first", source: "content.note", testable: false, stories: [Overview], manual: "Editor review of the titles and the first sentence of each panel" }
  - { id: accordion-cmp-1, section: composition, title: "the React wrappers", given: "`<Accordion>` and `<AccordionItem onDsToggle>` in React", when: "an item is toggled by the person", then: "`onDsToggle` is called with `{ open }`; the wrappers add nothing visual", source: "events[ds-toggle]", testable: true, stories: [Playground] }
---

### accordion-bld-1 — the colours come from component tokens in both looks and every state
Given an accordion in each look with a default, a hovered and a disabled header, in light and dark
When it is rendered
Then the header label is `accordion/header/foreground/default` (`…/disabled` when disabled), the chevron `accordion/chevron/foreground/default` (`…/disabled`), a hovered header fills with `accordion/header/background/hover`, the panel text is `accordion/panel/foreground`, a Divided item has an `accordion/divider` bottom edge, a Contained item `accordion/contained/background` with an `accordion/contained/border` outline
- source: tokens
- testable: true
- stories: [Overview]

### accordion-bld-2 — the dimensions come from tokens
Given items at size md and sm
When they are rendered
Then the header is at least `size/component/md` (40) tall at md and `size/component/sm` (32) at sm, with `spacing/inline/md` padding and `spacing/inline/sm` gap; the chevron is `size/icon/md` or `size/icon/sm`; the Contained radius is `radius/container`
- source: tokens
- testable: true
- stories: [Sizes]

### accordion-bld-3 — the text uses its text styles
Given items at size md and sm
When they are rendered
Then the header uses `typography/label/md` at md and `typography/label/sm` at sm; the panel `typography/body/md` and `typography/body/sm`
- source: typography
- testable: true
- stories: [Sizes]

### accordion-bld-4 — defaults and propagation
Given an accordion with no props, then `variant` and `size` set
When items are added and the props change
Then `variant` is `divided`, `size` is `md`, `multiple` is off; every item takes the accordion's `variant` and `size`, also items added later
- source: props
- testable: true
- stories: [Playground]

### accordion-int-1 — a click toggles the item and tells the page
Given a closed item and an open item
When the header is clicked
Then the item opens or closes, `open` follows, `aria-expanded` follows, and `ds-toggle` fires once with `{ open }`
- source: events[ds-toggle]
- testable: true
- stories: [Playground]

### accordion-int-2 — Enter and Space toggle
Given focus is on a header
When Enter or Space is pressed
Then the item toggles and `ds-toggle` fires (the header is a native button)
- source: a11y.keyboard
- testable: true
- stories: [Playground]

### accordion-int-3 — Down, Up, Home and End move between headers
Given an accordion of three items, focus on the second header
When Down, Up, Home or End is pressed
Then focus moves to the next, previous, first or last header, wrapping at the ends; arrow keys inside an open panel are left to its content
- source: a11y.keyboard
- testable: true
- stories: [Playground]

### accordion-int-4 — one open at a time
Given `multiple` is off and one item is open
When another item is opened by the person
Then the first closes and the second opens, and `ds-toggle` fires once, for the item the person used
- source: props[multiple]
- testable: true
- stories: [Playground]

### accordion-int-5 — several open
Given `multiple` is on
When items are opened
Then every opened item stays open
- source: props[multiple]
- testable: true
- stories: [Multiple]

### accordion-int-6 — a disabled item
Given an item with `disabled`
When it is clicked or given Enter or Space
Then it does not toggle, fires no event, shows the disabled colours and no hover fill, and its header stays focusable with `aria-disabled="true"`
- source: props[disabled]
- testable: true
- stories: [Disabled Item]

### accordion-int-7 — open set from code
Given `open` is set by the page
When it changes
Then the panel opens or closes and `ds-toggle` does not fire
- source: events[ds-toggle]
- testable: true
- stories: [Playground]

### accordion-trn-1 — the panel animates
Given an item that is toggled
When it opens or closes
Then the panel's height runs 0fr to 1fr (and back) with an opacity fade over `duration/base` and `easing/standard`, the chevron turns 180 degrees over the same duration, and nothing animates on first render
- source: motion
- testable: true
- stories: [Playground]

### accordion-trn-2 — reduced motion
Given `prefers-reduced-motion: reduce` or `data-motion="reduced"`
When an item is toggled
Then the panel appears or disappears at once (every duration token is 0) and the chevron swaps without turning; the result of the toggle is never removed
- source: a11y.reducedMotion
- testable: true
- stories: [Playground]

### accordion-trn-3 — a closed panel leaves the tab order
Given an item with a link in its panel
When it is closed and the collapse ends
Then the panel is `visibility: hidden`, so the link cannot be focused and the text is not read; it is visible again before the expand starts
- source: behavior[1]
- testable: true
- stories: [Playground]

### accordion-rsp-1 — a 44 px touch target on tablet and mobile
Given items below 1280 px wide
When they are measured
Then each header has a transparent extender up to `size/touch/target` (44) tall, like Button; desktop removes it
- source: behavior[4]
- testable: true
- stories: [Sizes]

### accordion-a11y-1 — the roles
Given an accordion with items
When the accessibility tree is read
Then each header is a `button` with `aria-expanded` and `aria-controls` inside a `heading` of the given `heading-level` (default 3); each panel is a `region` named by its header; `disabled` sets `aria-disabled`
- source: a11y.role
- testable: true
- stories: [Playground]

### accordion-a11y-2 — no automated violations
Given every story in light and dark
When axe runs
Then there are no violations, including colour contrast of every header label and panel text
- source: a11y
- testable: true
- stories: [Overview]

### accordion-a11y-3 — the focus ring is inside the header
Given a header with keyboard focus
When it is drawn
Then a 3 px `size/border/focus` ring in `color/action/primary/focus` is drawn inside the header (05 F13a), never clipped, and it is not drawn on a mouse click
- source: a11y.focus
- testable: true
- stories: [Playground]

### accordion-a11y-4 — many items
Given an accordion with seven items
When it is rendered
Then the panels have no `region` role (six or fewer keep it)
- source: behavior[5]
- testable: true
- stories: [Playground]

### accordion-cnt-1 — what to write
Given an accordion is being written
When its titles are reviewed
Then each title is a short noun phrase in sentence case; the panel gives the answer first
- source: content.note
- testable: false
- stories: [Overview]

### accordion-cmp-1 — the React wrappers
Given `<Accordion>` and `<AccordionItem onDsToggle>` in React
When an item is toggled by the person
Then `onDsToggle` is called with `{ open }`; the wrappers add nothing visual
- source: events[ds-toggle]
- testable: true
- stories: [Playground]
