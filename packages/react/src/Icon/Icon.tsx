/**
 * Icon — thin React wrapper around <ds-icon> (@lit/react createComponent).
 * Adds nothing visual (R6, R12). Forwards every prop; there are no custom events to map.
 */
import { createComponent } from '@lit/react';
import * as React from 'react';
import { DsIcon } from '@kindling-ds/core';

export const Icon = createComponent({
  tagName: 'ds-icon',
  elementClass: DsIcon,
  react: React,
});
