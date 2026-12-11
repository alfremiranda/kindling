---
"@kindling-ds/core": patch
---

Avatar: inside a group each list item now holds an image that carries the name, so a screen reader says "Marta Lima, image, 3 of 5" instead of "empty group", and an image avatar is no longer anonymous. Card: an Elevated clickable card gains a 1px `card/border/hover` ring on hover, so the hover reads in dark. A VoiceOver scenario (`avatar.sr.json`) now guards the Group.
