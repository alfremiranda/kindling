/**
 * Tabs, Tab and TabPanel — thin React wrappers around <ds-tabs>, <ds-tab> and <ds-tab-panel> (@lit/react createComponent).
 * Adds nothing visual (R6). `onDsChange` carries `{ value }` when the person selects a tab; it does not fire when `value` is set from code,
 * so `<Tabs value={v} onDsChange={(e) => setV(e.detail.value)}>` is a controlled tablist with no extra wiring.
 */
import { createComponent } from '@lit/react';
import * as React from 'react';
import { DsTabs, DsTab, DsTabPanel } from '@ds/core';

export const Tabs = createComponent({
  tagName: 'ds-tabs',
  elementClass: DsTabs,
  react: React,
  events: { onDsChange: 'ds-change' },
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
