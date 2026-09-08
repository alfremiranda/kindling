import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import { P, tokens, section, row, label } from './_helpers';

const meta: Meta = { title: 'Foundations/Opacity', parameters: { layout: 'fullscreen' } };
export default meta;
export const Layers: StoryObj = {
  render: () => html`${section('Opacity', 'Layer opacity only — never text (05 §2.4a, F16e). Percent in Figma, 0–1 in CSS: calc(var(--' + P + '-opacity-*) / 100).', html`
    ${row(Object.keys(tokens.opacity).map((k) => html`<div style="display:grid; gap:6px"><div style="width:96px; height:56px; background: var(--${P}-color-background-muted); border-radius: calc(var(--${P}-radius-control) * 1px); display:grid; place-content:center"><div style="width:56px; height:32px; background: var(--${P}-color-action-primary-default); border-radius: 4px; opacity: calc(var(--${P}-opacity-${k}) / 100)"></div></div>${label(`opacity/${k} · ${(tokens.opacity as any)[k].value}`)}</div>`))}
  `)}`,
};
