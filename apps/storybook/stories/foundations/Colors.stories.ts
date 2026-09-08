import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import { P, tokens, leaves, section, row, swatch, label } from './_helpers';

const meta: Meta = { title: 'Foundations/Colors', parameters: { layout: 'fullscreen' } };
export default meta;

const ramp = (concept: 'background' | 'foreground' | 'border') => leaves((tokens.color as any)[concept]).map(([p, t]) => p[p.length - 1]);

export const Semantic: StoryObj = {
  name: 'Semantic',
  render: () => html`
    ${section('Emphasis ramp', 'background · foreground · border — subtle · muted · default · strong · inverse (05 §2.2). Switch Mode in the toolbar; every value comes from tokens.css.', html`
      ${row(ramp('background').map((s) => html`
        <div style="display:grid; gap:6px; width:150px">
          <div style="height:72px; border-radius: calc(var(--${P}-radius-control) * 1px); background: var(--${P}-color-background-${s}); border: calc(var(--${P}-size-border-default) * 1px) solid var(--${P}-color-border-${s === 'inverse' ? 'inverse' : 'muted'}); display:grid; place-content:center; color: var(--${P}-color-foreground-${s === 'inverse' ? 'inverse' : 'default'})" class="${P}-type-label-md">background/${s}</div>
          ${label(`--${P}-color-background-${s}`)}
        </div>`))}
      ${row(ramp('foreground').map((s) => html`
        <div style="display:grid; gap:6px; width:150px">
          <div style="height:56px; display:flex; align-items:center; padding: 0 12px; border-radius: calc(var(--${P}-radius-control) * 1px); background: var(--${P}-color-background-${s === 'inverse' ? 'inverse' : 'default'}); border: 1px solid var(--${P}-color-border-subtle); color: var(--${P}-color-foreground-${s})" class="${P}-type-body-md">foreground/${s}</div>
          ${label(`--${P}-color-foreground-${s}`)}
        </div>`))}
      ${row(ramp('border').map((s) => html`
        <div style="display:grid; gap:6px; width:150px">
          <div style="height:56px; border-radius: calc(var(--${P}-radius-control) * 1px); background: var(--${P}-color-background-${s === 'inverse' ? 'inverse' : 'default'}); border: 2px solid var(--${P}-color-border-${s})"></div>
          ${label(`--${P}-color-border-${s}`)}
        </div>`))}
    `)}
    ${section('Action', 'action/<intent>/<state> — default · hover · active · focus (ring) · disabled (05 §2.3, F14a–F14c).', html`
      ${Object.keys(tokens.color.action).map((intent) => row(Object.keys((tokens.color.action as any)[intent]).map((st) => html`
        <div style="display:grid; gap:6px; width:110px">
          <div style="height:40px; border-radius: calc(var(--${P}-radius-control) * 1px); background: ${st === 'focus' ? `var(--${P}-color-action-${intent}-default)` : `var(--${P}-color-action-${intent}-${st})`}; ${st === 'focus' ? `outline: calc(var(--${P}-size-border-focus) * 1px) solid var(--${P}-color-action-${intent}-focus); outline-offset: calc(var(--${P}-size-border-focus) * 1px);` : ''} display:grid; place-content:center; color: var(--${P}-color-foreground-${['secondary', 'neutral'].includes(intent) ? (st === 'disabled' ? 'disabled' : 'default') : 'inverse'})" class="${P}-type-label-md">${st}</div>
          ${label(`${intent}/${st}`)}
        </div>`)))}
    `)}
    ${section('Status · Accent · Overlay', 'status/<intent>/{background,foreground,border} (never brand) · accent/1–8 · overlay/* on background/muted (05 §2.4).', html`
      ${row(Object.keys(tokens.color.status).map((i) => html`
        <span class="${P}-type-label-md" style="padding: 4px 10px; border-radius: 999px; background: var(--${P}-color-status-${i}-background); color: var(--${P}-color-status-${i}-foreground); border: 1px solid var(--${P}-color-status-${i}-border)">${i}</span>`))}
      ${row(leaves(tokens.color.accent).map(([, t]) => swatch(t.css, t.css.replace(`--${P}-color-`, '').replace('-', '/'), { w: 72, h: 40 })))}
      ${row(leaves(tokens.color.overlay).map(([, t]) => html`
        <div style="display:grid; gap:6px; width:110px">
          <div style="height:48px; border-radius: calc(var(--${P}-radius-control) * 1px); background: var(--${P}-color-background-muted); position:relative; overflow:hidden">
            <div style="position:absolute; inset:0; background: var(${t.css})"></div>
          </div>${label(t.css.replace(`--${P}-color-`, '').replace('-', '/'))}</div>`))}
    `)}`,
};

export const Primitives: StoryObj = {
  render: () => {
    const hues = Object.keys(tokens.color).filter(() => false); // primitives are not in tokens.ts (R1); read the CSS custom properties instead
    const ramps = ['gray', 'brand', 'red', 'green', 'amber', 'blue'];
    const steps = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900', '950', '1000'];
    return html`${section('Primitive ramps', 'Twelve OKLCH steps per hue (05 F8). Primitives are --' + P + '-primitive-* and never consumed by components (R1); shown here for the designer only.', html`
      ${ramps.map((h) => html`<div style="display:grid; gap:6px">${label(`color/${h}`)}<div style="display:flex; gap:4px">${steps.map((s) => html`<div title="${h}/${s}" style="width:56px; height:40px; border-radius:6px; background: var(--${P}-primitive-color-${h}-${s})"></div>`)}</div></div>`)}
    `)}`;
  },
};
