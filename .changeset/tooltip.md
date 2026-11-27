---
"@kindling-ds/core": minor
"@kindling-ds/react": minor
---

Tooltip: `ds-tooltip` and the React `Tooltip`. A short plain-text hint for a trigger (`for` is the trigger's id): hover opens it after 500 ms (at once if another tooltip closed less than 300 ms ago), keyboard focus opens it at once, a 100 ms grace lets the pointer reach it, Escape dismisses it and keeps focus on the trigger, one is open at a time. It is `role="tooltip"` in the top layer (`popover="manual"`), placed with CSS anchor positioning where the browser has it (a script elsewhere): `placement` top, bottom, start or end flips and shifts to stay in the viewport, with an `arrow`. `purpose="label"` names an icon-only trigger; `open` shows it from code.

The trigger points at it in three tiers: `aria-describedby` on a native trigger, `ariaDescribedByElements` (or `ariaLabelledByElements`) on a `ds-*` trigger, and `aria-description` where the browser has no element reflection. To make the second tier work, every `ds-*` control (Button, Link, Input, Textarea, Select, Checkbox, Radio, Switch) now has `ariaDescribedByElements` and `ariaLabelledByElements` and forwards them to its native element, next to the description or label it already gives itself (the shared `AriaRefs` mixin; AGENTS.md R7a).
