/**
 * Alert — React wrapper around <ds-alert> (@lit/react createComponent), with one behaviour exception to R6 (ruled 2026-11-09,
 * alert-qa-2): the wrapper ALWAYS cancels `ds-dismiss` and then calls your `onDsDismiss`. The alert is controlled, as React
 * expects: it leaves when you unmount it from state. Without this, the alert removed itself from the DOM behind React's back and
 * React's next unmount of it threw `removeChild ... not a child`. Plain HTML and `@kindling-ds/core` are unchanged (the alert removes itself
 * unless the event is cancelled). A `dismissible` Alert with no `onDsDismiss` would never dismiss, so it warns in development.
 *
 * `<Alert dismissible onDsDismiss={() => setShown(false)}>` — no `preventDefault()` needed.
 */
import { createComponent } from '@lit/react';
import * as React from 'react';
import { DsAlert } from '@kindling-ds/core';

declare const process: { env: { NODE_ENV?: string } };

/** True in a production build. Bundlers replace `process.env.NODE_ENV`; there is no global `process` in a browser, so the access is guarded (alert-qa-19). */
const isProduction = (): boolean => {
  try {
    return process.env.NODE_ENV === 'production';
  } catch {
    return false;
  }
};

const AlertElement = createComponent({
  tagName: 'ds-alert',
  elementClass: DsAlert,
  react: React,
  events: { onDsDismiss: 'ds-dismiss' },
});

export type AlertProps = React.ComponentProps<typeof AlertElement>;

export const Alert = React.forwardRef<DsAlert, AlertProps>(function Alert(props, ref) {
  const { onDsDismiss, ...rest } = props;
  const dismissible = Boolean(props.dismissible);
  React.useEffect(() => {
    if (!isProduction() && dismissible && !onDsDismiss) {
      console.warn('<Alert dismissible>: pass onDsDismiss and unmount the Alert from state, or the close button will do nothing (the React Alert is controlled).');
    }
  }, [dismissible, onDsDismiss]);
  const handle = React.useCallback(
    (event: Event) => {
      // Controlled: React owns the node, so the alert never removes itself.
      event.preventDefault();
      onDsDismiss?.(event);
    },
    [onDsDismiss],
  );
  return <AlertElement {...rest} ref={ref} onDsDismiss={handle} />;
});
