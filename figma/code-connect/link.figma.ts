// url=https://www.figma.com/design/llucUVF9uhsKKOhCMVuSpx/Kindling-%E2%80%94-Design-System?node-id=403-8598
// source=packages/react/src/Link/Link.tsx
// component=Link
//
// Code Connect v2 template — Link. Maps the Figma "Link" component set (node 403:8598) to the
// @kindling-ds/react wrapper (Web Component tag <ds-link>).
//
// Every Figma property is mapped, except the one that only documents a state:
//   Label   (TEXT)          -> children (W15): the link text
//   Variant (VARIANT)       -> variant, Inline / Standalone -> inline / standalone
//   Size    (VARIANT)       -> size, Medium / Small -> md / sm
//   Icon    (BOOLEAN)       -> the icon slot is written only when it is on
//   Glyph   (INSTANCE_SWAP) -> <Icon slot="icon" name={...} />, name read from the swapped Icon's template
//   State   (VARIANT)       -> not mapped: hover and focus are CSS states
// `href` is code-only: a link without one is text.
import figma from 'figma'

const instance = figma.selectedInstance

const label = instance.getString('Label')
const hasIcon = instance.getBoolean('Icon')
const variant = instance.getEnum('Variant', {
  'Inline': 'inline',
  'Standalone': 'standalone',
})
const size = instance.getEnum('Size', {
  'Medium': 'md',
  'Small': 'sm',
})

function glyphName(): string | undefined {
  if (!hasIcon) return undefined
  const swap = instance.getInstanceSwap('Glyph')
  if (!swap || swap.type !== 'INSTANCE') return undefined
  const resolved = swap.executeTemplate().metadata?.props?.name
  return typeof resolved === 'string' ? resolved : undefined
}

const glyph = glyphName()
const attributes = ['href="/invoices"', `variant="${variant}"`, `size="${size}"`]

const example = !glyph
  ? `<Link ${attributes.join(' ')}>${label}</Link>`
  : `<Link ${attributes.join(' ')}>\n  ${label}\n  <Icon slot="icon" name="${glyph}" />\n</Link>`

export default {
  example: figma.tsx`${example}`,
  imports: ["import { Link, Icon } from '@kindling-ds/react'"],
  id: 'link',
  metadata: { nestable: true },
}
