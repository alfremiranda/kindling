/**
 * Select — thin React wrapper around <ds-select> (@lit/react createComponent).
 * Adds nothing visual (R6). `ds-change` maps to `onDsChange`, attached with addEventListener and cleaned up by
 * createComponent (R12); its `detail` is `{ value }`. `<option>` and `<optgroup>` are the children.
 */
import { createComponent } from '@lit/react';
import * as React from 'react';
import { DsSelect } from '@kindling-ds/core';

export const Select = createComponent({
  tagName: 'ds-select',
  elementClass: DsSelect,
  react: React,
  events: { onDsChange: 'ds-change' },
});
