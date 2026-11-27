/**
 * Button — thin React wrapper around <ds-button> (@lit/react createComponent).
 * Adds nothing visual (R6). `ds-click` maps to `onDsClick`, attached with addEventListener and
 * cleaned up by createComponent (R12). Boolean props reach the element as properties, so
 * `leadingIcon` / `trailingIcon` / `fullWidth` are camelCase here and kebab-case in HTML (R11).
 */
import { createComponent } from '@lit/react';
import * as React from 'react';
import { DsButton } from '@kindling-ds/core';

export const Button = createComponent({
  tagName: 'ds-button',
  elementClass: DsButton,
  react: React,
  events: { onDsClick: 'ds-click' },
});
