import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import { P, tokens, leaves, page, section, code, cssValue } from './_helpers';

const meta: Meta = { title: 'Foundations/Typography', parameters: { layout: 'fullscreen' } };
export default meta;

const styles = leaves(tokens.typography.size).map(([, t]) => t.css.replace(`--${P}-typography-size-`, ''));

export const TypeScale: StoryObj = {
  name: 'Type scale',
  render: () => page('Typography', 'One class per Figma Text Style — .' + P + '-type-<style>-<size>. Size and line-height are Layout tokens that follow the Device toolbar; family, weight and letter-spacing never vary (05 F19a). Labels on controls use label/md at every size (F19b).', ['05 §3 · F17–F21', `${styles.length} styles`, 'desktop · tablet · mobile', `.${P}-type-*`], html`
    ${section('Families', 'Free variable fonts by default — the kickoff interview swaps them. display falls back to sans until a display face is chosen.', html`
      <div class="k-row">${leaves(tokens.typography.family).map(([, t]) => html`<div class="k-card" style="min-width: 220px"><span style="font-family: var(${t.css}); font-size: 28px; line-height: 1.2; color: var(--${P}-color-foreground-strong)">Aa Bb Cc 123</span>${code(t.css.replace(`--${P}-`, '').replace(/-/g, '/'))}<span class="k-val">${cssValue(t.css)}</span></div>`)}</div>`)}
    ${section('Text Styles', 'Rendered with the live class; the values beneath are what the current Device resolves to.', html`
      <table class="k-table ${P}-type-body-sm"><thead><tr><th>style</th><th>sample</th><th>size</th><th>line-height</th><th>weight</th><th>letter-spacing</th></tr></thead><tbody>
        ${styles.map((name) => { const [style, size] = name.split('-'); const ls = cssValue(`--${P}-typography-letter-spacing-${name}`); return html`<tr>
          <td>${code(`typography/${style}/${size}`)}</td>
          <td><span class="${P}-type-${style}-${size}" style="color: var(--${P}-color-foreground-strong); white-space: nowrap">The quick brown fox</span></td>
          <td>${cssValue(`--${P}-typography-size-${name}`)}</td><td>${cssValue(`--${P}-typography-line-height-${name}`)}</td><td>${cssValue(`--${P}-typography-weight-${name}`)}</td><td>${ls ? ls + 'px' : '0'}</td></tr>`; })}
      </tbody></table>`)}
    ${section('Paragraph', 'body/md at the current device with a display heading above it — the pairing every docs page and Lumen screen starts from.', html`
      <div class="k-card k-well" style="max-width: 72ch; padding: calc(var(--${P}-spacing-inset-lg) * 1px)">
        <span class="${P}-type-label-sm" style="color: var(--${P}-color-action-primary-default)">Kindling</span>
        <h3 class="${P}-type-heading-lg" style="margin:0; color: var(--${P}-color-foreground-strong)">The small stuff that starts the fire</h3>
        <p class="${P}-type-body-md" style="margin:0">A design-system kickoff kit owned by designers and built with agents. Tokens are the contract: every colour, size, radius and duration on this page is a variable synced from Figma, and this paragraph is set in body/md with the line-height the Layout collection resolves for the device you picked in the toolbar.</p>
        <p class="${P}-type-body-sm" style="margin:0; color: var(--${P}-color-foreground-subtle)">body/sm · foreground/subtle — helper text, never under 14 px for readable content.</p>
      </div>`)}
  `),
};
