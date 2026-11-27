/**
 * Toast, Toaster and toast() — React wrappers around <ds-toast>, <ds-toaster> and the core helper (@lit/react createComponent).
 *
 * The React `Toast` is controlled (ruled 2026-11-09, as Alert): it ALWAYS cancels `ds-dismiss` and then calls your `onDsDismiss`
 * (`event.detail.reason` is `timeout`, `close`, `escape` or `action`); the toast leaves when you unmount it from state. A toast
 * that removed itself behind React's back would break React's next unmount of it. That is a behaviour exception to R6. With no
 * `onDsDismiss` a React toast would never leave, so it warns in development. `toast()` and `<Toaster />` are for toasts you do not
 * render yourself: mount `<Toaster />` once near the root and call `toast({ ... })` from anywhere; those toasts manage themselves.
 *
 * `<Toast tone="success" onDsDismiss={() => setShown(false)}>` — no `preventDefault()` needed.
 */
import { createComponent } from '@lit/react';
import * as React from 'react';
import { DsToast, DsToaster } from '@kindling-ds/core';

declare const process: { env: { NODE_ENV?: string } };

/** True in a production build. Bundlers replace `process.env.NODE_ENV`; there is no global `process` in a browser, so the access is guarded (alert-qa-19). */
const isProduction = (): boolean => {
  try {
    return process.env.NODE_ENV === 'production';
  } catch {
    return false;
  }
};

const ToastElement = createComponent({
  tagName: 'ds-toast',
  elementClass: DsToast,
  react: React,
  events: { onDsDismiss: 'ds-dismiss' },
});

export type ToastProps = React.ComponentProps<typeof ToastElement>;

export const Toast = React.forwardRef<DsToast, ToastProps>(function Toast(props, ref) {
  const { onDsDismiss, ...rest } = props;
  React.useEffect(() => {
    if (!isProduction() && !onDsDismiss) {
      console.warn('<Toast>: pass onDsDismiss and unmount the Toast from state, or it will never leave (the React Toast is controlled). Use toast() for a toast that manages itself.');
    }
  }, [onDsDismiss]);
  const handle = React.useCallback(
    (event: Event) => {
      // Controlled: React owns the node, so the toast never removes itself.
      event.preventDefault();
      onDsDismiss?.(event);
    },
    [onDsDismiss],
  );
  return <ToastElement {...rest} ref={ref} onDsDismiss={handle} />;
});

export const Toaster = createComponent({
  tagName: 'ds-toaster',
  elementClass: DsToaster,
  react: React,
});

export { toast } from '@kindling-ds/core';
export type { ToastOptions, ToastAction, ToastHandle } from '@kindling-ds/core';
