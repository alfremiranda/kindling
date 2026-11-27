// url=https://www.figma.com/design/llucUVF9uhsKKOhCMVuSpx/Kindling-%E2%80%94-Design-System?node-id=320-3003
// source=packages/react/src/Checkbox/Checkbox.tsx
// component=Checkbox
//
// Code Connect v2 template — Checkbox. Maps the Figma "Checkbox" component set (node 320:3003) to the
// @kindling-ds/react wrapper (Web Component tag <ds-checkbox>).
//
// Every Figma property is mapped except `State`, which is left out on purpose: it is a documentation-only
// variant (hover / focus are CSS states, disabled / invalid are booleans in code), see checkbox.spec.json stateModel.
//   Label             (TEXT)    -> label
//   Show label        (BOOLEAN) -> hideLabel, written only when it is off (the inverse of the prop), with the label
//                                  as the accessible name, because a checkbox with no visible label needs one
//   Description       (BOOLEAN) -> description is written only when it is on
//   Description text  (TEXT)    -> description
//   Size              (VARIANT) -> size, Small / Medium -> sm / md (03 N8a)
//   Checked           (VARIANT) -> checked or indeterminate: false is neither, true is `checked`, mixed is
//                                  `indeterminate` (checkbox.spec.json props[checked], props[indeterminate]); the
//                                  drift test checks that each Figma value turns on exactly that prop.
// `value`, `name`, `required`, `disabled` and `invalid` are code-only and have no Figma property.
import figma from 'figma'

const instance = figma.selectedInstance

const label = instance.getString('Label')
const showLabel = instance.getBoolean('Show label')
const hasDescription = instance.getBoolean('Description')
const description = instance.getString('Description text')
const size = instance.getEnum('Size', {
  'Small': 'sm',
  'Medium': 'md',
})
const checked = instance.getEnum('Checked', {
  'false': '',
  'true': 'checked',
  'mixed': 'indeterminate',
})

const attributes = [`size="${size}"`]
if (showLabel) attributes.push(`label="${label}"`)
else attributes.push(`hideLabel ariaLabel="${label}"`)
if (hasDescription) attributes.push(`description="${description}"`)
if (checked) attributes.push(checked)

export default {
  example: figma.tsx`<Checkbox ${attributes.join(' ')} />`,
  imports: ["import { Checkbox } from '@kindling-ds/react'"],
  id: 'checkbox',
  metadata: { nestable: true },
}
