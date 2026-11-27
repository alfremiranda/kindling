/**
 * Dialog — React wrapper around <ds-dialog> (@lit/react createComponent), controlled the way Alert and Toast are (a behaviour exception to
 * R6, recorded in AGENTS.md): the wrapper ALWAYS cancels `ds-close` and then calls your `onDsClose`. The dialog is open while your `open`
 * prop is true and closes when you set it to false, so React state never disagrees with the element. Plain HTML and `@kindling-ds/core` are unchanged
 * (the dialog closes itself unless the event is cancelled). An open Dialog with no `onDsClose` could never be closed by Escape, the close button
 * or the backdrop, so it warns in development.
 *
 * `<Dialog open={open} onDsClose={() => setOpen(false)}>` — no `preventDefault()` needed. The slots are the children: `slot="title"`,
 * the body (no slot) and `slot="footer"`; give an action `data-ds-close="confirm"` to close with a return value (`e.detail.returnValue`).
 */
import { createComponent } from '@lit/react';
import * as React from 'react';
import { DsDialog } from '@kindling-ds/core';

declare const process: { env: { NODE_ENV?: string } };

/** True in a production build. Bundlers replace `process.env.NODE_ENV`; there is no global `process` in a browser, so the access is guarded. */
const isProduction = (): boolean => {
  try {
    return process.env.NODE_ENV === 'production';
  } catch {
    return false;
  }
};

const DialogElement = createComponent({
  tagName: 'ds-dialog',
  elementClass: DsDialog,
  react: React,
  events: { onDsClose: 'ds-close' },
});

export type DialogProps = React.ComponentProps<typeof DialogElement>;

export const Dialog = React.forwardRef<DsDialog, DialogProps>(function Dialog(props, ref) {
  const { onDsClose, ...rest } = props;
  const open = Boolean(props.open);
  React.useEffect(() => {
    if (!isProduction() && open && !onDsClose) {
      console.warn('<Dialog open>: pass onDsClose and set open to false in it, or Escape, the close button and the backdrop will do nothing (the React Dialog is controlled).');
    }
  }, [open, onDsClose]);
  const handle = React.useCallback(
    (event: Event) => {
      // A dialog nested in this one's markup bubbles its own ds-close: it is that dialog's, not this one's (dialog-qa-6).
      if (event.target !== event.currentTarget) return;
      // Controlled: your state owns `open`, so the dialog never closes itself.
      event.preventDefault();
      onDsClose?.(event);
    },
    [onDsClose],
  );
  return <DialogElement {...rest} ref={ref} onDsClose={handle} />;
});
