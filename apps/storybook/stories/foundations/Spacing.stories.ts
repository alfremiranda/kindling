import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import { P, tokens, leaves, page, section, code, cssValue } from './_helpers';

const meta: Meta = { title: 'Foundations/Spacing', parameters: { layout: 'fullscreen' } };
export default meta;

const bar = (css: string) => html`<tr><td>${code(css.replace(`--${P}-`, '').replace(/-/g, '/'))}</td><td style="width:60px">${cssValue(css)}</td><td><div style="height: 14px; width: calc(var(${css}) * 1px); min-width: 2px; background: var(--${P}-color-action-primary-default); border-radius: 2px"></div></td></tr>`;

export const Scales: StoryObj = {
  render: () => page('Spacing', 'Unitless numbers that components wrap in calc(var() * 1px) (05 F26). inline/* is the same on every device; stack/* and inset/* tighten on tablet and mobile (F23). The Layout tokens beneath carry gutters, columns, containers and breakpoints (10-multidevice).', ['05 §4 · F22–F24', `${leaves(tokens.spacing).length} spacing tokens`, `${leaves(tokens.layout).length} layout tokens`, `--${P}-spacing-*`], html`
    ${section('Inline', 'Gaps and horizontal padding inside a component: icon-to-label, button padding, chip padding. Device-invariant.', html`<table class="k-table ${P}-type-body-sm"><tbody>${leaves(tokens.spacing.inline).map(([, t]) => bar(t.css))}</tbody></table>`)}
    ${section('Stack', 'Vertical rhythm between blocks. Follows the Device toolbar.', html`<table class="k-table ${P}-type-body-sm"><tbody>${leaves(tokens.spacing.stack).map(([, t]) => bar(t.css))}</tbody></table>`)}
    ${section('Inset', 'Padding of containers: cards, panels, sheets. Follows the Device toolbar.', html`<table class="k-table ${P}-type-body-sm"><tbody>${leaves(tokens.spacing.inset).map(([, t]) => bar(t.css))}</tbody></table>`)}
    ${section('Layout', 'Gutter, column count, container widths and breakpoints per device. 0 means "none" (no max width on tablet/mobile; mobile starts at 0).', html`
      <div class="k-grid" style="--k-col: 200px">${leaves(tokens.layout).map(([, t]) => html`<div class="k-card"><span class="${P}-type-heading-sm" style="color: var(--${P}-color-foreground-strong)">${cssValue(t.css)}</span>${code(t.css.replace(`--${P}-`, '').replace(/-/g, '/'))}</div>`)}</div>`)}
  `),
};
