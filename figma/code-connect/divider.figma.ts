// url=https://www.figma.com/design/llucUVF9uhsKKOhCMVuSpx/Kindling-%E2%80%94-Design-System?node-id=600-11133
// source=packages/react/src/Divider/Divider.tsx
// component=Divider
//
// Code Connect v2 template — Divider. Maps the Figma "Divider" component set (node 600:11133) to the
// @kindling-ds/react wrapper (Web Component tag <ds-divider>).
//
// Every Figma property is mapped:
//   Orientation (VARIANT) -> orientation, Horizontal / Vertical -> horizontal / vertical
// A divider has no label, no states and no size: its length comes from the container.
import figma from 'figma'

const instance = figma.selectedInstance

const orientation = instance.getEnum('Orientation', {
  'Horizontal': 'horizontal',
  'Vertical': 'vertical',
})

export default {
  example: figma.tsx`<Divider orientation="${orientation}" />`,
  imports: ["import { Divider } from '@kindling-ds/react'"],
  id: 'divider',
  metadata: { nestable: true },
}
