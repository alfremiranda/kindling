// url=https://www.figma.com/design/llucUVF9uhsKKOhCMVuSpx/Kindling-%E2%80%94-Design-System?node-id=342-4568
// source=packages/react/src/Badge/Badge.tsx
// component=Badge
//
// Code Connect v2 template — Badge. Maps the Figma "Badge" component set (node 342:4568) to the
// @kindling-ds/react wrapper (Web Component tag <ds-badge>).
//
// Every Figma property is mapped:
//   Label     (TEXT)    -> children (W15): the status text
//   Icon      (BOOLEAN) -> icon, the bare attribute when on (the glyph is the tone's default)
//   Tone      (VARIANT) -> tone, Neutral / Info / Success / Warning / Danger -> neutral / info / success / warning / danger
//   Emphasis  (VARIANT) -> emphasis, Subtle / Solid -> subtle / solid
// A badge has no states and no size (24 px only at launch).
import figma from 'figma'

const instance = figma.selectedInstance

const label = instance.getString('Label')
const icon = instance.getBoolean('Icon')
const tone = instance.getEnum('Tone', {
  'Neutral': 'neutral',
  'Info': 'info',
  'Success': 'success',
  'Warning': 'warning',
  'Danger': 'danger',
})
const emphasis = instance.getEnum('Emphasis', {
  'Subtle': 'subtle',
  'Solid': 'solid',
})

const attributes = [`tone="${tone}"`, `emphasis="${emphasis}"`]
if (icon) attributes.push('icon')

export default {
  example: figma.tsx`<Badge ${attributes.join(' ')}>${label}</Badge>`,
  imports: ["import { Badge } from '@kindling-ds/react'"],
  id: 'badge',
  metadata: { nestable: true },
}
