/**
 * Switch — thin React wrapper around <ds-switch> (@lit/react createComponent).
 * Adds nothing visual (R6). `ds-change` maps to `onDsChange`, attached with addEventListener and cleaned up by
 * createComponent (R12); it carries `detail` `{ checked }`. A switch applies at once: apply the setting in the handler.
 */
import { createComponent } from '@lit/react';
import * as React from 'react';
import { DsSwitch } from '@kindling-ds/core';

export const Switch = createComponent({
  tagName: 'ds-switch',
  elementClass: DsSwitch,
  react: React,
  events: { onDsChange: 'ds-change' },
});
