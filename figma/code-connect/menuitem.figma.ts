// url=https://www.figma.com/design/llucUVF9uhsKKOhCMVuSpx/Kindling-%E2%80%94-Design-System?node-id=597-792
// source=packages/react/src/MenuItem/MenuItem.tsx
// component=MenuItem
//
// Code Connect v2 template — Menu Item. Maps the Figma "Menu Item" component set (node 597:792) to the
// @kindling-ds/react wrapper (Web Component tag <ds-menu-item>).
//
// Every Figma property is mapped except `State`, which is left out on purpose: it is a documentation-only variant
// (hover, active and focus are CSS states, disabled is a boolean in code), see menu-item.spec.json stateModel.
//   Label                   (TEXT)    -> children
//   Shortcut                (TEXT)    -> shortcut, written only with Show shortcut
//   Show shortcut           (BOOLEAN) -> showShortcut
//   Checked                 (BOOLEAN) -> checked, written only when it is on
//   Reserve indicator space (BOOLEAN) -> reserveIndicatorSpace (the Menu sets it when any row is checkable)
//   Type                    (VARIANT) -> type, Action / Danger / Checkbox / Radio -> action / danger / checkbox / radio
//   Size                    (VARIANT) -> size, md / sm
// `value` and `disabled` are code-only.
import figma from 'figma'

const instance = figma.selectedInstance

const label = instance.getString('Label')
const shortcut = instance.getString('Shortcut')
const showShortcut = instance.getBoolean('Show shortcut')
const checked = instance.getBoolean('Checked')
const reserve = instance.getBoolean('Reserve indicator space')
const type = instance.getEnum('Type', {
  'Action': 'action',
  'Danger': 'danger',
  'Checkbox': 'checkbox',
  'Radio': 'radio',
})
const size = instance.getEnum('Size', {
  'md': 'md',
  'sm': 'sm',
})

const attributes = [`type="${type}"`, `size="${size}"`]
if (showShortcut) attributes.push(`showShortcut shortcut="${shortcut}"`)
if (checked) attributes.push('checked')
if (reserve) attributes.push('reserveIndicatorSpace')

export default {
  example: figma.tsx`<MenuItem ${attributes.join(' ')}>${label}</MenuItem>`,
  imports: ["import { MenuItem } from '@kindling-ds/react'"],
  id: 'menuitem',
  metadata: { nestable: true },
}
