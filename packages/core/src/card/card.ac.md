---
component: card
spec: card.spec.json
specVersion: 0.2.0
generated: "2026-12-11"
sections: [building, interaction, transition, responsive, accessibility, content, composition]
counts: { total: 17, testable: 16, manual: 1 }
criteria:
  - { id: card-bld-1, section: building, title: "the surface is drawn from component tokens", given: "a card in each variant, in light and dark", when: "it is rendered", then: "the background is `card/background`; outlined has a 1px `card/border` and no shadow; elevated has the `elevation/2` shadow and no border; the media box is `card/media/background`; the title is `card/title/foreground` and the description `card/description/foreground`", source: "matrix · tokens · 05 F3", testable: true, stories: ["Overview"] }
  - { id: card-bld-2, section: building, title: "the dimensions come from tokens", given: "a card with media, a title, a description, a body and a footer", when: "it is rendered", then: "the corners are `radius/surface`, the content is padded `spacing/inset/md` on every side while the media runs edge to edge, the rows of the content are `spacing/stack/sm` apart, the title and description are `spacing/inline/xs` apart and the footer buttons are `spacing/inline/sm` apart", source: "tokens · 05 F3", testable: true, stories: ["Playground"] }
  - { id: card-bld-3, section: building, title: "the title and the description use their text styles", given: "a card with a title and a description", when: "it is rendered", then: "the title uses `typography/heading/sm` and the description `typography/body/sm`, whatever the level of the slotted heading", source: "typography", testable: true, stories: ["Playground"] }
  - { id: card-bld-4, section: building, title: "defaults and empty rows", given: "no props given and only a title and a body", when: "the card is rendered", then: "`variant` is `outlined`, the card fills its container, and the media, the description and the footer take no room; a slot filled or emptied later updates the layout", source: "props · slots · stateModel.booleans", testable: true, stories: ["Without Media"] }
  - { id: card-bld-5, section: building, title: "the media is 16:9 and clipped to the corners", given: "an `img`, a `video`, and a `picture` whose `img` the page sizes (the docs say how), in the media slot", when: "the card is rendered", then: "the media box is 16:9 whatever the size of the file, the media covers it (`object-fit: cover`) and the corners of the card clip it; a bare `picture` is the page's to size", source: "behavior[0] · slots[media]", testable: true, stories: ["Playground"] }
  - { id: card-bld-6, section: building, title: "the variants", given: "`variant` outlined and elevated", when: "the card is rendered", then: "outlined shows the hairline border and no shadow, elevated shows the shadow and no border, and the content is laid out the same", source: "props[variant]", testable: true, stories: ["Outlined", "Elevated"], wcag: ["1.4.11"] }
  - { id: card-int-1, section: interaction, title: "the card is not a tab stop", given: "a card with a link in its title and two buttons in its footer", when: "Tab is pressed from before the card", then: "the card itself takes no focus; Tab visits the link, then the buttons, in document order", source: "a11y.keyboard · a11y.focus", testable: true, stories: ["Clickable"], wcag: ["2.1.1", "2.4.3"] }
  - { id: card-int-2, section: interaction, title: "a clickable card uses one stretched link", given: "one `a` inside the title whose `::after` covers the card", when: "the card is pressed anywhere outside the footer buttons", then: "the link is followed, including from the empty part of the footer row; the footer buttons sit above it and stay clickable; the card is never wrapped in a link or a button and renders neither itself", source: "behavior[1] · behavior[2]", testable: true, stories: ["Clickable"], wcag: ["2.5.8"] }
  - { id: card-int-3, section: interaction, title: "the focus ring is around the card", given: "a card with a stretched link and a footer button", when: "the link, and then a footer button, take focus by keyboard", then: "a double ring is drawn around the whole card while the link has keyboard focus; a footer button draws its own ring and the card draws none", source: "behavior[1] · a11y.focus", testable: true, stories: ["Clickable"], wcag: ["2.4.7", "1.4.11"] }
  - { id: card-int-4, section: interaction, title: "a clickable card answers the pointer", given: "a card with a stretched link in its title, Outlined and Elevated", when: "the pointer is over the card", then: "the Outlined border steps to `card/border/hover`; the Elevated shadow steps up to `elevation/3` and gains a 1px `card/border/hover` ring (in both modes), only where there is hover; there is no pressed state; a card with no stretched link does not react", source: "behavior[0] · ruled 2026-11-10", testable: true, stories: ["Clickable"] }
  - { id: card-a11y-1, section: accessibility, title: "article named by the title, no role in a list", given: "a card standing alone, and a card inside a list item", when: "the accessibility tree is read", then: "the standing card is an `article` named by its title heading; the card inside a list item has no role of its own and does not name itself", source: "a11y.role · a11y.accessibleName", testable: true, stories: ["Playground", "In A List"], wcag: ["1.3.1", "4.1.2"] }
  - { id: card-a11y-2, section: accessibility, title: "a name the page gives wins", given: "a card with its own `aria-label` or `aria-labelledby`", when: "it is rendered", then: "the card keeps the name the page gave it and does not replace it with the title", source: "a11y.accessibleName", testable: true, stories: ["Playground"], wcag: ["4.1.2"] }
  - { id: card-a11y-3, section: accessibility, title: "no automated violations", given: "every story in light and dark", when: "axe runs", then: "there are no violations, including colour contrast of the title and the description against the card surface", source: "a11y", testable: true, stories: ["Overview"], wcag: ["1.4.3"] }
  - { id: card-a11y-4, section: accessibility, title: "forced colours", given: "the card in Windows High Contrast", when: "it is rendered", then: "both variants keep a border in a system colour, so the shape of the card survives the loss of fills and shadows", source: "a11y", testable: true, stories: ["Overview"], wcag: ["1.4.11"] }
  - { id: card-rsp-1, section: responsive, title: "it fills its container", given: "a card in containers 320 px and 600 px wide, with a long title and an unbroken string", when: "it is rendered", then: "it fills the container, the title, the description and the body wrap an unbroken string, the media keeps 16:9, a narrow grid cell shrinks below its content and nothing makes the page scroll sideways", source: "behavior[0] · 1.4.10", testable: true, stories: ["Long Content"], wcag: ["1.4.10"] }
  - { id: card-cmp-1, section: composition, title: "one or two actions in the footer", given: "one and two `ds-button size=\"sm\"` in the footer slot", when: "the card is rendered", then: "they sit in a row `spacing/inline/sm` apart and wrap when the card is narrow", source: "slots[footer]", testable: true, stories: ["Playground", "One Action"] }
  - { id: card-cnt-1, section: content, title: "what to write", given: "a card is being written", when: "its content is reviewed", then: "the title names the thing in a few words; the description adds one useful fact; one primary action, and a second only if it is a real alternative", source: "content.note", testable: false, manual: "Editorial: no automated check can judge the words.", stories: ["Playground"] }
---

### card-bld-1 — the surface is drawn from component tokens
Given a card in each variant, in light and dark
When it is rendered
Then the background is `card/background`; outlined has a 1px `card/border` and no shadow; elevated has the `elevation/2` shadow and no border; the media box is `card/media/background`; the title is `card/title/foreground` and the description `card/description/foreground`
- source: matrix · tokens · 05 F3
- testable: true
- stories: [Overview]

### card-bld-2 — the dimensions come from tokens
Given a card with media, a title, a description, a body and a footer
When it is rendered
Then the corners are `radius/surface`, the content is padded `spacing/inset/md` on every side while the media runs edge to edge, the rows of the content are `spacing/stack/sm` apart, the title and description are `spacing/inline/xs` apart and the footer buttons are `spacing/inline/sm` apart
- source: tokens · 05 F3
- testable: true
- stories: [Playground]

### card-bld-3 — the title and the description use their text styles
Given a card with a title and a description
When it is rendered
Then the title uses `typography/heading/sm` and the description `typography/body/sm`, whatever the level of the slotted heading
- source: typography
- testable: true
- stories: [Playground]

### card-bld-4 — defaults and empty rows
Given no props given and only a title and a body
When the card is rendered
Then `variant` is `outlined`, the card fills its container, and the media, the description and the footer take no room; a slot filled or emptied later updates the layout
- source: props · slots · stateModel.booleans
- testable: true
- stories: [Without Media]

### card-bld-5 — the media is 16:9 and clipped to the corners
Given an `img`, a `video`, and a `picture` whose `img` the page sizes (the docs say how), in the media slot
When the card is rendered
Then the media box is 16:9 whatever the size of the file, the media covers it (`object-fit: cover`) and the corners of the card clip it; a bare `picture` is the page's to size
- source: behavior[0] · slots[media]
- testable: true
- stories: [Playground]

### card-bld-6 — the variants
Given `variant` outlined and elevated
When the card is rendered
Then outlined shows the hairline border and no shadow, elevated shows the shadow and no border, and the content is laid out the same
- source: props[variant]
- testable: true
- stories: [Outlined, Elevated]
- wcag: 1.4.11

### card-int-1 — the card is not a tab stop
Given a card with a link in its title and two buttons in its footer
When Tab is pressed from before the card
Then the card itself takes no focus; Tab visits the link, then the buttons, in document order
- source: a11y.keyboard · a11y.focus
- testable: true
- stories: [Clickable]
- wcag: 2.1.1, 2.4.3

### card-int-2 — a clickable card uses one stretched link
Given one `a` inside the title whose `::after` covers the card
When the card is pressed anywhere outside the footer buttons
Then the link is followed, including from the empty part of the footer row; the footer buttons sit above it and stay clickable; the card is never wrapped in a link or a button and renders neither itself
- source: behavior[1] · behavior[2]
- testable: true
- stories: [Clickable]
- wcag: 2.5.8

### card-int-3 — the focus ring is around the card
Given a card with a stretched link and a footer button
When the link, and then a footer button, take focus by keyboard
Then a double ring is drawn around the whole card while the link has keyboard focus; a footer button draws its own ring and the card draws none
- source: behavior[1] · a11y.focus
- testable: true
- stories: [Clickable]
- wcag: 2.4.7, 1.4.11

### card-int-4 — a clickable card answers the pointer
Given a card with a stretched link in its title, Outlined and Elevated
When the pointer is over the card
Then the Outlined border steps to `card/border/hover`; the Elevated shadow steps up to `elevation/3` and gains a 1px `card/border/hover` ring (in both modes), only where there is hover; there is no pressed state; a card with no stretched link does not react
- source: behavior[0] · ruled 2026-11-10
- testable: true
- stories: [Clickable]

### card-a11y-1 — article named by the title, no role in a list
Given a card standing alone, and a card inside a list item
When the accessibility tree is read
Then the standing card is an `article` named by its title heading; the card inside a list item has no role of its own and does not name itself
- source: a11y.role · a11y.accessibleName
- testable: true
- stories: [Playground, In A List]
- wcag: 1.3.1, 4.1.2

### card-a11y-2 — a name the page gives wins
Given a card with its own `aria-label` or `aria-labelledby`
When it is rendered
Then the card keeps the name the page gave it and does not replace it with the title
- source: a11y.accessibleName
- testable: true
- stories: [Playground]
- wcag: 4.1.2

### card-a11y-3 — no automated violations
Given every story in light and dark
When axe runs
Then there are no violations, including colour contrast of the title and the description against the card surface
- source: a11y
- testable: true
- stories: [Overview]
- wcag: 1.4.3

### card-a11y-4 — forced colours
Given the card in Windows High Contrast
When it is rendered
Then both variants keep a border in a system colour, so the shape of the card survives the loss of fills and shadows
- source: a11y
- testable: true
- stories: [Overview]
- wcag: 1.4.11

### card-rsp-1 — it fills its container
Given a card in containers 320 px and 600 px wide, with a long title and an unbroken string
When it is rendered
Then it fills the container, the title, the description and the body wrap an unbroken string, the media keeps 16:9, a narrow grid cell shrinks below its content and nothing makes the page scroll sideways
- source: behavior[0] · 1.4.10
- testable: true
- stories: [Long Content]
- wcag: 1.4.10

### card-cmp-1 — one or two actions in the footer
Given one and two `ds-button size="sm"` in the footer slot
When the card is rendered
Then they sit in a row `spacing/inline/sm` apart and wrap when the card is narrow
- source: slots[footer]
- testable: true
- stories: [Playground, One Action]

### card-cnt-1 — what to write
Given a card is being written
When its content is reviewed
Then the title names the thing in a few words; the description adds one useful fact; one primary action, and a second only if it is a real alternative
- source: content.note
- testable: false
- manual: Editorial: no automated check can judge the words.
- stories: [Playground]
