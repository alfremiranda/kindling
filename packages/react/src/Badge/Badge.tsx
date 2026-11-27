/**
 * Badge — thin React wrapper around <ds-badge> (@lit/react createComponent).
 * Adds nothing visual (R6). A badge fires no events. The status text is the children, or the `label` prop.
 */
import { createComponent } from '@lit/react';
import * as React from 'react';
import { DsBadge } from '@kindling-ds/core';

export const Badge = createComponent({
  tagName: 'ds-badge',
  elementClass: DsBadge,
  react: React,
});
