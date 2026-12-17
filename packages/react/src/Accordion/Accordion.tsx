/**
 * Accordion and AccordionItem — thin React wrappers around <ds-accordion> and <ds-accordion-item> (@lit/react createComponent).
 * Adds nothing visual (R6). `onDsToggle` carries `{ open }` when the person opens or closes an item; it does not fire when `open` is set
 * from code. The title is the child with `slot="heading"`; every other child is the panel.
 */
import { createComponent } from '@lit/react';
import * as React from 'react';
import { DsAccordion, DsAccordionItem } from '@kindling-ds/core';

export const Accordion = createComponent({
  tagName: 'ds-accordion',
  elementClass: DsAccordion,
  react: React,
});

export const AccordionItem = createComponent({
  tagName: 'ds-accordion-item',
  elementClass: DsAccordionItem,
  react: React,
  events: { onDsToggle: 'ds-toggle' },
});
