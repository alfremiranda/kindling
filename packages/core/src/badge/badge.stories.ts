import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html, type TemplateResult } from 'lit';
import '@kindling-ds/core';

/**
 * Story order and naming come from badge.spec.json storyPlan (03 §3, N10–N13): Docs (auto), Playground first, one story per
 * tone, then emphasis and icon, compositions, Overview last. A badge has no states, no size and no events, so there is nothing
 * to force.
 */
type Args = {
  tone: string;
  emphasis: string;
  label: string;
  icon: boolean;
};

const badge = (args: Partial<Args>): TemplateResult => html`<ds-badge tone=${args.tone ?? 'neutral'} emphasis=${args.emphasis ?? 'subtle'} ?icon=${args.icon} label=${args.label ?? 'In stock'}></ds-badge>`;

const meta: Meta<Args> = {
  // Storybook title = atomic layer + component (03 §3): badge.spec.json layer = "atom".
  title: 'Atoms/Badge',
  component: 'ds-badge',
  argTypes: {
    tone: { control: 'inline-radio', options: ['neutral', 'info', 'success', 'warning', 'danger'], description: 'The status: neutral, info, success, warning or danger.' },
    emphasis: { control: 'inline-radio', options: ['subtle', 'solid'], description: '`subtle` is a tinted fill with a hairline border; `solid` a strong fill with none.' },
    label: { control: 'text', description: 'The status text: one to three words or a number, in sentence case. Names the status, not an action.' },
    icon: { control: 'boolean', description: "Shows the leading icon: the tone's default glyph, or the one you slot. Decorative." },
  },
  args: { tone: 'neutral', emphasis: 'subtle', label: 'In stock', icon: false },
  parameters: {
    docs: {
      description: {
        component:
          'A short status label, 24 px tall, in five tones and two emphases, with an optional leading icon. Plain inline text: not ' +
          'interactive. Generated from badge.spec.json (0.2.0) · Figma 342:4568.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<Args>;

export const Playground: Story = { render: (args) => badge(args) };

export const Neutral: Story = { args: { tone: 'neutral', label: 'Draft' }, render: (args) => badge(args) };
export const Info: Story = { args: { tone: 'info', label: 'New' }, render: (args) => badge(args) };
export const Success: Story = { args: { tone: 'success', label: 'In stock' }, render: (args) => badge(args) };
export const Warning: Story = { args: { tone: 'warning', label: 'Low stock' }, render: (args) => badge(args) };
export const Danger: Story = { args: { tone: 'danger', label: 'Out of stock' }, render: (args) => badge(args) };

export const Solid: Story = { args: { emphasis: 'solid', tone: 'success' }, render: (args) => badge(args) };
export const WithIcon: Story = { name: 'With Icon', args: { icon: true, tone: 'warning', label: 'Low stock' }, render: (args) => badge(args) };

/** A slotted `ds-icon` replaces the tone's default glyph. */
export const CustomIcon: Story = {
  name: 'Custom Icon',
  render: () => html`<ds-badge tone="info" icon label="Shipped"><ds-icon slot="icon" name="check"></ds-icon></ds-badge>`,
};

/** The label never wraps: the badge grows with it, and the element that holds it decides what happens when there is no room. */
export const LongLabel: Story = {
  name: 'Long Label',
  render: () => html`<div style="display: grid; gap: 12px; justify-items: start; max-width: 100%;">
    ${badge({ label: 'Back in stock on Monday', tone: 'info' })}
    ${badge({ label: 'Thisisaverylongunbrokenstatuslabel', tone: 'danger', emphasis: 'solid' })}
  </div>`,
};

const row = 'display: flex; align-items: center; gap: 8px; flex-wrap: wrap;';
const heading = 'margin: 0; font: var(--ds-typography-weight-heading-md, 600) 24px/30px var(--ds-typography-family-sans, system-ui); color: var(--ds-color-foreground-default);';
const cell = 'padding: 8px 12px; text-align: start; border-bottom: 1px solid var(--ds-color-border-subtle); font: 14px/20px var(--ds-typography-family-sans, system-ui); color: var(--ds-color-foreground-default);';

/** A badge beside a heading, in a table and in a list: it sits on the text baseline and keeps its 24 px height. */
export const InContext: Story = {
  name: 'In Context',
  render: () => html`<div style="display: grid; gap: 24px; max-width: 520px;">
    <h2 style="${heading}">Trail runner <ds-badge tone="success" label="In stock"></ds-badge></h2>
    <table style="border-collapse: collapse; width: 100%;">
      <thead>
        <tr><th style="${cell}">Item</th><th style="${cell}">Status</th><th style="${cell}">Stock</th></tr>
      </thead>
      <tbody>
        <tr><td style="${cell}">Trail runner</td><td style="${cell}"><ds-badge tone="success" label="In stock"></ds-badge></td><td style="${cell}">120</td></tr>
        <tr><td style="${cell}">Road racer</td><td style="${cell}"><ds-badge tone="warning" icon label="Low stock"></ds-badge></td><td style="${cell}">6</td></tr>
        <tr><td style="${cell}">Cross trainer</td><td style="${cell}"><ds-badge tone="danger" icon label="Out of stock"></ds-badge></td><td style="${cell}">0</td></tr>
      </tbody>
    </table>
    <ul style="margin: 0; padding: 0; list-style: none; display: grid; gap: 8px; font: 14px/20px var(--ds-typography-family-sans, system-ui); color: var(--ds-color-foreground-default);">
      <li style="${row}">Release 2.4 <ds-badge tone="info" emphasis="solid" label="New"></ds-badge></li>
      <li style="${row}">Release 2.3 <ds-badge tone="neutral" label="Stable"></ds-badge></li>
    </ul>
  </div>`,
};

const TONES = ['neutral', 'info', 'success', 'warning', 'danger'] as const;
const caption = 'font: 12px var(--ds-typography-family-sans, system-ui); color: var(--ds-color-foreground-subtle);';

/** Every tone × emphasis cell of the Figma matrix, with and without the icon, in the active theme (20 in all), each captioned. */
export const Overview: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 32px;">
      ${(['subtle', 'solid'] as const).map(
        (emphasis) => html`
          <section>
            <div style="${caption} margin-bottom: 12px;">${emphasis}</div>
            <div style="display: grid; grid-template-columns: repeat(5, max-content); gap: 16px 24px; align-items: start; padding: 12px; overflow-x: auto;">
              ${[false, true].map((icon) =>
                TONES.map(
                  (tone) => html`<figure style="margin: 0; min-width: 0; display: grid; gap: 8px; justify-items: start;">
                    ${badge({ tone, emphasis, icon, label: tone === 'neutral' ? 'Draft' : tone === 'info' ? 'New' : tone === 'success' ? 'In stock' : tone === 'warning' ? 'Low stock' : 'Out of stock' })}
                    <figcaption style="${caption}">${tone}${icon ? ' · icon' : ''}</figcaption>
                  </figure>`,
                ),
              )}
            </div>
          </section>
        `,
      )}
    </div>
  `,
};
