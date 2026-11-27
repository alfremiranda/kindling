// url=https://www.figma.com/design/llucUVF9uhsKKOhCMVuSpx/Kindling-%E2%80%94-Design-System?node-id=303-2284
// source=packages/react/src/Textarea/Textarea.tsx
// component=Textarea
//
// Code Connect v2 template — Textarea. Maps the Figma "Textarea" component set (node 303:2284) to the
// @kindling-ds/react wrapper (Web Component tag <ds-textarea>).
//
// Every Figma property is mapped except `State` and `Has value`, which are left out on purpose: State is a
// documentation-only variant (hover / focus are CSS states, disabled / read-only / invalid are booleans in
// code) and Has value is a Figma-only axis (code derives it from `value`), see textarea.spec.json stateModel.
// Their absence is not an oversight.
//   Text          (TEXT)    -> placeholder (textarea.spec.json: the visible field label belongs to ds-field, and
//                              Figma's Text shows the value in the Has value and Read-only drawings)
//   Size          (VARIANT) -> size, Small / Medium / Large -> sm / md / lg (03 N8a)
// `value`, `rows`, `maxlength`, `minlength`, `name`, `autocomplete`, `required`, `disabled`, `readonly` and
// `invalid` are code-only and have no Figma property. The height comes from `rows` (default 3), not from size,
// and the control fills its container: it has no width prop.
import figma from 'figma'

const instance = figma.selectedInstance

const placeholder = instance.getString('Text')
const size = instance.getEnum('Size', {
  'Small': 'sm',
  'Medium': 'md',
  'Large': 'lg',
})

export default {
  example: figma.tsx`<Textarea size="${size}" placeholder="${placeholder}" />`,
  imports: ["import { Textarea } from '@kindling-ds/react'"],
  id: 'textarea',
  metadata: { nestable: true },
}
