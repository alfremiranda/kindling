/**
 * Card — thin React wrapper around <ds-card> (@lit/react createComponent).
 * Adds nothing visual (R6). A card fires no events. Slot content is the children: `slot="media"`, `slot="title"`,
 * `slot="description"`, the body (no slot) and `slot="footer"`.
 */
import { createComponent } from '@lit/react';
import * as React from 'react';
import { DsCard } from '@kindling-ds/core';

export const Card = createComponent({
  tagName: 'ds-card',
  elementClass: DsCard,
  react: React,
});
