// url=https://www.figma.com/design/llucUVF9uhsKKOhCMVuSpx/Kindling-%E2%80%94-Design-System?node-id=246-1628
// source=packages/react/src/Field/Field.tsx
// component=Field
//
// Code Connect v2 template — Field. Maps the Figma "Field" component set (node 246:1628) to the
// @kindling-ds/react wrapper (Web Component tag <ds-field>).
//
// Every Figma property is mapped except `Count`, which is left out on purpose (below):
//   Label         (TEXT)    -> label
//   Message       (TEXT)    -> message, helper text or the error message (one node)
//   Required      (BOOLEAN) -> required
//   Show message  (BOOLEAN) -> showMessage, written only when it is off: true is the default
//   Size          (VARIANT) -> size, Small / Medium / Large -> sm / md / lg (03 N8a)
//   State         (VARIANT) -> invalid, Default -> false, Error -> true. State is a variant in Figma
//                              and a boolean in code (field.spec.json props[invalid]); the drift test
//                              checks that exactly one Figma value means true.
// `for` is code-only and has no Figma property.
//   Counter       (BOOLEAN) -> counter, the bare attribute when on (max is the slotted control's maxlength)
//   Group         (VARIANT) -> group, the bare attribute when true. Group is a variant in Figma and a boolean in code
//                              (field.spec.json props[group]); the drift test checks that exactly one Figma value means
//                              true. The field also finds a group by itself (more than one control, or a radio set).
// `Count` is left out on purpose: it is the sample text of the counter in the Figma drawing; code computes it
// from the control's value length (field.spec.json props[count]).
//
// The slotted control is not a property: it is an exposed nested instance, and a template cannot
// resolve a nested instance that is not a swap, so the snippet shows a placeholder where the control
// goes and names no component. That is deliberate: a hard-coded <Select /> would be wrong the day Input
// uses this wrapper (W15, field.spec.json flags[control-agnostic]).
import figma from 'figma'

const instance = figma.selectedInstance

const label = instance.getString('Label')
const message = instance.getString('Message')
const required = instance.getBoolean('Required')
const showMessage = instance.getBoolean('Show message')
const counter = instance.getBoolean('Counter')
const size = instance.getEnum('Size', {
  'Small': 'sm',
  'Medium': 'md',
  'Large': 'lg',
})
const invalid = instance.getEnum('State', {
  'Default': false,
  'Error': true,
})
const group = instance.getEnum('Group', {
  'false': false,
  'true': true,
})

const attributes = [`label="${label}"`, `size="${size}"`]
if (required) attributes.push('required')
if (invalid) attributes.push('invalid')
if (counter) attributes.push('counter')
if (group) attributes.push('group')
attributes.push(showMessage ? `message="${message}"` : 'showMessage={false}')

export default {
  example: figma.tsx`<Field ${attributes.join(' ')}>
  {/* the slotted control */}
</Field>`,
  imports: ["import { Field } from '@kindling-ds/react'"],
  id: 'field',
  metadata: { nestable: true },
}
