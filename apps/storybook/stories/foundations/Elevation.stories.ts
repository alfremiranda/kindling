import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import { P, page, section, code, cssValue } from './_helpers';

const meta: Meta = { title: 'Foundations/Elevation', parameters: { layout: 'fullscreen' } };
export default meta;
const levels = ['0', '1', '2', '3', '4', '5', 'inner'];
export const Shadows: StoryObj = {
  render: () => page('Elevation', 'Six levels plus an inner shadow, synced from Figma Effect Styles. Shadow colours are color/shadow/* — semantic tokens with a value per Mode — so one level renders correctly in light and dark (05 §7, F29–F31). Blur comes as two effect tokens.', ['05 §7 · F29–F31', '7 levels · 2 blurs', `.${P}-elevation-* · --${P}-elevation-*`], html`
    ${section('Levels', 'Cards on background/default. Level 0 is flat (border only); 5 is a floating layer such as a dialog.', html`
      <div class="k-row" style="padding: 24px 0">${levels.map((l) => html`<div class="k-card" style="border-color: transparent; background: transparent"><div class="${P}-elevation-${l}" style="width:160px; height:100px; border-radius: calc(var(--${P}-radius-container) * 1px); background: var(--${P}-color-background-default); border: ${l === '0' ? `1px solid var(--${P}-color-border-subtle)` : 'none'}"></div><span class="k-name ${P}-type-label-md">elevation/${l}</span>${code(`--${P}-elevation-${l}`)}</div>`)}</div>`)}
    ${section('Blur', 'blur/sm is a layer blur (filter); blur/md a backdrop blur for glass surfaces (backdrop-filter).', html`
      <div class="k-row">${['sm', 'md'].map((b) => html`<div class="k-card"><div style="width:160px; height:100px; border-radius: calc(var(--${P}-radius-container) * 1px); background: var(--${P}-color-background-muted); display:grid; place-content:center; overflow:hidden"><span class="${P}-type-heading-md" style="color: var(--${P}-color-foreground-default)">be<span style="filter: blur(var(--${P}-blur-${b}))">hind</span></span></div><span class="k-name ${P}-type-label-md">effect/blur/${b}</span><span class="k-val">${cssValue(`--${P}-blur-${b}`)}</span></div>`)}</div>`)}
  `),
};
