// url=https://www.figma.com/design/llucUVF9uhsKKOhCMVuSpx/Kindling-%E2%80%94-Design-System?node-id=372-6735
// source=packages/react/src/Dialog/Dialog.tsx
// component=Dialog
//
// Code Connect v2 template — Dialog. Maps the Figma "Dialog" component set (node 372:6735) to the
// @kindling-ds/react wrapper (Web Component tag <ds-dialog>).
//
// Every Figma property is mapped, except the one that only documents a state:
//   Size             (VARIANT) -> size, Small / Medium / Large -> sm / md / lg
//   Intent           (VARIANT) -> intent, Default / Destructive -> default / destructive; the primary action is a danger Button when destructive
//   Close button     (BOOLEAN) -> closable, written as {false} only when it is off
//   Title text       (TEXT)    -> the title slot's text
//   Description      (BOOLEAN) -> the first paragraph of the body is written only when it is on
//   Description text (TEXT)    -> that paragraph's text
//   Body             (BOOLEAN) -> a second body block is written only when it is on
//   Footer           (BOOLEAN) -> the primary action, a <Button> in the footer slot, only when it is on
//   Secondary action (BOOLEAN) -> the cancel, an outline <Button>, written before the primary and only when Footer is on
//   Scrolling        (BOOLEAN) -> not mapped: the dividers show by themselves while the body scrolls
// `open` is code-only: the page owns it (`open={open}` and `onDsClose`).
import figma from 'figma'

const instance = figma.selectedInstance

const titleText = instance.getString('Title text')
const hasDescription = instance.getBoolean('Description')
const descriptionText = instance.getString('Description text')
const hasBody = instance.getBoolean('Body')
const hasFooter = instance.getBoolean('Footer')
const hasSecondary = instance.getBoolean('Secondary action')
const closable = instance.getBoolean('Close button')
const size = instance.getEnum('Size', {
  'Small': 'sm',
  'Medium': 'md',
  'Large': 'lg',
})
const intent = instance.getEnum('Intent', {
  'Default': 'default',
  'Destructive': 'destructive',
})

const attributes = ['open', `size="${size}"`, `intent="${intent}"`]
if (!closable) attributes.push('closable={false}')

const children = [`  <span slot="title">${titleText}</span>`]
if (hasDescription) children.push(`  <p>${descriptionText}</p>`)
if (hasBody) children.push('  <p>Body content</p>')
if (hasFooter) {
  if (hasSecondary) children.push('  <Button slot="footer" variant="outline" data-ds-close="cancel">Cancel</Button>')
  children.push(`  <Button slot="footer" variant="${intent === 'destructive' ? 'danger' : 'primary'}" data-ds-close="confirm">Confirm</Button>`)
}

export default {
  example: figma.tsx`<Dialog ${attributes.join(' ')}>
${children.join('\n')}
</Dialog>`,
  imports: ["import { Dialog, Button } from '@kindling-ds/react'"],
  id: 'dialog',
  metadata: { nestable: true },
}
