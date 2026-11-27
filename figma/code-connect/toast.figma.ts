// url=https://www.figma.com/design/llucUVF9uhsKKOhCMVuSpx/Kindling-%E2%80%94-Design-System?node-id=359-5719
// source=packages/react/src/Toast/Toast.tsx
// component=Toast
//
// Code Connect v2 template — Toast. Maps the Figma "Toast" component set (node 359:5719) to the
// @kindling-ds/react wrapper (Web Component tag <ds-toast>). In an app a toast is shown with toast({ ... }) or placed in a <Toaster />.
//
// Every Figma property is mapped:
//   Tone         (VARIANT) -> tone, Neutral / Info / Success / Warning / Danger -> neutral / info / success / warning / danger
//   Icon         (BOOLEAN) -> icon={false}, written only when it is off (the default is on)
//   Close        (BOOLEAN) -> closable={false}, written only when it is off (the default is on)
//   Title        (BOOLEAN) -> the title slot is written only when it is on
//   Title text   (TEXT)    -> the title slot's text
//   Message      (BOOLEAN) -> the children are written only when it is on
//   Message text (TEXT)    -> the children (W15): the message
//   Action       (BOOLEAN) -> a <Button slot="action" size="sm" variant="ghost">, only when it is on
// `duration` is code-only and has no Figma property.
import figma from 'figma'

const instance = figma.selectedInstance

const hasTitle = instance.getBoolean('Title')
const titleText = instance.getString('Title text')
const hasMessage = instance.getBoolean('Message')
const messageText = instance.getString('Message text')
const hasAction = instance.getBoolean('Action')
const closable = instance.getBoolean('Close')
const icon = instance.getBoolean('Icon')
const tone = instance.getEnum('Tone', {
  'Neutral': 'neutral',
  'Info': 'info',
  'Success': 'success',
  'Warning': 'warning',
  'Danger': 'danger',
})

const attributes = [`tone="${tone}"`]
if (!icon) attributes.push('icon={false}')
if (!closable) attributes.push('closable={false}')

const children = []
if (hasTitle) children.push(`  <span slot="title">${titleText}</span>`)
if (hasMessage) children.push(`  ${messageText}`)
if (hasAction) children.push('  <Button slot="action" size="sm" variant="ghost">Undo</Button>')

export default {
  example: figma.tsx`<Toast ${attributes.join(' ')}>
${children.join('\n')}
</Toast>`,
  imports: ["import { Toast, Button } from '@kindling-ds/react'"],
  id: 'toast',
  metadata: { nestable: true },
}
