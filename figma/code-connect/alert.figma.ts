// url=https://www.figma.com/design/llucUVF9uhsKKOhCMVuSpx/Kindling-%E2%80%94-Design-System?node-id=348-5185
// source=packages/react/src/Alert/Alert.tsx
// component=Alert
//
// Code Connect v2 template — Alert. Maps the Figma "Alert" component set (node 348:5185) to the
// @kindling-ds/react wrapper (Web Component tag <ds-alert>).
//
// Every Figma property is mapped:
//   Tone          (VARIANT) -> tone, Neutral / Info / Success / Warning / Danger -> neutral / info / success / warning / danger
//   Dismissible   (BOOLEAN) -> dismissible, the bare attribute when on
//   Title         (BOOLEAN) -> the title slot is written only when it is on
//   Title text    (TEXT)    -> the title slot's text
//   Body text     (TEXT)    -> the children (W15): the message
//   Actions       (BOOLEAN) -> the first action, a <Button size="sm" variant="outline">, only when it is on
//   Second action (BOOLEAN) -> the second action, a <Button size="sm" variant="ghost">, only when Actions is on
// `live` is code-only and has no Figma property.
import figma from 'figma'

const instance = figma.selectedInstance

const hasTitle = instance.getBoolean('Title')
const titleText = instance.getString('Title text')
const bodyText = instance.getString('Body text')
const hasActions = instance.getBoolean('Actions')
const hasSecondAction = instance.getBoolean('Second action')
const dismissible = instance.getBoolean('Dismissible')
const tone = instance.getEnum('Tone', {
  'Neutral': 'neutral',
  'Info': 'info',
  'Success': 'success',
  'Warning': 'warning',
  'Danger': 'danger',
})

const attributes = [`tone="${tone}"`]
if (dismissible) attributes.push('dismissible')

const children = []
if (hasTitle) children.push(`  <span slot="title">${titleText}</span>`)
children.push(`  ${bodyText}`)
if (hasActions) {
  children.push('  <Button slot="actions" size="sm" variant="outline">Try again</Button>')
  if (hasSecondAction) children.push('  <Button slot="actions" size="sm" variant="ghost">View details</Button>')
}

export default {
  example: figma.tsx`<Alert ${attributes.join(' ')}>
${children.join('\n')}
</Alert>`,
  imports: ["import { Alert, Button } from '@kindling-ds/react'"],
  id: 'alert',
  metadata: { nestable: true },
}
