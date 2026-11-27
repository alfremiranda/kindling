import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html, nothing, type TemplateResult } from 'lit';
import '@kindling-ds/core';

/**
 * Story order and naming come from alert.spec.json storyPlan (03 §3, N10–N13): Docs (auto), Playground first, one story per
 * tone, then the content variants (body only, with actions, one action), Dismissible, the Announced composition, the
 * responsive Long Content, Overview last. An alert has no states to force: the close button's hover and keyboard focus are
 * CSS states of one button.
 */
type Args = {
  tone: string;
  dismissible: boolean;
  live: string;
  dismissLabel: string;
  title: string;
  message: string;
  actions: number;
};

const TONES = ['neutral', 'info', 'success', 'warning', 'danger'] as const;

const alert = (args: Partial<Args>): TemplateResult => html`<ds-alert tone=${args.tone ?? 'neutral'} live=${args.live ?? 'none'} dismiss-label=${args.dismissLabel || 'Dismiss'} ?dismissible=${args.dismissible}>
  ${args.title ? html`<span slot="title">${args.title}</span>` : nothing}${args.message ?? 'Your bank declined the card. Try another payment method.'}
  ${(args.actions ?? 0) >= 1 ? html`<ds-button slot="actions" size="sm" variant="outline">Try again</ds-button>` : nothing}
  ${(args.actions ?? 0) >= 2 ? html`<ds-button slot="actions" size="sm" variant="ghost">View details</ds-button>` : nothing}
</ds-alert>`;

const meta: Meta<Args> = {
  // Storybook title = atomic layer + component (03 §3): alert.spec.json layer = "molecule".
  title: 'Molecules/Alert',
  component: 'ds-alert',
  argTypes: {
    tone: { control: 'inline-radio', options: ['neutral', 'info', 'success', 'warning', 'danger'], description: 'The status: neutral, info, success, warning or danger.' },
    dismissible: { control: 'boolean', description: 'Shows the close button. It fires `ds-dismiss`, which you can cancel; otherwise the alert removes itself.' },
    dismissLabel: { control: 'text', description: "The close button's accessible name (`dismiss-label`), for the page's language. Default `Dismiss`." },
    live: { control: 'inline-radio', options: ['none', 'polite', 'assertive'], description: '`none` for an alert present at load; `polite` (role=status) for one inserted after an action; `assertive` (role=alert) only for a Danger that blocks the task. Set it before inserting.' },
    title: { control: 'text', description: 'The `title` slot: what happened, in a few words.' },
    message: { control: 'text', description: 'The default slot: why or what it means, then what to do.' },
    actions: { control: { type: 'inline-radio' }, options: [0, 1, 2], description: 'How many `ds-button size="sm"` go in the `actions` slot.' },
  },
  args: { tone: 'neutral', dismissible: false, dismissLabel: 'Dismiss', live: 'none', title: 'Payment failed', message: 'Your bank declined the card. Try another payment method.', actions: 0 },
  parameters: {
    docs: {
      description: {
        component:
          'An inline message in five tones with an optional title, one or two actions and a dismiss button. Read in order with the page; ' +
          'announced only when inserted after load; never auto-dismisses and never takes focus. Generated from alert.spec.json (0.2.0) · Figma 348:5185.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<Args>;

const wrap = (inner: TemplateResult): TemplateResult => html`<div style="max-width: 480px;">${inner}</div>`;

export const Playground: Story = { render: (args) => wrap(alert(args)) };

export const Neutral: Story = { args: { tone: 'neutral', title: 'Draft saved', message: 'Your changes are saved on this device only.' }, render: (args) => wrap(alert(args)) };
export const Info: Story = { args: { tone: 'info', title: 'New version available', message: 'Reload the page to get the latest changes.' }, render: (args) => wrap(alert(args)) };
export const Success: Story = { args: { tone: 'success', title: 'Order placed', message: 'A confirmation is on its way to your email.' }, render: (args) => wrap(alert(args)) };
export const Warning: Story = { args: { tone: 'warning', title: 'Card expires soon', message: 'Update your payment method before 30 November to keep your plan.' }, render: (args) => wrap(alert(args)) };
export const Danger: Story = { args: { tone: 'danger' }, render: (args) => wrap(alert(args)) };

/** No title: the message alone. The title row takes no room. */
export const BodyOnly: Story = { name: 'Body Only', args: { title: '', tone: 'info', message: 'Your trial ends in 3 days.' }, render: (args) => wrap(alert(args)) };

export const WithActions: Story = { name: 'With Actions', args: { tone: 'danger', actions: 2 }, render: (args) => wrap(alert(args)) };

export const OneAction: Story = { name: 'One Action', args: { tone: 'warning', title: 'Card expires soon', message: 'Update your payment method before 30 November.', actions: 1 }, render: (args) => wrap(alert(args)) };

/**
 * The close button fires `ds-dismiss`, then the alert removes itself and focus moves to the next focusable element. Cancel the
 * event (`event.preventDefault()`) to keep the alert and remove it yourself, as a controlled React component does.
 */
export const Dismissible: Story = {
  args: { tone: 'info', title: 'New version available', message: 'Reload the page to get the latest changes.', dismissible: true, actions: 2 },
  render: (args) => {
    const bring = (e: Event): void => {
      const region = (e.currentTarget as HTMLElement).parentElement!.querySelector('[data-region]')!;
      if (!region.querySelector('ds-alert')) region.insertAdjacentHTML('beforeend', '<ds-alert tone="info" dismissible><span slot="title">New version available</span>Reload the page to get the latest changes.<ds-button slot="actions" size="sm" variant="outline">Reload</ds-button><ds-button slot="actions" size="sm" variant="ghost">Later</ds-button></ds-alert>');
    };
    return wrap(html`<div style="display: grid; gap: 12px; justify-items: start;">
      <div data-region style="width: 100%;">${alert(args)}</div>
      <ds-button size="sm" variant="secondary" @click=${bring}>Bring the alert back</ds-button>
    </div>`);
  },
};

/**
 * An alert inserted after an action sets `live` before it goes in, so it is announced once: `polite` (role=status) for most,
 * `assertive` (role=alert) only for a Danger that blocks the task. It never takes focus.
 */
export const Announced: Story = {
  render: () => {
    const save = (e: Event): void => {
      const region = (e.currentTarget as HTMLElement).parentElement!.querySelector('[data-region]')!;
      region.replaceChildren();
      const el = document.createElement('ds-alert');
      el.setAttribute('tone', 'success');
      el.setAttribute('live', 'polite');
      el.setAttribute('dismissible', '');
      el.innerHTML = '<span slot="title">Changes saved</span>Your profile is up to date.';
      region.appendChild(el);
    };
    return wrap(html`<div style="display: grid; gap: 12px; justify-items: start;">
      <ds-button size="sm" @click=${save}>Save changes</ds-button>
      <div data-region style="width: 100%;"></div>
    </div>`);
  },
};

/** A long title, a long message with an unbroken string, and two actions in a narrow column: the text wraps and the actions wrap. */
export const LongContent: Story = {
  name: 'Long Content',
  render: () =>
    html`<div style="max-width: 280px;">
      ${alert({
        tone: 'warning',
        dismissible: true,
        actions: 2,
        title: 'Your subscription renewal could not be processed this month',
        message: 'We tried to charge the card ending 4242 and the bank answered with the reference ERR_CARD_DECLINED_INSUFFICIENT_FUNDS_0000123456789. Add another payment method to keep your plan.',
      })}
    </div>`,
};

const caption = 'font: 12px/16px var(--ds-typography-family-sans, system-ui); color: var(--ds-color-foreground-muted);';

/** Every tone, plain and with a title, actions and a close button. */
export const Overview: Story = {
  render: () => html`
    <div style="display: grid; gap: 32px; max-width: 960px;">
      ${(['plain', 'full'] as const).map(
        (kind) => html`
          <section>
            <div style="${caption} margin-bottom: 12px;">${kind === 'plain' ? 'message only' : 'title, two actions and a close button'}</div>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(360px, 100%), 1fr)); gap: 16px; align-items: start;">
              ${TONES.map(
                (tone) => html`<figure style="margin: 0; min-width: 0; display: grid; gap: 8px;">
                  ${kind === 'plain'
                    ? alert({ tone, message: tone === 'neutral' ? 'Your changes are saved on this device only.' : tone === 'info' ? 'Reload the page to get the latest changes.' : tone === 'success' ? 'A confirmation is on its way to your email.' : tone === 'warning' ? 'Update your payment method before 30 November.' : 'Your bank declined the card. Try another payment method.' })
                    : alert({ tone, title: 'Payment failed', dismissible: true, actions: 2 })}
                  <figcaption style="${caption}">${tone}</figcaption>
                </figure>`,
              )}
            </div>
          </section>
        `,
      )}
    </div>
  `,
};
