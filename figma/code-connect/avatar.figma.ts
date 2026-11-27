// url=https://www.figma.com/design/llucUVF9uhsKKOhCMVuSpx/Kindling-%E2%80%94-Design-System?node-id=396-8344
// source=packages/react/src/Avatar/Avatar.tsx
// component=Avatar
//
// Code Connect v2 template — Avatar. Maps the Figma "Avatar" component set (node 396:8344) to the
// @kindling-ds/react wrapper (Web Component tag <ds-avatar>). The Avatar Group set (399:8376) is <AvatarGroup>; the Avatar Status
// set (396:8223) is the dot, drawn from `status`.
//
// Every Figma property is mapped:
//   Type     (VARIANT) -> not mapped: it is derived in code (the image once `src` loads, else the initials, else the icon), so the snippet
//                         writes a name and the initials and the page adds `src`
//   Size     (VARIANT) -> size, XS / Small / Medium / Large -> xs / sm / md / lg
//   Shape    (VARIANT) -> shape, Circle / Square -> circle / square
//   Initials (TEXT)    -> initials
//   Status   (BOOLEAN) -> status, written as "online" only when it is on
import figma from 'figma'

const instance = figma.selectedInstance

const initials = instance.getString('Initials')
const hasStatus = instance.getBoolean('Status')
const size = instance.getEnum('Size', {
  'XS': 'xs',
  'Small': 'sm',
  'Medium': 'md',
  'Large': 'lg',
})
const shape = instance.getEnum('Shape', {
  'Circle': 'circle',
  'Square': 'square',
})

const attributes = ['name="Alfredo Miranda"', `initials="${initials}"`]
attributes.push(`size="${size}"`, `shape="${shape}"`)
if (hasStatus) attributes.push('status="online"')

export default {
  example: figma.tsx`<Avatar ${attributes.join(' ')} />`,
  imports: ["import { Avatar } from '@kindling-ds/react'"],
  id: 'avatar',
  metadata: { nestable: true },
}
