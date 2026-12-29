---
"@kindling-ds/core": patch
"@kindling-ds/tokens": patch
"@kindling-ds/theme": patch
---

Textarea no longer turns into a pill under a theme with fully round corners (Playful). New token `radius/control-multiline`, the control radius capped at the container radius, drives Textarea's corners; buttons and inputs keep their pills. The theme engine sets the new `radius/multiline` primitive for every corner choice.
