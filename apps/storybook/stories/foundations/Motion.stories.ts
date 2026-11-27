import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import { P, S, tokens, springs as springParams, page, section, code, cssValue } from './_helpers';
import { enter, exit, emphasis, expand, collapse, indicator, sequence, skeleton } from '@kindling-ds/motion';

const meta: Meta = { title: 'Foundations/Motion', parameters: { layout: 'fullscreen' } };
export default meta;
const durations = Object.keys(tokens.duration);
const easings = Object.keys(tokens.easing);
const springs = Object.keys(tokens.spring);
const tokensSpring = springParams;

export const Tokens: StoryObj = {
  render: () => page('Motion · Tokens', 'Durations, easings and springs from the Figma Motion collection (Timing and Easing variables). Hover a track to play it. With Motion set to reduced in the toolbar, or prefers-reduced-motion on your OS, every duration is 0, every easing is linear, and every spring is instant (05 §10, 09 §2, §4).', ['05 §10 · 09 §2', `${durations.length} durations · ${easings.length} easings · ${springs.length} springs`, 'default · reduced', `--${P}-duration-* · --${P}-easing-* · --${P}-spring-*`], html`
    <style>
      .k-track { display: grid; grid-template-columns: 220px 140px 1fr; align-items: center; gap: 12px; padding: 8px 0; border-bottom: 1px solid var(--${P}-color-border-subtle); }
      .k-track:hover .k-dot { transform: translateX(200px); }
      .k-dot { width: 32px; height: 32px; border-radius: calc(var(--${P}-radius-control) * 1px); background: var(--${P}-color-action-primary-default); transition-property: transform; transform: translateX(0); }
    </style>
    ${section('Duration', 'Figma stores Timing in seconds; the sync emits ms. stagger is the gap between children in sequence() (09 M15).', html`
      <div>${durations.map((d) => html`<div class="k-track">${code(`duration/${d}`)}<span class="k-val">${cssValue(`--${P}-duration-${d}`)}</span><div style="width:240px"><div class="k-dot" style="transition-duration: var(--${P}-duration-${d}); transition-timing-function: var(--${P}-easing-standard)"></div></div></div>`)}</div>`)}
    ${section('Easing', 'Beziers map to cubic-bezier() (09 §2).', html`
      <div>${easings.map((e) => html`<div class="k-track">${code(`easing/${e}`)}<span class="k-val" style="white-space:nowrap; overflow:hidden; text-overflow:ellipsis">${cssValue(`--${P}-easing-${e}`)}</span><div style="width:240px"><div class="k-dot" style="transition-duration: var(--${P}-duration-slow); transition-timing-function: var(--${P}-easing-${e})"></div></div></div>`)}</div>`)}
    ${section('Spring', 'Figma stores a preset + bounce and no duration; code pairs each with a duration token (P3-motion D1). The build compiles the pair to a settle duration and a CSS linear() easing via Motion’s spring generator, so a plain transition gets a real spring — no JS required (P3-motion F1). @' + P + '/motion’s springOptions() hands the same { duration, bounce } pair straight to Motion for the layout() preset.', html`
      <div>${springs.map((s) => html`<div class="k-track">${code(`spring/${s}`)}<span class="k-val">${cssValue(`--${P}-spring-${s}-duration`)}, bounce ${tokensSpring[s as keyof typeof tokensSpring].bounce}</span><div style="width:240px"><div class="k-dot" style="transition-property: transform; transition-duration: var(--${P}-spring-${s}-duration); transition-timing-function: var(--${P}-spring-${s}-easing)"></div></div></div>`)}</div>`)}
  `),
};

/** One row per @kindling-ds/motion preset: a Play button, the element it animates, and the effect description from 09 §3. */
function presetRow(name: string, tokensUsed: string, description: string, mount: (el: HTMLElement, done: () => void) => void) {
  const id = `preset-${name}`;
  setTimeout(() => {
    const btn = document.getElementById(`${id}-btn`);
    const stage = document.getElementById(`${id}-stage`);
    if (!btn || !stage || (btn as HTMLButtonElement).dataset.wired) return;
    (btn as HTMLButtonElement).dataset.wired = '1';
    btn.addEventListener('click', () => {
      (btn as HTMLButtonElement).disabled = true;
      mount(stage as HTMLElement, () => { (btn as HTMLButtonElement).disabled = false; });
    });
  }, 0);
  return html`
    <div class="k-row" style="justify-content: space-between; align-items: center; padding: 12px 0; border-bottom: 1px solid var(--${P}-color-border-subtle)">
      <div style="display:grid; gap:2px">
        <span class="${P}-type-label-md">${name}()</span>
        <span class="${P}-type-body-sm" style="color: var(--${P}-color-foreground-muted)">${description}</span>
        ${code(tokensUsed)}
      </div>
      <div id="${id}-stage" style="width:120px; height:56px; display:grid; place-items:center; background: var(--${P}-color-background-subtle); border-radius: calc(var(--${P}-radius-container) * 1px); overflow:hidden"></div>
      <button id="${id}-btn" class="${P}-type-label-md" style="height: calc(var(--${P}-size-component-sm) * 1px); padding: 0 16px; border-radius: calc(var(--${P}-radius-control) * 1px); border: none; background: var(--${P}-color-action-secondary-default); color: var(--${P}-color-foreground-default); cursor:pointer">Play</button>
    </div>`;
}

const chip = () => { const c = document.createElement('div'); c.style.cssText = 'width:32px;height:32px;border-radius:6px;background:var(--ds-color-action-primary-default)'; return c; };

export const Presets: StoryObj = {
  render: () => page('Motion · Presets', 'Every @' + S + '/motion export, played live (09 §3). Toggle Motion → reduced in the toolbar and press Play again: each preset switches to its reduced-motion contract from 09 §4 instead of skipping the change.', ['09 §3', `@${P}/motion`, 'reduced-motion contract: 09 §4'], html`
    ${section('Enter / Exit', 'Fade + small move from an edge; reduced motion drops the move (fade only).', html`
      ${presetRow('enter', 'duration/base · easing/enter', 'Fades and slides in from the bottom.', (stage, done) => { stage.innerHTML = ''; const el = chip(); stage.appendChild(el); enter(el, { from: 'bottom' }).then(done); })}
      ${presetRow('exit', 'duration/base · easing/exit', 'Fades and slides out to the right; the element is left hidden for the caller to remove.', (stage, done) => { if (!stage.firstElementChild) stage.appendChild(chip()); exit(stage.firstElementChild as HTMLElement, { to: 'right' }).then(done); })}
    `)}
    ${section('Emphasis', 'One short scale pulse; reduced motion is a single opacity blink.', html`
      ${presetRow('emphasis', 'duration/fast · easing/emphasis', 'Draws attention once, without moving the element.', (stage, done) => { stage.innerHTML = ''; const el = chip(); stage.appendChild(el); emphasis(el).then(done); })}
    `)}
    ${section('Expand / Collapse', 'Animates grid-template-rows, never height (M6); reduced motion is instant height with a fast opacity fade.', html`
      ${presetRow('expand', 'duration/base · easing/standard', 'Grows a 0fr → 1fr grid track open.', (stage, done) => { stage.innerHTML = '<div style="display:grid;width:100%"><div style="min-height:0;overflow:hidden;background:var(--ds-color-action-primary-default);border-radius:6px;height:24px"></div></div>'; expand(stage.firstElementChild as HTMLElement).then(done); })}
      ${presetRow('collapse', 'duration/base · easing/standard', 'Inverse of expand.', (stage, done) => { if (!stage.firstElementChild) { stage.innerHTML = '<div style="display:grid;width:100%"><div style="min-height:0;overflow:hidden;background:var(--ds-color-action-primary-default);border-radius:6px;height:24px"></div></div>'; } collapse(stage.firstElementChild as HTMLElement).then(done); })}
    `)}
    ${section('Indicator', 'Moves one element to a target’s position with a single transform (Tabs, Switch); reduced motion jumps and fades in.', html`
      ${presetRow('indicator', 'duration/base · easing/standard', 'Slides the chip between two positions.', (stage, done) => {
        stage.innerHTML = '<div style="position:relative;width:100%;height:32px"><div id="ind-a" style="position:absolute;left:0;width:32px;height:32px"></div><div id="ind-b" style="position:absolute;right:0;width:32px;height:32px"></div></div>';
        const a = stage.querySelector('#ind-a') as HTMLElement, b = stage.querySelector('#ind-b') as HTMLElement;
        if (!a.dataset.chip) { a.appendChild(chip()); a.dataset.chip = '1'; }
        const el = a.firstElementChild as HTMLElement;
        indicator(el, b).then(() => { b.appendChild(el); el.style.transform = ''; done(); });
      })}
    `)}
    ${section('Sequence', 'Staggers enter() across children, duration/stagger apart, 8 items max (M15); reduced motion enters everything at once.', html`
      ${presetRow('sequence', 'duration/base · duration/stagger', 'Enters five chips in a row.', (stage, done) => { stage.innerHTML = ''; stage.style.display = 'flex'; stage.style.gap = '6px'; const els = Array.from({ length: 5 }, () => { const c = chip(); c.style.width = '18px'; c.style.height = '18px'; stage.appendChild(c); return c; }); sequence(els, { from: 'bottom' }).then(done); })}
    `)}
    ${section('Skeleton', 'Shimmer on overlay/skeleton while loading; reduced motion is a slow opacity pulse instead of a moving highlight.', html`
      ${presetRow('skeleton', 'duration/deliberate', 'Runs for 3s then stops (normally runs until content loads).', (stage, done) => { stage.innerHTML = '<div style="width:80%;height:16px;border-radius:4px;background:var(--ds-color-overlay-skeleton)"></div>'; const stop = skeleton(stage.firstElementChild as HTMLElement); setTimeout(() => { stop(); done(); }, 3000); })}
    `)}
  `),
};
