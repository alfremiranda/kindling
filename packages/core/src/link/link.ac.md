---
component: link
spec: link.spec.json
specVersion: 0.2.0
generated: "2026-12-02"
sections: [building, interaction, transition, responsive, accessibility, content, composition]
counts: { total: 16, testable: 15, manual: 1 }
criteria:
  - { id: link-bld-1, section: building, title: "the colours come from component tokens", given: "an inline and a standalone link, in light and dark", when: "they are rendered, hovered and focused", then: "the text is `link/foreground/default` and `link/foreground/hover` on hover; the focus ring is `color/action/primary/focus`; visited and active have no style of their own", source: "tokens · 05 F3", testable: true, stories: ["Overview"] }
  - { id: link-bld-2, section: building, title: "the text style", given: "an inline link in a paragraph, and standalone links at md and sm", when: "they are rendered", then: "the inline link inherits the surrounding font; standalone md uses `typography/label/md` and sm `typography/label/sm`", source: "typography", testable: true, stories: ["Standalone", "Inline"] }
  - { id: link-bld-3, section: building, title: "the underline", given: "inline and standalone links, at rest and hovered", when: "they are rendered", then: "an inline link is underlined at rest (`size/border/default` thick, 3 px below the text) and thicker on hover (`size/border/strong`), so colour alone never marks it; a standalone link has no underline at rest and gets one on hover and on keyboard focus", source: "a11y.inText · flags[raw-decoration]", testable: true, stories: ["Inline", "Standalone"], wcag: ["1.4.1"] }
  - { id: link-bld-4, section: building, title: "defaults, and no href", given: "no props given, then no href", when: "the link is rendered", then: "`variant` is `inline`, `size` is `md`; with an `href` it is a real `<a>` in the shadow root; with none it renders its text as plain text and is not a link", source: "props", testable: true, stories: ["Playground"] }
  - { id: link-bld-5, section: building, title: "an external link", given: "`external`", when: "it is rendered", then: "it opens in a new tab with `rel=\"noopener\"`, shows the external-link icon at `size/icon/sm` (not underlined), and adds the hidden words `(opens in a new tab)` to its name (the words are `external-label`, default `opens in a new tab`, drawn in brackets)", source: "props[external]", testable: true, stories: ["External"], wcag: ["3.2.5"] }
  - { id: link-bld-6, section: building, title: "an icon of your own", given: "a `ds-icon` in the `icon` slot", when: "it is rendered", then: "the icon shows after the text at `size/icon/sm`, `spacing/inline/xs` from it, aria-hidden and not underlined; with no icon the slot takes no room", source: "slots[icon]", testable: true, stories: ["With Icon"] }
  - { id: link-int-1, section: interaction, title: "it follows the link", given: "a link is clicked, or focused and Enter is pressed", when: "it is activated", then: "the browser follows the href (the native anchor does it); Space does not follow it", source: "a11y.keyboard", testable: true, stories: ["Playground"], wcag: ["2.1.1"] }
  - { id: link-int-2, section: interaction, title: "download", given: "`download` with a file name and with an empty value", when: "the link is rendered", then: "the native anchor has `download` with that name, or an empty one, and none when `download` is not set", source: "props[download]", testable: true, stories: ["Playground"] }
  - { id: link-int-3, section: interaction, title: "focus", given: "Tab is pressed", when: "the link has focus", then: "the native anchor takes focus (the host delegates it), a 3 px double ring is drawn for keyboard focus only, and a mouse press draws none", source: "a11y.focus", testable: true, stories: ["Playground"], wcag: ["2.4.7"] }
  - { id: link-a11y-1, section: accessibility, title: "role and name", given: "a link with text, an external link, and a link with no href", when: "the accessibility tree is read", then: "the first is a `link` named by its text; the external one is named by its text and the hidden words; the one with no href is not a link", source: "a11y.name · a11y.role", testable: true, stories: ["External"], wcag: ["2.4.4", "4.1.2"] }
  - { id: link-a11y-2, section: accessibility, title: "no automated violations", given: "every story in light and dark", when: "axe runs", then: "there are no violations, including the contrast of the text against the page", source: "a11y", testable: true, stories: ["Overview"], wcag: ["1.4.3"] }
  - { id: link-a11y-3, section: accessibility, title: "forced colours", given: "links in Windows High Contrast", when: "they are rendered", then: "the text takes `LinkText` and stays underlined (inline) and the ring takes `Highlight`", source: "a11y", testable: true, stories: ["Overview"], wcag: ["1.4.11"] }
  - { id: link-a11y-4, section: accessibility, title: "a link that wraps", given: "an inline link long enough to wrap onto three lines", when: "it is focused by keyboard and hovered", then: "the underline is drawn on every line and the ring follows each line (`box-decoration-break: clone`)", source: "a11y.focus.ring", testable: true, stories: ["Inline"], wcag: ["2.4.7", "1.4.10"] }
  - { id: link-a11y-5, section: accessibility, title: "target size", given: "a standalone link in a list", when: "it is measured", then: "it is at least 24 px tall; an inline link is exempt (the inline exception of 2.5.8)", source: "a11y.targetSize", testable: true, stories: ["Standalone"], wcag: ["2.5.8"] }
  - { id: link-rsp-1, section: responsive, title: "it wraps in running text", given: "an inline link in a 280 px paragraph, and an unbroken URL as its text", when: "it is rendered", then: "it wraps with the text and an unbroken string breaks rather than overflowing; nothing makes the page scroll sideways", source: "1.4.10", testable: true, stories: ["Inline"], wcag: ["1.4.10"] }
  - { id: link-cnt-1, section: content, title: "what to write", given: "a link is being written", when: "its text is reviewed", then: "it names the destination (\"billing settings\", \"View all invoices\"), never \"click here\" or a bare URL in running text", source: "content.note", testable: false, manual: "Editorial: no automated check can judge the words.", stories: ["Playground"] }
---

### link-bld-1 — the colours come from component tokens
Given an inline and a standalone link, in light and dark
When they are rendered, hovered and focused
Then the text is `link/foreground/default` and `link/foreground/hover` on hover; the focus ring is `color/action/primary/focus`; visited and active have no style of their own
- source: tokens · 05 F3
- testable: true
- stories: [Overview]

### link-bld-2 — the text style
Given an inline link in a paragraph, and standalone links at md and sm
When they are rendered
Then the inline link inherits the surrounding font; standalone md uses `typography/label/md` and sm `typography/label/sm`
- source: typography
- testable: true
- stories: [Standalone, Inline]

### link-bld-3 — the underline
Given inline and standalone links, at rest and hovered
When they are rendered
Then an inline link is underlined at rest (`size/border/default` thick, 3 px below the text) and thicker on hover (`size/border/strong`), so colour alone never marks it; a standalone link has no underline at rest and gets one on hover and on keyboard focus
- source: a11y.inText · flags[raw-decoration]
- testable: true
- stories: [Inline, Standalone]
- wcag: 1.4.1

### link-bld-4 — defaults, and no href
Given no props given, then no href
When the link is rendered
Then `variant` is `inline`, `size` is `md`; with an `href` it is a real `<a>` in the shadow root; with none it renders its text as plain text and is not a link
- source: props
- testable: true
- stories: [Playground]

### link-bld-5 — an external link
Given `external`
When it is rendered
Then it opens in a new tab with `rel="noopener"`, shows the external-link icon at `size/icon/sm` (not underlined), and adds the hidden words `(opens in a new tab)` to its name (the words are `external-label`, default `opens in a new tab`, drawn in brackets)
- source: props[external]
- testable: true
- stories: [External]
- wcag: 3.2.5

### link-bld-6 — an icon of your own
Given a `ds-icon` in the `icon` slot
When it is rendered
Then the icon shows after the text at `size/icon/sm`, `spacing/inline/xs` from it, aria-hidden and not underlined; with no icon the slot takes no room
- source: slots[icon]
- testable: true
- stories: [With Icon]

### link-int-1 — it follows the link
Given a link is clicked, or focused and Enter is pressed
When it is activated
Then the browser follows the href (the native anchor does it); Space does not follow it
- source: a11y.keyboard
- testable: true
- stories: [Playground]
- wcag: 2.1.1

### link-int-2 — download
Given `download` with a file name and with an empty value
When the link is rendered
Then the native anchor has `download` with that name, or an empty one, and none when `download` is not set
- source: props[download]
- testable: true
- stories: [Playground]

### link-int-3 — focus
Given Tab is pressed
When the link has focus
Then the native anchor takes focus (the host delegates it), a 3 px double ring is drawn for keyboard focus only, and a mouse press draws none
- source: a11y.focus
- testable: true
- stories: [Playground]
- wcag: 2.4.7

### link-a11y-1 — role and name
Given a link with text, an external link, and a link with no href
When the accessibility tree is read
Then the first is a `link` named by its text; the external one is named by its text and the hidden words; the one with no href is not a link
- source: a11y.name · a11y.role
- testable: true
- stories: [External]
- wcag: 2.4.4, 4.1.2

### link-a11y-2 — no automated violations
Given every story in light and dark
When axe runs
Then there are no violations, including the contrast of the text against the page
- source: a11y
- testable: true
- stories: [Overview]
- wcag: 1.4.3

### link-a11y-3 — forced colours
Given links in Windows High Contrast
When they are rendered
Then the text takes `LinkText` and stays underlined (inline) and the ring takes `Highlight`
- source: a11y
- testable: true
- stories: [Overview]
- wcag: 1.4.11

### link-a11y-4 — a link that wraps
Given an inline link long enough to wrap onto three lines
When it is focused by keyboard and hovered
Then the underline is drawn on every line and the ring follows each line (`box-decoration-break: clone`)
- source: a11y.focus.ring
- testable: true
- stories: [Inline]
- wcag: 2.4.7, 1.4.10

### link-a11y-5 — target size
Given a standalone link in a list
When it is measured
Then it is at least 24 px tall; an inline link is exempt (the inline exception of 2.5.8)
- source: a11y.targetSize
- testable: true
- stories: [Standalone]
- wcag: 2.5.8

### link-rsp-1 — it wraps in running text
Given an inline link in a 280 px paragraph, and an unbroken URL as its text
When it is rendered
Then it wraps with the text and an unbroken string breaks rather than overflowing; nothing makes the page scroll sideways
- source: 1.4.10
- testable: true
- stories: [Inline]
- wcag: 1.4.10

### link-cnt-1 — what to write
Given a link is being written
When its text is reviewed
Then it names the destination ("billing settings", "View all invoices"), never "click here" or a bare URL in running text
- source: content.note
- testable: false
- manual: Editorial: no automated check can judge the words.
- stories: [Playground]
