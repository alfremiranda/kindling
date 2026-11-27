// url=https://www.figma.com/design/llucUVF9uhsKKOhCMVuSpx/Kindling-%E2%80%94-Design-System?node-id=387-7586
// source=packages/react/src/Tabs/Tabs.tsx
// component=Tabs
//
// Code Connect v2 template — Tabs. Maps the Figma "Tabs" component set (node 387:7586) to the
// @kindling-ds/react wrappers (Web Component tags <ds-tabs>, <ds-tab> and <ds-tab-panel>). The Tab set (387:7526) is the atom
// <Tab>: its Selected and State variants are set by the Tabs, not by props.
//
// Every Figma property is mapped:
//   Style  (VARIANT) -> variant, Line / Pill / Segmented -> line / pill / segmented
//   Size   (VARIANT) -> size, Medium / Small -> md / sm
//   Tab 4  (BOOLEAN) -> a fourth Tab and its TabPanel are written only when it is on
//   Tab 5  (BOOLEAN) -> a fifth Tab and its TabPanel are written only when it is on
import figma from 'figma'

const instance = figma.selectedInstance

const hasTab4 = instance.getBoolean('Tab 4')
const hasTab5 = instance.getBoolean('Tab 5')
const variant = instance.getEnum('Style', {
  'Line': 'line',
  'Pill': 'pill',
  'Segmented': 'segmented',
})
const size = instance.getEnum('Size', {
  'Medium': 'md',
  'Small': 'sm',
})

const tabs = [['overview', 'Overview'], ['activity', 'Activity'], ['settings', 'Settings']]
if (hasTab4) tabs.push(['members', 'Members'])
if (hasTab5) tabs.push(['billing', 'Billing'])

const children = []
for (const [value, label] of tabs) children.push(`  <Tab value="${value}">${label}</Tab>`)
for (const [value, label] of tabs) children.push(`  <TabPanel value="${value}">${label} content</TabPanel>`)

export default {
  example: figma.tsx`<Tabs variant="${variant}" size="${size}" value="overview">
${children.join('\n')}
</Tabs>`,
  imports: ["import { Tabs, Tab, TabPanel } from '@kindling-ds/react'"],
  id: 'tabs',
  metadata: { nestable: true },
}
