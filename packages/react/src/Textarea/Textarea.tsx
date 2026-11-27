/**
 * Textarea — thin React wrapper around <ds-textarea> (@lit/react createComponent).
 * Adds nothing visual (R6). `ds-input` and `ds-change` map to `onDsInput` and `onDsChange`, attached with
 * addEventListener and cleaned up by createComponent (R12); both carry `detail` `{ value }`.
 */
import { createComponent } from '@lit/react';
import * as React from 'react';
import { DsTextarea } from '@kindling-ds/core';

export const Textarea = createComponent({
  tagName: 'ds-textarea',
  elementClass: DsTextarea,
  react: React,
  events: { onDsInput: 'ds-input', onDsChange: 'ds-change' },
});
