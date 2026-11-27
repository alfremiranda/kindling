import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html, nothing, type TemplateResult } from 'lit';
import '@kindling-ds/core';

/**
 * Story order and naming come from tabs.spec.json storyPlan (03 §3, N10–N13): Docs (auto), Playground first, one story per look, the sizes,
 * icons, a disabled tab, manual activation, the responsive Overflow, Overview last.
 * `ds-tab` elements go first and put themselves in the tablist; each has a `ds-tab-panel` with the same `value`.
 */
type Args = {
  variant: 'line' | 'pill' | 'segmented';
  size: 'md' | 'sm';
  activation: 'automatic' | 'manual';
  label: string;
  fullWidth: boolean;
};

const ITEMS: Array<[string, string, string]> = [
  ['overview', 'Overview', 'A summary of the project: its status, its owner and what changed this week.'],
  ['activity', 'Activity', 'Everything that happened, newest first.'],
  ['settings', 'Settings', 'Name, visibility and who can edit.'],
  ['members', 'Members', 'The people who can see and change this project.'],
];

const tabs = (args: Partial<Args>, opts: { items?: Array<[string, string, string]>; disabled?: string; icons?: boolean; value?: string } = {}): TemplateResult => html`<ds-tabs
  variant=${args.variant ?? 'line'}
  size=${args.size ?? 'md'}
  activation=${args.activation ?? 'automatic'}
  label=${args.label ?? 'Project'}
  value=${opts.value ?? ''}
  ?full-width=${args.fullWidth}
>
  ${(opts.items ?? ITEMS.slice(0, 3)).map(
    ([value, text]) => html`<ds-tab value=${value} ?disabled=${opts.disabled === value}>${opts.icons ? html`<ds-icon slot="icon" name="user"></ds-icon>` : nothing}${text}</ds-tab>`,
  )}
  ${(opts.items ?? ITEMS.slice(0, 3)).map(([value, , body]) => html`<ds-tab-panel value=${value}><p style="margin: 16px 0 0;">${body}</p></ds-tab-panel>`)}
</ds-tabs>`;

const wrap = (inner: TemplateResult, width = 560): TemplateResult => html`<div style="max-width: ${width}px;">${inner}</div>`;

const meta: Meta<Args> = {
  // Storybook title = atomic layer + component (03 §3): tabs.spec.json layer = "molecule".
  title: 'Molecules/Tabs',
  component: 'ds-tabs',
  argTypes: {
    variant: { control: 'inline-radio', options: ['line', 'pill', 'segmented'], description: 'The look. Not `style`, which collides with the HTML attribute.' },
    size: { control: 'inline-radio', options: ['md', 'sm'], description: 'Tab height, padding and text style.' },
    activation: { control: 'inline-radio', options: ['automatic', 'manual'], description: '`manual`: arrows only move focus; Enter or Space selects.' },
    label: { control: 'text', description: '`aria-label` of the tablist when no visible heading names it.' },
    fullWidth: { control: 'boolean', description: 'Segmented only: the segments share the container\'s width equally.' },
  },
  args: { variant: 'line', size: 'md', activation: 'automatic', label: 'Project', fullWidth: false },
  parameters: {
    docs: {
      description: {
        component:
          'A set of tabs that show one panel at a time, in three looks and two sizes, following the WAI-ARIA tabs pattern. ' +
          'Generated from tabs.spec.json (0.2.0) · Figma 387:7586.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<Args>;

export const Playground: Story = { render: (args) => wrap(tabs(args, { items: ITEMS })) };

export const Line: Story = { args: { variant: 'line' }, render: (args) => wrap(tabs(args)) };
export const Pill: Story = { args: { variant: 'pill' }, render: (args) => wrap(tabs(args)) };
export const Segmented: Story = {
  args: { variant: 'segmented' },
  render: (args) => html`<div style="display: grid; gap: 24px; max-width: 560px;">${tabs(args)}${tabs({ ...args, fullWidth: true })}</div>`,
};

export const Sizes: Story = {
  render: (args) => html`<div style="display: grid; gap: 24px; max-width: 560px;">${(['md', 'sm'] as const).map((size) => tabs({ ...args, size }))}</div>`,
};

export const WithIcons: Story = { name: 'With Icons', render: (args) => wrap(tabs(args, { icons: true })) };

export const DisabledTab: Story = { name: 'Disabled Tab', render: (args) => wrap(tabs(args, { items: ITEMS.slice(0, 4), disabled: 'activity' })) };

/** Arrows move focus only; Enter or Space selects. For panels that are slow to show. */
export const ManualActivation: Story = { name: 'Manual Activation', args: { activation: 'manual' }, render: (args) => wrap(tabs(args)) };

const MANY: Array<[string, string, string]> = ['Overview', 'Activity', 'Settings', 'Members', 'Billing', 'Integrations', 'Audit log', 'Security'].map((t) => [t.toLowerCase().replace(' ', '-'), t, `${t} content.`]);

/** All three looks scroll sideways in their own row when the tabs do not fit, with the selected tab scrolled into view. Segmented suits two to four short options. */
export const Overflow: Story = {
  render: (args) => html`<div style="display: grid; gap: 24px; max-width: 320px;">
    ${tabs({ ...args, variant: 'line' }, { items: MANY, value: 'security' })}${tabs({ ...args, variant: 'pill' }, { items: MANY })}${tabs({ ...args, variant: 'segmented', size: 'sm' }, { items: MANY })}
  </div>`,
};

const caption = 'font: 12px/16px var(--ds-typography-family-sans, system-ui); color: var(--ds-color-foreground-muted);';

/** Every look at both sizes, with an icon and a disabled tab. */
export const Overview: Story = {
  render: () => html`
    <div style="display: grid; gap: 32px; max-width: 640px;">
      ${(['line', 'pill', 'segmented'] as const).map(
        (variant) => html`<section>
          <div style="${caption} margin-bottom: 8px;">${variant}</div>
          <div style="display: grid; gap: 16px;">
            ${(['md', 'sm'] as const).map((size) => tabs({ variant, size }, { disabled: 'settings', icons: size === 'md' && variant !== 'segmented' }))}
          </div>
        </section>`,
      )}
    </div>
  `,
};
