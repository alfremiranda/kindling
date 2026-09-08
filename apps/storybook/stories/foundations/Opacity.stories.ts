import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import { P, tokens, page, section, code, cssValue } from './_helpers';

const meta: Meta = { title: 'Foundations/Opacity', parameters: { layout: 'fullscreen' } };
export default meta;
export const Layers: StoryObj = {
  render: () => page('Opacity', 'Layer opacity for non-text layers only — text always uses a foreground token (05 §2.4a, F16e). Percent in Figma, 0–1 in CSS: calc(var(--' + P + '-opacity-*) / 100).', ['05 §2.4a · F16e–F16f', `${Object.keys(tokens.opacity).length} roles`, `--${P}-opacity-*`], html`
    ${section('Roles', 'A brand tile at each opacity on background/muted.', html`
      <div class="k-row">${Object.keys(tokens.opacity).map((k) => html`<div class="k-card"><div class="k-swatch" style="width:160px; background: var(--${P}-color-background-muted)"><div style="width:72px; height:36px; background: var(--${P}-color-action-primary-default); border-radius: calc(var(--${P}-radius-control) * 1px); opacity: calc(var(--${P}-opacity-${k}) / 100)"></div></div><span class="k-name ${P}-type-label-md">opacity/${k}</span><span class="k-val">${cssValue(`--${P}-opacity-${k}`)}</span></div>`)}</div>`)}
  `),
};
