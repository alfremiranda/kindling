/**
 * Tooltip — thin React wrapper around <ds-tooltip> (@lit/react createComponent).
 * Adds nothing visual (R6). A tooltip fires no events of its own. The text is the children; `for` is the id of the trigger.
 */
import { createComponent } from '@lit/react';
import * as React from 'react';
import { DsTooltip } from '@kindling-ds/core';

export const Tooltip = createComponent({
  tagName: 'ds-tooltip',
  elementClass: DsTooltip,
  react: React,
});
