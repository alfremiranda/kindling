---
"@kindling-ds/core": patch
---

Menu: setting `open` to false no longer repeats the previous close reason, a row clicked with the mouse becomes the current row, and a menu moved by its own `ds-open` handler keeps focus on its first row. Arrow Down and Arrow Up on the trigger of a menu opened from code, and `show()` on an open menu, move focus to a row.
