// url=https://www.figma.com/design/llucUVF9uhsKKOhCMVuSpx/Kindling-%E2%80%94-Design-System?node-id=294-1822
// source=packages/react/src/Input/Input.tsx
// component=Input
//
// Code Connect v2 template — Input. Maps the Figma "Input" component set (node 294:1822) to the
// @kindling-ds/react wrapper (Web Component tag <ds-input>).
//
// Every Figma property is mapped except `State` and `Has value`, which are left out on purpose: State is a
// documentation-only variant (hover / focus are CSS states, disabled / read-only / invalid are booleans in
// code) and Has value is a Figma-only axis (code derives it from `value`), see input.spec.json stateModel.
// Their absence is not an oversight.
//   Text          (TEXT)    -> placeholder (input.spec.json: the visible field label belongs to ds-field, and
//                              Figma's Text shows the value in the Has value and Read-only drawings)
//   Size          (VARIANT) -> size, Small / Medium / Large -> sm / md / lg (03 N8a)
//   Leading icon  (BOOLEAN) -> leadingIcon, the bare attribute when on
//   Clear button  (BOOLEAN) -> clearable, written only when it is off: true is the default
// `value`, `type`, `name`, `autocomplete`, `required`, `disabled`, `readonly` and `invalid` are code-only and have
// no Figma property. The control fills its container: it has no width prop.
//
// The leading icon is an exposed nested instance, not a swap, and a template cannot resolve a nested instance
// that is not a swap, so the snippet shows a placeholder where the icon goes and names no glyph.
import figma from 'figma'

const instance = figma.selectedInstance

const placeholder = instance.getString('Text')
const size = instance.getEnum('Size', {
  'Small': 'sm',
  'Medium': 'md',
  'Large': 'lg',
})
const leadingIcon = instance.getBoolean('Leading icon')
const clearable = instance.getBoolean('Clear button')

const attributes = [`size="${size}"`, `placeholder="${placeholder}"`]
if (leadingIcon) attributes.push('leadingIcon')
if (!clearable) attributes.push('clearable={false}')

export default {
  example: leadingIcon
    ? figma.tsx`<Input ${attributes.join(' ')}>
  {/* one <Icon slot="leading" /> */}
</Input>`
    : figma.tsx`<Input ${attributes.join(' ')} />`,
  imports: ["import { Input } from '@kindling-ds/react'"],
  id: 'input',
  metadata: { nestable: true },
}
