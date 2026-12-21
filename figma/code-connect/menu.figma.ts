// url=https://www.figma.com/design/llucUVF9uhsKKOhCMVuSpx/Kindling-%E2%80%94-Design-System?node-id=597-11980
// source=packages/react/src/Menu/Menu.tsx
// component=Menu
//
// Code Connect v2 template — Menu. Maps the Figma "Menu" component set (node 597:11980) to the
// @kindling-ds/react wrapper (Web Component tag <ds-menu>).
//
// Every Figma property is mapped:
//   Size (VARIANT) -> size, md / sm
// `open` is code-only. The trigger and the rows are slots, written by the developer.
import figma from 'figma'

const instance = figma.selectedInstance

const size = instance.getEnum('Size', {
  'md': 'md',
  'sm': 'sm',
})

export default {
  example: figma.tsx`<Menu size="${size}">
  <button slot="trigger">Actions</button>
  <MenuItem>Edit</MenuItem>
</Menu>`,
  imports: ["import { Menu, MenuItem } from '@kindling-ds/react'"],
  id: 'menu',
  metadata: { nestable: true },
}
