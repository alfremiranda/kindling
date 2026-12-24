---
component: avatar
spec: avatar.spec.json
specVersion: 0.3.0
generated: "2026-12-11"
sections: [building, interaction, transition, responsive, accessibility, content, composition]
counts: { total: 16, testable: 16, manual: 0 }
criteria:
  - { id: avatar-bld-1, section: building, title: "the surface is drawn from component tokens", given: "an avatar of each type, in light and dark", when: "it is rendered", then: "the box is `avatar/background` with a 1 px `avatar/border` hairline over it, the initials and the icon are `avatar/foreground`; the status dot is `avatar/status/online`, `away`, `busy` or `offline` with a `size/border/strong` ring in `avatar/status/ring`", source: "matrix · tokens · 05 F3", testable: true, stories: ["Overview"] }
  - { id: avatar-bld-2, section: building, title: "the dimensions come from tokens", given: "avatars at xs, sm, md and lg, as a circle and as a square", when: "they are rendered", then: "the box is `size/component/xs`, `sm`, `md` and `lg` (24, 32, 40, 48) square; a circle is `radius/full` and a square `radius/control`; the icon is `size/icon/sm`, `sm`, `md`, `lg`; the status dot is `avatar/status/size-xs` to `size-lg` (6, 8, 12, 16) wide, on the bottom corner at the end", source: "tokens · 05 F3", testable: true, stories: ["Sizes"] }
  - { id: avatar-bld-3, section: building, title: "the initials use their text style", given: "avatars at each size with initials", when: "they are rendered", then: "the initials use `typography/label/sm` at xs and sm, `typography/label/md` at md and `typography/heading/sm` at lg, in px: they scale with the box and not with text zoom, so a larger root font does not clip them", source: "typography", testable: true, stories: ["Sizes"] }
  - { id: avatar-bld-4, section: building, title: "what the avatar shows is derived", given: "no `src` and no name, a name, `initials` and a name, a `src` that loads and a `src` that fails or is still loading", when: "each is rendered", then: "the icon (the user glyph) shows with no name; the initials show with a name (the first letters of its first and last word in capitals, one letter at xs; one letter for a single word); `initials` overrides them; the image shows once it has loaded and the initials stay until then and when it fails; nothing shifts when the image arrives", source: "props · stateModel.precedence", testable: true, stories: ["Types"] }
  - { id: avatar-bld-5, section: building, title: "the image", given: "a `src`", when: "it is rendered", then: "the image covers the box, is clipped to the circle or the corners, is loaded lazily and decoded asynchronously, and has an empty `alt` because the avatar carries the name", source: "behavior[0] · parts[image]", testable: true, stories: ["Types"], wcag: ["1.1.1"] }
  - { id: avatar-bld-6, section: building, title: "the status dot", given: "`status` online, away, busy and offline, and none", when: "it is rendered", then: "each draws a dot in its colour with a ring; `none` draws nothing; right-to-left moves the dot to the bottom-left", source: "props[status] · behavior[1]", testable: true, stories: ["Status"] }
  - { id: avatar-a11y-1, section: accessibility, title: "the name", given: "an avatar with a name, with a name and a status, with a status only and with nothing", when: "the accessibility tree is read", then: "it is an `img` named \"Alfredo Miranda\", \"Alfredo Miranda, online\", \"online\" and \"Avatar\"; the dot, the initials and the icon are hidden from assistive technology, so the status is in the name and never only a colour", source: "a11y.name · 1.4.1", testable: true, stories: ["Status"], wcag: ["1.1.1", "1.4.1"] }
  - { id: avatar-a11y-2, section: accessibility, title: "decorative", given: "`decorative`", when: "it is rendered", then: "it is hidden from assistive technology and has no role or name, because the name is next to it", source: "props[decorative]", testable: true, stories: ["Decorative"], wcag: ["1.1.1"] }
  - { id: avatar-a11y-3, section: accessibility, title: "it is not focusable", given: "an avatar", when: "Tab is pressed", then: "it is never a tab stop; to make it do something it is wrapped in a link or a button", source: "a11y.focus", testable: true, stories: ["Playground"], wcag: ["2.1.1"] }
  - { id: avatar-a11y-4, section: accessibility, title: "contrast", given: "initials in light and dark; the status dot against the page", when: "they are measured", then: "the initials are at least 4.5:1 on `avatar/background`; the status dot (with its ring) is at least 3:1 against the page", source: "a11y.contrast", testable: true, stories: ["Overview"], wcag: ["1.4.3", "1.4.11"] }
  - { id: avatar-a11y-5, section: accessibility, title: "no automated violations and forced colours", given: "every story in light and dark, and in Windows High Contrast", when: "axe runs and the avatars are rendered", then: "there are no violations; in forced colours the avatar keeps a border and the dot a system colour", source: "a11y", testable: true, stories: ["Overview"], wcag: ["1.4.3", "1.4.11"] }
  - { id: avatar-cmp-1, section: composition, title: "a group", given: "an avatar group of six at each size with `max` 4", when: "it is rendered", then: "four avatars show and a \"+2\" tile after them; each avatar overlaps the one before it by `avatar/group/overlap-<size>`, has a `size/border/strong` ring in `avatar/group/ring`, and the first is on top; the group sets `size` on every avatar", source: "group", testable: true, stories: ["Group"] }
  - { id: avatar-cmp-4, section: composition, title: "a group takes direct children only", given: "an `ds-avatar` wrapped in a link inside a group", when: "it is rendered", then: "it is not part of the group (no overlap, ring or +N tile); this is documented", source: "group · ruled 2026-11-10", testable: true, stories: ["Group"] }
  - { id: avatar-cmp-2, section: composition, title: "a group as a list", given: "an avatar group", when: "the accessibility tree is read", then: "it is a `list`, each avatar a `listitem` holding an `img` that carries its name (an image avatar too), and the tile a `listitem` named \"2 more\"", source: "group.roles", testable: true, stories: ["Group"], wcag: ["1.3.1"] }
  - { id: avatar-cmp-3, section: composition, title: "a group in right-to-left", given: "an avatar group in a right-to-left page", when: "it is rendered", then: "the stack overlaps from the right and the first avatar is still on top", source: "group.overlap · behavior[1]", testable: true, stories: ["Group"], wcag: ["1.3.2"] }
  - { id: avatar-rsp-1, section: responsive, title: "it never shrinks", given: "an avatar in a narrow flex row with a long neighbour", when: "it is rendered", then: "it keeps its size", source: "behavior", testable: true, stories: ["Playground"], wcag: ["1.4.10"] }
---

### avatar-bld-1 — the surface is drawn from component tokens
Given an avatar of each type, in light and dark
When it is rendered
Then the box is `avatar/background` with a 1 px `avatar/border` hairline over it, the initials and the icon are `avatar/foreground`; the status dot is `avatar/status/online`, `away`, `busy` or `offline` with a `size/border/strong` ring in `avatar/status/ring`
- source: matrix · tokens · 05 F3
- testable: true
- stories: [Overview]

### avatar-bld-2 — the dimensions come from tokens
Given avatars at xs, sm, md and lg, as a circle and as a square
When they are rendered
Then the box is `size/component/xs`, `sm`, `md` and `lg` (24, 32, 40, 48) square; a circle is `radius/full` and a square `radius/control`; the icon is `size/icon/sm`, `sm`, `md`, `lg`; the status dot is `avatar/status/size-xs` to `size-lg` (6, 8, 12, 16) wide, on the bottom corner at the end
- source: tokens · 05 F3
- testable: true
- stories: [Sizes]

### avatar-bld-3 — the initials use their text style
Given avatars at each size with initials
When they are rendered
Then the initials use `typography/label/sm` at xs and sm, `typography/label/md` at md and `typography/heading/sm` at lg, in px: they scale with the box and not with text zoom, so a larger root font does not clip them
- source: typography
- testable: true
- stories: [Sizes]

### avatar-bld-4 — what the avatar shows is derived
Given no `src` and no name, a name, `initials` and a name, a `src` that loads and a `src` that fails or is still loading
When each is rendered
Then the icon (the user glyph) shows with no name; the initials show with a name (the first letters of its first and last word in capitals, one letter at xs; one letter for a single word); `initials` overrides them; the image shows once it has loaded and the initials stay until then and when it fails; nothing shifts when the image arrives
- source: props · stateModel.precedence
- testable: true
- stories: [Types]

### avatar-bld-5 — the image
Given a `src`
When it is rendered
Then the image covers the box, is clipped to the circle or the corners, is loaded lazily and decoded asynchronously, and has an empty `alt` because the avatar carries the name
- source: behavior[0] · parts[image]
- testable: true
- stories: [Types]
- wcag: 1.1.1

### avatar-bld-6 — the status dot
Given `status` online, away, busy and offline, and none
When it is rendered
Then each draws a dot in its colour with a ring; `none` draws nothing; right-to-left moves the dot to the bottom-left
- source: props[status] · behavior[1]
- testable: true
- stories: [Status]

### avatar-a11y-1 — the name
Given an avatar with a name, with a name and a status, with a status only and with nothing
When the accessibility tree is read
Then it is an `img` named "Alfredo Miranda", "Alfredo Miranda, online", "online" and "Avatar"; the dot, the initials and the icon are hidden from assistive technology, so the status is in the name and never only a colour
- source: a11y.name · 1.4.1
- testable: true
- stories: [Status]
- wcag: 1.1.1, 1.4.1

### avatar-a11y-2 — decorative
Given `decorative`
When it is rendered
Then it is hidden from assistive technology and has no role or name, because the name is next to it
- source: props[decorative]
- testable: true
- stories: [Decorative]
- wcag: 1.1.1

### avatar-a11y-3 — it is not focusable
Given an avatar
When Tab is pressed
Then it is never a tab stop; to make it do something it is wrapped in a link or a button
- source: a11y.focus
- testable: true
- stories: [Playground]
- wcag: 2.1.1

### avatar-a11y-4 — contrast
Given initials in light and dark; the status dot against the page
When they are measured
Then the initials are at least 4.5:1 on `avatar/background`; the status dot (with its ring) is at least 3:1 against the page
- source: a11y.contrast
- testable: true
- stories: [Overview]
- wcag: 1.4.3, 1.4.11

### avatar-a11y-5 — no automated violations and forced colours
Given every story in light and dark, and in Windows High Contrast
When axe runs and the avatars are rendered
Then there are no violations; in forced colours the avatar keeps a border and the dot a system colour
- source: a11y
- testable: true
- stories: [Overview]
- wcag: 1.4.3, 1.4.11

### avatar-cmp-1 — a group
Given an avatar group of six at each size with `max` 4
When it is rendered
Then four avatars show and a "+2" tile after them; each avatar overlaps the one before it by `avatar/group/overlap-<size>`, has a `size/border/strong` ring in `avatar/group/ring`, and the first is on top; the group sets `size` on every avatar
- source: group
- testable: true
- stories: [Group]

### avatar-cmp-4 — a group takes direct children only
Given an `ds-avatar` wrapped in a link inside a group
When it is rendered
Then it is not part of the group (no overlap, ring or +N tile); this is documented
- source: group · ruled 2026-11-10
- testable: true
- stories: [Group]

### avatar-cmp-2 — a group as a list
Given an avatar group
When the accessibility tree is read
Then it is a `list`, each avatar a `listitem` holding an `img` that carries its name (an image avatar too), and the tile a `listitem` named "2 more"
- source: group.roles
- testable: true
- stories: [Group]
- wcag: 1.3.1

### avatar-cmp-3 — a group in right-to-left
Given an avatar group in a right-to-left page
When it is rendered
Then the stack overlaps from the right and the first avatar is still on top
- source: group.overlap · behavior[1]
- testable: true
- stories: [Group]
- wcag: 1.3.2

### avatar-rsp-1 — it never shrinks
Given an avatar in a narrow flex row with a long neighbour
When it is rendered
Then it keeps its size
- source: behavior
- testable: true
- stories: [Playground]
- wcag: 1.4.10
