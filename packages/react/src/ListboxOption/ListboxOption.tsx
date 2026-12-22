/**
 * ListboxOption — thin React wrapper around <ds-listbox-option> (@lit/react createComponent).
 * Adds nothing visual (R6). `onDsActivate` carries `{ value }`.
 */
import { createComponent } from '@lit/react';
import * as React from 'react';
import { DsListboxOption } from '@kindling-ds/core';

export const ListboxOption = createComponent({
  tagName: 'ds-listbox-option',
  elementClass: DsListboxOption,
  react: React,
  events: { onDsActivate: 'ds-activate' },
});
