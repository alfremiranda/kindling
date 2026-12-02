import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '@kindling-ds/core';
import { ICON_NAMES } from '@kindling-ds/core';

/**
 * Story order and naming are fixed (03 §3, N10–N13): Docs (auto), Playground first, one story
 * per size, one composition story for the loader, Overview last. No "Size …" / "State …" prefixes.
 */
const meta: Meta = {
  // Storybook title = atomic layer + component (03 §3): icon.spec.json layer = "atom".
  title: 'Atoms/Icon',
  component: 'ds-icon',
  argTypes: {
    name: {
      control: 'select',
      options: ICON_NAMES,
      description: 'Lucide glyph id. Unknown values render nothing and log a dev warning.',
    },
    size: {
      control: 'inline-radio',
      options: ['sm', 'md', 'lg'],
      description: 'Code-only — no Figma variant; instances are resized and bound to `size/icon/<size>` on the canvas (05 F27b).',
    },
    label: {
      control: 'text',
      description: 'Accessible name. Empty (default) = decorative.',
    },
  },
  args: {
    name: 'plus',
    size: 'md',
    label: '',
  },
  parameters: {
    docs: {
      description: {
        component:
          'A single Lucide glyph on a 24-grid, sized by the control that places it and coloured by ' +
          'the text it sits next to. The first atom: it composes into Button, Input, Badge and every ' +
          'status pattern. Generated from icon.spec.json (0.1.0) · Figma 64:256.',
      },
    },
  },
};

export default meta;
type Story = StoryObj;

export const Playground: Story = {
  render: (args) => html`<ds-icon name=${args.name} size=${args.size} label=${args.label || ''}></ds-icon>`,
};

export const Small: Story = {
  args: { size: 'sm' },
  render: (args) => html`<ds-icon name=${args.name} size="sm" label=${args.label || ''}></ds-icon>`,
};

export const Medium: Story = {
  args: { size: 'md' },
  render: (args) => html`<ds-icon name=${args.name} size="md" label=${args.label || ''}></ds-icon>`,
};

export const Large: Story = {
  args: { size: 'lg' },
  render: (args) => html`<ds-icon name=${args.name} size="lg" label=${args.label || ''}></ds-icon>`,
};

export const Loader: Story = {
  args: { name: 'loader', label: 'Loading' },
  render: (args) =>
    html`<ds-icon name="loader" size=${args.size} label=${args.label}></ds-icon>
      <p style="font: 13px system-ui; color: var(--ds-color-foreground-muted, #6d7279); margin-top: 8px;">
        Continuous rotation via <code>duration/loop</code> + <code>easing/linear</code> (native CSS —
        not a @kindling-ds/motion preset). Rotation stops under <em>prefers-reduced-motion</em>; the static
        glyph remains.
      </p>`,
};

export const Overview: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 24px; font: 13px system-ui;">
      ${(['sm', 'md', 'lg'] as const).map(
        (size) => html`
          <div>
            <div style="color: var(--ds-color-foreground-muted, #6d7279); margin-bottom: 8px;">${size}</div>
            <div style="display: flex; gap: 16px; flex-wrap: wrap; align-items: center;">
              ${ICON_NAMES.map((name) => html`<ds-icon name=${name} size=${size}></ds-icon>`)}
            </div>
          </div>
        `,
      )}
    </div>
  `,
};
