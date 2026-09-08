import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import { P, tokens, cssValue, page, section, code } from './_helpers';

const meta: Meta = { title: 'Foundations/Responsive', parameters: { layout: 'fullscreen' } };
export default meta;

const DEVICES = [
  { name: 'mobile', range: '0 – 767', input: 'touch, one hand, thumb reach', posture: 'portrait, held' },
  { name: 'tablet', range: '768 – 1279', input: 'touch + occasional keyboard/pointer', posture: 'both orientations, lap or stand' },
  { name: 'desktop', range: '≥ 1280', input: 'pointer + keyboard', posture: 'landscape, seated' },
] as const;

export const Devices: StoryObj = {
  render: () => page('Responsive · Devices', 'Devices are an intent (who is holding what); breakpoints and container queries are the implementation (10-multidevice §1, §2). Switch the Device toolbar to see the Layout token values change, and the canvas resize to the matching Storybook viewport (D2, D24) — the two always agree, since Device drives Viewport.', ['10-multidevice §1–§2', 'D1–D8', `--${P}-layout-breakpoint-*`], html`
    ${section('The three devices', 'Mobile-first CSS: base styles are mobile, min-width media queries add tablet and desktop (D1). Orientation is not a device — tablet landscape still behaves as tablet (D4).', html`
      <table class="k-table ${P}-type-body-sm">
        <thead><tr><th>Device</th><th>Viewport (CSS px)</th><th>Input</th><th>Posture</th></tr></thead>
        <tbody>${DEVICES.map((d) => html`<tr><td>${code(d.name)}</td><td>${d.range}</td><td>${d.input}</td><td>${d.posture}</td></tr>`)}</tbody>
      </table>`)}
    ${section('Viewport vs container', 'Pages and templates respond to the viewport — how many panes, where navigation goes (D5). Components respond to their own container via @container, not the viewport: a Card in a 320px sidebar lays out like mobile even on desktop (D6). Container thresholds reuse the layout tokens as names — see the Containers story.', html`
      <div class="k-grid" style="--k-col: 220px">
        <div class="k-card"><span class="${P}-type-heading-sm">Pages / templates</span><span class="${P}-type-body-sm" style="color: var(--${P}-color-foreground-muted)">media queries · viewport-driven</span>${code('@media (min-width: ...)')}</div>
        <div class="k-card"><span class="${P}-type-heading-sm">Components</span><span class="${P}-type-body-sm" style="color: var(--${P}-color-foreground-muted)">container queries · container-driven</span>${code('@container (min-width: ...)')}</div>
      </div>`)}
    ${section('Touch targets', 'On tablet and mobile, hit areas are ≥ size/touch/target (44); size/touch/min (24) is the WCAG floor, never the design target (D13). Extend the hit area with a transparent element rather than growing the visual.', html`
      <div class="k-row" style="align-items:center; gap: calc(var(--${P}-spacing-inline-lg) * 1px)">
        <div style="display:grid; gap:6px; justify-items:center">
          <div style="width: calc(var(--${P}-size-touch-min) * 1px); height: calc(var(--${P}-size-touch-min) * 1px); border-radius: 999px; background: var(--${P}-color-background-muted); box-shadow: inset 0 0 0 2px var(--${P}-color-border-default)"></div>
          <span class="k-val">${code('size/touch/min')} ${cssValue(`--${P}-size-touch-min`)}px — floor, not a target</span>
        </div>
        <div style="display:grid; gap:6px; justify-items:center">
          <div style="width: calc(var(--${P}-size-touch-target) * 1px); height: calc(var(--${P}-size-touch-target) * 1px); border-radius: 999px; background: var(--${P}-color-action-primary-default)"></div>
          <span class="k-val">${code('size/touch/target')} ${cssValue(`--${P}-size-touch-target`)}px — the design target</span>
        </div>
      </div>`)}
    ${section('Never changes per device', 'Color, radius, border, elevation and motion tokens are identical across devices — a different look per device is a design smell, not a responsive rule (D9). Component API never gets a mobile prop; the same props produce the device-appropriate result (D10).', html`
      <div class="k-row">${['color', 'radius', 'border', 'elevation', 'motion'].map((c) => html`<span class="k-chip ${P}-type-label-sm">${c}</span>`)}</div>`)}
  `),
};

/** A resizable box driving @container queries directly — independent of the page viewport, per D6/D24 ("a resizable container to exercise container queries"). */
function resizableDemo() {
  const id = `resize-${Math.random().toString(36).slice(2, 8)}`;
  setTimeout(() => {
    const box = document.getElementById(`${id}-box`);
    const handle = document.getElementById(`${id}-handle`);
    const out = document.getElementById(`${id}-w`);
    if (!box || !handle || !out || (handle as HTMLElement).dataset.wired) return;
    (handle as HTMLElement).dataset.wired = '1';
    let dragging = false;
    let startX = 0;
    let startW = 0;
    handle.addEventListener('pointerdown', (e) => {
      dragging = true;
      startX = (e as PointerEvent).clientX;
      startW = box.getBoundingClientRect().width;
      (handle as HTMLElement).setPointerCapture((e as PointerEvent).pointerId);
    });
    handle.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const w = Math.max(200, Math.min(900, startW + ((e as PointerEvent).clientX - startX)));
      box.style.width = `${w}px`;
      out.textContent = `${Math.round(w)}px`;
    });
    handle.addEventListener('pointerup', () => { dragging = false; });
  }, 0);
  return html`
    <div style="display:grid; gap: 8px">
      <div id="${id}-box" class="k-card" style="width: 640px; max-width: 100%; container-type: inline-size; position: relative; padding: calc(var(--${P}-spacing-inset-md) * 1px)">
        <div class="k-container-demo" style="display:flex; gap: calc(var(--${P}-spacing-inline-md) * 1px); align-items:center">
          <div style="width:56px; height:56px; flex: none; border-radius: calc(var(--${P}-radius-container) * 1px); background: var(--${P}-color-background-muted)"></div>
          <div style="display:grid; gap:4px">
            <span class="${P}-type-heading-sm">Card</span>
            <span class="${P}-type-body-sm" style="color: var(--${P}-color-foreground-muted)">Drag the handle. Below layout/container/sm (320) this row stacks — the page viewport never changes.</span>
          </div>
        </div>
        <div id="${id}-handle" style="position:absolute; top:0; right:-6px; bottom:0; width:12px; cursor: ew-resize; display:grid; place-items:center">
          <div style="width:4px; height:32px; border-radius:2px; background: var(--${P}-color-border-default)"></div>
        </div>
      </div>
      <span class="k-val">width: <span id="${id}-w">640px</span></span>
    </div>
    <style>
      @container (max-width: ${cssValue(`--${P}-layout-container-sm`)}px) {
        .k-container-demo { flex-direction: column; align-items: flex-start; }
      }
    </style>`;
}

export const Containers: StoryObj = {
  render: () => page('Responsive · Containers', 'Container thresholds reuse the layout tokens as names — layout/container/sm/md/lg (320 / 480 / 720) — so "at md container the card goes horizontal" maps to a token, never an invented number (D7). Every component with responsive behaviour sets container-type: inline-size on :host and queries its own width (D6).', ['10-multidevice §2', 'D6 · D7', `--${P}-layout-container-*`], html`
    ${section('Resize the container, not the viewport', 'This Card reflows at layout/container/sm regardless of the Device toolbar or the Storybook viewport — container queries respond to the box, not the page.', resizableDemo())}
    ${section('Container thresholds', 'The same names a designer uses in a spec: sm / md / lg.', html`
      <div class="k-grid" style="--k-col: 160px">${(['sm', 'md', 'lg'] as const).map((k) => html`<div class="k-card"><span class="${P}-type-heading-sm">${k}</span><span class="k-val">${cssValue(`--${P}-layout-container-${k}`)}px</span>${code(`layout/container/${k}`)}</div>`)}</div>`)}
  `),
};
