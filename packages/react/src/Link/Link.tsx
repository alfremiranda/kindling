/**
 * Link — thin React wrapper around <ds-link> (@lit/react createComponent).
 * Adds nothing visual (R6). A link fires no events of its own: the click is the native anchor's. The text is the children.
 */
import { createComponent } from '@lit/react';
import * as React from 'react';
import { DsLink } from '@kindling-ds/core';

export const Link = createComponent({
  tagName: 'ds-link',
  elementClass: DsLink,
  react: React,
});
