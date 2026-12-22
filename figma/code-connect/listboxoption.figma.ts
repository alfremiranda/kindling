// url=https://www.figma.com/design/llucUVF9uhsKKOhCMVuSpx/Kindling-%E2%80%94-Design-System?node-id=647-1900
// source=packages/react/src/ListboxOption/ListboxOption.tsx
// component=ListboxOption
//
// Code Connect v2 template — Listbox Option. Maps the Figma "Listbox Option" component set (node 647:1900) to the
// @kindling-ds/react wrapper (Web Component tag <ds-listbox-option>).
//
// Every Figma property is mapped except `State`, which is left out on purpose: it is a documentation-only variant
// (hover and active are runtime, disabled is a boolean in code), see listbox-option.spec.json stateModel.
//   Label    (TEXT)    -> children
//   Selected (BOOLEAN) -> selected, written only when it is on
//   Preview  (BOOLEAN) -> preview, written only when it is on; the slot content is the consumer's
//   Size     (VARIANT) -> size, md / sm
// `value`, `disabled` and `active` are code-only.
import figma from 'figma'

const instance = figma.selectedInstance

const label = instance.getString('Label')
const selected = instance.getBoolean('Selected')
const preview = instance.getBoolean('Preview')
const size = instance.getEnum('Size', {
  'md': 'md',
  'sm': 'sm',
})

const attributes = [`size="${size}"`]
if (selected) attributes.push('selected')
if (preview) attributes.push('preview')

export default {
  example: figma.tsx`<ListboxOption ${attributes.join(' ')}>${label}</ListboxOption>`,
  imports: ["import { ListboxOption } from '@kindling-ds/react'"],
  id: 'listboxoption',
  metadata: { nestable: true },
}
