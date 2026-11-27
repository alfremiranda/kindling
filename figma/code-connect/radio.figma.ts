// url=https://www.figma.com/design/llucUVF9uhsKKOhCMVuSpx/Kindling-%E2%80%94-Design-System?node-id=327-3663
// source=packages/react/src/Radio/Radio.tsx
// component=Radio
//
// Code Connect v2 template — Radio. Maps the Figma "Radio" component set (node 327:3663) to the
// @kindling-ds/react wrapper (Web Component tag <ds-radio>).
//
// Every Figma property is mapped except `State`, which is left out on purpose: it is a documentation-only
// variant (hover / focus are CSS states, disabled / invalid are booleans in code), see radio.spec.json stateModel.
//   Label             (TEXT)    -> label
//   Description       (BOOLEAN) -> description is written only when it is on
//   Description text  (TEXT)    -> description
//   Size              (VARIANT) -> size, Small / Medium -> sm / md (03 N8a)
//   Checked           (VARIANT) -> checked, the bare attribute when true. Checked is a variant in Figma and a boolean in
//                                  code (radio.spec.json props[checked]); the drift test checks that exactly one Figma
//                                  value means true.
// `value`, `name`, `disabled` and `invalid` are code-only and have no Figma property. A radio belongs in a Field with
// `group`, which gives the set its name and its legend.
import figma from 'figma'

const instance = figma.selectedInstance

const label = instance.getString('Label')
const hasDescription = instance.getBoolean('Description')
const description = instance.getString('Description text')
const size = instance.getEnum('Size', {
  'Small': 'sm',
  'Medium': 'md',
})
const checked = instance.getEnum('Checked', {
  'false': false,
  'true': true,
})

const attributes = [`size="${size}"`, `label="${label}"`]
if (hasDescription) attributes.push(`description="${description}"`)
if (checked) attributes.push('checked')

export default {
  example: figma.tsx`<Radio ${attributes.join(' ')} />`,
  imports: ["import { Radio } from '@kindling-ds/react'"],
  id: 'radio',
  metadata: { nestable: true },
}
