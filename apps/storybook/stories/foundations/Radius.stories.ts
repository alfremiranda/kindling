import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import { P, tokens, leaves, page, section, code, cssValue } from './_helpers';

const meta: Meta = { title: 'Foundations/Radius', parameters: { layout: 'fullscreen' } };
export default meta;
export const Roles: StoryObj = {
  render: () => page('Radius', 'Four roles instead of a numeric scale: control for inputs and buttons, container for cards and menus, surface for sheets and dialogs, full for pills and avatars. Components bind the role; the kickoff "radius personality" (sharp · soft · round) retunes the primitives behind them (05 §5).', ['05 §5 · F25', '4 roles', `--${P}-radius-*`], html`
    ${section('Roles', 'The same 160 × 96 tile with each role applied.', html`
      <div class="k-row">${leaves(tokens.radius).map(([, t]) => html`<div class="k-card"><div style="width:160px; height:96px; background: var(--${P}-color-background-muted); border: calc(var(--${P}-size-border-default) * 1px) solid var(--${P}-color-border-muted); border-radius: calc(var(${t.css}) * 1px)"></div><span class="k-name ${P}-type-label-md">${t.css.replace(`--${P}-`, '').replace(/-/g, '/')}</span><span class="k-val">${cssValue(t.css)}</span>${code(t.css)}</div>`)}</div>`)}
  `),
};
