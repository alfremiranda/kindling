---
"@kindling-ds/core": patch
---

Toast QA fixes: a toast that holds focus is not held back by a fourth toast; focus returns to the deep element that had it (inside shadow roots), and not to a stale one; an explicit `duration` of 5000 is kept with an action and a moved toast keeps its remaining time; a `ds-toaster` inside a native `dialog` becomes a popover so it sits at the viewport corner when the dialog has a transform.
