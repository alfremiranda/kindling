---
"@kindling-ds/core": minor
"@kindling-ds/react": minor
---

Dialog: `ds-dialog` and the React `Dialog`. A native modal dialog in three widths (400, 560, 720) and two intents (default, destructive), with a fixed header and footer around a scrolling body, `ds-close` (cancellable; reason and return value), focus moved in and returned, and the page behind inert. While open it is the topmost toast host: `toast()` shows above the dialog and the live toasts move to the next host when it closes (`registerToastHost`, `unregisterToastHost`, `activeToastHost` are exported). The React `Dialog` is controlled like Alert and Toast.
