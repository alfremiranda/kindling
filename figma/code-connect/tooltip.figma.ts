// url=https://www.figma.com/design/llucUVF9uhsKKOhCMVuSpx/Kindling-%E2%80%94-Design-System?node-id=378-7284
// source=packages/react/src/Tooltip/Tooltip.tsx
// component=Tooltip
//
// Code Connect v2 template — Tooltip. Maps the Figma "Tooltip" component set (node 378:7284) to the
// @kindling-ds/react wrapper (Web Component tag <ds-tooltip>).
//
// Every Figma property is mapped:
//   Label     (TEXT)    -> children (W15): the hint
//   Placement (VARIANT) -> placement, Top / Bottom / Start / End -> top / bottom / start / end
//   Arrow     (BOOLEAN) -> arrow, written only when it is off (arrow={false}): on is the default
// `for` (the trigger's id), `open` and `purpose` are code-only. A tooltip has no states: it is shown or not.
import figma from 'figma'

const instance = figma.selectedInstance

const label = instance.getString('Label')
const arrow = instance.getBoolean('Arrow')
const placement = instance.getEnum('Placement', {
  'Top': 'top',
  'Bottom': 'bottom',
  'Start': 'start',
  'End': 'end',
})

const attributes = ['for="trigger"', `placement="${placement}"`]
if (!arrow) attributes.push('arrow={false}')

export default {
  example: figma.tsx`<Tooltip ${attributes.join(' ')}>${label}</Tooltip>`,
  imports: ["import { Tooltip } from '@kindling-ds/react'"],
  id: 'tooltip',
  metadata: { nestable: true },
}
