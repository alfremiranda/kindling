// url=https://www.figma.com/design/llucUVF9uhsKKOhCMVuSpx/Kindling-%E2%80%94-Design-System?node-id=647-1947
// source=packages/react/src/Combobox/Combobox.tsx
// component=Listbox
//
// Code Connect v2 template — Listbox. Maps the Figma "Listbox" component set (node 647:1947) to the
// @kindling-ds/react wrapper (Web Component tag <ds-listbox>). The popup of a Combobox; the combobox creates it, so this is
// for a standalone surface.
//
// Every Figma property is mapped:
//   Size (VARIANT) -> size, md / sm
// The options are slots, written by the developer.
import figma from 'figma'

const instance = figma.selectedInstance

const size = instance.getEnum('Size', {
  'md': 'md',
  'sm': 'sm',
})

export default {
  example: figma.tsx`<Listbox size="${size}">
  <ListboxOption>Option</ListboxOption>
</Listbox>`,
  imports: ["import { Listbox, ListboxOption } from '@kindling-ds/react'"],
  id: 'listbox',
  metadata: { nestable: true },
}
