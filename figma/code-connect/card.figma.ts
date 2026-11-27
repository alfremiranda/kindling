// url=https://www.figma.com/design/llucUVF9uhsKKOhCMVuSpx/Kindling-%E2%80%94-Design-System?node-id=366-6223
// source=packages/react/src/Card/Card.tsx
// component=Card
//
// Code Connect v2 template — Card. Maps the Figma "Card" component set (node 366:6223) to the
// @kindling-ds/react wrapper (Web Component tag <ds-card>).
//
// Every Figma property is mapped:
//   Variant          (VARIANT) -> variant, Outlined / Elevated -> outlined / elevated
//   Media            (BOOLEAN) -> the media slot (an img) is written only when it is on
//   Title text       (TEXT)    -> the title slot's text (a heading)
//   Description      (BOOLEAN) -> the description slot is written only when it is on
//   Description text (TEXT)    -> the description slot's text
//   Body             (BOOLEAN) -> the default slot is written only when it is on
//   Footer           (BOOLEAN) -> the first action, a <Button size="sm"> in the footer slot, only when it is on
//   Second action    (BOOLEAN) -> the second action, a ghost <Button size="sm">, only when Footer is on
import figma from 'figma'

const instance = figma.selectedInstance

const hasMedia = instance.getBoolean('Media')
const titleText = instance.getString('Title text')
const hasDescription = instance.getBoolean('Description')
const descriptionText = instance.getString('Description text')
const hasBody = instance.getBoolean('Body')
const hasFooter = instance.getBoolean('Footer')
const hasSecondAction = instance.getBoolean('Second action')
const variant = instance.getEnum('Variant', {
  'Outlined': 'outlined',
  'Elevated': 'elevated',
})

const children = []
if (hasMedia) children.push('  <img slot="media" src="/media.jpg" alt="" />')
children.push(`  <h3 slot="title">${titleText}</h3>`)
if (hasDescription) children.push(`  <p slot="description">${descriptionText}</p>`)
if (hasBody) children.push('  <p>Body content</p>')
if (hasFooter) {
  children.push('  <Button slot="footer" size="sm">Upgrade</Button>')
  if (hasSecondAction) children.push('  <Button slot="footer" size="sm" variant="ghost">Compare plans</Button>')
}

export default {
  example: figma.tsx`<Card variant="${variant}">
${children.join('\n')}
</Card>`,
  imports: ["import { Card, Button } from '@kindling-ds/react'"],
  id: 'card',
  metadata: { nestable: true },
}
