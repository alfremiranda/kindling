---
component: icon
spec: icon.spec.json
specVersion: 0.1.0
generated: "2026-09-09"
sections: [building, interaction, transition, responsive, accessibility, content, composition]
counts: { total: 11, testable: 8, manual: 3 }
criteria:
  - { id: icon-bld-1, section: building, title: "renders every glyph from tokens", given: "name ∈ the 26 shipped Lucide ids, size ∈ {sm, md, lg}, mode ∈ {light, dark}", when: "the icon is rendered", then: "the svg's stroke equals `icon/foreground/default` (via `color/foreground/default`) and width/height equal `size/icon/<size>`", source: "matrix · tokens · 05 F3", testable: true, stories: [Overview], wcag: [], parameters: { name: [plus, minus, x, check, chevron-down, chevron-up, chevron-left, chevron-right, arrow-left, arrow-right, search, info, alert-circle, alert-triangle, check-circle, loader, eye, calendar, trash, external-link, copy, more-horizontal, user, sun, moon, download], size: [sm, md, lg], mode: [light, dark] } }
  - { id: icon-bld-2, section: building, title: "defaults with no props", given: "no props given", when: "the icon is rendered", then: "`name` is `plus`, `size` is `md`, `label` is empty", source: "props[].default", testable: true, stories: [Playground] }
  - { id: icon-int-1, section: interaction, title: "no interaction states of its own", given: "n/a", when: "n/a", then: "n/a", source: "stateModel · 06 States", testable: false, manual: "Not applicable — Icon has no interaction states of its own; the placing control owns hover/focus/active/disabled and the glyph follows its foreground token.", notApplicable: true, stories: [Playground] }
  - { id: icon-trn-1, section: transition, title: "loader rotates and respects reduced motion", given: "name = loader", when: "rendered, then prefers-reduced-motion: reduce is set", then: "the glyph rotates continuously using `duration/loop` + `easing/linear`; under reduced motion `duration/loop` resolves to 0ms and rotation stops, leaving the static glyph", source: "behavior · flags[].native-css-motion · 09 M12", testable: true, stories: [Loader], wcag: ["2.3.3"] }
  - { id: icon-rsp-1, section: responsive, title: "no per-device differences", given: "n/a", when: "n/a", then: "n/a", source: "responsive", testable: false, manual: "Not applicable — no per-device differences are documented; size is chosen by the placing component, not the viewport.", notApplicable: true, stories: [Overview] }
  - { id: icon-a11y-1, section: accessibility, title: "role and accessible name", given: "label set or empty", when: "rendered", then: "role and accessible name are computed per `a11y.role` / `a11y.accessibleName`", source: "a11y · SC 4.1.2", testable: true, stories: [Playground], wcag: ["4.1.2"] }
  - { id: icon-a11y-2, section: accessibility, title: "decorative by default", given: "label = \"\" (default)", when: "rendered", then: "the svg has `aria-hidden=\"true\"` and no `role`; with a non-empty label it has `role=\"img\"` and `aria-label` equal to `label`", source: "a11y.role · requiredAttrs", testable: true, stories: [Playground], wcag: ["4.1.2"] }
  - { id: icon-a11y-3, section: accessibility, title: "standalone contrast", given: "mode ∈ {light, dark}, no host colour set", when: "rendered standalone", then: "the resolved `icon/foreground/default` (→ `color/foreground/default`) meets ≥ 3:1 non-text contrast against `background/default` in both modes", source: "tokens · SC 1.4.11", testable: true, stories: [Overview], wcag: ["1.4.11"] }
  - { id: icon-a11y-4, section: accessibility, title: "zero axe violations", given: "every story", when: "audited with axe", then: "zero violations are reported", source: "12 C20-C27", testable: true, stories: [Overview] }
  - { id: icon-cnt-1, section: content, title: "unknown name never breaks", given: "name is not one of the shipped ids", when: "rendered", then: "nothing renders and a dev-only console warning is logged; never a broken box", source: "behavior", testable: true, stories: [Playground] }
  - { id: icon-cmp-1, section: composition, title: "inherits size and colour from its host", given: "an icon placed inside Button, Input, Badge or a status pattern", when: "rendered", then: "size and colour come from the placing component's tokens, never set standalone on the icon", source: "behavior · description", testable: false, manual: "Once Button/Input/Badge exist: open their stories with a leading/trailing icon and confirm the icon's size and colour track the host's size prop and text colour, not a hardcoded value.", stories: [Overview] }
---

### icon-bld-1 — renders every glyph from tokens
Given name ∈ the 26 shipped Lucide ids, size ∈ {sm, md, lg}, mode ∈ {light, dark}
When the icon is rendered
Then the svg's stroke equals `icon/foreground/default` (via `color/foreground/default`) and width/height equal `size/icon/<size>`
- source: matrix · tokens · 05 F3
- testable: true
- stories: [Overview]

### icon-bld-2 — defaults with no props
Given no props given
When the icon is rendered
Then `name` is `plus`, `size` is `md`, `label` is empty
- source: props[].default
- testable: true
- stories: [Playground]

### icon-int-1 — no interaction states of its own
Not applicable — Icon has no interaction states of its own; the placing control owns hover/focus/active/disabled and the glyph follows its foreground token.
- source: stateModel · 06 States
- testable: false
- manual: Not applicable — Icon has no interaction states of its own; the placing control owns hover/focus/active/disabled and the glyph follows its foreground token.
- stories: [Playground]

### icon-trn-1 — loader rotates and respects reduced motion
Given name = loader
When rendered, then `prefers-reduced-motion: reduce` is set
Then the glyph rotates continuously using `duration/loop` + `easing/linear`; under reduced motion `duration/loop` resolves to 0ms and rotation stops, leaving the static glyph
- source: behavior · flags[].native-css-motion · 09 M12
- testable: true
- stories: [Loader]
- wcag: 2.3.3

### icon-rsp-1 — no per-device differences
Not applicable — no per-device differences are documented; size is chosen by the placing component, not the viewport.
- source: responsive
- testable: false
- manual: Not applicable — no per-device differences are documented; size is chosen by the placing component, not the viewport.
- stories: [Overview]

### icon-a11y-1 — role and accessible name
Given label set or empty
When rendered
Then role and accessible name are computed per `a11y.role` / `a11y.accessibleName`
- source: a11y · SC 4.1.2
- testable: true
- stories: [Playground]
- wcag: 4.1.2

### icon-a11y-2 — decorative by default
Given label = "" (default)
When rendered
Then the svg has `aria-hidden="true"` and no `role`; with a non-empty label it has `role="img"` and `aria-label` equal to `label`
- source: a11y.role · requiredAttrs
- testable: true
- stories: [Playground]
- wcag: 4.1.2

### icon-a11y-3 — standalone contrast
Given mode ∈ {light, dark}, no host colour set
When rendered standalone
Then the resolved `icon/foreground/default` (→ `color/foreground/default`) meets ≥ 3:1 non-text contrast against `background/default` in both modes
- source: tokens · SC 1.4.11
- testable: true
- stories: [Overview]
- wcag: 1.4.11

### icon-a11y-4 — zero axe violations
Given every story
When audited with axe
Then zero violations are reported
- source: 12 C20-C27
- testable: true
- stories: [Overview]

### icon-cnt-1 — unknown name never breaks
Given name is not one of the shipped ids
When rendered
Then nothing renders and a dev-only console warning is logged; never a broken box
- source: behavior
- testable: true
- stories: [Playground]

### icon-cmp-1 — inherits size and colour from its host
Given an icon placed inside Button, Input, Badge or a status pattern
When rendered
Then size and colour come from the placing component's tokens, never set standalone on the icon
- source: behavior · description
- testable: false
- manual: Once Button/Input/Badge exist: open their stories with a leading/trailing icon and confirm the icon's size and colour track the host's size prop and text colour, not a hardcoded value.
- stories: [Overview]
