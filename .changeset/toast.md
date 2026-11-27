---
"@kindling-ds/core": minor
"@kindling-ds/react": minor
---

New `ds-toast`, `ds-toaster` and a `toast()` helper (React `Toast`, `Toaster`, `toast`): a brief message in five tones (the tone colours the icon only) with a `title` slot, a message, one small ghost Button in an `action` slot and a close button. A toast leaves after `duration` (5 s, 8 s with an action, 0 stays until dismissed); its clock waits under the pointer, under focus and in a hidden tab; `ds-dismiss` (cancellable) reports why (`timeout`, `close`, `escape` or `action`). The toaster is a polite live region named Notifications, bottom-end from 768 px and bottom-centre below, the newest three on top, older ones held back. A toast never takes focus; Escape dismisses it and gives focus back to where it was. The React `Toast` is controlled, like `Alert`: it always cancels `ds-dismiss`, calls `onDsDismiss` and leaves when your state unmounts it; `toast()` toasts manage themselves.
