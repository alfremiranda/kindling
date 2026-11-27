---
"@kindling-ds/core": minor
"@kindling-ds/react": minor
---

New `ds-alert` (React `Alert`): an inline message in five tones (neutral, info, success, warning, danger) with a `title` slot, a message, one or two small Buttons in an `actions` slot and an optional dismiss button. `live` (`none`, `polite`, `assertive`) sets role status or alert for an alert inserted after load. `ds-dismiss` is cancellable; otherwise the alert removes itself and focus moves to the next focusable element. An alert never takes focus and never dismisses itself.

The React `Alert` is controlled: it always cancels `ds-dismiss`, calls `onDsDismiss` and leaves when your state unmounts it (and warns in development when `dismissible` has no handler); plain HTML and `@kindling-ds/core` are unchanged. `dismiss-label` (default `Dismiss`) names the close button for the page's language. The icon sits in a box one line tall of the first line, centred. `@kindling-ds/react` gets its first tests.
