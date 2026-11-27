import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html, nothing, type TemplateResult } from 'lit';
import '@kindling-ds/core';

/**
 * Story order and naming come from link.spec.json storyPlan (03 §3, N10–N13): Docs (auto), Playground first, the inline and standalone looks,
 * an external link, a link with an icon of its own, Overview last. Every href is `#`-based so a press stays on the page.
 */
type Args = {
  variant: 'inline' | 'standalone';
  size: 'md' | 'sm';
  external: boolean;
  label: string;
  href: string;
};

const link = (args: Partial<Args>, extra: TemplateResult | typeof nothing = nothing): TemplateResult => html`<ds-link
  href=${args.href ?? '#invoices'}
  variant=${args.variant ?? 'inline'}
  size=${args.size ?? 'md'}
  ?external=${args.external}
  @click=${(e: Event) => e.preventDefault()}
  >${args.label ?? 'View all invoices'}${extra}</ds-link
>`;

const meta: Meta<Args> = {
  // Storybook title = atomic layer + component (03 §3): link.spec.json layer = "atom".
  title: 'Atoms/Link',
  component: 'ds-link',
  argTypes: {
    variant: { control: 'inline-radio', options: ['inline', 'standalone'], description: 'Inline sits in running text (always underlined); standalone is on its own (underlined on hover and focus).' },
    size: { control: 'inline-radio', options: ['md', 'sm'], description: 'Standalone only: an inline link inherits the surrounding font.' },
    external: { control: 'boolean', description: 'Opens in a new tab, shows the external-link icon and adds a hidden "(opens in a new tab)" to the name.' },
    label: { control: 'text', description: 'The text: it names the destination.' },
    href: { control: 'text', description: 'Required: where it goes. With none there is no link, only text.' },
  },
  args: { variant: 'standalone', size: 'md', external: false, label: 'View all invoices', href: '#invoices' },
  parameters: {
    docs: {
      description: {
        component:
          'A link that goes somewhere: the native anchor, inline in running text or standalone, with an external variant that opens a new tab and says so. ' +
          'Generated from link.spec.json (0.2.0) · Figma 403:8598.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<Args>;

export const Playground: Story = { render: (args) => link(args) };

/** In running text the link inherits the font and is always underlined: colour alone never marks a link inside text. It wraps with the text, a ring and an underline on every line. */
export const Inline: Story = {
  args: { variant: 'inline' },
  render: () => html`<p style="max-width: 280px; margin: 0; font: var(--ds-typography-body-md, 16px/24px system-ui);">
    Your plan renews on 1 December. You can change it in your
    <ds-link href="#billing" @click=${(e: Event) => e.preventDefault()}>billing settings, or download every past invoice as a PDF</ds-link>, and the receipts are in the
    <ds-link href="#receipts" @click=${(e: Event) => e.preventDefault()}>receipts folder</ds-link>.
  </p>`,
};

/** On its own, in a list or under a field: the label text style, underlined on hover and keyboard focus. */
export const Standalone: Story = {
  args: { variant: 'standalone' },
  render: (args) => html`<ul style="list-style: none; margin: 0; padding: 0; display: grid; gap: 12px;">
    <li>${link({ ...args, size: 'md', label: 'View all invoices' })}</li>
    <li>${link({ ...args, size: 'sm', label: 'Download the receipt' })}</li>
    <li>${link({ ...args, size: 'md', label: 'Billing settings', href: '#settings' })}</li>
  </ul>`,
};

/** An external link opens a new tab (`rel="noopener"`), shows the icon, and adds a hidden "(opens in a new tab)" to its name. */
export const External: Story = {
  args: { external: true, label: 'Read the changelog', href: 'https://example.com/changelog' },
  render: (args) => html`<div style="display: grid; gap: 12px;">${link(args)}${link({ ...args, variant: 'inline', label: 'the changelog' })}</div>`,
};

/** An icon of your own after the text. */
export const WithIcon: Story = {
  name: 'With Icon',
  render: (args) => link(args, html`<ds-icon slot="icon" name="arrow-right" size="sm"></ds-icon>`),
};

const caption = 'font: 12px/16px var(--ds-typography-family-sans, system-ui); color: var(--ds-color-foreground-muted);';

/** Inline and standalone, at both sizes, plain and external. */
export const Overview: Story = {
  render: () => html`
    <div style="display: grid; gap: 24px; max-width: 480px;">
      <section>
        <div style="${caption} margin-bottom: 8px;">inline</div>
        <p style="margin: 0;">Read the <ds-link href="#a" @click=${(e: Event) => e.preventDefault()}>billing settings</ds-link> or <ds-link href="https://example.com" external>the changelog</ds-link>.</p>
      </section>
      ${(['md', 'sm'] as const).map(
        (size) => html`<section>
          <div style="${caption} margin-bottom: 8px;">standalone ${size}</div>
          <div style="display: flex; gap: 16px; flex-wrap: wrap;">${link({ variant: 'standalone', size, label: 'View all invoices' })}${link({ variant: 'standalone', size, label: 'Read the changelog', external: true, href: 'https://example.com' })}</div>
        </section>`,
      )}
    </div>
  `,
};
