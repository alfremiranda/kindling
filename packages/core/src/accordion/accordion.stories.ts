import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html, type TemplateResult } from 'lit';
import '@kindling-ds/core';

/**
 * Story order and naming come from accordion.spec.json storyPlan (03 §3, N10–N13): Docs (auto), Playground first, one story per look,
 * the sizes, several open, a disabled item, Overview last.
 */
type Args = {
  variant: 'divided' | 'contained';
  size: 'md' | 'sm';
  multiple: boolean;
  headingLevel: number;
};

const ITEMS: Array<[string, string]> = [
  ['Shipping', 'Orders leave the warehouse within two working days. You get a tracking link by email as soon as the parcel is collected.'],
  ['Returns', 'Return anything unused within 30 days. We refund to the original payment method once it arrives back with us.'],
  ['Payment', 'We take cards, bank transfer and invoice for orders over a set amount. Nothing is charged until the order ships.'],
];

/**
 * A region is named by its header, and two regions with the same name on one page fail axe (landmark-unique), so stories that show
 * several accordions give each its own titles.
 */
const SETS: Array<Array<[string, string]>> = [
  ITEMS,
  [
    ['Account', 'Change your name, email address and password from the account page.'],
    ['Billing', 'Invoices are emailed on the first of the month and listed on the billing page.'],
    ['Privacy', 'You can export or delete your data at any time from the privacy page.'],
  ],
  [
    ['Getting started', 'Create a project, invite your team and connect your first data source.'],
    ['Integrations', 'Connect the tools you already use. Most take a minute to set up.'],
    ['Support', 'Chat is open on weekdays. Email gets an answer within one working day.'],
  ],
  [
    ['Sizes', 'Small and medium headers share the same text styles for the panel.'],
    ['Colours', 'Every colour comes from a component token, in light and dark.'],
    ['Motion', 'The panel opens with a short height and fade animation.'],
  ],
];

const accordion = (args: Partial<Args>, opts: { open?: number[]; disabled?: number[]; items?: Array<[string, string]> } = {}): TemplateResult => html`<ds-accordion
  variant=${args.variant ?? 'divided'}
  size=${args.size ?? 'md'}
  ?multiple=${args.multiple}
>
  ${(opts.items ?? ITEMS).map(
    ([title, body], i) => html`<ds-accordion-item
      heading-level=${args.headingLevel ?? 3}
      ?open=${(opts.open ?? [0]).includes(i)}
      ?disabled=${(opts.disabled ?? []).includes(i)}
    >
      <span slot="heading">${title}</span>
      <p style="margin: 0;">${body}</p>
    </ds-accordion-item>`,
  )}
</ds-accordion>`;

const wrap = (inner: TemplateResult, width = 480): TemplateResult => html`<div style="max-width: ${width}px;">${inner}</div>`;

const meta: Meta<Args> = {
  // Storybook title = atomic layer + component (03 §3): accordion.spec.json layer = "molecule".
  title: 'Molecules/Accordion',
  component: 'ds-accordion',
  argTypes: {
    variant: { control: 'inline-radio', options: ['divided', 'contained'], description: 'The look. Not `style`, which collides with the HTML attribute.' },
    size: { control: 'inline-radio', options: ['md', 'sm'], description: 'Header height, and the header and panel text styles.' },
    multiple: { control: 'boolean', description: 'Any number of items can stay open. Off: opening an item closes the others.' },
    headingLevel: { control: { type: 'number', min: 2, max: 6 }, description: '`heading-level` on each item: the level of the heading around the header button.' },
  },
  args: { variant: 'divided', size: 'md', multiple: false, headingLevel: 3 },
  parameters: {
    docs: {
      description: {
        component:
          'A stack of headers that each show or hide their own panel, in two looks and two sizes, following the WAI-ARIA accordion pattern. ' +
          'Generated from accordion.spec.json (0.1.0) · Figma 573:275.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<Args>;

export const Playground: Story = { render: (args) => wrap(accordion(args)) };

export const Divided: Story = { args: { variant: 'divided' }, render: (args) => wrap(accordion(args)) };
export const Contained: Story = { args: { variant: 'contained' }, render: (args) => wrap(accordion(args)) };

export const Sizes: Story = {
  render: (args) => html`<div style="display: grid; gap: 32px; max-width: 480px;">${(['md', 'sm'] as const).map((size, i) => accordion({ ...args, size }, { items: SETS[i] }))}</div>`,
};

/** `multiple`: any number of items can stay open. */
export const Multiple: Story = { args: { multiple: true }, render: (args) => wrap(accordion(args, { open: [0, 2] })) };

/** A disabled item keeps its place and stays focusable, but never opens. */
export const DisabledItem: Story = { name: 'Disabled Item', render: (args) => wrap(accordion(args, { open: [], disabled: [1] })) };

const caption = 'font: 12px/16px var(--ds-typography-family-sans, system-ui); color: var(--ds-color-foreground-muted);';

/** Both looks at both sizes, one open item and one disabled. */
export const Overview: Story = {
  render: () => html`
    <div style="display: grid; gap: 32px; max-width: 560px;">
      ${(['divided', 'contained'] as const).map(
        (variant) => html`<section>
          <div style="${caption} margin-bottom: 8px;">${variant}</div>
          <div style="display: grid; gap: 24px;">
            ${(['md', 'sm'] as const).map((size, i) => accordion({ variant, size }, { open: [0], disabled: [2], items: SETS[(variant === 'divided' ? 0 : 2) + i] }))}
          </div>
        </section>`,
      )}
    </div>
  `,
};
