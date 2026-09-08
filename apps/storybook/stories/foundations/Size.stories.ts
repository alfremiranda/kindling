import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import { P, tokens, section, row, label } from './_helpers';

const meta: Meta = { title: 'Foundations/Size', parameters: { layout: 'fullscreen' } };
export default meta;
export const Tokens: StoryObj = {
  render: () => html`${section('Size', 'component · icon · border · touch (05 §6). Heights go on the inner element as min-height; icons are bound per size; borders include the 3 px focus ring and its Figma-only outer edge.', html`
    ${row(Object.keys(tokens.size.component).map((k) => html`<div style="display:grid; gap:6px"><div style="width:140px; height: calc(var(--${P}-size-component-${k}) * 1px); background: var(--${P}-color-action-primary-default); border-radius: calc(var(--${P}-radius-control) * 1px)"></div>${label(`size/component/${k} · ${(tokens.size.component as any)[k].value}`)}</div>`))}
    ${row([...Object.keys(tokens.size.icon).map((k) => html`<div style="display:grid; gap:6px; justify-items:center"><div style="width: calc(var(--${P}-size-icon-${k}) * 1px); height: calc(var(--${P}-size-icon-${k}) * 1px); background: var(--${P}-color-foreground-default); border-radius: 4px"></div>${label(`icon/${k}`)}</div>`), ...Object.keys(tokens.size.touch).map((k) => html`<div style="display:grid; gap:6px; justify-items:center"><div style="width: calc(var(--${P}-size-touch-${k}) * 1px); height: calc(var(--${P}-size-touch-${k}) * 1px); border: 1px dashed var(--${P}-color-border-default); border-radius: 4px"></div>${label(`touch/${k}`)}</div>`)])}
    ${row(Object.keys(tokens.size.border).map((k) => html`<div style="display:grid; gap:6px"><div style="width:96px; height:48px; border-radius: calc(var(--${P}-radius-control) * 1px); border: calc(var(--${P}-size-border-${k}) * 1px) solid var(--${P}-color-${k.startsWith('focus') ? 'action-primary-focus' : k === 'strong' ? 'border-strong' : 'border-default'})"></div>${label(`border/${k} · ${(tokens.size.border as any)[k].value}`)}</div>`))}
  `)}`,
};
