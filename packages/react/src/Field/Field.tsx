/**
 * Field — thin React wrapper around <ds-field> (@lit/react createComponent).
 * Adds nothing visual (R6). Props are element properties: `showMessage={false}` removes the message row, and
 * `for` names the slotted control when there is more than one candidate. The slotted control (a <Select />
 * today) is the children. The field emits no events.
 */
import { createComponent } from '@lit/react';
import * as React from 'react';
import { DsField } from '@kindling-ds/core';

export const Field = createComponent({
  tagName: 'ds-field',
  elementClass: DsField,
  react: React,
});
