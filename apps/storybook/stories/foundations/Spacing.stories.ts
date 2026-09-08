import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import { P, tokens, leaves, section, label, cssValue } from './_helpers';

const meta: Meta = { title: 'Foundations/Spacing', parameters: { layout: 'fullscreen' } };
export default meta;

const bar = (path: string[], value: number) => html`
  <div style="display:grid; grid-template-columns: 180px 1fr; align-items:center; gap: 12px">
    ${label(`${path.join('/')} · ${cssValue(`--${P}-${path.join('-')}`)}`)}
    <div style="height: 16px; width: calc(var(--${P}-${path.join('-')}) * 1px); min-width: 1px; background: var(--${P}-color-action-primary-default); border-radius: 2px" title="${value}"></div>
  </div>`;

export const Scales: StoryObj = {
  render: () => html`${section('Spacing', 'inline/* is device-invariant (Semantic); stack/* and inset/* follow the Device toolbar (Layout, 05 F23). Values are unitless numbers — components wrap them in calc(var() * 1px) (F26).', html`
    <div style="display:grid; gap: 8px">${leaves(tokens.spacing).map(([, t]) => bar(t.css.replace(`--${P}-`, '').split('-'), Number(t.value)))}</div>
  `)}
  ${section('Layout', 'layout/* — gutter, columns, container widths and breakpoints per device (10-multidevice).', html`
    <div style="display:grid; gap: 6px">${leaves(tokens.layout).map(([, t]) => html`<div style="display:grid; grid-template-columns: 220px 1fr; gap:12px">${label(t.css.replace(`--${P}-`, '').replace(/-/g, '/'))}<span class="${P}-type-body-sm">${cssValue(t.css)}</span></div>`)}</div>
  `)}`,
};
