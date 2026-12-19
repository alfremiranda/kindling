---
"@kindling-ds/core": patch
---

Avatar: a picture that is already cached shows at once instead of one frame of initials; initials skip leading punctuation ("(Acme) Team" is AT) and an explicit `initials` string is capped at two whole characters (one at xs). Tooltip: the hardcoded colour fallbacks are gone, the bubble takes its colours from the tooltip tokens only. VoiceOver scenario files added for Switch, Checkbox and Tabs (not yet run on a Mac).
