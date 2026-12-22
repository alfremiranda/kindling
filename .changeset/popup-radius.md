---
'@kindling-ds/core': patch
'@kindling-ds/tokens': patch
---

Menu and Listbox popups now use `radius/container` (12) instead of `radius/surface` (16), so they match the 6px field and rows. `menu/radius` and `listbox/radius` change alias; the code fallbacks are 12.
