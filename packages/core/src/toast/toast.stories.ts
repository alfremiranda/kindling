import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html, nothing, type TemplateResult } from 'lit';
import { toast } from '@kindling-ds/core';
import '@kindling-ds/core';

/**
 * Story order and naming come from toast.spec.json storyPlan (03 §3, N10–N13): Docs (auto), Playground first, one story per
 * tone, then the content variants (title only, with action, error with retry, no icon, not closable), the Toaster composition,
 * the responsive Long Content, Overview last. A toast has no states to force. Every static story sets `duration` to 0 so the
 * toast stays on the page to be looked at; a real toast leaves by itself after 5 s (8 s with an action).
 */
type Args = {
  tone: string;
  icon: boolean;
  closable: boolean;
  duration: number;
  title: string;
  message: string;
  action: string;
};

const TONES = ['neutral', 'info', 'success', 'warning', 'danger'] as const;

const card = (args: Partial<Args>): TemplateResult => html`<ds-toast
  tone=${args.tone ?? 'neutral'}
  icon=${args.icon === false ? 'false' : 'true'}
  closable=${args.closable === false ? 'false' : 'true'}
  duration=${args.duration ?? 0}
>
  ${args.title ? html`<span slot="title">${args.title}</span>` : nothing}${args.message ?? ''}
  ${args.action ? html`<ds-button slot="action" size="sm" variant="ghost">${args.action}</ds-button>` : nothing}
</ds-toast>`;

const wrap = (inner: TemplateResult): TemplateResult => html`<div style="max-width: 360px;">${inner}</div>`;

const meta: Meta<Args> = {
  // Storybook title = atomic layer + component (03 §3): toast.spec.json layer = "molecule".
  title: 'Molecules/Toast',
  component: 'ds-toast',
  argTypes: {
    tone: { control: 'inline-radio', options: ['neutral', 'info', 'success', 'warning', 'danger'], description: 'The status. The tone colours the icon only.' },
    icon: { control: 'boolean', description: 'Shows the tone icon. `icon="false"` removes it.' },
    closable: { control: 'boolean', description: 'Shows the close button. Turn it off only for brief, action-free confirmations.' },
    duration: { control: 'number', description: 'Milliseconds before the toast leaves. Default 5000, or 8000 with an action; 0 stays until dismissed. These stories use 0 so they stay put.' },
    title: { control: 'text', description: 'The `title` slot: what happened, in a few words, past tense for done things.' },
    message: { control: 'text', description: 'The default slot: only if it adds something.' },
    action: { control: 'text', description: 'The `action` slot: one `ds-button size="sm" variant="ghost"`, a verb.' },
  },
  args: { tone: 'neutral', icon: true, closable: true, duration: 0, title: 'Message sent', message: 'We will reply within one business day.', action: '' },
  // A card fades in over duration/fast, and its colours are blended until that ends: the accessibility smoke test reads contrast, so it waits.
  play: async ({ canvasElement }) => {
    const cards = Array.from(canvasElement.querySelectorAll('ds-toast')) as Array<HTMLElement & { updateComplete: Promise<unknown> }>;
    await Promise.all(cards.map((c) => c.updateComplete));
    await Promise.all(cards.flatMap((c) => (c.shadowRoot?.getAnimations() ?? []).map((a) => a.finished.catch(() => undefined))));
  },
  parameters: {
    docs: {
      description: {
        component:
          'A brief message that confirms something the person just did, in five tones, with an optional action and a close button. It leaves ' +
          'by itself, never takes focus and is announced once by the toaster. Generated from toast.spec.json (0.2.0) · Figma 359:5719.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<Args>;

export const Playground: Story = { render: (args) => wrap(card(args)) };

export const Neutral: Story = { args: { tone: 'neutral', title: 'Draft saved', message: 'You can come back to it later.' }, render: (args) => wrap(card(args)) };
export const Info: Story = { args: { tone: 'info', title: 'Update available', message: 'Reload to get the latest version.' }, render: (args) => wrap(card(args)) };
export const Success: Story = { args: { tone: 'success' }, render: (args) => wrap(card(args)) };
export const Warning: Story = { args: { tone: 'warning', title: 'Connection unstable', message: 'Changes will sync when you are back online.' }, render: (args) => wrap(card(args)) };
export const Danger: Story = { args: { tone: 'danger', title: 'Could not save', message: 'Check your connection and try again.' }, render: (args) => wrap(card(args)) };

export const TitleOnly: Story = { name: 'Title Only', args: { tone: 'success', title: 'Link copied', message: '', closable: false }, render: (args) => wrap(card(args)) };

/** An action leaves the toast open for 8 s instead of 5, and a click on it ends the toast with reason `action`. */
export const WithAction: Story = { name: 'With Action', args: { tone: 'success', title: 'Item deleted', message: '', action: 'Undo' }, render: (args) => wrap(card(args)) };

/** An error whose only fix is its action does not leave by itself (`duration` 0), and a danger toast that stays is `role="alert"`. */
export const ErrorWithRetry: Story = { name: 'Error With Retry', args: { tone: 'danger', title: 'Could not save', message: 'Check your connection and try again.', action: 'Retry' }, render: (args) => wrap(card(args)) };

export const NoIcon: Story = { name: 'No Icon', args: { icon: false, title: 'Link copied', message: '' }, render: (args) => wrap(card(args)) };

export const NotClosable: Story = { name: 'Not Closable', args: { closable: false, tone: 'info', title: 'Update available', message: 'Reload to get the latest version.' }, render: (args) => wrap(card(args)) };

/**
 * `toast()` puts a toast in the page's `<ds-toaster>` (it adds one to `<body>` the first time). The toaster is a
 * region named Notifications that announces each toast once, at the bottom-end corner from 768 px wide and the bottom-centre below it; it shows the newest three
 * with the newest on top and holds the rest. A toast never takes focus: after a button here is pressed, focus stays on it.
 */
export const Toaster: Story = {
  render: () => {
    const calls: Array<[string, () => void]> = [
      ['Message sent', () => toast({ tone: 'success', title: 'Message sent', message: 'We will reply within one business day.' })],
      ['Item deleted (with Undo)', () => toast({ tone: 'neutral', title: 'Item deleted', action: { label: 'Undo', onAction: () => toast({ tone: 'info', title: 'Item restored' }) } })],
      ['Save failed (stays)', () => toast({ tone: 'danger', title: 'Could not save', message: 'Check your connection and try again.', action: { label: 'Retry' }, duration: 0 })],
      ['Show four', () => ['One', 'Two', 'Three', 'Four'].forEach((n) => toast({ tone: 'info', title: `Notification ${n}`, duration: 12000 }))],
    ];
    return html`<div style="display: flex; gap: 8px; flex-wrap: wrap;">
      ${calls.map(([label, run]) => html`<ds-button size="sm" variant="secondary" @click=${run}>${label}</ds-button>`)}
    </div>`;
  },
};

/** A long title, a long message with an unbroken string and an action, in a narrow column: the text wraps and nothing else shrinks. */
export const LongContent: Story = {
  name: 'Long Content',
  render: () =>
    html`<div style="max-width: 280px;">
      ${card({
        tone: 'warning',
        title: 'Your subscription renewal could not be processed this month',
        message: 'The bank answered with the reference ERR_CARD_DECLINED_INSUFFICIENT_FUNDS_0000123456789.',
        action: 'Retry',
      })}
    </div>`,
};

const caption = 'font: 12px/16px var(--ds-typography-family-sans, system-ui); color: var(--ds-color-foreground-muted);';
const SAMPLE: Record<(typeof TONES)[number], [string, string]> = {
  neutral: ['Draft saved', 'You can come back to it later.'],
  info: ['Update available', 'Reload to get the latest version.'],
  success: ['Message sent', 'We will reply within one business day.'],
  warning: ['Connection unstable', 'Changes will sync when you are back online.'],
  danger: ['Could not save', 'Check your connection and try again.'],
};

/** Every tone, plain and with an action. */
export const Overview: Story = {
  render: () => html`
    <div style="display: grid; gap: 32px; max-width: 960px;">
      ${(['plain', 'with action'] as const).map(
        (kind) => html`
          <section>
            <div style="${caption} margin-bottom: 12px;">${kind}</div>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 360px)); gap: 16px; align-items: start;">
              ${TONES.map(
                (tone) => html`<figure style="margin: 0; min-width: 0; display: grid; gap: 8px;">
                  ${card({ tone, title: SAMPLE[tone][0], message: SAMPLE[tone][1], action: kind === 'plain' ? '' : tone === 'danger' ? 'Retry' : 'Undo' })}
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
