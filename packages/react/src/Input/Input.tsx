/**
 * Input — thin React wrapper around <ds-input> (@lit/react createComponent).
 * Adds nothing visual (R6). `ds-input`, `ds-change` and `ds-clear` map to `onDsInput`, `onDsChange` and `onDsClear`,
 * attached with addEventListener and cleaned up by createComponent (R12); the first two carry `detail` `{ value }`.
 * The leading icon goes in the `leading` slot: `<Input leadingIcon><Icon slot="leading" name="search" /></Input>`.
 */
import { createComponent } from '@lit/react';
import * as React from 'react';
import { DsInput } from '@kindling-ds/core';

export const Input = createComponent({
  tagName: 'ds-input',
  elementClass: DsInput,
  react: React,
  events: { onDsInput: 'ds-input', onDsChange: 'ds-change', onDsClear: 'ds-clear' },
});
