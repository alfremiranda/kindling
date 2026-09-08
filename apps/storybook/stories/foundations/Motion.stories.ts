import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import { P, tokens, page, section, code, cssValue } from './_helpers';

const meta: Meta = { title: 'Foundations/Motion', parameters: { layout: 'fullscreen' } };
export default meta;
const durations = Object.keys(tokens.duration);
const easings = [...Object.keys(tokens.easing).map((k) => `easing-${k}`), ...Object.keys(tokens.spring).map((k) => `spring-${k}`)];

export const Tokens: StoryObj = {
  render: () => page('Motion', 'Durations, easings and springs from the Figma Motion collection (Timing and Easing variables). Hover a track to play it. With Motion set to reduced in the toolbar, or prefers-reduced-motion on your OS, every duration is 0 and every easing is linear (05 §10, F38).', ['05 §10 · F38a–F38d', `${durations.length} durations · ${easings.length} easings`, 'default · reduced', `--${P}-duration-* · --${P}-easing-*`], html`
    <style>
      .k-track { display: grid; grid-template-columns: 220px 90px 1fr; align-items: center; gap: 12px; padding: 8px 0; border-bottom: 1px solid var(--${P}-color-border-subtle); }
      .k-track:hover .k-dot { transform: translateX(200px); }
      .k-dot { width: 32px; height: 32px; border-radius: calc(var(--${P}-radius-control) * 1px); background: var(--${P}-color-action-primary-default); transition-property: transform; transform: translateX(0); }
    </style>
    ${section('Duration', 'Figma stores Timing in seconds; the sync emits ms (F38b). stagger is the gap between children in sequence() (09 M15).', html`
      <div>${durations.map((d) => html`<div class="k-track">${code(`duration/${d}`)}<span class="k-val">${cssValue(`--${P}-duration-${d}`)}</span><div style="width:240px"><div class="k-dot" style="transition-duration: var(--${P}-duration-${d}); transition-timing-function: var(--${P}-easing-standard)"></div></div></div>`)}</div>`)}
    ${section('Easing', 'Beziers map to cubic-bezier(); springs carry the nearest curve in CSS and the real stiffness/damping in tokens.ts for the @' + P + '/motion presets (F38d).', html`
      <div>${easings.map((e) => html`<div class="k-track">${code(e.replace('-', '/'))}<span class="k-val" style="white-space:nowrap; overflow:hidden; text-overflow:ellipsis">${cssValue(`--${P}-${e}`)}</span><div style="width:240px"><div class="k-dot" style="transition-duration: var(--${P}-duration-slow); transition-timing-function: var(--${P}-${e})"></div></div></div>`)}</div>`)}
  `),
};
