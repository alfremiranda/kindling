/**
 * Divider — thin React wrapper around <ds-divider> (@lit/react createComponent).
 * Adds nothing visual (R6). A divider fires no events and takes no children.
 */
import { createComponent } from '@lit/react';
import * as React from 'react';
import { DsDivider } from '@kindling-ds/core';

export const Divider = createComponent({
  tagName: 'ds-divider',
  elementClass: DsDivider,
  react: React,
});
