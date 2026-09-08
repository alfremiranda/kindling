import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import { P, tokens, leaves, section, row, label } from './_helpers';

const meta: Meta = { title: 'Foundations/Radius', parameters: { layout: 'fullscreen' } };
export default meta;
export const Roles: StoryObj = {
  render: () => html`${section('Radius roles', 'control · container · surface · full (05 §5). Components use the role, never a primitive step.', html`
    ${row(leaves(tokens.radius).map(([p, t]) => html`<div style="display:grid; gap:6px">
      <div style="width:96px; height:72px; background: var(--${P}-color-background-muted); border: 1px solid var(--${P}-color-border-muted); border-radius: calc(var(--${P}-radius-${p.join('-')}) * 1px)"></div>${label(`radius/${p.join('/')} · ${t.value}`)}</div>`))}
  `)}`,
};
