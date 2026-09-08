import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import { P, tokens, leaves, section, label, cssValue } from './_helpers';

const meta: Meta = { title: 'Foundations/Typography', parameters: { layout: 'fullscreen' } };
export default meta;

// Layout tokens: typography/size/<style>-<size>. tokens.ts camelCases keys, so read the CSS name for the real path.
const styles = leaves(tokens.typography.size).map(([p, t]) => ({ key: p[0], name: t.css.replace(`--${P}-typography-size-`, '') }));

export const TypeScale: StoryObj = {
  name: 'Type scale',
  render: () => html`${section('Text Styles', 'One class per Figma Text Style (.' + P + '-type-<style>-<size>). Size and line-height follow the Device toolbar (05 F19a); weight and letter-spacing never vary.', html`
    <div style="display:grid; gap: calc(var(--${P}-spacing-stack-md) * 1px)">
      ${styles.map(({ key, name }) => { const [style, size] = name.split('-'); return html`
        <div style="display:grid; gap:4px; border-bottom: 1px solid var(--${P}-color-border-subtle); padding-bottom: 12px">
          <div class="${P}-type-${style}-${size}" style="color: var(--${P}-color-foreground-strong)">The quick brown fox jumps over the lazy dog</div>
          ${label(`typography/${style}/${size} · size ${cssValue(`--${P}-typography-size-${name}`)} · line-height ${cssValue(`--${P}-typography-line-height-${name}`)} · weight ${cssValue(`--${P}-typography-weight-${name}`)}`)}
        </div>`; })}
    </div>`)}`,
};
