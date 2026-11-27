// url=https://www.figma.com/design/llucUVF9uhsKKOhCMVuSpx/Kindling-%E2%80%94-Design-System?node-id=8-1054
// source=packages/react/src/Button/Button.tsx
// component=Button
//
// Code Connect v2 template — Button. Maps the Figma "Button" component set (node 8:1054) to the
// @kindling-ds/react wrapper (Web Component tag <ds-button>).
//
// Every Figma property is mapped except `State`, which is left out on purpose: it is a
// documentation-only variant (hover / focus / active are CSS states; disabled and loading are
// booleans in code), see button.spec.json behavior[]. Its absence is not an oversight.
//   Label          (TEXT)          -> children (W15)
//   Variant        (VARIANT)       -> variant
//   Size           (VARIANT)       -> size, Small / Medium / Large -> sm / md / lg (03 N8a)
//   Leading icon   (BOOLEAN)       -> leadingIcon
//   Trailing icon  (BOOLEAN)       -> trailingIcon
//   Leading        (INSTANCE_SWAP) -> <Icon slot="leading" name={...} />, name read from the
//   Trailing       (INSTANCE_SWAP) -> <Icon slot="trailing" name={...} />, swapped Icon's template
// `full-width` and `type` are code-only and have no Figma property.
//
// The icon name comes from Icon's `metadata.props.name` rather than Icon's own snippet, which
// would print <Icon name="plus" /> without the slot="leading" ds-button needs. The boolean gates
// the icon because leadingIcon / trailingIcon are what reveal the slot in the component. If a
// swap cannot be resolved, neither the icon nor its boolean is emitted: no hardcoded fallback.
import figma from 'figma'

const instance = figma.selectedInstance

const label = instance.getString('Label')
const variant = instance.getEnum('Variant', {
  'Primary': 'primary',
  'Secondary': 'secondary',
  'Outline': 'outline',
  'Ghost': 'ghost',
  'Danger': 'danger',
})
const size = instance.getEnum('Size', {
  'Small': 'sm',
  'Medium': 'md',
  'Large': 'lg',
})

function iconName(booleanProp: string, swapProp: string): string | undefined {
  if (!instance.getBoolean(booleanProp)) return undefined
  const swap = instance.getInstanceSwap(swapProp)
  if (!swap || swap.type !== 'INSTANCE') return undefined
  const resolved = swap.executeTemplate().metadata?.props?.name
  return typeof resolved === 'string' ? resolved : undefined
}

const leading = iconName('Leading icon', 'Leading')
const trailing = iconName('Trailing icon', 'Trailing')

const attributes = [`variant="${variant}"`, `size="${size}"`]
if (leading) attributes.push('leadingIcon')
if (trailing) attributes.push('trailingIcon')

const children = [
  leading && `<Icon slot="leading" name="${leading}" />`,
  label,
  trailing && `<Icon slot="trailing" name="${trailing}" />`,
].filter(Boolean)

const example =
  !leading && !trailing
    ? `<Button ${attributes.join(' ')}>${label}</Button>`
    : `<Button ${attributes.join(' ')}>\n  ${children.join('\n  ')}\n</Button>`

export default {
  example: figma.tsx`${example}`,
  imports: ["import { Button, Icon } from '@kindling-ds/react'"],
  id: 'button',
  metadata: { nestable: true },
}
