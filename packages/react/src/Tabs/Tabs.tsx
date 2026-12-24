/**
 * Tabs, Tab and TabPanel — thin React wrappers around <ds-tabs>, <ds-tab> and <ds-tab-panel> (@lit/react createComponent).
 * Adds nothing visual (R6). `onDsChange` carries `{ value }` when the person selects a tab; it does not fire when `value` is set from code,
 * so `<Tabs value={v} onDsChange={(e) => setV(e.detail.value)}>` is a controlled tablist with no extra wiring.
 *
 * Like Alert, Toast and Dialog it is controlled (R6 behaviour exception, ruled 2026-11-10): the wrapper ALWAYS cancels `ds-change` and calls your
 * `onDsChange`; the selected tab is your `value`, so React state and the element cannot disagree. Plain HTML and `@kindling-ds/core` are unchanged (the tabs
 * select themselves unless the event is cancelled). A Tabs with no `onDsChange` could never change tab, so it warns in development.
 */
import { createComponent } from '@lit/react';
import * as React from 'react';
import { DsTabs, DsTab, DsTabPanel } from '@kindling-ds/core';

const TabsElement = createComponent({
  tagName: 'ds-tabs',
  elementClass: DsTabs,
  react: React,
  events: { onDsChange: 'ds-change' },
});

export type TabsProps = React.ComponentProps<typeof TabsElement>;

/** A tablist nested in a panel bubbles its own `ds-change`: it is that tablist's, not this one's (tabs-qa-7), so only this element's own are passed on. */
declare const process: { env: { NODE_ENV?: string } };
const isProduction = (): boolean => {
  try {
    return process.env.NODE_ENV === 'production';
  } catch {
    return false;
  }
};

export const Tabs = React.forwardRef<DsTabs, TabsProps>(function Tabs(props, ref) {
  const { onDsChange, value, ...rest } = props;
  React.useEffect(() => {
    if (isProduction()) return;
    if (!onDsChange) console.warn('<Tabs>: pass onDsChange and set value in it, or the tabs will not change (the React Tabs is controlled).');
    else if (value === undefined) console.warn('<Tabs>: pass value (and onDsChange to set it), or the tabs will not change (the React Tabs is controlled).');
  }, [onDsChange, value]);
  const handle = React.useCallback(
    (event: Event) => {
      if (event.target !== event.currentTarget) return;
      // Controlled: your state owns `value`, so the tabs never select by themselves.
      event.preventDefault();
      onDsChange?.(event as never);
    },
    [onDsChange],
  );
  return <TabsElement {...rest} value={value} ref={ref} onDsChange={handle} />;
});

export const Tab = createComponent({
  tagName: 'ds-tab',
  elementClass: DsTab,
  react: React,
});

export const TabPanel = createComponent({
  tagName: 'ds-tab-panel',
  elementClass: DsTabPanel,
  react: React,
});
