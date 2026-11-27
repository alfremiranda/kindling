// url=https://www.figma.com/design/llucUVF9uhsKKOhCMVuSpx/Kindling-%E2%80%94-Design-System?node-id=333-4257
// source=packages/react/src/Switch/Switch.tsx
// component=Switch
//
// Code Connect v2 template — Switch. Maps the Figma "Switch" component set (node 333:4257) to the
// @kindling-ds/react wrapper (Web Component tag <ds-switch>).
//
// Every Figma property is mapped except `State`, which is left out on purpose: it is a documentation-only
// variant (hover / focus are CSS states, disabled is a boolean in code), see switch.spec.json stateModel.
//   Label             (TEXT)    -> label
//   Show label        (BOOLEAN) -> hideLabel, written only when it is off (the inverse of the prop), with the label
//                                  as the accessible name, because a switch with no visible label needs one
//   Description       (BOOLEAN) -> description is written only when it is on
//   Description text  (TEXT)    -> description
//   Size              (VARIANT) -> size, Small / Medium -> sm / md (03 N8a)
//   Checked           (VARIANT) -> checked, the bare attribute when true. Checked is a variant in Figma and a boolean in
//                                  code (switch.spec.json props[checked]); the drift test checks that exactly one Figma
//                                  value means true.
//   Label position    (VARIANT) -> labelPosition, End / Start -> end / start, written only for start (end is the default)
// `name`, `value` and `disabled` are code-only and have no Figma property.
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
  'false': false,
  'true': true,
})
const labelPosition = instance.getEnum('Label position', {
  'End': 'end',
  'Start': 'start',
})

const attributes = [`size="${size}"`]
if (showLabel) attributes.push(`label="${label}"`)
else attributes.push(`hideLabel ariaLabel="${label}"`)
if (labelPosition === 'start') attributes.push('labelPosition="start"')
if (hasDescription) attributes.push(`description="${description}"`)
if (checked) attributes.push('checked')

export default {
  example: figma.tsx`<Switch ${attributes.join(' ')} />`,
  imports: ["import { Switch } from '@kindling-ds/react'"],
  id: 'switch',
  metadata: { nestable: true },
}
