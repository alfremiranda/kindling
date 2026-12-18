// url=https://www.figma.com/design/llucUVF9uhsKKOhCMVuSpx/Kindling-%E2%80%94-Design-System?node-id=573-275
// source=packages/react/src/Accordion/Accordion.tsx
// component=Accordion
//
// Code Connect v2 template — Accordion. Maps the Figma "Accordion" component set (node 573:275) to the
// @kindling-ds/react wrappers (Web Component tags <ds-accordion> and <ds-accordion-item>). The Accordion Item set (573:202) is
// the part <AccordionItem>: its Expanded and State variants are set by the Accordion's state, not by props here.
//
// Every Figma property is mapped:
//   Style  (VARIANT) -> variant, Divided / Contained -> divided / contained
//   Size   (VARIANT) -> size, Medium / Small -> md / sm
import figma from 'figma'

const instance = figma.selectedInstance

const variant = instance.getEnum('Style', {
  'Divided': 'divided',
  'Contained': 'contained',
})
const size = instance.getEnum('Size', {
  'Medium': 'md',
  'Small': 'sm',
})

export default {
  example: figma.tsx`<Accordion variant="${variant}" size="${size}">
  <AccordionItem>
    <span slot="heading">Shipping</span>
    Orders leave the warehouse within two working days.
  </AccordionItem>
  <AccordionItem open>
    <span slot="heading">Returns</span>
    Return anything unused within 30 days.
  </AccordionItem>
  <AccordionItem>
    <span slot="heading">Payment</span>
    Nothing is charged until the order ships.
  </AccordionItem>
</Accordion>`,
  imports: ["import { Accordion, AccordionItem } from '@kindling-ds/react'"],
  id: 'accordion',
  metadata: { nestable: true },
}
