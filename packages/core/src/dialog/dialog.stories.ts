import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html, nothing, type TemplateResult } from 'lit';
import { toast } from '@kindling-ds/core';
import '@kindling-ds/core';

/**
 * Story order and naming come from dialog.spec.json storyPlan (03 §3, N10–N13): Docs (auto), Playground first, Sizes, the destructive
 * intent, no close button, a scrolling body, a dialog that shows toasts, Overview last.
 * A dialog is modal, so every story is a button that opens it: the page behind is inert while it is open.
 */
type Args = {
  size: 'sm' | 'md' | 'lg';
  intent: 'default' | 'destructive';
  closable: boolean;
  title: string;
  description: string;
  footer: number;
};

const FIELD = html`<ds-field label="Email addresses" message="Separate them with commas." style="display: block;"><ds-input placeholder="ana@company.com"></ds-input></ds-field>`;

const dialog = (args: Partial<Args>, body: TemplateResult | typeof nothing = nothing, extra: TemplateResult | typeof nothing = nothing): TemplateResult => html`<ds-dialog
  size=${args.size ?? 'md'}
  intent=${args.intent ?? 'default'}
  .closable=${args.closable ?? true}
>
  <span slot="title">${args.title ?? 'Invite people'}</span>
  ${args.description ? html`<p>${args.description}</p>` : nothing}
  ${body}
  ${(args.footer ?? 2) >= 1 ? html`<ds-button slot="footer" variant="outline" data-ds-close="cancel">Cancel</ds-button>` : nothing}
  ${(args.footer ?? 2) >= 2 ? html`<ds-button slot="footer" variant=${args.intent === 'destructive' ? 'danger' : 'primary'} data-ds-close="confirm">${args.intent === 'destructive' ? 'Delete project' : 'Send invites'}</ds-button>` : nothing}
  ${extra}
</ds-dialog>`;

/** A button that opens the dialog next to it. */
const opener = (label: string, d: TemplateResult, variant = 'secondary'): TemplateResult => html`<span style="display: inline-block;">
  <ds-button variant=${variant} @click=${(e: Event) => ((e.currentTarget as HTMLElement).nextElementSibling as HTMLElement & { open: boolean }).open = true}>${label}</ds-button>${d}
</span>`;

const meta: Meta<Args> = {
  // Storybook title = atomic layer + component (03 §3): dialog.spec.json layer = "molecule".
  title: 'Molecules/Dialog',
  component: 'ds-dialog',
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'], description: 'Width: 400, 560 or 720 px, never wider than the viewport less 16 px each side.' },
    intent: { control: 'inline-radio', options: ['default', 'destructive'], description: 'Destructive: a press on the backdrop does not close it, and focus starts on the first action.' },
    closable: { control: 'boolean', description: 'Shows the close button. Escape still closes when it is off.' },
    title: { control: 'text', description: 'The `title` slot: asks the question or names the task.' },
    description: { control: 'text', description: 'The first paragraph of the body: what happens, including consequences.' },
    footer: { control: 'inline-radio', options: [0, 1, 2], description: 'The `footer` slot: how many actions (0, 1 or 2); the primary is last.' },
  },
  args: { size: 'md', intent: 'default', closable: true, title: 'Invite people', description: 'People you invite can view and comment on this project.', footer: 2 },
  parameters: {
    docs: {
      description: {
        component:
          'A modal for a task or a decision that needs an answer before the person continues, in three widths and two intents. A native dialog opened ' +
          'with showModal: the page behind is inert, focus moves in and returns. Generated from dialog.spec.json (0.2.0) · Figma 372:6735.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<Args>;

export const Playground: Story = { render: (args) => opener('Open dialog', dialog(args, FIELD), 'primary') };

/** Small 400, Medium 560, Large 720; on a narrow screen each is the viewport less a 16 px gutter. */
export const Sizes: Story = {
  render: (args) => html`<div style="display: flex; gap: 8px; flex-wrap: wrap;">
    ${(['sm', 'md', 'lg'] as const).map((size) => opener(`Open ${size}`, dialog({ ...args, size, title: `A ${size} dialog` })))}
  </div>`,
};

/** A destructive dialog ignores a press on the backdrop, starts focus on the first action (the cancel) and names the action it will do. */
export const Destructive: Story = {
  args: { intent: 'destructive', title: 'Delete project?', description: 'This removes the project and its 14 files for everyone. You cannot undo it.' },
  render: (args) => opener('Delete project', dialog(args), 'danger'),
};

export const NoCloseButton: Story = {
  name: 'No Close Button',
  args: { closable: false, title: 'Accept the terms' },
  render: (args) => opener('Open dialog', dialog(args)),
};

const LONG = html`${Array.from({ length: 12 }, (_, i) => html`<p>Paragraph ${i + 1}. A long body scrolls under the fixed header and footer, and the dividers show while there is more above or below what you can see.</p>`)}`;

/** The body scrolls; the header and the footer stay. A divider shows under the header once scrolled, and above the footer while more remains. */
export const Scrolling: Story = {
  render: (args) => opener('Open dialog', dialog({ ...args, title: 'Terms of service', description: 'Read all of it before you accept.' }, LONG)),
};

/** While a dialog is open it is the topmost toast host: `toast()` shows above the dialog, where it can be seen, reached and announced. */
export const WithToast: Story = {
  name: 'With Toast',
  render: (args) =>
    opener(
      'Open dialog',
      dialog(
        { ...args, title: 'Share project', description: 'Copy the link to share it.', footer: 0 },
        html`<ds-button variant="secondary" @click=${() => toast({ tone: 'success', title: 'Link copied', duration: 6000 })}>Copy link</ds-button>`,
        html`<ds-button slot="footer" variant="primary" data-ds-close="done">Done</ds-button>`,
      ),
    ),
};

const caption = 'font: 12px/16px var(--ds-typography-family-sans, system-ui); color: var(--ds-color-foreground-muted);';

/** Every size and both intents. Each button opens its dialog. */
export const Overview: Story = {
  render: () => html`
    <div style="display: grid; gap: 24px; max-width: 720px;">
      ${(['default', 'destructive'] as const).map(
        (intent) => html`<section>
          <div style="${caption} margin-bottom: 8px;">${intent}</div>
          <div style="display: flex; gap: 8px; flex-wrap: wrap;">
            ${(['sm', 'md', 'lg'] as const).map((size) => opener(`${size}`, dialog({ size, intent, title: intent === 'destructive' ? 'Delete project?' : 'Invite people', description: intent === 'destructive' ? 'This cannot be undone.' : 'People you invite can view and comment on this project.' }), intent === 'destructive' ? 'danger' : 'secondary'))}
          </div>
        </section>`,
      )}
    </div>
  `,
};
