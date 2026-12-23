---
"@kindling-ds/tokens": minor
"@kindling-ds/core": minor
---

Hover on Input, Select and Textarea now also shifts the fill. New component tokens `input/background/hover`, `select/background/hover` and `textarea/background/hover` alias `color/background/subtle`, so hover reads on a control that already holds a value (the hover and filled borders differ by only 1.13:1 in dark and 1.36:1 in light). The border is unchanged. Read-only and disabled keep their own fills; error keeps its red border and takes the hover fill.
