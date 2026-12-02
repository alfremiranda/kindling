// url=https://www.figma.com/design/llucUVF9uhsKKOhCMVuSpx/Kindling-%E2%80%94-Design-System?node-id=63-560
// source=packages/react/src/Icon/Icon.tsx
// component=Icon
//
// Code Connect v2 template — Icon. Maps the Figma "Icon" component set (node 63:560) to the
// @kindling-ds/react wrapper (Web Component tag <ds-icon>).
//
// The keys of the `Name` map are the Figma variant values, in Figma's own sentence case
// ("Chevron down", "X"), not the code-side kebab-case ids; the values are the ids in glyphs.ts.
// A key that does not match a Figma value makes `name` undefined for that variant (v1 shipped
// kebab-case keys and would have rendered `name={undefined}` for every icon, and still parsed).
// figma/code-connect.test.ts compares both sides against the recorded Figma values and glyphs.ts.
//
// `size` and `label` have no Figma property (code-only, 03 N8a / icon.spec.json), so the snippet
// shows neither. `metadata.props.name` hands the resolved id to a parent template (Button reads
// it for its Leading / Trailing instance swaps).
import figma from 'figma'

const instance = figma.selectedInstance

const name = instance.getEnum('Name', {
  'Plus': 'plus',
  'Minus': 'minus',
  'X': 'x',
  'Check': 'check',
  'Chevron down': 'chevron-down',
  'Chevron up': 'chevron-up',
  'Chevron left': 'chevron-left',
  'Chevron right': 'chevron-right',
  'Arrow left': 'arrow-left',
  'Arrow right': 'arrow-right',
  'Search': 'search',
  'Info': 'info',
  'Alert circle': 'alert-circle',
  'Alert triangle': 'alert-triangle',
  'Check circle': 'check-circle',
  'Loader': 'loader',
  'Eye': 'eye',
  'Calendar': 'calendar',
  'Trash': 'trash',
  'External link': 'external-link',
  'Copy': 'copy',
  'More horizontal': 'more-horizontal',
  'User': 'user',
  'Sun': 'sun',
  'Moon': 'moon',
  'Download': 'download',
})

export default {
  example: figma.tsx`<Icon name="${name}" />`,
  imports: ["import { Icon } from '@kindling-ds/react'"],
  id: 'icon',
  metadata: { nestable: true, props: { name } },
}
