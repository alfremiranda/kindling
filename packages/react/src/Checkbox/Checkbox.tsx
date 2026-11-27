/**
 * Checkbox — thin React wrapper around <ds-checkbox> (@lit/react createComponent).
 * Adds nothing visual (R6). `ds-change` maps to `onDsChange`, attached with addEventListener and cleaned up by
 * createComponent (R12); it carries `detail` `{ checked, indeterminate, value }`. The label is the children, or the `label` prop.
 */
import { createComponent } from '@lit/react';
import * as React from 'react';
import { DsCheckbox } from '@kindling-ds/core';

export const Checkbox = createComponent({
  tagName: 'ds-checkbox',
  elementClass: DsCheckbox,
  react: React,
  events: { onDsChange: 'ds-change' },
});
