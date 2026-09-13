import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import { P, tokens, leaves, page, section, colorCard, code, cssValue } from './_helpers';

const meta: Meta = { title: 'Foundations/Colors', parameters: { layout: 'fullscreen' } };
export default meta;

const HUES = ['gray', 'brand', 'red', 'green', 'amber', 'blue'];
const STEPS = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900', '950', '1000'];
const ALPHA = { black: ['4', '8', '12', '16', '24', '32', '48', '64', '80'], white: ['4', '8', '12', '16', '24', '32', '48', '64', '80'], brand: ['8', '16', '24'] };

export const Primitives: StoryObj = {
  render: () => page('Color · Primitives', 'Six twelve-step ramps defined in OKLCH with fixed lightness targets, plus white, black and the alpha steps. Primitives are the raw material: Semantic tokens alias them, components never read them (AGENTS.md R1). They do not change with Mode.', ['05 §2.1 · F8–F9', `${HUES.length} hues × ${STEPS.length} steps`, 'alpha/* on 3 bases', `--${P}-primitive-*`], html`
    ${section('Ramps', 'Step 500 is the hue\'s anchor; 50 and 1000 are the ends of the ramp, kept even when unused so aliasing stays predictable across hues (F8).', html`
      <div style="display:grid; gap: calc(var(--${P}-spacing-stack-sm) * 1px)">
        ${HUES.map((h) => html`<div class="k-ramp">${code(`color/${h}`)}<div class="k-ramp-steps">${STEPS.map((s) => html`<div class="k-step" title="${cssValue(`--${P}-primitive-color-${h}-${s}`)}"><div style="background: var(--${P}-primitive-color-${h}-${s})"></div><span>${s}</span></div>`)}</div></div>`)}
      </div>`)}
    ${section('Alpha', 'Transparent primitives composed from black, white and brand/500 at fixed percent steps (05 §2.4, F16g). Shown on background/muted so the tint reads.', html`
      ${Object.entries(ALPHA).map(([base, steps]) => html`<div class="k-ramp">${code(`color/alpha/${base}`)}<div class="k-ramp-steps" style="grid-template-columns: repeat(${steps.length}, 1fr)">${steps.map((s) => html`<div class="k-step"><div style="background: var(--${P}-color-background-muted); position:relative; overflow:hidden"><div style="position:absolute; inset:0; background: var(--${P}-primitive-color-alpha-${base}-${s})"></div></div><span>${s}</span></div>`)}</div></div>`)}
      <div class="k-row" style="margin-top: 8px">${['white', 'black', 'transparent'].map((n) => colorCard(`--${P}-primitive-color-${n}`))}</div>`)}
  `),
};

const ramp = (concept: 'background' | 'foreground' | 'border') => leaves((tokens.color as any)[concept]).map(([p]) => p[p.length - 1]);

export const Semantic: StoryObj = {
  render: () => page('Color · Semantic', 'Purpose-driven aliases with a value per Mode. Three concepts share one emphasis ramp — subtle · muted · default · strong · inverse — and the intent set drives actions and status. Switch Mode in the toolbar; every card re-reads its live value.', ['05 §2.2–2.4 · F10–F16', `${leaves(tokens.color).length} tokens`, 'light · dark', `--${P}-color-*`], html`
    ${section('Emphasis ramp — background', 'Surfaces from the page (default) to the heaviest same-mode tint (strong) and the other mode\'s surface (inverse). Read with foreground/default except inverse (F12).', html`
      <div class="k-grid" style="--k-col: 180px">${ramp('background').map((s) => colorCard(`--${P}-color-background-${s}`, { text: `--${P}-color-foreground-${s === 'inverse' ? 'inverse' : 'default'}`, sample: 'Aa' }))}</div>`)}
    ${section('Emphasis ramp — foreground', 'Text and icons. subtle is tertiary text, never under 14 px (F11); disabled sits outside the ramp and is exempt from 1.4.3 (F12a) — shown as a swatch below, not as sample text, since it never claims to be readable body text.', html`
      <div class="k-grid" style="--k-col: 180px">${ramp('foreground').filter((s) => s !== 'disabled').map((s) => colorCard(`--${P}-color-foreground-${s}`, { bg: `--${P}-color-background-${s === 'inverse' ? 'inverse' : 'default'}`, text: `--${P}-color-foreground-${s}`, sample: 'The quick fox' }))}</div>
      <div class="k-row" style="margin-top: calc(var(--${P}-spacing-inline-md) * 1px)">${colorCard(`--${P}-color-foreground-disabled`)}</div>`)}
    ${section('Emphasis ramp — border', 'default identifies a control (≥ 3:1, SC 1.4.11); muted frames containers (≥ 1.5:1); subtle is decorative; inverse is the other mode\'s default (F13).', html`
      <div class="k-grid" style="--k-col: 180px">${ramp('border').map((s) => colorCard(`--${P}-color-border-${s}`, { bg: `--${P}-color-background-${s === 'inverse' ? 'inverse' : 'default'}`, border: `--${P}-color-border-${s}` }))}</div>`)}
    ${section('Action', 'action/<intent>/<state>. Coloured intents step 600 → 700 → 800 in light and 400 → 300 → 200 in dark (F14a); neutral intents follow F14b; focus is the ring colour, never a fill (F14c).', html`
      <table class="k-table ${P}-type-body-sm"><thead><tr><th>intent</th>${Object.keys((tokens.color.action as any).primary).map((st) => html`<th>${st}</th>`)}</tr></thead><tbody>
        ${Object.keys(tokens.color.action).map((intent) => html`<tr><td>${code(intent)}</td>${Object.keys((tokens.color.action as any)[intent]).map((st) => html`<td>
          <div title="${cssValue(`--${P}-color-action-${intent}-${st}`)}" aria-disabled="${st === 'disabled' ? 'true' : 'false'}" style="height:40px; min-width:120px; border-radius: calc(var(--${P}-radius-control) * 1px); background: ${st === 'focus' ? `var(--${P}-color-action-${intent}-default)` : `var(--${P}-color-action-${intent}-${st})`}; ${st === 'focus' ? `outline: calc(var(--${P}-size-border-focus) * 1px) solid var(--${P}-color-action-${intent}-focus); outline-offset: calc(var(--${P}-size-border-focus) * 1px);` : ''} display:grid; place-content:center; color: var(--${P}-color-foreground-${st === 'disabled' ? 'disabled' : (['secondary', 'neutral'].includes(intent) ? 'default' : 'inverse')})" class="${P}-type-label-md">${st}</div>
          <div class="k-val" style="margin-top:4px">${cssValue(`--${P}-color-action-${intent}-${st}`)}</div></td>`)}</tr>`)}
      </tbody></table>`)}
    ${section('Status', 'status/<intent>/{background, foreground, border} — non-interactive meaning for badges, alerts and validation. Five intents only; status is never brand (F16).', html`
      <div class="k-row">${Object.keys(tokens.color.status).map((i) => html`<div class="k-card" style="min-width:160px"><span class="${P}-type-label-md" style="justify-self:start; padding: 4px 12px; border-radius: calc(var(--${P}-radius-full) * 1px); background: var(--${P}-color-status-${i}-background); color: var(--${P}-color-status-${i}-foreground); border: 1px solid var(--${P}-color-status-${i}-border)">${i}</span>${code(`status/${i}/*`)}<span class="k-val">${cssValue(`--${P}-color-status-${i}-background`)} · ${cssValue(`--${P}-color-status-${i}-foreground`)} · ${cssValue(`--${P}-color-status-${i}-border`)}</span></div>`)}</div>`)}
    ${section('Overlay · Accent · Shadow', 'Overlays are transparent colours for layers on unknown backgrounds (shown on background/muted); accents are categorical data-viz colours; shadow colours feed the Effect Styles (05 §7).', html`
      <div class="k-grid" style="--k-col: 150px">${leaves(tokens.color.overlay).map(([, t]) => html`<div class="k-card"><div class="k-swatch" style="background: var(--${P}-color-background-muted); position:relative; overflow:hidden"><div style="position:absolute; inset:0; background: var(${t.css})"></div></div><span class="k-name ${P}-type-label-md">${t.css.replace(`--${P}-color-`, '').replace('-', '/')}</span><span class="k-val">${cssValue(t.css)}</span></div>`)}</div>
      <div class="k-grid" style="--k-col: 110px">${leaves(tokens.color.accent).map(([, t]) => html`<div class="k-card"><div class="k-swatch" style="background: var(${t.css}); height:40px"></div><span class="k-name ${P}-type-label-md">${t.css.replace(`--${P}-color-`, '').replace('-', '/')}</span><span class="k-val">${cssValue(t.css)}</span></div>`)}</div>
      <div class="k-row">${leaves(tokens.color.shadow).map(([, t]) => colorCard(t.css, { bg: `--${P}-color-background-muted` }))}</div>`)}
  `),
};
