import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import { P, section, row, label } from './_helpers';

const meta: Meta = { title: 'Foundations/Elevation', parameters: { layout: 'fullscreen' } };
export default meta;
const levels = ['0', '1', '2', '3', '4', '5', 'inner'];
export const Shadows: StoryObj = {
  render: () => html`${section('Elevation', 'From Figma Effect Styles (05 §7). Shadow colour is color/shadow/* so one level renders in both modes — switch Mode in the toolbar.', html`
    ${row(levels.map((l) => html`<div style="display:grid; gap:10px; padding: 16px 0"><div class="${P}-elevation-${l}" style="width:120px; height:80px; border-radius: calc(var(--${P}-radius-container) * 1px); background: var(--${P}-color-background-default); border: ${l === '0' ? `1px solid var(--${P}-color-border-subtle)` : 'none'}"></div>${label(`elevation/${l}`)}</div>`))}
    ${row(['sm', 'md'].map((b) => html`<div style="display:grid; gap:10px"><div style="width:120px; height:80px; border-radius: calc(var(--${P}-radius-container) * 1px); background: var(--${P}-color-background-muted); display:grid; place-content:center; position:relative; overflow:hidden"><span class="${P}-type-heading-md" style="color: var(--${P}-color-foreground-default)">be<span style="filter: blur(var(--${P}-blur-${b}))">hind</span></span></div>${label(`effect/blur/${b}`)}</div>`))}
  `)}`,
};
