import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html, type TemplateResult } from 'lit';
import '@kindling-ds/core';

/**
 * Story order and naming come from divider.spec.json storyPlan (03 §3, N10–N13): Docs (auto), Playground first, one story per
 * orientation, a composition, Overview last. A divider has no states, no size and no events, so there is nothing to force.
 */
type Args = {
  orientation: string;
};

const divider = (args: Partial<Args>): TemplateResult => html`<ds-divider orientation=${args.orientation ?? 'horizontal'}></ds-divider>`;

const meta: Meta<Args> = {
  // Storybook title = atomic layer + component (03 §3): divider.spec.json layer = "atom".
  title: 'Atoms/Divider',
  component: 'ds-divider',
  argTypes: {
    orientation: { control: 'inline-radio', options: ['horizontal', 'vertical'], description: '`horizontal` fills the width of its container; `vertical` fills its height.' },
  },
  args: { orientation: 'horizontal' },
  parameters: {
    docs: {
      description: {
        component:
          'A thin rule that separates groups of content or controls: a native `<hr>`, decorative, never focusable. Length comes from the ' +
          'container; the thickness is one token. Generated from divider.spec.json (0.1.0) · Figma 600:11133.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<Args>;

const body = 'font: 14px/20px var(--ds-typography-family-sans, system-ui); color: var(--ds-color-foreground-default);';
const caption = 'font: 12px var(--ds-typography-family-sans, system-ui); color: var(--ds-color-foreground-subtle);';

/** The Playground gives the rule a box to fill: a vertical divider needs a height from its container. */
export const Playground: Story = {
  render: (args) =>
    args.orientation === 'vertical'
      ? html`<div style="display: flex; gap: 16px; height: 96px; width: 240px; ${body}"><span>Left</span>${divider(args)}<span>Right</span></div>`
      : html`<div style="display: grid; gap: 16px; width: 240px; ${body}"><span>Above</span>${divider(args)}<span>Below</span></div>`,
};

export const Horizontal: Story = {
  args: { orientation: 'horizontal' },
  render: (args) => html`<div style="display: grid; gap: 16px; width: 320px; ${body}"><span>Above</span>${divider(args)}<span>Below</span></div>`,
};

export const Vertical: Story = {
  args: { orientation: 'vertical' },
  render: (args) => html`<div style="display: flex; gap: 16px; height: 96px; width: 240px; ${body}"><span>Left</span>${divider(args)}<span>Right</span></div>`,
};

/** A divider between groups in a list, and between the buttons of a toolbar: the heading, not the line, names each group. */
export const InContext: Story = {
  name: 'In Context',
  render: () => html`<div style="display: grid; gap: 32px; max-width: 320px; ${body}">
    <section style="display: grid; gap: 8px;">
      <h3 style="margin: 0; font: inherit; font-weight: 600;">Account</h3>
      <span>Profile</span>
      <span>Billing</span>
      ${divider({})}
      <h3 style="margin: 0; font: inherit; font-weight: 600;">Team</h3>
      <span>Members</span>
      <span>Permissions</span>
    </section>
    <div role="toolbar" aria-label="Text formatting" style="display: flex; align-items: center; gap: 12px; height: 32px;">
      <span>Bold</span><span>Italic</span>${divider({ orientation: 'vertical' })}<span>Left</span><span>Centre</span>
    </div>
  </div>`,
};

/** Both orientations in the active theme, each captioned. */
export const Overview: Story = {
  render: () => html`<div style="display: flex; flex-wrap: wrap; gap: 48px; align-items: start; padding: 12px;">
    <figure style="margin: 0; display: grid; gap: 8px; width: 240px;">
      ${divider({ orientation: 'horizontal' })}
      <figcaption style="${caption}">horizontal</figcaption>
    </figure>
    <figure style="margin: 0; display: grid; gap: 8px; justify-items: start;">
      <div style="display: flex; height: 96px;">${divider({ orientation: 'vertical' })}</div>
      <figcaption style="${caption}">vertical</figcaption>
    </figure>
  </div>`,
};
