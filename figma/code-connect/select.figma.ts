// url=https://www.figma.com/design/llucUVF9uhsKKOhCMVuSpx/Kindling-%E2%80%94-Design-System?node-id=214-1255
// source=packages/react/src/Select/Select.tsx
// component=Select
//
// Code Connect v2 template — Select. Maps the Figma "Select" component set (node 214:1255) to the
// @kindling-ds/react wrapper (Web Component tag <ds-select>).
//
// Every Figma property is mapped except `State` and `Has value`, which are left out on purpose: State is a
// documentation-only variant (hover / focus are CSS states on the native control; disabled and
// invalid are booleans in code), see select.spec.json behavior[]; Has value is a Figma-only axis that
// code derives from `value`. Their absence is not an oversight.
//   Label  (TEXT)    -> label, the placeholder text (select.spec.json: the visible field label
//                       belongs to ds-field, so it is NOT the children, unlike Button's Label)
//   Size   (VARIANT) -> size, Small / Medium / Large -> sm / md / lg (03 N8a)
// `value`, `name`, `required`, `disabled` and `invalid` are code-only and have no Figma property.
// The <option> / <optgroup> children are the component's default slot and have no Figma property
// either, so the snippet shows none. The control fills its container: it has no width prop.
import figma from 'figma'

const instance = figma.selectedInstance

const label = instance.getString('Label')
const size = instance.getEnum('Size', {
  'Small': 'sm',
  'Medium': 'md',
  'Large': 'lg',
})

export default {
  example: figma.tsx`<Select size="${size}" label="${label}" />`,
  imports: ["import { Select } from '@kindling-ds/react'"],
  id: 'select',
  metadata: { nestable: true },
}
