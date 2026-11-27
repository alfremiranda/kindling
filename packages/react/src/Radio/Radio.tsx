/**
 * Radio — thin React wrapper around <ds-radio> (@lit/react createComponent).
 * Adds nothing visual (R6). `ds-change` maps to `onDsChange`, attached with addEventListener and cleaned up by
 * createComponent (R12); it carries `detail` `{ value }`. Radios belong in a `Field` with `group` (a fieldset with a legend).
 */
import { createComponent } from '@lit/react';
import * as React from 'react';
import { DsRadio } from '@kindling-ds/core';

export const Radio = createComponent({
  tagName: 'ds-radio',
  elementClass: DsRadio,
  react: React,
  events: { onDsChange: 'ds-change' },
});
