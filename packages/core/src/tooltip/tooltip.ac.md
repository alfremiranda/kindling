---
component: tooltip
spec: tooltip.spec.json
specVersion: 0.3.0
generated: "2026-12-02"
sections: [building, interaction, transition, responsive, accessibility, content, composition]
counts: { total: 27, testable: 25, manual: 2 }
criteria:
  - { id: tooltip-bld-1, section: building, title: "the bubble uses component tokens", given: "a tooltip, in light and dark", when: "it is open", then: "the background is `tooltip/background` and the text `tooltip/foreground` (the inverse pair, so it flips with the mode), the radius `radius/indicator`, the padding `spacing/inline/xs` by `spacing/inline/sm`, the shadow `elevation/2`", source: "tokens · 05 F3", testable: true, stories: ["Overview"], wcag: ["1.4.3"] }
  - { id: tooltip-bld-2, section: building, title: "the text style and width", given: "a short and a long label", when: "the tooltip is open", then: "the text is `typography/body/sm`; the bubble is at most `tooltip/max-width` wide, applied in rem (15rem, 240 px at 16 px) so it grows with the text size, and a longer label wraps inside it", source: "typography · tokens", testable: true, stories: ["Playground"], wcag: ["1.4.10"] }
  - { id: tooltip-bld-3, section: building, title: "placement", given: "`placement` top, bottom, start and end", when: "the tooltip is open next to a trigger", then: "the bubble sits on that side of the trigger, centred on it, with the arrow pointing at the trigger; `tooltip/offset` (8 px) is measured from the trigger edge to the arrow tip, so the bubble edge is 8 + 5 px away (8 px with no arrow)", source: "props[placement]", testable: true, stories: ["Placement"] }
  - { id: tooltip-bld-4, section: building, title: "the arrow", given: "`arrow` on, then off", when: "the tooltip is open", then: "the arrow is shown by default, points at the trigger on every placement and is aria-hidden; with `arrow` off the bubble has none", source: "props[arrow]", testable: true, stories: ["Without Arrow"] }
  - { id: tooltip-bld-5, section: building, title: "it stays in view", given: "a trigger at the top edge, at the bottom edge and at the side edge of the viewport", when: "the tooltip is open with its preferred placement", then: "it flips to the opposite side when there is no room; when neither side of its own axis has room it goes above (or below) the trigger instead of onto it; then it shifts along the edge, and never leaves the viewport; the arrow keeps pointing at the trigger", source: "stateModel.precedence", testable: true, stories: ["Near The Edge"], wcag: ["1.4.13"] }
  - { id: tooltip-bld-6, section: building, title: "top layer", given: "a trigger inside an `overflow: hidden` container", when: "the tooltip is open", then: "the bubble is drawn in the top layer (`popover=\"manual\"`), so no ancestor clips it", source: "behavior", testable: true, stories: ["Near The Edge"] }
  - { id: tooltip-bld-7, section: building, title: "the label is plain text", given: "a link, a button or an element in the default slot", when: "the tooltip is rendered", then: "it is documented as plain text only; the bubble never takes focus and its text is read as one string", source: "slots[default]", testable: false, manual: "Editorial: the slot accepts any node, the rule is documented and checked in review.", stories: ["Playground"] }
  - { id: tooltip-int-1, section: interaction, title: "hover opens after a delay", given: "the pointer enters the trigger", when: "500 ms pass", then: "the tooltip opens after 500 ms, not before, and closes when the pointer leaves the trigger and the tooltip", source: "behavior", testable: true, stories: ["Playground"], wcag: ["1.4.13"] }
  - { id: tooltip-int-2, section: interaction, title: "no delay after another tooltip", given: "a tooltip closed less than 300 ms ago", when: "the pointer enters another trigger", then: "the second tooltip opens at once; after 300 ms the delay is back", source: "behavior", testable: true, stories: ["Overview"] }
  - { id: tooltip-int-3, section: interaction, title: "focus opens at once", given: "the trigger is focused with the keyboard (focus-visible)", when: "focus lands", then: "the tooltip opens at once, with no delay; a mouse press that focuses the trigger does not open it by focus alone", source: "behavior · a11y.keyboard", testable: true, stories: ["Playground"], wcag: ["1.4.13"] }
  - { id: tooltip-int-4, section: interaction, title: "hoverable", given: "the tooltip is open from hover and the pointer moves from the trigger onto the tooltip", when: "the pointer crosses the gap", then: "the tooltip stays open (a 100 ms grace covers the gap) and closes 100 ms after the pointer leaves both", source: "behavior", testable: true, stories: ["Playground"], wcag: ["1.4.13"] }
  - { id: tooltip-int-5, section: interaction, title: "dismissible", given: "the tooltip is open and the trigger has focus", when: "Escape is pressed", then: "the tooltip closes, focus stays on the trigger and the page behind does not react to the key; it opens again on the next hover or focus", source: "a11y.keyboard", testable: true, stories: ["Playground"], wcag: ["1.4.13"] }
  - { id: tooltip-int-6, section: interaction, title: "persistent", given: "the tooltip is open", when: "time passes with the pointer still on the trigger or the focus still there", then: "it stays open until blur, mouse-out or Escape and never closes by itself, except that it closes when its trigger leaves the viewport (or the scroller that holds it) altogether, and comes back when the trigger does if the trigger still has keyboard focus, not if hover had opened it (one opened from code stays)", source: "a11y.wcag", testable: true, stories: ["Playground"], wcag: ["1.4.13"] }
  - { id: tooltip-int-7, section: interaction, title: "one at a time", given: "two triggers, each with a tooltip", when: "the second tooltip opens while the first is open", then: "the first closes: one tooltip is open at any time", source: "behavior", testable: true, stories: ["Overview"] }
  - { id: tooltip-int-8, section: interaction, title: "open from code", given: "`open` set from code, then removed", when: "the property changes", then: "the tooltip shows and hides with it, the attribute reflects, and hover or focus no longer closes a tooltip that was opened from code until `open` is removed", source: "props[open]", testable: true, stories: ["Playground"] }
  - { id: tooltip-int-9, section: interaction, title: "touch", given: "a touch press on the trigger", when: "the press ends", then: "no tooltip opens on hover (touch has none); the tooltip is never the only place an essential fact lives", source: "a11y.touch", testable: true, stories: ["Playground"] }
  - { id: tooltip-a11y-1, section: accessibility, title: "role and relationship", given: "a tooltip for a native trigger and one for a `ds-*` trigger", when: "the accessibility tree is read", then: "the tooltip is a `tooltip` with the id the trigger points at; the native trigger gets `aria-describedby` (kept next to any it already has); a `ds-*` trigger gets `ariaDescribedByElements` on its host, which it forwards to its native element", source: "a11y.relationship · behavior", testable: true, stories: ["Playground", "Icon Button"], wcag: ["4.1.2", "1.3.1"] }
  - { id: tooltip-a11y-2, section: accessibility, title: "a name for an icon-only trigger", given: "`purpose=\"label\"` on an icon-only button", when: "the accessibility tree is read", then: "the button is named by the tooltip text through `aria-labelledby` (`ariaLabelledByElements` on a `ds-*` trigger) and is not also described by it", source: "props[purpose]", testable: true, stories: ["Icon Button"], wcag: ["4.1.2", "2.5.3"] }
  - { id: tooltip-a11y-3, section: accessibility, title: "every control forwards the relationship", given: "a Button, Link, Input, Textarea, Select, Checkbox, Radio and Switch each with a tooltip", when: "the accessibility tree is read", then: "the native element inside each one is described (or named) by the tooltip, next to the description or label the control already gives itself", source: "behavior", testable: true, stories: ["Overview"], wcag: ["4.1.2"] }
  - { id: tooltip-a11y-4, section: accessibility, title: "no element reflection", given: "a browser without `ariaDescribedByElements`", when: "the tooltip is attached to a trigger", then: "the tooltip text is mirrored as `aria-description` on the trigger (fallback only) and removed with the tooltip", source: "behavior", testable: true, stories: ["Playground"], wcag: ["4.1.2"] }
  - { id: tooltip-a11y-5, section: accessibility, title: "the focus ring is never covered", given: "a focused trigger with the tooltip open on every placement", when: "the tooltip is drawn", then: "the arrow tip is `tooltip/offset` (8 px) from the trigger, more than the 6 px the focus ring reaches, and the arrow and the bubble are further still, so the ring stays fully visible and the arrow never notches it", source: "a11y.focus.ring", testable: true, stories: ["Placement"], wcag: ["2.4.11"] }
  - { id: tooltip-a11y-6, section: accessibility, title: "no automated violations", given: "every story in light and dark", when: "axe runs", then: "there are no violations, including the 15.75:1 contrast of the label on the bubble", source: "a11y", testable: true, stories: ["Overview"], wcag: ["1.4.3"] }
  - { id: tooltip-a11y-7, section: accessibility, title: "forced colours", given: "a tooltip in Windows High Contrast", when: "it is open", then: "the bubble keeps a visible `CanvasText` border and the text takes `CanvasText` on `Canvas`", source: "a11y", testable: true, stories: ["Overview"], wcag: ["1.4.11"] }
  - { id: tooltip-a11y-8, section: accessibility, title: "reduced motion", given: "`prefers-reduced-motion: reduce`", when: "the tooltip opens and closes", then: "it appears and disappears with no fade; otherwise it fades over `duration/fast`", source: "a11y.reducedMotion", testable: true, stories: ["Playground"], wcag: ["2.3.3"] }
  - { id: tooltip-rsp-1, section: responsive, title: "a narrow viewport", given: "a tooltip with a long label on a 320 px viewport", when: "it is open", then: "the bubble stays inside the viewport with a margin, wraps its text and never makes the page scroll sideways", source: "1.4.10", testable: true, stories: ["Near The Edge"], wcag: ["1.4.10"] }
  - { id: tooltip-rsp-2, section: responsive, title: "RTL", given: "the page is right-to-left", when: "placement start and end are used", then: "start is the right side and end is the left side of the trigger; top and bottom are unchanged", source: "props[placement]", testable: true, stories: ["Placement"] }
  - { id: tooltip-cnt-1, section: content, title: "what to write", given: "a tooltip is being written", when: "its text is reviewed", then: "it is a few words, sentence case, with no full stop on a fragment; it adds what the visible label does not say and never repeats it", source: "content.note", testable: false, manual: "Editorial: no automated check can judge the words.", stories: ["Playground"] }
---

### tooltip-bld-1 — the bubble uses component tokens
Given a tooltip, in light and dark
When it is open
Then the background is `tooltip/background` and the text `tooltip/foreground` (the inverse pair, so it flips with the mode), the radius `radius/indicator`, the padding `spacing/inline/xs` by `spacing/inline/sm`, the shadow `elevation/2`
- source: tokens · 05 F3
- testable: true
- stories: [Overview]
- wcag: 1.4.3

### tooltip-bld-2 — the text style and width
Given a short and a long label
When the tooltip is open
Then the text is `typography/body/sm`; the bubble is at most `tooltip/max-width` wide, applied in rem (15rem, 240 px at 16 px) so it grows with the text size, and a longer label wraps inside it
- source: typography · tokens
- testable: true
- stories: [Playground]
- wcag: 1.4.10

### tooltip-bld-3 — placement
Given `placement` top, bottom, start and end
When the tooltip is open next to a trigger
Then the bubble sits on that side of the trigger, centred on it, with the arrow pointing at the trigger; `tooltip/offset` (8 px) is measured from the trigger edge to the arrow tip, so the bubble edge is 8 + 5 px away (8 px with no arrow)
- source: props[placement]
- testable: true
- stories: [Placement]

### tooltip-bld-4 — the arrow
Given `arrow` on, then off
When the tooltip is open
Then the arrow is shown by default, points at the trigger on every placement and is aria-hidden; with `arrow` off the bubble has none
- source: props[arrow]
- testable: true
- stories: [Without Arrow]

### tooltip-bld-5 — it stays in view
Given a trigger at the top edge, at the bottom edge and at the side edge of the viewport
When the tooltip is open with its preferred placement
Then it flips to the opposite side when there is no room; when neither side of its own axis has room it goes above (or below) the trigger instead of onto it; then it shifts along the edge, and never leaves the viewport; the arrow keeps pointing at the trigger
- source: stateModel.precedence
- testable: true
- stories: [Near The Edge]
- wcag: 1.4.13

### tooltip-bld-6 — top layer
Given a trigger inside an `overflow: hidden` container
When the tooltip is open
Then the bubble is drawn in the top layer (`popover="manual"`), so no ancestor clips it
- source: behavior
- testable: true
- stories: [Near The Edge]

### tooltip-bld-7 — the label is plain text
Given a link, a button or an element in the default slot
When the tooltip is rendered
Then it is documented as plain text only; the bubble never takes focus and its text is read as one string
- source: slots[default]
- testable: false
- manual: Editorial: the slot accepts any node, the rule is documented and checked in review.
- stories: [Playground]

### tooltip-int-1 — hover opens after a delay
Given the pointer enters the trigger
When 500 ms pass
Then the tooltip opens after 500 ms, not before, and closes when the pointer leaves the trigger and the tooltip
- source: behavior
- testable: true
- stories: [Playground]
- wcag: 1.4.13

### tooltip-int-2 — no delay after another tooltip
Given a tooltip closed less than 300 ms ago
When the pointer enters another trigger
Then the second tooltip opens at once; after 300 ms the delay is back
- source: behavior
- testable: true
- stories: [Overview]

### tooltip-int-3 — focus opens at once
Given the trigger is focused with the keyboard (focus-visible)
When focus lands
Then the tooltip opens at once, with no delay; a mouse press that focuses the trigger does not open it by focus alone
- source: behavior · a11y.keyboard
- testable: true
- stories: [Playground]
- wcag: 1.4.13

### tooltip-int-4 — hoverable
Given the tooltip is open from hover and the pointer moves from the trigger onto the tooltip
When the pointer crosses the gap
Then the tooltip stays open (a 100 ms grace covers the gap) and closes 100 ms after the pointer leaves both
- source: behavior
- testable: true
- stories: [Playground]
- wcag: 1.4.13

### tooltip-int-5 — dismissible
Given the tooltip is open and the trigger has focus
When Escape is pressed
Then the tooltip closes, focus stays on the trigger and the page behind does not react to the key; it opens again on the next hover or focus
- source: a11y.keyboard
- testable: true
- stories: [Playground]
- wcag: 1.4.13

### tooltip-int-6 — persistent
Given the tooltip is open
When time passes with the pointer still on the trigger or the focus still there
Then it stays open until blur, mouse-out or Escape and never closes by itself, except that it closes when its trigger leaves the viewport (or the scroller that holds it) altogether, and comes back when the trigger does if the trigger still has keyboard focus, not if hover had opened it (one opened from code stays)
- source: a11y.wcag
- testable: true
- stories: [Playground]
- wcag: 1.4.13

### tooltip-int-7 — one at a time
Given two triggers, each with a tooltip
When the second tooltip opens while the first is open
Then the first closes: one tooltip is open at any time
- source: behavior
- testable: true
- stories: [Overview]

### tooltip-int-8 — open from code
Given `open` set from code, then removed
When the property changes
Then the tooltip shows and hides with it, the attribute reflects, and hover or focus no longer closes a tooltip that was opened from code until `open` is removed
- source: props[open]
- testable: true
- stories: [Playground]

### tooltip-int-9 — touch
Given a touch press on the trigger
When the press ends
Then no tooltip opens on hover (touch has none); the tooltip is never the only place an essential fact lives
- source: a11y.touch
- testable: true
- stories: [Playground]

### tooltip-a11y-1 — role and relationship
Given a tooltip for a native trigger and one for a `ds-*` trigger
When the accessibility tree is read
Then the tooltip is a `tooltip` with the id the trigger points at; the native trigger gets `aria-describedby` (kept next to any it already has); a `ds-*` trigger gets `ariaDescribedByElements` on its host, which it forwards to its native element
- source: a11y.relationship · behavior
- testable: true
- stories: [Playground, Icon Button]
- wcag: 4.1.2, 1.3.1

### tooltip-a11y-2 — a name for an icon-only trigger
Given `purpose="label"` on an icon-only button
When the accessibility tree is read
Then the button is named by the tooltip text through `aria-labelledby` (`ariaLabelledByElements` on a `ds-*` trigger) and is not also described by it
- source: props[purpose]
- testable: true
- stories: [Icon Button]
- wcag: 4.1.2, 2.5.3

### tooltip-a11y-3 — every control forwards the relationship
Given a Button, Link, Input, Textarea, Select, Checkbox, Radio and Switch each with a tooltip
When the accessibility tree is read
Then the native element inside each one is described (or named) by the tooltip, next to the description or label the control already gives itself
- source: behavior
- testable: true
- stories: [Overview]
- wcag: 4.1.2

### tooltip-a11y-4 — no element reflection
Given a browser without `ariaDescribedByElements`
When the tooltip is attached to a trigger
Then the tooltip text is mirrored as `aria-description` on the trigger (fallback only) and removed with the tooltip
- source: behavior
- testable: true
- stories: [Playground]
- wcag: 4.1.2

### tooltip-a11y-5 — the focus ring is never covered
Given a focused trigger with the tooltip open on every placement
When the tooltip is drawn
Then the arrow tip is `tooltip/offset` (8 px) from the trigger, more than the 6 px the focus ring reaches, and the arrow and the bubble are further still, so the ring stays fully visible and the arrow never notches it
- source: a11y.focus.ring
- testable: true
- stories: [Placement]
- wcag: 2.4.11

### tooltip-a11y-6 — no automated violations
Given every story in light and dark
When axe runs
Then there are no violations, including the 15.75:1 contrast of the label on the bubble
- source: a11y
- testable: true
- stories: [Overview]
- wcag: 1.4.3

### tooltip-a11y-7 — forced colours
Given a tooltip in Windows High Contrast
When it is open
Then the bubble keeps a visible `CanvasText` border and the text takes `CanvasText` on `Canvas`
- source: a11y
- testable: true
- stories: [Overview]
- wcag: 1.4.11

### tooltip-a11y-8 — reduced motion
Given `prefers-reduced-motion: reduce`
When the tooltip opens and closes
Then it appears and disappears with no fade; otherwise it fades over `duration/fast`
- source: a11y.reducedMotion
- testable: true
- stories: [Playground]
- wcag: 2.3.3

### tooltip-rsp-1 — a narrow viewport
Given a tooltip with a long label on a 320 px viewport
When it is open
Then the bubble stays inside the viewport with a margin, wraps its text and never makes the page scroll sideways
- source: 1.4.10
- testable: true
- stories: [Near The Edge]
- wcag: 1.4.10

### tooltip-rsp-2 — RTL
Given the page is right-to-left
When placement start and end are used
Then start is the right side and end is the left side of the trigger; top and bottom are unchanged
- source: props[placement]
- testable: true
- stories: [Placement]

### tooltip-cnt-1 — what to write
Given a tooltip is being written
When its text is reviewed
Then it is a few words, sentence case, with no full stop on a fragment; it adds what the visible label does not say and never repeats it
- source: content.note
- testable: false
- manual: Editorial: no automated check can judge the words.
- stories: [Playground]
