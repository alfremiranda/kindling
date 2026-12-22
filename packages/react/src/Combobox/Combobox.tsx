/**
 * Combobox, Listbox and ListboxGroup — thin React wrappers around <ds-combobox>, <ds-listbox> and <ds-listbox-group> (@lit/react createComponent).
 * Adds nothing visual (R6). The options are `ListboxOption` children. `onDsChange` carries `{ value }`; `onDsClose` carries `{ reason }`.
 */
import { createComponent } from '@lit/react';
import * as React from 'react';
import { DsCombobox, DsListbox, DsListboxGroup } from '@kindling-ds/core';

export const Combobox = createComponent({
  tagName: 'ds-combobox',
  elementClass: DsCombobox,
  react: React,
  events: { onDsChange: 'ds-change', onDsOpen: 'ds-open', onDsClose: 'ds-close' },
});

export const Listbox = createComponent({
  tagName: 'ds-listbox',
  elementClass: DsListbox,
  react: React,
});

export const ListboxGroup = createComponent({
  tagName: 'ds-listbox-group',
  elementClass: DsListboxGroup,
  react: React,
});
