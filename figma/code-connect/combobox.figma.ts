// url=https://www.figma.com/design/llucUVF9uhsKKOhCMVuSpx/Kindling-%E2%80%94-Design-System?node-id=647-11741
// source=packages/react/src/Combobox/Combobox.tsx
// component=Combobox
//
// Code Connect v2 template — Combobox. Maps the Figma "Combobox" component set (node 647:11741) to the
// @kindling-ds/react wrapper (Web Component tag <ds-combobox>).
//
// Every Figma property is mapped except `State` and `Has value`, which are left out on purpose: State is a
// documentation-only variant (hover and focus are CSS states, open is runtime, disabled and invalid are booleans in code),
// see combobox.spec.json stateModel; Has value is a Figma-only axis that code derives from `value`.
//   Label (TEXT)    -> placeholder, the text shown until an option is chosen (ds-select calls the same thing `label`)
//   Size  (VARIANT) -> size, md / sm
//   Preview (BOOLEAN) -> preview, reserves the decorative preview area (the slot content is the consumer's)
// `label` (the accessible name), `value`, `name`, `disabled`, `invalid` and `open` are code-only. The options are
// ListboxOption children and have no Figma property here; they are documented in Listbox and Listbox Option.
import figma from 'figma'

const instance = figma.selectedInstance

const placeholder = instance.getString('Label')
const size = instance.getEnum('Size', {
  'md': 'md',
  'sm': 'sm',
})
const preview = instance.getBoolean('Preview')

const attributes = [`size="${size}"`, `placeholder="${placeholder}"`, 'label="Fruit"']
if (preview) attributes.push('preview')

export default {
  example: figma.tsx`<Combobox ${attributes.join(' ')}>
  <ListboxOption value="apple">Apple</ListboxOption>
</Combobox>`,
  imports: ["import { Combobox, ListboxOption } from '@kindling-ds/react'"],
  id: 'combobox',
  metadata: { nestable: true },
}
