import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import { P, tokens, section, row, label } from './_helpers';

const meta: Meta = { title: 'Foundations/Motion', parameters: { layout: 'fullscreen' } };
export default meta;
const durations = Object.keys(tokens.duration);
const easings = [...Object.keys(tokens.easing).map((k) => `easing-${k}`), ...Object.keys(tokens.spring).map((k) => `spring-${k}`)];

export const Tokens: StoryObj = {
  render: () => html`
    <style>
      .${P}-motion-demo { width: 48px; height: 48px; border-radius: calc(var(--${P}-radius-control) * 1px); background: var(--${P}-color-action-primary-default); transition-property: transform; transform: translateX(0); }
      .${P}-motion-track:hover .${P}-motion-demo { transform: translateX(120px); }
    </style>
    ${section('Duration', 'Hover a track. Durations are ms (Figma Timing → ms, 05 F38b); with Motion = reduced in the toolbar, or prefers-reduced-motion, every duration is 0 and easings are linear.', html`
      <div style="display:grid; gap:10px">${durations.map((d) => html`<div class="${P}-motion-track" style="display:grid; grid-template-columns: 200px 1fr; align-items:center; gap:12px">${label(`duration/${d} · ${(tokens.duration as any)[d].value}`)}<div style="width:200px"><div class="${P}-motion-demo" style="transition-duration: var(--${P}-duration-${d}); transition-timing-function: var(--${P}-easing-standard)"></div></div></div>`)}</div>
    `)}
    ${section('Easing', 'Bezier easings map to cubic-bezier(); springs carry the nearest curve in CSS and the real spring (stiffness/damping) in tokens.ts (05 F38d).', html`
      <div style="display:grid; gap:10px">${easings.map((e) => html`<div class="${P}-motion-track" style="display:grid; grid-template-columns: 200px 1fr; align-items:center; gap:12px">${label(e.replace('-', '/'))}<div style="width:200px"><div class="${P}-motion-demo" style="transition-duration: var(--${P}-duration-slow); transition-timing-function: var(--${P}-${e})"></div></div></div>`)}</div>
    `)}`,
};
