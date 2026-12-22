/**
 * MenuItem — thin React wrapper around <ds-menu-item> (@lit/react createComponent).
 * Adds nothing visual (R6). `onDsActivate` carries `{ value, checked? }`.
 */
import { createComponent } from '@lit/react';
import * as React from 'react';
import { DsMenuItem } from '@kindling-ds/core';

export const MenuItem = createComponent({
  tagName: 'ds-menu-item',
  elementClass: DsMenuItem,
  react: React,
  events: { onDsActivate: 'ds-activate' },
});
